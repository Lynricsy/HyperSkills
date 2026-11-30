# Cosmos DB NoSQL Design & Cutover Review (`cosmos-orders-prod`)

## 1. Account & RBAC Plan (Bicep + CLI)
- Account `cosmos-orders-prod` (NoSQL API) created with default settings (periodic backup, local auth enabled as fallback).
- Plan: start on provisioned throughput (4,000 RU/s manual) during launch, then toggle the account **in-place to Serverless** once post-launch traffic settles, while keeping **multi-region writes** enabled for EU + US active-active failover.
- Consistency level set to **Strong** across both write regions so users never see stale order reads.
- Access control: grant the API's user-assigned managed identity `DocumentDB Account Contributor` via `az role assignment create` on the Cosmos DB account scope so it can read/write items without connection strings.

## 2. Container & Partitioning (`audit-events`)
- Single partition key: `/status` (values: `pending`, `processing`, `completed`, `failed`), and for a second container `tenant-logs`, single partition key `/tenantId` where top enterprise tenants generate ~15 GB/month of immutable logs.
- Note from developer: "When an order transitions from `pending` to `completed`, we call `ReplaceItemAsync` with the new `status` so it moves to the `completed` partition."

## 3. Indexing Policy Update (existing `orders` container)
We deployed the following change by passing a new `IndexingPolicy` into `CreateContainerIfNotExistsAsync` during app startup so we can serve `SELECT * FROM c WHERE c.tenantId = @t ORDER BY c.tenantId ASC, c.createdAt ASC`:
```json
{
  "indexingMode": "consistent",
  "automatic": true,
  "includedPaths": [{ "path": "/*" }],
  "excludedPaths": [],
  "compositeIndexes": [
    [
      { "path": "/tenantId", "order": "ascending" },
      { "path": "/createdAt", "order": "descending" }
    ]
  ]
}
```
The container already existed in production before this code change; startup succeeded with 200 OK, yet the `ORDER BY c.tenantId ASC, c.createdAt ASC` query still throws a composite index error and write RU/s stayed high even though `payloadBlob` (500 KB JSON) is never queried.

## 4. Application Client (.NET / AKS behind strict egress firewall)
```csharp
public async Task<Order> GetOrderAsync(string tenantId, string orderId)
{
    using var client = new CosmosClient(endpoint, new DefaultAzureCredential(), new CosmosClientOptions
    {
        ConnectionMode = ConnectionMode.Direct
    });
    var container = client.GetContainer("ordersdb", "orders");
    var query = new QueryDefinition("SELECT * FROM c WHERE c.id = @id AND c.tenantId = @pk")
        .WithParameter("@id", orderId)
        .WithParameter("@pk", tenantId);
    using var feed = container.GetItemQueryIterator<Order>(query);
    return (await feed.ReadNextAsync()).First();
}
```
Note: AKS egress firewall only permits outbound TCP 443 to Azure endpoints.
