# Modern API index

Verified against: iOS 26.6 SDK and the iOS 27 RC SDK. Deprecation versions cross-checked
against Apple documentation for Xcode 27.3 (iOS 27.3 SDK).

Read this before writing or reviewing any SwiftUI code. Model training data is dense with
API shapes that still compile but are soft-deprecated, and this file is the fastest way to
avoid emitting them.

A **soft-deprecated** API is marked deprecated in the SDK headers with a placeholder
deprecation version (`100000.0`). It compiles without a warning. That is why it survives in
training data and why it needs a lookup table rather than a compiler.

Note how Apple's web documentation renders that placeholder: `developer.apple.com` displays
`100000.0` as an SDK version that can move with documentation updates (for example,
27.2 and then 27.3). Rows such as `foregroundColor(_:)`,
`cornerRadius(_:antialiased:)`, `tabItem(_:)`, `NavigationView`, and `statusBarHidden(_:)`
therefore remain silent soft-deprecations even at an iOS 27.2 target. By contrast,
`PreviewProvider` carries a real fixed deprecation at `27.0` (just as single-parameter
`onChange(of:perform:)` is deprecated at `17.0`), so Swift warns on `PreviewProvider` once
the deployment target or an enclosing `#available` reaches iOS 27.0. The table, not the
compiler, stays the check.

## Contents

