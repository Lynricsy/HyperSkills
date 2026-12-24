#!/usr/bin/env node
// Markdown -> Word (.docx) with no native dependency: `docx` + `marked` only.
//
// Usage: node md_to_docx.mjs <input.md> [output.docx]
// Install once: cd scripts && npm install
//
// Supports YAML front matter (title/subtitle/date/version/audience) rendered as
// a title page, ATX headings, paragraphs with inline emphasis and links,
// bullet/ordered lists, fenced code blocks, tables, horizontal rules, and
// images resolved relative to the input file.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// `docx` and `marked` are not vendored. Import them dynamically so a missing
// `npm install` produces the one command that fixes it instead of a stack trace.
let marked, docx;
try {
  ({ marked } = await import("marked"));
  docx = await import("docx");
} catch (err) {
  if (err?.code !== "ERR_MODULE_NOT_FOUND") throw err;
  const dir = path.dirname(fileURLToPath(import.meta.url));
  console.error(
    `Missing Node dependencies for md_to_docx.mjs (docx, marked).\n` +
      `Fix: cd ${dir} && npm install`,
  );
  process.exit(2);
}

const {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} = docx;

// docx sizes images in pixels at 96 per inch (15 twips each) and converts to
// EMU itself. Its default page is A4 (11906 twips wide) with 1440-twip margins,
// which leaves 9026 twips, about 6.27 inches, of text width.
const PAGE_TEXT_WIDTH_TWIPS = 11906 - 2 * 1440;
const MAX_IMAGE_WIDTH_PX = Math.floor(PAGE_TEXT_WIDTH_TWIPS / 15);
// docx accepts an explicit image type only from this set; anything else must be
// converted first, because a wrong or missing type writes a media part with an
// "undefined" extension and no content-type override.
const IMAGE_TYPES = { ".png": "png", ".jpg": "jpg", ".jpeg": "jpg", ".gif": "gif", ".bmp": "bmp" };
// Both have metric-compatible substitutes (Liberation) on almost every Linux
// machine, so a LibreOffice preview breaks lines where Word does.
const BODY_FONT = "Arial";
const CODE_FONT = "Courier New";
// Indent per list or quote level: a quarter inch, Word's own step for lists.
const INDENT_TWIPS = 360;
// Word numbering definitions have nine levels; deeper Markdown nesting reuses the last.
const LIST_LEVELS = 9;
// Column widths follow the longest cell, within these bounds, so a short column
// stays readable and one long sentence does not starve the others.
const COLUMN_WEIGHT_MIN = 6;
const COLUMN_WEIGHT_MAX = 40;
const COLUMN_ALIGNMENT = {
  left: AlignmentType.LEFT,
  center: AlignmentType.CENTER,
  right: AlignmentType.RIGHT,
};
// marked leaves character references for the HTML renderer to resolve. These are
// the ones people type by hand; numeric references are handled generically.
const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", copy: "\u00a9", reg: "\u00ae",
  trade: "\u2122", euro: "\u20ac", pound: "\u00a3", deg: "\u00b0", times: "\u00d7", hellip: "\u2026",
  ndash: "\u2013", mdash: "\u2014", lsquo: "\u2018", rsquo: "\u2019", ldquo: "\u201c", rdquo: "\u201d",
};
const HEADING_COLOR = "1F3864";
const CODE_SHADE = "F2F2F2";
const TABLE_HEADER_SHADE = "DEE6F1";
const HEADINGS = [
  HeadingLevel.HEADING_1,
  HeadingLevel.HEADING_2,
  HeadingLevel.HEADING_3,
  HeadingLevel.HEADING_4,
  HeadingLevel.HEADING_5,
  HeadingLevel.HEADING_6,
];

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function splitFrontMatter(text) {
  if (!text.startsWith("---")) return { meta: {}, body: text };
  const end = text.indexOf("\n---", 3);
  if (end === -1) return { meta: {}, body: text };
  const meta = {};
  for (const line of text.slice(4, end).split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    meta[line.slice(0, idx).trim()] = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return { meta, body: text.slice(end + 4).replace(/^\n/, "") };
}

/** PNG/JPEG/GIF/BMP intrinsic size, so images keep their aspect ratio. */
function imageSize(buffer, ext) {
  if (ext === ".png" && buffer.length > 24) {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (ext === ".gif" && buffer.length > 10) {
    return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  }
  if (ext === ".bmp" && buffer.length > 26) {
    return { width: buffer.readInt32LE(18), height: Math.abs(buffer.readInt32LE(22)) };
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
      }
      offset += 2 + length;
    }
  }
  // Unknown geometry: fall back to a square that respects the width budget.
  return { width: MAX_IMAGE_WIDTH_PX, height: MAX_IMAGE_WIDTH_PX };
}

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (whole, name) => {
    if (name[0] !== "#") return ENTITIES[name] ?? whole;
    const code = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
  });
}

