// Convert MASTER-PLAN.md into an investor-ready .docx
// Usage: node tools/make_docx.js MASTER-PLAN.md "XYZ AI — Master Plan.docx"

const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  TableOfContents, PageBreak, PageOrientation, LevelFormat, convertInchesToTwip,
  ExternalHyperlink, Footer, PageNumber,
} = require('docx');

const SRC = process.argv[2] || 'MASTER-PLAN.md';
const OUT = process.argv[3] || 'XYZ-AI-Master-Plan.docx';
const COMPACT = process.argv.includes('--compact');
function argOf(flag, dflt) {
  const i = process.argv.indexOf(flag);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : dflt;
}
const DOC_TITLE    = argOf('--title', 'The Small Software Company');
const DOC_SUBTITLE = argOf('--subtitle', 'Master Plan');
const DOC_TAGLINE  = argOf('--tagline', 'A small business owner describes a problem in plain language and ninety seconds later has a working tool, shared with her two staff, that she never has to maintain.');
const DOC_AUDIENCE = argOf('--audience', 'For investors and the founding team');
const DOC_FOOTER   = argOf('--footer', 'XYZ AI · Master Plan · Confidential');
const WANT_TOC     = process.argv.includes('--toc');

// ---------- page geometry (US Letter, 1" margins) ----------
const PAGE_W = 12240, PAGE_H = 15840;
const COMPACT_EARLY = process.argv.includes('--compact');
const MARGIN = COMPACT_EARLY ? 1080 : 1440;
const USABLE = PAGE_W - 2 * MARGIN;              // 9360 DXA

// ---------- palette ----------
const INK      = '1A1A1A';
const ACCENT   = '1F4E5F';   // deep teal — headings
const ACCENT2  = '2E7D8F';
const MUTED    = '5A6570';
const RULE     = 'C9D3D8';
const TH_BG    = 'EDF3F5';
const CODE_BG  = 'F5F6F7';

const BODY_FONT = 'Calibri';
const HEAD_FONT = 'Calibri';
const MONO_FONT = 'Consolas';

// ---------------------------------------------------------------- inline
// Splits a markdown string into styled TextRuns. Handles **bold**, *italic*,
// `code`, [label](url), and ~~strike~~. Bold+italic nesting is flattened.
function inline(text, base = {}) {
  const runs = [];
  const re = /(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|~~[^~]+~~|\[[^\]]+\]\([^)]+\))/g;
  let last = 0, m;
  const push = (t, opts) => { if (t) runs.push(new TextRun({ text: t, font: BODY_FONT, color: INK, ...base, ...opts })); };

  while ((m = re.exec(text)) !== null) {
    push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('***')) {
      runs.push(...inline(tok.slice(3, -3), { ...base, bold: true, italics: true }));
    } else if (tok.startsWith('**')) {
      runs.push(...inline(tok.slice(2, -2), { ...base, bold: true }));
    } else if (tok.startsWith('*')) {
      runs.push(...inline(tok.slice(1, -1), { ...base, italics: true }));
    } else if (tok.startsWith('~~')) {
      push(tok.slice(2, -2), { strike: true });
    } else if (tok.startsWith('`')) {
      runs.push(new TextRun({
        text: tok.slice(1, -1), font: MONO_FONT, size: 18,
        color: '0B4F63', shading: { type: ShadingType.CLEAR, fill: CODE_BG },
        ...base,
      }));
    } else if (tok.startsWith('[')) {
      const mm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
      const label = mm[1], url = mm[2];
      if (/^https?:\/\//.test(url)) {
        runs.push(new ExternalHyperlink({
          link: url,
          children: [new TextRun({ text: label, font: BODY_FONT, color: ACCENT2, underline: {}, ...base })],
        }));
      } else {
        // internal repo link — render the label, note the target quietly
        push(label, { italics: true, color: ACCENT2 });
      }
    } else {
      push(tok);
    }
    last = re.lastIndex;
  }
  push(text.slice(last));
  return runs.length ? runs : [new TextRun({ text: '', font: BODY_FONT })];
}

