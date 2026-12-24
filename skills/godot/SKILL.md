---
name: godot
description: "Guides Godot 4 game development in GDScript: scenes, nodes, signals and export builds. Use when editing .gd scripts or Godot C# bindings, .tscn, .tres, project.godot or export_presets.cfg, running godot --headless, or debugging freed-node errors, a Resource shared across instances or RPC mismatches, including porting a Godot 3 project."
license: MIT (upstream attributions in NOTICE.md)
metadata:
  author: HyperSkills
  version: "2026.12.23"
  category: platform
---

# godot

## Scope

Covers Godot 4 application code and project configuration: the scene tree and node
lifecycle, scene instancing and ownership, GDScript 2.0 and its static type system,
signals and groups, `_process` versus `_physics_process`, the three rendering backends
and how to choose between them, `Control` layout and theming, physics bodies with
collision layers and masks, `Resource` design and `.tres`/`.res` files, export presets
with headless command-line builds and CI, high-level multiplayer, and the differences a
C# project hits relative to GDScript.

Targets **Godot 4.8** as the default baseline, with rules gated back to the release that
introduced them (`(Godot 4.3+)`, `(Godot 4.6+)`, `(Godot 4.8+)`). Godot 3.x is a different
engine — the renderer, `TileMap`, GDScript syntax and the signal API all changed — and is
covered only as a source of migration traps.

Not covered: the C# language, the .NET SDK, MSBuild, NuGet and general .NET project
work — use the `csharp-dotnet` skill; only the Godot-specific C# bindings and their
divergence from GDScript are here. Unity and Unreal are separate skills (`unity`,
`unreal`) and nothing here transfers. Visual design — colour, typography, hierarchy,
spacing — belongs to `frontend-design`; this skill covers how a Godot UI is *implemented*.
Test-driven development as a method belongs to `test-driven-development`, and browser
end-to-end testing to `web-testing`; running Godot's own test tooling is here. Also out
of scope: shader authoring beyond backend availability, animation and audio node
authoring, art pipelines, and store publishing.

Paths below are relative to this skill's directory.

## Read first

`references/godot-scripting.md` before writing or reviewing any `.gd` file. GDScript's
inference rules are enforced as **parse errors**, not warnings: a script that looks
idiomatic can stop the project from loading at all, and the message names the variable
rather than the cause.

## Core rules

1. Never call `free()` on the running node; use `queue_free()`, which is safe to call
   twice. In a **release** export an unqualified `free()` or `self.free()` is a parse error
   (`Function "free()" not found in base self`), so the whole script fails to load and the
   node runs without it. In the editor and debug builds it is refused with `Attempted to
   free a locked object` whenever the method was itself called or signal-invoked, which
   aborts that method. `self.free()` does not parse in any build `(Godot 4.8+)`.
   `[verified]`
2. `queue_free()` deletes at the end of the current physics step or process frame, so
   whether the node survives one `await get_tree().process_frame` depends on the caller:
   queued from `_process`, `_physics_process`, a timer or a tween it is already gone;
   queued from `_input` or the first `_ready` it can still be valid. Never count frames.
   Read what you need before queueing, and test `is_queued_for_deletion()`. `[verified]`
3. `_ready()` runs at most once per node. `remove_child()` followed by `add_child()` does
   not run it again; `request_ready()` before re-adding does. An object pool that recycles
   nodes therefore never re-initialises them. `[verified]`
4. Node children do not exist during `_init()`, so `get_node()`/`$Path` there returns
   nothing usable. Use `@onready`, which resolves immediately before `_ready()`.
   `[verified]`
5. Never resolve a node path in `_process`/`_physics_process`. Measured over 200k lookups
   eight levels deep: a `String` path costs about 45x a cached reference and a `NodePath`
   constant about 10x. Hold the reference in an `@onready` variable. `[verified]`
