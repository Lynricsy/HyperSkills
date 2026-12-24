# Compute Engine VMs, reservations and MIG triage

Verified against: Google Compute Engine documentation on `cloud.google.com` and `google/skills`
(`compute-*`). Claims are `[official]`.

Scope: standalone Compute Engine VMs (including 4th-gen and `-metal` bare metal), on-demand
reservations, Managed Instance Group (MIG) autoscaling stalls, Spot capacity advice, and
infrastructure host-event / availability troubleshooting. GKE node pools and Autopilot belong
to the GKE reference; Kubernetes manifests belong to the `containers` skill.

## Contents

- [VM creation: 4th-gen, bare metal and hardening defaults](#vm-creation-4th-gen-bare-metal-and-hardening-defaults)
- [On-demand reservations](#on-demand-reservations)
- [MIG autoscaling and Spot capacity advice](#mig-autoscaling-and-spot-capacity-advice)
- [Host events, reboots and availability errors](#host-events-reboots-and-availability-errors)

## VM creation: 4th-gen, bare metal and hardening defaults

- **4th-gen and bare-metal disk compatibility:** 4th-gen machine series (`C4`, `N4`, `C4A`,
  `C4D`, `M4`, `X4`, `A4`) and bare metal (`-metal`) reject Persistent Disks (`pd-standard`,
  `pd-balanced`, `pd-ssd`) and require **Hyperdisk** (`hyperdisk-balanced` for boot disks).
  Check per-series Hyperdisk support before attaching data disks: `N4` supports
  `hyperdisk-balanced` and `hyperdisk-throughput`, **not** `hyperdisk-extreme` (and `C4`
  requires ≥96 vCPUs for `hyperdisk-extreme`).
- **OS image and bare-metal (`-metal`) required flags:**
  - `debian-12` (`debian-cloud`) is unsupported on `C4-metal` (no IDPF driver support); use
    `debian-13` on 4th-gen (`C4`, `N4`, `X4`) and `-metal` instances (`debian-12-arm64` /
    `debian-13-arm64` for Arm `C4A`).
  - x86 `-metal` bare-metal instances require `--network-interface=nic-type=IDPF`,
    `--maintenance-policy=TERMINATE` (bare metal cannot live-migrate), and
    `--no-shielded-secure-boot` (omit `--shielded-vtpm` and `--shielded-integrity-monitoring`,
    which are for virtualized Shielded VMs).
- **Hardened VM creation defaults (never leave defaults in production scripts):**
  - Omit public IPs with `--no-address` and place the VM on an explicit custom/Shared VPC
    `--subnet=<subnet>` (enterprise orgs commonly enforce
    `constraints/compute.skipDefaultNetworkCreation`).
  - Pass a dedicated least-privilege `--service-account=<sa>` instead of letting the VM inherit
    the Compute Engine default service account.
  - Enable IAM-governed SSH via `--metadata=enable-oslogin=TRUE` instead of project/instance SSH
    keys.
  - Enable `--shielded-secure-boot --shielded-vtpm --shielded-integrity-monitoring` on
    virtualized VMs (not `-metal`).

```bash
# Hardened 4th-gen VM example
gcloud compute instances create batch-n4-01 \
  --project=PROJECT_ID --zone=europe-west4-a \
  --machine-type=n4-standard-4 \
  --image-project=ubuntu-os-cloud --image-family=ubuntu-2404-lts-amd64 \
  --boot-disk-type=hyperdisk-balanced --boot-disk-size=40GB \
  --subnet=SUBNET_NAME --no-address \
  --service-account=APP_SA@PROJECT_ID.iam.gserviceaccount.com \
  --metadata=enable-oslogin=TRUE \
  --shielded-secure-boot --shielded-vtpm --shielded-integrity-monitoring
```

## On-demand reservations

- **Available capacity is `assuredCount - inUseCount`, never `count - inUseCount`.**
  - `specificReservation.count` is the requested target size; `specificReservation.assuredCount`
    is the capacity physically backed and consumable right now. During an upsize or a host
    failure (`healthInfo.healthStatus: DEGRADED`), `assuredCount` can be lower than `count` even
    while `status: READY`. When `inUseCount >= assuredCount`, reserved headroom is **0**
    (exhausted).
  - Dense accelerator reservations backed by `aggregateReservation` leave `specificReservation.*`
    columns blank in `list`; read `aggregateReservation.totalResources` and
    `aggregateReservation.inUseResources` via `gcloud compute reservations describe`.
  - A reservation in `status: UPDATING` remains consumable up to `assuredCount`; only `CREATING`
    and `DELETING` block consumption.
- **Mutability and deletion locks:**
  - Hardware attributes (`machineType`, `minCpuPlatform`, `accelerator`, `localSsd`, `zone`) are
    immutable after creation — changing machine type requires a new reservation.
  - `--vm-count`, `--add-share-with` / `--remove-share-with` (up to 100 consumer projects in the
    same organization, excluding the host project), and `--[no-]require-specific-reservation` are
    updatable via `gcloud compute reservations update`, **but** changing
    `--[no-]require-specific-reservation` fails with `RESERVATION_IN_USE_ON_UPDATE` until all
    consuming VMs are stopped, suspended, or deleted.
  - Creating a reservation immediately incurs billing; deleting fails if a specifically targeted
    reservation (`specificReservationRequired: true`) still has `inUseCount > 0`
    (`RESERVATION_IN_USE_ON_DELETE`) or if the reservation is attached to a resource-based
    Committed Use Discount (`commitment` set — swap attached reservations via
    `gcloud beta compute commitments update-reservations`; deleting a reservation never cancels
    the underlying CUD commitment).

## MIG autoscaling and Spot capacity advice

- **Inspect live autoscaler state and actuation errors first:**

```bash
gcloud compute instance-groups managed describe MIG_NAME \
  --project=PROJECT_ID --region=REGION \
  --format="yaml(name,targetSize,status.isStable,autoscaler.status,autoscaler.statusDetails,autoscaler.recommendedSize,autoscaler.autoscalingPolicy)"

gcloud compute instance-groups managed list-errors MIG_NAME \
  --project=PROJECT_ID --region=REGION --limit=25
```

- **Key `autoscaler.statusDetails[]` root causes:**
  - `UNSUPPORTED_MAX_RATE_LOAD_BALANCING_CONFIGURATION`: HTTP(S) load-balancer autoscaling does
    not work with whole-group `RATE` (`maxRate`) balancing mode; switch the backend service to
    `UTILIZATION` or per-instance rate (`maxRatePerInstance`).
  - `MISSING_CUSTOM_METRIC_DATA_POINTS` (even when the metric receives points): check that
    `service-<PROJECT_NUMBER>@compute-system.iam.gserviceaccount.com` holds
    `roles/compute.serviceAgent`, and verify `autoscalingPolicy.customMetricUtilizations[].filter`
    matches the exact monitored resource (`gce_instance` with `zone`/`instance_id`, or `global`
    with `group_name`) at ≤60 s cadence.
  - `NOT_ENOUGH_QUOTA_AVAILABLE` vs `ZONE_RESOURCE_STOCKOUT` / `REGION_RESOURCE_STOCKOUT`:
    pair with `list-errors` (`QUOTA_EXCEEDED` vs `ZONE_RESOURCE_POOL_EXHAUSTED`).
  - `ALL_INSTANCES_UNHEALTHY` or `MODE_ONLY_SCALE_OUT` / `MODE_OFF` / `MIN_EQUALS_MAX`: policy
    or health state actively blocking scaling decisions.
- **Spot Capacity Advice requires the `gcloud beta` track:**
  Always invoke **`gcloud beta compute advice capacity --provisioning-model=SPOT`** (never omit
  `beta`, even if `gcloud compute advice capacity` appears in `--help` — the `v1` backend rejects
  `SPOT`). Pass `--region`, `--size`, `--target-distribution-shape` (`ANY`, `BALANCED`, or
  `ANY_SINGLE_ZONE`), and a machine selector (`--instance-selection-machine-types`,
  `--instance-selection`, or `--instance-flexibility-policy`). `--provisioning-model=FLEX_START`
  is Private Preview and requires allowlisting.

## Host events, reboots and availability errors

- **Set the time window on reboot queries:** `gcloud logging read` defaults to
  `--freshness=1d`, so a query for an older reboot silently returns 0 rows. Query both
  `cloudaudit.googleapis.com/system_event` and `cloudaudit.googleapis.com/activity` with a
  `timestamp` range in the filter, or a wider `--freshness` in the default descending order (the
  flag is ignored with `--order=asc`). Remember guest-OS-initiated `reboot`/kernel panic reboots do
  not emit audit logs (verify with serial port 1 output and `journalctl --list-boots`).
- **Distinguish infrastructure `system_event` method names:**
  - `compute.instances.hostError`: unplanned physical host/hypervisor crash (with
    `automaticRestart: true`, Compute Engine typically restarts the VM within 3–5.5 minutes and
    logs `compute.instances.automaticRestart`; on Local SSD VMs, `operation.first`/`operation.last`
    bound the `localSsdRecoveryTimeout` window).
  - `compute.instances.migrateOnHostMaintenance` / `compute.instances.terminateOnHostMaintenance`:
    planned infrastructure maintenance (`onHostMaintenance=MIGRATE` vs `TERMINATE`).
  - `compute.instances.preempted`: Spot/preemptible reclamation.
  - `compute.instances.guestTerminate` / `compute.instances.repair.recreateInstance`: guest
    shutdown or MIG auto-healing recreation.
  - `v1.compute.instances.stop` / `reset` / `delete` (in `activity` log): caller-initiated API
    action.
- **Distinguishing stockout vs quota in Audit Logs and Operations:** Check the failed operation's
  `error.errors[].code` (or `protoPayload.response.error.errors[0].code` / `protoPayload.status`,
  **not** `.reason` alone): `ZONE_RESOURCE_POOL_EXHAUSTED` /
  `ZONE_RESOURCE_POOL_EXHAUSTED_WITH_DETAILS` (HTTP 503 — temporary zone hardware stockout;
  try another zone, machine type, or reservation) versus `QUOTA_EXCEEDED` (HTTP 403 — project
  or regional quota exhausted; request a quota increase).

<!-- sources: gcp-docs, google-skills -->
