/**
 * Catalogus van de objectbibliotheek.
 *
 * Tekent elke soort uit de bibliotheek per familie, plus deeltjes en
 * toestanden, naar docs/learning/visual-library.svg; en schrijft het merk
 * als public/icon.svg en public/logo.svg. Draai: npx tsx scripts/visual-catalogue.ts
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { objectDefSchema } from "../src/engine/types";
import { footprintCorners, labelOf, primitiveMarkup } from "../src/engine/primitives";
import { FAMILY_LABEL, LIBRARY, type Family } from "../src/engine/visuals/library";
import { TONE, TONE_LABEL } from "../src/engine/renderer";

const root = path.resolve(__dirname, "..");

// Tokens zoals in globals.css (licht), zodat de SVG ook los van de site klopt.
const TOKENS = `
  :root { --bg: #f3eadd; --bg-elevated: #fbf7f0; --fg: #1e1b17; --fg-inverse: #f3eadd; --fg-muted: #3e3830; --fg-subtle: #5b5249; --line: #e2d7c5; --edge: #1e1b17; --stage: #f3eadd; --groove: #e6dac8;
    --info: #6b4dbe; --ok: #3d7d32; --warn: #b5761c; --error: #b23a2c;
    --ink-lavender: #4f37a8; --ink-peach: #7f4c10; --ink-sky: #1f4f8f; --ink-mint: #2e6126; --ink-lemon: #6e530a; --ink-rose: #94304f; --ink-clay: #844624;
    --mat-lavender-top: #eae2f6; --mat-lavender-left: #d0c2eb; --mat-lavender-right: #b5a3db;
    --mat-peach-top: #f7e3c1; --mat-peach-left: #edcb98; --mat-peach-right: #dab27b;
    --mat-sky-top: #e0ecf8; --mat-sky-left: #bed4ee; --mat-sky-right: #9ebbdf;
    --mat-mint-top: #e4f1d7; --mat-mint-left: #c4dfae; --mat-mint-right: #a4c78c;
    --mat-lemon-top: #f8edc6; --mat-lemon-left: #edd891; --mat-lemon-right: #d9be68;
    --mat-rose-top: #f6dde3; --mat-rose-left: #e9bcc8; --mat-rose-right: #d69cad;
    --mat-clay-top: #f4dfcf; --mat-clay-left: #e7c1a6; --mat-clay-right: #d3a384;
    --mat-paper-top: #fcf8f1; --mat-paper-left: #eadfcf; --mat-paper-right: #d7c8b3;
    --mat-ink-top: #3b362f; --mat-ink-left: #29251f; --mat-ink-right: #191612;
    --mat-skin-top: #fbeadb; --mat-skin-left: #f1d2b9; --mat-skin-right: #ddb496;
    --mat-error-top: #f4d2cc; --mat-error-left: #e7aca3; --mat-error-right: #d38a80;
    --font-sans: "Instrument Sans", system-ui, sans-serif; --font-mono: "JetBrains Mono", ui-monospace, monospace; --font-display: "Bricolage Grotesque", system-ui, sans-serif; }`;

const families: Family[] = ["people", "ai", "data", "apps", "infra", "design", "auto", "gov"];
const cols = 8;
const cellW = 190;
const cellH = 170;
const parts: string[] = [];
let y = 90;
for (const fam of families) {
  const kinds = Object.keys(LIBRARY).filter((k) => LIBRARY[k].fam === fam && k !== "logo" && k !== "platform");
  parts.push(`<text x="24" y="${y}" font-family="var(--font-display)" font-size="18" font-weight="600" fill="var(--fg)">${FAMILY_LABEL[fam]}</text>`);
  y += 30;
  kinds.forEach((kind, i) => {
    const cx = (i % cols) * cellW + cellW / 2 + 24;
    const cy = y + Math.floor(i / cols) * cellH + 70;
    const def = objectDefSchema.parse({ id: kind, kind, at: { x: 0, y: 0 } });
    const { floor } = footprintCorners(def, def.at);
    const lowest = Math.max(...floor.map((p) => p.y));
    parts.push(`<g transform="translate(${cx} ${cy})">${primitiveMarkup(def)}<text y="${(lowest + 18).toFixed(0)}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="500" letter-spacing="0.8" fill="var(--fg)">${labelOf(kind).toUpperCase()}</text><text y="${(lowest + 34).toFixed(0)}" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--fg-subtle)">${kind}</text></g>`);
  });
  y += Math.ceil(kinds.length / cols) * cellH + 30;
}

// Deeltjes en toestanden.
parts.push(`<text x="24" y="${y}" font-family="var(--font-display)" font-size="18" font-weight="600" fill="var(--fg)">Deeltjes (herkomst) en toestanden</text>`);
y += 36;
Object.keys(TONE).forEach((tone, i) => {
  const x = 40 + i * 150;
  parts.push(`<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="${TONE[tone].side}" stroke="var(--edge)" stroke-width="1"/><text x="${x + 14}" y="${y + 4}" font-family="var(--font-mono)" font-size="11" fill="var(--fg-muted)">${tone} · ${TONE_LABEL[tone]}</text>`);
});
y += 30;
[["active", "var(--ink-lavender)", "ring + 0,12 omhoog"], ["processing", "var(--info)", "gestippeld 3/4"], ["success", "var(--ok)", "badge ✓"], ["error", "var(--error)", "badge !"], ["warning", "var(--warn)", "badge !"]].forEach(([k, col, note], i) => {
  const x = 40 + i * 200;
  parts.push(`<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="${col}" fill-opacity="0.15" stroke="${col}" stroke-width="1.4"${k === "processing" ? ' stroke-dasharray="3 4"' : ""}/><text x="${x + 14}" y="${y + 4}" font-family="var(--font-mono)" font-size="11" fill="var(--fg-muted)">${k} · ${note}</text>`);
});
y += 50;

const width = cols * cellW + 48;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${y}" width="${width}" height="${y}">
<style>${TOKENS}</style>
<rect width="${width}" height="${y}" fill="var(--bg)"/>
<text x="24" y="40" font-family="var(--font-display)" font-size="26" font-weight="600" fill="var(--fg)">Objectbibliotheek — ${Object.keys(LIBRARY).length} soorten uit box, cilinder en bol</text>
${parts.join("\n")}
</svg>`;
writeFileSync(path.join(root, "docs/learning/visual-library.svg"), svg);

// Merk: icoon en logo met woordmerk.
const logo = objectDefSchema.parse({ id: "logo", kind: "logo", at: { x: 0, y: 0 } });
const mark = primitiveMarkup(logo);
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-52 -96 104 128" width="32" height="32"><style>${TOKENS}</style>${mark}</svg>`;
writeFileSync(path.join(root, "public/icon.svg"), iconSvg);
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-52 -96 420 128" width="420" height="128"><style>${TOKENS}</style>${mark}<text x="80" y="-10" font-family="var(--font-display)" font-size="44" font-weight="600" letter-spacing="-1.1" fill="var(--fg)">Human Ahead</text></svg>`;
writeFileSync(path.join(root, "public/logo.svg"), logoSvg);
console.log(`catalogus: ${Object.keys(LIBRARY).length} soorten → docs/learning/visual-library.svg; merk → public/icon.svg, public/logo.svg`);
