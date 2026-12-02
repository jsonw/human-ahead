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
import { AlignmentType, BorderStyle, Document, Footer, HeadingLevel, HeightRule, Packer, PageNumber, Paragraph, Table, TableCell, TableLayoutType, TableRow, TabStopType, TextRun, WidthType } from "docx";
import { strToU8, zipSync } from "fflate";
import { PDFDocument } from "pdf-lib";
import { chromium } from "playwright";
import { LIGHT_TOKENS } from "../src/engine/tokens";
import { parseResource as parse, type ResourceBlock as Block } from "../src/lib/resource-markdown";

const root = path.resolve(__dirname, "..");
const src = path.join(root, "src/content/resources");
const out = path.join(root, "public/templates");
mkdirSync(out, { recursive: true });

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
          return `<ul>${b.items.map((it) => (it.check === null ? `<li>${inlineHtml(it.text)}</li>` : `<li class="check"><span class="box">${it.check ? "✓" : ""}</span><span>${inlineHtml(it.text)}</span></li>`)).join("")}</ul>`;
        case "ol":
          return `<ol>${b.items.map((it) => `<li>${inlineHtml(it)}</li>`).join("")}</ol>`;
        case "code":
          return `<pre>${b.text.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</pre>`;
        case "table": {
          // Kopregel in <thead>, zodat hij op een volgende pagina herhaald wordt; lege rijen krijgen schrijfruimte.
          const [head, ...all] = b.rows;
          const blank = (r: string[]) => r.every((c) => !c.trim());
          // Een tabel die ook in de spreadsheet staat: in de pdf (de handleiding) twee lege rijen als voorbeeld,
          // met een verwijzing; invullen doe je in de spreadsheet of in Word.
          const rest = b.sheet ? [...all.filter((r) => !blank(r)), ...all.filter(blank).slice(0, 2)] : all;
          // Lege invulkolommen krijgen een minimale breedte (review 01-12-2026): anders worden ze zo smal als hun kop.
          const empty = head.map((_, ci) => all.every((r) => !(r[ci] ?? "").trim()));
          const nEmpty = empty.filter(Boolean).length;
          const allBlank = nEmpty === head.length;
          const share = nEmpty && !allBlank ? Math.min(45, Math.round(70 / nEmpty)) : 0;
          const th = `<thead><tr>${head.map((c, ci) => `<th${empty[ci] && share ? ` style="width:${share}%"` : ""}>${inlineHtml(c)}</th>`).join("")}</tr></thead>`;
          const tb = rest.map((r) => `<tr${blank(r) ? ' class="blank"' : ""}>${r.map((c) => `<td>${inlineHtml(c)}</td>`).join("")}</tr>`).join("");
          const note = b.sheet ? `<p class="sheet-note">Vul deze tabel in de spreadsheet (tabblad ${inlineHtml(b.sheet)}) of in het Word-bestand in; daar is ruimte voor meer rijen en langere antwoorden.</p>` : "";
          const cls = [head.length >= 6 ? "wide" : "", allBlank ? "blankgrid" : ""].filter(Boolean).join(" ");
          const table = `<table${cls ? ` class="${cls}"` : ""}>${th}<tbody>${tb}</tbody></table>`;
          // Een ingekorte invultabel blijft bij zijn verwijzing, op één pagina.
          return b.sheet ? `<div class="keep">${table}${note}</div>` : table;
        }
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
@page { size: A4; margin: 16mm 16mm 20mm; }
html { font-family: "Instrument Sans", system-ui, sans-serif; color: ${T["--fg"]}; font-size: 10pt; line-height: 1.45; }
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
table { border-collapse: collapse; width: 100%; margin: 0 0 10pt; font-size: 9pt; page-break-inside: auto; }
thead { display: table-header-group; }
tr { page-break-inside: avoid; }
th, td { border: 1pt solid ${T["--line"]}; padding: 5pt 7pt; text-align: left; vertical-align: top; hyphens: auto; hyphenate-limit-chars: 14 6 6; overflow-wrap: break-word; }
th { background: ${T["--bg"]}; font-weight: 600; }
hr { border: 0; border-top: 1pt solid ${T["--line"]}; margin: 14pt 0; }
blockquote { margin: 0 0 10pt; padding: 8pt 12pt; border-left: 2pt solid ${T["--edge"]}; background: ${T["--bg-muted"]}; border-radius: 0 6pt 6pt 0; }
.fill { display: inline-block; min-width: 120pt; border-bottom: 1pt solid ${T["--line-strong"]}; height: 10pt; vertical-align: baseline; }
/* Afbreken (review 01-12-2026): geen kop los onderaan een pagina, geen losse regels, invulrijen met schrijfruimte. */
h2, h3 { break-after: avoid; page-break-after: avoid; }
p, li { orphans: 3; widows: 3; }
li.check { break-inside: avoid; }
tr.blank td { height: 24pt; }
table.wide { font-size: 8.5pt; }
table.wide th, table.wide td { padding: 4pt 5pt; }
.keep { break-inside: avoid; page-break-inside: avoid; }
table.blankgrid { table-layout: fixed; }
.sheet-note { margin-top: -4pt; font-size: 9pt; color: ${T["--fg-muted"]}; }
</style></head><body>${body}</body></html>`;
}

function runs(s: string, size?: number): TextRun[] {
  const parts: TextRun[] = [];
  const re = /(\*\*.+?\*\*|\*.+?\*|`[^`]+`|_{3,})/g;
  let last = 0;
  for (const m of s.matchAll(re)) {
    if (m.index! > last) parts.push(new TextRun({ text: s.slice(last, m.index), size }));
    const tok = m[0];
    if (tok.startsWith("**")) parts.push(new TextRun({ text: tok.slice(2, -2), bold: true, size }));
    else if (tok.startsWith("`")) parts.push(new TextRun({ text: tok.slice(1, -1), font: DOCX_MONO, size }));
    // Invullijn als echte lage streepjes: Word onderstreept geen spaties aan het eind van een regel.
    else if (tok.startsWith("_")) parts.push(new TextRun({ text: "_".repeat(Math.max(12, Math.min(56, tok.length))), color: LIGHT_TOKENS["--fg-subtle"].slice(1), size }));
    else parts.push(new TextRun({ text: tok.slice(1, -1), italics: true, size }));
    last = m.index! + tok.length;
  }
  if (last < s.length) parts.push(new TextRun({ text: s.slice(last), size }));
  return parts;
}

