# Online schema migrations

Verified against: PostgreSQL 19.0

## Contents

- The two questions to ask about every statement
- Lock and rewrite matrix
- Transaction batching and lock queues
- Adding a column
- Making a column NOT NULL
- Changing a column's type
- Adding indexes and unique constraints
- Adding foreign keys and checks
- Dropping and renaming
- Batched backfills
- Rollback planning
- Rehearsal
- Upgrading to PostgreSQL 19

## The two questions to ask about every statement

1. **Which lock does it take, and does it wait?** `ACCESS EXCLUSIVE` blocks readers as well
   as writers. Even an instant catalogue update has to wait for every in-flight transaction
   on the table to finish first — and while it waits, every new query queues behind it. A
   statement that takes 2 ms can still cause a five-minute outage if a reporting query is
   holding the table.
2. **Does it rewrite the table?** A rewrite is O(table) plus O(all indexes) and holds its lock
   for the duration.

Everything below follows from those two.

## Lock and rewrite matrix

Lock levels below were read from `pg_locks` on PG 18.6 and verified unchanged on PG 19.0 (with `REPACK` added in PG 19).

| Statement | Lock | Rewrite | Notes |
|---|---|---|---|
| `ADD COLUMN` (no default, or non-volatile default) | `ACCESS EXCLUSIVE` | no | Catalogue only; brief but still queues |
| `ADD COLUMN ... DEFAULT <volatile>` | `ACCESS EXCLUSIVE` | **yes** | `gen_random_uuid()`, `clock_timestamp()`, `random()` |
| `ADD COLUMN ... GENERATED ... STORED`, `... AS IDENTITY`, or of a constrained domain | `ACCESS EXCLUSIVE` | **yes** | A `VIRTUAL` generated column (PG 18+) does not rewrite, but cannot be indexed |
| `DROP COLUMN` | `ACCESS EXCLUSIVE` | no | Column marked dropped; bytes stay until rows are rewritten |
| `RENAME COLUMN` / `RENAME TABLE` | `ACCESS EXCLUSIVE` | no | Breaks every dependent view, function and client |
| `SET DEFAULT` / `DROP DEFAULT` | `ACCESS EXCLUSIVE` | no | |
| `ALTER COLUMN TYPE` (most) | `ACCESS EXCLUSIVE` | **yes** | Including `integer` → `bigint` |
| `ALTER COLUMN TYPE` (`varchar(n)`→`text`, widening `varchar`/`numeric`) | `ACCESS EXCLUSIVE` | no | Binary-coercible only |
| `SET NOT NULL` (bare) | `ACCESS EXCLUSIVE` | no, but full scan | Blocks reads for the scan |
| `ADD CONSTRAINT ... CHECK ... NOT VALID` | `ACCESS EXCLUSIVE` | no | Brief — it does not scan |
| `ADD CONSTRAINT ... CHECK` (validated) | `ACCESS EXCLUSIVE` | no, but full scan | |
| `ADD CONSTRAINT ... FOREIGN KEY ... NOT VALID` | `SHARE ROW EXCLUSIVE` on **both** tables | no | Blocks writes, not reads |
| `ADD CONSTRAINT ... FOREIGN KEY` (validated) | `SHARE ROW EXCLUSIVE` on both | no, but full scan | |
| `VALIDATE CONSTRAINT` | `SHARE UPDATE EXCLUSIVE` | no, but full scan | Concurrent reads *and* writes allowed |
| `CREATE INDEX` | `SHARE` | n/a | Blocks writes for the whole build |
| `CREATE INDEX CONCURRENTLY` | `SHARE UPDATE EXCLUSIVE` | n/a | Reads and writes allowed; cannot be in a transaction |
| `CREATE TRIGGER` | `SHARE ROW EXCLUSIVE` | no | |
| `REPACK (CONCURRENTLY)` (PG 19+) | `SHARE UPDATE EXCLUSIVE`, then brief `ACCESS EXCLUSIVE` swap | **yes** | Online bloat rewrite; not MVCC-safe, cannot run in a txn |
| `REPACK`, `CLUSTER`, `VACUUM FULL` | `ACCESS EXCLUSIVE` | **yes** | Not maintenance; a rewrite with an outage (`CLUSTER`/`VACUUM FULL` are aliases for `REPACK` in PG 19+) |

