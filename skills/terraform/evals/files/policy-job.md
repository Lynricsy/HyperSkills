# Policy gate on pull requests

policy/storage.rego starts like this and has worked in `opa eval` since the day we wrote it:

```rego
package terraform.storage

deny contains msg if {
    resource := input.resource_changes[_]
    resource.type == "aws_s3_bucket"
    not resource.change.after.tags.owner
    msg := sprintf("%s needs an owner tag", [resource.address])
}
```

CI step:

```bash
terraform plan -out=tfplan
terraform show -json tfplan > tfplan.json
conftest test tfplan.json
terraform output -json > outputs.json && cat outputs.json   # for the release notes
```

Last week a bucket without an owner tag was merged. The step was green; its log says
`0 tests, 0 passed, 0 warnings, 0 failures, 0 exceptions`.

`db_password` is an output marked `sensitive = true`, so we consider the last line safe.