6. `:=` needs a right-hand side with a static type. `var x := dict["k"]` and
   `var x := untyped_call()` are hard parse errors at any warning level; a value declared
   `Variant`, such as `JSON.parse_string()`, fails because
   `debug/gdscript/warnings/inference_on_variant` ships at Error. Either way the script
   does not load. Declare the type explicitly instead. `[verified]`
7. `/` between two integers truncates, silently: `done / total` stays `0` until the two are
   equal. Make one operand a float. `[verified]`
8. A `Signal` can only be connected once to the same `Callable`: the second
   `sig.connect(_on_x)` returns `ERR_INVALID_PARAMETER`, prints an error, and leaves one
   connection. What actually stacks is a **freshly built** `Callable` — two lambdas with
   identical text are two objects and both connect. Guard lambda connections, not method
   connections. `CONNECT_REFERENCE_COUNTED` accepts the repeat, still fires once per
   emission, and needs as many `disconnect` calls as `connect` calls. `[verified]`
9. Put `move_and_slide()` and every other physics call in `_physics_process`; it reads the
    physics step's delta internally, so calling it from `_process` runs the simulation at
    the wrong rate. `[official]`
10. `CharacterBody2D`/`3D.velocity` is already in units per second. Multiplying it by
    `delta` turns a velocity into a per-frame displacement and makes movement speed depend
    on the frame rate — the official class reference names this as the common mistake.
    `[official]`
11. Collision layer is what a body *is*; collision mask is what it *scans for*. Detection
    is one-directional: for A to notice B, B's layer must be in A's mask. Both default to
    `1`, which is why unrelated prototypes appear to work until a second layer exists.
    `[verified]`
12. An exported `Resource` property assigned in the Inspector points at one loaded object,
    so every `PackedScene.instantiate()` shares it and mutating it through one instance
    changes all of them — and in the editor the change is written back into the `.tres` on
    save. Set `resource_local_to_scene` on the resource, or `duplicate()` it per instance.
    `duplicate()` is shallow by default: nested resources, arrays and dictionaries stay
    shared. `[verified]`
13. Per-instance mutable state (current health, cooldowns, ammo) does not belong on a
    shared design-data `Resource` even after the sharing is fixed. Keep the resource
    read-only at runtime. `[verified]`
14. Writing to `res://` in an exported build is **not** blocked and reports no error, but
    every later read still returns the packed bytes, so the write is a silent no-op;
    `ProjectSettings.globalize_path("res://")` also returns an empty string in an export.
    In the editor the same code works, because `res://` is the project folder — so this
    defect always survives testing. `user://` is the only writable location. `[verified]`
15. Web runs the **Compatibility** renderer only, which is why
    `rendering/renderer/rendering_method.web` defaults to `gl_compatibility`. Volumetric
    fog, screen-space reflections, SDFGI, VoxelGI, TAA and FSR2 are Forward+ only and are
    silently absent from a web build. `[official]`
16. Read the renderer at runtime from `RenderingServer.get_current_rendering_method()`
    `(Godot 4.4+)`, never from the `rendering/renderer/rendering_method` project setting:
    the engine may have fallen back to another driver or renderer, or `--rendering-method`
    may have overridden it. `[verified]`
17. A project upgraded from an earlier Godot behaves differently from one created in 4.6
    or later, because new projects are written non-default settings:
    `physics/3d/physics_engine = "Jolt Physics"` (engine default is GodotPhysics3D),
    `display/window/stretch/mode = "canvas_items"` (default `disabled`),
    `display/window/stretch/aspect = "expand"` (default `keep`), and
    `rendering/rendering_device/driver.windows = "d3d12"` (default `vulkan`). 4.8 adds
    `gui/common/auto_focus_strategy = 1` (Balloon; default Legacy),
    `input_devices/joypads/ignore_joypad_on_unfocused_application = true` and
    `rendering/lights_and_shadows/multi_bounce_occlusion/enabled = true`. Read
    `project.godot` before reasoning about physics, scaling, focus or gamepad behaviour.
    `(Godot 4.6+)` `[verified]`