`SHARE UPDATE EXCLUSIVE` also conflicts with autovacuum. A `VALIDATE CONSTRAINT` can end up
waiting behind an anti-wraparound autovacuum — do not cancel that autovacuum to unblock the
migration; wait for it.

## Transaction batching and lock queues

Migration tools default to wrapping the whole file in one transaction. Every lock taken
inside is held until `COMMIT`, so a file that ends with a slow backfill holds the
`ACCESS EXCLUSIVE` from its first `ALTER TABLE` for the entire run. On a live table, split
the file so each statement commits on its own and accept that the migration is no longer
atomic — that is the price of not taking the table down.

Bound the wait, and retry rather than queue:

```sql
SET lock_timeout = '3s';
ALTER TABLE bookings ADD COLUMN door_code text;
-- on ERROR 55P03 lock_not_available: sleep, retry
```

Two defensible policies: a short timeout (50–100 ms) with many retries, which never queues
noticeably but may take many attempts on a busy table; or a few seconds with a handful of
retries, which is simpler and fine at moderate write rates. The higher the write throughput,
the shorter the timeout should be. Do the retry loop in the deploy tool rather than a
PL/pgSQL `EXCEPTION` block — each `EXCEPTION` block is a subtransaction, and thousands of
them create their own contention.

`LOCK TABLE bookings IN ACCESS EXCLUSIVE MODE NOWAIT;` is the zero-queue variant: it fails
immediately rather than entering the lock queue at all.

Do not use `statement_timeout` as the safety net for DDL. It cannot distinguish waiting for a
lock from doing useful work, so it will happily kill a `CREATE INDEX CONCURRENTLY` at 95%.

## Adding a column

```sql
-- catalogue only, whatever the table size
ALTER TABLE bookings ADD COLUMN door_code text;
ALTER TABLE bookings ADD COLUMN guests integer NOT NULL DEFAULT 1;
ALTER TABLE bookings ADD COLUMN opened_at timestamptz NOT NULL DEFAULT now();
```

`now()` is `STABLE`, so the third statement stores one value in the catalogue and does not
touch the heap — measured by `pg_class.relfilenode` staying the same. Guidance that lists
`DEFAULT now()` as a rewrite is wrong; what rewrites is a **volatile** default:

```sql
-- rewrites the table and every index
ALTER TABLE bookings ADD COLUMN jitter double precision NOT NULL DEFAULT random();
```

Check rather than guess:

```sql
SELECT proname, provolatile   -- i = immutable, s = stable, v = volatile
FROM pg_proc WHERE proname IN ('now', 'clock_timestamp', 'gen_random_uuid', 'uuidv7');
```

The safe form for a volatile default on a large table is: add the column nullable, `SET
DEFAULT` so new rows are covered, backfill the old rows in batches, then add the `NOT NULL`
constraint as below.

Adding a `STORED` generated column rewrites too, so on a large live table index the expression
instead (`CREATE INDEX CONCURRENTLY ... (lower(guest_name))`), or add a plain column with a
trigger and backfill it.

## Making a column NOT NULL

A bare `SET NOT NULL` scans the whole table under `ACCESS EXCLUSIVE`. On PG 18, not-null
constraints are first-class catalogue entries, so they can be added unvalidated:

```sql
-- PG 18+
ALTER TABLE bookings ADD CONSTRAINT bookings_channel_nn NOT NULL channel NOT VALID;
ALTER TABLE bookings VALIDATE CONSTRAINT bookings_channel_nn;
```

After the first statement `pg_attribute.attnotnull` is already true — new and updated rows are
rejected immediately — while `pg_constraint.convalidated` stays false until the second
statement finishes its concurrent-friendly scan.

Note that the syntax is `ADD CONSTRAINT <name> NOT NULL <column> NOT VALID`. The forms
`ALTER COLUMN ... SET NOT NULL NOT VALID` and `VALIDATE NOT NULL ON <column>` appear in some
guides and are syntax errors on PG 18+.

On 15–17 the equivalent is to let a validated `CHECK` do the proving:

