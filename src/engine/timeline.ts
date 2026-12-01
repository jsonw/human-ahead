import { lerp, progressAt } from "./easing";
import { bounds, isFlat } from "./iso";
import { placeLabels, type LabelInput } from "./labels";
import { footprintCorners, labelOf } from "./primitives";
import type { CameraState, ObjectState, SceneDef, SceneState, StepDef, TimelineEvent } from "./types";

/**
 * De tijdlijn is een zuivere functie: (scène, stap, tijd) → toestand.
 *
 * Dat is de belangrijkste ontwerpkeuze van de engine. Omdat de toestand op
 * elk moment uit de data wordt uitgerekend en nergens wordt "opgeteld", is
 * elke sprong deterministisch: naar het einde van stap 3 springen geeft
 * exact dezelfde scène als stap 3 helemaal afspelen. Pauzeren, teruggaan,
 * herhalen en snel klikken kunnen daardoor nooit een halve toestand
 * achterlaten.
 */

export function initialState(scene: SceneDef): SceneState {
  const objects: Record<string, ObjectState> = {};
  for (const o of scene.objects) {
    objects[o.id] = { x: o.at.x, y: o.at.y, z: o.at.z, opacity: o.visible ? 1 : 0, scale: 1, lift: 0, highlight: 0, pulse: 0, status: "idle" };
  }
  const connections: Record<string, { drawn: number; active: number }> = {};
  for (const c of scene.connections) connections[c.id] = { drawn: c.visible ? 1 : 0, active: 0 };
  return { objects, connections, particles: [], camera: null };
}

export function stepDuration(step: StepDef) {
  return eventsDuration(step.timeline);
}

function cloneState(s: SceneState): SceneState {
  const objects: Record<string, ObjectState> = {};
  for (const k in s.objects) objects[k] = { ...s.objects[k] };
  const connections: Record<string, { drawn: number; active: number }> = {};
  for (const k in s.connections) connections[k] = { ...s.connections[k] };
  return { objects, connections, particles: [], camera: s.camera ? { ...s.camera } : null };
}

/** Camerakader dat de genoemde objecten omvat, inclusief hun labels zoals de renderer ze plaatst. */
/**
 * Kader rond de objecten. `inset` is de extra ruimte boven (kijkwijzer) en onder (bedieningsbalk)
 * als die óver het podium liggen; met een gedokte balk en de kijkwijzer elders kan die weg.
 */
export function frameFor(scene: SceneDef, state: SceneState, ids: string[], padding: number, inset: { top: number; bottom: number } = { top: isFlat() ? 64 : 0, bottom: 56 }): CameraState {
  const b = extentOf(scene, state, ids, 34 * padding);
  // Onderaan extra ruimte voor de zwevende bedieningsbalk van het podium.
  const maxY = b.maxY + inset.bottom;
  // Diagram: bovenin ruimte voor de kijkwijzer, die linksboven over het podium ligt.
  const minY = b.minY - inset.top;
  const w = Math.max(b.maxX - b.minX, 240);
  return { cx: (b.minX + b.maxX) / 2, cy: (minY + maxY) / 2, w, h: maxY - minY };
}

/** De ruimte die objecten innemen (voet, top, label en badge), in scène-eenheden, met een marge. */
export function extentOf(scene: SceneDef, state: SceneState, ids: string[], pad = 0) {
  const items = ids.flatMap((id) => {
    const o = state.objects[id];
    const def = scene.objects.find((d) => d.id === id);
    return o && def ? [{ def, o, c: footprintCorners(def, o) }] : [];
  });
  const inputs: LabelInput[] = items.map(({ def, c }) => ({ id: def.id, floor: c.floor, top: c.top, text: (def.label ?? labelOf(def.kind)).toUpperCase(), sub: def.sub ?? null, priority: 1, solid: true }));
  const placed = placeLabels(inputs);
  const pts = items.flatMap(({ c }, i) => {
    // Hoekpunten van voet en top, het geplaatste label, en 16 px boven de top voor een badge.
    const highest = c.top.reduce((a, b) => (b.y < a.y ? b : a));
    const r = placed[i]?.rect;
    const label = r ? [{ x: r.x, y: r.y }, { x: r.x + r.w, y: r.y + r.h }] : [];
    return [...c.floor, ...c.top, ...label, { x: highest.x, y: highest.y - 16 }];
  });
  return bounds(pts, pad);
}

