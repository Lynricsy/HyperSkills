-- notes/pg19_upgrade_notes.sql
-- Context: Just upgraded from PostgreSQL 18.7 to PostgreSQL 19.0 via pg_upgrade.
-- Database uses locale_provider = icu (en-US-x-icu), has pg_trgm GIN indexes and
-- stored tsvector generated columns, and runs one async streaming read replica.

-- 1. postgresql.conf lines carried over verbatim from PostgreSQL 18.7:
--    io_workers = 4
--    max_locks_per_transaction = 64
--    # jit not set (relied on default)
--    # log_lock_waits not set
-- Symptom A: Postgres 19 fails to start with the old config.
-- Symptom B: After removing the offending parameter, our nightly 15-second analytical
--            rollup query is now ~2x slower than on PG 18.7 with the exact same plan.

-- 2. Stabilizing a skewed prepared statement with pg_plan_advice / pg_stash_advice:
--    In an existing app session that already prepared `q_orders`:
--    SELECT pg_set_stashed_advice('prod', 123456789, 'INDEX_SCAN(o orders_tenant_idx)');
--    SET pg_stash_advice.stash_name = 'prod';
--    EXPLAIN EXECUTE q_orders(42);
--    Symptom C: The plan did not change and EXPLAIN EXECUTE prints no advice feedback
--               at all, even though pg_plan_advice + pg_stash_advice are in
--               shared_preload_libraries.

-- 3. Read-your-writes on the async streaming standby after an app write on primary:
--    Primary ran: UPDATE invoices SET status = 'paid' WHERE id = $1;
--                 SELECT pg_current_wal_insert_lsn(); -> '0/1A2B3C40'
--    App then opens a REPEATABLE READ transaction on the standby:
BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT count(*) FROM tenant_settings WHERE tenant_id = $1;
WAIT FOR LSN '0/1A2B3C40' WITH (MODE 'standby_replay', TIMEOUT '0.4ms');
SELECT * FROM invoices WHERE id = $1;
COMMIT;
--    Symptom D: Fails or hangs unpredictably on the standby.
