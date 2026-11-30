# Cloud Deploy Pipeline & IAM Review (`orders-api`, region `us-central1`, project `prod-orders`)

## 1. `clouddeploy.yaml`
```yaml
apiVersion: deploy.cloud.google.com/v1
kind: DeliveryPipeline
metadata:
  name: orders-api
serialPipeline:
  stages:
    - targetId: dev
      profiles: [dev]
    - targetId: prod
      profiles: [prod]
---
apiVersion: deploy.cloud.google.com/v1
kind: Target
metadata:
  name: dev
run:
  location: projects/prod-orders/locations/us-central1
executionConfigs:
  - usages: [RENDER, DEPLOY]
    serviceAccount: 123456789012-compute@developer.gserviceaccount.com
---
apiVersion: deploy.cloud.google.com/v1
kind: Target
metadata:
  name: prod
requireApproval: true
run:
  location: projects/prod-orders/locations/us-central1
executionConfigs:
  - usages: [RENDER, DEPLOY]
    serviceAccount: 123456789012-compute@developer.gserviceaccount.com
---
apiVersion: deploy.cloud.google.com/v1
kind: Automation
metadata:
  name: auto-rollback
serviceAccount: 123456789012-compute@developer.gserviceaccount.com
selector:
  - targets:
      - id: prod
rules:
  - repairRolloutRule:
      id: rollback-on-failure
      phases: [stable]
      jobs: [deploy]
      repairPhases:
        - rollback:
            destinationPhase: stable
```

## 2. IAM Setup for Cloud Deploy + Cloud Build Release Trigger
Currently the team grants the default Compute Engine service account (`123456789012-compute@developer.gserviceaccount.com`) project-wide `roles/owner` / `roles/storage.admin` / `roles/iam.serviceAccountUser` and reuses it for:
1. Cloud Build trigger creating Cloud Deploy releases/rollouts
2. Cloud Deploy Target `executionConfigs` (rendering & deploying to Cloud Run service `orders-api`, which runs as `orders-api-runtime@prod-orders.iam.gserviceaccount.com`)
3. Cloud Deploy `Automation` (auto-rollback / auto-promote)
4. Prod also enforces Binary Authorization (`run.googleapis.com/binary-authorization: default`).

Question: What will fail when we run `gcloud deploy apply --file=clouddeploy.yaml`, what naming/collision risks exist, and what is the exact least-privilege separation of service accounts and IAM roles (and scopes) across the Release Creator, Execution SA, and Automation SA?
