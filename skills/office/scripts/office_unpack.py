#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = []
# ///
"""Unpack an OOXML file (docx/pptx/xlsx) into a directory for XML editing.

Records the original entry order in a manifest so office_pack.py can rebuild a
package that matches the input byte layout instead of an alphabetical guess.
"""

from __future__ import annotations

import argparse
import json
import stat
import sys
import zipfile
from pathlib import Path

# Written next to the extracted parts. office_pack.py reads it and never packs
# it; the leading dot keeps it out of glob patterns that collect XML parts.
MANIFEST = ".opc-manifest.json"
OOXML_SUFFIXES = {".docx", ".docm", ".dotx", ".pptx", ".pptm", ".potx", ".xlsx", ".xlsm", ".xltx"}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("file", help="OOXML file to unpack")
    ap.add_argument("dest", help="directory to unpack into (created if absent)")
    ap.add_argument("--force", action="store_true", help="allow a non-empty destination")
    args = ap.parse_args()

    src = Path(args.file).expanduser()
    dest = Path(args.dest).expanduser()
    if not src.exists():
        print(f"error: {src} does not exist.", file=sys.stderr)
        return 2
    if src.suffix.lower() not in OOXML_SUFFIXES:
        print(
            f"error: '{src.suffix}' is not an OOXML package. Supported: "
            f"{', '.join(sorted(OOXML_SUFFIXES))}",
            file=sys.stderr,
        )
        return 2
    if not zipfile.is_zipfile(src):
        print(f"error: {src.name} is not a zip archive - it is not a valid OOXML file.", file=sys.stderr)
        return 2
    if dest.exists() and any(dest.iterdir()) and not args.force:
        print(f"error: {dest} is not empty. Pass --force to unpack into it anyway.", file=sys.stderr)
        return 2

    dest.mkdir(parents=True, exist_ok=True)
    dest_resolved = dest.resolve()
    with zipfile.ZipFile(src) as zf:
        entries: list[str] = []
        for info in zf.infolist():
            if info.is_dir():
                continue
            # Reject symlinks and path-traversal entries from untrusted packages.
            if stat.S_ISLNK(info.external_attr >> 16):
                print(f"error: refusing symlink entry '{info.filename}' in {src.name}.", file=sys.stderr)
                return 2
            target = (dest_resolved / info.filename).resolve()
            if not target.is_relative_to(dest_resolved):
                print(f"error: refusing out-of-tree entry '{info.filename}' in {src.name}.", file=sys.stderr)
                return 2
            target.parent.mkdir(parents=True, exist_ok=True)
            with zf.open(info) as zin, target.open("wb") as zout:
                zout.write(zin.read())
            entries.append(info.filename)
    (dest / MANIFEST).write_text(
        json.dumps({"source": src.name, "entries": entries}, indent=2), encoding="utf-8"
    )

    print(f"unpacked {len(entries)} part(s) into {dest}")
    print(f"entry order recorded in {dest / MANIFEST}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