18. A `Container` owns its children's layout. A child's `position`, `size` and anchors are
    overwritten on the next sort, so `set_anchors_preset()` inside a container does
    nothing. Move the node out of the container, or wrap it. `[verified]`
19. Set anchors with the method `set_anchors_preset()`. Assigning the `anchors_preset`
    property is an editor-facing path that is a silent no-op for a `Control` under another
    `Control` while its anchors are still top-left; it only takes effect directly under a
    `CanvasLayer`, `Window` or other non-`Control` parent. `[verified]`
20. `Control.mouse_filter` defaults to `MOUSE_FILTER_STOP`, and `Panel`, `PanelContainer`
    and `ColorRect` keep that default — a decorative full-rect panel swallows every click
    beneath it. `Label` overrides the default to `IGNORE`; `TextureRect` and the layout
    containers (`VBoxContainer`, `MarginContainer`, …) to `PASS`. `[verified]`
21. Multiplayer authority must be derived from a value that is identical on every peer,
    such as the node name assigned by the spawner. The avatar script runs on all peers, so
    `set_multiplayer_authority(multiplayer.get_unique_id())` in `_ready()` makes each peer
    claim every avatar locally. `set_multiplayer_authority()` does not replicate itself,
    and a parent's authority does not propagate to children added later. `[verified]`
22. RPCs travel as a numeric id derived from the **sorted position** of the method name in
    the node's RPC config, not as a name. Adding, removing or renaming any `@rpc` method
    shifts the ids of the others, so peers built from different source execute different
    functions; the engine only prints `The rpc node checksum failed` once, while confirming
    a node path, and then keeps running. `[verified]`
23. `add_child(node)` replaces a colliding name with a generated `@`-prefixed name from a
    per-process counter, so node paths diverge across peers. Use `MultiplayerSpawner`, or
    `add_child(node, true)` with a deterministic name, for anything addressed by path.
    `[verified]`
24. `godot --headless --quit-after N` exits with status **0** even when the main scene's
    script failed to parse, and `N` counts main-loop iterations, not seconds. A CI smoke
    test that only checks the exit code passes on a completely broken build. Gate on the
    absence of `SCRIPT ERROR`/`ERROR` in the output and on the load-every-script gate in
    `references/godot-build.md`. `--check-only` alone is not that gate: it runs before
    autoloads are registered, so a valid script that names one fails with `Identifier not
    found`. `[verified]`
25. A fresh clone has no `.godot/global_script_class_cache.cfg`, so `class_name` global
    types do not resolve on the first headless run and produce `Could not find type ... in
    the current scope`. Run `godot --headless --import` before any export or smoke step.
    `[verified]`

## Workflows

### implement

- [ ] Read `project.godot` first: `config/features` (which Godot last wrote it),
      `renderer/rendering_method`, `physics/3d/physics_engine`, `display/window/stretch/*`,
      the `[autoload]` block, and `physics_ticks_per_second`. Rules 15-17 all depend on
      these values.
- [ ] Read one existing scene and one existing script to learn the project's conventions:
      typed or untyped GDScript, `@onready` or `get_node`, composition depth, whether
      resources are shared or `local_to_scene`.
- [ ] Model data before nodes. A `Resource` subclass for read-only design data (rule 12),
      plain fields on the node for per-instance state (rule 13).
- [ ] Write the script in the project's order: `class_name`, `extends`, signals, `@export`,
      `@onready`, private `_fields`, lifecycle callbacks, public API. Type every
      declaration (rule 6).
- [ ] Split the loops: input and rendering-rate work in `_process`, everything physical in
      `_physics_process` (rules 9-10).
- [ ] Wire communication with signals emitted upward, per
      `references/godot-signals.md`; reach for an autoload only for genuinely global state.
- [ ] **Gate:** `godot --headless --import`, then `godot --headless --check-only --script
      res://<new>.gd` reports nothing (for a script that names an autoload, use the
      load-every-script gate instead, rule 24), and `godot --headless --quit-after 300`
      produces no `SCRIPT ERROR` or `ERROR` lines.

