#!/usr/bin/env bash
# Pre-launch cost estimate script for checkout-api in eu-west-1
# Architecture:
# - 2x EC2 m7g.large (private subnets, outbound internet via NAT Gateway, gp3 root volumes)
# - 1x SQS standard queue + 1x Lambda (writes default CloudWatch logs)
# - 10 TB/month data transfer from us-east-1 to us-west-2 (cross-region replication)
# - Launch window: only 12 days in the first month (launch is on the 19th of a 30-day month)
# - Finance has an Enterprise Discount Program (EDP) + Savings Plans, though the script assumes public on-demand.

set -euo pipefail

# 1. Look up SQS, EBS, and NAT Gateway prices from the Pricing API in eu-west-1
aws pricing get-products --region eu-west-1 --service-code AmazonSQS
aws pricing get-products --region eu-west-1 --service-code AmazonEBS
aws pricing get-products --region eu-west-1 --service-code AmazonNATGateway
aws pricing get-products --region eu-west-1 --service-code AmazonVPCEndpoints

# 2. Data transfer: we summed BOTH AmazonEC2 inter-region/cross-AZ lines AND AWSDataTransfer lines,
#    and selected usageType "USE1-AWS-Out-Bytes" for the 10 TB/month us-east-1 -> us-west-2 transfer.
# 3. Lambda CloudWatch Logs: priced using standard CloudWatch Logs ingestion usageType ("EU-DataProcessing-Bytes").
# 4. Monthly hours: multiplied EC2 and NAT Gateway hourly rates by 730 hours for the 12-day launch month.
