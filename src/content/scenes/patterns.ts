import { layoutIssues } from "@/engine/layout";
import { defineScene, type SceneDef, type SceneInput, type TimelineEvent } from "@/engine/types";

/**
 * Scènepatronen: een compacte, declaratieve beschrijving → een volledige
 * scène. De auteur beschrijft wát er per stap gebeurt (welke objecten
 * verschijnen, welke stromen lopen, welke toestand iets krijgt); dit
 * bestand rekent de choreografie uit met de motion-tokens van het bord
 * (binnenkomen 560 ms met tussenruimte 90, tekenen 420 + 22 per eenheid,
 * reizen 2,8 eenheden per seconde, toestand 260) en zet de objecten op
 * het raster. Zo spreekt elke les dezelfde bewegingstaal en kost een
 * nieuwe scène tekst, geen tijdlijnwerk.
 *
 * Objecten zonder `at` komen op een slang-raster: rijen van hooguit vier,
 * links naar rechts, dan terug. De afstand groeit automatisch tot de
 * lay-outcontrole geen overlap meer ziet.
 */

export type Tone = "request" | "response" | "data" | "event" | "ok" | "error";
type Status = "idle" | "busy" | "ok" | "warn" | "error" | "waiting";

export type ObjSpec = { id: string; kind: string; label: string; sub?: string; hue?: "sky" | "peach" | "mint" | "lavender" | "lemon" | "rose" | "clay" | "ink" | "paper"; at?: [number, number]; size?: number; visible?: boolean };
export type ConnKind = "flow" | "arrow" | "exchange" | "dependency";
export type FlowSpec = [string, string] | [string, string, Tone] | { from: string; to: string; tone?: Tone; dashed?: boolean; count?: number; /** Betekenis van de verbinding (standaard: stroom met pakketjes). */ kind?: ConnKind };

export type ActionSpec = {
  /** Objecten die in deze stap verschijnen. Wat een stroom of toestand noemt, verschijnt vanzelf. */
  show?: string[];
  /** Stromen in volgorde; een verbinding die nog niet getekend is, tekent zich eerst. */
  flow?: FlowSpec[] | "all";
  state?: Record<string, Status>;
  highlight?: string[];
  /** Objecten die vervagen (toestand waiting). */
  dim?: string[];
  hide?: string[];
  focus?: string[];
  metrics?: Array<{ id: string; label: string; value: string }>;
};

export type StepSpec = ActionSpec & {
  id: string;
  title: string;
  badge?: "probleem" | "idee" | "techniek" | "voorbeeld" | "check" | "samenvatting";
  body: string[];
  alt?: string;
  callout?: { title: string; body: string };
  changes?: string[];
  choice?: { prompt: string; options: Array<ActionSpec & { id: string; label: string; note: string; correct?: boolean }> };
};

export type SceneSpec = {
  id: string;
  title: string;
  outcomes: string[];
  /** Het doel in één zin (podium, linksboven). Zonder: de eerste uitkomst. */
  objective?: string;
  objects: ObjSpec[];
  /** Vaste verbindingen (extra, naast wat uit stromen volgt). */
  connections?: FlowSpec[];
  steps: StepSpec[];
  sources?: SceneInput["sources"];
  subs?: "active" | "all";
  version?: number;
  reviewedAt?: string;
  /** Objecten per rij op het slang-raster. */
  perRow?: number;
};

const ENTER = 560;
const STAGGER = 90;
const DRAW = 420;
const DRAW_PER_UNIT = 22;
const MS_PER_UNIT = 1000 / 2.8;
const STATE = 260;

function norm(f: FlowSpec): { from: string; to: string; tone: Tone; dashed: boolean; count: number; kind: ConnKind } {
  if (Array.isArray(f)) return { from: f[0], to: f[1], tone: (f[2] as Tone) ?? "request", dashed: false, count: 1, kind: "flow" };
  return { from: f.from, to: f.to, tone: f.tone ?? "request", dashed: Boolean(f.dashed), count: f.count ?? 1, kind: f.kind ?? "flow" };
}
const cid = (a: string, b: string) => `${a}>${b}`;

/** Slang-raster: kolommen langs de schermhorizontaal, rijen daaronder. */
function place(objects: ObjSpec[], perRow: number, scale: number): Record<string, [number, number]> {
  const out: Record<string, [number, number]> = {};
  const auto = objects.filter((o) => !o.at);
  const rows = Math.max(1, Math.ceil(auto.length / perRow));
  const colStep = 2.45 * scale;
  const rowStep = 4.3 * scale;
  auto.forEach((o, i) => {
    const row = Math.floor(i / perRow);
    const inRow = Math.min(perRow, auto.length - row * perRow);
    let col = i % perRow;
    if (row % 2 === 1) col = inRow - 1 - col;
    const t = (col - (inRow - 1) / 2) * colStep;
    const d = (row - (rows - 1) / 2) * rowStep;
    out[o.id] = [round(t + d), round(-t + d)];
  });
  for (const o of objects) if (o.at) out[o.id] = o.at;
  return out;
}
const round = (n: number) => Math.round(n * 100) / 100;
const dist = (a: [number, number], b: [number, number]) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