/** Text of inline tokens without markup, for the contents list and column sizing. */
function plainText(tokens) {
  return (tokens ?? [])
    .map((token) => (token.tokens ? plainText(token.tokens) : decodeEntities(token.text ?? "")))
    .join("");
}

function inlineRuns(tokens, style = {}) {
  const runs = [];
  for (const token of tokens ?? []) {
    switch (token.type) {
      case "strong":
        runs.push(...inlineRuns(token.tokens, { ...style, bold: true }));
        break;
      case "em":
        runs.push(...inlineRuns(token.tokens, { ...style, italics: true }));
        break;
      case "del":
        runs.push(...inlineRuns(token.tokens, { ...style, strike: true }));
        break;
      case "codespan":
        runs.push(new TextRun({ text: token.text, font: CODE_FONT, ...style }));
        break;
      case "br":
        runs.push(new TextRun({ text: "", break: 1 }));
        break;
      case "escape":
        // `raw` still holds the backslash.
        runs.push(new TextRun({ text: token.text, ...style }));
        break;
      case "html":
        if (/^<br\s*\/?>$/i.test(token.raw)) runs.push(new TextRun({ text: "", break: 1 }));
        else if (!token.raw.startsWith("<!--")) runs.push(new TextRun({ text: token.raw, ...style }));
        break;
      case "link":
        runs.push(
          new ExternalHyperlink({
            link: token.href,
            children: inlineRuns(token.tokens, { ...style, style: "Hyperlink" }),
          })
        );
        break;
      case "image":
        runs.push(imageRun(token.href, token.text));
        break;
      default:
        if (token.tokens) runs.push(...inlineRuns(token.tokens, style));
        else runs.push(new TextRun({ text: decodeEntities(token.raw ?? token.text ?? ""), ...style }));
    }
  }
  return runs;
}

let sourceDir = ".";

function imageRun(href, alt) {
  const resolved = path.resolve(sourceDir, href);
  const ext = path.extname(resolved).toLowerCase();
  const type = IMAGE_TYPES[ext];
  if (!type) {
    return new TextRun({
      text: `[unsupported image format ${ext || "(none)"}: ${href}]`,
      italics: true,
    });
  }
  if (!fs.existsSync(resolved)) {
    return new TextRun({ text: `[image not found: ${href}]`, italics: true });
  }
  const data = fs.readFileSync(resolved);
  const { width, height } = imageSize(data, ext);
  const scale = Math.min(1, MAX_IMAGE_WIDTH_PX / width);
  // `type` is mandatory: without it the media part is written as
  // "<hash>.undefined" and no consumer can map it to a content type.
  return new ImageRun({
    type,
    data,
    altText: alt ? { name: alt, description: alt, title: alt } : undefined,
    transformation: { width: Math.round(width * scale), height: Math.round(height * scale) },
  });
}

/** A paragraph inside `quote` levels of block quote: indented, with a rule on the left. */
function paragraph(options, { quote }) {
  if (!quote) return new Paragraph(options);
  const indent = options.indent ?? {};
  return new Paragraph({
    ...options,
    indent: { ...indent, left: (indent.left ?? 0) + INDENT_TWIPS * quote },
    border: { left: { style: BorderStyle.SINGLE, size: 12, color: HEADING_COLOR, space: 8 } },
  });
}

