import { DEFAULT_CAM, hull, polygon, project, type Cam, type Vec2 } from "../iso";
import { GLYPHS, type Glyph } from "./glyphs";
import type { Mat, Part } from "./library";

/**
 * Tekenen van de drie primitieven. Elke functie levert SVG-markup voor één
 * onderdeel op de positie waar het in de scène staat. Regels van het bord:
 * geen verlopen, geen glans, geen filters; drie vlakken met het
 * materiaal-triplet (top, links, rechts), een rand in inkt van 1,15 px, en
 * glyphs als lijnen van 1,1 px die met het vlak mee projecteren.
 */
export const EDGE = "var(--edge)";
export const SW = 1.15;
export const GW = 1.1;

export function matColor(m: Mat, fam: string, face: "top" | "left" | "right") {
  const hue = m === "fam" ? fam : m;
  return `var(--mat-${hue}-${face})`;
}

/** Inktkleur voor glyphs: papier op een inkt-materiaal, anders inkt. */
function glyphInk(m: Mat, fam: string) {
  return m === "ink" || (m === "fam" && fam === "ink") ? "var(--fg-inverse)" : EDGE;
}

function f(n: number) {
  return n.toFixed(1);
}

function glyphPaths(g: string | Glyph, map: (u: number, v: number) => Vec2, ink: string, w = GW): string {
  const items = typeof g === "string" ? GLYPHS[g] : g;
  if (!items) return "";
  let stroke = "";
  let fill = "";
  const pd = (pts: Vec2[], close?: boolean) => "M" + pts.map((p) => `${f(p.x)} ${f(p.y)}`).join("L") + (close ? "Z" : "");
  for (const it of items) {
    if ("l" in it) {
      const d = pd(it.l.map((q) => map(q[0], q[1])), Boolean(it.z));
      if (it.f) fill += d;
      else stroke += d;
    } else {
      const n = it.f ? 12 : 20;
      const pts = Array.from({ length: n }, (_, j) => {
        const a = (j / n) * Math.PI * 2;
        return map(it.c[0] + it.r * Math.cos(a), it.c[1] + it.r * Math.sin(a));
      });
      const d = pd(pts, true);
      if (it.f) fill += d;
      else stroke += d;
    }
  }
  let out = "";
  if (stroke) out += `<path d="${stroke}" fill="none" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (fill) out += `<path d="${fill}" fill="${ink}" stroke="${ink}" stroke-width="${(w * 0.4).toFixed(2)}" stroke-linejoin="round"/>`;
  return out;
}

type BoxPart = Extract<Part, { k: "box" }>;
type Face = { n: [number, number, number]; k: "top" | "left" | "right" | "back" | "back2"; v: (b: BoxPart) => [number, number, number][]; m: (b: BoxPart, u: number, v: number) => [number, number, number] };

const FACES: Face[] = [
  { n: [0, 0, 1], k: "top", v: (b) => [[b.x, b.y, b.z + b.h], [b.x + b.w, b.y, b.z + b.h], [b.x + b.w, b.y + b.d, b.z + b.h], [b.x, b.y + b.d, b.z + b.h]], m: (b, u, v) => [b.x + u * b.w, b.y + v * b.d, b.z + b.h] },
  { n: [0, 1, 0], k: "left", v: (b) => [[b.x, b.y + b.d, b.z + b.h], [b.x + b.w, b.y + b.d, b.z + b.h], [b.x + b.w, b.y + b.d, b.z], [b.x, b.y + b.d, b.z]], m: (b, u, v) => [b.x + u * b.w, b.y + b.d, b.z + b.h - v * b.h] },
  { n: [1, 0, 0], k: "right", v: (b) => [[b.x + b.w, b.y + b.d, b.z + b.h], [b.x + b.w, b.y, b.z + b.h], [b.x + b.w, b.y, b.z], [b.x + b.w, b.y + b.d, b.z]], m: (b, u, v) => [b.x + b.w, b.y + b.d - u * b.d, b.z + b.h - v * b.h] },
  { n: [0, -1, 0], k: "back", v: (b) => [[b.x + b.w, b.y, b.z + b.h], [b.x, b.y, b.z + b.h], [b.x, b.y, b.z], [b.x + b.w, b.y, b.z]], m: (b, u, v) => [b.x + b.w - u * b.w, b.y, b.z + b.h - v * b.h] },
  { n: [-1, 0, 0], k: "back2", v: (b) => [[b.x, b.y, b.z + b.h], [b.x, b.y + b.d, b.z + b.h], [b.x, b.y + b.d, b.z], [b.x, b.y, b.z]], m: (b, u, v) => [b.x, b.y + u * b.d, b.z + b.h - v * b.h] },
];

/** Kleur van een vlak uit zijn geroteerde normaal: top, links, rechts of een mix daartussen. */
function shade(m: Mat, fam: string, nrx: number, nz: number) {
  if (nz > 0.5) return matColor(m, fam, "top");
  const t = Math.max(0, Math.min(1, (nrx / 0.7071 + 1) / 2));
  if (t < 0.02) return matColor(m, fam, "left");
  if (t > 0.98) return matColor(m, fam, "right");
  return `color-mix(in oklab, ${matColor(m, fam, "left")} ${Math.round((1 - t) * 100)}%, ${matColor(m, fam, "right")})`;
}

export function drawBox(b: BoxPart, fam: string, c: Cam = DEFAULT_CAM): string {
  let out = "";
  for (const face of FACES) {
    const [nx, ny, nz] = face.n;
    const nrx = nx * c.ca - ny * c.sa;
    const nry = nx * c.sa + ny * c.ca;
    // Backface culling: vlakken die van de camera af wijzen worden niet getekend.
    if (nry * c.ce + nz * c.se <= 1e-4) continue;
    const pts = face.v(b).map((p) => project({ x: p[0], y: p[1], z: p[2] }, c));
    out += `<polygon points="${polygon(pts)}" fill="${shade(b.m, fam, nrx, nz)}" stroke="${EDGE}" stroke-width="${SW}" stroke-linejoin="round"/>`;
    const g = b.g && (face.k === "top" || face.k === "left" || face.k === "right") ? b.g[face.k] : null;
    if (g) out += glyphPaths(g, (u, v) => { const p = face.m(b, u, v); return project({ x: p[0], y: p[1], z: p[2] }, c); }, glyphInk(b.m, fam));
  }
  return out;
}

export function drawCyl(k: Extract<Part, { k: "cyl" }>, fam: string, c: Cam = DEFAULT_CAM): string {
  const N = 24;
  const top: Vec2[] = [];
  const bot: Vec2[] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const x = k.x + k.r * Math.cos(a);
    const y = k.y + k.r * Math.sin(a);
    top.push(project({ x, y, z: k.z + k.h }, c));
    bot.push(project({ x, y, z: k.z }, c));
  }
  // De wand als één omtrek: links het lichte, rechts het donkere materiaal.
  const body = hull(top.concat(bot));
  const cx = project({ x: k.x, y: k.y, z: k.z }, c).x;
  const rightPts = top.concat(bot).filter((p) => p.x >= cx - 0.01);
  let out = `<polygon points="${polygon(body)}" fill="${matColor(k.m, fam, "left")}" stroke="none"/>`;
  if (rightPts.length >= 3) out += `<polygon points="${polygon(hull(rightPts))}" fill="${matColor(k.m, fam, "right")}" stroke="none"/>`;
  out += `<polygon points="${polygon(body)}" fill="none" stroke="${EDGE}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  out += `<polygon points="${polygon(top)}" fill="${matColor(k.m, fam, "top")}" stroke="${EDGE}" stroke-width="${SW}"/>`;
  const g = k.g?.top;
  if (g) out += glyphPaths(g, (u, v) => project({ x: k.x - k.r + u * 2 * k.r, y: k.y - k.r + v * 2 * k.r, z: k.z + k.h }, c), glyphInk(k.m, fam));
  return out;
}

