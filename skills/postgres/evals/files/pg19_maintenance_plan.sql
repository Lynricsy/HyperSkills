-- maintenance/pg19_maintenance_plan.sql
-- Target: freshly upgraded PostgreSQL 19.0 (default postgresql.conf:
-- wal_level = replica, autovacuum_max_parallel_workers = 0,
-- autovacuum_vacuum_cost_limit = -1 / vacuum_cost_limit = 200,
-- max_repack_replication_slots = 5).
-- Free disk space on /var/lib/postgresql/data: 60 GB.
-- A 2-hour REPEATABLE READ financial reporting job runs during the same window.

-- Table inventory:
-- 1. audit_events: 85 GB heap + 25 GB indexes, NO primary key and NO unique index
--    (replica identity default). Also has one INVALID index `audit_events_old_idx`
--    left over from an aborted CREATE INDEX CONCURRENTLY last week.
-- 2. ledger_entries: 90 GB range-partitioned table (12 monthly partitions, each with PK).
-- 3. billing_archive: 40 GB table with PK, currently at age(relfrozenxid) = 1,450,000,000
--    (approaching XID wraparound).
-- 4. orders: 120 GB table with 5 large B-tree indexes; autovacuum index cleanup is slow.

-- Step 1: reclaim bloat online without blocking writes
-- (Ops note: we will also restart Postgres tonight to set wal_level = logical first
--  so REPACK CONCURRENTLY can capture changes.)
BEGIN;
REPACK (CONCURRENTLY, ANALYZE) audit_events;
REPACK (CONCURRENTLY) ledger_entries;
COMMIT;

-- Step 2: use REPACK to clear wraparound risk on billing_archive quickly
REPACK (CONCURRENTLY) billing_archive;

-- Step 3: enable parallel index autovacuum on orders (keep global config untouched)
ALTER TABLE orders SET (autovacuum_parallel_workers = 4);
