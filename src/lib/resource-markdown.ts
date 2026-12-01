/**
 * Markdown van het materiaal (src/content/resources/*.md) als blokken.
 * Eén lezer voor drie uitvoeren: de PDF en DOCX uit `scripts/build-resources.ts`
 * en de weergave in de app (afvinken). Bewust klein: alleen de huisstijl.
 */
export type ResourceBlock =
  | { t: "h"; level: 1 | 2 | 3; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: Array<{ text: string; check: boolean | null }> }
  | { t: "ol"; items: string[] }
  | { t: "code"; text: string }
  /** `sheet`: deze tabel komt ook als tabblad in de spreadsheet (markering `<!-- sheet: Naam -->` erboven). */
  | { t: "table"; rows: string[][]; sheet?: string }
  | { t: "hr" }
  | { t: "quote"; text: string };

/** Een kleine markdown-lezer voor de huisstijl van het materiaal: koppen, alinea's, lijsten, afvinkvakjes, code, tabellen. */
export function parseResource(md: string): ResourceBlock[] {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks: ResourceBlock[] = [];
  let i = 0;
  const flushPara = (buf: string[]) => {
    if (buf.length) blocks.push({ t: "p", text: buf.join(" ") });
    buf.length = 0;
  };
  const buf: string[] = [];
  let sheet: string | undefined;
  while (i < lines.length) {
    const line = lines[i];
    // HTML-commentaar is geen tekst. `<!-- sheet: Naam -->` markeert de tabel eronder voor de spreadsheet.
    const comment = /^\s*<!--(.*?)-->\s*$/.exec(line);
    if (comment) {
      flushPara(buf);
      const m = /^\s*sheet:\s*(.+?)\s*$/.exec(comment[1]);
      if (m) sheet = m[1];
      i++;
      continue;
    }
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
      blocks.push(sheet ? { t: "table", rows, sheet } : { t: "table", rows });
      sheet = undefined;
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

export type InlineRun = { kind: "text" | "strong" | "em" | "code" | "fill"; text: string };

/** Inline-opmaak als stukken: **vet**, *cursief*, `code` en invulregels (___). */
export function inlineRuns(s: string): InlineRun[] {
  const out: InlineRun[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(_{3,})/g;
  let last = 0;
  for (let m = re.exec(s); m; m = re.exec(s)) {
    if (m.index > last) out.push({ kind: "text", text: s.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ kind: "strong", text: m[1] });
    else if (m[2] !== undefined) out.push({ kind: "em", text: m[2] });
    else if (m[3] !== undefined) out.push({ kind: "code", text: m[3] });
    else out.push({ kind: "fill", text: "" });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ kind: "text", text: s.slice(last) });
  return out;
}
