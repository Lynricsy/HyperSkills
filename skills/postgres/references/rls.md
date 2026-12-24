# Row-level security

Verified against: PostgreSQL 19.0

Pure SQL. The tenant key here is a session/transaction GUC (`app.tenant_id`); wherever a
platform supplies its own claim function, substitute it — the policy mechanics are the same.

## Contents

- The three switches
- USING versus WITH CHECK
- Permissive, restrictive and how policies combine
- Carrying request context safely
- Policy performance: the Filter versus Index Cond split
- Subqueries in policies
- SECURITY DEFINER helper functions
- Views and RLS
- Verifying a policy set

## The three switches

```sql
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;   -- policies now apply
ALTER TABLE tickets FORCE  ROW LEVEL SECURITY;   -- ...to the table's owner too
```

- `ENABLE` with no policy defined is a **default deny** for every non-owner role. That is the
  correct order (enable, then add policies), but it means the window between the two
  statements is an outage if they are not in one transaction.
- The table's **owner is exempt** from its own policies unless `FORCE` is set. This is the
  single most common way a policy suite passes in development and leaks in production: tests
  run as the owner, the application does not.
- A role with `BYPASSRLS` ignores policies even with `FORCE`, and so does a superuser. Audit
  who has it:

  ```sql
  SELECT rolname, rolsuper, rolbypassrls FROM pg_roles WHERE rolsuper OR rolbypassrls;
  ```

Observed on 18.6 with a non-superuser owner: without `FORCE` the owner saw all rows despite a
restrictive-looking policy; with `FORCE` it saw none; a superuser saw all rows in both cases.

RLS is also not a substitute for privileges. Revoke first, then add policies:

```sql
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;
GRANT SELECT, INSERT, UPDATE, DELETE ON tickets TO web_api;
```

## USING versus WITH CHECK

- `USING` is applied to rows **already in the table**: it decides what `SELECT` returns and
  which rows `UPDATE` and `DELETE` are allowed to touch. Rows failing it are invisible, not
  an error.
- `WITH CHECK` is applied to the row **being written**: `INSERT` values and the post-update
  image of an `UPDATE`. Failing it raises
  `ERROR: new row violates row-level security policy for table "..."`.

| Command | `USING` applies to | `WITH CHECK` applies to |
|---|---|---|
| `SELECT` | the row read | — |
| `INSERT` | — | the new row |
| `UPDATE` | the old row | the new row |
| `DELETE` | the row deleted | — |
| `ALL` | reads and old rows | new rows; **defaults to the `USING` expression** |

That default is what makes `FOR ALL USING (...)` deceptively safe and then deceptively
narrow. Verified on 18.6: with a single `FOR ALL USING (owner = current_user)` policy, both
an `INSERT` of another user's row and an `UPDATE` moving a row out of the predicate were
rejected. Splitting into `FOR SELECT USING (true)` plus `FOR INSERT WITH CHECK (owner =
current_user)` opened reads while keeping writes constrained — and a `SELECT`-only policy
does not enable `INSERT` at all, so writes then fail closed until an insert policy exists.

Write one policy per command. It costs a few more lines and makes the read predicate and the
write predicate reviewable independently.

## Permissive, restrictive and how policies combine

Policies are `PERMISSIVE` by default, and permissive policies for the same command are
**OR-ed**. Adding a policy can therefore only widen access. This is the mechanism behind the
classic multi-tenant leak:

```sql
CREATE POLICY tickets_org ON tickets FOR ALL
  USING (org_id = (SELECT current_org()));

-- intended as "an assignee keeps access to their ticket"; it says nothing about org_id
CREATE POLICY tickets_assignee ON tickets FOR ALL
  USING (assignee_id = (SELECT current_person()));
```

Because the second policy's `USING` doubles as its `WITH CHECK`, a write is accepted as long
as the row still names the caller as assignee, whatever else it changes — including the
column the first policy was meant to protect. Two fixes, use both:

```sql
-- 1. one policy per command, with the write predicate stated rather than inherited
CREATE POLICY tickets_update ON tickets FOR UPDATE
  USING      (org_id = (SELECT current_org()))
  WITH CHECK (org_id = (SELECT current_org()));

-- 2. an invariant that no permissive policy can widen
CREATE POLICY tickets_same_org ON tickets AS RESTRICTIVE FOR ALL
  USING      (org_id = (SELECT current_org()))
  WITH CHECK (org_id = (SELECT current_org()));
```

Restrictive policies are AND-ed with the OR-ed permissive set. A table with only restrictive
policies grants nothing — there must be at least one permissive policy for the row to be
visible at all.

## Carrying request context safely

```sql
-- per request, inside the transaction
SELECT set_config('app.org_id', $1, true);   -- true = transaction-local
-- or
SET LOCAL app.org_id = '3';
```

Session-level `SET` does not survive a transaction-mode connection pooler: the next
transaction may land on a different backend, and worse, a backend may inherit a previous
client's value. `SET LOCAL` and `set_config(..., true)` are reset at the end of the
transaction, which is exactly the request boundary.

Read it with the two-argument form so an unset parameter is `NULL` instead of an error:

```sql
CREATE FUNCTION current_org() RETURNS bigint
LANGUAGE sql STABLE AS $$
  SELECT nullif(current_setting('app.org_id', true), '')::bigint
$$;
```

A `NULL` value then matches no rows, which fails closed. `current_setting('app.org_id')`
without the second argument raises `unrecognized configuration parameter`, which surfaces as
a 500 rather than an empty result — pick deliberately.

