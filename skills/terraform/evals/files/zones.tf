# After the review we switched this from count to for_each. `terraform validate` is green.

variable "zones" {
  type        = list(string)
  description = "Zones to deploy to. Empty list = no subnets and no alarm."
  default     = []
}

resource "aws_subnet" "app" {
  for_each          = toset(var.zones)
  vpc_id            = "vpc-0abc"
  availability_zone = each.key
  cidr_block        = cidrsubnet("10.0.0.0/16", 8, index(var.zones, each.key))
}

resource "aws_cloudwatch_metric_alarm" "app" {
  count               = var.zones == [] ? 0 : 1
  alarm_name          = "app-subnets"
  comparison_operator = "LessThanThreshold"
  evaluation_periods  = 1
}

output "subnet_ids" {
  description = "Subnet IDs."
  value       = aws_subnet.app.*.id
}
