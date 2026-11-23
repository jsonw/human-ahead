import { TILE } from "./iso";
import type { ObjectDef, PrimitiveKind } from "./types";
import { CHECK_BADGE, ICONS } from "./visuals/icons";
import { METRICS, crowd, cylinder, escape, figure, pill, prism, sheetStack, splitLabel } from "./visuals/shapes";

/**
 * Bouwstenen op het podium.
 *
 * Vier families, elk met een eigen silhouet dat zonder label al zegt wat
 * het is: een **blok** (zeshoekig prisma) voor alles wat iets doet — model,
 * app, workflow, API; een **cilinder** voor alles wat iets bewaart; een
 * **stapel vellen** voor wat je leest of verstuurt; en een **figuur** of
 * **menigte** voor mensen. Een icoon op het blok en een naam erin of in
 * een pil eronder maken het specifiek. Alles is origineel getekend in code
 * (zie visuals/), niets wordt van buiten geladen.
 *
 * Kleur is een pigment uit het ontwerpsysteem; elke soort heeft een
 * standaard, een scène mag per object afwijken.
 */

export type Family = "prism" | "cylinder" | "sheet" | "figure" | "crowd";

export const KIND_FAMILY: Record<PrimitiveKind, Family> = {
  human: "figure",
  approval: "figure",
  crowd: "crowd",
  "knowledge-base": "cylinder",
  database: "cylinder",
  document: "sheet",
  email: "sheet",
  spreadsheet: "sheet",
  "ai-model": "prism",
  chat: "prism",
  api: "prism",
  app: "prism",
  workflow: "prism",
  trigger: "prism",
  decision: "prism",
  agent: "prism",
  memory: "prism",
  result: "prism",
  security: "prism",
  server: "prism",
  website: "prism",
};

export const KIND_HUE: Record<PrimitiveKind, ObjectDef["hue"]> = {
  human: "peach",
  crowd: "peach",
  "ai-model": "lavender",
  chat: "sky",
  document: "lemon",
  "knowledge-base": "mint",
  database: "mint",
  email: "sky",
  spreadsheet: "mint",
  api: "lavender",
  app: "sky",
  workflow: "lemon",
  trigger: "peach",
  decision: "lemon",
  agent: "lavender",
  memory: "rose",
  result: "mint",
  security: "rose",
  approval: "peach",
  server: "lavender",
  website: "sky",
};

export const KIND_LABEL: Record<PrimitiveKind, string> = {
  human: "Mens",
  crowd: "Mensen",
  "ai-model": "AI-model",
  chat: "Chat",
  document: "Document",
  "knowledge-base": "Kennisbank",
  database: "Database",
  email: "E-mail",
  spreadsheet: "Spreadsheet",
  api: "API",
  app: "Applicatie",
  workflow: "Workflow",
  trigger: "Trigger",
  decision: "Beslissing",
  agent: "AI-agent",
  memory: "Geheugen",
  result: "Resultaat",
  security: "Beveiliging",
  approval: "Goedkeuring",
  server: "Hosting",
  website: "Website",
};

/** Hoogte van een blok in tegels; de rest van de familie heeft een vaste hoogte. */
const PRISM_H: Partial<Record<PrimitiveKind, number>> = { "ai-model": 0.56, agent: 0.56, server: 0.52, memory: 0.4 };

/** Hoogte van de top in tegels: voor de camera, de statusstip en de ring. */
export const KIND_HEIGHT: Record<PrimitiveKind, number> = Object.fromEntries(
  (Object.keys(KIND_FAMILY) as PrimitiveKind[]).map((k) => {
    const fam = KIND_FAMILY[k];
    const h = fam === "prism" ? (PRISM_H[k] ?? 0.44) + 0.5 : fam === "cylinder" ? 0.6 + 0.16 : fam === "sheet" ? 0.3 : fam === "figure" ? 0.9 : 0.55;
    return [k, h];
  }),
) as Record<PrimitiveKind, number>;

