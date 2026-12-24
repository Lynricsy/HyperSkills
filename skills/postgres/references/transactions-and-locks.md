# Transactions, locks, MVCC and vacuum

Verified against: PostgreSQL 19.0

## Contents

- Isolation levels and the retry contract
- Keeping transactions short
- The lock conflict matrix
- Deadlocks
- Queue tables with SKIP LOCKED
- Advisory locks
- MVCC and what dead tuples cost
- Autovacuum tuning and parallel index vacuum
- Bloat and REPACK (CONCURRENTLY)
- Transaction ID wraparound

## Isolation levels and the retry contract

`read committed` is the default. Each statement sees a snapshot taken at statement start, so
two statements in one transaction can see different data, and a lost update between a read
and a later write is possible.

`repeatable read` gives the whole transaction one snapshot. It does not queue conflicting
writes — it aborts:

```
ERROR:  could not serialize access due to concurrent update
```

`serializable` adds predicate locking and can additionally raise
`could not serialize access due to read/write dependencies among transactions`.

The contract for both is that **the application must retry**, from the beginning of the
transaction, with backoff. There is no server-side retry. If a codebase uses anything above
`read committed` without a retry wrapper, that is the finding — the isolation level is
providing a correctness guarantee the application then throws away as a 500.

Where `read committed` is fine and a lost update is the concern, make the write conditional
instead of raising the isolation level:

```sql
UPDATE orders SET status = 'shipped'
WHERE id = $1 AND status = 'pending'
RETURNING *;
```

Zero rows returned means someone else got there first, which the application can handle
without a retry loop. `SELECT ... FOR UPDATE` is the other tool: it takes a row lock so the
subsequent write is serialised, at the cost of blocking.

## Keeping transactions short

A transaction holds its locks and pins its snapshot until it ends. Two rules follow:

- **Never call an external service inside a transaction.** Validate, call the API, then open
  a transaction to record the result. A payment provider timing out should not hold a row
  lock for 30 seconds.
- Bound what a transaction may do: `SET LOCAL statement_timeout = '5s'` and
  `SET LOCAL lock_timeout = '2s'` inside it, rather than a session-wide setting that a
  pooled connection then carries to the next client.

`idle in transaction` is the pathological state: it keeps its locks, and once it has written
anything or holds a snapshot (`repeatable read` and above, or an open cursor) it also stops
vacuum from cleaning anything newer than it, on every table in the database. A non-null
`backend_xid` or `backend_xmin` in `pg_stat_activity` shows which sessions do. Cap it:

```sql
ALTER SYSTEM SET idle_in_transaction_session_timeout = '30s';
```

## The lock conflict matrix

Table-level modes, weakest to strongest:

| Mode | Taken by | Conflicts with |
|---|---|---|
| `ACCESS SHARE` | `SELECT` | `ACCESS EXCLUSIVE` |
| `ROW SHARE` | `SELECT ... FOR UPDATE/SHARE` | `EXCLUSIVE`, `ACCESS EXCLUSIVE` |
| `ROW EXCLUSIVE` | `INSERT`, `UPDATE`, `DELETE` | `SHARE` and above |
| `SHARE UPDATE EXCLUSIVE` | `VACUUM`, `ANALYZE`, `CREATE INDEX CONCURRENTLY`, `VALIDATE CONSTRAINT`, `REPACK (CONCURRENTLY)` bulk phase (PG 19+) | itself and above |
| `SHARE` | `CREATE INDEX` | `ROW EXCLUSIVE` and above **except itself** — blocks writes, allows reads and a second plain index build |
| `SHARE ROW EXCLUSIVE` | `CREATE TRIGGER`, `ADD FOREIGN KEY` | `ROW EXCLUSIVE` and above |
| `EXCLUSIVE` | `REFRESH MATERIALIZED VIEW CONCURRENTLY` | everything but `ACCESS SHARE` |
| `ACCESS EXCLUSIVE` | most `ALTER TABLE`, `DROP`, `TRUNCATE`, `REPACK` (non-concurrent), `REPACK (CONCURRENTLY)` final swap, `VACUUM FULL`, `CLUSTER` | everything |