- [Behaviour rules for soft-deprecated API](#behaviour-rules-for-soft-deprecated-api)
- [Replacement table](#replacement-table)
- [iOS 26 additions worth knowing](#ios-26-additions-worth-knowing)
- [iOS 27 additions and breakages](#ios-27-additions-and-breakages)
- [Old patterns](#old-patterns)

## Behaviour rules for soft-deprecated API

Scope every observation to the code you were asked to touch.

- Writing new code: never emit anything in the left column of the table below.
- Asked to review, modernise, or clean up: report soft-deprecated API in the reviewed code
  and give the replacement.
- Asked to add a feature or fix a bug: keep the existing API as-is in your diff, then offer
  migration as a separate step in one sentence. Silently swapping API the user did not ask
  about produces unexpected diffs and hides the real change.
- A *different* view in the same file uses old API: say nothing about it. Volunteering
  unrelated migration work is noise, and it pressures the user into a refactor they did not
  request.

## Replacement table

| Do not emit | Emit instead | Floor |
|---|---|---|
| `navigationBarTitle(_:)` | `navigationTitle(_:)` | iOS 15 |
| `navigationBarItems(...)` | `toolbar { ToolbarItem(...) }` | iOS 15 |
| `navigationBarHidden(_:)`, and the `toolbar(_:for:)` visibility overload | `toolbarVisibility(.hidden, for: .navigationBar)` | iOS 18 — below that, keep `toolbar(.hidden, for:)` (iOS 16) in the fallback |
| `.navigationBarLeading` / `.navigationBarTrailing` | `.topBarLeading` / `.topBarTrailing` | iOS 15 |
| `edgesIgnoringSafeArea(_:)` | `ignoresSafeArea(_:edges:)` | iOS 15 |
| `colorScheme(_:)` | `preferredColorScheme(_:)` | iOS 15 |
| `foregroundColor(_:)` | `foregroundStyle(_:)` | iOS 15 |
| `cornerRadius(_:)` | `clipShape(.rect(cornerRadius:))` | iOS 15 |
| `actionSheet(...)` | `confirmationDialog(_:isPresented:actions:message:)` | iOS 15 |
| `alert(isPresented:content:)` | `alert(_:isPresented:actions:message:)` | iOS 15 |
| `autocapitalization(_:)` | `textInputAutocapitalization(_:)` (`.never`, not `.none`) | iOS 15 |
| `accessibility(label:)` and friends | `accessibilityLabel()`, `accessibilityValue()`, … | iOS 15 |
| `TextField` `onCommit:` / `onEditingChanged:` | `onSubmit { }` + `focused(_:)` | iOS 15 |
| `animation(_:)` with no value | `animation(_:value:)` | back-deploys |
| `Section(header:content:)` positional form | `Section { } header: { }` | back-deploys |
| manual `EnvironmentKey` conformance | `@Entry` macro | Xcode 16 |
| `overlay(_:alignment:)` | `overlay(alignment:content:)` trailing closure | iOS 15 |
| `NavigationView` | `NavigationStack` / `NavigationSplitView` | iOS 16 |
| `accentColor(_:)` | `tint(_:)` | iOS 16 |
| `disableAutocorrection(_:)` | `autocorrectionDisabled(_:)` | iOS 13 (back-dated) |
| `onChange(of:perform:)` single-parameter closure | `onChange(of:) { }` or `onChange(of:) { old, new in }` | iOS 17 |
| `UIImpactFeedbackGenerator` and siblings, in a view | `sensoryFeedback(_:trigger:)` | iOS 17 |
| `MagnificationGesture` / `RotationGesture` | `MagnifyGesture` / `RotateGesture` | iOS 17 |
| `coordinateSpace(name:)` | `coordinateSpace(.named(…))` | iOS 17 |
| `ObservableObject` + `@Published` | `@Observable` | iOS 17 |
| `tabItem(_:)` | `Tab(_:systemImage:value:)` | iOS 18 |
| `PreviewProvider` | `#Preview` macro | back-deploys (iOS 13+, Xcode 15+; layout traits iOS 17+, `@Previewable` iOS 18+) |
| manual `animatableData` that only forwards stored properties | `@Animatable` macro (keep a hand-written `animatableData` that clamps or normalises) | Xcode 26 SDK; the macro back-deploys to iOS 13 |
| `toolbarBackground(_:for:)` given a `Visibility` | `toolbarBackgroundVisibility(_:for:)` (the `ShapeStyle` overload is not deprecated) | iOS 18 |
| `Task.sleep(nanoseconds:)` | `Task.sleep(for:)` | iOS 16 |
| `String(format: "%.2f", x)` | `Text(x, format: .number.precision(.fractionLength(2)))` | any |
| `UIScreen.main.bounds` for available space | `containerRelativeFrame()`, `visualEffect`, or `GeometryReader` | any |

`GeometryReader` is not deprecated. Reach for `containerRelativeFrame(_:)`,
`visualEffect { }`, `onGeometryChange(for:of:action:)`, or the `Layout` protocol first;
`GeometryReader` is still correct when layout itself depends on measured geometry.

## iOS 26 additions worth knowing

Each is gated on `#available(iOS 26.0, *)` unless noted. Liquid Glass API is intentionally
excluded here; the material has its own reference.

- `scrollEdgeEffectStyle(_:for:)` — cases are `.automatic`, `.hard`, `.soft`. `.sharp` and
  `.subtle` do not exist. `[verified]`
- `backgroundExtensionEffect()` — mirrors and blurs a background beyond the safe area so
  artwork stays visible under a sidebar or inspector. Apply it to exactly one background
  view; it clips itself to stop mirrored copies overlapping. Also available on visionOS 26.
- `tabBarMinimizeBehavior(_:)` — tab bar minimisation on scroll. Distinct from the toolbar
  API below; do not confuse the two names.
- `tabViewBottomAccessory { }` plus the `tabViewBottomAccessoryPlacement` environment value.
- `Tab(role: .search)` — a search tab that separates and morphs into a search field. The
  API is iOS 18; only the separated, morphing look is new in 26, so do not gate it on 26.
- `ToolbarSpacer(.fixed)` / `(.flexible)` for grouping toolbar items.
- `sharedBackgroundVisibility(_:)` — scoped to `ToolbarContent`, not a `View` modifier.
- `searchToolbarBehavior(.minimize)` — the case is `.minimize`, not `.minimized`.
- `@Animatable` / `@AnimatableIgnored` macros on `Shape` and other animatable types — they
  need the 26 SDK but back-deploy to iOS 13, so no `#available` gate.
- `ControlSize.extraLarge` is iOS 17 / macOS 14, not 26. Concentric corners come through
  `ConcentricRectangle()` or `.rect(corners: .concentric)` — `RoundedCornerStyle` has no
  `.concentric` case.
- `Slider` tick marks (`ticks:` builder with `SliderTick`) and a `neutralValue:` parameter
  on the `Slider` initialisers (there is no `sliderNeutralValue(_:)` modifier).
- `TextEditor` bound to an `AttributedString` for rich text.
- `WebView` / `WebPage` (`import WebKit`) replaces hand-wrapped `WKWebView` in
  `UIViewRepresentable` for almost all uses.
- `DragConfiguration` (26) for multi-item drag; `dragContainer(for:…)` and
  `onDragSessionUpdated(_:)` are **iOS 27 / macOS 26**, so gate them separately per platform.
- `Font` scaling: `.font(.body.scaled(by:))` complements `@ScaledMetric`.
- `matchedTransitionSource(id:in:)` now also applies to `ToolbarContent` (iOS 26), so a
  sheet whose content uses `.navigationTransition(.zoom(sourceID:in:))` morphs out of the
  toolbar button that presented it.
- SwiftData model class inheritance (see the SwiftData reference for the `@available`
  requirement, which applies even when the deployment target is already 26).

Availability floors that are **older than commonly assumed** — gating these needlessly
disables working code: `appearsActive` is iOS 18 / macOS 10.15; `matchedTransitionSource`
and `navigationTransition(.zoom)` are iOS 18; `ForEach` as `ToolbarContent` back-deploys to
iOS 16. `[verified]`

## iOS 27 additions and breakages

iOS 27 is the current SDK and the default deployment target for new apps. A project that
deploys below 27 gates everything here and keeps an older path, except where an item says
it back-deploys.

- `@State` became a **macro**. Views that compiled before can now fail with "variable used
  before being initialized", "invalid redeclaration of synthesized property", or "extraneous
  argument label". Reordering assignments in `init` is *not* the fix and produces wrong
  runtime behaviour — follow the migration diagnostics instead. `[official]`
- `@ViewBuilder` is unified under `@ContentBuilder`; `TupleContent` replaces `TupleView`.
  Consequence: `.overlay(Color.blue.opacity(0.7))` stops compiling with "ambiguous use of
  'opacity'". Use the trailing-closure form `.overlay { Color.blue.opacity(0.7) }`. `[official]`
- `toolbarMinimizeBehavior` was renamed to `toolbarMinimizationBehavior(_:for:)`. Most
  published write-ups still show the old spelling. `[verified]`
- `visibilityPriority(_:)` on toolbar content is **iOS 27 but macOS 26.1**. A combined
  `#available(iOS 27, macOS 27, *)` wrongly suppresses it on macOS 26.1 and 26.2. `[verified]`
- `ToolbarOverflowMenu` / `.toolbarOverflowMenu` are iOS 27 and visionOS 27 only — no macOS.
- `.reorderable()` on `ForEach` plus `.reorderContainer(for:)` gives drag-to-reorder in any
  container. iOS/macOS/watchOS/visionOS 27; unavailable on tvOS.
- `swipeActionsContainer()` extends swipe actions to any scrollable container, not just
  `List`. iOS/macOS/watchOS/visionOS 27; unavailable on tvOS.
- `.sidebarAdaptable` morphs between tab bar and sidebar only on iPadOS; on iPhone it
  resolves statically to a tab bar, and size classes cannot change that. From iOS 27,
  `.defaultTabBarPlacement(.sidebar)` picks the sidebar where the style cannot morph
  (iPhone, including iPhone Duo's inner display; macOS, tvOS, visionOS) and is a no-op on
  iPadOS, where `defaultAdaptableTabBarPlacement(_:)` (iOS 18) applies instead. Inside tab
  content, `@Environment(\.isTabViewSidebarAvailable)` (27) says whether a sidebar can
  show; keep nested-tab content reachable when it cannot. Gate with
  `#available(iOS 27, *)` and leave the tab bar as the older path. `[verified]`
- `confirmationDialog` and `alert` gained `item: Binding<T?>` overloads matching the
  `sheet(item:)` shape. They need the 27 SDK to compile but back-deploy to iOS 15 /
  macOS 12 / tvOS 15 / watchOS 8 / visionOS 1, so no `#available` gate. Prefer them over an
  `isPresented:` Boolean paired with `presenting:`. `[verified]`
- `AsyncImage(request:)` takes a `URLRequest` for a per-request cache policy;
  `asyncImageURLSession(_:)` supplies a custom session.
- `ReadableDocument` / `WritableDocument` replace `FileDocument` /
  `ReferenceFileDocument` for new document apps targeting 27+.
- SwiftData: sectioned `@Query(sectionBy:)`, `ResultsObserver` for live results outside a
  view, and `@Attribute(.codable)` for types you do not own (`references/swiftdata.md`).
  Swift 6.4: `withTaskCancellationShield` for cleanup that must finish after cancellation
  (`references/swift-concurrency.md`). `[official]`
- Inside sheets and popovers, `controlSize`, `buttonSizing`, `buttonRepeatBehavior`,
  `menuIndicatorVisibility`, and `ButtonBorderShape` reset to defaults when built against
  the 27 SDK. Buttons in sheets can silently change size after an SDK bump. `[verified]`

Sourcing rule: Xcode's bundled model-context documentation is **not** authoritative. It has
shipped at least one fully fabricated API (`scrollExtensionMode(.underSidebar)`) with a
plausible code sample. Verify against developer.apple.com or the SDK interface. `[verified]`

## Old patterns

<details>
<summary>Patterns that were correct on earlier SDKs and should not be reintroduced</summary>

- Wrapping a `Shape` fill and stroke in an `overlay` to get both. Since iOS 17 you can chain
  `.fill()` and `.stroke()` directly.
- `Array(items.enumerated())` before `ForEach` — **on an iOS 26+ target**. `enumerated()`
  gained its `RandomAccessCollection` conformance in the Swift 6.2 standard library, which
  ships with the iOS 26 / macOS 26 runtime, so `ForEach(items.enumerated(), id: \.element.id)`
  works without the eager copy only there. Below iOS 26 the `Array(...)` wrapper is still
  required; it is not a finding.
- `import Combine` being implied by `import SwiftUI`. It no longer is; a file that still
  uses `ObservableObject` or a publisher needs the explicit import.
- `showsIndicators: false` in a `ScrollView` initialiser. Use `.scrollIndicators(.hidden)`.
- `Text("a") + Text("b")` concatenation. Build the parts as `Text` values and interpolate:
  `Text("\(red)\(blue)")`.
- `UIGraphicsImageRenderer` to rasterise a SwiftUI view. Use `ImageRenderer`.
- `presentationBackground(_:)` used to force a sheet material. iOS 26 sheets carry the
  system material by default; setting a background defeats it.

</details>

<!-- sources: avdlee-swiftui, avdlee-update-apis, twostraws-swiftui, apple-xcode27, yordi-liquid-glass, apple-docs -->