// Every ordered list gets a numbering definition of its own. Lists sharing one
// continue each other's count, and a definition is also where a start value lives.
const orderedLists = [];

function orderedReference(start, level) {
  const reference = `md-ordered-${orderedLists.length + 1}`;
  orderedLists.push({
    reference,
    levels: Array.from({ length: LIST_LEVELS }, (_, i) => ({
      level: i,
      format: "decimal",
      text: `%${i + 1}.`,
      alignment: AlignmentType.START,
      start: i === level ? start : 1,
    })),
  });
  return reference;
}

function listParagraphs(token, context) {
  const level = Math.min(context.depth, LIST_LEVELS - 1);
  const left = INDENT_TWIPS * (context.depth + 1);
  const reference = token.ordered ? orderedReference(Number(token.start) || 1, level) : undefined;
  const inner = { ...context, depth: context.depth + 1 };
  const out = [];
  for (const item of token.items) {
    const blocks = [...item.tokens];
    const lead = [];
    // The marker belongs to the item's first line; everything after it follows
    // in document order as separate paragraphs indented to the item's text.
    if (blocks[0]?.type === "checkbox") lead.push(new TextRun(blocks.shift().checked ? "[x] " : "[ ] "));
    if (blocks[0]?.type === "text" || blocks[0]?.type === "paragraph") {
      const first = blocks.shift();
      const inline = [...(first.tokens ?? [first])];
      if (inline[0]?.type === "checkbox") lead.push(new TextRun(inline.shift().checked ? "[x] " : "[ ] "));
      lead.push(...inlineRuns(inline, context.style));
    }
    out.push(
      paragraph(
        {
          children: lead.length ? lead : [new TextRun("")],
          numbering: token.ordered ? { reference, level } : undefined,
          bullet: token.ordered ? undefined : { level },
          indent: { left, hanging: INDENT_TWIPS },
          spacing: { after: 60 },
        },
        context
      )
    );
    for (const block of blocks) out.push(...blockParagraphs(block, inner));
  }
  return out;
}

function codeParagraphs(token, context) {
  return token.text.split("\n").map((line) =>
    paragraph(
      {
        children: [new TextRun({ text: line || " ", font: CODE_FONT, size: 20 })],
        shading: { type: ShadingType.CLEAR, fill: CODE_SHADE },
        indent: { left: INDENT_TWIPS * context.depth },
        spacing: { after: 0 },
      },
      context
    )
  );
}

function tableBlock(token, context) {
  const lines = [token.header, ...token.rows];
  const weights = token.header.map((_, col) =>
    Math.min(COLUMN_WEIGHT_MAX, Math.max(COLUMN_WEIGHT_MIN, ...lines.map((cells) => plainText(cells[col].tokens).length)))
  );
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  // Absolute widths on the grid and on every cell: percentages collapse in Google Docs.
  const widths = weights.map((weight) => Math.floor((PAGE_TEXT_WIDTH_TWIPS * weight) / total));
  const row = (cells, header) =>
    new TableRow({
      tableHeader: header,
      children: cells.map(
        (cell, col) =>
          new TableCell({
            width: { size: widths[col], type: WidthType.DXA },
            shading: header ? { type: ShadingType.CLEAR, fill: TABLE_HEADER_SHADE } : undefined,
            children: [
              new Paragraph({
                alignment: COLUMN_ALIGNMENT[token.align[col]],
                children: inlineRuns(cell.tokens, header ? { ...context.style, bold: true } : context.style),
              }),
            ],
          })
      ),
    });
  return new Table({
    width: { size: widths.reduce((sum, width) => sum + width, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: lines.map((cells, i) => row(cells, i === 0)),
  });
}

/** `context` is where the block sits: list depth, quote depth, inherited run style. */
function blockParagraphs(token, context) {
  const indent = context.depth ? { left: INDENT_TWIPS * context.depth } : undefined;
  switch (token.type) {
    case "heading":
      return [
        paragraph(
          {
            heading: HEADINGS[token.depth - 1],
            children: inlineRuns(token.tokens, { ...context.style, color: HEADING_COLOR }),
            keepNext: true,
            indent,
            spacing: { before: 240, after: 120 },
          },
          context
        ),
      ];
    case "text":
    case "paragraph":
      return [
        paragraph({ children: inlineRuns(token.tokens ?? [token], context.style), indent, spacing: { after: 120 } }, context),
      ];
    case "list":
      return listParagraphs(token, context);
    case "code":
      return [...codeParagraphs(token, context), paragraph({ text: "", spacing: { after: 60 } }, context)];
    case "table":
      return [tableBlock(token, context), paragraph({ text: "", spacing: { after: 120 } }, context)];
    case "blockquote": {
      const quoted = { ...context, quote: context.quote + 1, style: { ...context.style, italics: true } };
      return token.tokens.flatMap((child) => blockParagraphs(child, quoted));
    }
    case "hr":
      return [
        new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "AAAAAA", space: 1 } },
          spacing: { after: 120 },
        }),
      ];
    case "space":
    case "def":
      return [];
    default: {
      const text = token.type === "html" ? token.raw.replace(/<!--[\s\S]*?-->/g, "").trim() : token.text;
      return text ? [paragraph({ text, indent, spacing: { after: 120 } }, context)] : [];
    }
  }
}

