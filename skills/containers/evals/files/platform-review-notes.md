# Platform review: decisions we want to record

Cluster: Kubernetes 1.38. Tooling: Helm 4.3, kubectl 1.38.

1. Namespace `shop` sets `runAsNonRoot: true` in every pod spec. The team keeps `USER node`
   in the image: it is a Debian image with a full `/etc/passwd`, so the kubelet can look up
   uid 1000. Only distroless images would need a numeric user.
2. A vendor sidecar sets `runAsUser: 0` in its container `securityContext`. The pod-level
   `runAsNonRoot: true` stays as it is, so we assume the sidecar runs as root and accept
   the risk.
3. The production overlay raises the memory limit with this patch. `kubectl kustomize`
   exits 0, so it is merged:

   ```yaml
   patches:
     - patch: |-
         apiVersion: apps/v1
         kind: Deployment
         metadata: { name: checkout }
         spec:
           template:
             spec:
               containers:
                 - resources: { limits: { memory: 1Gi } }
   ```

4. The deploy job keeps `helm upgrade --install --atomic --force`, unchanged from Helm 3.