### review

- [ ] Establish the engine version and the settings from rule 17 before judging
      anything version-dependent. A finding that depends on the physics engine is not a
      finding until you know which one is configured.
- [ ] Walk the Core rules in order; they are ordered by how often each is the real defect.
- [ ] Trace object lifetime end to end: who creates the node, who frees it, whether
      anything holds a reference across the free (rules 1-3).
- [ ] Trace every connect site and classify it: same-`Callable` method connection (noisy
      but harmless), or freshly built lambda or `bind` (really stacks). Rule 8 makes these
      opposite findings.
- [ ] Check every `@export`ed `Resource` for shared mutation (rules 12-13) and every
      `res://` write for rule 14.
- [ ] Report only findings with a reachable trigger and a concrete consequence. A text
      match is a lead, never a finding; read the function and its callers first.
- [ ] **Gate:** every finding carries `path:line`, the trigger, the runtime consequence and
      a fix, and any version-dependent claim names the Godot version it holds for.

### debug-runtime-error

- [ ] Reproduce headlessly and capture both streams:
      `godot --headless --path <project> --quit-after 600 2>&1 | tee run.log`. The
      interesting output is on stderr and is lost by default.
- [ ] Fix the first error, not the loudest one. Later errors are usually cascades of a
      failed script load.
- [ ] Match the message shape to the cause: `Parse Error: Cannot infer the type` or
      `inferred from a Variant value` is rule 6; `Could not find type ... in the current
      scope` is rule 25; `Identifier not found: <Autoload>` under `--check-only` is
      rule 24; `Attempted to free a locked object`, or `Function "free()" not found` in an
      exported build, is rule 1; `Attempt to call ... on a previously freed instance` is
      rule 2; `Signal ... is already connected` is rule 8; `The rpc node checksum failed`
      is rule 22.
- [ ] For a stale or wrong-looking UI, check layout ownership before rendering: a control
      at the origin with the wrong size is rule 18 or 19, a dead button is rule 20.
- [ ] **Gate:** the reproduction command no longer prints the diagnostic, and the log is
      attached to the finding rather than summarised from memory.

### choose-renderer

- [ ] List the target platforms first. Web forces Compatibility (rule 15); older mobile
      and old desktop GPUs force it too.
- [ ] List the rendering features the project actually depends on and check each against
      the matrix in `references/godot-rendering.md`. Volumetric fog, SSR, SDFGI, VoxelGI,
      TAA, FSR2 and subsurface scattering are Forward+ only; particle trails,
      CompositorEffects, MSAA 2D and HDR need a RenderingDevice renderer, and so do decals
      before Godot 4.8.
- [ ] Decide one renderer per platform using
      `rendering/renderer/rendering_method` plus the `.mobile` and `.web` overrides — not
      one renderer for everything.
- [ ] Log `RenderingServer.get_current_rendering_method()` at startup (rule 16) so a
      silent fallback is visible in a player's log.
- [ ] **Gate:** the feature list and the chosen renderer are stated together, with each
      feature that the fallback renderer loses named explicitly.

### export-and-ship

- [ ] `godot --headless --import` first (rule 25), then confirm the export templates
      installed match the engine version exactly.
- [ ] Read `export_presets.cfg` and use the preset names verbatim: the CLI matches them
      exactly and reports `Invalid export preset name` with a list of what it did find.
- [ ] Create the output directory before exporting; a missing directory fails with
      `Prepare Template: The given export path doesn't exist`.
- [ ] Export with `--export-release` for shipping and `--export-debug` only for internal
      builds; add non-resource files (`*.txt`, `*.cfg` — `.json` is a `Resource` and exports
      by default) to the preset's include filter or they are absent from the pack.
- [ ] Run the exported **release** binary, not just the editor build, and check rule 1
      (`free()` parses only in debug builds) and rule 14 for every save path.