function titlePage(meta) {
  const [title, subtitle] = (meta.title ?? "").split(/\s+[—–]\s+/);
  if (!title) return [];
  const lines = [
    new Paragraph({
      children: [new TextRun({ text: title, bold: true, size: 56, color: HEADING_COLOR })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 2400, after: 240 },
    }),
  ];
  if (subtitle) {
    lines.push(
      new Paragraph({
        children: [new TextRun({ text: subtitle, size: 32, color: "444444" })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 480 },
      })
    );
  }
  for (const key of ["date", "version", "audience"]) {
    if (!meta[key]) continue;
    lines.push(
      new Paragraph({
        children: [new TextRun({ text: `${key[0].toUpperCase()}${key.slice(1)}: ${meta[key]}`, size: 22 })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
      })
    );
  }
  // A page break is only honoured inside a paragraph; as a direct section child
  // it is written to the file and then ignored by every renderer.
  lines.push(new Paragraph({ children: [new PageBreak()] }));
  return lines;
}

function contentsPage(tokens) {
  const entries = tokens.filter((t) => t.type === "heading" && t.depth <= 3);
  if (entries.length < 2) return [];
  const out = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun({ text: "Contents", color: HEADING_COLOR })],
      spacing: { after: 120 },
    }),
  ];
  for (const entry of entries) {
    out.push(
      new Paragraph({
        children: [new TextRun({ text: plainText(entry.tokens), size: 22 })],
        indent: { left: 360 * (entry.depth - 1) },
        spacing: { after: 40 },
      })
    );
  }
  out.push(new Paragraph({ children: [new PageBreak()] }));
  return out;
}

function main() {
  const [input, outputArg] = process.argv.slice(2);
  if (!input) fail("usage: node md_to_docx.mjs <input.md> [output.docx]");
  if (!fs.existsSync(input)) fail(`${input} does not exist.`);

  const output = outputArg ?? `${path.basename(input, path.extname(input))}.docx`;
  sourceDir = path.dirname(path.resolve(input));

  const { meta, body } = splitFrontMatter(fs.readFileSync(input, "utf8"));
  const tokens = marked.lexer(body);
  const children = [
    ...titlePage(meta),
    ...contentsPage(tokens),
    ...tokens.flatMap((token) => blockParagraphs(token, { depth: 0, quote: 0, style: {} })),
  ];

  const doc = new Document({
    creator: "HyperSkills office skill",
    title: meta.title ?? path.basename(input),
    styles: { default: { document: { run: { font: BODY_FONT, size: 22 } } } },
    numbering: { config: orderedLists },
    sections: [{ children }],
  });

  Packer.toBuffer(doc)
    .then((buffer) => {
      fs.writeFileSync(output, buffer);
      console.log(`wrote ${output} (${buffer.length} bytes)`);
      console.log("verify next: render it and read the page images");
    })
    .catch((error) => fail(error.message));
}

main();