/**
 * Lettertypen in Word (review 01-12-2026): de webfonts van de site staan bij de meeste mensen niet op hun
 * computer, en Word kiest dan zelf iets. Arial en Consolas zitten op elke Windows- en Mac-computer.
 */
const DOCX_SANS = "Arial";
const DOCX_MONO = "Consolas";
/** Breedte van de tekstkolom in Word (A4 min twee marges van 2 cm), in twips. */
const DOCX_WIDTH = 11906 - 2 * 1134;

/** Breedte van een teken in Arial 10 pt vet, in twips (ruim genomen, zodat een woord nooit midden in breekt). */
const DOCX_CHAR = 120;

/** Breedtes die optellen tot `total`, met elke kolom minstens `min`; de rest naar verhouding van `wanted`. */
function fitWidths(wanted: number[], min: number[], total: number) {
  const sumMin = min.reduce((a, x) => a + x, 0);
  if (sumMin >= total) return min.map((m) => Math.round((m * total) / sumMin));
  const fixed = new Set<number>();
  for (let round = 0; round < wanted.length; round++) {
    const free = wanted.map((_, i) => i).filter((i) => !fixed.has(i));
    const room = total - [...fixed].reduce((a, i) => a + min[i], 0);
    const wSum = free.reduce((a, i) => a + wanted[i], 0) || 1;
    const next = free.filter((i) => (wanted[i] * room) / wSum < min[i]);
    if (next.length === 0) {
      return wanted.map((w, i) => Math.round(fixed.has(i) ? min[i] : (w * room) / wSum));
    }
    next.forEach((i) => fixed.add(i));
  }
  return min;
}