```sql
ALTER TABLE bookings ADD CONSTRAINT bookings_channel_nn
  CHECK (channel IS NOT NULL) NOT VALID;
ALTER TABLE bookings VALIDATE CONSTRAINT bookings_channel_nn;
ALTER TABLE bookings ALTER COLUMN channel SET NOT NULL;   -- skips its scan
ALTER TABLE bookings DROP CONSTRAINT bookings_channel_nn;
```

## Changing a column's type

Most type changes rewrite. `integer` → `bigint` does; `varchar(n)` → `text` and widening a
`varchar`/`numeric` do not, because the new type is binary-coercible from the old. When in
doubt, test on a copy and compare `pg_class.relfilenode` before and after.

The non-blocking pattern is add, backfill, swap:

```sql
ALTER TABLE shipments ADD COLUMN weight_new numeric(12,3);
-- backfill in batches (below), plus a trigger or dual-write so new rows stay in sync
ALTER TABLE shipments ALTER COLUMN weight_new SET DEFAULT 0;
-- then, in one short transaction:
BEGIN;
  ALTER TABLE shipments DROP COLUMN weight;
  ALTER TABLE shipments RENAME COLUMN weight_new TO weight;
COMMIT;
```

The swap still needs `ACCESS EXCLUSIVE`, but only for a catalogue update, so it fits inside a
short `lock_timeout`.

## Adding indexes and unique constraints

Concurrent index creation is covered in `indexing.md`; the migration-specific points are that
it cannot be inside a transaction block and that a failed build leaves an invalid index.

For a unique constraint without a long lock, build the index first and adopt it:

```sql
CREATE UNIQUE INDEX CONCURRENTLY bookings_share_token_key ON bookings (share_token);
ALTER TABLE bookings ADD CONSTRAINT bookings_share_token_key
  UNIQUE USING INDEX bookings_share_token_key;   -- instant, reuses the index
```

The same trick promotes an index to a primary key, which additionally needs the columns to be
provably `NOT NULL` first — do that with the `NOT VALID` constraint pattern above so the
`ADD CONSTRAINT ... PRIMARY KEY USING INDEX` step stays instant.

## Adding foreign keys and checks

```sql
ALTER TABLE bookings ADD CONSTRAINT bookings_venue_fk
  FOREIGN KEY (venue_id) REFERENCES venues (id) NOT VALID;   -- no scan
ALTER TABLE bookings VALIDATE CONSTRAINT bookings_venue_fk;  -- concurrent-friendly
```

Adding the constraint locks `venues` as well as `bookings`, at `SHARE ROW EXCLUSIVE`. And
Postgres indexes the referenced column automatically but never the referencing one, so pair
every new foreign key with `CREATE INDEX CONCURRENTLY ON bookings (venue_id)` — otherwise
each delete or key update on `venues` scans `bookings`.

Postgres has no `ADD CONSTRAINT IF NOT EXISTS`. For an idempotent migration, test the
catalogue:

```sql
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'bookings_venue_fk') THEN
    ALTER TABLE bookings ADD CONSTRAINT bookings_venue_fk
      FOREIGN KEY (venue_id) REFERENCES venues (id) NOT VALID;
  END IF;
END $$;
```

## Dropping and renaming

`DROP COLUMN` is a catalogue update: the column is marked dropped and the bytes stay in every
existing row until those rows are rewritten. Two consequences. Space is not returned until
`VACUUM FULL` or a natural rewrite, and the values are still recoverable from the heap — for
sensitive data, rewrite the table or dump and restore.

`RENAME COLUMN` is instant and breaks every view, function and client that names the column.
For a zero-downtime rename, use the same add/dual-write/backfill/switch/drop sequence as a
type change.

`DROP COLUMN` also drops every index and table constraint that includes the column, without
mentioning it — a multicolumn `UNIQUE` disappears along with any one of its columns. It fails only
when something outside the table depends on the column, such as a view or another table's
foreign key. Read `\d` first; do not reach for `CASCADE` to get past the error.

## Batched backfills

Check first whether a backfill is needed at all. When every existing row gets the same
constant, `ADD COLUMN ... NOT NULL DEFAULT <constant>` stores the value in the catalogue: no
rewrite, no `UPDATE`, no validation scan. Drop the default afterwards if writers must supply the
value. Backfill only values that are computed per row.

