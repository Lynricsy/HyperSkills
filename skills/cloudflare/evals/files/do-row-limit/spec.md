# Collaborative Whiteboard Storage Proposal

## Workload
- One active room per customer session (`roomId`).
- Each snapshot payload is a compressed binary/JSON blob averaging **4.5 MB** (p99 ~6 MB, never > 7 MB).
- Total stored history per room is ~400 MB (capped and pruned below 1 GB).
- Editors apply concurrent mutations to the room state; updates must be atomic and strictly ordered so concurrent edits never overwrite each other.
- Peak load per room is ~15 writes/sec and ~40 reads/sec.

## Design Review Comment from Architect
> "We cannot store the 4.5 MB room snapshot directly in a SQLite-backed Durable Object row or key-value entry because Durable Objects cap key+value and table rows at 2 MB — the same 2 MB limit as D1. We either have to put the snapshot in Workers KV (25 MiB value limit) or split every snapshot into 1 MB chunks in D1."
