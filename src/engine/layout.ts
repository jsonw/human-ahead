import { TILE, project } from "./iso";
import { KIND_FAMILY, KIND_HEIGHT, KIND_LABEL, belowY, labelPlacement } from "./primitives";
import { METRICS } from "./visuals/shapes";
import type { SceneDef } from "./types";

/**
 * Lay-outcontrole voor scènes.
 *
 * Een scène is pas leesbaar als geen enkel label achter een ander object
 * valt en geen twee lichamen elkaar overlappen. Dat is in isometrie lastig
 * op het oog te schatten (een object "voor" een ander staat op het scherm
 * lager en overlapt dus met diens label), dus we rekenen het uit in
 * schermruimte. De unittests draaien dit voor elke scène; een nieuwe
 * scène die overlapt, faalt vóór iemand hem ziet.
 */

type Box = { x1: number; y1: number; x2: number; y2: number };

function intersects(a: Box, b: Box) {
  return a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2;
}

/** Halve breedte van het silhouet per familie, in schermeenheden. */
const HALF_W = { prism: METRICS.HALF, cylinder: METRICS.HALF * 0.62, sheet: METRICS.HALF * 0.9, figure: 16, crowd: METRICS.HALF * 0.95 } as const;
/** Onderkant van het silhouet onder de vloertegel. */
const BELOW = { prism: METRICS.RISE, cylinder: METRICS.RISE * 0.62, sheet: METRICS.RISE * 0.62, figure: METRICS.RISE * 0.4, crowd: METRICS.RISE * 0.72 } as const;

/** Schermkaders van lichaam en label van een object, op zijn startpositie. */
export function objectBoxes(scene: SceneDef, id: string): { body: Box; label: Box } | null {
  const def = scene.objects.find((o) => o.id === id);
  if (!def) return null;
  const fam = KIND_FAMILY[def.kind];
  const p = project({ x: def.at.x, y: def.at.y, z: def.at.z });
  const h = KIND_HEIGHT[def.kind] * TILE;
  const halfW = HALF_W[fam] * def.size;
  const body: Box = { x1: p.x - halfW, y1: p.y - h - 4, x2: p.x + halfW, y2: p.y + BELOW[fam] * def.size };
  const label = def.label ?? KIND_LABEL[def.kind];
  const top = p.y + belowY(def.kind) * def.size;
  if (labelPlacement(def.kind) === "inside") {
    // De naam staat in het blok; alleen een ondertitel neemt ruimte eronder.
    const w = (def.sub?.length ?? 0) * 6.4;
    return { body, label: def.sub ? { x1: p.x - w / 2, y1: top - 8, x2: p.x + w / 2, y2: top + 6 } : { x1: p.x, y1: p.y, x2: p.x, y2: p.y } };
  }
  const pillW = label.length * 6.7 + 30;
  const w = Math.max(pillW, (def.sub?.length ?? 0) * 6.4);
  return { body, label: { x1: p.x - w / 2, y1: top - 10, x2: p.x + w / 2, y2: top + 10 + (def.sub ? 24 : 0) } };
}

export type LayoutIssue = { a: string; b: string; kind: "body-body" | "label-body" | "label-label" };

/**
 * Alle overlappingen tussen objecten die tegelijk zichtbaar kunnen zijn.
 * Lichamen mogen elkaar licht raken (diepte hoort bij isometrie); labels
 * mogen nooit achter een lichaam of over een ander label vallen.
 */
export function layoutIssues(scene: SceneDef): LayoutIssue[] {
  const issues: LayoutIssue[] = [];
  const allowed = new Set(scene.layout.allowOverlap.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));
  const ids = scene.objects.map((o) => o.id);
  const boxes = new Map(ids.map((id) => [id, objectBoxes(scene, id)!]));
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      if (allowed.has(`${ids[i]}|${ids[j]}`)) continue;
      const a = boxes.get(ids[i])!;
      const b = boxes.get(ids[j])!;
      // Lichamen: pas een probleem als ze meer dan een randje delen.
      const bodyA = shrink(a.body, 12);
      const bodyB = shrink(b.body, 12);
      if (intersects(bodyA, bodyB)) issues.push({ a: ids[i], b: ids[j], kind: "body-body" });
      if (intersects(a.label, b.body)) issues.push({ a: ids[i], b: ids[j], kind: "label-body" });
      if (intersects(b.label, a.body)) issues.push({ a: ids[j], b: ids[i], kind: "label-body" });
      if (intersects(a.label, b.label)) issues.push({ a: ids[i], b: ids[j], kind: "label-label" });
    }
  }
  return issues;
}

function shrink(b: Box, by: number): Box {
  return { x1: b.x1 + by, y1: b.y1 + by, x2: b.x2 - by, y2: b.y2 - by };
}