The operational consequence matters more than the table: **lock requests queue in order**. A
long `SELECT` holding `ACCESS SHARE`, followed by an `ALTER TABLE` waiting for
`ACCESS EXCLUSIVE`, means every subsequent `SELECT` — which would not have conflicted with
the first one — now waits behind the `ALTER`. One slow reporting query plus one instant DDL
is a full outage. That is why `lock_timeout` on DDL is not optional (`migrations.md`).

Two useful sanity checks: `SHARE UPDATE EXCLUSIVE` self-conflicts, so a `VACUUM` and a
`CREATE INDEX CONCURRENTLY` on the same table serialise; and `SHARE` (plain `CREATE INDEX`)
allows concurrent reads, which is why the blocking index build is survivable on a read-heavy
table and fatal on a write-heavy one.

## Deadlocks

A deadlock is always two transactions taking the same locks in different orders. Postgres
detects it after `deadlock_timeout` (default 1s) and kills one:

```
ERROR:  deadlock detected
DETAIL:  Process 123 waits for ShareLock on transaction 456; blocked by process 789.
```

The structural fix is to acquire in one order everywhere, before writing:

```sql
SELECT * FROM accounts WHERE id IN (1, 2) ORDER BY id FOR UPDATE;
UPDATE accounts
SET balance = balance + CASE id WHEN 1 THEN -100 WHEN 2 THEN 100 END
WHERE id IN (1, 2);
```

The single `UPDATE` on its own is not enough. It locks rows in whatever order its plan visits
them, so two such statements with different plans still deadlock (reproduced on 19.0 with a
sequential scan against a descending index scan). It only shortens the window.

From PG 19, `log_lock_waits` is **`on` by default** (on 15–18 it defaults to `off` and must
be enabled to log lock waits beyond `deadlock_timeout`). PG 19 also adds `pg_stat_lock`
(`waits`, `wait_time`, `fastpath_exceeded`) and doubles `max_locks_per_transaction` from `64`
to `128` due to lock-allocation changes — double any custom PG 18 setting on upgrade, and
watch `pg_stat_lock.fastpath_exceeded` on partition-heavy workloads:

```sql
ALTER SYSTEM SET log_lock_waits = on;      -- already on by default in PG 19+
SELECT datname, deadlocks FROM pg_stat_database WHERE datname = current_database();
SELECT locktype, waits, wait_time, fastpath_exceeded FROM pg_stat_lock;  -- PG 19+
```

## Queue tables with SKIP LOCKED

Workers polling a jobs table will otherwise all block on the same oldest row:

```sql
UPDATE jobs
SET    status = 'processing', worker_id = $1, started_at = now()
WHERE  id = (
    SELECT id FROM jobs
    WHERE status = 'pending'
    ORDER BY created_at
    FOR UPDATE SKIP LOCKED
    LIMIT 1
)
RETURNING *;
```

`SKIP LOCKED` makes each worker take the oldest row nobody else holds, so N workers claim N
different jobs in one round. It is only correct for exactly this shape — a work queue where
skipping a contended row is desirable. Never use it for a read that must see all matching
rows.

Index `(status, created_at)`, ideally partial on `WHERE status = 'pending'`, or the claim
scans the whole completed history.

## Advisory locks

Application-defined locks keyed by a `bigint`, for mutual exclusion that has no row to attach
to — a cron job that must not run twice, a migration guard.

```sql
SELECT pg_advisory_xact_lock(hashtext('nightly-rollup'));   -- released at COMMIT/ROLLBACK
SELECT pg_try_advisory_xact_lock(hashtext('nightly-rollup'));  -- false instead of waiting
```

Prefer the `_xact_` variants. Session-level `pg_advisory_lock` must be released once per
acquisition, leaks if the code path throws, and — critically — does not survive a
transaction-mode connection pooler, which may hand the backend to another client between
statements.

## MVCC and what dead tuples cost

