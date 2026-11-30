#!/usr/bin/env bash
# Team CI & macOS local dev script for testing against AWS Emulator
set -euo pipefail

# On macOS we run aws-emulator in Docker on port 9297 with -v $HOME/.aws/emulator/9297:/home/emulator/.aws/emulator/9297
export AWS_ENDPOINT_URL=https://127.0.0.1:9297
export AWS_CONFIG_FILE="$HOME/.aws/emulator/9297/config"
export AWS_SHARED_CREDENTIALS_FILE="$HOME/.aws/emulator/9297/emulator_credentials"

# Note: CI runners already have AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY / AWS_PROFILE set for staging deploys.
# We also edited ~/.aws/emulator/9297/config directly to add retry_mode = standard.

# Symptom 1 (macOS): AWS CLI fails with "ca_bundle file not found: /home/emulator/.aws/emulator/9297/ca.pem"
# Symptom 2 (Node.js SDK v3 tests): fails with SELF_SIGNED_CERT_IN_CHAIN; a teammate suggested setting
#           NODE_TLS_REJECT_UNAUTHORIZED=0 and passing --no-verify-ssl to the AWS CLI.
# Symptom 3 (Linux CI): fails with HTTP 403 AccessDenied: "Sign the request with the emulator credentials".
# Symptom 4 (Multi-region DR test): we run one aws-emulator instance on 9297, create s3://orders-us in us-east-1,
#           then query eu-west-1 expecting an isolated empty region — but orders-us shows up in eu-west-1 too!
# Symptom 5 (Persistence): after upgrading and restarting aws-emulator, our seeded DynamoDB tables vanished.

aws s3 mb s3://orders-us --region us-east-1
aws s3 ls --region eu-west-1
npm test
