import { TILE, polygon, project, type Vec2 } from "../iso";

/**
 * Vormen van de visuele bibliotheek.
 *
 * Elke vorm is een pure functie die SVG-markup oplevert rond de oorsprong
 * (het hart van de vloertegel). Ze delen dezelfde regels: een donkere
 * omlijning, licht van linksboven (top het lichtst), een zachte schaduw op
 * de vloer, en afgeronde hoeken. Kleur komt uit verlopen in <defs> per
 * pigment (zie defs.ts), zodat een vorm met één id van pigment wisselt.
 *
 * Maten in schermeenheden: één tegel is 2·cos30°·TILE ≈ 111 breed en
 * TILE hoog; één eenheid hoogte (z) is TILE.
 */

export const OUTLINE = "var(--edge)";
export const INK = "var(--fg)";

const W = 2 * Math.cos(Math.PI / 6) * TILE; // 110.85
const HALF = W / 2;
const RISE = TILE / 2; // halve tegelhoogte: 32

/** Zachte schaduw op de vloer: een ellips met radiaal verloop. Geen filter, dus goedkoop per frame. */
export function shadow(rx: number, ry: number, cx = 0, cy = 0) {
  return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#hv-shadow)"/>`;
}

/** Pad met afgeronde hoeken door een reeks punten (gesloten). */
export function roundedPath(points: Vec2[], r: number): string {
  const n = points.length;
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const cur = points[i];
    const next = points[(i + 1) % n];
    const inV = unit(cur, prev);
    const outV = unit(cur, next);
    const rr = Math.min(r, dist(cur, prev) / 2, dist(cur, next) / 2);
    const a = { x: cur.x + inV.x * rr, y: cur.y + inV.y * rr };
    const b = { x: cur.x + outV.x * rr, y: cur.y + outV.y * rr };
    parts.push(`${i === 0 ? "M" : "L"}${f(a.x)},${f(a.y)} Q${f(cur.x)},${f(cur.y)} ${f(b.x)},${f(b.y)}`);
  }
  return parts.join(" ") + " Z";
}

function unit(from: Vec2, to: Vec2): Vec2 {
  const d = dist(from, to) || 1;
  return { x: (to.x - from.x) / d, y: (to.y - from.y) / d };
}
function dist(a: Vec2, b: Vec2) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
function f(n: number) {
  return n.toFixed(2);
}

/**
 * Zeshoekig prisma: een blok van één tegel groot en `h` hoog. Het silhouet
 * is een zeshoek; het bovenvlak een ruit. Icoon en naam gaan in het blok.
 */
export function prism(hue: string, h = 0.44, w = 1, icon = "", label: string[] = [], radius = 8) {
  const hw = w / 2;
  const c = (x: number, y: number, z: number) => project({ x, y, z });
  const B = c(-hw, -hw, h);
  const R = c(hw, -hw, h);
  const F = c(hw, hw, h);
  const L = c(-hw, hw, h);
  const R0 = c(hw, -hw, 0);
  const F0 = c(hw, hw, 0);
  const L0 = c(-hw, hw, 0);
  const hex = roundedPath([B, R, R0, F0, L0, L], radius);
  const top = roundedPath([B, R, F, L], radius);
  const right = polygon([R, F, F0, R0]);
  const inset = 0.78;
  const sheen = roundedPath(
    [B, R, F, L].map((p) => ({ x: p.x * inset, y: (p.y - F.y) * inset + F.y - (F.y - B.y) * 0.1 })),
    radius,
  );
  const edge = `M${f(L.x)},${f(L.y)} L${f(F.x - 6)},${f(F.y - 3.5)} Q${f(F.x)},${f(F.y)} ${f(F.x + 6)},${f(F.y - 3.5)} L${f(R.x)},${f(R.y)}`;
  const iconY = -h * TILE;
  const labelY = F.y + (F0.y - F.y) / 2;
  const text = textLines(label, 0, labelY, label.length > 1 ? 11.5 : 12.5);
  return `
    ${shadow(HALF * 1.05, RISE * 0.62, 0, RISE * 0.55)}
    <path d="${hex}" fill="url(#hv-side-${hue})"/>
    <polygon points="${right}" fill="${OUTLINE}" opacity="0.07"/>
    <path d="${top}" fill="url(#hv-top-${hue})"/>
    <path d="${sheen}" fill="#fff" opacity="0.16"/>
    <path d="${edge}" fill="none" stroke="#fff" stroke-width="1.6" transform="translate(0 1.4)" opacity="0.9"/>
    <path d="${edge}" fill="none" stroke="${OUTLINE}" stroke-width="1.6" transform="translate(0 3.2)" opacity="0.45"/>
    <path d="${hex}" fill="none" stroke="${OUTLINE}" stroke-width="1.8" stroke-linejoin="round"/>
    ${icon ? `<g transform="translate(0 ${f(iconY)}) scale(1)">${icon}</g>` : ""}
    ${text}`;
}

