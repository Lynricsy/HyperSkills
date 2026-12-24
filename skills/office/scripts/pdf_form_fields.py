#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = ["pypdf>=7"]
# ///
"""List and fill AcroForm fields in a PDF.

`list` prints every field with its type and, for checkboxes and radio groups,
the exact on-state names. Names are fully qualified ("form.page1.name"), the way
pypdf reports them. `fill` refuses unknown field names, button values that are
not one of that field's states and choices the list does not offer, because pypdf
accepts them silently and leaves a wrong or empty field.
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from pypdf.generic import DictionaryObject

# AcroForm field type codes from the PDF specification's /FT entry.
FIELD_TYPES = {"/Tx": "text", "/Btn": "button", "/Ch": "choice", "/Sig": "signature"}


# Bit 19 of a choice field's /Ff flags: the combo box also accepts typed text.
EDITABLE_COMBO = 1 << 18


def ancestry(widget: DictionaryObject) -> list[DictionaryObject]:
    """The widget and the fields above it, innermost first."""
    chain = [widget]
    while parent := chain[-1].get("/Parent"):
        chain.append(parent.get_object())
    return chain


def inherited(chain: list[DictionaryObject], key: str) -> object:
    """A field attribute, which a widget may take from any field above it."""
    return next((node[key] for node in chain if key in node), None)


def describe(reader: PdfReader) -> dict[str, dict[str, object]]:
    """Fields by qualified name, read from the widgets that show them."""
    if "/AcroForm" not in reader.root_object:
        return {}
    described: dict[str, dict[str, object]] = {}
    for page in reader.pages:
        for ref in page.get("/Annots") or []:
            widget = ref.get_object()
            if widget.get("/Subtype") != "/Widget":
                continue
            chain = ancestry(widget)
            name = ".".join(str(node["/T"]) for node in reversed(chain) if "/T" in node)
            code = str(inherited(chain, "/FT"))
            # Buttons of a radio group are nameless; the group above holds the value.
            field = next((i for i, node in enumerate(chain) if "/T" in node), 0)
            entry = described.setdefault(
                name, {"type": FIELD_TYPES.get(code, code), "value": inherited(chain[field:], "/V")}
            )
            if code == "/Btn":
                # One widget per radio button, each naming only its own on-state;
                # a checkbox may leave /Off out because it is always valid.
                states = entry.setdefault("states", ["/Off"])
                normal = (widget.get("/AP") or {}).get("/N") or {}
                states.extend(str(k) for k in normal if k not in states)
            elif code == "/Ch":
                options = inherited(chain, "/Opt") or []
                entry["options"] = [str(o[0] if isinstance(o, list) else o) for o in options]
                entry["editable"] = bool(int(inherited(chain, "/Ff") or 0) & EDITABLE_COMBO)
    return described


def cmd_list(args: argparse.Namespace) -> int:
    reader = PdfReader(str(args.pdf))
    described = describe(reader)
    if not described:
        print(f"{args.pdf.name}: no AcroForm fields. This PDF is not fillable - overlay text instead.")
        return 0
    print(f"{args.pdf.name}: {len(described)} field(s), {len(reader.pages)} page(s)")
    for name, entry in described.items():
        extra = "".join(f"  {key}={entry[key]}" for key in ("states", "options") if entry.get(key))
        print(f"  {name}  [{entry['type']}]  value={entry['value']!r}{extra}")
    return 0


def cmd_fill(args: argparse.Namespace) -> int:
    reader = PdfReader(str(args.pdf))
    described = describe(reader)
    if not described:
        print(
            f"error: {args.pdf.name} has no AcroForm fields, so there is nothing to fill. "
            f"Draw the values on top with reportlab and merge instead.",
            file=sys.stderr,
        )
        return 2

    updates: dict[str, str] = {}
    for pair in args.set:
        if "=" not in pair:
            print(f"error: --set expects NAME=VALUE, got '{pair}'.", file=sys.stderr)
            return 2
        name, value = pair.split("=", 1)
        if name not in described:
            print(
                f"error: field '{name}' not found. Available: {', '.join(described)}",
                file=sys.stderr,
            )
            return 2
        entry = described[name]
        if entry["type"] == "button":
            if value not in entry["states"]:
                print(
                    f"error: '{value}' is not a state of button '{name}'. "
                    f"Use one of {entry['states']} - the leading slash is required, and "
                    f"'/Off' is the unselected state.",
                    file=sys.stderr,
                )
                return 2
        elif entry["type"] == "choice" and not entry["editable"] and value not in entry["options"]:
            print(f"error: '{value}' is not an option of '{name}'. Use one of {entry['options']}.", file=sys.stderr)
            return 2
        updates[name] = value

    writer = PdfWriter(clone_from=str(args.pdf))
    # pypdf writes each widget's appearance stream itself. auto_regenerate=False
    # keeps /NeedAppearances off, as pypdf's forms guide recommends: the flag
    # makes the viewer re-render the fields and may raise a "save changes" dialog.
    writer.update_page_form_field_values(None, updates, auto_regenerate=False)  # None: every page
    writer.write(str(args.out))

    written = describe(PdfReader(str(args.out)))
    print(f"wrote {args.out}")
    for name in updates:
        print(f"  {name} = {written[name]['value']!r}")
    unchanged = [n for n, v in updates.items() if str(written[n]["value"]) != v]
    if unchanged:
        print(f"error: these fields did not take the requested value: {', '.join(unchanged)}", file=sys.stderr)
        return 1
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_list = sub.add_parser("list", help="print field names, types and checkbox states")
    p_list.add_argument("pdf", type=Path)
    p_list.set_defaults(func=cmd_list)

    p_fill = sub.add_parser("fill", help="write values into fields")
    p_fill.add_argument("pdf", type=Path)
    p_fill.add_argument("out", type=Path)
    p_fill.add_argument("--set", action="append", default=[], metavar="NAME=VALUE", help="repeatable")
    p_fill.set_defaults(func=cmd_fill)

    args = ap.parse_args()
    args.pdf = args.pdf.expanduser()
    if not args.pdf.exists():
        print(f"error: {args.pdf} does not exist.", file=sys.stderr)
        return 2
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
