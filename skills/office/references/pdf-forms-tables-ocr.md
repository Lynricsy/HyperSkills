# PDF forms, tables and OCR

Verified against: pypdf 7.4, pdfplumber 0.11, tesseract 5.5, poppler 26.12

## Contents

- [Forms: detect before filling](#forms-detect-before-filling)
- [Filling text fields](#filling-text-fields)
- [Checkboxes and radio groups](#checkboxes-and-radio-groups)
- [Flattening](#flattening)
- [When there are no form fields](#when-there-are-no-form-fields)
- [Table extraction](#table-extraction)
- [OCR](#ocr)
- [Delivery gate](#delivery-gate)

## Forms: detect before filling

"Fill in this PDF" splits into two completely different jobs depending on
whether the file has an AcroForm. Find out first:

```bash
uv run scripts/pdf_form_fields.py list permit.pdf
```

```
permit.pdf: 4 field(s), 1 page(s)
  holder.name  [text]  value=''
  holder.zone  [choice]  value='A'  options=['A', 'B', 'C']
  resident  [button]  value='/Off'  states=['/Off', '/On']
  duration  [button]  value=None  states=['/Off', '/day', '/month', '/year']
```

When it reports no AcroForm fields, the overlay path below is the only option.
The equivalent in code is `PdfReader(path).get_fields()`, which returns `None`
or an empty dict for a flat document. It also lists the grouping nodes of a
nested form, which have no type and take no value.

Names are fully qualified: a field `name` inside a group `holder` is
`holder.name`. Forms built in Acrobat or LiveCycle nest several levels
(`form1[0].Page1[0].f1_01[0]`), while the widget's own `/T` holds only the last
part, so matching widgets by `/T` finds nothing. `[verified: pypdf 7.4]`

Field types come from `/FT`: `/Tx` text, `/Btn` button (checkbox, radio, push),
`/Ch` choice (dropdown, list), `/Sig` signature.

## Filling text fields

```bash
uv run scripts/pdf_form_fields.py fill permit.pdf filled.pdf \
  --set holder.name="Riverside Club" --set duration=/month
```

The script rejects a field name, button state or list choice that does not exist
and prints the valid ones, because pypdf's own behaviour is to accept the unknown
name and write nothing. It also re-reads the output and fails if a value did not
stick.

In code:

```python
from pypdf import PdfWriter

writer = PdfWriter(clone_from="permit.pdf")
writer.update_page_form_field_values(None, updates, auto_regenerate=False)
writer.write("filled.pdf")
```

`None` as the page means every page; passing a single page fills only the widgets
on that one. And pass `auto_regenerate=False`: pypdf writes each widget's
appearance stream itself, while the default `True` sets `/NeedAppearances`, which
makes the viewer re-render the fields and may raise a "save changes" dialog when
the recipient opens the file — pypdf's own forms guide recommends `False`.
`[verified: pypdf 7.4]`

## Checkboxes and radio groups

A checkbox value is not a boolean and not a plain string: it is the widget's
appearance-state name **including the leading slash**. Read the states from
`/AP /N`, then use one of them.

```python
annot.get("/AP").get("/N").keys()   # dict_keys(['/Off', '/On'])
```

A boolean, the state name without its slash, or another widget's state all leave
the box at `/Off` with no error raised. The exact name sets both `/V` and the
widget's `/AS`. `[verified: pypdf 7.4]`

The on-state name is per widget: `/Yes`, `/On`, `/1` and `/Choice1` are all
common. Radio groups work the same way — one field, one on-state per button,
and setting the field to a state selects the matching button.

## Flattening

A filled form still is a form: the recipient can edit it. To hand over
something fixed, flatten it, which turns each field's appearance into page
content and drops the widgets:

```bash
qpdf --flatten-annotations=all filled.pdf flat.pdf
```

From Python alone, pypdf does the same in three steps, except for radio groups:

```python
reader = PdfReader("filled.pdf")
writer = PdfWriter(clone_from=reader)
# None as a value draws what the field already holds; name every field, because
# one left out here disappears with its widget
current = dict.fromkeys(reader.get_fields())
writer.update_page_form_field_values(None, current, auto_regenerate=False, flatten=True)
writer.remove_annotations(subtypes="/Widget")
del writer.root_object["/AcroForm"]   # its /Fields now point at removed widgets
writer.write("flat.pdf")
```

- Radio groups lose their selection in the pypdf version: the buttons of a group
  share one name, so all of them are drawn in the same state and the only hint is
  an `XObject '/Fm_…' already added` warning. Use qpdf for a form that has any.
- Without the `/AcroForm` deletion the file still opens, but `qpdf --check` and
  poppler warn about field references to objects that no longer exist.

Either way the text stays selectable and `get_fields()` on the result returns
`None`. `[verified: pypdf 7.4, qpdf 12.4]` Render the result: a field whose
appearance is drawn badly (an unusual font, a comb field) is better drawn as
content from the start (overlay path below), or rasterised with
`scripts/render_preview.py filled.pdf --dpi 200` and rebuilt from the page
images at the cost of selectable text.

State which one was done: "fields flattened into page content" and "flattened
to images at 200 dpi" have different consequences for search and accessibility.

## When there are no form fields

Draw the values on a transparent overlay (or PDF free-text annotations) and
merge onto the page. Never guess coordinates: pick the workflow by whether the
page has extractable vector text.

### Path 1: Structure-based coordinates (vector PDFs)

Extract text labels, horizontal row-boundary lines and square checkbox
rectangles with `pdfplumber` (y = 0 at the top of the page):

```python
import pdfplumber

with pdfplumber.open("flat.pdf") as pdf:
    page = pdf.pages[0]
    words = page.extract_words()                       # x0, x1, top, bottom
    h_lines = [l for l in page.lines if abs(l["top"] - l["bottom"]) < 1]
    checkboxes = [
        r for r in page.rects
        if 5 <= r["width"] <= 20 and 5 <= r["height"] <= 20
        and abs(r["width"] - r["height"]) <= 2
    ]
```

Derive each entry rectangle from the label and structure:
`entry_x0 = label["x1"] + 5`, `entry_x1` = next label's `x0` or row edge,
`entry_top = label["top"]`, `entry_bottom` = horizontal line below (or
`label["bottom"] + row_height`). For square checkboxes, use the detected rect
directly (`[r["x0"], r["top"], r["x1"], r["bottom"]]`).

### Pre-flight bounding-box validation

Before drawing anything, validate every page's planned `(label_bbox, entry_bbox)`
boxes:

- Reject any pair of boxes on the same page that intersect (label vs entry, or
  entry vs entry), preventing overlapping text.
- Reject any text entry box whose height (`bottom - top`) is smaller than the
  chosen `font_size`, preventing vertical clipping.

### Path 2: Visual zoom refinement (scanned or `(cid:X)` pages, and hybrid controls)

When `extract_words()` returns nothing or `(cid:X)` tokens — or when a vector
form has circular checkboxes or graphic controls missed by rect detection —
fall back to image coordinates:

1. Render pages to PNG (`uv run scripts/render_preview.py flat.pdf --dpi 150`)
   and note rough pixel locations for each field.
2. Crop zoomed regions around each field (field area plus ~50 px padding) with
   ImageMagick (`magick page-1.png -crop WxH+X+Y +repage crop.png`) or Pillow
   and read exact pixel edges inside the crop:
   `full_x = crop_x + offset_x`, `full_y = crop_y + offset_y`.
3. Convert refined image pixels back to PDF points so the whole form uses one
   coordinate system (`pdf_width`, `pdf_height`):

```python
pdf_x = img_x * (page.width / img_width)
pdf_y_top = img_y * (page.height / img_height)
```

### Drawing, merging and verifying

Convert top-down PDF coordinates to ReportLab's bottom-left origin
(`y = page.height - entry_top - font_size`), build the overlay at the exact
`(page.width, page.height)` (a Letter overlay on an A4 page shifts every
value), merge with pypdf, then render and inspect every page:

```python
from reportlab.pdfgen import canvas
from pypdf import PdfReader, PdfWriter

c = canvas.Canvas("overlay.pdf", pagesize=(page.width, page.height))
c.setFont("Helvetica", 10)
c.drawString(160, page.height - 62.48 - 10, "Riverside Club")
c.save()

writer = PdfWriter(clone_from="flat.pdf")
writer.pages[0].merge_page(PdfReader("overlay.pdf").pages[0])
writer.write("filled.pdf")
```

Overlay placement rarely lands pixel-perfect on the first pass — render the
result, check alignment against rules and checkboxes, adjust coordinates and
re-render.

## Table extraction

```python
with pdfplumber.open("statement.pdf") as pdf:
    page = pdf.pages[0]
    for table in page.extract_tables():
        for row in table:
            print(row)
```

The default strategy detects ruling lines. When a table has no borders, tell
pdfplumber to infer columns from text alignment instead:

```python
page.extract_tables({
    "vertical_strategy": "text",
    "horizontal_strategy": "text",
    # tighten when adjacent columns merge; loosen when one column splits
    "text_x_tolerance": 2,
})
```

Or fix the columns explicitly, which is the reliable option for a repeating
report:

```python
page.extract_table({"vertical_strategy": "explicit",
                    "explicit_vertical_lines": [50, 200, 320, 480],
                    "horizontal_strategy": "text"})
```

Expected trouble, and the fix:

| Symptom | Cause | Fix |
|---|---|---|
| Two columns merged into one cell | No ruling line, words close together | Lower `text_x_tolerance`, or use explicit lines |
| One column split in two | Wide intra-cell spacing | Raise `text_x_tolerance` |
| Header repeated mid-table | Table spans pages | Extract per page, drop repeats, concatenate |
| Rows shifted by one | Multi-line cells | Crop the region and extract in slices |
| Empty result | Page is a scan | OCR path |

Always spot-check extracted numbers against the rendered page. A silently
mis-parsed table is worse than a failed extraction. When tuning strategies,
dump `page.to_image(resolution=150).debug_tablefinder(settings).save("debug.png")`
to see the exact lines and cells pdfplumber detected.

## OCR

Confirm the page is really a scan before reaching for OCR, since OCR on a text
PDF is slower and less accurate than extraction:

```python
with pdfplumber.open("scan.pdf") as pdf:
    if len((pdf.pages[0].extract_text() or "").strip()) < 20:
        ...  # image page
```

Then rasterise and recognise:

```python
from pdf2image import convert_from_path
import pytesseract

for i, image in enumerate(convert_from_path("scan.pdf", dpi=300), start=1):
    text = pytesseract.image_to_string(image, lang="eng")
    print(f"--- page {i} ---\n{text}")
```

What actually moves accuracy:

- **300 dpi.** Below 200 the error rate climbs sharply; above 400 costs time for
  nothing.
- **The right language pack.** `lang="eng+deu"` for mixed documents; a missing
  pack fails loudly, which is preferable to quiet garbage.
- **`--psm` for unusual layouts.** `image_to_string(image, config="--psm 6")`
  treats the page as a single uniform block, which helps on tables and columns
  that the default segmentation shreds.
- **Deskew and threshold** a photographed page before recognition; a straight,
  high-contrast image beats every parameter tweak.
- **Never present OCR output as verbatim.** Say it came from OCR and flag
  low-confidence figures. `image_to_data` returns per-word confidence when the
  numbers matter.

Searchable PDF in one step, when the deliverable is the document rather than the
text: `ocrmypdf scan.pdf searchable.pdf` (separate package, wraps tesseract).

## Delivery gate

1. Forms: re-read the output with the list command and confirm every field
   holds the intended value — text values as text, checkboxes as their on-state.
2. Overlays and flattened output: render and look at the pages.
3. Extraction: cross-check a sample of the extracted numbers against the
   rendered page before anyone acts on them.

<!-- sources: pypdf-docs, pdfplumber-docs, reportlab-docs, openai-pdf, anthropic-pdf -->
