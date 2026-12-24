# Compose performance

Verified against: Kotlin 2.0.20+ with the `org.jetbrains.kotlin.plugin.compose` plugin,
AGP 8.2+ (Baseline Profile Generator module), AGP 9 defaults where noted.

## Contents

- [The three phases](#the-three-phases)
- [Stability, and what strong skipping changed](#stability-and-what-strong-skipping-changed)
- [Reading a Compose compiler report](#reading-a-compose-compiler-report)
- [Fixing unstable types](#fixing-unstable-types)
- [Lazy layouts](#lazy-layouts)
- [Modifier chains](#modifier-chains)
- [derivedStateOf vs snapshotFlow](#derivedstateof-vs-snapshotflow)
- [Measuring: debug lies](#measuring-debug-lies)
- [Baseline Profiles and Macrobenchmark](#baseline-profiles-and-macrobenchmark)
- [R8 for Compose](#r8-for-compose)
- [Triage order](#triage-order)

## The three phases

Compose runs **Composition → Layout → Draw** per frame. A state read during phase N
invalidates phase N and every phase below it. This single fact explains most scroll and
animation jank: the value changes every frame, but it is being read in Composition, so the
whole subtree is rebuilt sixty times a second.

The fix is always the same shape — move the read down a phase by reading it inside a
lambda:

```kotlin
// Composition-phase read: the whole composable restarts per frame.
Box(Modifier.offset(x = dragOffset.dp))
Box(Modifier.alpha(progress.value))

// Layout/Draw-phase read: only layout or draw re-runs.
Box(Modifier.offset { IntOffset(dragOffset.dp.roundToPx(), 0) })
Box(Modifier.graphicsLayer { alpha = progress.value })
Box(Modifier.drawBehind { drawRect(color, alpha = progress.value) })
```

Modifier-phase cheat sheet:

| Modifier | Phase it invalidates | Lambda form available |
|---|---|---|
| `offset(x, y)` | Composition | `offset { IntOffset(...) }` |
| `alpha(f)` | Composition | `graphicsLayer { alpha = f }` |
| `padding(dp)` | Composition | none — use `layout { }` or `offset { }` |
| `background(color)` | Composition | `drawBehind { drawRect(...) }` |
| `graphicsLayer { }` | Layout (block runs in Draw) | itself |
| `drawBehind`, `drawWithCache` | Draw | itself |

`padding` has no lambda overload. An animated inset is therefore expressed as
`Modifier.offset { }` or a custom `Modifier.layout { }`, never as animated `padding`.

When a hot value has to cross a composable boundary, pass `() -> Float` instead of
`Float`. The callee reads it inside its own lambda modifier and the caller never
recomposes the callee.

## Stability, and what strong skipping changed

Strong skipping is the default from Kotlin **2.0.20**. It does two things:

1. Every restartable composable becomes skippable regardless of parameter stability.
   Stable parameters are compared with `equals`, **unstable parameters with `===`**.
2. Every *capturing* lambda literal written inside a `@Composable` function is wrapped in
   `remember(captures) { }`. Capture-less lambdas were already compiler-emitted singletons
   and are not wrapped.

The common misreading is "stability no longer matters". It does, for a concrete reason:
`===` on a freshly allocated `List` is always false, so a composable taking
`List<Station>` that is rebuilt by `map` upstream never skips. The opposite misreading is
just as costly: "make it stable" is not free. A stable parameter is compared with
`equals` on every recomposition, so `ImmutableList`, `@Immutable` or a stability-config
entry on a model that holds a large collection turns the O(1) identity check into an O(N)
walk — per card, per emission — which can cost more than the recomposition it avoids.
Skipping itself is not free either: every parameter is stored and compared. Fix the
allocation instead: emit the same instance when nothing changed, and keep composables
cheap rather than forcing them to skip.

Escape hatches, both rare:

- `@DontMemoize` on a lambda whose auto-`remember` you must suppress.
- `@NonSkippableComposable` on a composable that must run every time.

Disabling the mode itself (`composeCompiler { featureFlags.add(ComposeFeatureFlag.StrongSkipping.disabled()) }`)
is a diagnostic step, not a fix. The legacy `enableStrongSkippingMode` property is
deprecated in favour of the feature-flag DSL.

Lambdas written in a **non-composable** scope are not auto-memoized: `LazyListScope.items { }`,
`Modifier.pointerInput { }`, object expressions. Wrap those in `remember` by hand when they
capture something expensive.

## Reading a Compose compiler report

Enable reports for the module, then build the **release** variant:

```kotlin
composeCompiler {
    reportsDestination = layout.buildDirectory.dir("compose_compiler")
    metricsDestination = layout.buildDirectory.dir("compose_compiler")
}
```

`<module>-composables.txt` lists each composable as `restartable skippable fun Foo(...)`.
`<module>-classes.txt` classifies each type as `stable`, `unstable` or `runtime`.

`runtime stable` is **not** a bug. It means the compiler proved stability conditional on
type arguments and emitted a `$stable: Int` field the runtime ANDs against the substituted
argument stabilities. The cost is one field load and a bitwise AND.

The classifications that need action are `unstable` on a class you own, and `restartable`
without `skippable` on a composable you did not annotate `@NonSkippableComposable`.

Why the compiler decides what it decides, in the order it checks:

| Situation | Result |
|---|---|
| Primitive, `String`, function type, `Unit` | stable, immediately |
| `@Stable` / `@Immutable` present | stable, no field analysis |
| Known construct (`Pair`, `Triple`, `Result`, `ImmutableList`, …) | stable in its type arguments |
| Declared in another module | `runtime` via a generated `$stable` field |
| Java type | unstable — final fields look like `var` without Kotlin metadata |
| Interface (`List`, `Set`, your own) | unknown; runtime falls back to `===` |
| Anything else | field-by-field: one `var` or one unstable field ⇒ unstable |

Recursive types (`class Node(val children: List<Node>)`) are conservatively unstable
because the algorithm bails on cycles; `@Immutable` on the class short-circuits that.

## Fixing unstable types

| Cause | Fix |
|---|---|
| `var` property | make it `val`; model change as a new instance |
| `List`/`Set`/`Map` field or parameter | keep the read-only `List` and stop re-allocating it upstream when nothing changed, so `===` succeeds; do **not** default to `ImmutableList` or `@Immutable` — a stable collection is compared with `equals`, O(N) per recomposition |
| Java or third-party type you cannot edit | add its fully-qualified name to a stability configuration file and wire it with `composeCompiler { stabilityConfigurationFiles.add(...) }` — for small, flat types with a cheap `equals`, never for collections |
| `Flow<T>` parameter | remove it; collect in the caller with `collectAsStateWithLifecycle()` and pass the value |
| Interface-typed parameter | narrow to the concrete stable type where you can |

Three things that look like fixes and are not:

- Wrapping the call site in `Row`/`Column`/`Box`. Those are **inline** composables: they
  are not restartable or skippable to begin with, so the wrap creates a new restart scope
  without addressing the unstable parameter.
- Annotating `@Stable` on a class that still mutates. That is a broken contract, and the
  symptom is a missing recomposition — a correctness bug, worse than the slow frame it was
  meant to remove.
- `ImmutableList` or `@Immutable` on a model that feeds a lazy list with large or nested
  collections. Leave such annotations where the collections are small and bounded, but in
  a large feed remove them: the deep `equals` runs for every item on every emission.
  `@Stable`/`@Immutable` earn their place on small, flat models without collections whose
  source (Room, a reducer) allocates new instances for unchanged items.

Prefer `@Immutable` over `@Stable` when the type genuinely never changes: `@Stable` only
promises change notification, `@Immutable` additionally lets the compiler promote property
reads to static expressions and elide equality probes.

## Lazy layouts

```kotlin
LazyColumn {
    items(
        items = stations,
        key = { it.id },              // stable, unique, not the index
        contentType = { it.kind },    // only for mixed feeds
    ) { station ->
        StationRow(station, Modifier.animateItem())
    }
}
```

- **No key** means index identity. On insert, remove or reorder, every position past the
  change point looks like a different item: composition state and scroll restoration are
  lost and `Modifier.animateItem()` has nothing to animate from.
- **An unstable key** is worse than none. `UUID.randomUUID()`, `hashCode()` of a mutable
  type, or the item's list position all change under you and discard the cached composition
  every pass.
- **`contentType`** lets the layout recycle compositions between items of the same kind. In
  a mixed feed without it, every row that scrolls into a slot previously held by another
  type is rebuilt from scratch.
- **Allocation inside the item lambda** — `painterResource`, `BorderStroke`, a formatter —
  compounds at scroll velocity. Hoist it above the `LazyColumn` or `remember` it.
- Prefetch is on by default; only reach for an explicit prefetch strategy when a profile
  shows the default window is too small for your item cost.

Keys do not stop recomposition by themselves: a row whose parameters are re-allocated on
every emission fails the `===` check and recomposes each time, however good its key is.

## Modifier chains

Order is evaluated top-down for layout and inside-out for drawing, which makes the chain
semantic rather than cosmetic:

```kotlin
// The outer margin is tappable, and the ripple overflows the visible card.
Modifier.clickable { open() }.padding(horizontal = 20.dp).background(cardColor)

// Tap target and background match the visible card; padding is inside it.
Modifier.background(cardColor).clickable { open() }.padding(horizontal = 20.dp)
```

- `background` before `padding` paints the outer bounds; after `padding` it paints only the
  inner bounds.
- `clip` must come before `background` for the background to be clipped; a `clip` after it
  affects children only.
- `graphicsLayer` wraps only what is **below** it in the chain.
- `size` after `padding` sizes the inner content; `padding` after `size` shrinks it.

Hoisting a shared `Modifier` chain into a `val` is usually not a win — modifier factories
are cheap and the hoist costs a comparison — unless the chain is long and the call site is
inside a hot item lambda.

## derivedStateOf vs snapshotFlow

`derivedStateOf` earns its snapshot subscription only when the **input changes far more
often than the output**:

```kotlin
// Good: the offset changes every frame, the boolean flips once.
val collapsed by remember(headerHeightPx) {
    derivedStateOf { scrollState.value > headerHeightPx }
}

// Pure overhead: both change at the same rate.
val fullName by remember { derivedStateOf { "$first $last" } }   // just compute it
```

The silent bug is capturing a non-snapshot value inside the `remember` block: the captured
value is frozen at first composition and later values are ignored forever. Either make it
state, or pass it as a `remember` key as above.

When the goal is a *side effect* rather than a value, use `snapshotFlow` instead —
`derivedStateOf` has no place to run a side effect, and a side effect in a composable body
runs on every recomposition:

```kotlin
LaunchedEffect(pagerState) {
    snapshotFlow { pagerState.settledPage }
        .distinctUntilChanged()
        .collect { analytics.log(it) }
}
```

For high-frequency flows feeding the UI, `.conflate()` plus `.distinctUntilChanged()`
before collection removes emissions the frame budget cannot use anyway.

## Measuring: debug lies

A debug build is unrepresentative because it is debuggable (ART holds back optimisations),
runs without R8, and has no Baseline Profile applied. Before AGP 9 it could also carry Live
Literals, which wrap constants in getters. Consequences:

- Read compiler reports from the release variant, so they describe the code you ship.
- Layout Inspector recomposition counts locate a suspect; they do not size the problem.
- A Macrobenchmark against a debug target under `CompilationMode.None` measures JIT warmup,
  not your app.

Every performance number you report carries its provenance: device, variant, compilation
mode, iteration count. A number without them cannot be reviewed or reproduced.

Use the **skip count**, not the recompose count, as the health metric: a composable that
recomposes often but skips almost always is fine.

## Baseline Profiles and Macrobenchmark

A Baseline Profile ships compilation hints inside the APK so ART can compile hot paths
ahead of first launch. Android reports about 30% faster code execution on profiled paths.
Cold-start time and scroll smoothness depend on the app. Compare the same release-build
journeys with and without the profile using startup and frame timing metrics.

Generation and measurement are two separate tests in a `:baselineprofile` module (Android
Studio scaffolds it via **New Module → Baseline Profile Generator**, AGP 8.2+):

```kotlin
@get:Rule val rule = BaselineProfileRule()

@Test fun startupAndScroll() = rule.collect(packageName = TARGET) {
    pressHome(); startActivityAndWait()
    device.findObject(By.res("feed")).fling(Direction.DOWN)
}
```

```kotlin
@get:Rule val benchmark = MacrobenchmarkRule()

@Test fun startup() = benchmark.measureRepeated(
    packageName = TARGET,
    metrics = listOf(StartupTimingMetric(), FrameTimingMetric()),
    compilationMode = CompilationMode.Partial(BaselineProfileMode.Require),
    startupMode = StartupMode.COLD,
    iterations = 10,
) { pressHome(); startActivityAndWait() }
```

`BaselineProfileMode.Require` fails the run if the profile was not actually applied, which
is what makes the measurement trustworthy. Verify the profile shipped by checking for
`assets/dexopt/baseline.prof` in the APK.

Report time-to-fully-drawn accurately with `ReportDrawn`, `ReportDrawnWhen` or
`ReportDrawnAfter` from `androidx.activity.compose`; without them, "fully drawn" is the
first frame, which for a list screen is the skeleton, not the content.

## R8 for Compose

R8 is not optional for a Compose app: lambda grouping, `sourceInformation` stripping,
composable-argument constant folding and `ComposerImpl` devirtualisation only run when
optimisation is on.

- On the legacy DSL use `getDefaultProguardFile("proguard-android-optimize.txt")`; from
  AGP 9 the non-optimize file is rejected outright, because it carries `-dontoptimize`.
  AGP 9.3's `optimization { enable = true }` includes the optimize defaults itself; do
  not add the file next to it.
- Do not add wildcard keeps for `androidx.compose.**`. Compose ships correct consumer rules;
  a blanket keep undoes every optimisation above and bloats `classes.dex`.
- Do not blanket-keep `kotlin.Metadata`. Find the reflective consumer
  (kotlinx.serialization, Moshi, Gson, Hilt) and keep narrowly for that consumer.
- Do not use `-dontobfuscate` "for readable stacks". Ship with R8 on and deobfuscate with
  `retrace` and `mapping.txt`; otherwise the variant you measured is not the variant you
  shipped.
- Under AGP 9, `android.r8.strictFullModeForKeepRules` defaults on: `-keep class A` no
  longer implies `-keep class A { <init>(); }`. Add the constructor explicitly where
  reflection needs it.

## Triage order

1. Release build, R8 on, Baseline Profile applied — otherwise stop and fix that first.
2. Name the symptom: cold start / first scroll / steady scroll / animation.
3. Code review for wrong-phase reads, missing keys, allocation in item lambdas.
4. Compose compiler reports for unstable types.
5. Layout Inspector recomposition counts and Argument Change Reasons to confirm the
   suspect; never to draw the conclusion.
6. Perfetto trace when the frame timeline is needed (which thread, which slice).
7. Macrobenchmark before and after to prove the delta.

<!-- sources: skydoves-compose-perf, android-official, aldefy-compose, android-docs -->
