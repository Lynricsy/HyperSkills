# Generated-look calibration

The traits below are what current models reach for when they try to "look designed". Each one is
legitimate for some brief. The problem is that they arrive as defaults rather than choices, and they
arrive whatever the subject is. Where the brief pins an axis down, follow the brief exactly, including
when it asks for one of these looks. Where the brief leaves an axis free, do not spend that freedom
on a default.

## Contents

- [The five clusters](#the-five-clusters)
- [Palette, radius and elevation tells](#palette-radius-and-elevation-tells)
- [Composition tells](#composition-tells)
- [Text and data tells](#text-and-data-tells)
- [Decoration tells](#decoration-tells)
- [Icons](#icons)
- [Motion tells](#motion-tells)
- [The cliché gate](#the-cliché-gate)
- [Translating quality words](#translating-quality-words)
- [Design read and dials](#design-read-and-dials)

## The five clusters

Whole looks, not single properties. If a plan matches a cluster on two or more axes, treat it as a
default until the brief justifies it.

1. **Warm cream editorial.** Background near `#F4F1EA`, high-contrast serif display face, terracotta
   or warm-clay accent near `#D97757`. That accent is a well-known assistant-interaction color, so on
   someone else's brief it reads as a fingerprint rather than a choice.
2. **Near-black with one acid accent.** Tinted near-black surface (`#0B0B0B`, `#111`) plus a single
   bright acid-green or vermilion highlight, applied to every interactive thing on the page.
3. **Broadsheet.** Hairline rules everywhere, zero border-radius, dense newspaper columns, all-caps
   section rules. Correct for a publication, arbitrary for a product.
4. **The card kit.** Content chopped into identically sized rounded cards, one radius on everything
   regardless of hierarchy, the same soft grey shadow under each, gradient washes
   as decoration.
5. **Template chrome.** The set that appears whatever the subject: a tracked-out ALL-CAPS eyebrow
   above every heading, meta strings joined with middle dots (`A · B · C`), labels built as
   `WORD — fragment` with a spaced dash, tinted near-black standing in for black, a monospace face
   for small data labels, and `→` appended to link and button text.

## Palette, radius and elevation tells

| Trait | Why it is a tell | Instead |
|---|---|---|
| Purple, indigo or violet as the reflex accent | The "visually safe" default; every generated app lands here | One accent from the brand or the product's own content, never from a metaphor's material (`color-and-tokens.md`) |
| Gradient as decoration (mesh, wash, gradient text on large headings) | Noise that carries no information and clashes with most systems | Flat surfaces; gradient only where it encodes something |
| Neon or outer glow | Reads as a demo, not a product | Inner border, or a shadow tinted toward the background hue |
| Pure `#000` or `#fff` | No real surface is either | Off-black and off-white |
| Two or more accents | Signals that nobody decided | One accent, saturation under roughly 80% unless the brand is loud |
| Warm and cool greys mixed | The page looks slightly dirty and nobody can say why | One neutral temperature |
| A single radius on everything (`rounded-2xl` everywhere) | Maximum rounding signals "friendly" and destroys the radius hierarchy real designs use | One radius scale; nested radii concentric (outer = inner + padding) |
| The same layered shadow under every card | Depth that competes with content and costs paint time on weak devices | Hairline borders on dense or structural surfaces, layered background-tinted shadows on genuinely floating ones |
| Pure-black drop shadows on light surfaces | Reads as grime rather than elevation | Tint the shadow toward the background hue |

## Composition tells

- **Centered hero over a dark gradient.** The single most common generated layout. Once variance is
  above about 4, reach for a split, a left-aligned block with an asset, or asymmetric whitespace.
  Centering is right for editorial or manifesto pages where the words are the design.
- **Three equal feature cards**, then the same left-image / right-text block repeated down the page.
  Vary the layout family per section instead.
- **Uniform card grids** as the default container. Grids ignore information priority. Group with a
  `border-t`, a divider, or whitespace when there is no real elevation to express. At high density,
  drop card containers entirely and separate rows with hairlines.
- **Oversized padding everywhere.** Equal generous padding removes hierarchy and wastes the viewport.
  Use one spacing scale and vary within it.
- **Numbered markers** (`01 / 02 / 03`) on content that is not a sequence. Check the content really
  is stepped or chronological before numbering it.
- **Structure as decoration.** Outlines, borders, eyebrows, dividers and labels should each encode
  something about the content. If removing one loses no information, remove it.
- **Oversized H1 as the only hierarchy device.** Control hierarchy with weight and color first; scale
  is the blunt instrument.
- **Fake product UI built from `<div>` rectangles** (mock terminals, mock dashboards, mock task
  lists). Use a real screenshot, a real component preview, or nothing.
- **Every image slot filled with the same grey or gradient rectangle.** Identical aspect ratios and
  identical fills across a page are a placement diagram, not a design. Vary the ratios the way a
  photographer would, and if real assets are unavailable, leave labelled placeholder slots and say
  which placements need art rather than filling them with CSS.
- **A text-only page presented as minimalism.** Restraint is a small number of deliberate elements,
  not the absence of imagery. A restrained brief still needs its hero visual and a couple of
  supporting images.

## Text and data tells

- **Em dash (U+2014) and en dash (U+2013) in visible copy.** The most reliable single-character tell,
  and trivially checkable. Restructure instead: period, comma, parentheses, colon, line break, or a
  separate column. Ranges use a hyphen (`2018-2026`, `40-80k`). This is about Latin-script copy: in
  Chinese the two-em dash (`——`) is standard punctuation `[official]` (W3C CLREQ), so leave it. A lone
  dash marking "no data" in a table cell is data, not copy.
- **Generic names.** `John Smith`, `Jane Smith`. Use plausible, locale-appropriate names.
- **Fake-perfect numbers.** `100%`, exactly `10x`, `1,000,000+`. Use organic values, format them for
  the locale, or label the data as sample data. Do not claim engineering precision the product does
  not claim.
- **Startup-slop brand names.** `Nexus`, `SmartFlow`, `Zenith`. Invent something contextual.
- **Filler verbs.** `Unleash`, `Supercharge`, `Empower`, `Next-Gen`, `Revolutionize`. Use concrete verbs
  that name the action.
- **Placeholder body copy.** Lorem-style text hides the wrapping, truncation and overflow problems
  real content exposes. Write realistic content at realistic lengths, including one very long case.
- **Straight quotes** where the copy is prose, and `...` where `…` belongs.
- **Accenting one word in a headline** with a new color, a gradient, a second typeface or an italic
  that carries no stress. Where the sentence really stresses a word, use weight or italic of the same
  family; never splice a serif word into a sans headline.
- **All-caps labels** as the standard label treatment, and typographic labels stacked above content
  that already says what it is.
- **Uppercase, tracked Latin labels on a CJK page** (`SOLUTIONS`, `CONTACT` above Chinese headings).
  The audience reads Chinese; the English exists only to look designed. Use a label in the page's
  language, or none. Product names and genuine English terms are not this tell.
- **Category labels printed under a logo wall.** A logo wall is logos. `Stripe` with `payments`
  underneath adds nothing the reader does not already know. Brand name as `alt` text, optionally a
  link, nothing else. Real marks come from a single-color icon CDN or the brand's own asset page; for
  an invented brand, draw a simple monogram rather than setting the name as text. Either way the mark
  has to read in both themes.
- **Generic step labels.** `Step 1 / 2 / 3`, `Phase 01 / 02 / 03`. The
  step content is the label: `Install`, `Configure`, `Ship`.
- **A micro-meta sentence under a section heading**, talking about the section instead of its subject
  ("Three features, because three is all anyone remembers"). Heading plus body is enough.
- **Performative-craftsman section labels.** `Currently on the bench`, `On our desks`, `Overheard in
  the studio`. Use the functional label (`Testimonials`, `Latest writing`) or none.
- **Coy social-proof headings.** `In good company`, `Spotted in the wild`. Say `Trusted by`, `Used
  at`, or let the logos speak with no heading.
- **Status or stage labels in the hero** (`BETA`, `EARLY ACCESS`, `NOW IN ALPHA`) and edition-style
  sub-eyebrows (`Volume Three`), on briefs that are not about a launch or a numbered edition.
- **Live-scarcity counters as decoration** (`Only 37 seats left`). Only with real data behind
  them, on a brief that really is a limited run.
- **Headlines hard-broken with `<br>` and part-italicised** as a design move. A headline reads
  naturally first; the break belongs to the measure, not to the markup.

## Decoration tells

- Decorative status dots before every nav item, list row or badge. A colored dot is for real
  semantic state, used sparingly.
- Scroll cues (`More below`, a bouncing chevron, animated wheels). People know how to scroll.
- Section-number eyebrows (`00 / INDEX`, `[03] Services`).
- Version stamps on a marketing page (`rev. 7`, `deployed 2h ago`). Those are devtools fixtures.
- Locale, time or weather strips (`Oslo 09:05, light rain`) on pages that are not about place or time.
- The middle dot as the universal separator. At most one per metadata line.
- Custom mouse cursors.
- Generic avatar glyphs (the default user silhouette, the SVG "egg").
- Pills, tags or labels overlaid on a photograph. Let the image carry itself, or caption it below.
- Decorative photo credits (`Field study no. 12 · Ines Caetano`, `Frame XII · 35mm`) under stock or
  placeholder imagery. Credit a real photographer for a real photo, otherwise caption functionally or
  not at all.
- Comparison bars with a filled background track. A number, or a bar with no track, carries the same
  information without importing dashboard furniture.
- Text rotated 90 degrees as an agency-portfolio flourish.
- Crosshairs and hairline grid lines drawn to make a page "feel designed". Rules organize content or
  they come out.
- A colored stripe down one side of a card or callout. A side rule belongs to a blockquote or the
  current navigation item; on a rounded card it is decoration.

## Icons

Icons converge the same way type does. The reflex is Lucide or Heroicons: 24px, 2px stroke, round
caps, on every direction. The library is fine; the problem is that it is never chosen.

- **Name the set and its weight in the plan**, or decide on no icons. Editorial directions often do
  better with characters and numbering (`→`, `↗`, `§`, `01`) than with pictograms.
- **Stroke follows the text.** Icon stroke should sit near the stem weight of the text beside it:
  1-1.5px next to light or regular text, 2px or filled next to bold. Size the icon at about 1-1.25x the
  font size and align it to the text's optical center, not its box.
- **Pick by direction.** Fine and editorial: Phosphor Thin or Light, Iconoir. Industrial and
  enterprise: Carbon, Material Symbols Sharp, Radix Icons (drawn on a 15x15 grid for compact UI).
  Friendly and consumer: Phosphor Fill or Duotone. Continuous control of fill, weight and optical
  size: Material Symbols, a variable font with those axes `[official]`.
- **One set per product.** Gap-fill only from a set with the same stroke, caps and corner radius, at
  the same canvas size. Emoji standing in for icons, or two icon styles on one screen, read as
  assembled rather than designed.
- **Check the license.** Most sets are MIT or Apache-2.0, but Remix Icon ships its own license, and SF
  Symbols are licensed only for apps on Apple platforms `[official]` (Apple SDK agreement,
  System-Provided Images), so they never belong on a website.

## Motion tells

- Fade-and-slide-up entrance on every section, and a hover transition on every card. Scattered
  effects read as generated; one orchestrated moment lands.
- Infinite decorative loops with no purpose.
- Motion that is not a response to an action. Motion answering a person's action (opening, expanding,
  confirming) is welcome because it shows what changed. Non-triggered motion needs a reason.

## The cliché gate

Run this before writing any component code, and again during self-critique.

1. Read the design plan back as if it were someone else's.
2. For every axis (palette, type, layout family, radius, elevation, motion, copy voice), ask: did the
   brief decide this, or did the default decide it?
3. For each axis the default decided, either revise it or write one sentence justifying it from the
   brief.
4. Ask whether a similar prompt with a different subject would have produced the same plan. If yes,
   the plan is a template.
5. Run the name swap: put an unrelated product's name on the first viewport. If it still works
   unchanged, nothing on it was designed for this product. Proven category baselines in tooling (a
   sidebar, a table, a toolbar) are exempt; marketing heroes are not.
6. Say what changed and why. The revision note is part of the deliverable, not internal monologue.
7. Then remove one accessory. There is almost always one element carrying no load.

## Translating quality words

"Premium", "refined", "restrained", "clean" (大气, 精致, 简洁) decide nothing on their own. Translate
each into decisions someone could check on the screen, and drop any word that will not translate.

| Word | Observable decisions |
|---|---|
| Premium | Which kind: the type contrast, how sections are divided, the spacing scale, the number of hues |
| Refined | Tolerances: tracking values, the grid unit everything snaps to, shadow levels allowed, hue count |
| Restrained | Budgets: accent at most about 10% of the viewport, a hue cap, a motion amplitude cap |
| Epic | Scale: display size, share of the viewport given to the hero image, light-dark contrast |
| Literary | Family character, measure, leading and palette, each with a value |
| Raw | Which marks and how far: misregistration in px, rotation in degrees, texture opacity |
| Clean, simple | The density dial, and the list of what was removed and why |

Motion words need the same treatment: "smooth page changes" becomes a named transition pattern with
a duration; "make the background feel deep" becomes which layers move at which speed and which do not.

## Design read and dials

The plan starts with one line:

```text
Reading this as: <kind> for <audience>, with a <vibe> language, leaning toward <aesthetic family>.
```

`kind` is one of: devtools panel, dashboard, app shell, landing page, portfolio, docs, editorial,
marketing section. `audience` decides the aesthetic, not personal taste: maintainers and power users
want dense and keyboard-first, first-time visitors want guided and spacious. Hard constraints
(accessibility-first audiences, public sector, regulated industries, trust-first commerce, products
for children) override aesthetic preference.

Then set three dials, 1 to 10:

| Dial | 1 | 10 |
|---|---|---|
| VARIANCE | perfectly symmetric | asymmetric and artsy |
| MOTION | static | cinematic, physics-driven |
| DENSITY | airy gallery | packed cockpit |

| Baseline | VARIANCE | MOTION | DENSITY |
|---|---|---|---|
| Tooling: devtools, dashboards, app shells | 2-3 | 2-3 | 7-9 |
| Marketing: landing, portfolio, product pages | 7-8 | 5-7 | 3-4 |

What the dials drive:

- VARIANCE 1-3 symmetric grids and equal padding; 4-7 offset headers and varied aspect ratios; 8-10
  asymmetric grids and large empty zones. High-variance layouts still collapse to one column on small
  screens.
- MOTION 1-3 hover and active states only; 4-7 CSS transitions on transform and opacity; 8-10
  scroll-driven choreography. Anything above 3 needs a `prefers-reduced-motion` variant.
- DENSITY 1-3 large section gaps; 4-7 standard app spacing; 8-10 tight padding, hairline separators,
  monospace with tabular figures for all numbers.

If the brief is genuinely ambiguous, ask exactly one question. If it can be inferred, state the read
and proceed.

<!-- sources: anthropic-frontend-design, addy-frontend-ui, antfu-design, leonx-taste, emil-animations, oil-ui -->