- [ ] **Gate:** the export exits 0, the exported binary boots and prints no `ERROR`, and
      the smoke step fails on error output rather than on exit status alone (rule 24).

## Topic router

| Topic | Read when | File |
|---|---|---|
| GDScript and the node lifecycle | Writing or fixing any `.gd`; typing and inference errors; `@export`/`@onready`/`@tool`; `await`; 3.x syntax migration | `references/godot-scripting.md` |
| Nodes and scenes | Scene composition, instancing, `queue_free`, autoloads, `owner`, pooling, `.tscn` structure | `references/godot-nodes-and-scenes.md` |
| Signals and groups | Decoupling nodes, connect flags, duplicate-connection bugs, groups, event buses | `references/godot-signals.md` |
| Rendering backends | Choosing Forward+ / Mobile / Compatibility; a feature missing on one platform; web or mobile visual differences | `references/godot-rendering.md` |
| UI and Control nodes | HUDs, menus, anchors, containers, `Theme`, focus, input that does not reach a control | `references/godot-ui.md` |
| Physics | Body type choice, layers and masks, `Area` detection, raycasts, character controllers, Jolt versus GodotPhysics3D | `references/godot-physics.md` |
| Resources and data | `Resource` subclasses, `.tres`/`.res`, shared-instance bugs, `load` versus `preload`, save data | `references/godot-resources.md` |
| Build, export and CI | Export presets, headless CLI, platform requirements, dedicated servers, test frameworks | `references/godot-build.md` |
| Multiplayer | ENet peers, `@rpc`, authority, `MultiplayerSpawner`/`MultiplayerSynchronizer`, cheat surface | `references/godot-multiplayer.md` |
| C# interop | A `.csproj` Godot project; translating GDScript idioms; `[Export]`/`[Signal]`; GDScript-to-C# calls | `references/godot-csharp-interop.md` |

## Output format

For `review` and any other report on existing code, group findings by file, ordered by
severity, with no preamble:

```
world/ferry.gd
  L31 blocking - arrived.emit() passes no argument, but the connected handler takes the
       dock id. The call fails at emit time with an error and the dock gate never opens.
       before: arrived.emit()
       after:  arrived.emit(dock_id)
  L14 important - stops_done / stops_total divides two ints, so the route bar reads 0 until
       the last stop. Convert one side with float().
  ok - the timetable is loaded once in _ready() and never written to.
```

Severities: `blocking` (crashes, loses data, does not load, silently drops a save, or lets
any client mutate authoritative state), `important` (frame-rate-dependent behaviour,
per-frame allocation or lookup, stale UI, shared-resource mutation, input that never
reaches a control, a silent renderer downgrade), `minor` (naming, ordering, noisy but
harmless errors). End with a one-line verdict: ship, ship after blocking fixes, or rework.
Name the Godot version every version-dependent claim holds for, and list checks you did
not run separately from findings.

## Environment

The Linux editor build runs headless, so everything below works on a machine with no
display or GPU.

```bash
godot --headless --version                       # confirm the exact build
godot --headless --path . --import               # build .godot/, register class_name types
godot --headless --check-only --script res://x.gd   # parse gate; also exits 1 on any autoload name
godot --headless --path . --quit-after 600       # boot smoke test; N is frames, not seconds
godot --headless --path . --script res://tools/task.gd   # run a SceneTree/MainLoop script
godot --headless --export-release "<preset>" build/<dir>/<out>   # output dir must exist
godot --headless --export-debug   "<preset>" build/<dir>/<out>
godot --headless --export-pack    "<preset>" build/game.pck
```

Export templates must match the engine version exactly and are installed under
`~/.local/share/godot/export_templates/<version>/`. In a container or sandbox, point
`XDG_DATA_HOME`, `XDG_CONFIG_HOME` and `XDG_CACHE_HOME` at a project-local directory, or
`user://` writes and template lookup fail. C# projects need the .NET editor build plus a
matching .NET SDK (.NET 10 for Godot 4.8); the standard build cannot run C# at all.
