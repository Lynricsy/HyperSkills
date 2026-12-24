# Azure Cosmos DB for NoSQL

Verified against: Azure Cosmos DB for NoSQL product documentation (`MicrosoftDocs/azure-docs`)
and `AzureCosmosDB/cosmosdb-agent-kit`. Claims are `[official]`.

Scope: Azure Cosmos DB for NoSQL control-plane choices, partitioning, indexing policy syntax,
capacity modes, consistency, backup, native SQL RBAC, and the SDK/network pitfalls that break
production workloads. PostgreSQL, Cosmos DB for PostgreSQL (vCore), MongoDB vCore, and AI/RAG
agent frameworks (LangChain/LangGraph checkpoints) are out of scope here.

## Contents

- [Partitioning and data modeling](#partitioning-and-data-modeling)
- [Indexing policy syntax and traps](#indexing-policy-syntax-and-traps)
- [Capacity modes and throughput](#capacity-modes-and-throughput)
- [Consistency, multi-region writes and backup](#consistency-multi-region-writes-and-backup)
- [Data-plane SQL RBAC and local auth](#data-plane-sql-rbac-and-local-auth)
- [SDK and network pitfalls](#sdk-and-network-pitfalls)

## Partitioning and data modeling

- **20 GB logical partition ceiling and 10,000 RU/s per physical partition.** No single logical
  partition key value can grow past **20 GB** (data + index); writes fail with
  `PartitionKeyRangeIsFull` and Cosmos DB cannot split a single logical partition value. Any
  per-tenant, per-device, or append-only key that accumulates unbounded history will hit this
  ceiling.
- **Hierarchical partition keys (HPK) bound growth without losing prefix scoping.**
  Declare up to 3 levels at container creation (`kind: MultiHash`, `version: 2`, for example
  `["/deviceId", "/readingDay"]`). Queries filtering on `/deviceId` alone still target only that
  device's physical partitions, while adding `/readingDay` caps every logical partition well
  below 20 GB.
- **Partition keys are immutable at both the container and item level.**
  - Changing a container's partition key path requires creating a new container and migrating
    data.
  - Changing an item's partition key value cannot be done in place: calling `ReplaceItemAsync`
    with a changed partition key never moves the document (it returns `404` or a key mismatch;
    an upsert leaves a stale duplicate in the old partition). Never partition on a field the
    application updates, such as `/assignedTechnician` — moving an item requires a non-atomic
    delete + create.
- **Hard item limits:** 2 MB maximum item size (keep well below; store large blobs in Azure
  Storage and keep a reference in Cosmos DB), 128-level nesting depth, and `id` must not contain
  `/`, `\`, `?`, or `#`.
- **Unique keys** are scoped to a single logical partition (not container-wide) and can only be
  defined when the container is created.
- **TTL expiration** is relative to the item's `_ts` (last update) and deletes expired items with
  background leftover RU/s without failing active requests.

## Indexing policy syntax and traps

- **Default policy indexes everything (`includedPaths: ["/*"]`, `excludedPaths: [{"path": "/\"_etag\"/?"}]`).**
  Every indexed path costs write RU/s and storage. For write-heavy containers or documents with
  large unqueried payloads, either exclude unused subtrees or switch to an exclude-all baseline
  (`excludedPaths: [{"path": "/*"}]`) and include only queried paths.
- **Path syntax distinguishes scalars, arrays, and subtrees — using `/?` on an object leaves
  nested fields indexed:**

| Suffix | Matches | Example |
|---|---|---|
| `/?` | Scalar leaf only (string, number, bool, null) | `/firmware/?`, `/"_etag"/?` |
| `/*` | Terminal wildcard — node and **all descendants** (object/array subtree); must be the last segment | `/rawTrace/*`, `/calibration/*` |
| `/[]` | Array element traversal (never use `*` mid-path) | `/items/[]/sku/?`, `/events/[]/payload/*` |

  Writing `{"path": "/rawTrace/?"}` for a JSON object excludes only a scalar value at
  `/rawTrace` and silently continues indexing every nested property inside the object. Writing
  `*` in the middle of a path (such as `/items/*/name/?`) is rejected at container creation/update.
- **`CreateContainerIfNotExists` silently ignores indexing policy changes on existing
  containers.** If the container already exists, the call succeeds (200) and discards the
  supplied `IndexingPolicy`. Update an existing container explicitly via Bicep/ARM or
  `ReplaceContainerAsync`, read the container definition back, and wait for asynchronous
  `indexTransformationProgress` to reach 100% before relying on new indexes.
- **Composite index sort directions must match all paths or reverse all paths.**
  - A single-property `ORDER BY` uses a range index even on cross-partition queries — no
    composite index is required.
  - A multi-property `ORDER BY` requires a composite index with the exact same path sequence and
    either the exact declared directions or **every** direction reversed. A composite index on
    `(site ASC, voltage DESC)` serves `(site ASC, voltage DESC)` and
    `(site DESC, voltage ASC)`, and **fails** `(site ASC, voltage ASC)` with no scan
    fallback. (If `site` is equality-filtered in `WHERE`, drop it from `ORDER BY` so a range
    index on `/voltage/?` suffices.)
  - Composite path strings omit trailing `/?` and `/*` (implicit scalar leaf), using `/[]` only
    for array traversal.

## Capacity modes and throughput

| Mode | Scaling & billing | Hard constraints |
|---|---|---|
| Manual provisioned | Fixed RU/s floor (min 400 RU/s) billed 24/7 | Best for steady utilization (>66% of peak); no automatic burst above provisioned ceiling |
| Autoscale provisioned | Scales automatically between **10% and 100%** of max RU/s (billed per hour at peak RU/s used in that hour) | Best default for variable or unpredictable production workloads |
| Serverless | Pay-per-RU consumed, no minimum RU/s | **Account-level**, **single-region only** (no multi-region reads or writes), no shared database throughput, ~5,000 RU/s burst ceiling per physical partition |

- **Capacity-mode migration is asymmetric and one-way:**
  - **Provisioned → Serverless** is **not** supported in place. You must provision a new
    Serverless account and migrate the data (change feed or bulk copy).
  - **Serverless → Provisioned** **is** supported in place (one-way; cannot convert back). Every
    container converts to manual provisioned throughput (`partitions × 5,000 RU/s`), after which
    you can switch containers to autoscale.
- **Database-level vs container-level throughput:** Shared database throughput reduces cost across
  many low-traffic containers (400 RU/s floor shared), while dedicated container throughput
  isolates latency-critical or high-volume (>10,000 RU/s) containers from noisy neighbors. You
  can mix both in one database.

## Consistency, multi-region writes and backup

- **Consistency levels and read RU cost:**
  - **Session** (recommended default): read-your-own-writes within a client session, 1× read RU.
    Across load-balanced app instances (such as multiple AKS pods), session guarantees require
    either propagating the session token or routing a user to the same client instance.
  - **Strong**: linearizable reads, **2× read RU cost** vs Session/Eventual, higher write latency
    across regions, and **incompatible with multi-region writes** (deployment or enablement is
    rejected).
  - **Bounded Staleness**: 2× read RU cost; generally an anti-pattern with multi-region writes.
  - **Consistent Prefix / Eventual**: 1× read RU cost when session ordering is not required.
- **Multi-region writes** replicate writes across regions and default to last-write-wins on `_ts`.
  Use optimistic concurrency (`IfMatchEtag`, retry on `412`) and an explicit conflict-resolution
  policy rather than silent overwrites; also confirm regional data-residency compliance before
  enabling active-active replication across geographies.
- **Backup mode (Periodic vs Continuous PITR):**
  - Default **Periodic** backup runs every 4 hours, retains 2 copies, and requires opening an
    Azure support ticket to restore — no self-service point-in-time restore.
  - **Continuous** backup (`Continuous7Days` or `Continuous30Days`) provides self-service
    point-in-time restore (`az cosmosdb restore`) into a new account without consuming container
    RU/s, and **supports multi-region write accounts**.
  - Upgrading an existing account from Periodic to Continuous is supported, but it is a
    **one-way** change (cannot revert to Periodic). Enable Continuous at account creation for
    production workloads.

```bash
az cosmosdb create \
  --name cosmos-telemetry-prod \
  --resource-group rg-telemetry-prod \
  --backup-policy-type Continuous \
  --continuous-tier Continuous7Days \
  --disable-local-auth true
```

## Data-plane SQL RBAC and local auth

- **Cosmos DB NoSQL data-plane RBAC is a separate plane from Azure ARM RBAC.** Assigning any
  built-in ARM role on the account via `az role assignment create`, up to and including `Owner`,
  grants only management-plane permissions (account configuration and key listing) and zero
  data-plane `dataActions`. Once local auth is disabled, runtime item reads/writes fail with
  `403`.
- **Use Cosmos DB SQL role assignments** (`az cosmosdb sql role assignment create` or Bicep
  `Microsoft.DocumentDB/databaseAccounts/sqlRoleAssignments`) with the built-in data-plane role
  definition IDs, scoped to the narrowest database or container (`/dbs/<db>/colls/<coll>`):
  - `Cosmos DB Built-in Data Reader`: `00000000-0000-0000-0000-000000000001`
  - `Cosmos DB Built-in Data Contributor`: `00000000-0000-0000-0000-000000000002`

```bash
az cosmosdb sql role assignment create \
  --account-name cosmos-telemetry-prod \
  --resource-group rg-telemetry-prod \
  --role-definition-id 00000000-0000-0000-0000-000000000001 \
  --principal-id <managed-identity-object-id> \
  --scope "/dbs/telemetry/colls/readings"
```

- **Disable local authentication (`disableLocalAuth: true`).** Account master keys are
  full-account bearer credentials with no per-identity audit trail and bypass data-plane RBAC
  entirely. Leave local auth disabled from day one and authenticate via Entra ID managed
  identity (`DefaultAzureCredential` with explicit `ManagedIdentityClientId` / `AZURE_CLIENT_ID`).

## SDK and network pitfalls

- **One singleton `CosmosClient` per process.** `CosmosClient` is thread-safe and owns TCP
  connections, routing caches, and the Session-consistency token cache. Instantiating it per
  request causes socket/SNAT exhaustion, high latency, and silent loss of read-your-writes
  session tokens.
- **Point reads (`ReadItemAsync(id, partitionKey)`) beat SQL queries.** A point read of a 1 KB
  item costs ~1 RU and bypasses the query engine; a SQL query that filters on the same `id` and
  partition key costs ~2.8+ RU and adds query-pipeline latency. Always set `PartitionKey` on
  `QueryRequestOptions` when querying a single partition, project only needed fields instead of
  `SELECT *`, and handle a missing item explicitly: a point read throws `404`, a query returns an
  empty page.
- **Direct vs Gateway connection mode and firewall ports:**
  - **Direct** (default in .NET/Java SDKs) talks directly to backend replicas for lower latency
    and higher throughput, but requires outbound **TCP 10000–20000** (in addition to **TCP 443**;
    on private endpoints, backend ports can span the full 0–65535 range).
  - Where outbound traffic is limited to **TCP 443**, Direct mode fails with timeouts / `503`.
    Either open TCP 10000–20000 to the Cosmos DB service tag or configure
    `ConnectionMode.Gateway` (HTTPS 443 only).
- **Multi-region locality:** Set `ApplicationRegion` / `ApplicationPreferredRegions` per
  deployment so the SDK routes reads and writes to the local region instead of defaulting to the
  account's primary write region.

<!-- sources: cosmosdb-agent-kit, azure-docs -->