// ---------------------------------------------------------------- blocks
function para(text, opts = {}) {
  const { spacingBefore = 0, spacingAfter = 120, ...rest } = opts;
  return new Paragraph({
    children: inline(text, rest.runOpts || {}),
    spacing: { before: spacingBefore, after: COMPACT ? Math.round(spacingAfter*0.6) : spacingAfter, line: COMPACT ? 248 : 276 },
    alignment: rest.alignment,
    indent: rest.indent,
    border: rest.border,
    shading: rest.shading,
  });
}

function heading(text, level) {
  const cfg = {
    1: { size: 30, color: ACCENT,  before: 480, after: 200, caps: true,  hl: HeadingLevel.HEADING_1, rule: true },
    2: { size: 26, color: ACCENT,  before: 360, after: 140, caps: false, hl: HeadingLevel.HEADING_2, rule: false },
    3: { size: 22, color: ACCENT2, before: 260, after: 100, caps: false, hl: HeadingLevel.HEADING_3, rule: false },
  }[level];
  return new Paragraph({
    heading: cfg.hl,
    spacing: { before: cfg.before, after: cfg.after },
    keepNext: true,
    border: cfg.rule ? { bottom: { style: BorderStyle.SINGLE, size: 8, color: RULE, space: 6 } } : undefined,
    children: inline(text).map(r => {
      // re-style: inline() returns body-styled runs; override for headings
      const t = r.root && r.root.find ? null : null;
      return r;
    }),
  });
}

