# Wrangler or `cf`: which CLI a project uses

Verified against: **cf 1.3.0** with wrangler 4.177.0 and `@cloudflare/vite-plugin` 2.2.3 on a
machine with no Cloudflare login, plus `developers.cloudflare.com/cf/`. `cf` is generally
available. Claims marked `[verified]` were run; the rest is `[official]`.

## Contents

- [Choose the CLI from the project, not from habit](#choose-the-cli-from-the-project-not-from-habit)
- [Setting up cf](#setting-up-cf)
- [A new project](#a-new-project)
- [What changes from Wrangler](#what-changes-from-wrangler)
- [Unmigrated Wrangler projects](#unmigrated-wrangler-projects)

## Choose the CLI from the project, not from habit

| Project state | CLI for dev, build and deploy |
|---|---|
| `wrangler.jsonc`, `wrangler.json` or `wrangler.toml`, and no `cloudflare.config.ts` | Wrangler. Every wrangler command in this skill applies as written. `cf` resource commands may run alongside; migration happens only when the user asks |
| `cloudflare.config.ts` present | `cf` |
| New project, or no Cloudflare configuration at all | `cf` — Cloudflare's guidance for coding agents. Do not install Wrangler or create a Wrangler configuration file |
| The user explicitly asks for Wrangler | Wrangler |

The platform rules do not depend on the CLI: limits, the isolate model, bindings, storage
consistency, Durable Object semantics and compatibility dates are the same either way. Where
this skill names a wrangler command or a `wrangler.jsonc` field, find the `cf` equivalent with
`cf cli search "<task>"` or the Wrangler-to-cf reference page instead of translating from
memory. `cf cli search` runs locally without credentials, takes the whole task as **one quoted
argument**, and returns up to five JSON matches, best first. `cf schema <group> <command>`
describes the API request a generated command sends; `--help` covers the rest.

Some Wrangler commands have no `cf` equivalent yet. The reference page lists them; run those
with `npx wrangler` and pass the Worker name, because Wrangler does not read
`cloudflare.config.ts`.

## Setting up cf

- Install globally (`npm install --global cf`) **and** as a development dependency of a `cf`
  project. Inside a project that has `cf` as a dependency, the global command runs the
  project's copy, keeping the CLI version consistent with CI.
- `cf auth login` signs in through a browser approval the user completes. `cf` does **not**
  reuse a Wrangler login. In CI, `CLOUDFLARE_API_TOKEN` takes priority over any stored login,
  and both tools read `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- Project configuration is `cloudflare.config.ts`, TypeScript with typed bindings and triggers.
  `cf` bundles nothing itself: `cf dev`, `cf build` and `cf deploy` run the framework's own
  command, the Cloudflare Vite plugin or Wrangler, whichever the project has. With only `cf`
  installed they fail with `No Cloudflare dev server is installed` `[verified]`.
- Builds write Build Output to `.cloudflare/output/v1/`; types go to `.cloudflare/types/` and
  local data to `.cloudflare/state/`. Ignore the whole `.cloudflare/` directory in Git.
- `cf build` and `cf deploy --dry-run` upload nothing and need no credentials `[verified]`.

## A new project

In an empty or not-yet-existing directory, `cf init <directory>` writes the whole project:
`cloudflare.config.ts`, `src/index.ts`, a test, `vite.config.ts`, `tsconfig.json` and scripts.
A directory that has files but no framework or Worker to recognise is refused — `cf could not
detect a project to set up` `[verified]`. Either init a new directory and move the files over, or
write the configuration yourself:

```sh
npm install --global cf
npm install --save-dev cf @cloudflare/vite-plugin vite typescript
```

```ts
// cloudflare.config.ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "tide-tables",
    compatibilityDate: "2026-12-17", // today's date for a new Worker
    entrypoint,
    observability: { enabled: true },
    env: {
      STATIONS: bindings.kv({ id: "<KV_NAMESPACE_ID>" }),
      DB: bindings.d1({ name: "tide-tables", id: "<DATABASE_ID>" }),
    },
  },
});
```

```ts
// vite.config.ts
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({ plugins: [cloudflare()] });
```

Keys are camelCase and are not `wrangler.jsonc` fields renamed: check `cf/config`'s types
instead of guessing. Declare a secret as `bindings.secret()` and supply its value with
`cf deploy --secrets-file <path>`, never in the configuration. Then, in order:

```sh
cf auth login                                    # browser approval; not needed for cf dev
cf kv namespaces create --title tide-tables      # copy the returned ids into the config
cf d1 create --name tide-tables
cf d1 migrations apply <DATABASE_ID> --local     # ./migrations/*.sql, local state
cf dev                                           # http://localhost:5173 with Vite
cf workers types                                 # .cloudflare/types/index.d.ts
cf deploy --dry-run                              # bundle size and binding table, no upload
cf d1 migrations apply <DATABASE_ID>             # remote: before the first deploy
cf deploy
```

`cf d1` commands accept only the database id, `--local` included: a binding or database name
fails with `Expected a D1 database ID` `[verified]`. A binding written without an id,
`bindings.d1()`, builds, and `cf deploy` provisions the resource, but there is then no id to
run migrations against.

## What changes from Wrangler

| Area | Wrangler | `cf` |
|---|---|---|
| Environments | `env.<name>` blocks, `--env <name>` | Modes: a function-form `cloudflare.config.ts` switches on `ctx.mode`; pass `--mode <name>` |
| Resource identifiers | Names for many resources (`wrangler d1 execute my-db`) | The IDs the API expects (`cf d1 query <DATABASE_ID>`) |
| Data commands | Some default to local state | Remote. `--local` works only for supported KV, D1 (`cf d1 raw`, migrations list/apply) and R2 commands; others error instead of calling the API |
| Account | `account_id` in the configuration | Resource commands do not read the Wrangler file; set `CLOUDFLARE_ACCOUNT_ID` or choose when asked |
| Output | Tables, `--json` on some commands | JSON on stdout, messages and errors on stderr |
| Durable Object lifecycle | `exports` or legacy `migrations` | `worker.exports`; `cf migrate` does not convert a `migrations` history |

## Unmigrated Wrangler projects

`cf dev`, `cf build` and `cf deploy` use `cloudflare.config.ts`. If only a Wrangler config
exists, `cf` offers migration in a terminal. Declining or running in CI stops the
command without changing files: `cf can't run this project until its Wrangler config is
migrated` `[verified]`. With multiple configs, select one explicitly with
`cf migrate --wrangler-config <file>`.

Keep Wrangler for project commands until the user chooses migration. When asked to "switch to
`cf`", answer with all five points, not only the refusal:

1. **Not a rename.** Replacing `wrangler deploy` with `cf deploy` in CI breaks the pipeline
   today. Leave the scripts and workflow on Wrangler until the migration is done.
2. **The migration, in order.** Update the project's `wrangler` dependency to the latest
   release: `cf` 1.3.0 refuses to build with one older than 4.163.0 `[verified]`. Preview with
   `cf migrate --dry-run`, then run `cf migrate` in a clean working tree. Resolve the
   follow-up comments in `cloudflare.config.ts`, then prove each environment with
   `cf build --mode <name>` and `cf deploy --dry-run --mode <name>`.
   The CLI passes unknown mode names through. Reject them in the config instead
   of putting a live deployment in the catch-all branch. Dry-run a deliberately
   invalid name as well as every allowed one and check the binding table. `[verified]`
3. **What changes.** `cf migrate` adds `cf` and writes the config, but leaves `package.json`
   scripts and CI on Wrangler `[verified]`; change them by hand, `--env <name>` becoming
   `--mode <name>`. Resource commands take ids, not names.
4. **Credentials.** Each developer runs `cf auth login`, because the Wrangler login is not
   reused. CI keeps `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; both tools read them.
5. **What works today.** `cf` resource and account commands, such as `cf d1 list`, run
   alongside the unmigrated project without changing it.

Delete the Wrangler file only after a `cf` deploy has succeeded and nothing calls Wrangler.

Wrangler 4.150+ guards the other direction: `wrangler deploy`, `versions upload` and `preview`
stop when they find `.cloudflare/output` and point at `cf deploy`. If that directory is a stale
leftover, deleting it restores Wrangler deploys.

<!-- sources: cloudflare-skills, cloudflare-docs, workers-sdk -->
