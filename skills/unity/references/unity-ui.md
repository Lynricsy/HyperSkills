# Unity UI: choosing and implementing uGUI, UI Toolkit and IMGUI

Verified against: Unity 6.3 LTS (6000.3), with the 6.6 and 6.7 LTS UI comparison tables
checked for version differences.

## Contents

- [Unity's own recommendation](#unitys-own-recommendation)
- [Feature gaps that decide the choice](#feature-gaps-that-decide-the-choice)
- [uGUI: what costs frame time](#ugui-what-costs-frame-time)
- [UI Toolkit: the runtime shape](#ui-toolkit-the-runtime-shape)
- [Custom elements and UXML registration](#custom-elements-and-uxml-registration)
- [USS versus CSS](#uss-versus-css)
- [Data binding](#data-binding)
- [Text](#text)
- [Input and event routing](#input-and-event-routing)
- [IMGUI](#imgui)
- [Testing UI](#testing-ui)

## Unity's own recommendation

Unity 6.3 LTS through 6.6 list these recommendations `[official]`.

| Context | Recommended | Alternative |
|---|---|---|
| Runtime (game UI) | **uGUI (Unity UI)** | UI Toolkit |
| Editor | **UI Toolkit** | IMGUI |

Unity 6.7 LTS compares runtime features without naming a universal default. IMGUI
remains discouraged for runtime UI and for new Editor projects.

Choose UI Toolkit for flexible layouts, shared styles or textureless rendering. Both
systems can display world-space panels. In 6.7, choose uGUI when scene lights need to
illuminate those panels or designers need to wire callbacks in the Inspector.

## Feature gaps that decide the choice

Selected differences from Unity's comparison tables `[official]`.

| Feature | UI Toolkit | uGUI |
|---|---|---|
| In-scene authoring | no in 6.3–6.6, yes in 6.7 | yes |
| Serialized events (wire a callback in the Inspector) | no | yes |
| Animation Clips and Timeline | 6.3–6.6 recommend uGUI for keyframes, 6.7 lists support | yes |
| Lit world-space UI (6.7) | no | yes |
| Easy referencing from MonoBehaviours | indirect (query by name/class) | direct |

"No serialized events" is the one that bites mid-project: a team that wired 200 buttons to
`UnityEvent`s in the Inspector cannot port them to UI Toolkit without rewriting the wiring
in C#.

## uGUI: what costs frame time

uGUI's cost is concentrated in **canvas rebuilds**. A canvas batches its children into
meshes; changing anything that affects geometry marks the canvas dirty and rebuilds the
whole thing.

- Split canvases by update frequency. One canvas for the static frame, one for the
  per-frame HUD numbers. A single canvas containing both rebuilds everything whenever a
  number changes.
- Setting `Text.text` to the *same* string still dirties the element in older uGUI
  versions; compare before assigning regardless, because it also avoids the string
  allocation.
- Disable `Raycast Target` on everything that is not interactive. Every raycast target is
  tested on every pointer event, and a full-screen decorative image is the usual culprit
  behind "my button stopped working".
- Prefer disabling a `CanvasGroup`'s `alpha`/`interactable` or the `Canvas` component over
  `SetActive(false)` on a large subtree: deactivation destroys the batch and the next
  activation rebuilds it.
- Layout groups (`VerticalLayoutGroup`, `ContentSizeFitter`) are recomputed on rebuild and
  nest expensively. For long lists use a pooled scroll view, not a layout group with 500
  children.
- `Screen Space - Overlay` canvases do not render through the camera and ignore
  post-processing; `Screen Space - Camera` and `World Space` do. Choosing the wrong one is
  why "my UI is not affected by the bloom".

## UI Toolkit: the runtime shape

Runtime UI Toolkit needs a `UIDocument` component referencing a `PanelSettings` asset and a
`VisualTreeAsset` (UXML). The tree is not GameObjects; before 6.7 nothing about it appears
in the scene hierarchy. From **Unity 6.5** the `Panel Renderer` component is the
replacement and `UIDocument` sits under the *Legacy* menu. `Panel Renderer` does not expose
its root element: register its UI reload callback and query there. `[official]`

```csharp
public class HudController : MonoBehaviour
{
    [SerializeField] private UIDocument _document;
    private Label _score;
    private Button _pause;

    private void OnEnable()
    {
        var root = _document.rootVisualElement;
        _score = root.Q<Label>("score");          // by name, from the UXML
        _pause = root.Q<Button>("pause");
        _pause.clicked += Pause;
    }

    // Use the cached element: UIDocument.OnDisable sets rootVisualElement to null, and on a
    // GameObject being deactivated it may already have run.
    private void OnDisable() => _pause.clicked -= Pause;
}
```

Points that cause real bugs:

- `rootVisualElement` is only valid while the `UIDocument` is enabled. Querying it in
  `Awake` returns null, and disabling then re-enabling the document builds a **new** tree,
  so elements cached before that point to a detached one. Re-query in `OnEnable`.
  `[verified]`
- `Q<T>(name)` is a tree search. Cache the elements in `OnEnable`; do not query per frame.
- Elements are pure C# objects; `Destroy` does not apply and neither does the GameObject
  lifecycle. Removal is `parent.Remove(element)`.
- Panel sort order across several `UIDocument`s comes from `PanelSettings` /
  `UIDocument.sortingOrder`, not from hierarchy order.

## Custom elements and UXML registration

Custom `VisualElement` types are registered with attributes, and the old pattern is
deprecated `[verified]`:

```csharp
[UxmlElement]                                  // replaces the UxmlFactory nested class
public partial class HealthBar : VisualElement
{
    [UxmlAttribute] public float value { get; set; }   // replaces UxmlTraits
}
```

`UxmlFactory` and `UxmlTraits` carry `[Obsolete("... will be removed. Use
UxmlElementAttribute instead.")]` in Unity 6.3 and are **gone in 6.6**. The class must be
`partial` — the attribute generates the registration code. Code written against tutorials
older than Unity 2023.2 compiles with warnings up to 6.5 and not at all from 6.6.

## USS versus CSS

USS is CSS-*like*, not CSS. The differences that waste the most time:

- lengths are `px` and `%` only — no `em`, `rem`, `vh`, `vw`;
- the layout engine is Flexbox, and `display: flex` is the **default**; there is no CSS
  Grid, no `float`, no `position: fixed`/`sticky` (only `relative` and `absolute`);
- selectors support type, class (`.name`), name (`#name`), descendant and a limited
  pseudo-state set (`:hover`, `:active`, `:focus`, `:checked`, `:disabled`); no
  `:nth-child`, no attribute selectors, no media queries;
- custom properties exist (`--my-color`), and there is no `@keyframes`; transitions animate
  a documented subset of properties;
- `gap`, `z-index`, `box-shadow`, gradients and `animation-name` (a UI Animation Clip) exist
  only from **Unity 6.7**. On 6.3 use margins and hierarchy order. `[official]`

Reaching for a CSS idiom and finding it silently ignored — USS drops unknown properties
with a console warning at import, which is easy to miss — is the standard first day.

## Data binding

Runtime binding (Unity 6+) connects a `VisualElement` property to a data source without
per-frame polling:

- set `dataSource` on an element (or in UXML) and declare bindings with
  `SetBinding` / the UXML binding syntax;
- the source should implement `INotifyBindingPropertyChanged` (or be a
  `ScriptableObject`/`MonoBehaviour` whose changes you publish) so updates propagate;
- without change notification, bindings update on the binding system's own cadence, which
  looks like "my label lags one frame" rather than an error.

If the project predates this, the older pattern is an explicit `schedule.Execute(...)`
refresh or a C# event raising a setter. Do not poll in `Update`.

## Text

- **TextMeshPro** is the text renderer for uGUI (`TextMeshProUGUI`) and for world-space
  text (`TextMeshPro`). It is SDF-based, so it stays crisp at any scale, unlike the legacy
  `Text` component.
- A TMP font asset has a fixed atlas. A glyph outside it either falls back (if a fallback
  list is configured) or renders as a box. CJK and user-generated text need dynamic
  atlases or a fallback chain — this is the "Chinese text shows squares in the build" bug.
- UI Toolkit has its own text backend (TextCore) with its own Font Asset type, assigned with
  `-unity-font-definition` in USS; the uGUI TMP components do not apply there. "Always use
  TextMeshPro" is uGUI advice, not a universal rule. `[official]`
- Rich text tags work in both systems but the supported tag sets differ.

## Input and event routing

- uGUI needs an `EventSystem` in the scene plus an input module. With the Input System
  package that is `InputSystemUIInputModule`; leaving the legacy `StandaloneInputModule`
  in place while the project uses the new Input System is why "nothing is clickable".
- UI Toolkit runtime panels also route through the `EventSystem` and the same input module.
- A UI element consuming a click does not automatically stop gameplay input. Gate gameplay
  input explicitly on UI state; relying on event bubbling to do it produces
  shoot-through-the-menu bugs.

## IMGUI

`OnGUI` is immediate-mode: it runs several times per frame (layout and repaint events), so
every allocation and every `Find` in it is multiplied. Use it for Editor tooling and
in-development debug overlays only — Unity explicitly does not recommend it for runtime UI.
For Editor UI, prefer UI Toolkit; IMGUI remains the fallback where UI Toolkit lacks a
control.

## Testing UI

Drive the UI through the same public methods the buttons call, and assert on state rather
than on pixels. For uGUI, `EventSystem`-level simulation in a Play-mode test is workable;
for UI Toolkit, query the element and invoke its event
(`element.SendEvent(ClickEvent.GetPooled())`). Screenshot comparison is brittle across
resolutions and should be reserved for a deliberate visual-regression suite.

<!-- sources: nicewolf-unity, unity-official-skills, unity-docs, unity-cs-reference -->