// headings need their own run styling, so build them directly
function headingRuns(text, level) {
  const cfg = COMPACT ? {
    1: { size: 25, color: ACCENT,  before: 300, after: 120, hl: HeadingLevel.HEADING_1, rule: true },
    2: { size: 23, color: ACCENT,  before: 220, after: 80,  hl: HeadingLevel.HEADING_2, rule: false },
    3: { size: 20, color: ACCENT2, before: 160, after: 60,  hl: HeadingLevel.HEADING_3, rule: false },
  }[level] : {
    1: { size: 30, color: ACCENT,  before: 520, after: 220, hl: HeadingLevel.HEADING_1, rule: true },
    2: { size: 26, color: ACCENT,  before: 380, after: 150, hl: HeadingLevel.HEADING_2, rule: false },
    3: { size: 21, color: ACCENT2, before: 280, after: 110, hl: HeadingLevel.HEADING_3, rule: false },
  }[level];
  const clean = text.replace(/\*\*/g, '').replace(/`/g, '');
  return new Paragraph({
    heading: cfg.hl,
    spacing: { before: cfg.before, after: cfg.after },
    keepNext: true,
    border: cfg.rule ? { bottom: { style: BorderStyle.SINGLE, size: 10, color: ACCENT2, space: 8 } } : undefined,
    children: [new TextRun({ text: clean, font: HEAD_FONT, size: cfg.size, bold: true, color: cfg.color })],
  });
}

function codeBlock(lines) {
  return lines.map((ln, i) => new Paragraph({
    spacing: { before: i === 0 ? 120 : 0, after: i === lines.length - 1 ? 160 : 0, line: 240 },
    shading: { type: ShadingType.CLEAR, fill: CODE_BG },
    indent: { left: 180, right: 120 },
    // Only a left rule. docx-js emits pBdr children in its own order, so a
    // paragraph carrying both `bottom` and `left` always breaks the OOXML
    // schema (CT_PBdr requires top, left, bottom, right). The old top/bottom
    // borders were background-coloured and invisible, so nothing is lost.
    border: {
      left: { style: BorderStyle.SINGLE, size: 12, color: ACCENT2, space: 6 },
    },
    children: [new TextRun({ text: ln || ' ', font: MONO_FONT, size: COMPACT ? 14 : 15, color: '20303A' })],
  }));
}

function quoteBlock(lines) {
  const text = lines.join(' ').trim();
  return [new Paragraph({
    spacing: { before: COMPACT ? 100 : 180, after: COMPACT ? 120 : 200, line: COMPACT ? 252 : 288 },
    indent: { left: 300, right: 200 },
    shading: { type: ShadingType.CLEAR, fill: 'F2F7F9' },
    border: { left: { style: BorderStyle.SINGLE, size: 18, color: ACCENT, space: 10 } },
    children: inline(text, { size: COMPACT ? 20 : 22, color: '17323C' }),
  })];
}

function bullet(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { after: COMPACT ? 50 : 90, line: COMPACT ? 248 : 276 },
    children: inline(text),
  });
}

function ordered(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'ordered', level },
    spacing: { after: COMPACT ? 50 : 90, line: COMPACT ? 248 : 276 },
    children: inline(text),
  });
}

function hrule() {
  return new Paragraph({
    spacing: { before: COMPACT ? 80 : 200, after: COMPACT ? 80 : 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 2 } },
    children: [new TextRun({ text: '', size: 2 })],
  });
}

// ---------------------------------------------------------------- tables
function splitRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  // split on | not preceded by a backslash
  return s.split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
}

function buildTable(rows) {
  const header = splitRow(rows[0]);
  const body = rows.slice(2).map(splitRow);
  const nCols = header.length;
  const all = [header, ...body];

  // proportional widths from mean content length, with sane floor/ceiling
  const weights = [];
  for (let c = 0; c < nCols; c++) {
    let total = 0;
    for (const r of all) {
      const cell = (r[c] || '').replace(/\*\*|`|\[|\]\([^)]*\)/g, '');
      total += Math.min(cell.length, 90);
    }
    weights.push(Math.max(total / all.length, 4));
  }
  const sum = weights.reduce((a, b) => a + b, 0);
  const floorW = Math.min(1050, Math.floor(USABLE / nCols));
  let widths = weights.map(w => Math.max(Math.round((w / sum) * USABLE), floorW));
  // normalise so widths sum exactly to USABLE
  let drift = USABLE - widths.reduce((a, b) => a + b, 0);
  let idx = widths.indexOf(Math.max(...widths));
  widths[idx] += drift;

  const cellPad = COMPACT ? { top: 40, bottom: 40, left: 90, right: 90 } : { top: 70, bottom: 70, left: 110, right: 110 };

  const mkCell = (txt, isHead, colIdx, zebra) => new TableCell({
    width: { size: widths[colIdx], type: WidthType.DXA },
    margins: cellPad,
    shading: { type: ShadingType.CLEAR, fill: isHead ? TH_BG : (zebra ? 'FAFBFC' : 'FFFFFF') },
    verticalAlign: 'center',
    children: [new Paragraph({
      spacing: { before: 0, after: 0, line: COMPACT ? 228 : 252 },
      children: inline(txt, isHead ? { bold: true, color: '123C4A', size: COMPACT ? 17 : 19 } : { size: COMPACT ? 17 : 19 }),
    })],
  });

  const trs = [
    new TableRow({
      tableHeader: true,
      children: header.map((h, i) => mkCell(h, true, i, false)),
    }),
    ...body.map((r, ri) => new TableRow({
      children: Array.from({ length: nCols }, (_, i) => mkCell(r[i] || '', false, i, ri % 2 === 1)),
    })),
  ];

  return new Table({
    columnWidths: widths,
    width: { size: USABLE, type: WidthType.DXA },
    rows: trs,
    borders: {
      top:              { style: BorderStyle.SINGLE, size: 4, color: ACCENT2 },
      bottom:           { style: BorderStyle.SINGLE, size: 4, color: ACCENT2 },
      left:             { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      right:            { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: RULE },
      insideVertical:   { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    },
  });
}

// ---------------------------------------------------------------- parse
const raw = fs.readFileSync(SRC, 'utf8').split('\n');
const body = [];
let i = 0;
let sawTitle = false;

// skip the H1 title + subtitle + version + intro italic block; we build a cover instead
while (i < raw.length) {
  const line = raw[i];
  if (/^---\s*$/.test(line) && sawTitle) { i++; break; }
  if (/^#\s+/.test(line)) sawTitle = true;
  i++;
}

for (; i < raw.length; i++) {
  let line = raw[i];

  // fenced code
  if (/^```/.test(line)) {
    const buf = [];
    i++;
    while (i < raw.length && !/^```/.test(raw[i])) { buf.push(raw[i]); i++; }
    body.push(...codeBlock(buf));
    continue;
  }

  // table
  if (/^\s*\|/.test(line) && i + 1 < raw.length && /^\s*\|[\s:|-]+\|?\s*$/.test(raw[i + 1])) {
    const buf = [line];
    i++;
    while (i < raw.length && /^\s*\|/.test(raw[i])) { buf.push(raw[i]); i++; }
    i--;
    body.push(buildTable(buf));
    body.push(new Paragraph({ spacing: { after: COMPACT ? 100 : 200 }, children: [new TextRun({ text: '', size: 2 })] }));
    continue;
  }

  // blockquote
  if (/^>\s?/.test(line)) {
    const buf = [];
    while (i < raw.length && /^>/.test(raw[i])) { buf.push(raw[i].replace(/^>\s?/, '')); i++; }
    i--;
    body.push(...quoteBlock(buf.filter(Boolean)));
    continue;
  }

  // headings
  let m;
  if ((m = /^###\s+(.*)$/.exec(line))) { body.push(headingRuns(m[1], 3)); continue; }
  if ((m = /^##\s+(.*)$/.exec(line)))  { body.push(headingRuns(m[1], 2)); continue; }
  if ((m = /^#\s+(.*)$/.exec(line)))   {
    if (body.length && !COMPACT) body.push(new Paragraph({ children: [new PageBreak()] }));
    body.push(headingRuns(m[1], 1));
    continue;
  }

  // horizontal rule
  if (/^---\s*$/.test(line)) { if (body.length && !COMPACT) body.push(hrule()); continue; }

  // lists
  if ((m = /^(\s*)[-*]\s+(.*)$/.exec(line))) {
    body.push(bullet(m[2], m[1].length >= 2 ? 1 : 0));
    continue;
  }
  if ((m = /^(\s*)\d+\.\s+(.*)$/.exec(line))) {
    body.push(ordered(m[2], m[1].length >= 3 ? 1 : 0));
    continue;
  }

  // blank
  if (!line.trim()) continue;

  // paragraph (join wrapped continuation lines)
  let text = line;
  while (i + 1 < raw.length && raw[i + 1].trim() &&
         !/^[#>\-*|`]/.test(raw[i + 1]) && !/^\s*\d+\.\s/.test(raw[i + 1])) {
    i++; text += ' ' + raw[i].trim();
  }
  body.push(para(text, { spacingAfter: 160 }));
}

// ---------------------------------------------------------------- cover + toc
const gap = (n = 1) => Array.from({ length: n }, () =>
  new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: '', size: 2 })] }));

const cover = [
  ...gap(5),
  new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { after: 80 },
    children: [new TextRun({ text: 'XYZ AI', font: HEAD_FONT, size: 30, bold: true, color: ACCENT2, characterSpacing: 60 })],
  }),
  new Paragraph({
    spacing: { after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 14, color: ACCENT, space: 10 } },
    children: [new TextRun({ text: '', size: 2 })],
  }),
  new Paragraph({
    spacing: { after: 140 },
    children: [new TextRun({ text: DOC_TITLE, font: HEAD_FONT, size: 56, bold: true, color: ACCENT })],
  }),
  new Paragraph({
    spacing: { after: 420 },
    children: [new TextRun({ text: DOC_SUBTITLE, font: HEAD_FONT, size: 40, color: MUTED })],
  }),
  new Paragraph({
    spacing: { after: 120, line: 300 },
    children: [new TextRun({
      text: DOC_TAGLINE,
      font: BODY_FONT, size: 24, italics: true, color: '2B3A42',
    })],
  }),
  ...gap(2),
  new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: DOC_AUDIENCE, font: BODY_FONT, size: 22, bold: true, color: INK })],
  }),
  new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: 'Version 1.0  ·  August 2026', font: BODY_FONT, size: 20, color: MUTED })],
  }),
  new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: 'Confidential — not for distribution', font: BODY_FONT, size: 18, italics: true, color: MUTED })],
  }),
  new Paragraph({ children: [new PageBreak()] }),
];

