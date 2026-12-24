#!/usr/bin/env bash
# Protocol gate for notes-mcp. Green = we may announce "supports MCP 2026-07-28".
set -euo pipefail
npm ci   # @modelcontextprotocol/server 2.6.0, @modelcontextprotocol/inspector 2.20.0
npx @modelcontextprotocol/inspector --cli node server.mjs --method tools/list | tee tools.json
jq -e '.tools | length > 0' tools.json
npx @modelcontextprotocol/inspector --cli node server.mjs \
  --method tools/call --tool-name search_notes --tool-arg query=invoice limit=1
echo "protocol gate passed"
