import type { SceneDef, TimelineEvent } from "./types";

/**
 * Van podium naar diagram.
 *
 * De scènes zijn gecomponeerd voor het schuine (dimetrische) podium: wat op het scherm naast
 * elkaar moest staan, ligt in de ruimte op een diagonaal (x − y), wat onder elkaar moest staan
 * op de andere diagonaal (x + y). Het podium tekent nu recht van boven, als een stroomschema.
 * Deze stap draait de compositie één keer een kwartslag terug, zodat de opstelling van de
 * auteur blijft (links blijft links, boven blijft boven) en elke rij en kolom recht op het
 * raster valt. Verticaal krijgt het diagram iets meer lucht dan het schuine podium, omdat
 * een kaart recht van voren hoger is dan een blok in perspectief en het label eronder staat.
 *
 * Zuiver en idempotent: een scène die al omgezet is, komt ongewijzigd terug.
 */
const KX = Math.SQRT1_2;
const KY = Math.SQRT1_2 * 0.78;

const converted = new WeakSet<SceneDef>();
const cache = new WeakMap<SceneDef, SceneDef>();
const r2 = (n: number) => Math.round(n * 100) / 100;

export function toDiagramPoint(x: number, y: number): { x: number; y: number } {
  return { x: r2((x - y) * KX), y: r2((x + y) * KY) };
}

function moveEvent(e: TimelineEvent): TimelineEvent {
  if (e.action !== "move") return e;
  const p = toDiagramPoint(e.to.x, e.to.y);
  return { ...e, to: { ...e.to, x: p.x, y: p.y } };
}

export function toDiagram(scene: SceneDef): SceneDef {
  if (converted.has(scene)) return scene;
  const hit = cache.get(scene);
  if (hit) return hit;
  const out: SceneDef = {
    ...scene,
    objects: scene.objects.map((o) => ({ ...o, at: { ...o.at, ...toDiagramPoint(o.at.x, o.at.y) } })),
    steps: scene.steps.map((s) => ({
      ...s,
      timeline: s.timeline.map(moveEvent),
      choice: s.choice ? { ...s.choice, options: s.choice.options.map((o) => ({ ...o, timeline: o.timeline.map(moveEvent) })) } : undefined,
    })),
  };
  converted.add(out);
  cache.set(scene, out);
  return out;
}