const compactHeader = [
  new Paragraph({
    spacing: { after: 40 },
    children: [new TextRun({ text: 'XYZ AI', font: HEAD_FONT, size: 22, bold: true, color: ACCENT2, characterSpacing: 50 })],
  }),
  new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: 'The Small Software Company — Master Plan', font: HEAD_FONT, size: 34, bold: true, color: ACCENT })],
  }),
  new Paragraph({
    spacing: { after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 10, color: ACCENT, space: 8 } },
    children: [new TextRun({ text: 'For investors and the founding team  ·  Version 2.0  ·  August 2026  ·  Confidential', font: BODY_FONT, size: 18, color: MUTED })],
  }),
];

// TOC behind --toc: useful for long docs opened in Word (populate with F9).
// Headless LibreOffice PDF conversion renders the field empty, so PDF
// pipelines should skip the flag.
const tocPage = WANT_TOC ? [
  new Paragraph({
    spacing: { after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 10, color: ACCENT2, space: 8 } },
    children: [new TextRun({ text: 'Contents', font: HEAD_FONT, size: 32, bold: true, color: ACCENT })],
  }),
  new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: 'In Microsoft Word: right-click → Update Field (or select all and press F9) to populate.', font: BODY_FONT, size: 17, italics: true, color: MUTED })] }),
  new TableOfContents('Contents', { hyperlink: true, headingStyleRange: '1-2' }),
  new Paragraph({ children: [new PageBreak()] }),
] : [];