An `UPDATE` writes a new row version and marks the old one dead; a `DELETE` marks it dead.
Nothing is reclaimed until vacuum runs and no snapshot older than the deletion remains. Dead
tuples cost on every read: an index entry points at them, a scan visits and discards them,
and they inflate the table on disk.

```sql
SELECT relname, n_live_tup, n_dead_tup,
       round(100.0 * n_dead_tup / nullif(n_live_tup + n_dead_tup, 0), 1) AS dead_pct,
       last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 20;
```

The single most common reason this number will not fall is one long or `idle in transaction`
session somewhere holding back the horizon. Check that before tuning anything.

`VACUUM` also refreshes the visibility map, which is what index-only scans need — a table
that is never vacuumed produces index-only scans with large `Heap Fetches`.

## Autovacuum tuning and parallel index vacuum

Defaults on 19.0 (`pg_settings`): `autovacuum_vacuum_scale_factor = 0.2`,
`autovacuum_analyze_scale_factor = 0.1`, `autovacuum_vacuum_cost_delay = 2ms`,
`autovacuum_worker_slots = 16`, `autovacuum_vacuum_max_threshold = 100000000`,
`autovacuum_max_parallel_workers = 0`, `log_autovacuum_min_duration = 10min`,
`log_autoanalyze_min_duration = 10min` (split out from vacuum logging in PG 19).

The scale factor is a fraction of the table, so on a 100M-row table the default means 20M
dead rows before autovacuum starts — far too late. `autovacuum_vacuum_max_threshold` (PG 18+)
caps that in absolute terms; on 15–17, lower the scale factor per table instead:

```sql
ALTER TABLE hot_table SET (
    autovacuum_vacuum_scale_factor  = 0.01,
    autovacuum_analyze_scale_factor = 0.005
);
```

**Parallel index autovacuum (PG 19+).** Autovacuum can now vacuum multiple indexes of one
table in parallel (index vacuuming and cleanup phases only; requires >= 2 indexes larger than
`min_parallel_index_scan_size`, one worker per index). Two traps break naive tuning:

1. **Per-table `autovacuum_parallel_workers` is a cap, not an override.** It is capped by
   cluster-wide `autovacuum_max_parallel_workers`, which defaults to **`0`**. Setting only the
   table option succeeds silently and does nothing. Raise the global GUC first (`sighup` —
   reload, no restart, still capped by `max_parallel_workers`):

   ```sql
   ALTER SYSTEM SET autovacuum_max_parallel_workers = 3;
   SELECT pg_reload_conf();
   ALTER TABLE hot_table SET (autovacuum_parallel_workers = 2, autovacuum_vacuum_cost_limit = 2000);
   ```

2. **Parallel vacuum workers now share the cost limit (PG 19+).** Leader and parallel workers
   share `vacuum_cost_limit` / `autovacuum_vacuum_cost_limit` rather than each spending the
   full budget independently. Without raising the cost limit, parallel vacuum under cost
   delay can run *slower* than before.

**Prioritization and observability.** PG 19 orders autovacuum work by a weighted score visible
in `pg_stat_autovacuum_scores` (tuned via `autovacuum_{freeze,multixact_freeze,vacuum,
vacuum_insert,analyze}_score_weight`, all default `1.0`). Watch a running vacuum with
`pg_stat_progress_vacuum` (`phase`, `started_by`, `mode` in PG 19+, `heap_blks_scanned`,
`heap_blks_total`), and compare cumulative cost across tables with `total_vacuum_time` /
`total_autovacuum_time` (PG 18+) in `pg_stat_user_tables`.

`VACUUM (BUFFER_USAGE_LIMIT '256kB')` (PG 16+) keeps a manual vacuum from evicting the
working set out of shared buffers.

## Bloat and REPACK (CONCURRENTLY)

Ordinary `VACUUM` makes space reusable; it does not return it to the filesystem. A table that
grew during an incident stays large and mostly empty, which is fine — the space will be
reused — unless the bloat is extreme or the growth was one-off.