export function drawSph(k: Extract<Part, { k: "sph" }>, fam: string, c: Cam = DEFAULT_CAM): string {
  const p = project({ x: k.x, y: k.y, z: k.z }, c);
  const r = k.r * c.s;
  return `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(r)}" fill="${matColor(k.m, fam, "left")}" stroke="${EDGE}" stroke-width="${SW}"/><circle cx="${f(p.x - r * 0.22)}" cy="${f(p.y - r * 0.24)}" r="${f(r * 0.62)}" fill="${matColor(k.m, fam, "top")}"/>`;
}

export function drawGround(g: Extract<Part, { k: "ground" }>, fam: string, c: Cam = DEFAULT_CAM): string {
  const pts = [[g.x, g.y], [g.x + g.w, g.y], [g.x + g.w, g.y + g.d], [g.x, g.y + g.d]].map((p) => project({ x: p[0], y: p[1], z: g.z }, c));
  const ink = `var(--ink-${g.m === "fam" ? fam : g.m})`;
  return `<polygon points="${polygon(pts)}" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.3" stroke-dasharray="6 4"/>`;
}

export function drawPart(p: Part, fam: string, c: Cam = DEFAULT_CAM): string {
  switch (p.k) {
    case "box":
      return drawBox(p, fam, c);
    case "cyl":
      return drawCyl(p, fam, c);
    case "sph":
      return drawSph(p, fam, c);
    default:
      return drawGround(p, fam, c);
  }
}

