/**
 * Dimetrische projectie (2:1).
 *
 * De scène leeft op een vlak raster in eenheden (x naar rechtsvoor, y naar
 * rechtsachter, z omhoog). De camera kijkt onder azimut `az` en elevatie
 * `el` (standaard 45° en 30°); één eenheid is `UNIT` schermpixels. De
 * projectie is lineair: een verschuiving in de ruimte is een verschuiving
 * op het scherm, zodat een object één keer getekend en daarna alleen
 * verplaatst hoeft te worden. Twee objecten even groot blijven even groot,
 * waar ze ook staan. Dat houdt een uitleg eerlijk.
 */
export const UNIT = 24;
/** Alias voor oudere code die in "tegels" dacht. */
export const TILE = UNIT;

export type Vec3 = { x: number; y: number; z: number };
export type Vec2 = { x: number; y: number };
export type Cam = { ca: number; sa: number; se: number; ce: number; s: number };

export function makeCam(az = 45, el = 30, s = UNIT): Cam {
  const a = (az * Math.PI) / 180;
  const e = (el * Math.PI) / 180;
  return { ca: Math.cos(a), sa: Math.sin(a), se: Math.sin(e), ce: Math.cos(e), s };
}

export const DEFAULT_CAM = makeCam();

export function project(p: Vec3, c: Cam = DEFAULT_CAM): Vec2 {
  const rx = p.x * c.ca - p.y * c.sa;
  const ry = p.x * c.sa + p.y * c.ca;
  return { x: rx * c.s, y: (ry * c.se - p.z * c.ce) * c.s };
}

/** Sorteersleutel voor diepte: wat verder naar achteren staat, tekent eerder. */
export function depthKey(p: Vec3, c: Cam = DEFAULT_CAM) {
  return (p.x * c.sa + p.y * c.ca) * c.ce + p.z * c.se;
}

/** De vier hoeken van een vloertegel rond een punt, voor het tekenen van vlakken. */
export function tileCorners(center: Vec3, size = 1): Vec2[] {
  const h = size / 2;
  return [
    project({ x: center.x - h, y: center.y - h, z: center.z }),
    project({ x: center.x + h, y: center.y - h, z: center.z }),
    project({ x: center.x + h, y: center.y + h, z: center.z }),
    project({ x: center.x - h, y: center.y + h, z: center.z }),
  ];
}

export function polygon(points: Vec2[]) {
  return points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
}

/** Begrenzend kader op het scherm van een set punten, met marge in schermeenheden. */
export function bounds(points: Vec2[], pad = 0) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  if (!Number.isFinite(minX)) return { minX: -100, minY: -100, maxX: 100, maxY: 100 };
  return { minX: minX - pad, minY: minY - pad, maxX: maxX + pad, maxY: maxY + pad };
}

/** Convexe omtrek van schermpunten (voor cilinders en kubussen). */
export function hull(pts: Vec2[]): Vec2[] {
  const p = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
  const cross = (o: Vec2, a: Vec2, b: Vec2) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo: Vec2[] = [];
  const up: Vec2[] = [];
  for (const q of p) {
    while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
