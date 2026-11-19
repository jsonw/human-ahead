/**
 * Isometrische projectie.
 *
 * De scène leeft in een vlak raster (x naar rechtsvoor, y naar rechtsachter,
 * z omhoog). Het scherm ziet dat vlak onder 30 graden, zodat blokken diepte
 * krijgen zonder perspectiefvertekening: twee objecten even groot blijven
 * even groot, waar ze ook staan. Dat houdt een uitleg eerlijk.
 */
export const TILE = 64;
const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);

export type Vec3 = { x: number; y: number; z: number };
export type Vec2 = { x: number; y: number };

export function project(p: Vec3): Vec2 {
  return {
    x: (p.x - p.y) * COS * TILE,
    y: (p.x + p.y) * SIN * TILE - p.z * TILE,
  };
}

/** Sorteersleutel voor diepte: wat verder naar achteren staat, tekent eerder. */
export function depthKey(p: Vec3) {
  return p.x + p.y + p.z * 0.001;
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
