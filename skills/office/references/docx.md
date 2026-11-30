# Creating Word documents with docx-js

Verified against: docx 9.16.2, python-docx 1.2, LibreOffice 26.8, pandoc 3.14

## Contents

- [Why docx-js for new documents](#why-docx-js-for-new-documents)
- [Failure modes that produce a file nobody notices is broken](#failure-modes-that-produce-a-file-nobody-notices-is-broken)
- [Document skeleton](#document-skeleton)
- [Headings and styles](#headings-and-styles)
- [Tables](#tables)
- [Images](#images)
- [Page breaks, sections, headers and footers](#page-breaks-sections-headers-and-footers)
- [Table of contents](#table-of-contents)
- [Reading a document](#reading-a-document)
- [Delivery gate](#delivery-gate)

## Why docx-js for new documents

For a document created from scratch, build the object tree with the `docx` npm
package and write it once. python-docx is the wrong tool here: it works by
mutating a template package, so anything the default template lacks (a heading
style, a numbering definition, a section with different margins) has to be
grafted in as raw XML anyway.

Use python-docx for the opposite job: opening a document somebody else made and
reading or lightly adjusting it. Editing structure in an existing document goes
through the OOXML path instead.

## Failure modes that produce a file nobody notices is broken

Every item below packs without an exception and opens without a warning. That is
what makes them expensive.

- **A run outside a paragraph is discarded.** `docx` will happily accept a
  `TextRun` or `PageBreak` as a direct child of `sections[].children`, emit it
  as a bare `<w:r>` under `<w:body>`, and every renderer then drops it.
  A `TextRun("bare run")` placed directly in a section renders as nothing at
  all; a `PageBreak` placed directly in a section produces a one-page document
  where you expected two. Wrap both in a `Paragraph`. `[verified]`
- **Before docx 9.13, `ImageRun` without `type` writes an unreadable package.**
  Omitting `type` writes the media part as `word/media/<hash>.undefined` with no
  matching content-type entry. LibreOffice still converts the file, so a
  render-only check passes, while python-docx fails with
  `no content type for partname '/word/media/<hash>.undefined'`. From 9.13 the
  format is read from the first bytes of `data` when `type` is left out, and
  data that is not PNG, JPEG, GIF or BMP throws instead. The bundled
  `scripts/md_to_docx.mjs` is locked to an older docx, and an installed copy
  may be too, so still pass `type: "png" | "jpg" | "gif" | "bmp" | "svg"` and
  make it match the bytes; an `svg` also takes a raster `fallback` for apps
  that cannot draw SVG. `[verified: docx 9.11.0, 9.15.1]`
- **A style name that does not exist is silently ignored.** Referring to
  `style: "Quote"` when no such style is defined leaves the paragraph with
  default formatting and no error. Define custom styles in the `Document`
  constructor, or use the built-in `heading:` property.
- **Landscape swaps `width` and `height` internally.** To build a US Letter
  landscape section, pass portrait dimensions (`width: 12240, height: 15840`)
  together with `orientation: PageOrientation.LANDSCAPE`; docx-js swaps them
  into `<w:pgSz w:w="15840" w:h="12240" w:orient="landscape"/>`. Passing
  `15840 × 12240` with `LANDSCAPE` swaps them back into a portrait frame.
  `[verified: docx 9.16.2]`
- **Percentage table widths break in Google Docs.** A `Table` without explicit
  DXA sizing collapses in Word or loses proportions in Google Docs. Set dual
  DXA widths — `columnWidths` on the `Table` (populating `<w:tblGrid>`) **and**
  `width: { size, type: WidthType.DXA }` on every `TableCell` — summing to the
  page's text width (for example, `12960` DXA on US Letter landscape with 1-in
  margins, or `9360` DXA on Letter portrait).
- **`ShadingType.SOLID` renders solid black.** In OOXML shading, `val="solid"`
  paints 100% of the foreground pattern colour (`auto` = black) over the fill.
  Always use `ShadingType.CLEAR` with `fill: "DEE6F1"`. `[verified: docx 9.16.2]`
- **Literal `\n` and literal `•` break document structure.** Never embed `\n`
  inside a `TextRun` (use separate `Paragraph` elements, or `break: 1`), and
  never simulate bullets with literal `•` characters (define a `numbering`
  config with `LevelFormat.BULLET` so Word and Google Docs treat items as real
  lists).
- **Built-in heading styles omit `keepNext` and ignore document fonts.** Style
  every heading level you use (`heading1`, `heading2`, …) in `styles.default`
  with its own `font`, explicit `before`/`after` spacing and `keepNext: true`
  so headings stay attached to their following paragraph.

## Document skeleton

```js
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import fs from "node:fs";

const doc = new Document({
  creator: "Reporting",
  title: "Q3 Vendor Report",
  // Arial, Times New Roman and Courier New have metric-compatible substitutes
  // on Linux, so a LibreOffice render matches Word's line breaks.
  styles: { default: { document: { run: { font: "Arial", size: 22 } } } },
  sections: [
    {
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      children: [
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [new TextRun({ text: "Q3 Vendor Report", color: "1F3864" })],
        }),
        new Paragraph({ children: [new TextRun("Revenue grew 12% quarter over quarter.")] }),
      ],
    },
  ],
});

fs.writeFileSync("report.docx", await Packer.toBuffer(doc));
```

Units are the ones Word uses, and they differ per property: `size` is
half-points (22 = 11 pt), margins and indents are twentieths of a point
(1440 = 1 inch), and image transformations are pixels at 96 per inch
(624 = 6.5 inches) — not points. `[verified: docx 9.15.1]`

## Headings and styles

Prefer `heading: HeadingLevel.HEADING_n` over hand-rolled bold-and-bigger runs:
it populates the outline that a table of contents, the navigation pane and
accessibility tools read. Colour a heading by colouring its runs, not by
inventing a style.

For a repeated look, declare it once:

```js
styles: {
  paragraphStyles: [
    {
      id: "Callout",
      name: "Callout",
      basedOn: "Normal",
      run: { italics: true, color: "444444" },
      paragraph: { indent: { left: 360 }, spacing: { after: 120 } },
    },
  ],
}
```

Then `new Paragraph({ style: "Callout", children: [...] })`. The `id` is what
`style:` matches; a typo degrades to Normal without complaint.

## Tables

```js
// US Letter portrait with 1-in margins leaves 9360 DXA (6.5 in) of text width.
// Setting table width, columnWidths, and every cell width in DXA keeps layout
// identical across Word and Google Docs (WidthType.PERCENTAGE breaks in Docs).
const COL = [4680, 4680];
new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: COL,
  rows: [
    new TableRow({
      tableHeader: true, // repeats the row when the table breaks across pages
      children: ["Metric", "Value"].map(
        (t, i) =>
          new TableCell({
            width: { size: COL[i], type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: "DEE6F1" }, // never SOLID
            children: [new Paragraph({ children: [new TextRun({ text: t, bold: true })] })],
          })
      ),
    }),
    new TableRow({
      children: ["Revenue", "1,200,000"].map(
        (t, i) =>
          new TableCell({
            width: { size: COL[i], type: WidthType.DXA },
            children: [new Paragraph(t)],
          })
      ),
    }),
  ],
});
```

A `TableCell` takes block content only — always a `Paragraph`, never a bare
`TextRun`. Merge cells with `columnSpan` / `rowSpan` on the cell; for a vertical
merge the continuation cells must still exist in their rows. Do not fake a
horizontal rule with a one-row table — put a bottom border on a paragraph
instead. For right-aligned or dot-leader pairs on one line, use `PositionalTab`
(`PositionalTabAlignment.RIGHT`, `PositionalTabLeader.DOT`) inside a `TextRun`
rather than space or dot padding.

## Images

```js
new Paragraph({
  children: [
    new ImageRun({
      type: "png",
      data: fs.readFileSync("chart.png"),
      altText: { name: "chart", description: "Revenue by quarter", title: "chart" },
      transformation: { width: 600, height: 333 }, // pixels at 96 per inch, not points
    }),
  ],
});
```

Compute the height from the real pixel dimensions instead of guessing, or the
image is stretched. With no `size` in the section properties docx writes an A4
page, and its 1-inch default margins leave 9026 twips (about 6.27 in, 601 px)
of text width; a Letter page (`size: { width: 12240, height: 15840 }`) leaves
6.5 in = 624 px. Sizing in points instead (468 for 6.5 in) yields an image a
quarter narrower than intended. `[verified: docx 9.15.1]`

## Page breaks, sections, headers and footers

- Page break: `new Paragraph({ children: [new PageBreak()] })`.
- A change of page size, orientation or margins needs a new entry in
  `sections`, not a break.
- Headers and footers are per section: `{ headers: { default: new Header({...}) },
  footers: { default: new Footer({...}) }, children: [...] }`.
- Page numbers come from field children:
  `new Paragraph({ children: [new TextRun({ children: [PageNumber.CURRENT] })] })`.

## Table of contents

`new TableOfContents("Contents", { hyperlink: true, headingStyleRange: "1-3" })`
writes a TOC *field* that (since docx 9.9) already holds one linked entry per included heading,
but no page numbers: those depend on page layout, so they are left for Word to
fill when it updates fields (set `features: { updateFields: true }` on the
`Document` so Word offers to on open). LibreOffice does not update fields on
conversion, so a rendered preview shows the entries with blank page numbers.
That is expected, not a defect. `[verified: docx 9.15.1]`

When the contents list must carry page numbers without user interaction, pass
`pageNumbers: estimatePageNumbers` (from `docx/layout`) to the `Document`,
which lays the pages out as Word would and writes the numbers into the field;
a number it cannot work out stays blank. `[verified: docx 9.15.1]`

## Reading a document

- Text and structure: `pandoc -f docx -t markdown report.docx`.
- Text with revision marks preserved: add `--track-changes=all`. The default is
  `accept`, which silently returns the post-edit text and hides that the
  document even had pending changes. `[verified]`
- Programmatic access to paragraphs, tables and styles: python-docx.

## Delivery gate

1. Reopen with python-docx (`docx.Document(path)`) — this catches the broken
   content-type and relationship cases LibreOffice tolerates.
2. Render and look at the pages, using `scripts/render_preview.py`.
3. For a document with revisions, also check accept and reject both read
   correctly, since a rendered page shows both versions at once.

<!-- sources: docx-js-docs, python-openxml-docs, pandoc-docs, anthropic-docx -->
