import type { WpBeat, WpVerb } from "./types";

/** Momenten zoals de evaluatie ze nodig heeft: werkwoorden en eventueel een opdracht. */
type Beatish = Pick<WpBeat, "do"> & { wait?: WpBeat["wait"] };
/** Gemaakte keuzes: per moment (index in de reeks) de gekozen optie. */
export type WpPicks = Record<number, number>;

/** De werkwoorden van een moment, met het gevolg van de gemaakte keuze erachter. */
function verbsOf(beats: Beatish[], i: number, picks: WpPicks): WpVerb[] {
  const b = beats[i];
  if (!b) return [];
  const w = b.wait;
  const k = picks[i];
  if (w?.kind === "pick" && k !== undefined && w.options[k]) return [...b.do, ...w.options[k].do];
  return b.do;
}

/**
 * Werkplek als zuivere functie (01-12-2026). Elk werkwoord wordt een paar benoemde parameters die
 * van een beginwaarde naar een eindwaarde tweenen. De toestand bij het begin van een moment is de
 * eindtoestand van alle eerdere momenten; daardoor is springen deterministisch.
 *
 * Parameters:
 *   people            de werkplek (0..1)
 *   show:doc          een document (0..1)
 *   carry:doc:i       het gegeven onderweg naar veld i (0..1)
 *   write:doc:i       veld i getypt (0..1)
 *   write:doc         een antwoord: hoe vaak getypt (0..9, fractie = bezig)
 *   scan:a            de leesband over a en zijn partner (0..4 regels)
 *   mark:doc:i        markering op regel i (0, 1 in orde, 2 let op, 3 fout)
 *   stack:doc         zichtbare berichten (0..4)
 *   week              de meetweek (0..5 dagen)
 */
export type WpParams = Record<string, number>;
type Act = { p: string; to: number; dur: number; at: number };

/** Duur per werkwoord in ms (10-bewegingsregie). */
export const WP_DUR = { people: 900, show: 700, carry: 760, write: 520, reply: 1200, scanRow: 800, mark: 500, stackRow: 600, count: 5000 } as const;

/** De bewegingen van één werkwoord, vanaf `start`, gegeven de toestand ervoor. */
function verbActs(v: WpVerb, base: WpParams, start: number): Act[] {
  switch (v.v) {
    case "people":
      return [{ p: "people", to: 1, dur: WP_DUR.people, at: start }];
    case "show":
      return [{ p: `show:${v.doc}`, to: 1, dur: WP_DUR.show, at: start }];
    case "carry":
      return [
        { p: `carry:${v.to}`, to: 1, dur: WP_DUR.carry, at: start },
        { p: `write:${v.to}`, to: 1, dur: WP_DUR.write, at: start + WP_DUR.carry - 60 },
      ];
    case "write": {
      if (v.target.includes(":")) return [{ p: `write:${v.target}`, to: 1, dur: WP_DUR.write, at: start }];
      const from = base[`write:${v.target}`] ?? 0;
      return [{ p: `write:${v.target}`, to: v.to, dur: Math.max(WP_DUR.reply, (v.to - from) * 800), at: start }];
    }
    case "scan": {
      const from = base[`scan:${v.a}`] ?? 0;
      return [{ p: `scan:${v.a}`, to: v.to, dur: Math.max(1, v.to - from) * WP_DUR.scanRow, at: start }];
    }
    case "mark":
      return [{ p: `mark:${v.target}`, to: MARK_LEVEL[v.tone], dur: WP_DUR.mark, at: start }];
    case "stack": {
      const from = base[`stack:${v.doc}`] ?? 0;
      return [{ p: `stack:${v.doc}`, to: v.to, dur: Math.max(1, v.to - from) * WP_DUR.stackRow, at: start }];
    }
    case "count":
      return [{ p: "week", to: 5, dur: WP_DUR.count, at: start }];
  }
}

/** Alle bewegingen van een moment. Zonder `at` volgen de werkwoorden elkaar op: één handeling tegelijk. */
export function beatActs(beat: { do: WpVerb[] }, base: WpParams): Act[] {
  const acts: Act[] = [];
  let cursor = 0;
  const running = { ...base };
  for (const v of beat.do) {
    const own = verbActs(v, running, v.at ?? cursor);
    acts.push(...own);
    const end = own.reduce((m, a) => Math.max(m, a.at + a.dur), 0);
    if (v.at === undefined) cursor = end;
    for (const a of own) running[a.p] = a.to;
  }
  return acts;
}