export function buildScene(spec: SceneSpec): SceneDef {
  let scale = 1;
  let scene = assemble(spec, scale);
  // Vergroot de afstand tot niets overlapt; de auteur hoeft niet te meten.
  for (const s of [1.12, 1.25, 1.4, 1.6, 1.85, 2.1]) {
    if (layoutIssues(scene).length === 0) break;
    scale = s;
    scene = assemble(spec, scale);
  }
  return scene;
}

function assemble(spec: SceneSpec, scale: number): SceneDef {
  const perRow = spec.perRow ?? (spec.objects.length <= 4 ? spec.objects.length : spec.objects.length <= 8 ? 4 : 5);
  const pos = place(spec.objects, perRow, scale);
  const objects: SceneInput["objects"] = spec.objects.map((o) => ({ id: o.id, kind: o.kind, label: o.label, sub: o.sub, hue: o.hue, size: o.size, visible: o.visible ?? false, at: { x: pos[o.id][0], y: pos[o.id][1], z: 0 } }));
  const label = new Map(spec.objects.map((o) => [o.id, o.label]));

  // Verbindingen: uit expliciete lijst en uit alle stromen (ook in keuzes).
  const conns = new Map<string, { from: string; to: string; dashed: boolean; kind: ConnKind }>();
  const addConn = (f: FlowSpec) => {
    const n = norm(f);
    const id = cid(n.from, n.to);
    const prev = conns.get(id);
    // Een expliciete betekenis wint van de standaard "stroom"; een stroom in een stap maakt een afhankelijkheid niet ongedaan.
    if (!prev) conns.set(id, { from: n.from, to: n.to, dashed: n.dashed, kind: n.kind });
    else if (n.kind !== "flow" && prev.kind === "flow") prev.kind = n.kind;
    return id;
  };
  for (const f of spec.connections ?? []) addConn(f);
  for (const st of spec.steps) {
    if (Array.isArray(st.flow)) for (const f of st.flow) addConn(f);
    for (const o of st.choice?.options ?? []) if (Array.isArray(o.flow)) for (const f of o.flow) addConn(f);
  }
  const connOrder = Array.from(conns.keys());
  const connDefs: SceneInput["connections"] = connOrder.map((id) => {
    const c = conns.get(id)!;
    const axisAligned = pos[c.from][0] === pos[c.to][0] || pos[c.from][1] === pos[c.to][1];
    return { id, from: c.from, to: c.to, shape: axisAligned ? "straight" : "route", style: c.dashed ? "dashed" : "solid", kind: c.kind };
  });

  const visible = new Set(spec.objects.filter((o) => o.visible).map((o) => o.id));
  const drawn = new Set<string>();

  /** Tijdlijn voor één actie-blok, vanuit de huidige toestand; muteert visible/drawn. */
  const choreograph = (a: ActionSpec, stepVisibleBefore: Set<string>): { events: TimelineEvent[]; changes: string[]; alt: string } => {
    const events: TimelineEvent[] = [];
    const changes: string[] = [];
    const altParts: string[] = [];
    const flows = a.flow === "all" ? connOrder.map((id) => ({ ...norm({ from: conns.get(id)!.from, to: conns.get(id)!.to }), tone: "request" as Tone })) : (a.flow ?? []).map(norm);
    const needed = new Set<string>([...(a.show ?? []), ...flows.flatMap((f) => [f.from, f.to]), ...Object.keys(a.state ?? {}), ...(a.highlight ?? [])]);
    const entering = Array.from(needed).filter((id) => !visible.has(id) && !stepVisibleBefore.has(id));
    for (const id of a.hide ?? []) {
      events.push({ action: "exit", target: id, start: 0, duration: 380, easing: "easeInOutCubic" });
      visible.delete(id);
    }
    let t = 0;
    entering.forEach((id, i) => {
      events.push({ action: "enter", target: id, start: t + i * STAGGER, duration: ENTER, easing: "easeOutQuint", from: "below" });
      visible.add(id);
      changes.push(label.get(id) ?? id);
    });
    if (entering.length) {
      altParts.push(`Verschijnt: ${entering.map((id) => label.get(id)).join(", ")}.`);
      t += (entering.length - 1) * STAGGER + Math.round(ENTER * 0.55);
    } else t += 120;
    const focusOn = a.focus ?? Array.from(visible);
    if (focusOn.length) events.push({ action: "focus", target: "camera", start: 0, duration: 900, easing: "easeInOutCubic", on: focusOn, padding: 1 });
    for (const id of a.highlight ?? []) events.push({ action: "highlight", target: id, start: t, duration: STATE, easing: "easeOutCubic", on: true });
    flows.forEach((f) => {
      const id = cid(f.from, f.to);
      const d = dist(pos[f.from], pos[f.to]);
      if (!drawn.has(id)) {
        const dur = DRAW + Math.round(DRAW_PER_UNIT * d);
        events.push({ action: "draw", target: id, start: t, duration: dur, easing: "easeInOutCubic" });
        drawn.add(id);
        t += dur;
      }
      // Richting en "hoort bij" dragen niets over: de lijn tekent, er reist geen pakketje (motion-semantics.md).
      const kind = conns.get(id)?.kind ?? f.kind;
      if (kind === "arrow" || kind === "dependency") {
        if (a.flow !== "all") t += 120;
        changes.push(`${label.get(f.from)} ${kind === "arrow" ? "→" : "·"} ${label.get(f.to)}`);
        altParts.push(kind === "arrow" ? `${label.get(f.from)} leidt naar ${label.get(f.to)}.` : `${label.get(f.from)} hoort bij ${label.get(f.to)}.`);
        return;
      }
      const travel = Math.max(600, Math.round(MS_PER_UNIT * d));
      events.push({ action: "travel", target: id, start: t, duration: travel, easing: "easeInOutSine", count: f.count, stagger: 140, direction: "forward", tone: f.tone });
      // In de samenvatting ("all") lopen de stromen elkaar op de hielen; anders na elkaar.
      t += a.flow === "all" ? 260 : travel + (f.count - 1) * 140 + 80;
      changes.push(`${label.get(f.from)} → ${label.get(f.to)}`);
      altParts.push(`Een ${toneWord(f.tone)} reist van ${label.get(f.from)} naar ${label.get(f.to)}.`);
    });
    for (const [id, status] of Object.entries(a.state ?? {})) {
      events.push({ action: "state", target: id, start: t, duration: 0, easing: "linear", state: status });
      altParts.push(`${label.get(id)} wordt ${statusWord(status)}.`);
    }
    for (const id of a.dim ?? []) events.push({ action: "state", target: id, start: t, duration: 0, easing: "linear", state: "waiting" });
    for (const id of a.highlight ?? []) events.push({ action: "highlight", target: id, start: t + 900, duration: STATE, easing: "easeOutCubic", on: false });
    return { events, changes, alt: altParts.join(" ") };
  };

  const steps: SceneInput["steps"] = spec.steps.map((st) => {
    const before = new Set(visible);
    const main = choreograph(st, new Set());
    const choice = st.choice
      ? {
          prompt: st.choice.prompt,
          options: st.choice.options.map((o) => {
            const snapshot = new Set(visible);
            const drawnSnap = new Set(drawn);
            const r = choreograph(o, snapshot);
            // Een keuze verandert de scène niet blijvend.
            visible.clear();
            for (const id of snapshot) visible.add(id);
            drawn.clear();
            for (const id of drawnSnap) drawn.add(id);
            return { id: o.id, label: o.label, note: o.note, correct: o.correct, timeline: r.events, metrics: o.metrics ?? [] };
          }),
        }
      : undefined;
    void before;
    const alt = st.alt ?? `${st.title}. ${main.alt || `In beeld: ${Array.from(visible).map((id) => label.get(id)).join(", ")}.`}`;
    return {
      id: st.id,
      title: st.title,
      badge: st.badge ?? "idee",
      body: st.body,
      callout: st.callout,
      changes: st.changes ?? main.changes,
      metrics: st.metrics ?? [],
      timeline: main.events,
      choice,
      alt,
    };
  });

  return defineScene({ id: spec.id, title: spec.title, outcomes: spec.outcomes, objective: spec.objective, objects, connections: connDefs, steps, sources: spec.sources, subs: spec.subs, version: spec.version, reviewedAt: spec.reviewedAt });
}

function toneWord(t: Tone) {
  return { request: "vraag", response: "antwoord", data: "pakketje data", event: "gebeurtenis", ok: "bevestiging", error: "fout" }[t];
}
function statusWord(s: Status) {
  return { idle: "rustig", busy: "bezig", ok: "gelukt", warn: "een waarschuwing", error: "een fout", waiting: "gedimd" }[s];
}
