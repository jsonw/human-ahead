import { ISO_CAM as C, bounds, depthKey, project } from "./iso";
import { footprint, footprintCorners, hueOf, primitiveMarkup } from "./primitives";
import { objectDefSchema, type ObjectDef } from "./types";

/**
 * Mini-scène: een paar objecten uit de bibliotheek als stilstaand SVG,
 * zonder labels of bediening. Voor kaarten, lege staten, het merk en het
 * OG-beeld: overal waar een beeld het onderwerp mag aanwijzen zonder
 * een heel podium te zijn. Dezelfde primitieven, dezelfde maten.
 */
export type MiniItem = {
  kind: string;
  /** Middelpunt van de footprint, in eenheden. */
  at: [number, number];
  hue?: ObjectDef["hue"];
  size?: number;
  /** Vervaagd (opacity 0,35): het object dat er nog niet is. */
  dim?: boolean;
  /** Met vloerring in de inkt van de familie: het object waar het om gaat. */
  active?: boolean;
};

export function miniScene(items: MiniItem[], padding = 10): { markup: string; viewBox: string; width: number; height: number } {
  const defs = items.map((it, i) => ({
    it,
    def: objectDefSchema.parse({ id: `m${i}`, kind: it.kind, at: { x: it.at[0], y: it.at[1] }, hue: it.hue, size: it.size }),
  }));
  const pts = defs.flatMap(({ def }) => {
    const c = footprintCorners(def, def.at, 0, C);
    return [...c.floor, ...c.top];
  });
  const b = bounds(pts, padding);
  const ordered = defs
    .map((d) => ({ ...d, key: depthKey({ x: d.def.at.x, y: d.def.at.y, z: 0 }, C) }))
    .sort((a, b2) => a.key - b2.key);
  const markup = ordered
    .map(({ it, def }) => {
      const p = project(def.at, C);
      const ring = it.active
        ? (() => {
            const [w, d] = footprint(def);
            const hw = w / 2 + 0.3;
            const hd = d / 2 + 0.3;
            const corners = [project({ x: -hw, y: -hd, z: 0 }, C), project({ x: hw, y: -hd, z: 0 }, C), project({ x: hw, y: hd, z: 0 }, C), project({ x: -hw, y: hd, z: 0 }, C)];
            return `<polygon points="${corners.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ")}" fill="var(--ink-${hueOf(def)})" fill-opacity="0.12" stroke="var(--ink-${hueOf(def)})" stroke-width="1.4" stroke-linejoin="round"/>`;
          })()
        : "";
      return `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"${it.dim ? ' opacity="0.35"' : ""}>${ring}${primitiveMarkup({ ...def, at: { x: 0, y: 0, z: 0 } }, C)}</g>`;
    })
    .join("");
  const width = b.maxX - b.minX;
  const height = b.maxY - b.minY;
  return { markup, viewBox: `${b.minX.toFixed(1)} ${b.minY.toFixed(1)} ${width.toFixed(1)} ${height.toFixed(1)}`, width, height };
}