function applyEvent(scene: SceneDef, base: SceneState, out: SceneState, e: TimelineEvent, t: number, lastCamera: CameraState | null) {
  const p = progressAt(t, e.start, e.duration, e.easing);
  if (t < e.start && e.action !== "travel") return;

  switch (e.action) {
    case "enter": {
      const o = out.objects[e.target];
      if (!o) return;
      o.opacity = Math.max(o.opacity, p);
      const dz = e.from === "below" ? -0.6 : e.from === "above" ? 0.9 : 0;
      const dx = e.from === "left" ? -1 : e.from === "right" ? 1 : 0;
      o.lift = (1 - p) * dz;
      o.x = base.objects[e.target].x + (1 - p) * dx;
      o.scale = e.from === "scale" ? lerp(0.6, 1, p) : o.scale;
      return;
    }
    case "exit": {
      const o = out.objects[e.target];
      if (!o) return;
      o.opacity = Math.min(o.opacity, 1 - p);
      o.lift = p * 0.4;
      return;
    }
    case "move": {
      const o = out.objects[e.target];
      const b = base.objects[e.target];
      if (!o || !b) return;
      o.x = lerp(b.x, e.to.x, p);
      o.y = lerp(b.y, e.to.y, p);
      o.z = lerp(b.z, e.to.z, p);
      // Een object dat verplaatst wordt, komt heel licht van de grond.
      o.lift = Math.sin(p * Math.PI) * 0.25;
      return;
    }
    case "highlight": {
      const o = out.objects[e.target];
      if (!o) return;
      o.highlight = e.on ? Math.max(o.highlight, p) : Math.min(o.highlight, 1 - p);
      return;
    }
    case "pulse": {
      const o = out.objects[e.target];
      if (!o) return;
      o.pulse = Math.sin(p * Math.PI * 2) * 0.5 + 0.5;
      if (p >= 1) o.pulse = 0;
      return;
    }
    case "state": {
      const o = out.objects[e.target];
      if (!o) return;
      if (t >= e.start) o.status = e.state;
      return;
    }
    case "draw": {
      const c = out.connections[e.target];
      if (!c) return;
      c.drawn = Math.max(c.drawn, p);
      return;
    }
    case "undraw": {
      const c = out.connections[e.target];
      if (!c) return;
      c.drawn = Math.min(c.drawn, 1 - p);
      return;
    }
    case "travel": {
      const c = out.connections[e.target];
      if (!c) return;
      // Over een richting of een "hoort bij" reist niets, ook als oudere scènedata het vraagt.
      const kind = scene.connections.find((x) => x.id === e.target)?.kind;
      if (kind === "arrow" || kind === "dependency") return;
      for (let i = 0; i < e.count; i++) {
        const s0 = e.start + i * e.stagger;
        if (t < s0 || t > s0 + e.duration) continue;
        const pp = progressAt(t, s0, e.duration, e.easing);
        out.particles.push({ id: `${e.target}-${e.start}-${i}`, connection: e.target, progress: pp, tone: e.tone, direction: e.direction });
        c.active = 1;
      }
      return;
    }
    case "focus": {
      const target = frameFor(scene, out, e.on, e.padding);
      const from = lastCamera ?? target;
      out.camera = { cx: lerp(from.cx, target.cx, p), cy: lerp(from.cy, target.cy, p), w: lerp(from.w, target.w, p) };
      return;
    }
  }
}

/**
 * Eindtoestand van een stap: alle gebeurtenissen volledig afgespeeld. De
 * basis voor de volgende stap.
 */
export function endState(scene: SceneDef, stepIndex: number): SceneState {
  let state = initialState(scene);
  for (let i = 0; i <= stepIndex && i < scene.steps.length; i++) {
    state = evaluate(scene, i, state, Number.POSITIVE_INFINITY);
  }
  return state;
}

/** Toestand van stap `index` op tijd `t` (ms sinds het begin van de stap), vanuit de gegeven basis. */
export function evaluate(scene: SceneDef, index: number, base: SceneState, t: number): SceneState {
  const step = scene.steps[index];
  return evaluateEvents(scene, step?.timeline ?? [], base, t);
}

export function eventsDuration(events: TimelineEvent[]) {
  let end = 0;
  for (const e of events) end = Math.max(end, e.start + e.duration + (e.action === "travel" ? (e.count - 1) * e.stagger : 0));
  return end;
}

/** Toestand van een willekeurige gebeurtenissenlijst op tijd `t`, vanuit de gegeven basis. */
export function evaluateEvents(scene: SceneDef, events: TimelineEvent[], base: SceneState, t: number): SceneState {
  const out = cloneState(base);
  out.particles = [];
  const lastCamera = base.camera;
  for (const e of events) applyEvent(scene, base, out, e, t, lastCamera);
  if (!out.camera) {
    // Geen expliciete camera: kader alles wat zichtbaar is, zonder te bewegen.
    const visible = Object.keys(out.objects).filter((id) => out.objects[id].opacity > 0.01);
    out.camera = lastCamera ?? (visible.length ? frameFor(scene, out, visible, 1) : { cx: 0, cy: 0, w: 640 });
  }
  return out;
}

/**
 * Afspeelklok. Houdt alleen bij hoe ver een stap is; de toestand komt uit
 * `evaluate`. Snelheid, pauze en herhalen zijn daardoor triviaal en veilig.
 */
export class Clock {
  private startedAt = 0;
  private elapsedAtPause = 0;
  private running = false;
  rate = 1;

  constructor(private now: () => number = () => performance.now()) {}

  start(fromMs = 0) {
    this.elapsedAtPause = fromMs;
    this.startedAt = this.now();
    this.running = true;
  }

  pause() {
    if (!this.running) return;
    this.elapsedAtPause = this.elapsed();
    this.running = false;
  }

  resume() {
    if (this.running) return;
    this.startedAt = this.now();
    this.running = true;
  }

  /** Tempo wijzigen zonder te springen: de verstreken tijd tot nu blijft staan. */
  setRate(r: number) {
    this.elapsedAtPause = this.elapsed();
    this.startedAt = this.now();
    this.rate = r;
  }

  seek(ms: number) {
    this.elapsedAtPause = ms;
    this.startedAt = this.now();
  }

  elapsed() {
    return this.running ? this.elapsedAtPause + (this.now() - this.startedAt) * this.rate : this.elapsedAtPause;
  }

  get isRunning() {
    return this.running;
  }
}
