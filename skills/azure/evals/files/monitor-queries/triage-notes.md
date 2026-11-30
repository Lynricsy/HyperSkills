# Production Latency Triage Notes (`api-checkout` on AKS + Application Insights)

## 1. Application Insights KQL Queries Run by On-Call

Query A (executed via `az monitor app-insights query --app ai-checkout-prod ...` against the `Microsoft.Insights/components` resource):
```kusto
AppRequests
| where TimeGenerated > ago(2h)
| where AppRoleName == "api-checkout"
| summarize p95 = percentile(DurationMs / 1ms, 95), total = count()
```
Result: failed with table/column error.

On-call switched to Query B on the same component endpoint (sampling is enabled at 20% adaptive sampling):
```kusto
requests
| where timestamp > ago(2h)
| where cloud_RoleName == "api-checkout"
| summarize total_requests = count(),
            failed_requests = countif(success == false),
            p95_ms = percentile(duration / 1ms, 95)
```
On-call reported:
1. "Query B failed on `duration / 1ms` — what unit is `duration`?"
2. "Once we dropped `/ 1ms`, `total_requests` was 12,400 so traffic dropped 80%, and `p95_ms` is 38 ms so customer latency is totally healthy."

## 2. Exception & Trace Correlation Attempt
On-call ran:
```kusto
AppExceptions
| where TimeGenerated > ago(2h)
| join kind=inner (AppDependencies | where Success == false) on $left.Id == $right.Id
```
and also searched:
```kusto
AppTraces
| where TimeGenerated > ago(2h)
| where Message has "connection"
```
Result: the `AppExceptions` join failed (column not found), and the `AppTraces` search timed out / returned 50,000+ noise rows from normal HTTP headers and debug logs.

## 3. AKS CPU Throttling & Redis Cache Pressure Conclusion
On-call checked Container Insights `Perf` and Log Analytics `InsightsMetrics` (`Namespace == "container.azm.ms/prometheus"`):
- CPU usage in `Perf` is 45% of node capacity.
- No Redis eviction series appeared in `InsightsMetrics`.
- Querying the Azure Monitor Workspace Prometheus endpoint returned `403 Forbidden`.
On-call concluded: "CPU throttling and Redis memory evictions are ruled out — both look clean in Log Analytics."
