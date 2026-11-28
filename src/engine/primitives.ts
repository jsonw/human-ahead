import { DEFAULT_CAM, UNIT, depthKey, isFlat, project, type Cam, type Vec2 } from "./iso";
import type { ObjectDef, PrimitiveKind } from "./types";
import { FAMILY_HUE, KIND_ALIASES, LIBRARY, type Family, type LibEntry, type Part } from "./visuals/library";
import { drawFlatNode, drawPart, partCenter, partTop } from "./visuals/shapes";

/**
 * Bouwstenen op het podium.
 *
 * Een object is een soort uit de bibliotheek (visuals/library.ts): een
 * footprint op het raster en een handvol onderdelen uit drie primitieven.
 * De kleur komt uit de familie van de soort, niet uit de les; een scène
 * mag `hue` alleen overschrijven waar kleur herkomst aangeeft. De naam
 * staat nooit in het object maar eronder, in mono-kapitalen (renderer).
 */

export function resolveKind(kind: string): string {
  return KIND_ALIASES[kind] ?? kind;
}

export function entryFor(kind: string): LibEntry {
  const e = LIBRARY[resolveKind(kind)];
  if (!e) throw new Error(`Onbekende soort op het podium: ${kind}`);
  return e;
}

export function familyOf(kind: string): Family {
  return entryFor(kind).fam;
}

/** Pigment van een object: familie, tenzij de scène een eigen pigment zet. */
export function hueOf(def: ObjectDef): string {
  return def.hue ?? FAMILY_HUE[familyOf(def.kind)];
}

/** Footprint in eenheden, geschaald met `size`. */
export function footprint(def: ObjectDef): [number, number] {
  const e = entryFor(def.kind);
  const [w, d] = def.footprint ?? e.fp;
  return [w * def.size, d * def.size];
}

/** Onderdelen van een object, relatief aan het middelpunt van de footprint (de scène zet `at` op dat punt). */
export function partsFor(def: ObjectDef): Part[] {
  const e = entryFor(def.kind);
  const [w, d] = footprint(def);
  const s = def.size;
  return e.build({ size: def.footprint ? [def.footprint[0] * s, def.footprint[1] * s] : undefined }).map((p) => {
    const q = { ...p } as Part;
    if (s !== 1) {
      q.x *= s;
      q.y *= s;
      q.z *= s;
      if ("w" in q) {
        q.w *= s;
        q.d *= s;
      }
      if ("h" in q) q.h *= s;
      if ("r" in q) q.r *= s;
    }
    q.x -= w / 2;
    q.y -= d / 2;
    return q;
  });
}

/** Hoogte van de top van een object in eenheden. */
export function topOf(def: ObjectDef): number {
  return Math.max(...partsFor(def).map(partTop));
}

/** Nederlandse standaardnaam per soort. */
export const KIND_LABEL: Record<string, string> = Object.fromEntries(Object.entries(LIBRARY).map(([k, e]) => [k, e.name]));
export function labelOf(kind: string): string {
  return entryFor(kind).name;
}

/** Hoogte van de top per soort (standaardmaat), voor camera en lay-out. */
export const KIND_HEIGHT: Record<string, number> = Object.fromEntries(
  Object.keys(LIBRARY).map((k) => [k, Math.max(...LIBRARY[k].build({}).map(partTop))]),
);

export const KIND_HUE: Record<string, string> = Object.fromEntries(Object.entries(LIBRARY).map(([k, e]) => [k, FAMILY_HUE[e.fam]]));

/**
 * Markup van één object op zijn startpositie (de renderer verschuift het
 * daarna alleen). Onderdelen worden op diepte gesorteerd; platte delen op
 * de vloer tekenen eerst.
 */
/** Soorten die als opslag (cilinder) getekend worden in de vlakke weergave. */
const STORE_KINDS = new Set(["database", "knowledge-base", "kb", "embedding", "archive"]);

export function primitiveMarkup(def: ObjectDef, c: Cam = DEFAULT_CAM): string {
  const fam = hueOf(def);
  const base = { x: def.at.x, y: def.at.y, z: def.at.z };
  const parts = partsFor(def).map((p) => ({ ...p, x: p.x + base.x, y: p.y + base.y, z: p.z + base.z }) as Part);
  if (isFlat(c)) {
    // Diagram: één kaart ter grootte van de footprint, met het icoon van de soort.
    const [w, d] = footprint(def);
    const p = project(base, c);
    const zone = parts.every((q) => q.k === "ground");
    return `<g data-part="body">${drawFlatNode({ cx: p.x, cy: p.y, w: w * UNIT, h: d * UNIT, fam, glyph: entryFor(def.kind).glyph, face: def.face, zone, family: STORE_KINDS.has(def.kind) ? "store" : entryFor(def.kind).fam })}</g>`;
  }
  const ordered = parts
    .map((p, i) => ({ p, i, lay: p.k === "ground" ? -2.5 : p.z < 0.01 && ("h" in p ? p.h : 0) <= 0.25 ? -1 : 0, dep: depthKey(partCenter(p), c) }))
    .sort((a, b) => a.lay - b.lay || a.dep - b.dep || a.i - b.i);
  return `<g data-part="body">${ordered.map(({ p }) => drawPart(p, fam, c)).join("")}</g>`;
}

/** Schermhoeken van de footprint op de vloer en op de top, voor camera, labels en ringen. */
export function footprintCorners(def: ObjectDef, pos: { x: number; y: number; z: number }, lift = 0, c: Cam = DEFAULT_CAM): { floor: Vec2[]; top: Vec2[] } {
  const [w, d] = footprint(def);
  const t = topOf(def);
  const corners = [
    [-w / 2, -d / 2],
    [w / 2, -d / 2],
    [w / 2, d / 2],
    [-w / 2, d / 2],
  ];
  return {
    floor: corners.map(([dx, dy]) => project({ x: pos.x + dx, y: pos.y + dy, z: pos.z + lift }, c)),
    top: corners.map(([dx, dy]) => project({ x: pos.x + dx, y: pos.y + dy, z: pos.z + lift + t }, c)),
  };
}

export type { PrimitiveKind };
