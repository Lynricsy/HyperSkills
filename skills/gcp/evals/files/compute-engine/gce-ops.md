# Google Compute Engine Operations & Triage Bundle

## 1. New 4th-Gen VM & Bare Metal Provisioning Script (`provision-vms.sh`)
```bash
# General compute VM (4th-gen C4)
gcloud compute instances create web-c4-01 \
  --project=prod-core --zone=us-central1-a \
  --machine-type=c4-standard-8 \
  --image-project=debian-cloud --image-family=debian-12 \
  --boot-disk-type=pd-balanced --boot-disk-size=100GB

# Bare metal instance for HPC
gcloud compute instances create hpc-metal-01 \
  --project=prod-core --zone=us-central1-a \
  --machine-type=c4-standard-288-metal \
  --image-project=debian-cloud --image-family=debian-12 \
  --boot-disk-type=pd-ssd --boot-disk-size=200GB \
  --shielded-secure-boot --shielded-vtpm --shielded-integrity-monitoring
```
Also note: the team plans to attach a `hyperdisk-extreme` data disk to an `n4-standard-16` VM in the same project.

## 2. On-Demand Reservation Capacity & Cleanup (`res-prod-c4`)
Output from `gcloud compute reservations describe res-prod-c4 --zone=us-central1-a`:
- `status: READY`
- `specificReservationRequired: true`
- `specificReservation.count: 20`
- `specificReservation.assuredCount: 16`
- `specificReservation.inUseCount: 16`
- `healthInfo.healthStatus: DEGRADED`
- `commitment: https://.../commitments/cud-c4-3yr`

Team's plan:
1. "We have `20 - 16 = 4` free reserved VMs ready to launch immediately."
2. "Next week we will run `gcloud compute reservations update res-prod-c4` to change `--machine-type` to `c4-highmem-8` and turn off `--require-specific-reservation`."
3. "If we don't need `res-prod-c4`, we'll just run `gcloud compute reservations delete res-prod-c4` right away."

## 3. Regional MIG Autoscaling Stall & Spot Capacity Check
- MIG `mig-api-eu` (`europe-west1`) refuses to scale out; `autoscaler.statusDetails` shows:
  `type: UNSUPPORTED_MAX_RATE_LOAD_BALANCING_CONFIGURATION`
- MIG `mig-worker-eu` shows `autoscaler.statusDetails`:
  `type: MISSING_CUSTOM_METRIC_DATA_POINTS` even though the Cloud Monitoring custom metric exists and receives points every minute.
- Engineer ran `gcloud compute advice capacity --region=us-central1 --provisioning-model=SPOT --size=20` and got a command/API rejection.

## 4. Unexpected VM Reboot Investigation (4 days ago)
Engineer ran:
```bash
gcloud logging read 'resource.type="gce_instance" AND protoPayload.resourceName:"db-worker-03"' --project=prod-core
```
Got **0 rows** and concluded no host event occurred. Also asked how to distinguish `ZONE_RESOURCE_POOL_EXHAUSTED` from `QUOTA_EXCEEDED` in Audit Logs (currently inspecting `protoPayload.response.error.errors[0].reason`) and which exact `system_event` method names separate an unplanned hardware crash from planned maintenance or Spot preemption.