// ---------------------------------------------------------------- document
const doc = new Document({
  creator: "Aldrin D'Souza",
  title: 'XYZ AI — ' + DOC_TITLE + ' — ' + DOC_SUBTITLE,
  description: 'Master plan for investors and the founding team',
  styles: {
    default: {
      document: { run: { font: BODY_FONT, size: COMPACT ? 20 : 21, color: INK } },
    },
  },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [
          { level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 400, hanging: 220 } } } },
          { level: 1, format: LevelFormat.BULLET, text: '◦', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 760, hanging: 220 } } } },
        ],
      },
      {
        reference: 'ordered',
        levels: [
          { level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 400, hanging: 240 } } } },
          { level: 1, format: LevelFormat.LOWER_LETTER, text: '%2.', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 760, hanging: 240 } } } },
        ],
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: PAGE_W, height: PAGE_H, orientation: PageOrientation.PORTRAIT },
        margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
      },
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 120 },
          children: [
            new TextRun({ text: DOC_FOOTER + '          ', font: BODY_FONT, size: 16, color: MUTED }),
            new TextRun({ children: [PageNumber.CURRENT], font: BODY_FONT, size: 16, color: MUTED }),
          ],
        })],
      }),
    },
    children: COMPACT ? [...compactHeader, ...body] : [...cover, ...tocPage, ...body],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(OUT, buf);
  console.log(`wrote ${OUT} (${(buf.length / 1024).toFixed(0)} KB)`);
});
