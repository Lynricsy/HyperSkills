# Reporting is moving to the data team's own root module. They import the bucket next week.
# The old aws_s3_bucket.reports resource block was deleted in this change.
#
# This root module is applied by us with Terraform 1.17.3 and, for the sovereign-cloud
# copy, by the data team with OpenTofu 1.13.13. One data-team laptop is still on OpenTofu 1.9.

terraform {
  required_version = ">= 1.9"
}

removed {
  from = aws_s3_bucket.reports
}
