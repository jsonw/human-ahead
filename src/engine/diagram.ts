import { labelWidth, subWidth } from "./labels";
import { UNIT } from "./iso";
import { footprint, labelOf } from "./primitives";
import type { ConnectionDef, ObjectDef, SceneDef, TimelineEvent } from "./types";

/**
 * Van podium naar diagram.
 *
 * De scènes zijn gecomponeerd voor het schuine (dimetrische) podium. Het podium tekent nu
 * recht van boven, als een stroomschema. Deze stap maakt van elke compositie een net diagram,
 * met vaste regels in plaats van met de hand:
 *
 *  1. Rechtzetten: de compositie draait een kwartslag terug, zodat wat op het schuine podium
 *     naast elkaar stond nu op één rij staat.
 *  2. Leesrichting: een stroom loopt van links naar rechts en van boven naar beneden. Loopt
 *     een scène netto de andere kant op, dan wordt hij gespiegeld.
 *  3. Raster: posities die bijna gelijk zijn, vallen in dezelfde kolom of rij. De volgorde
 *     van de auteur blijft (links blijft links, boven blijft boven); de afstanden worden
 *     gelijk en ruim genoeg voor blok, label en ondertitel.
 *  4. Blokken: één hoogte voor alle kaarten, de breedte volgt de soort binnen vaste grenzen.
 *  5. Lijnen: elke verbinding loopt haaks langs het raster (eerst horizontaal, dan verticaal),
 *     zodat een pijl via de zijkant vertrekt en van boven of opzij aankomt.
 *
 * Zuiver en idempotent: een scène die al omgezet is, komt ongewijzigd terug.
 */

/** Kaartmaten in eenheden (1 eenheid = 24 px). */
const CARD_H = 2.4;
const CARD_W_MIN = 2.4;
const CARD_W_MAX = 4.8;
/** Ruimte onder een kaart voor label en ondertitel, en de lucht tussen rijen en kolommen. */
const LABEL_BAND = 2.3;
const GAP_Y = 1.0;
const GAP_X = 1.0;
/** Twee posities die minder dan dit verschillen, horen in dezelfde kolom of rij. */
const SNAP = 0.9;

const converted = new WeakSet<SceneDef>();
const cache = new WeakMap<SceneDef, SceneDef>();
const r2 = (n: number) => Math.round(n * 100) / 100 || 0;

/** Alleen de draai (stap 1), voor tests en voor wie de oude compositie wil volgen. */
export function toDiagramPoint(x: number, y: number): { x: number; y: number } {
  return { x: r2((x - y) * Math.SQRT1_2), y: r2((x + y) * Math.SQRT1_2) };
}

/** Groepeer waarden die dicht bij elkaar liggen; geeft per waarde de index van zijn groep. */
function cluster(values: number[], tol: number): { index: (v: number) => number; count: number } {
  const sorted = Array.from(new Set(values.map(r2))).sort((a, b) => a - b);
  const groups: number[][] = [];
  for (const v of sorted) {
    const g = groups[groups.length - 1];
    if (g && v - g[g.length - 1] < tol) g.push(v);
    else groups.push([v]);
  }
  return {
    count: groups.length,
    index: (v: number) => {
      const x = r2(v);
      const i = groups.findIndex((g) => g.includes(x));
      return i >= 0 ? i : groups.reduce((best, g, j) => (Math.abs(g[0] - x) < Math.abs(groups[best][0] - x) ? j : best), 0);
    },
  };
}

function cardSize(o: ObjectDef): [number, number] {
  const [w] = footprint(o);
  return [Math.min(CARD_W_MAX, Math.max(CARD_W_MIN, w)), CARD_H];
}

/** Breedte in eenheden die een object met label (en ondertitel) op zijn rij inneemt. */
function bandWidth(o: ObjectDef, scene: SceneDef): number {
  const text = (o.label ?? labelOf(o.kind)).toUpperCase();
  const px = Math.max(cardSize(o)[0] * UNIT, labelWidth(text), o.sub ? subWidth(o.sub) : 0);
  return px / UNIT + (scene.subs === "all" ? 0.2 : 0);
}

