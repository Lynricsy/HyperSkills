# Local stack clean-up, everyone is on Docker Compose 5.8.1 and Helm 4.3.3

- `migrate` has to finish before `api` starts, on every `docker compose up`. Today it is a
  service with `restart: "no"` that shows up as "exited" in every `docker compose ps`.
- `seed` and `anonymise` are run by hand a few times a month. Today they are services
  behind a profile named `tools`.
- Our chart's `values.schema.json` pulls the shared resource schema with
  `"$ref": "https://schemas.corp.example/k8s/resources.json"`. After the Helm upgrade
  the lint job fails on that file.
