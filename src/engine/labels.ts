import type { Vec2 } from "./iso";

/**
 * Labelplaatsing met botsingscontrole — één zuivere functie, gedeeld door
 * de renderer (per frame) en de lay-outcontrole (in de tests), zodat wat
 * de test goedkeurt precies is wat de lezer ziet.
 *
 * Het label staat 18 px onder het laagste schermpunt van de footprint, in
 * mono-kapitalen. Past het daar niet, dan probeert het een vaste reeks
 * offsets; lukt dat niet, dan zonder ondertitel, en daarna zonder de
 * controle op andere objecten. Prioriteit: geselecteerd > fout/let op/
 * bezig/actief > gelukt > standaard > gedimd.
 */
export type Rect = { x: number; y: number; w: number; h: number };

export type LabelInput = {
  id: string;
  /** Schermhoeken van de footprint (vloer) en van de top. */
  floor: Vec2[];
  top: Vec2[];
  text: string;
  sub: string | null;
  priority: number;
  /** Telt mee als obstakel voor andere labels. */
  solid: boolean;
};

export type LabelPlacement = { id: string; x: number; y: number; rect: Rect; sub: string | null; moved: boolean; anchorX: number; anchorY: number; width: number; resolved: boolean };

const TRIES: [number, number][] = [[0, 0], [0, 14], [0, 28], [-0.6, 8], [0.6, 8], [0, 44], [-0.9, 22], [0.9, 22]];

export const labelWidth = (text: string) => text.length * 7.1 + 10;
export const subWidth = (sub: string) => sub.length * 5.9 + 8;

export function overlaps(a: Rect, b: Rect, m: number) {
  return a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
}

export function placeLabels(items: LabelInput[]): LabelPlacement[] {
  const placed: Rect[] = [];
  const bodies = items
    .filter((i) => i.solid)
    .map((i) => {
      const pts = i.floor.concat(i.top);
      const xs = pts.map((p) => p.x);
      const ys = pts.map((p) => p.y);
      const x = Math.min(...xs);
      const y = Math.min(...ys);
      const w = Math.max(...xs) - x;
      const h = Math.max(...ys) - y;
      return { id: i.id, r: { x: x + w * 0.12, y: y + h * 0.12, w: w * 0.76, h: h * 0.76 } };
    });
  const free = (r: Rect, self: string, withObjects: boolean) => !placed.some((q) => overlaps(r, q, 3)) && (!withObjects || !bodies.some((q) => q.id !== self && overlaps(r, q.r, 0)));

  const cands = items
    .filter((i) => i.text !== "")
    .map((i) => {
      const lowest = i.floor.reduce((a, b) => (b.y > a.y ? b : a));
      const cx = i.floor.reduce((s, q) => s + q.x, 0) / i.floor.length;
      return { i, x: cx, y: lowest.y + 18, ay: lowest.y + 3, w: labelWidth(i.text), sw: i.sub ? subWidth(i.sub) : 0 };
    })
    .sort((a, b) => b.i.priority - a.i.priority || a.y - b.y);

  const out: LabelPlacement[] = [];
  for (const c of cands) {
    let use: { x: number; y: number; r: Rect; sub: string | null; t: [number, number] } | null = null;
    for (let pass = 0; pass < 4 && !use; pass++) {
      const sub = pass < 2 ? c.i.sub : null;
      const withObjects = pass % 2 === 0;
      const w = Math.max(c.w, sub ? c.sw : 0);
      const h = sub ? 31 : 16;
      for (const t of TRIES) {
        const x = c.x + t[0] * w;
        const y = c.y + t[1];
        const r = { x: x - w / 2, y: y - 12, w, h };
        if (free(r, c.i.id, withObjects)) {
          use = { x, y, r, sub, t };
          break;
        }
      }
    }
    const resolved = use !== null;
    if (!use) use = { x: c.x, y: c.y, r: { x: c.x - c.w / 2, y: c.y - 12, w: c.w, h: 16 }, sub: null, t: [0, 0] };
    placed.push(use.r);
    out.push({ id: c.i.id, x: use.x, y: use.y, rect: use.r, sub: use.sub, moved: Math.abs(use.t[0]) > 0 || use.t[1] > 6, anchorX: c.x, anchorY: c.ay, width: c.w, resolved });
  }
  return out;
}