On **PG 19+**, built-in `REPACK` unifies `VACUUM FULL` and `CLUSTER` (both kept as aliases).
Plain `REPACK table` (like `VACUUM FULL`) holds `ACCESS EXCLUSIVE` for the full rewrite — an
outage, not maintenance. **`REPACK (CONCURRENTLY)`** rewrites the table online: it holds
`SHARE UPDATE EXCLUSIVE` while copying and replaying concurrent changes via logical decoding,
and acquires `ACCESS EXCLUSIVE` only briefly for the final pass and file swap:

```sql
REPACK (CONCURRENTLY, ANALYZE) orders;                    -- PG 19+, outside any txn
REPACK (CONCURRENTLY) orders USING INDEX orders_pkey;     -- also reorders physically
```

Mandatory prerequisites and traps for `REPACK (CONCURRENTLY)` (verified on 19.0):

- **No transaction block.** Fails inside `BEGIN`/`COMMIT`, functions, procedures or `DO`
  blocks (`ANALYZE` and partitioned `REPACK` also cannot run inside a transaction block).
- **Requires an identity index and clean indexes.** The table must have a primary key or
  `REPLICA IDENTITY USING INDEX` (`REPLICA IDENTITY FULL` does not qualify), the caller needs
  `MAINTAIN`, and `REPACK` refuses any table that has an invalid index (`indisvalid = false`).
- **Unsupported targets.** Cannot run with `CONCURRENTLY` on partitioned tables (repack each
  leaf partition individually, then `ANALYZE` the parent), `UNLOGGED` tables, materialized
  views, system catalogs or TOAST tables.
- **Not MVCC-safe.** After `REPACK (CONCURRENTLY)` commits, any concurrent transaction using
  a snapshot taken before repacking started sees the table as **empty** (silently, no error).
  Never run it during long-lived `REPEATABLE READ` / `SERIALIZABLE` reports, which also stall
  the final `ACCESS EXCLUSIVE` swap and queue all incoming queries behind it.
- **Disk, WAL and concurrency limits.** Needs free disk space >= table + all indexes (plus
  sort space if `USING INDEX` sorts). Fails if > ~104M rows are concurrently updated/deleted
  or if concurrent DDL hits the table. Uses a logical slot from `max_repack_replication_slots`
  (default `5`, `postmaster` context); on PG 19 `wal_level = replica` auto-enables logical
  decoding (`effective_wal_level` -> `logical`) with **no server restart**.
- **Never use `REPACK` to prevent XID wraparound.** It rewrites the whole table and all
  indexes, can fail late on busy tables, and holds a long-running `backend_xid` itself. Use
  `VACUUM` (with `INDEX_CLEANUP OFF` if urgent). Monitor progress in
  `pg_stat_progress_repack` (covers `REPACK`, `CLUSTER` and `VACUUM FULL`).

On PG 15–18, use `REINDEX INDEX CONCURRENTLY` for index bloat or `pg_repack` for heap bloat.
Bloat estimates from catalogue statistics are estimates — confirm against
`pg_total_relation_size` trends before scheduling maintenance.

## Transaction ID wraparound

Every row version carries the transaction ID that created it, and the counter is 32-bit.
Vacuum "freezes" old rows to keep the visible range from wrapping; if it cannot keep up,
Postgres warns (from PG 19, when less than **100 million** XIDs or multixacts remain, up from
40 million), then refuses new transactions.

```sql
SELECT datname, age(datfrozenxid) AS xid_age
FROM pg_database ORDER BY xid_age DESC;
```

`autovacuum_freeze_max_age` (default 200 million) triggers an anti-wraparound autovacuum that
runs **even on tables with autovacuum disabled** and does not yield to a conflicting lock
request the way an ordinary autovacuum does. Do not cancel one to unblock a migration — it
will come straight back, and cancelling repeatedly is how databases reach the read-only
state. From PG 18, normal vacuums also freeze eagerly, governed by
`vacuum_max_eager_freeze_failure_rate` (default 0.03), spreading the cost.

<!-- sources: postgresql-docs, neon-postgres-skills, supabase-postgres-bp, microsoft-postgres-skills, timescale-pg-aiguide -->
