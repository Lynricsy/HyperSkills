#!/usr/bin/env bash
set -euo pipefail

# Build with the Instant Navigation testing API compiled in
EXPOSE_TESTING_API=1 pnpm build

# Start production server and run @next/playwright instant() tests
pnpm start --port 3000 &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null || true' EXIT

BASE_URL=http://localhost:3000 pnpm playwright test tests/instant-shell.spec.ts
