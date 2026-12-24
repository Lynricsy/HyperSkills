# Host extensions, discovery paths and listing truncation

Everything in this file is **non-standard**. The specification defines six
frontmatter fields; every field below belongs to one host and is ignored — or
occasionally rejected — everywhere else. A skill meant to be portable uses none
of them.

Verified against: the Claude Code, Cursor (now published as Grok Build, Agents
Window; same directories and fields) and Codex CLI 0.179.0 skill
documentation, and the `npx skills` 1.12.2 installer docs.

## Contents

- Why extensions are a trap
- Claude Code extensions
- Cursor extensions
- Codex extensions
- Installer-reserved metadata
- Body-level extensions
- Discovery paths per host
- Collision precedence
- Listing truncation budgets
- What survives compaction
- Capability differences worth knowing

## Why extensions are a trap

An extension field does not fail loudly. It sits in the frontmatter looking
authoritative while the host that is actually running ignores it. The damage is
not the wasted line — it is that the author believes activation is handled.

A frontmatter block containing a path-scoping field and a custom signals map,
on a host that supports neither, has *no* triggering logic at all: the
description was never written, because the fields appeared to cover it.

When a skill genuinely targets one host, keep the extension and say so in the
`compatibility` field, so the next reader knows why the skill is not portable.

## Claude Code extensions

Accepts every specification field (`license` and `compatibility` are accepted
but not acted on) plus the following host-specific behaviour.

| Field | Effect |
|---|---|
| `name` | Optional there; defaults to the directory name |
| `when_to_use` | Extra triggering context, appended to the description in the listing |
| `argument-hint` | Autocomplete hint for expected arguments |
| `arguments` | Named positional arguments for placeholder substitution in the body |
| `disable-model-invocation` | `true` keeps the skill out of automatic selection; user invocation still works |
| `user-invocable` | `false` hides it from the command menu; only the model may invoke it |
| `disallowed-tools` | Tools removed from the pool while the skill is active |
| `model` | Model override for the turn that invoked the skill |
| `effort` | Reasoning-effort override for that turn |
| `context: fork` | Runs the skill in a forked subagent context |
| `agent` | Which subagent type to use when forking |
| `background` | Whether a forked run is awaited or backgrounded |
| `hooks` | Hooks registered when the skill is invoked |
| `paths` | Glob patterns limiting automatic activation to matching files |
| `shell` | Shell used for inline command execution in the body |

The vendor's own documentation states plainly that outside its product only the
specification fields may be used. Take that at face value.

## Cursor extensions

| Field | Effect |
|---|---|
| `paths` | Glob patterns (comma-separated string or list) scoping the skill to matching files; legacy name `globs` still accepted |
| `disable-model-invocation` | `true` makes the skill explicit-invocation only |
| `icon` | Badge icon when the skill backs a custom mode |
| `color` | Badge colour, from a fixed palette |

Note the collision: `paths` and `disable-model-invocation` exist in both this
host and Claude Code with compatible meanings, which makes them the least
dangerous extensions — and still not portable to the rest.

## Codex extensions

Codex adds no frontmatter keys. Host-specific configuration goes in a sibling
file, `agents/openai.yaml`:

```yaml
interface:
  display_name: "User-facing name"
  short_description: "User-facing description"
  icon_small: "./assets/small-logo.svg"
  brand_color: "#3B82F6"
  default_prompt: "Optional surrounding prompt"

policy:
  allow_implicit_invocation: false

dependencies:
  tools:
    - type: "mcp"
      value: "someServer"
      transport: "streamable_http"
      url: "https://example.com/mcp"
```

`allow_implicit_invocation` defaults to `true`; setting it `false` restricts the
skill to explicit invocation. Because this lives outside `SKILL.md`, it is the
least invasive form of host-specific configuration: other hosts simply never
read the file.

## Installer-reserved metadata

The `npx skills` installer reserves exactly one repository-declarable value:

```yaml
metadata:
  internal: true
```

An internal skill is hidden from listing and installation unless an environment
variable opts in (`metadata.internal` also accepts the strings `"true"` and `"1"`
when a validator requires string-valued metadata). Useful for work in progress. The only repository-level file
the installer reads is optional: a root `skills.sh.json` whose `paths` field
adds extra container directories (see `references/publishing.md`); a layout
under the standard containers needs no manifest at all.

## Body-level extensions

These are host-specific mechanics in the Markdown body, not the frontmatter, and
they are the ones that most often make a vendored skill unusable:

- **Template variables** — a family of upper-case, provider-prefixed
  placeholders for the skill directory, the project directory, the session id,
  the effort level and the plugin root. Substituted by one host, delivered as
  literal text by everything else. Replace them with relative paths.
- **Dynamic shell injection** — a line whose command is executed and replaced by
  its output before the model sees the body. One host runs it, one replaces it
  with a placeholder, the rest pass it through as literal text. Replace it with
  an instruction to read the file or run the command at task time.
- **Forced file attachment** — an at-prefixed path reference that loads a file
  immediately. Even where it works it defeats progressive disclosure: the file
  enters context before anything establishes that it is needed.
- **Argument placeholders** — positional and named substitution tokens. Only
  meaningful for explicitly invoked skills on hosts that implement them.

A skill that must run a bundled script writes the relative path, invoked
through its interpreter (`bash scripts/check.sh`, `python3 scripts/check.py`),
and lets the agent execute it. That works everywhere and costs nothing; a bare
`scripts/check.sh` does not, because some packagers and archive extractors
drop the executable bit and the call then fails with `Permission denied`.

## Discovery paths per host

