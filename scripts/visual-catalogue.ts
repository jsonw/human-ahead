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
import { ISO_CAM } from "../src/engine/iso";
import { footprintCorners, labelOf, primitiveMarkup } from "../src/engine/primitives";
import { FAMILY_LABEL, LIBRARY, type Family } from "../src/engine/visuals/library";
import { TONE, TONE_LABEL } from "../src/engine/renderer";
import { tokensCss } from "../src/engine/tokens";

const root = path.resolve(__dirname, "..");

// Tokens als letterlijke waarden: src/engine/tokens.ts is de enige plek daarvoor.
const TOKENS = tokensCss();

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
    const { floor } = footprintCorners(def, def.at, 0, ISO_CAM);
    const lowest = Math.max(...floor.map((p) => p.y));
    parts.push(`<g transform="translate(${cx} ${cy})">${primitiveMarkup(def, ISO_CAM)}<text y="${(lowest + 18).toFixed(0)}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="500" letter-spacing="0.8" fill="var(--fg)">${labelOf(kind).toUpperCase()}</text><text y="${(lowest + 34).toFixed(0)}" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--fg-subtle)">${kind}</text></g>`);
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
const mark = primitiveMarkup(logo, ISO_CAM).replace(/var\(--mat-ink-/g, "var(--mark-ink-");
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-52 -96 104 128" width="32" height="32"><style>${TOKENS}</style>${mark}</svg>`;
writeFileSync(path.join(root, "public/icon.svg"), iconSvg);
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-52 -96 420 128" width="420" height="128"><style>${TOKENS}</style>${mark}<text x="80" y="-10" font-family="var(--font-display)" font-size="44" font-weight="600" letter-spacing="-1.1" fill="var(--fg)">Human Ahead</text></svg>`;
writeFileSync(path.join(root, "public/logo.svg"), logoSvg);
console.log(`catalogus: ${Object.keys(LIBRARY).length} soorten → docs/learning/visual-library.svg; merk → public/icon.svg, public/logo.svg`);
