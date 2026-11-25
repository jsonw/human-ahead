/**
 * Materiaal bouwen: van markdown-bron naar bestanden die een ondernemer
 * opent zonder uitleg (brief §11).
 *
 *   src/content/resources/<naam>.md  →  public/templates/<naam>.pdf   (lezen, printen)
 *                                        public/templates/<naam>.docx  (invullen, bewerken)
 *                                        public/templates/<naam>.md    (kopiëren, voor wie dat wil)
 *
 * De PDF komt uit dezelfde tokens en lettertypen als de site (Playwright
 * print); de DOCX uit `docx` met koppen, lijsten, afvinkvakjes, tabellen en
 * invulregels. Draai: npx tsx scripts/build-resources.ts [naam]
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { AlignmentType, BorderStyle, Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import { chromium } from "playwright";
import { LIGHT_TOKENS } from "../src/engine/tokens";

const root = path.resolve(__dirname, "..");
const src = path.join(root, "src/content/resources");
const out = path.join(root, "public/templates");
mkdirSync(out, { recursive: true });

type Block =
  | { t: "h"; level: 1 | 2 | 3; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: Array<{ text: string; check: boolean | null }> }
  | { t: "ol"; items: string[] }
  | { t: "code"; text: string }
  | { t: "table"; rows: string[][] }
  | { t: "hr" }
  | { t: "quote"; text: string };

/** Een kleine markdown-lezer voor de huisstijl van het materiaal: koppen, alinea's, lijsten, afvinkvakjes, code, tabellen. */
function parse(md: string): Block[] {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const flushPara = (buf: string[]) => {
    if (buf.length) blocks.push({ t: "p", text: buf.join(" ") });
    buf.length = 0;
  };
  const buf: string[] = [];
  while (i < lines.length) {
    const line = lines[i];
    if (/^```/.test(line)) {
      flushPara(buf);
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
      i++;
      blocks.push({ t: "code", text: code.join("\n") });
      continue;
    }
    const h = /^(#{1,3})\s+(.*)$/.exec(line);
    if (h) {
      flushPara(buf);
      blocks.push({ t: "h", level: h[1].length as 1 | 2 | 3, text: h[2].trim() });
      i++;
      continue;
    }
    if (/^---+\s*$/.test(line)) {
      flushPara(buf);
      blocks.push({ t: "hr" });
      i++;
      continue;
    }
    if (/^\|/.test(line)) {
      flushPara(buf);
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i])) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      blocks.push({ t: "table", rows });
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      flushPara(buf);
      const items: Array<{ text: string; check: boolean | null }> = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const raw = lines[i].replace(/^\s*[-*]\s+/, "");
        const m = /^\[( |x|X)\]\s*(.*)$/.exec(raw);
        items.push(m ? { text: m[2], check: m[1] !== " " } : { text: raw, check: null });
        i++;
      }
      blocks.push({ t: "ul", items });
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      flushPara(buf);
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ""));
      blocks.push({ t: "ol", items });
      continue;
    }
    if (/^>\s?/.test(line)) {
      flushPara(buf);
      const q: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push({ t: "quote", text: q.join(" ") });
      continue;
    }
    if (line.trim() === "") {
      flushPara(buf);
      i++;
      continue;
    }
    buf.push(line.trim());
    i++;
  }
  flushPara(buf);
  return blocks;
}

/** Inline-opmaak: **vet**, *cursief*, `code`, invulregels (___). */
function inlineHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/_{3,}/g, '<span class="fill"></span>');
}

function html(title: string, blocks: Block[]) {
  const T = LIGHT_TOKENS;
  const body = blocks
    .map((b) => {
      switch (b.t) {
        case "h":
          return `<h${b.level}>${inlineHtml(b.text)}</h${b.level}>`;
        case "p":
          return `<p>${inlineHtml(b.text)}</p>`;
        case "ul":
          return `<ul>${b.items.map((it) => (it.check === null ? `<li>${inlineHtml(it.text)}</li>` : `<li class="check"><span class="box">${it.check ? "✓" : ""}</span>${inlineHtml(it.text)}</li>`)).join("")}</ul>`;
        case "ol":
          return `<ol>${b.items.map((it) => `<li>${inlineHtml(it)}</li>`).join("")}</ol>`;
        case "code":
          return `<pre>${b.text.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</pre>`;
        case "table":
          return `<table>${b.rows.map((r, ri) => `<tr>${r.map((c) => (ri === 0 ? `<th>${inlineHtml(c)}</th>` : `<td>${inlineHtml(c)}</td>`)).join("")}</tr>`).join("")}</table>`;
        case "hr":
          return "<hr/>";
        case "quote":
          return `<blockquote>${inlineHtml(b.text)}</blockquote>`;
      }
    })
    .join("\n");
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
@page { size: A4; margin: 18mm 18mm 24mm; }
html { font-family: "Instrument Sans", system-ui, sans-serif; color: ${T["--fg"]}; font-size: 11pt; line-height: 1.5; }
body { margin: 0; }
h1 { font-family: "Bricolage Grotesque", sans-serif; font-weight: 600; font-size: 24pt; letter-spacing: -0.02em; line-height: 1.1; margin: 0 0 6pt; }
h2 { font-family: "Bricolage Grotesque", sans-serif; font-weight: 600; font-size: 15pt; margin: 18pt 0 6pt; page-break-after: avoid; }
h3 { font-family: "Bricolage Grotesque", sans-serif; font-weight: 600; font-size: 12pt; margin: 14pt 0 4pt; }
p { margin: 0 0 8pt; }
p > em:only-child { color: ${T["--fg-subtle"]}; font-style: normal; font-family: "JetBrains Mono", monospace; font-size: 8.5pt; letter-spacing: 0.06em; text-transform: uppercase; }
ul, ol { margin: 0 0 8pt; padding-left: 18pt; }
li { margin: 2pt 0; }
li.check { list-style: none; margin-left: -18pt; display: flex; gap: 8pt; align-items: flex-start; }
.box { display: inline-block; width: 11pt; height: 11pt; border: 1pt solid ${T["--line-strong"]}; border-radius: 2pt; flex: none; margin-top: 2pt; font-size: 8pt; text-align: center; line-height: 11pt; }
pre { font-family: "JetBrains Mono", monospace; font-size: 9.5pt; background: ${T["--bg"]}; border: 1pt solid ${T["--line"]}; border-radius: 6pt; padding: 10pt 12pt; white-space: pre-wrap; margin: 0 0 10pt; }
code { font-family: "JetBrains Mono", monospace; font-size: 9.5pt; background: ${T["--bg"]}; padding: 0 3pt; border-radius: 3pt; }
table { border-collapse: collapse; width: 100%; margin: 0 0 10pt; font-size: 10pt; page-break-inside: auto; }
thead { display: table-header-group; }
tr { page-break-inside: avoid; }
th, td { border: 1pt solid ${T["--line"]}; padding: 5pt 7pt; text-align: left; vertical-align: top; }
th { background: ${T["--bg"]}; font-weight: 600; }
hr { border: 0; border-top: 1pt solid ${T["--line"]}; margin: 14pt 0; }
blockquote { margin: 0 0 10pt; padding: 8pt 12pt; border-left: 2pt solid ${T["--edge"]}; background: ${T["--bg-muted"]}; border-radius: 0 6pt 6pt 0; }
.fill { display: inline-block; min-width: 120pt; border-bottom: 1pt solid ${T["--line-strong"]}; height: 10pt; vertical-align: baseline; }
footer { position: fixed; bottom: -14mm; left: 0; right: 0; font-family: "JetBrains Mono", monospace; font-size: 8pt; color: ${T["--fg-subtle"]}; letter-spacing: 0.06em; }
</style></head><body>${body}<footer>HUMAN AHEAD · HUMANAHEAD.NL</footer></body></html>`;
}

function runs(s: string): TextRun[] {
  const parts: TextRun[] = [];
  const re = /(\*\*.+?\*\*|\*.+?\*|`[^`]+`|_{3,})/g;
  let last = 0;
  for (const m of s.matchAll(re)) {
    if (m.index! > last) parts.push(new TextRun(s.slice(last, m.index)));
    const tok = m[0];
    if (tok.startsWith("**")) parts.push(new TextRun({ text: tok.slice(2, -2), bold: true }));
    else if (tok.startsWith("`")) parts.push(new TextRun({ text: tok.slice(1, -1), font: "JetBrains Mono" }));
    else if (tok.startsWith("_")) parts.push(new TextRun({ text: " ".repeat(40), underline: {} }));
    else parts.push(new TextRun({ text: tok.slice(1, -1), italics: true }));
    last = m.index! + tok.length;
  }
  if (last < s.length) parts.push(new TextRun(s.slice(last)));
  return parts;
}

function docx(title: string, blocks: Block[]) {
  const T = LIGHT_TOKENS;
  const children: Array<Paragraph | Table> = [];
  for (const b of blocks) {
    switch (b.t) {
      case "h":
        children.push(new Paragraph({ heading: b.level === 1 ? HeadingLevel.HEADING_1 : b.level === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3, children: runs(b.text), spacing: { before: b.level === 1 ? 0 : 280, after: 120 } }));
        break;
      case "p":
        children.push(new Paragraph({ children: runs(b.text), spacing: { after: 140 } }));
        break;
      case "ul":
        for (const it of b.items) children.push(new Paragraph({ children: [new TextRun({ text: it.check === null ? "• " : it.check ? "☑ " : "☐ " }), ...runs(it.text)], indent: { left: 360, hanging: 300 }, spacing: { after: 60 } }));
        break;
      case "ol":
        b.items.forEach((it, n) => children.push(new Paragraph({ children: [new TextRun({ text: `${n + 1}. ` }), ...runs(it)], indent: { left: 360, hanging: 300 }, spacing: { after: 60 } })));
        break;
      case "code":
        for (const line of b.text.split("\n")) children.push(new Paragraph({ children: [new TextRun({ text: line || " ", font: "JetBrains Mono", size: 19 })], shading: { fill: T["--bg"].slice(1) }, spacing: { after: 0 } }));
        children.push(new Paragraph({ text: "", spacing: { after: 120 } }));
        break;
      case "quote":
        children.push(new Paragraph({ children: runs(b.text), indent: { left: 360 }, border: { left: { style: BorderStyle.SINGLE, size: 12, color: T["--edge"].slice(1), space: 8 } }, spacing: { after: 140 } }));
        break;
      case "hr":
        children.push(new Paragraph({ text: "", border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: T["--line"].slice(1) } }, spacing: { after: 200 } }));
        break;
      case "table": {
        const border = { style: BorderStyle.SINGLE, size: 4, color: T["--line-strong"].slice(1) };
        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: b.rows.map(
              (r, ri) =>
                new TableRow({
                  tableHeader: ri === 0,
                  children: r.map((c) => new TableCell({ borders: { top: border, bottom: border, left: border, right: border }, shading: ri === 0 ? { fill: T["--bg"].slice(1) } : undefined, children: [new Paragraph({ children: ri === 0 ? [new TextRun({ text: c, bold: true })] : runs(c) })] })),
                }),
            ),
          }),
        );
        children.push(new Paragraph({ text: "", spacing: { after: 120 } }));
        break;
      }
    }
  }
  children.push(new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: "Human Ahead · humanahead.nl", font: "JetBrains Mono", size: 16, color: T["--fg-subtle"].slice(1) })], spacing: { before: 400 } }));
  return new Document({
    creator: "Human Ahead",
    title,
    styles: {
      default: { document: { run: { font: "Instrument Sans", size: 22, color: T["--fg"].slice(1) } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", run: { font: "Bricolage Grotesque", size: 44, bold: true, color: T["--fg"].slice(1) } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", run: { font: "Bricolage Grotesque", size: 30, bold: true, color: T["--fg"].slice(1) } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", run: { font: "Bricolage Grotesque", size: 24, bold: true, color: T["--fg"].slice(1) } },
      ],
    },
    sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children }],
  });
}

async function main() {
  const only = process.argv[2];
  const files = readdirSync(src).filter((f) => f.endsWith(".md") && (!only || f.startsWith(only)));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const f of files) {
    const name = f.replace(/\.md$/, "");
    const md = readFileSync(path.join(src, f), "utf8");
    const blocks = parse(md);
    const title = blocks.find((b): b is Extract<Block, { t: "h" }> => b.t === "h")?.text ?? name;
    writeFileSync(path.join(out, `${name}.md`), md);
    await page.setContent(html(title, blocks), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(out, `${name}.pdf`), format: "A4", printBackground: true, preferCSSPageSize: true });
    writeFileSync(path.join(out, `${name}.docx`), await Packer.toBuffer(docx(title, blocks)));
    console.log(`${name}: pdf, docx, md`);
  }
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