One `UPDATE` over a large table is the single most common way to take a database down: it
writes a new version of every row, floods WAL and any replicas, roughly doubles the table's
on-disk size with dead tuples, and cannot be interrupted without losing all of it.

```sql
-- driven from the application, one transaction per batch
UPDATE bookings
SET    search_name = lower(guest_name)
WHERE  id IN (SELECT id FROM bookings
              WHERE search_name IS NULL
              ORDER BY id
              LIMIT 10000
              FOR UPDATE SKIP LOCKED);
```

Batch by primary key, keep each batch small enough to finish inside a second or two, sleep
between batches so autovacuum can keep up, and watch replication lag while it runs:

```sql
SELECT application_name, state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS replay_lag_bytes
FROM pg_stat_replication;
```

If the backfill is racing live writes, add a trigger or dual-write in the application so new
rows land correct, and make the batch predicate `WHERE new_col IS NULL` so it converges.

## Rollback planning

Write the down path before running the up path, and name the statements that have none:
`DROP COLUMN`, `TRUNCATE`, `DELETE`, `DROP TABLE`, and any lossy `ALTER COLUMN TYPE`. For
those, the rollback is a restore, which means the real prerequisite is a verified backup and a
known restore time.

Reversible steps to prefer while a change is in flight: add the new column rather than
changing the old one; keep dual writes until the read path has been switched and observed;
drop the old column in a later, separate deploy.

## Rehearsal

Restore a copy of production and run the exact sequence against it. That catches constraint
violations, cast failures and duration. It does **not** catch lock contention, deadlocks or
replication lag, because those need concurrent load — so for the locking questions, reason
from the matrix above and keep the `lock_timeout` short.

`BEGIN; ALTER TABLE ...; ROLLBACK;` is a legitimate rehearsal on the real server for anything
that does not rewrite: DDL in Postgres is transactional, so the statement's lock level and
error behaviour can be observed without keeping the change.

## Upgrading to PostgreSQL 19

Check these breaking changes and silent traps before and after `pg_upgrade` or dump/restore
to PG 19:

- **Removed or changed `postgresql.conf` parameters:**
  - `io_workers` was **removed** (fatal startup error if carried over) — replace with
    auto-scaling `io_min_workers` (default 2), `io_max_workers` (default 8),
    `io_worker_idle_timeout` and `io_worker_launch_interval` (`io_method = worker`).
  - `max_locks_per_transaction` default doubled from `64` to `128` due to lock-allocation
    changes — double any explicit PG 18 setting to preserve lock capacity (including on
    standbys) and monitor `pg_stat_lock.fastpath_exceeded` for lock-manager overflow.
  - `jit` changed to **`off` by default** (opt in per role/session for heavy analytics);
    `log_lock_waits` changed to **`on` by default**; `default_toast_compression` changed to
    `lz4`; `md5_password_warnings` is `on` by default; `escape_string_warning` and RADIUS
    authentication were removed.
- **`pg_upgrade` and dump blockers:**
  - `btree_gist` indexes on `inet`/`cidr` block `pg_upgrade` (drop and rebuild with core GiST).
  - Carriage returns or line feeds in database, role or tablespace names block `pg_upgrade`.
  - `standard_conforming_strings` is forced always `on` on PG 19 — dumps created by pre-19
    `pg_dump`/`pg_dumpall` with `standard_conforming_strings = off` will not load cleanly.
- **Silent post-upgrade reindex requirement (ICU / non-libc locales & stemmers):**
  - PG 19 changed full-text search and `pg_trgm` to classify characters using the database's
    locale provider instead of libc, and updated several Snowball stemmers (Dutch, English,
    French, German, etc.). `pg_upgrade` does **not** warn or reindex automatically.
  - On any database with `datlocprovider <> 'c'` (e.g., ICU, especially with `datctype = 'C'`),
    recompute stored `tsvector` generated columns via
    `ALTER TABLE t ALTER COLUMN col SET EXPRESSION AS (...)` and rebuild every FTS and
    `pg_trgm` index with `REINDEX INDEX CONCURRENTLY`.

<!-- sources: postgresql-docs, timescale-pg-aiguide, neon-postgres-skills, supabase-postgres-bp, microsoft-postgres-skills -->