/** Cilinder (database, kennisbank) met icoon op de wand. */
export function cylinder(hue: string, h = 0.6, icon = "") {
  const rx = HALF * 0.62;
  const ry = rx * 0.5;
  const top = -h * TILE;
  const body = `M${f(-rx)},${f(top)} V0 A${f(rx)},${f(ry)} 0 0 0 ${f(rx)},0 V${f(top)} Z`;
  return `
    ${shadow(rx * 1.35, ry * 1.4, 0, 4)}
    <path d="${body}" fill="url(#hv-side-${hue})"/>
    <path d="${body}" fill="url(#hv-sheen)"/>
    <ellipse cx="0" cy="${f(top)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#hv-top-${hue})"/>
    <path d="M${f(-rx + 3)},${f(top + 2.5)} A${f(rx - 3)},${f(ry - 2)} 0 0 0 ${f(rx - 3)},${f(top + 2.5)}" fill="none" stroke="#fff" stroke-width="1.4" opacity="0.9"/>
    <path d="M${f(-rx)},${f(top)} V0 A${f(rx)},${f(ry)} 0 0 0 ${f(rx)},0 V${f(top)}" fill="none" stroke="${OUTLINE}" stroke-width="1.8"/>
    <ellipse cx="0" cy="${f(top)}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="${OUTLINE}" stroke-width="1.8"/>
    ${icon ? `<g transform="translate(0 ${f(top / 2 + ry * 0.6)}) scale(0.8)">${icon}</g>` : ""}`;
}

/** Stapel vellen: document, e-mail, spreadsheet. Plat, met icoon op het bovenste vel. */
export function sheetStack(hue: string, icon = "") {
  const c = (x: number, y: number, z: number) => project({ x, y, z });
  const layer = (z: number, s: number) => roundedPath([c(-s, -s * 0.72, z), c(s, -s * 0.72, z), c(s, s * 0.72, z), c(-s, s * 0.72, z)], 6);
  const left = (z: number, s: number) => polygon([c(-s, s * 0.72, 0), c(-s, s * 0.72, z), c(s, s * 0.72, z), c(s, s * 0.72, 0)]);
  const right = (z: number, s: number) => polygon([c(s, s * 0.72, 0), c(s, s * 0.72, z), c(s, -s * 0.72, z), c(s, -s * 0.72, 0)]);
  const z = 0.16;
  const s = 0.42;
  return `
    ${shadow(HALF * 0.95, RISE * 0.6, 0, 8)}
    <polygon points="${left(z, s)}" fill="url(#hv-side-${hue})" stroke="${OUTLINE}" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="${right(z, s)}" fill="url(#hv-side-${hue})" stroke="${OUTLINE}" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="${right(z, s)}" fill="${OUTLINE}" opacity="0.08"/>
    <path d="${layer(z, s)}" fill="url(#hv-top-${hue})" stroke="${OUTLINE}" stroke-width="1.6"/>
    <path d="${layer(z + 0.02, s * 0.86)}" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.7"/>
    ${icon ? `<g transform="translate(0 ${f(-z * TILE - 2)}) scale(0.85)">${icon}</g>` : ""}`;
}

/** Eén mens: hoofd en romp in het pigment, op een rond plateau. */
export function figure(hue: string, badge = "") {
  return `
    ${shadow(HALF * 0.55, RISE * 0.55, 0, 4)}
    <ellipse cx="0" cy="0" rx="${f(HALF * 0.4)}" ry="${f(RISE * 0.4)}" fill="url(#hv-top-${hue})" stroke="${OUTLINE}" stroke-width="1.6"/>
    <path d="M-13,-6 a13,13 0 0 1 26,0 v-24 a4,4 0 0 0 -4,-4 h-18 a4,4 0 0 0 -4,4 Z" fill="url(#hv-side-${hue})" stroke="${OUTLINE}" stroke-width="1.8" stroke-linejoin="round" transform="translate(0 -2)"/>
    <circle cx="0" cy="-46" r="10" fill="url(#hv-top-${hue})" stroke="${OUTLINE}" stroke-width="1.8"/>
    <circle cx="-3.5" cy="-49" r="3.5" fill="#fff" opacity="0.5"/>
    ${badge}`;
}