/** Middelpunt van een onderdeel, voor dieptesortering. */
export function partCenter(p: Part): { x: number; y: number; z: number } {
  if (p.k === "sph") return { x: p.x, y: p.y, z: p.z };
  if (p.k === "box") return { x: p.x + p.w / 2, y: p.y + p.d / 2, z: p.z + p.h / 2 };
  if (p.k === "cyl") return { x: p.x, y: p.y, z: p.z + p.h / 2 };
  return { x: p.x + p.w / 2, y: p.y + p.d / 2, z: p.z };
}

/** Hoogte van de top van een onderdeel. */
export function partTop(p: Part): number {
  return p.k === "sph" ? p.z + p.r : p.k === "ground" ? p.z : p.z + p.h;
}

/**
 * Object in het diagramaanzicht: een kaart recht van voren in het materiaal van de familie,
 * met een smalle sokkel in de donkerdere tint eronder (diepte zonder perspectief), een rand
 * in inkt en het icoon van de soort in het midden. Een vloerzone blijft een gestippeld vlak.
 */
export function drawFlatNode(o: { cx: number; cy: number; w: number; h: number; fam: string; glyph: string | null; zone: boolean }): string {
  const x = o.cx - o.w / 2;
  const y = o.cy - o.h / 2;
  const box = (dy: number, fill: string, r: number) => `<rect x="${f(x)}" y="${f(y + dy)}" width="${f(o.w)}" height="${f(o.h)}" rx="${f(r)}" fill="${fill}" stroke="${EDGE}" stroke-width="${SW}"/>`;
  if (o.zone) {
    const ink = `var(--ink-${o.fam})`;
    return `<rect x="${f(x)}" y="${f(y)}" width="${f(o.w)}" height="${f(o.h)}" rx="8" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.3" stroke-dasharray="6 4"/>`;
  }
  const r = Math.min(8, Math.min(o.w, o.h) * 0.2);
  let out = box(3, matColor("fam", o.fam, "left"), r) + box(0, matColor("fam", o.fam, "top"), r);
  const side = Math.min(o.w, o.h);
  if (o.glyph && side >= 24) {
    const g = Math.min(side * 0.62, 40);
    out += glyphPaths(o.glyph, (u, v) => ({ x: o.cx - g / 2 + u * g, y: o.cy - g / 2 + v * g }), glyphInk("fam", o.fam), 1.35);
  }
  return out;
}

/** Icoon los, op een raster van 24 (voor pillen, legenda en de cursusboom). */
export function glyphSvg(name: string, size = 24, color = "currentColor"): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${glyphPaths(name, (u, v) => ({ x: 2 + u * 20, y: 2 + v * 20 }), color, 1.5)}</svg>`;
}

export function escape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