Two paths carry most of the ecosystem: a vendor-specific directory and the
shared `.agents/skills/` convention. The shared one is the portable target.

| Host | Project | User |
|---|---|---|
| Claude Code | `.claude/skills/`, plus every parent up to the repository root, plus nested subdirectory copies loaded lazily | `~/.claude/skills/` |
| Codex / ChatGPT | `.agents/skills/` in every directory from the working directory up to the repository root | `~/.agents/skills/`; admin `/etc/codex/skills` |
| Cursor | `.agents/skills/`, `.cursor/skills/`, recursively including nested project directories, auto-scoped to their directory; also reads the Claude Code and Codex directories | `~/.cursor/skills/`, `~/.agents/skills/` |
| Gemini CLI, GitHub Copilot, OpenCode, Amp, Cline, Zed, Warp, Droid, Kilo, Antigravity | `.agents/skills/` | Vendor-specific, e.g. `~/.gemini/skills/`, `~/.copilot/skills/`, `~/.config/opencode/skills/` |
| Pi | `.agents/skills/` from the working directory up to the repository root, plus its own project directory | `~/.agents/skills/`, plus its own user directory |
| Goose, Windsurf, Crush, OpenHands, Kiro CLI, Devin | Vendor-specific, e.g. `.goose/skills/`, `.windsurf/skills/`, `.kiro/skills/` | Vendor-specific |

For a new host, the specification recommends supporting both
`<project>/.<client>/skills/` and `<project>/.agents/skills/`, and the user-level
equivalents.

One host requires extra wiring: a custom agent configuration there must list
skills in its resources array, or the directory is not read at all.

## Collision precedence

The near-universal rule is **project overrides user**. Claude Code inverts part
of it — enterprise, then personal, then project — and it also reserves the
directory name `synced` for skills downloaded from its web product and the name
`anthropic-skills` (and everything in that namespace), which does not load
outside a plugin. Codex does not merge two skills with the same name; both
appear in its selectors. A skill that depends on shadowing another skill is
not portable; give it a distinct name instead.

## Listing truncation budgets

Tier-1 metadata is a shared budget, and hosts enforce it differently:

| Host | Budget | Behaviour when exceeded |
|---|---|---|
| Codex | **Names and locations only by default since CLI 0.176.0.** 2% of the context window, or 8,000 characters when the window is unknown; changed with `skills.max_context_tokens` (up to 10,000 tokens) | Shortens descriptions first, if they are enabled; may omit skills entirely and warn |
| Claude Code | Whole listing defaults to 1% of the context window, changed with `skillListingBudgetFraction` or a fixed `SLASH_COMMAND_TOOL_CHAR_BUDGET`. Per entry, `description` plus `when_to_use` defaults to 1,536 characters (`skillListingMaxDescChars`) | Each entry is cut at its cap. Over the whole budget, every name stays but whole descriptions are dropped, starting with the least-invoked skills |
| omp (oh-my-pi 19.8.1) | No per-entry cut in the system prompt renderer | The renderer collapses whitespace and shows the complete authored description without model compression |

Per-entry caps cut from the end. This is the entire justification for
front-loading the key use case and the trigger words — text at the tail of a
long description may never reach the model that has to choose.

Codex CLI 0.175.0 included descriptions by default. Since 0.176.0, a skill
whose purpose is clear only from its description can still be installed and
callable by name but go unselected. Rename the skill and its directory so the
name states the task, mention it explicitly with `$name`, or set
`omit_skill_descriptions = false` under `[features]` in `~/.codex/config.toml`
and restart on each machine. This puts descriptions back on the same listing
budget. The picker shows `description` when no short description is set.

Claude Code's whole-listing overflow is different: a rarely invoked skill keeps
its name and loses its entire description, so the model can still call it by
name but has no keywords to select it on its own. Front-loading inside one
description does not protect it from that; what helps is spending less of the
shared budget or raising it: trim `description` and `when_to_use` at the source
(key use case first), raise the budget fraction, install fewer skills, or mark
low-priority skills `"name-only"` in `skillOverrides` so they stop spending
budget. Marketplace plugin skills ignore `skillOverrides`. Manage those through
`/plugin`. `/doctor` estimates the listing's cost, `/context` reports its size after
the budget is applied, and a debug-log warning records the overflow.

## What survives compaction

A skill's body enters the conversation once, when it is invoked. When a long
session is auto-compacted, Claude Code re-attaches the most recent invocation
of each skill after the summary, but only its **first 5,000 tokens**, and all
re-attached skills share **25,000 tokens**, filled from the most recently
invoked; older ones can be dropped entirely. The symptom is a skill that is
followed early on and then loses its last sections, and recovers for a while
when invoked again.

- Put must-hold rules and mandatory checks near the top of `SKILL.md`.
- Get the body under about 5,000 tokens by moving detail into `references/`
  files read at the step that needs them. Re-reading a file after compaction
  works; recalling a truncated section does not.
- Re-invoking the skill restores the full text. It is a stopgap, because the
  next compaction cuts it again.
- A step that must happen every time belongs in a hook, which the host runs
  whether or not the model still remembers the skill.

## Capability differences worth knowing

The installer publishes a compatibility matrix. Three rows matter when deciding
whether a feature is safe to depend on:

- `allowed-tools` — supported by most hosts, ignored by at least two.
- Forked subagent context — one host only.
- Hooks — three hosts, with differing semantics.

A skill whose workflow depends on any of these needs a documented fallback, or a
`compatibility` field that says which product it is for.

<!-- sources: claude-code-skills-docs, cursor-skills-docs, codex-skills-docs, vercel-skills-cli, agentskills-spec, oh-my-pi-skill-descriptions -->
