import type { WpBeat, WpVerb } from "./types";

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
 *   mark:doc:i        markering op regel i (0..1)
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
      return [{ p: `mark:${v.target}`, to: 1, dur: WP_DUR.mark, at: start }];
    case "stack": {
      const from = base[`stack:${v.doc}`] ?? 0;
      return [{ p: `stack:${v.doc}`, to: v.to, dur: Math.max(1, v.to - from) * WP_DUR.stackRow, at: start }];
    }
    case "count":
      return [{ p: "week", to: 5, dur: WP_DUR.count, at: start }];
  }
}

/** Alle bewegingen van een moment. Zonder `at` volgen de werkwoorden elkaar op: één handeling tegelijk. */
export function beatActs(beat: Pick<WpBeat, "do">, base: WpParams): Act[] {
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

/** De toestand bij het begin van moment `index`: alle eerdere momenten op hun eindwaarde. */
export function paramsBefore(beats: Array<Pick<WpBeat, "do">>, index: number): WpParams {
  let p: WpParams = {};
  for (let i = 0; i < index && i < beats.length; i++) {
    for (const a of beatActs(beats[i], p)) p[a.p] = a.to;
    p = { ...p };
  }
  return p;
}

/** De toestand op tijd `t` (ms) binnen moment `index`. Zuiver en deterministisch. */
export function wpEvaluate(beats: Array<Pick<WpBeat, "do">>, index: number, t: number): WpParams {
  const base = paramsBefore(beats, index);
  const b = beats[index];
  if (!b) return base;
  return apply(base, beatActs(b, base), t);
}

/** Hoe lang de beweging van moment `index` duurt. */
export function wpBeatDuration(beats: Array<Pick<WpBeat, "do">>, index: number) {
  const b = beats[index];
  if (!b) return 0;
  return actsDuration(beatActs(b, paramsBefore(beats, index)));
}

/** Vaste gegevens over de hele reeks: waar elk gegeven vandaan komt en welke markering een regel krijgt. */
export function wpMeta(beats: Array<Pick<WpBeat, "do">>) {
  const carryFrom: Record<string, string> = {};
  const marks: Record<string, "ok" | "warn" | "error"> = {};
  const notes: Record<string, { text: string; tone: "ok" | "warn" | "error"; ref: string }> = {};
  const scanPair: Record<string, string> = {};
  for (const b of beats)
    for (const v of b.do) {
      if (v.v === "carry") carryFrom[v.to] = v.from;
      if (v.v === "mark") {
        marks[v.target] = v.tone;
        if (v.note) notes[v.target.split(":")[0]] = { text: v.note, tone: v.tone, ref: v.target };
      }
      if (v.v === "scan") {
        scanPair[v.a] = v.b;
        scanPair[v.b] = v.a;
      }
    }
  return { carryFrom, marks, notes, scanPair };
}
export type WpMeta = ReturnType<typeof wpMeta>;

/** Leestijd voor een tekst: ongeveer 200 woorden per minuut, minimaal 4 seconden. */
export function readMs(text: string) {
  return Math.max(4000, Math.round((text.split(/\s+/).length / 200) * 60000));
}