/** Straal van het silhouet op het scherm, voor het inkorten van verbindingen tot aan de rand. */
export const KIND_RADIUS: Record<Family, number> = { prism: 50, cylinder: 38, sheet: 40, figure: 26, crowd: 64 };

/** Waar de naam staat: in het blok, of in een pil eronder. */
export function labelPlacement(kind: PrimitiveKind): "inside" | "pill" {
  return KIND_FAMILY[kind] === "prism" ? "inside" : "pill";
}

/** Verticale positie (schermeenheden, t.o.v. de vloertegel) waar de pil of de ondertitel begint. */
export function belowY(kind: PrimitiveKind): number {
  const fam = KIND_FAMILY[kind];
  return fam === "prism" ? METRICS.RISE + 14 : fam === "cylinder" ? METRICS.RISE * 0.62 + 16 : fam === "sheet" ? METRICS.RISE * 0.62 + 12 : fam === "figure" ? METRICS.RISE * 0.42 + 14 : METRICS.RISE * 0.72 + 18;
}

/** Volledige markup van één object. Eén keer gebouwd, daarna alleen getransformeerd. */
export function primitiveMarkup(def: ObjectDef): string {
  const kind = def.kind;
  const hue = def.hue ?? KIND_HUE[kind] ?? "sky";
  const fam = KIND_FAMILY[kind];
  const label = def.label ?? KIND_LABEL[kind];
  const icon = ICONS[kind];
  let body = "";
  let caption = "";
  const by = belowY(kind);
  switch (fam) {
    case "prism":
      body = prism(hue, PRISM_H[kind] ?? 0.44, 1, icon, splitLabel(label));
      break;
    case "cylinder":
      body = cylinder(hue, 0.6, icon);
      caption = pill(label, icon, 0, by);
      break;
    case "sheet":
      body = sheetStack(hue, icon);
      caption = pill(label, icon, 0, by);
      break;
    case "figure":
      body = figure(hue, kind === "approval" ? CHECK_BADGE : "");
      caption = pill(label, ICONS.human, 0, by);
      break;
    case "crowd":
      body = crowd(hue);
      caption = pill(label, ICONS.crowd, 0, by);
      break;
  }
  const subY = by + (caption ? 24 : 0);
  const sub = def.sub ? `<text y="${subY.toFixed(1)}" text-anchor="middle" font-size="10.5" fill="var(--fg-subtle)" font-family="var(--font-mono)">${escape(def.sub)}</text>` : "";
  const topY = -KIND_HEIGHT[kind] * TILE;
  const ringRx = fam === "crowd" ? 1.1 * METRICS.HALF : fam === "figure" ? 0.55 * METRICS.HALF : 0.7 * METRICS.HALF;
  return `
    <g data-part="ring" opacity="0">
      <ellipse cx="0" cy="${(0.08 * TILE).toFixed(1)}" rx="${ringRx.toFixed(1)}" ry="${(ringRx * 0.5).toFixed(1)}" fill="none" stroke="var(--ink-${hue === "ink" ? "sky" : hue})" stroke-width="2.2" stroke-dasharray="5 4"/>
    </g>
    <g data-part="body">${body}</g>
    <g data-part="status" opacity="0" transform="translate(${(fam === "prism" ? 0.42 * METRICS.HALF : 0.5 * METRICS.HALF).toFixed(1)} ${(topY + 2).toFixed(1)})">
      <circle r="6.5" fill="var(--prim-status)" stroke="var(--bg-elevated)" stroke-width="2.2"/>
    </g>
    <g data-part="label">${caption}${sub}</g>`;
}

/** Variabelen per object: alleen nog de statusstip; kleur zit in de verlopen van <defs>. */
export function hueVars(hue: NonNullable<ObjectDef["hue"]>): string {
  return `--prim-hue:${hue}`;
}
