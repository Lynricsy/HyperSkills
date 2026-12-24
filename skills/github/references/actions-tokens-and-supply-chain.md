# Tokens, secrets and the Actions supply chain

## Contents

- [`permissions:` and the blast radius](#permissions-and-the-blast-radius)
- [Scope reference](#scope-reference)
- [OIDC instead of stored cloud credentials](#oidc-instead-of-stored-cloud-credentials)
- [Secret hygiene](#secret-hygiene)
- [Locking and pinning `uses:` references](#locking-and-pinning-uses-references)
- [Upgrading action versions](#upgrading-action-versions)
- [Dependabot for actions](#dependabot-for-actions)
- [Artifact and cache trust boundaries](#artifact-and-cache-trust-boundaries)
- [Self-hosted runners](#self-hosted-runners)
- [`zizmor`](#zizmor)
- [Using a scanner's output honestly](#using-a-scanners-output-honestly)

## `permissions:` and the blast radius

Every run receives an automatic `GITHUB_TOKEN`. Its scope is what a compromised step can do, so
it is the single most valuable thing to tighten.

With no `permissions:` block anywhere, the workflow inherits the repository or organisation
default. New repositories default to read-only for contents, but long-lived ones and
organisations that never changed the setting are still read/write across most scopes — which you
cannot see from the YAML. Flag the absence, do not assume the default.

```yaml
permissions: {}            # deny everything by default

jobs:
  build:
    permissions:
      contents: read       # checkout only
    runs-on: ubuntu-latest

  comment:
    permissions:
      contents: read
      pull-requests: write # this job posts a comment; nothing else
    runs-on: ubuntu-latest
```

Findings and their weight:

| Observation | Weight |
|---|---|
| `permissions: write-all` | high — everything a compromise can reach |
| a `write` scope no step in the job uses | high — free capability for an attacker, zero cost to remove |
| top-level `write` that belongs on one job | medium |
| no `permissions:` block at all | medium — inherits an unknown, possibly broad default |

## Scope reference

`actions`, `artifact-metadata`, `attestations`, `checks`, `code-quality`, `contents`,
`copilot-requests`, `deployments`, `discussions`, `id-token`, `issues`, `packages`, `pages`,
`pull-requests`, `security-events`, `statuses`, `vulnerability-alerts`. Each takes `read`, `write`
or `none`, except that `id-token` and `copilot-requests` have no `read` and
`vulnerability-alerts` has no `write`.

The ones that surprise people: `id-token: write` is required to request an OIDC token and grants
nothing else; `security-events: write` is what CodeQL and any SARIF upload need;
`attestations: write` is required to generate build provenance; commenting on a pull request
needs `pull-requests: write`, and commenting on an issue needs `issues: write` — a PR is an issue
for some endpoints but not for this.

A fork `pull_request` run cannot be granted more than read, whatever the block says. Do not
"fix" that by moving to `pull_request_target`.

## OIDC instead of stored cloud credentials

A static cloud key in repository secrets is valid until a human rotates it, so any leak is
permanent until noticed. OIDC mints a token per run, scoped to the repository and expiring in
minutes.

```yaml
permissions:
  id-token: write
  contents: read
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: google-github-actions/auth@<sha>   # v3.1.0
        with:
          workload_identity_provider: projects/123456789/locations/global/workloadIdentityPools/ci/providers/github
          service_account: ci-deploy@example-project.iam.gserviceaccount.com
      # no service-account key in the repository secrets
```

The same pattern exists for AWS (`aws-actions/configure-aws-credentials`), Azure
(`azure/login`), HashiCorp Vault and container registries. The workflow half is
the easy half: on the provider side, scope the trust policy to the specific repository and
ideally a specific branch or environment, otherwise a fork or an unrelated repository can assume
the role. What the provider expects in that policy belongs to the provider's own documentation.

When a long-lived secret genuinely cannot be replaced, put it in an environment with required
reviewers so it is only issued after a human approves the deployment.

## Secret hygiene

- Reference a secret only from the job that uses it. A secret named in a workflow is readable by
  every step of the job that receives it, including third-party actions.
- Anyone with write access to the repository can read every repository secret, so the credential
  behind the secret should itself be least-privileged.
- Do not pass secrets to an unpinned or unreviewed third-party action, and do not pass them to
  any job that runs pull-request code.
- Mask non-secret sensitive values you compute with `::add-mask::VALUE`, and register derived
  secrets so they are redacted too.
- `actions/checkout` persists the token by default — in `.git/config` up to v5, in a separate file
  under `$RUNNER_TEMP` from v6 — and later steps can read either one. Set
  `persist-credentials: false` on any job that later runs code it did not write.

## Locking and pinning `uses:` references

A tag or a branch is a movable pointer: whoever gains write access to the action's repository can
point `v4` at new code that runs inside your job with your token and secrets. There are two ways
to make the code that runs the code that was reviewed, and GitHub now recommends the first.

### Workflow dependency lockfile (preferred)

Generally available since 2026-10-28 (public preview from 2026-10-14). A lockfile at
`.github/workflows/actions.lock`, generated and maintained by the `gh actions-lock` CLI extension
and never edited by hand, lets the workflow keep a readable reference such as `@v3` while the
runner executes the recorded commit. [official]

```bash
gh extension install github/gh-actions-lock
gh actions-lock                              # all workflows; or pass one workflow path
gh actions-lock --verify                     # CI check: lockfile complete and provenance intact
gh actions-lock --relock                     # advance moved refs (main, v4) after reviewing upstream
```

- Each entry records the `ref`, the resolved `commit`, and the source repository's numeric
  `owner_id`/`repo_id`. At run time the commit must still be reachable from the recorded ref in
  that repository (a fork-only commit is rejected), and a changed `owner_id`/`repo_id` in a
  lockfile diff means the name now points at a different repository — investigate it.
- It covers transitive dependencies — the actions used inside the actions you call — which
  in-file SHA pinning never did. For an onboarded workflow every dependency must be in the
  lockfile, and it satisfies the "Require actions to be pinned to a full-length commit SHA"
  policy; the **Require lockfile** policy enforces adoption. Dependabot regenerates the matching
  entry in the same PR when it bumps an action in an onboarded workflow.
- **Not covered:** reusable-workflow calls (`jobs.<id>.uses`) — pin those to a full SHA; their
  own dependencies belong in the lockfile of the repository that defines them. A local
  `uses: ./…` action is not followed (it runs whatever is in the workspace): migrate it with
  `--migrate-local-actions` to `uses: $/…`, which runs your repository's action at the
  workflow's own commit, or keep `./` and give the workflow lockfile entries for what it uses.
  The lockfile controls action code only, not inputs, secrets or the runner image; `zizmor`'s
  documentation adds that composite-action definitions on their own and Docker image references
  are not locked either, so keep those hash-pinned.
- **Allowlist interaction:** once a workflow is onboarded, an "allow select actions" policy is
  checked against the locked SHA, so tag entries such as `docker/login-action@v4` stop matching; use
  a wildcard or the full SHA.
- A lockfile proves the code did not change after you locked it, not that it was safe when you
  did. Review a changed `commit` like any dependency bump.

### In-file SHA pinning

Without a lockfile, pin to a full-length commit SHA in the workflow file:

```yaml
steps:
  - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1   # v7.0.1
  - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce   # v7.2.0
```

Keep the version in a trailing comment — the SHA alone tells a reader nothing about what it is or
whether it is current. Resolve the SHA from the tag instead of recalling it
(`gh api repos/{owner}/{repo}/commits/<tag> --jq .sha`), because nothing at run time checks that
the comment is true. This pins only the top-level reference: actions that a pinned action uses
internally still float unless their author pinned them.

The rule is not uniform across contexts, and saying which one you are applying avoids a
contradiction:

- **Writing or hardening a workflow:** lock or pin everything, first-party included. Enforce it
  with the Require lockfile policy or the policy that requires actions to be pinned to a
  full-length commit SHA, rather than with review.
- **Reporting a vulnerability:** an unpinned *third-party* action in a job that holds secrets,
  OIDC rights, a write token, or release/publish/signing power is a finding — unless the workflow
  is onboarded to a lockfile, which already fixes the commit. `actions/*` and `github/*` on a
  version tag are not, and neither is a vendored `./.github/actions/...` local action — it comes
  from your own repository and belongs to the pwn-request analysis instead.
- `@main` or `@master` on any third-party reference outside a lockfile is worse than a tag and
  should be reported regardless: it is "whatever the author pushed most recently".

Reusable workflows referenced with `uses: owner/repo/.github/workflows/x.yml@ref` follow the
in-file rule in every case, because no lockfile covers the call.

## Upgrading action versions

When a run warns that an action uses a deprecated runtime:

- Move to the latest stable **major** version compatible with the workflow, then pin it: rerun
  `gh actions-lock` in a repository with a lockfile, otherwise resolve the release to a commit
  SHA and pin the SHA.
- One action (or one tightly related group) per commit, so a failure names its cause.
- Preserve behaviour: same triggers, same permissions, same inputs unless the upgrade requires a
  change.
- Re-run the affected workflows and check the logs for new deprecation warnings, and confirm
  release, signing and artifact steps still produce the same outputs.
- In the PR description, list each action from → to, name any that could not move to a new major
  and why, and say which workflows were re-run.

## Dependabot for actions

All Dependabot configuration lives in a single `.github/dependabot.yml` on the default branch;
GitHub does not read a second file. The `github-actions` ecosystem covers `uses:` references and
keeps SHA pins current — and, for workflows onboarded to `actions.lock`, regenerates the lockfile
entry in the same PR — which is what makes locking and pinning maintainable.

```yaml
version: 2
updates:
  - package-ecosystem: "github-actions"
    directories:
      - "/"
      - "/.github/actions/*"
    schedule:
      interval: "weekly"
    groups:
      actions:
        patterns: ["*"]
```

`directory` (singular) does not accept glob patterns — only `directories` (plural) does. Getting
this wrong produces a config that validates and silently monitors nothing.

Group updates so one PR covers a set, rather than one PR per action per week; the review burden
is what makes teams turn Dependabot off.

## Artifact and cache trust boundaries

- An artifact uploaded by a fork's `pull_request` run is untrusted data. A `workflow_run` job may
  read it; it must not execute it, and must validate any value it turns into a command argument.
- Caches are shared per scope, so a job that can write the default branch's cache scope can
  influence unrelated privileged runs. Only `push`, `workflow_dispatch`, `repository_dispatch`,
  `delete`, `registry_package`, `page_build` and `schedule` may write that scope by default;
  any other trigger resolving to the default branch — `pull_request_target`, `issue_comment`,
  `workflow_run` — gets read-only access. A refused save is logged and the job continues.
- `cache-mode` (workflow or job level, github.com only, not GHES) sets cache access explicitly:
  `read` restores only, `write` restores and saves, `write-only` saves only, `none` neither. A
  job-level value overrides the workflow-level one; an operation the mode forbids is skipped,
  not failed (a skipped restore is a cache miss).
- An explicit `cache-mode: write` or `write-only` on a low-trust trigger switches the read-only
  default off and reopens cache poisoning. Treat it as a finding, and never as the fix for a
  "cache is read-only" warning: declare `cache-mode: read` on that job and let a `push`
  workflow keep the cache warm. A write-capable mode there is defensible only for a job that
  processes no untrusted input at all — no PR code, title, body, comment or artifact.
- A release or publish workflow should not restore caches at all, because restoring is where a
  poisoned entry executes with the release credentials. Set `cache-mode: none` on it;
  `cache-mode: read` does not help there. Turn off the setup action's own caching too
  (`cache:` input, `package-manager-cache: false` on `setup-node`) so no step expects a cache.
- A caller's explicit `cache-mode` (on the calling job or inherited from its workflow) caps what
  a reusable workflow may request; with none set, the called workflow can request `write` even
  from a low-trust trigger. Set `cache-mode: read` on a low-trust job that calls one.
- `actions/download-artifact` across runs needs `run-id` and a `github-token`; without them it
  looks in the current run and silently finds nothing.

## Self-hosted runners

On a public repository, a self-hosted runner will eventually execute a stranger's code. It must
be ephemeral (destroyed after each job) and network-isolated from anything internal, otherwise
one fork PR becomes a foothold. Persistent runners also leak state between jobs — installed
tools, `$HOME` caches, cloud instance metadata.

A finding here needs runtime context the YAML does not carry, so report the exposure and what to
verify rather than asserting an exploit.

## `zizmor`

`zizmor` is a static analyser for Actions workflows, composite actions, Dependabot configs and
pre-commit configs.

```bash
zizmor .github/workflows                     # audit a directory
zizmor --persona=auditor .github/workflows    # everything, including likely false positives
zizmor --format=sarif . > zizmor.sarif        # for code scanning upload
zizmor --fix .github/workflows                # apply the fixes it can make safely
```

Facts that decide whether your CI gate works:

- **Exit codes 11–14 mean "findings at informational / low / medium / high"; they are not
  errors.** Real failures are 1 (audit error), 2 (bad arguments) and 3 (no inputs collected).
  Use `--no-exit-codes` when you want findings reported without failing the step, and note that
  `--format=sarif` also suppresses 11+.
- Personas: `regular` (default, high-signal), `pedantic` (adds code smells, e.g. any `${{ }}` in
  a `run:` even when it is not attacker-controllable), `auditor` (everything). Some audits such
  as `self-hosted-runner` only produce auditor-level results, so a clean default run does not
  mean they were checked.
- Online mode is selected by the environment: `ZIZMOR_OFFLINE` forces offline, otherwise the
  presence of `GH_TOKEN` / `GITHUB_TOKEN` / `ZIZMOR_GITHUB_TOKEN` enables online audits. Pass
  `--gh-token "$(gh auth token)"` to be explicit; without a token the audits that need the API —
  impostor commits, confusable refs — are skipped silently.
- `--collect=` controls what is picked up from a directory (`workflows`, `actions`,
  `dependabot`, `pre-commit`, `default`, `all`). An explicitly named file is always audited.
- `--format=json-v1` uses 0-based line numbers under the key `row`, while `plain` and `sarif`
  are 1-based.

## Using a scanner's output honestly

Whether `zizmor`, CodeQL for Actions or Scorecard's `Dangerous-Workflow`, `Token-Permissions`
and `Pinned-Dependencies` checks:

- Keep the tool's ids, titles, severities and locations. Do not merge, drop or reclassify them.
- The tool decides *which findings exist*; you decide *whether the chain is real*. Re-read the
  cited YAML plus enough context to see the trigger, permissions, secrets, checkout ref and the
  commands involved, and follow repository-local reusable workflows and composite actions when
  the reported path depends on them.
- State any link you could not resolve instead of assuming it.
- Do not turn hardening advice into an exploit claim. Broad permissions, a mutable tag,
  `pull_request_target`, `workflow_run`, a self-hosted runner or an interpolation alone are not
  exploitation unless the checked-in workflow establishes the untrusted path and a real impact.
- Do not invent cloud trust policies, repository settings, secret values or caller behaviour that
  is not visible in the repository you are reading.

<!-- sources: awesome-copilot, getsentry-skills, github-docs, zizmor, scrutineer, scorecard, secure-repo -->
