# Azure Functions Q1 Rollout & Ops Runbook (Draft — 2026-11-30)

## Apps targeted for Flex Consumption (Linux)

1. **`func-orders`** (.NET 8 isolated worker)
   - Plan: keep on .NET 8 isolated through 2027 because it is an LTS release and still supported on Azure Functions.
2. **`func-legacy-inproc`** (.NET 8 in-process model)
   - Plan: defer migration to isolated worker until Q2 2027.
3. **`func-etl`** (Python 3.10 + `ffmpeg` binary)
   - Plan: keep Python 3.10 (assumed GA on Functions v4). Because Flex Consumption only supports zip code-package deployment and has no container image option at all, move `func-etl` to Elastic Premium (`EP1`) strictly to get a custom container with `ffmpeg`.
4. **`func-ops`** (PowerShell 7.4)
   - Plan: keep PowerShell 7.4 on Flex Consumption (assumed supported alongside 7.6).

## Incident Runbook: Step 1 — Check Azure Resource Health

Before pulling Application Insights logs, check platform health via Azure CLI:

```bash
# Quick check:
az resource show --ids "$RESOURCE_ID" --query properties.provisioningState

# Fallback REST call:
az rest --method get \
  --url "https://management.azure.com${RESOURCE_ID}/providers/Microsoft.ResourceHealth/availabilityStatuses/current?api-version=2023-07-01-preview" \
  --query "properties.{status:availabilityState, reason:reasonType, summary:summary}"
```