function docx(title: string, blocks: Block[]) {
  const T = LIGHT_TOKENS;
  const children: Array<Paragraph | Table> = [];
  for (const [bi, b] of blocks.entries()) {
    switch (b.t) {
      case "h":
        children.push(new Paragraph({ heading: b.level === 1 ? HeadingLevel.HEADING_1 : b.level === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3, children: runs(b.text), keepNext: true, keepLines: true, spacing: { before: b.level === 1 ? 0 : 280, after: 120 } }));
        break;
      case "p":
        children.push(new Paragraph({ children: runs(b.text), keepNext: blocks[bi + 1]?.t === "table", spacing: { after: 140 } }));
        break;
      case "ul":
        for (const it of b.items) children.push(new Paragraph({ children: [new TextRun({ text: it.check === null ? "• " : it.check ? "☑ " : "☐ " }), ...runs(it.text)], indent: { left: 360, hanging: 300 }, spacing: { after: 60 } }));
        break;
      case "ol":
        b.items.forEach((it, n) => children.push(new Paragraph({ children: [new TextRun({ text: `${n + 1}. ` }), ...runs(it)], indent: { left: 360, hanging: 300 }, spacing: { after: 60 } })));
        break;
      case "code":
        for (const line of b.text.split("\n")) children.push(new Paragraph({ children: [new TextRun({ text: line || " ", font: DOCX_MONO, size: 19 })], shading: { fill: T["--bg"].slice(1) }, spacing: { after: 0 } }));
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
        // Kolombreedtes zoals in de pdf: lege invulkolommen krijgen ruimte, gevulde kolommen naar hun tekst.
        const [hd, ...bd] = b.rows;
        const emptyCol = hd.map((_, ci) => bd.length > 0 && bd.every((r) => !(r[ci] ?? "").trim()));
        // Gewicht per kolom: de langste kop of cel, tussen 16 en 40 tekens, zodat korte kolommen niet te smal worden.
        const weight = hd.map((h, ci) => (emptyCol[ci] ? 0 : Math.min(40, Math.max(16, h.length, ...bd.map((r) => (r[ci] ?? "").length)))));
        const nE = emptyCol.filter(Boolean).length;
        const eShare = nE === hd.length ? 1 / hd.length : nE ? Math.min(0.45, 0.7 / nE) : 0;
        const rest = 1 - eShare * nE;
        const wSum = weight.reduce((a, x) => a + x, 0) || 1;
        const wanted = hd.map((_, ci) => DOCX_WIDTH * (emptyCol[ci] ? eShare : (rest * weight[ci]) / wSum));
        // Word breekt een woord dat niet in zijn kolom past midden door ("Gebrui-ker"). Geef elke kolom
        // minstens de breedte van zijn langste woord (kop vet, 10 pt) en neem dat van de bredere kolommen.
        const longestIn = (texts: string[]) => Math.max(1, ...texts.flatMap((t) => t.split(/\s+/)).map((w) => w.length));
        const longest = hd.map((h, ci) => longestIn([h, ...bd.map((r) => plain(r[ci] ?? ""))]));
        // Past het langste woord per kolom niet in 10 pt, dan zet deze tabel in 9 pt.
        const minAt = (size: number) => longest.map((n) => (n * DOCX_CHAR * size) / 20 + 2 * 115);
        const cellSize = minAt(20).reduce((a, x) => a + x, 0) <= DOCX_WIDTH ? 20 : 18;
        const columnWidths = fitWidths(wanted, minAt(cellSize), DOCX_WIDTH);
        children.push(
          new Table({
            width: { size: DOCX_WIDTH, type: WidthType.DXA },
            columnWidths,
            layout: TableLayoutType.FIXED,
            rows: b.rows.map(
              (r, ri) =>
                new TableRow({
                  tableHeader: ri === 0,
                  // Lege invulrijen krijgen schrijfruimte (ongeveer 9 mm).
                  height: ri > 0 && r.every((c) => !c.trim()) ? { value: 510, rule: HeightRule.ATLEAST } : undefined,
                  cantSplit: true,
                  children: r.map((c) => new TableCell({ borders: { top: border, bottom: border, left: border, right: border }, shading: ri === 0 ? { fill: T["--bg"].slice(1) } : undefined, children: [new Paragraph({ keepNext: ri === 0, children: ri === 0 ? [new TextRun({ text: c, bold: true, size: cellSize })] : runs(c, cellSize) })] })),
                }),
            ),
          }),
        );
        children.push(new Paragraph({ text: "", spacing: { after: 120 } }));
        break;
      }
    }
  }
  // Voettekst zoals in de pdf: merk links, paginanummer rechts, op elke pagina.
  const foot = { font: DOCX_MONO, size: 16, color: T["--fg-subtle"].slice(1) };
  const footer = new Footer({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: DOCX_WIDTH }],
        children: [new TextRun({ ...foot, text: "Human Ahead · humanahead.nl" }), new TextRun({ ...foot, children: ["\t", PageNumber.CURRENT, " / ", PageNumber.TOTAL_PAGES] })],
      }),
    ],
  });
  return new Document({
    creator: "Human Ahead",
    title,
    styles: {
      default: { document: { run: { font: DOCX_SANS, size: 22, color: T["--fg"].slice(1) } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", run: { font: DOCX_SANS, size: 40, bold: true, color: T["--fg"].slice(1) } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", run: { font: DOCX_SANS, size: 28, bold: true, color: T["--fg"].slice(1) } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", run: { font: DOCX_SANS, size: 24, bold: true, color: T["--fg"].slice(1) } },
      ],
    },
    sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134, footer: 567 } } }, footers: { default: footer }, children }],
  });
}