export function toDiagram(scene: SceneDef): SceneDef {
  if (converted.has(scene) || scene.layout?.diagram) return scene;
  const hit = cache.get(scene);
  if (hit) return hit;

  // 1. Rechtzetten.
  const pos = new Map(scene.objects.map((o) => [o.id, toDiagramPoint(o.at.x, o.at.y)]));
  const moves: Array<{ x: number; y: number }> = [];
  const rotateMove = (e: TimelineEvent): TimelineEvent => {
    if (e.action !== "move") return e;
    const p = toDiagramPoint(e.to.x, e.to.y);
    moves.push(p);
    return { ...e, to: { ...e.to, ...p } };
  };
  let steps = scene.steps.map((s) => ({
    ...s,
    timeline: s.timeline.map(rotateMove),
    choice: s.choice ? { ...s.choice, options: s.choice.options.map((o) => ({ ...o, timeline: o.timeline.map(rotateMove) })) } : undefined,
  }));

  // 2. Leesrichting: netto stroom naar links of naar boven → spiegelen.
  // Waar het verhaal begint, telt het zwaarst: een lijn die in stap k voor het eerst getekend
  // wordt of waarover iets reist, weegt 1 / (1 + k). Zo staat het begin links of boven.
  const firstStep = new Map<string, number>();
  scene.steps.forEach((st, k) => {
    for (const e of st.timeline) if ((e.action === "draw" || e.action === "travel") && !firstStep.has(e.target)) firstStep.set(e.target, k);
  });
  let dx = 0;
  let dy = 0;
  for (const c of scene.connections) {
    if (c.kind === "dependency") continue;
    const a = pos.get(c.from);
    const b = pos.get(c.to);
    if (!a || !b) continue;
    const w = 1 / (1 + (firstStep.get(c.id) ?? scene.steps.length));
    dx += Math.sign(b.x - a.x) * w;
    dy += Math.sign(b.y - a.y) * w;
  }
  const flipX = dx < -0.05;
  const flipY = dy < -0.05 && Math.abs(dy) > Math.abs(dx);
  const flip = (p: { x: number; y: number }) => ({ x: flipX ? -p.x : p.x, y: flipY ? -p.y : p.y });
  for (const [id, p] of pos) pos.set(id, flip(p));
  for (let i = 0; i < moves.length; i++) moves[i] = flip(moves[i]);

  // 3. Raster. Twee objecten die niet mogen overlappen, mogen niet in dezelfde cel vallen.
  const allowed = new Set(scene.layout.allowOverlap.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));
  const xs = [...[...pos.values()].map((p) => p.x), ...moves.map((p) => p.x)];
  const ys = [...[...pos.values()].map((p) => p.y), ...moves.map((p) => p.y)];
  let cols = cluster(xs, SNAP);
  let rows = cluster(ys, SNAP);
  const clash = () => {
    const seen = new Map<string, string>();
    for (const [id, p] of pos) {
      const key = `${cols.index(p.x)},${rows.index(p.y)}`;
      const other = seen.get(key);
      if (other && !allowed.has(`${id}|${other}`)) return true;
      seen.set(key, id);
    }
    return false;
  };
  if (clash()) cols = cluster(xs, 0.05);
  if (clash()) rows = cluster(ys, 0.05);

  // Cellen per object; bewegingsdoelen houden hun eigen cel.
  const cell = new Map<string, { c: number; r: number }>();
  for (const [id, p] of pos) cell.set(id, { c: cols.index(p.x), r: rows.index(p.y) });
  const moveCells = moves.map((p) => ({ c: cols.index(p.x), r: rows.index(p.y) }));
  const occupied = (c: number, r: number, self: string) => [...cell].some(([id, q]) => id !== self && q.c === c && q.r === r && !allowed.has(`${id}|${self}`)) || moveCells.some((q) => q.c === c && q.r === r);

  // Ketens rechtzetten: staat het volgende blok van een stroom schuin naast zijn voorganger
  // (één rij lager of één kolom verder), dan komt het op dezelfde rij, anders in dezelfde kolom.
  const moved = new Set(scene.steps.flatMap((s) => [...s.timeline, ...(s.choice?.options.flatMap((o) => o.timeline) ?? [])]).filter((e) => e.action === "move").map((e) => e.target));
  for (let pass = 0; pass < 3; pass++) {
    let changed = false;
    for (const c of scene.connections) {
      if (c.kind === "dependency" || moved.has(c.to)) continue;
      const a = cell.get(c.from);
      const b = cell.get(c.to);
      if (!a || !b || a.c === b.c || a.r === b.r) continue;
      if (Math.abs(b.r - a.r) === 1 && b.c > a.c && !occupied(b.c, a.r, c.to)) {
        cell.set(c.to, { c: b.c, r: a.r });
        changed = true;
      } else if (b.r > a.r && !occupied(a.c, b.r, c.to)) {
        cell.set(c.to, { c: a.c, r: b.r });
        changed = true;
      }
    }
    if (!changed) break;
  }

  // Een vaste indeling van de auteur gaat voor alles wat hierboven is afgeleid.
  const grid = scene.layout.grid;
  if (grid) {
    for (const o of scene.objects) {
      const g = grid[o.id];
      if (!g) throw new Error(`${scene.id}: layout.grid mist ${o.id}`);
      cell.set(o.id, { c: g[0], r: g[1] });
    }
    moveCells.length = 0;
  }

  // Lege kolommen en rijen vallen weg.
  const usedC = Array.from(new Set([...[...cell.values()].map((q) => q.c), ...moveCells.map((q) => q.c)])).sort((x, y) => x - y);
  const usedR = Array.from(new Set([...[...cell.values()].map((q) => q.r), ...moveCells.map((q) => q.r)])).sort((x, y) => x - y);
  for (const [id, q] of cell) cell.set(id, { c: usedC.indexOf(q.c), r: usedR.indexOf(q.r) });
  const nCols = usedC.length;
  const nRows = usedR.length;
  const cellOf = (id: string) => cell.get(id)!;
  const colOfX = (x: number) => usedC.indexOf(cols.index(x));
  const rowOfY = (y: number) => usedR.indexOf(rows.index(y));

  // Rijen: gelijke stap van kaart + labelband + lucht.
  const rowY: number[] = [0];
  for (let r = 1; r < nRows; r++) rowY[r] = rowY[r - 1] + CARD_H + LABEL_BAND + GAP_Y;

  // Kolommen: zo dicht als kan, zonder dat blokken of labels op dezelfde rij elkaar raken,
  // en altijd ver genoeg dat een blok in de volgende kolom naast (niet onder) het vorige staat.
  const halfBand = (c: number, r: number) => Math.max(0, ...scene.objects.filter((o) => cellOf(o.id).c === c && cellOf(o.id).r === r).map((o) => bandWidth(o, scene) / 2));
  const halfCard = (c: number) => Math.max(CARD_W_MIN / 2, ...scene.objects.filter((o) => cellOf(o.id).c === c).map((o) => cardSize(o)[0] / 2));
  const colX: number[] = [0];
  for (let c = 1; c < nCols; c++) {
    let x = colX[c - 1] + halfCard(c - 1) + halfCard(c) + GAP_X * 0.6;
    for (let p = 0; p < c; p++)
      for (let r = 0; r < nRows; r++) {
        const a = halfBand(p, r);
        const b = halfBand(c, r);
        if (a > 0 && b > 0) x = Math.max(x, colX[p] + a + b + GAP_X * 0.5);
      }
    colX[c] = x;
  }
  const cx = (colX[0] + colX[colX.length - 1]) / 2;
  const cy = (rowY[0] + rowY[rowY.length - 1]) / 2;
  const snap = (p: { x: number; y: number }) => ({ x: r2(colX[colOfX(p.x)] - cx), y: r2(rowY[rowOfY(p.y)] - cy) });

  const objects = scene.objects.map((o) => {
    const q = cellOf(o.id);
    return { ...o, size: 1, footprint: cardSize(o), at: { ...o.at, x: r2(colX[q.c] - cx), y: r2(rowY[q.r] - cy) } };
  });
  const placeMove = (e: TimelineEvent): TimelineEvent => {
    if (e.action !== "move") return e;
    const p = snap(flip({ x: e.to.x, y: e.to.y }));
    return { ...e, to: { ...e.to, x: p.x, y: p.y } };
  };
  steps = steps.map((s) => ({
    ...s,
    timeline: s.timeline.map(placeMove),
    choice: s.choice ? { ...s.choice, options: s.choice.options.map((o) => ({ ...o, timeline: o.timeline.map(placeMove) })) } : undefined,
  }));

  // 5. Lijnen haaks langs het raster.
  const connections: ConnectionDef[] = scene.connections.map((c) => ({ ...c, shape: "route" }));

  const out: SceneDef = { ...scene, objects, connections, steps, layout: { ...scene.layout, diagram: true } };
  converted.add(out);
  cache.set(scene, out);
  return out;
}