export function actsDuration(acts: Act[]) {
  return acts.reduce((m, a) => Math.max(m, a.at + a.dur), 0);
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function apply(base: WpParams, acts: Act[], t: number): WpParams {
  const out = { ...base };
  for (const a of acts) {
    if (t < a.at) continue;
    const from = out[a.p] ?? 0;
    const k = Math.min(1, Math.max(0, (t - a.at) / a.dur));
    // Meerdere bewegingen op dezelfde parameter: de latere begint waar de vorige eindigt.
    out[a.p] = from + (a.to - from) * ease(k);
  }
  return out;
}

/** De toestand bij het begin van moment `index`: alle eerdere momenten (met hun keuzes) op hun eindwaarde. */
export function paramsBefore(beats: Beatish[], index: number, picks: WpPicks = {}): WpParams {
  let p: WpParams = {};
  for (let i = 0; i < index && i < beats.length; i++) {
    for (const a of beatActs({ do: verbsOf(beats, i, picks) }, p)) p[a.p] = a.to;
    p = { ...p };
  }
  return p;
}

/** De toestand op tijd `t` (ms) binnen moment `index`. Zuiver en deterministisch. */
export function wpEvaluate(beats: Beatish[], index: number, t: number, picks: WpPicks = {}): WpParams {
  const base = paramsBefore(beats, index, picks);
  if (!beats[index]) return base;
  return apply(base, beatActs({ do: verbsOf(beats, index, picks) }, base), t);
}

/** Hoe lang de beweging van moment `index` duurt (met het gevolg van een gemaakte keuze). */
export function wpBeatDuration(beats: Beatish[], index: number, picks: WpPicks = {}) {
  if (!beats[index]) return 0;
  return actsDuration(beatActs({ do: verbsOf(beats, index, picks) }, paramsBefore(beats, index, picks)));
}

/** Hoe lang de werkwoorden van het moment zelf duren, zonder gevolg: daar begint het gevolg van een keuze. */
export function wpOwnDuration(beats: Beatish[], index: number, picks: WpPicks = {}) {
  const b = beats[index];
  if (!b) return 0;
  return actsDuration(beatActs({ do: b.do }, paramsBefore(beats, index, picks)));
}

/** Vaste gegevens over de hele reeks: waar elk gegeven vandaan komt en welke markering een regel krijgt. */
export function wpMeta(beats: Beatish[]) {
  const carryFrom: Record<string, string> = {};
  const marks: Record<string, true> = {};
  const notes: Record<string, Array<{ text: string; tone: "ok" | "warn" | "error"; ref: string }>> = {};
  const scanPair: Record<string, string> = {};
  // Ook de gevolgen van keuzes: een markering die alleen bij "versturen" hoort, staat er ook in.
  const all = beats.flatMap((b) => [...b.do, ...(b.wait?.kind === "pick" ? b.wait.options.flatMap((o) => o.do) : [])]);
  for (const v of all) {
    if (v.v === "carry") carryFrom[v.to] = v.from;
    if (v.v === "mark") {
      marks[v.target] = true;
      if (v.note) (notes[v.target.split(":")[0]] ??= []).push({ text: v.note, tone: v.tone, ref: v.target });
    }
    if (v.v === "scan") {
      scanPair[v.a] = v.b;
      scanPair[v.b] = v.a;
    }
  }
  return { carryFrom, marks, notes, scanPair };
}
/** Een markering is één getal: 1 in orde, 2 let op, 3 fout. Zo kan een regel van let op naar fout gaan. */
export const MARK_LEVEL = { ok: 1, warn: 2, error: 3 } as const;
export function markTone(v: number): "ok" | "warn" | "error" | null {
  if (v < 0.5) return null;
  return v < 1.5 ? "ok" : v < 2.5 ? "warn" : "error";
}
export type WpMeta = ReturnType<typeof wpMeta>;

/** Leestijd voor een tekst: ongeveer 200 woorden per minuut, minimaal 4 seconden. */
export function readMs(text: string) {
  return Math.max(4000, Math.round((text.split(/\s+/).length / 200) * 60000));
}
