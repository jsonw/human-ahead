/**
 * Catalogus van de visuele bibliotheek.
 *
 * Tekent elke bouwsteen in zijn standaardpigment, plus de zes pigmenten
 * van één blok, verbindingsstijlen en deeltjes, naar één SVG in
 * docs/learning/visual-library.svg. Draai: npx tsx scripts/visual-catalogue.ts
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { PRIMITIVE_KINDS, objectDefSchema } from "../src/engine/types";
import { KIND_FAMILY, KIND_LABEL, primitiveMarkup } from "../src/engine/primitives";
import { sceneDefs } from "../src/engine/visuals/defs";
import { ICONS } from "../src/engine/visuals/icons";
import { TONE, TONE_LABEL } from "../src/engine/renderer";

const root = path.resolve(__dirname, "..");
const cols = 6;
const cellW = 170;
const cellH = 190;
const kinds = [...PRIMITIVE_KINDS];
const rows = Math.ceil(kinds.length / cols);
const parts: string[] = [];

kinds.forEach((kind, i) => {
  const x = (i % cols) * cellW + cellW / 2;
  const y = Math.floor(i / cols) * cellH + 120;
  const def = objectDefSchema.parse({ id: kind, kind, label: KIND_LABEL[kind], sub: KIND_FAMILY[kind], at: { x: 0, y: 0 } });
  parts.push(`<g transform="translate(${x} ${y})">${primitiveMarkup(def)}</g>`);
  parts.push(`<text x="${x}" y="${y - 96}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--fg-subtle)">${kind}</text>`);
});

// Zes pigmenten van hetzelfde blok.
const hues = ["sky", "peach", "mint", "lavender", "lemon", "rose"] as const;
const hueY = rows * cellH + 150;
hues.forEach((hue, i) => {
  const x = i * cellW + cellW / 2;
  const def = objectDefSchema.parse({ id: hue, kind: "app", hue, label: hue, at: { x: 0, y: 0 } });
  parts.push(`<g transform="translate(${x} ${hueY})">${primitiveMarkup(def)}</g>`);
});

// Deeltjes en pijlen.
const legendY = hueY + 110;
Object.keys(TONE).forEach((tone, i) => {
  const x = 40 + i * 150;
  parts.push(`<circle cx="${x}" cy="${legendY}" r="4.4" fill="${TONE[tone]}" stroke="var(--edge)" stroke-width="1.4"/><text x="${x + 12}" y="${legendY + 4}" font-family="var(--font-mono)" font-size="11" fill="var(--fg-muted)">${tone} · ${TONE_LABEL[tone]}</text>`);
});
parts.push(`<path d="M 40 ${legendY + 40} L 200 ${legendY + 40}" stroke="var(--edge)" stroke-width="1.7" marker-end="url(#hv-arrow)"/><text x="210" y="${legendY + 44}" font-family="var(--font-mono)" font-size="11" fill="var(--fg-muted)">solid, arrow</text>`);
parts.push(`<path d="M 340 ${legendY + 40} L 500 ${legendY + 40}" stroke="var(--edge)" stroke-width="1.7" stroke-dasharray="6 5" marker-end="url(#hv-arrow)"/><text x="510" y="${legendY + 44}" font-family="var(--font-mono)" font-size="11" fill="var(--fg-muted)">dashed</text>`);
parts.push(`<path d="M 640 ${legendY + 60} L 700 ${legendY + 60} Q 710 ${legendY + 60} 710 ${legendY + 50} L 710 ${legendY + 20}" fill="none" stroke="var(--fg-subtle)" stroke-width="1.7" marker-end="url(#hv-arrow-muted)"/><text x="720" y="${legendY + 44}" font-family="var(--font-mono)" font-size="11" fill="var(--fg-muted)">route, muted</text>`);

// Iconen los.
const iconY = legendY + 110;
Object.entries(ICONS).forEach(([k, icon], i) => {
  const x = 40 + (i % 11) * 92;
  const y = iconY + Math.floor(i / 11) * 44;
  parts.push(`<g transform="translate(${x} ${y})">${icon}</g><text x="${x + 18}" y="${y + 4}" font-family="var(--font-mono)" font-size="9.5" fill="var(--fg-subtle)">${k}</text>`);
});

const width = cols * cellW;
const height = iconY + 110;
const css = `
  :root { --bg: #faf8f4; --bg-elevated: #ffffff; --fg: #0a0a0a; --fg-muted: #52524e; --fg-subtle: #62625b; --line: #e7e1d7; --line-strong: #d5cdbf; --edge: #3a3733; --accent: #0066ff; --coral: #f97066;
    --tint-sky: #d6e7fa; --tint-peach: #fbdfc9; --tint-mint: #d5ecdf; --tint-lavender: #e2ddf9; --tint-lemon: #fbecc4; --tint-rose: #fbdbe1;
    --ink-sky: #0b4a9e; --ink-peach: #9a4510; --ink-mint: #136046; --ink-lavender: #4a37bf; --ink-lemon: #81560a; --ink-rose: #a62b4e;
    --line-sky: #a9c8ec; --line-peach: #efc29c; --line-mint: #a8d4bd; --line-lavender: #bdb2ef; --line-lemon: #ecd394; --line-rose: #eeb3c0;
    --pkt-request: #e8842e; --pkt-response: #3fa36b; --pkt-event: #d9a521;
    --font-sans: Inter, system-ui, sans-serif; --font-mono: "JetBrains Mono", ui-monospace, monospace; }`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
<style>${css}</style>
<defs>${sceneDefs()}</defs>
<rect width="${width}" height="${height}" fill="var(--bg)"/>
<text x="20" y="28" font-family="var(--font-sans)" font-size="16" font-weight="700" fill="var(--fg)">Visuele bibliotheek — bouwstenen, pigmenten, deeltjes, pijlen, iconen</text>
${parts.join("\n")}
</svg>`;
writeFileSync(path.join(root, "docs/learning/visual-library.svg"), svg);
console.log(`catalogus: ${kinds.length} bouwstenen → docs/learning/visual-library.svg`);