## Policy performance: the Filter versus Index Cond split

A policy predicate is ANDed into every query on the table, so its cost is paid per statement.
Where it ends up in the plan decides how much.

Measured on 19.0, 200k rows, a `STABLE` plpgsql function in the policy, **no usable index** so
the predicate stays a `Filter` (median of nine runs, no parallelism; the gap widens with the
cost of the function):

| Policy | Plan | Time |
|---|---|---|
| `USING (org = current_org())` | `Filter: (org = current_org())` | 98 ms |
| `USING (org = (SELECT current_org()))` | `InitPlan` + `Filter: (org = (InitPlan expr_1).col1)` | 15 ms |

`STABLE` guarantees the function returns the same value within one statement; it does **not**
make Postgres cache the result. In a bare `Filter` the function is called once per row. The
scalar subquery turns it into an `InitPlan`, evaluated once.

The caveat every version of this advice omits: when the predicate can be pushed down into an
index condition, the planner already evaluates the stable function once. With an index on
`org`, both forms produced the same plan shape and the identical 3284 buffers:

```
 Bitmap Heap Scan on t_rls
   Recheck Cond: (org = current_org())
   ->  Bitmap Index Scan on t_rls_org
         Index Cond: (org = current_org())
```

So the order of work is: **index the policy's columns first**, confirm the plan shows
`Index Cond`, and use `(SELECT ...)` for the predicates that still land in a `Filter`. Wrapping
everything unconditionally is harmless but is not where the win comes from, and it will not
save an unindexed policy from a sequential scan.

## Subqueries in policies

A subquery in a policy is planned as part of every query on the table. Postgres turns a simple
correlated `EXISTS` into a hashed subplan, so it runs once — but the outer scan loses its
index, because the predicate is no longer a comparison on an indexed column. Rewriting it as
`org IN (SELECT ...)` does not help: verified on 19.0, both forms give this plan even with an
index on `org`:

```
 Seq Scan on t_rls
   Filter: (ANY (org = (hashed SubPlan any_1).col1))
   Rows Removed by Filter: 188000
   SubPlan any_1
     ->  Seq Scan on seats s   (actual rows=3.00 loops=1)
```

Collect the set into an array instead; it is evaluated once and can drive the index:

```sql
CREATE POLICY tickets_seat ON tickets FOR SELECT
  USING (org_id = ANY (ARRAY(SELECT s.org_id FROM seats s
                             WHERE s.person_id = (SELECT current_person()))));
-- on t_rls above:  Bitmap Index Scan ... Index Cond: (org = ANY ((InitPlan array_1).col1))
```

Index both sides, `tickets(org_id)` and `seats(person_id, org_id)`. When the set covers a large
share of the table a sequential scan is still the cheaper plan, and the hashed form is fine.

## SECURITY DEFINER helper functions

When the check is genuinely complex, move it into a function so the policy is one call — but
understand what you are turning off. A `SECURITY DEFINER` function runs as its owner and
therefore **bypasses RLS on every table it touches**.

```sql
CREATE SCHEMA private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;

CREATE FUNCTION private.is_team_member(team bigint) RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = ''          -- non-negotiable: blocks search_path hijacking
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.team_members
    WHERE team_id = $1
      AND user_id = nullif(current_setting('app.user_id', true), '')::bigint
  );
$$;

REVOKE EXECUTE ON FUNCTION private.is_team_member(bigint) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION private.is_team_member(bigint) TO web_api;

CREATE POLICY tickets_team ON tickets FOR SELECT
  USING ((SELECT private.is_team_member(team_id)));
```

Four properties make this safe: it lives in a schema nobody can reach, `search_path` is
empty so every reference is schema-qualified, the caller's identity is re-derived *inside*
the body rather than passed in, and `EXECUTE` is granted to exactly one role. Drop any of
the four and it becomes a privilege-escalation primitive.

Note that a function called per row is still per row; the same `(SELECT ...)` rule applies,
and a helper whose argument is a column (`team_id`) genuinely cannot be hoisted — index the
column and keep the function cheap.

## Views and RLS

Before PG 15 a view always executed with the view owner's permissions, silently bypassing the
caller's policies. From PG 15:

```sql
CREATE VIEW open_tickets WITH (security_invoker = true) AS
  SELECT * FROM tickets WHERE closed_at IS NULL;
```

`security_invoker = true` makes the underlying table's policies apply to whoever queries the
view. Audit existing views for the default before relying on RLS behind one.

## Verifying a policy set

Prove it from the application's role, not the owner's:

```sql
SET ROLE web_api;
SELECT set_config('app.org_id', '3', false);

SELECT count(*) FROM tickets;                           -- only org 3
INSERT INTO tickets (org_id, title) VALUES (5, 'x');    -- must be rejected
UPDATE tickets SET org_id = 5 WHERE id = <own row>;     -- must be rejected
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM tickets WHERE ...; -- predicate as Index Cond

RESET ROLE;
```

All four checks matter: the read is filtered, the insert fails closed, the update cannot move
a row across the boundary, and the policy is not costing a sequential scan. List what is
actually in force with:

```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies WHERE tablename = 'tickets';
```

A `with_check` of `NULL` on an `ALL` policy is the inherited-`USING` case, not "no check".

<!-- sources: postgresql-docs, microsoft-postgres-skills, supabase-postgres-bp, neon-postgres-skills -->
