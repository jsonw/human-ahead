import { TILE, polygon, project } from "./iso";
import type { ObjectDef, PrimitiveKind } from "./types";

/**
 * Visuele bouwstenen.
 *
 * Elk object op het podium is uit dezelfde onderdelen opgebouwd: een vloerplaat,
 * een isometrisch lichaam en een klein glyph dat zegt wat het is. Daardoor
 * horen een mens, een AI-model en een database zichtbaar bij elkaar, ook al
 * verschillen ze van vorm. Alles is origineel getekend in code; er wordt
 * niets van buiten geladen.
 *
 * Kleur komt uit het ontwerpsysteem (--hue-*). De drie vlakken van een blok
 * krijgen licht van linksboven: top het lichtst, rechts het donkerst.
 */

export const KIND_HUE: Record<PrimitiveKind, ObjectDef["hue"]> = {
  human: "peach",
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

const TOP = "var(--prim-top)";
const LEFT = "var(--prim-left)";
const RIGHT = "var(--prim-right)";
const LINE = "var(--prim-line)";
const INK = "var(--prim-ink)";

/** Isometrisch blok rond de oorsprong: breedte w, diepte d (in tegels), hoogte h (in tegels). */
function box(w: number, d: number, h: number, rx = 0) {
  const c = (x: number, y: number, z: number) => project({ x, y, z });
  const hw = w / 2;
  const hd = d / 2;
  const top = [c(-hw, -hd, h), c(hw, -hd, h), c(hw, hd, h), c(-hw, hd, h)];
  const left = [c(-hw, hd, 0), c(-hw, hd, h), c(hw, hd, h), c(hw, hd, 0)];
  const right = [c(hw, hd, 0), c(hw, hd, h), c(hw, -hd, h), c(hw, -hd, 0)];
  const r = rx ? ` rx="${rx}"` : "";
  return `
    <polygon points="${polygon(left)}" fill="${LEFT}" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"${r}/>
    <polygon points="${polygon(right)}" fill="${RIGHT}" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="${polygon(top)}" fill="${TOP}" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/>`;
}

/** Schaduwplaat onder een object. */
function plate(size: number) {
  const c = (x: number, y: number) => project({ x, y, z: 0 });
  const h = size * 0.62;
  const pts = [c(-h, -h), c(h, -h), c(h, h), c(-h, h)];
  return `<polygon points="${polygon(pts)}" fill="var(--prim-shadow)" opacity="0.5"/>`;
}

/** Cilinder (database, kennisbank): stapel ellipsen. */
function cylinder(radius: number, h: number, bands = 2) {
  const rx = radius * TILE * 0.86;
  const ry = rx * 0.5;
  const top = -h * TILE;
  const parts = [
    `<path d="M ${-rx} 0 A ${rx} ${ry} 0 0 0 ${rx} 0 L ${rx} ${top} A ${rx} ${ry} 0 0 1 ${-rx} ${top} Z" fill="${RIGHT}" stroke="${LINE}" stroke-width="1.2"/>`,
    `<path d="M ${-rx} 0 A ${rx} ${ry} 0 0 0 ${rx} 0 L ${rx} ${top} L ${-rx} ${top} Z" fill="${LEFT}" stroke="none" opacity="0.55" clip-path="inset(0 50% 0 0)"/>`,
    `<ellipse cx="0" cy="${top}" rx="${rx}" ry="${ry}" fill="${TOP}" stroke="${LINE}" stroke-width="1.2"/>`,
  ];
  for (let i = 1; i <= bands; i++) {
    const y = top + ((0 - top) * i) / (bands + 1);
    parts.push(`<path d="M ${-rx} ${y} A ${rx} ${ry} 0 0 0 ${rx} ${y}" fill="none" stroke="${LINE}" stroke-width="1" opacity="0.6"/>`);
  }
  return parts.join("");
}

/** Mens: rond hoofd op een schouderblok. */
function person() {
  const headY = -1.05 * TILE;
  return `
    ${box(0.5, 0.5, 0.62, 0)}
    <circle cx="0" cy="${headY}" r="${0.2 * TILE}" fill="${TOP}" stroke="${LINE}" stroke-width="1.2"/>`;
}

/** Bol met ring: het model. */
function orb() {
  const r = 0.42 * TILE;
  const cy = -0.72 * TILE;
  return `
    ${box(0.9, 0.9, 0.18, 0)}
    <ellipse cx="0" cy="${cy + r * 0.95}" rx="${r * 1.15}" ry="${r * 0.42}" fill="none" stroke="${LINE}" stroke-width="1.2" opacity="0.7"/>
    <circle cx="0" cy="${cy}" r="${r}" fill="${TOP}" stroke="${LINE}" stroke-width="1.2"/>
    <circle cx="${-r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.32}" fill="white" opacity="0.45"/>`;
}

/** Staand scherm (chat, app). */
function screen() {
  const c = (x: number, y: number, z: number) => project({ x, y, z });
  const face = [c(-0.5, 0.42, 0.12), c(0.5, 0.42, 0.12), c(0.5, 0.42, 0.88), c(-0.5, 0.42, 0.88)];
  return `
    ${box(1.05, 0.9, 0.12, 0)}
    ${box(1.0, 0.1, 0.9, 0).replace("</polygon>", "</polygon>")}
    <polygon points="${polygon(face)}" fill="var(--prim-screen)" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/>`;
}

/** Liggend vel (document, e-mail, spreadsheet). */
function sheet() {
  return `${box(0.95, 0.72, 0.08, 0)}${box(0.82, 0.6, 0.11, 0).replace(/<polygon[^>]*fill="var\(--prim-left\)"[^>]*\/>/, "")}`;
}

/** Glyphs: klein lijntekeningetje in schermruimte, op de bovenkant van het object. */
const glyphs: Record<PrimitiveKind, string> = {
  human: "",
  "ai-model": `<path d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4 Z" fill="${INK}" transform="translate(0 -46)"/>`,
  chat: `<g transform="translate(-9 -40)"><rect x="0" y="0" width="18" height="11" rx="3" fill="none" stroke="${INK}" stroke-width="1.8"/><path d="M4 14 L4 11 M4 14 L8 11" stroke="${INK}" stroke-width="1.8" fill="none"/><path d="M4 4.5 h10 M4 7.5 h6" stroke="${INK}" stroke-width="1.6"/></g>`,
  document: `<g transform="translate(-6 -22)"><path d="M0 0 h8 l4 4 v10 h-12 z" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M3 7 h6 M3 10 h6" stroke="${INK}" stroke-width="1.4"/></g>`,
  "knowledge-base": `<g transform="translate(-8 -58)"><path d="M0 0 h16 M0 4 h16 M0 8 h12" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></g>`,
  database: `<g transform="translate(-7 -58)"><path d="M0 0 h14 M0 4 h14 M0 8 h14" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></g>`,
  email: `<g transform="translate(-8 -22)"><rect x="0" y="0" width="16" height="11" rx="2" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M1 1.5 L8 7 L15 1.5" fill="none" stroke="${INK}" stroke-width="1.6"/></g>`,
  spreadsheet: `<g transform="translate(-8 -22)"><rect x="0" y="0" width="16" height="12" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M0 4 h16 M0 8 h16 M5 0 v12 M11 0 v12" stroke="${INK}" stroke-width="1.2"/></g>`,
  api: `<g transform="translate(0 -44)"><path d="M-7 -5 L-11 0 L-7 5 M7 -5 L11 0 L7 5 M2 -7 L-2 7" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></g>`,
  app: `<g transform="translate(-8 -40)"><rect x="0" y="0" width="7" height="7" rx="1.5" fill="${INK}"/><rect x="9" y="0" width="7" height="7" rx="1.5" fill="${INK}" opacity="0.6"/><rect x="0" y="9" width="7" height="7" rx="1.5" fill="${INK}" opacity="0.6"/><rect x="9" y="9" width="7" height="7" rx="1.5" fill="${INK}" opacity="0.35"/></g>`,
  workflow: `<g transform="translate(-10 -46)"><circle cx="2" cy="4" r="2.2" fill="${INK}"/><circle cx="10" cy="4" r="2.2" fill="${INK}"/><circle cx="18" cy="4" r="2.2" fill="${INK}"/><path d="M4 4 h4 M12 4 h4" stroke="${INK}" stroke-width="1.6"/></g>`,
  trigger: `<path d="M3 -12 L-4 2 L1 2 L-2 12 L6 -2 L1 -2 Z" fill="${INK}" transform="translate(0 -40)"/>`,
  decision: `<g transform="translate(0 -44)"><path d="M0 -9 L9 0 L0 9 L-9 0 Z" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-3 0 h6" stroke="${INK}" stroke-width="1.8"/></g>`,
  agent: `<g transform="translate(0 -46)"><path d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4 Z" fill="${INK}"/><circle cx="9" cy="-7" r="2.6" fill="none" stroke="${INK}" stroke-width="1.6"/></g>`,
  memory: `<g transform="translate(-8 -44)"><rect x="0" y="0" width="16" height="12" rx="2" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M4 -3 v3 M8 -3 v3 M12 -3 v3 M4 12 v3 M8 12 v3 M12 12 v3" stroke="${INK}" stroke-width="1.4"/></g>`,
  result: `<path d="M-7 0 L-2 5 L8 -6" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -40)"/>`,
  security: `<g transform="translate(0 -46)"><path d="M0 -10 L9 -6 V2 C9 7 5 10 0 12 C-5 10 -9 7 -9 2 V-6 Z" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-4 1 L-1 4 L5 -3" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></g>`,
  approval: `<path d="M-7 0 L-2 5 L8 -6" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -74)"/>`,
  server: `<g transform="translate(-8 -50)"><rect x="0" y="0" width="16" height="5" rx="1.5" fill="none" stroke="${INK}" stroke-width="1.6"/><rect x="0" y="7" width="16" height="5" rx="1.5" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="3" cy="2.5" r="1" fill="${INK}"/><circle cx="3" cy="9.5" r="1" fill="${INK}"/></g>`,
  website: `<g transform="translate(-9 -40)"><rect x="0" y="0" width="18" height="13" rx="2" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M0 4 h18" stroke="${INK}" stroke-width="1.4"/><path d="M3 8 h7 M3 10.5 h10" stroke="${INK}" stroke-width="1.3"/></g>`,
};

/** Hoogte van de top in tegels, voor de camera en de positie van labels en ringen. */
export const KIND_HEIGHT: Record<PrimitiveKind, number> = {
  human: 1.3,
  "ai-model": 1.2,
  chat: 0.95,
  document: 0.2,
  "knowledge-base": 0.9,
  database: 0.9,
  email: 0.2,
  spreadsheet: 0.2,
  api: 0.7,
  app: 0.62,
  workflow: 0.72,
  trigger: 0.62,
  decision: 0.7,
  agent: 1.2,
  memory: 0.7,
  result: 0.62,
  security: 0.72,
  approval: 1.3,
  server: 0.8,
  website: 0.95,
};

function body(kind: PrimitiveKind): string {
  switch (kind) {
    case "human":
    case "approval":
      return person();
    case "ai-model":
    case "agent":
      return orb();
    case "chat":
    case "app":
      return screen();
    case "document":
    case "email":
    case "spreadsheet":
      return sheet();
    case "knowledge-base":
    case "database":
      return cylinder(0.42, 0.85, kind === "database" ? 2 : 1);
    case "decision":
      return box(0.8, 0.8, 0.7, 0);
    case "security":
      return box(0.95, 0.95, 0.72, 0);
    case "server":
      return box(0.8, 0.8, 0.8, 0);
    case "website":
      return screen();
    default:
      return box(0.9, 0.9, 0.62, 0);
  }
}

/** Volledige markup van één object. Wordt één keer gebouwd en daarna alleen getransformeerd. */
export function primitiveMarkup(def: ObjectDef): string {
  const kind = def.kind;
  const topY = -KIND_HEIGHT[kind] * TILE;
  const label = def.label ?? KIND_LABEL[kind];
  return `
    ${plate(def.size)}
    <g data-part="ring" opacity="0">
      <ellipse cx="0" cy="${0.06 * TILE}" rx="${0.78 * TILE}" ry="${0.4 * TILE}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/>
    </g>
    <g data-part="body">
      ${body(kind)}
      ${glyphs[kind]}
    </g>
    <g data-part="status" opacity="0" transform="translate(${0.42 * TILE} ${topY - 6})">
      <circle r="6" fill="var(--prim-status)" stroke="var(--bg-elevated)" stroke-width="2"/>
    </g>
    <g data-part="label" transform="translate(0 ${0.62 * TILE})">
      <text text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--fg)" font-family="var(--font-sans)">${escape(label)}</text>
      ${def.sub ? `<text y="15" text-anchor="middle" font-size="10.5" fill="var(--fg-subtle)" font-family="var(--font-mono)">${escape(def.sub)}</text>` : ""}
    </g>`;
}

export function hueVars(hue: NonNullable<ObjectDef["hue"]>): string {
  if (hue === "ink") {
    return "--prim-top:#3a3733;--prim-left:#2a2825;--prim-right:#1d1b18;--prim-line:#0a0a0a;--prim-ink:#fafafa;--prim-screen:#1d1b18;--prim-shadow:rgba(0,0,0,0.18)";
  }
  return [
    `--prim-top:color-mix(in oklab, var(--tint-${hue}) 70%, white)`,
    `--prim-left:var(--tint-${hue})`,
    `--prim-right:color-mix(in oklab, var(--tint-${hue}) 78%, var(--ink-${hue}))`,
    `--prim-line:var(--line-${hue})`,
    `--prim-ink:var(--ink-${hue})`,
    `--prim-screen:color-mix(in oklab, var(--tint-${hue}) 40%, white)`,
    `--prim-shadow:color-mix(in oklab, var(--ink-${hue}) 22%, transparent)`,
  ].join(";");
}

function escape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