/** Platte tekst van een cel: zonder markdown-opmaak. */
function plain(s: string) {
  return s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/_{3,}/g, "");
}
function xmlEsc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function colName(n: number) {
  let s = "";
  for (n += 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}

/**
 * Spreadsheet (review 01-12-2026): brede invultabellen ook als .xlsx, met per tabel een tabblad. Eerste
 * tabblad "Uitleg" met waarvoor en hoe; per tabel een vaste kopregel, tekstterugloop, ruime kolommen en
 * dertig invulrijen. Geschreven als kale OOXML in een zip (fflate), zonder extra afhankelijkheid.
 */
function xlsx(title: string, blocks: Block[], tables: Array<Extract<Block, { t: "table" }>>) {
  const intro = blocks
    .filter((b) => b.t === "ul" || b.t === "p")
    .slice(0, 6)
    .flatMap((b) => (b.t === "ul" ? b.items.map((it) => plain(it.text)) : b.t === "p" ? [plain(b.text)] : []))
    .filter((t) => t.trim() && !/^HUMAN AHEAD/i.test(t))
    .slice(0, 6);
  const inline = (ref: string, v: string, style: number) => `<c r="${ref}" t="inlineStr" s="${style}"><is><t xml:space="preserve">${xmlEsc(v)}</t></is></c>`;
  const sheetXml = (rows: string[][], widths: number[], freeze: boolean) => {
    const cols = `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>`;
    const pane = freeze ? `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` : `<sheetViews><sheetView workbookViewId="0"/></sheetViews>`;
    const data = rows.map((r, ri) => `<row r="${ri + 1}"${freeze && ri > 0 ? ' ht="30" customHeight="1"' : ""}>${r.map((c, ci) => inline(`${colName(ci)}${ri + 1}`, c, freeze ? (ri === 0 ? 1 : 2) : ri === 0 ? 3 : 2)).join("")}</row>`).join("");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${pane}${cols}<sheetData>${data}</sheetData></worksheet>`;
  };
  const names = ["Uitleg", ...tables.map((t) => (t.sheet ?? "Blad").slice(0, 31))];
  const sheets = [
    sheetXml([[title], ...intro.map((t) => [t]), [""], ["Elk tabblad is één invultabel uit dit document. De kopregel blijft staan als je scrolt."]], [110], false),
    ...tables.map((t) => {
      const [head, ...rest] = t.rows.map((r) => r.map(plain));
      const filled = rest.filter((r) => r.some((c) => c.trim()));
      const body = [...filled, ...Array.from({ length: 30 }, () => head.map(() => ""))];
      const widths = head.map((h, i) => Math.min(48, Math.max(14, h.length + 4, ...filled.map((r) => Math.min(48, (r[i] ?? "").length)))));
      return sheetXml([head, ...body], widths, true);
    }),
  ];
  const T = LIGHT_TOKENS;
  const argb = (hex: string) => `FF${hex.slice(1).toUpperCase()}`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="${argb(T["--bg"])}"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="${argb(T["--line-strong"])}"/></left><right style="thin"><color rgb="${argb(T["--line-strong"])}"/></right><top style="thin"><color rgb="${argb(T["--line-strong"])}"/></top><bottom style="thin"><color rgb="${argb(T["--line-strong"])}"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const files: Record<string, Uint8Array> = {
    "[Content_Types].xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`),
    "_rels/.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`),
    "xl/workbook.xml": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${names.map((n, i) => `<sheet name="${xmlEsc(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`),
    "xl/_rels/workbook.xml.rels": strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`),
    "xl/styles.xml": strToU8(styles),
  };
  sheets.forEach((x, i) => (files[`xl/worksheets/sheet${i + 1}.xml`] = strToU8(x)));
  return Buffer.from(zipSync(files));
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
    // De voettekst staat in de paginamarge (niet als vast element in de pagina, dat liep op volgende pagina's
    // door de inhoud heen), met paginanummer. Getagd en met een inhoud, voor schermlezers en navigatie.
    // Een paar regels op een extra pagina (review 01-12-2026): probeer iets kleiner en neem dat alleen als het een
    // hele pagina scheelt. Nooit kleiner dan 92 procent.
    const render = (scale: number) =>
      page.pdf({
        scale,
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
        tagged: true,
        outline: true,
        displayHeaderFooter: true,
        headerTemplate: "<span></span>",
        footerTemplate: `<div style="width:100%;padding:0 16mm;font-family:Menlo,monospace;font-size:7.5pt;letter-spacing:.06em;color:${LIGHT_TOKENS["--fg-subtle"]};display:flex;justify-content:space-between"><span>HUMAN AHEAD · HUMANAHEAD.NL</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
      });
    let best = await render(1);
    let bestPages = (await PDFDocument.load(best)).getPageCount();
    for (const sc of [0.96, 0.92]) {
      if (bestPages <= 1) break;
      const alt = await render(sc);
      const n = (await PDFDocument.load(alt)).getPageCount();
      if (n < bestPages) {
        best = alt;
        bestPages = n;
        break;
      }
    }
    writeFileSync(path.join(out, `${name}.pdf`), best);
    const sheets = blocks.filter((b): b is Extract<Block, { t: "table" }> => b.t === "table" && Boolean(b.sheet));
    if (sheets.length) {
      writeFileSync(path.join(out, `${name}.xlsx`), xlsx(title, blocks, sheets));
      console.log(`${name}: xlsx (${sheets.map((x) => x.sheet).join(", ")})`);
    }
    writeFileSync(path.join(out, `${name}.docx`), await Packer.toBuffer(docx(title, blocks)));
    console.log(`${name}: pdf, docx, md`);
  }
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
