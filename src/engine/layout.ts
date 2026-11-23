import { placeLabels, overlaps, type LabelInput } from "./labels";
import { footprintCorners, labelOf } from "./primitives";
import type { SceneDef } from "./types";

/**
 * Lay-outcontrole voor scènes.
 *
 * Een scène is pas leesbaar als geen twee lichamen elkaar overlappen en
 * elk label onder zijn object past zonder een ander object te raken. Dat
 * is in dimetrie lastig op het oog te schatten (een object "voor" een
 * ander staat op het scherm lager en overlapt dus met diens label), dus we
 * rekenen het uit in schermruimte, met de maten van de bibliotheek. De
 * unittests draaien dit voor elke scène; een nieuwe scène die overlapt,
 * faalt vóór iemand hem ziet.
 */

type Box = { x1: number; y1: number; x2: number; y2: number };

function intersects(a: Box, b: Box) {
  return a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2;
}

/** Schermkaders van lichaam en label van een object, op zijn startpositie. */
export function objectBoxes(scene: SceneDef, id: string): { body: Box; label: Box } | null {
  const def = scene.objects.find((o) => o.id === id);
  if (!def) return null;
  const { floor, top } = footprintCorners(def, def.at);
  const pts = floor.concat(top);
  const body: Box = { x1: Math.min(...pts.map((p) => p.x)), y1: Math.min(...pts.map((p) => p.y)), x2: Math.max(...pts.map((p) => p.x)), y2: Math.max(...pts.map((p) => p.y)) };
  const lowest = floor.reduce((a, b) => (b.y > a.y ? b : a));
  const cx = floor.reduce((s, q) => s + q.x, 0) / 4;
  const text = (def.label ?? labelOf(def.kind)).toUpperCase();
  const w = Math.max(text.length * 7.1 + 10, (def.sub?.length ?? 0) * 5.9 + 8);
  const h = def.sub ? 31 : 16;
  return { body, label: { x1: cx - w / 2, y1: lowest.y + 6, x2: cx + w / 2, y2: lowest.y + 6 + h } };
}

export type LayoutIssue = { a: string; b: string; kind: "body-body" | "label-body" | "label-label" };

/**
 * Alle overlappingen die de lezer te zien krijgt: lichamen die meer dan een
 * randje delen, en labels die ook na de botsingscontrole nog een ander
 * label of lichaam raken. Labels die netjes uitwijken tellen niet.
 */
export function layoutIssues(scene: SceneDef): LayoutIssue[] {
  const issues: LayoutIssue[] = [];
  const allowed = new Set(scene.layout.allowOverlap.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));
  const ids = scene.objects.map((o) => o.id);
  const boxes = new Map(ids.map((id) => [id, objectBoxes(scene, id)!]));
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      if (allowed.has(`${ids[i]}|${ids[j]}`)) continue;
      if (intersects(shrink(boxes.get(ids[i])!.body, 10), shrink(boxes.get(ids[j])!.body, 10))) issues.push({ a: ids[i], b: ids[j], kind: "body-body" });
    }
  }
  // Labels zoals de renderer ze plaatst, met alle objecten zichtbaar en zonder ondertitel (standaardtoestand).
  const inputs: LabelInput[] = scene.objects.map((o) => {
    const c = footprintCorners(o, o.at);
    return { id: o.id, floor: c.floor, top: c.top, text: (o.label ?? labelOf(o.kind)).toUpperCase(), sub: null, priority: 1, solid: true };
  });
  const placed = placeLabels(inputs);
  const bodyRects = new Map(
    scene.objects.map((o) => {
      const c = footprintCorners(o, o.at);
      const pts = c.floor.concat(c.top);
      const x = Math.min(...pts.map((p) => p.x));
      const y = Math.min(...pts.map((p) => p.y));
      const w = Math.max(...pts.map((p) => p.x)) - x;
      const h = Math.max(...pts.map((p) => p.y)) - y;
      return [o.id, { x: x + w * 0.12, y: y + h * 0.12, w: w * 0.76, h: h * 0.76 }];
    }),
  );
  for (const p of placed) {
    for (const [id, r] of bodyRects) {
      if (id !== p.id && !allowed.has(`${p.id}|${id}`) && overlaps(p.rect, r, 0)) issues.push({ a: p.id, b: id, kind: "label-body" });
    }
  }
  for (let i = 0; i < placed.length; i++) {
    for (let j = i + 1; j < placed.length; j++) {
      if (allowed.has(`${placed[i].id}|${placed[j].id}`)) continue;
      if (overlaps(placed[i].rect, placed[j].rect, 0)) issues.push({ a: placed[i].id, b: placed[j].id, kind: "label-label" });
    }
  }
  return issues;
}

function shrink(b: Box, by: number): Box {
  return { x1: b.x1 + by, y1: b.y1 + by, x2: b.x2 - by, y2: b.y2 - by };
}