/** Menigte: twaalf kleine figuren op een plateau, in afwisselende pigmenten. */
export function crowd(hue: string) {
  const c = (x: number, y: number, z: number) => project({ x, y, z });
  const s = 1.0;
  const d = 0.78;
  const plate = roundedPath([c(-s, -d, 0.1), c(s, -d, 0.1), c(s, d, 0.1), c(-s, d, 0.1)], 10);
  const plateLeft = polygon([c(-s, d, 0), c(-s, d, 0.1), c(s, d, 0.1), c(s, d, 0)]);
  const plateRight = polygon([c(s, d, 0), c(s, d, 0.1), c(s, -d, 0.1), c(s, -d, 0)]);
  const hues = ["sky", "mint", "peach", "lavender", "lemon", "rose"];
  const people: string[] = [];
  let k = 0;
  for (let row = -1; row <= 1; row++) {
    for (let col = -1.5; col <= 1.5; col += 1) {
      const p = c(col * 0.36 + 0.08, row * 0.36 + 0.12, 0.1);
      const hh = hues[(k++ + hues.indexOf(hue)) % hues.length];
      people.push({ y: p.y, m: mini(p.x, p.y, hh) } as never);
    }
  }
  const sorted = (people as unknown as Array<{ y: number; m: string }>).sort((a, b) => a.y - b.y).map((x) => x.m);
  return `
    ${shadow(HALF * 1.25, RISE * 0.95, 0, 10)}
    <polygon points="${plateLeft}" fill="url(#hv-side-neutral)" stroke="${OUTLINE}" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="${plateRight}" fill="url(#hv-side-neutral)" stroke="${OUTLINE}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="${plate}" fill="url(#hv-top-neutral)" stroke="${OUTLINE}" stroke-width="1.6"/>
    ${sorted.join("")}`;
}

function mini(x: number, y: number, hue: string) {
  return `<g transform="translate(${f(x)} ${f(y)})">
    <path d="M-5.5,-2 a5.5,5.5 0 0 1 11,0 v-10 a2.5,2.5 0 0 0 -2.5,-2.5 h-6 a2.5,2.5 0 0 0 -2.5,2.5 Z" fill="url(#hv-side-${hue})" stroke="${OUTLINE}" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="0" cy="-19" r="4.6" fill="url(#hv-top-${hue})" stroke="${OUTLINE}" stroke-width="1.2"/>
  </g>`;
}

/** Label-pil: afgeronde rechthoek met icoon en naam, op papier. */
export function pill(label: string, icon = "", x = 0, y = 0, anchor: "middle" | "start" = "middle") {
  const w = label.length * 6.7 + (icon ? 30 : 16);
  const h = 20;
  const left = anchor === "middle" ? x - w / 2 : x;
  return `<g data-part="pill" transform="translate(${f(left)} ${f(y - h / 2)})">
    <rect x="0" y="0" width="${f(w)}" height="${h}" rx="7" fill="var(--bg-elevated)" stroke="${OUTLINE}" stroke-width="1.5"/>
    ${icon ? `<g transform="translate(13 10) scale(0.52)">${icon}</g>` : ""}
    <text x="${f(icon ? 24 : 8)}" y="14" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="${INK}">${escape(label)}</text>
  </g>`;
}

/** Tekstregels gecentreerd rond (x, y). */
export function textLines(lines: string[], x: number, y: number, size: number, weight = 700, family = "var(--font-sans)", fill = INK) {
  if (lines.length === 0) return "";
  const lh = size * 1.15;
  const startY = y - ((lines.length - 1) * lh) / 2 + size * 0.36;
  return lines
    .map((l, i) => `<text x="${f(x)}" y="${f(startY + i * lh)}" text-anchor="middle" font-size="${size}" font-weight="${weight}" font-family="${family}" fill="${fill}">${escape(l)}</text>`)
    .join("");
}

/** Splits een naam in hooguit twee regels als hij niet in een blok past. */
export function splitLabel(label: string, max = 11): string[] {
  if (label.length <= max) return [label];
  const words = label.split(" ");
  if (words.length === 1) return [label];
  let best = [label];
  let bestScore = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const score = Math.max(a.length, b.length);
    if (score < bestScore) {
      bestScore = score;
      best = [a, b];
    }
  }
  return best;
}

export function escape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const METRICS = { W, HALF, RISE };
