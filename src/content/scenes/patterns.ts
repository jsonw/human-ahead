import { labelDrift, layoutIssues } from "@/engine/layout";
import { toDiagram } from "@/engine/diagram";
import { endState, frameFor } from "@/engine/timeline";
import type { input } from "zod";
import type { WpBeatInput } from "@/engine/workplace/types";

import type { workplaceSchema } from "@/engine/workplace/types";
import type { input as zInput } from "zod";
import { defineScene, type Practice, type SceneDef, type SceneInput, type stepExampleSchema, type TimelineEvent } from "@/engine/types";

/**
 * Scènepatronen: een compacte, declaratieve beschrijving → een volledige
 * scène. De auteur beschrijft wát er per stap gebeurt (welke objecten
 * verschijnen, welke stromen lopen, welke toestand iets krijgt); dit
 * bestand rekent de choreografie uit met de motion-tokens van het bord
 * (binnenkomen 620 ms met tussenruimte 90, tekenen 420 + 22 per eenheid,
 * reizen 2,3 eenheden per seconde, toestand 260; sinds 27-11-2026 iets rustiger dan het bord,
 * omdat leerlingen de beweging te snel vonden) en zet de objecten op
 * het raster. Zo spreekt elke les dezelfde bewegingstaal en kost een
 * nieuwe scène tekst, geen tijdlijnwerk.
 *
 * Objecten zonder `at` komen op een slang-raster: rijen van hooguit vier,
 * links naar rechts, dan terug. De afstand groeit automatisch tot de
 * lay-outcontrole geen overlap meer ziet.
 */

export type Tone = "request" | "response" | "data" | "event" | "ok" | "error";
type Status = "idle" | "busy" | "ok" | "warn" | "error" | "waiting";

export type ObjSpec = { id: string; kind: string; label: string; sub?: string; face?: string; about?: string; example?: string; hue?: "sky" | "peach" | "mint" | "lavender" | "lemon" | "rose" | "clay" | "ink" | "paper"; at?: [number, number]; size?: number; visible?: boolean };
export type ConnKind = "flow" | "arrow" | "exchange" | "dependency" | "possible";
export type FlowSpec = [string, string] | [string, string, Tone] | { from: string; to: string; tone?: Tone; dashed?: boolean; count?: number; /** Betekenis van de verbinding (standaard: stroom met pakketjes). */ kind?: ConnKind; /** Korte betekenis op de lijn. */ label?: string; /** Vorm van de lijn; standaard recht als de objecten op één as liggen, anders een route langs het raster. */ shape?: "straight" | "arc" | "route" };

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
  /** Zie StepDef: korte naam, leerdoel, eigen kijkwijzer, podiumkaart, verdieping. */
  short?: string;
  goal?: string;
  guide?: string[];
  exhibit?: string;
  /** Voorbeeldkaart als data (zie StepExample in engine/types). */
  example?: StepExampleInput;
  /** Oefening op het podium (zie Practice in engine/types). */
  practice?: Practice;
  insights?: Array<{ label: string; text: string }>;
  lead?: string;
  /** Openingsdia van de stap: één tot drie alinea's die de lezer leest vóór het model begint. */
  intro?: string[];
  takeaway?: string;
  /** Uitleg bij "Dit neem je mee": waarom het ertoe doet en hoe je het toepast. */
  takeawayNote?: string;
  anchor?: string;
  marks?: string[];
  roles?: Record<string, string>;
  /** De stap als leermomenten (zie StepDef.story); elk moment met zijn eigen beweging, na elkaar. */
  story?: StoryBeatSpec[];
  predict?: { prompt: string; options: Array<{ id: string; label: string }>; answer: string; explain: string };
  more?: { title: string; body: string[] };
};

/** Eén leermoment: wat er gezegd wordt, bij welk object, met wat er op dat moment op het podium gebeurt. */
export type StoryBeatSpec = ActionSpec & { say: string; at?: string; lines?: string[]; tag?: "voorbeeld" | "definitie" | "let-op" | "vraag" | "meting"; wp?: WpBeatInput };

/** Invoervorm van een voorbeeldkaart: standaardwaarden (tone, highlight, numbered, role) mogen weg. */
export type StepExampleInput = input<typeof stepExampleSchema>;

export type SceneSpec = {
  /** Werkplek (Visual Storytelling 2.0): bureaus en documenten voor stappen met werkplekmomenten (`story[].wp`). */
  workplace?: zInput<typeof workplaceSchema>;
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
  /** Vaste diagramindeling: [kolom, rij] per object (zie SceneDef.layout.grid). */
  grid?: Record<string, [number, number]>;
  model?: string;
  ending?: "dialog" | "inline";
  presentation?: "stack" | "canvas";
  walkthrough?: boolean;
  /** Tempo van de leermomenten (zie SceneDef.pace). */
  pace?: "auto" | "user";
  /** Opening van de les (zie SceneDef.opening). */
  opening?: { about: string; why: string; learn: string[]; doing: string; takeaway: string };
};

// Rustiger en na elkaar (feedback 30-11-2026: "pijlen en relaties gaan veel te snel en lopen door
// elkaar"). Eerst verschijnt een object, dan een korte rust, dan trekt de lijn, dan pas het volgende.
const ENTER = 720;
const STAGGER = 260;
/** Rust tussen een nieuw object en de eerste lijn ernaartoe, en tussen twee lijnen. */
const SETTLE = 320;
const GAP = 260;
const DRAW = 620;
const DRAW_PER_UNIT = 30;
const MS_PER_UNIT = 1000 / 2;
/** Bovengrenzen per lijn en per pakketje, zodat een stap met lange routes niet blijft hangen. */
const DRAW_MAX = 1000;
const TRAVEL_MAX = 2000;
const STATE = 260;

function norm(f: FlowSpec): { from: string; to: string; tone: Tone; dashed: boolean; count: number; kind: ConnKind; label?: string; shape?: "straight" | "arc" | "route" } {
  if (Array.isArray(f)) return { from: f[0], to: f[1], tone: (f[2] as Tone) ?? "request", dashed: false, count: 1, kind: "flow" };
  return { from: f.from, to: f.to, tone: f.tone ?? "request", dashed: Boolean(f.dashed), count: f.count ?? 1, kind: f.kind ?? "flow", label: f.label, shape: f.shape };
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
  // Handmatige posities schalen mee: de verhoudingen die de auteur koos blijven, alleen de ruimte groeit.
  for (const o of objects) if (o.at) out[o.id] = [round(o.at[0] * scale), round(o.at[1] * scale)];
  return out;
}
const round = (n: number) => Math.round(n * 100) / 100;
const dist = (a: [number, number], b: [number, number]) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

/**
 * Het podium in het leskader op een laptop (1280 px breed): 598 × 702 px, bij de kleinste
 * leesbare zoom (0,8) dus hoogstens 748 eenheden breed. Een scène die daarin past, hoeft
 * nergens te worden afgesneden; op bredere schermen past hij vanzelf.
 */
const FIT_W = 598 / 0.8;
const FIT_ASPECT = 598 / 702;

/** Hoeveel de breedste stap van een scène buiten het laptoppodium valt (0 = past). */
export function stageOverflow(scene: SceneDef): number {
  scene = toDiagram(scene);
  let worst = 0;
  scene.steps.forEach((_, i) => {
    const st = endState(scene, i);
    const ids = Object.keys(st.objects).filter((id) => st.objects[id].opacity > 0.01);
    if (!ids.length) return;
    const f = frameFor(scene, st, ids, 1);
    worst = Math.max(worst, f.w, (f.h ?? 0) * FIT_ASPECT);
  });
  return Math.max(0, Math.round(worst - FIT_W));
}

export function buildScene(spec: SceneSpec): SceneDef {
  // Zoek de eerste opstelling waarin niets botst, elk label in elke stap het dichtst bij zijn eigen object
  // staat (labelDrift) en de scène op een laptoppodium past (stageOverflow). Volgorde:
  //  1. de opstelling van de auteur, met oplopende afstand;
  //  2. de opstelling van de auteur, iets samengedrukt (de compositie blijft);
  //  3. het automatische raster, eerst met de rijbreedte van de auteur, dan smaller (het podium is hoger dan breed).
  // Lukt het nergens helemaal, dan de opstelling met de minste verschuivingen en daarna de minste overloop.
  const first = defaultPerRow(spec);
  const manual = spec.objects.some((o) => o.at);
  const grow = [1, 1.12, 1.25, 1.4, 1.6, 1.85, 2.1, 2.4, 2.8];
  const tries: Array<{ spec: SceneSpec; perRow: number; scales: number[] }> = [{ spec, perRow: first, scales: grow }];
  if (manual) tries.push({ spec, perRow: first, scales: [0.92, 0.85, 0.78] });
  const free = manual ? { ...spec, objects: spec.objects.map((o) => ({ ...o, at: undefined })) } : spec;
  for (const perRow of [first, 3, 2].filter((n, i, a) => a.indexOf(n) === i && n <= first)) {
    if (manual || perRow !== first) tries.push({ spec: free, perRow, scales: grow });
  }
  let best: { scene: SceneDef; drift: number; over: number } | null = null;
  for (const t of tries) {
    for (const s of t.scales) {
      const scene = assemble(t.spec, s, t.perRow);
      if (layoutIssues(scene).length > 0) continue;
      const drift = labelDrift(scene).length;
      // Groter maken helpt de labels; het podium groeit niet mee. Pas meten als de labels kloppen.
      const over = drift === 0 ? stageOverflow(scene) : Infinity;
      if (!best || drift < best.drift || (drift === best.drift && over < best.over)) best = { scene, drift, over };
      if (drift === 0) break;
    }
    if (best && best.drift === 0 && best.over === 0) break;
  }
  return (best ?? { scene: assemble(spec, 2.8, first) }).scene;
}

const defaultPerRow = (spec: SceneSpec) => spec.perRow ?? (spec.objects.length <= 4 ? spec.objects.length : spec.objects.length <= 8 ? 4 : 5);

function assemble(spec: SceneSpec, scale: number, perRow = defaultPerRow(spec)): SceneDef {
  const pos = place(spec.objects, perRow, scale);
  const objects: SceneInput["objects"] = spec.objects.map((o) => ({ id: o.id, kind: o.kind, label: o.label, sub: o.sub, face: o.face, about: o.about, example: o.example, hue: o.hue, size: o.size, visible: o.visible ?? false, at: { x: pos[o.id][0], y: pos[o.id][1], z: 0 } }));
  const label = new Map(spec.objects.map((o) => [o.id, o.label]));

  // Verbindingen: uit expliciete lijst en uit alle stromen (ook in keuzes).
  const conns = new Map<string, { from: string; to: string; dashed: boolean; kind: ConnKind; label?: string; shape?: "straight" | "arc" | "route" }>();
  const addConn = (f: FlowSpec) => {
    const n = norm(f);
    const id = cid(n.from, n.to);
    const prev = conns.get(id);
    // Een expliciete betekenis wint van de standaard "stroom"; een stroom in een stap maakt een afhankelijkheid niet ongedaan.
    if (!prev) conns.set(id, { from: n.from, to: n.to, dashed: n.dashed, kind: n.kind, label: n.label, shape: n.shape });
    else {
      if (n.kind !== "flow" && prev.kind === "flow") prev.kind = n.kind;
      if (n.label && !prev.label) prev.label = n.label;
      if (n.shape && !prev.shape) prev.shape = n.shape;
    }
    return id;
  };
  for (const f of spec.connections ?? []) addConn(f);
  for (const st of spec.steps) {
    if (Array.isArray(st.flow)) for (const f of st.flow) addConn(f);
    for (const b of st.story ?? []) if (Array.isArray(b.flow)) for (const f of b.flow) addConn(f);
    for (const o of st.choice?.options ?? []) if (Array.isArray(o.flow)) for (const f of o.flow) addConn(f);
  }
  const connOrder = Array.from(conns.keys());
  const connDefs: SceneInput["connections"] = connOrder.map((id) => {
    const c = conns.get(id)!;
    const axisAligned = pos[c.from][0] === pos[c.to][0] || pos[c.from][1] === pos[c.to][1];
    return { id, from: c.from, to: c.to, shape: c.shape ?? (axisAligned ? "straight" : "route"), style: c.dashed ? "dashed" : "solid", kind: c.kind, label: c.label };
  });

  const visible = new Set(spec.objects.filter((o) => o.visible).map((o) => o.id));
  const drawn = new Set<string>();

  /** Tijdlijn voor één actie-blok, vanuit de huidige toestand; muteert visible/drawn. */
  const choreograph = (a: ActionSpec, stepVisibleBefore: Set<string>): { events: TimelineEvent[]; changes: string[]; alt: string } => {
    const events: TimelineEvent[] = [];
    const changes: string[] = [];
    const altParts: string[] = [];
    // In de samenvatting lopen alle stromen, behalve die naar of van iets dat deze stap dimt of verbergt:
    // een afgewezen route (de oude opzet, de verkeerde keuze) hoort daar niet opnieuw tot leven te komen.
    const quiet = new Set([...(a.dim ?? []), ...(a.hide ?? [])]);
    const flows = a.flow === "all" ? connOrder.filter((id) => !quiet.has(conns.get(id)!.from) && !quiet.has(conns.get(id)!.to)).map((id) => ({ ...norm({ from: conns.get(id)!.from, to: conns.get(id)!.to }), tone: "request" as Tone })) : (a.flow ?? []).map(norm);
    const needed = new Set<string>([...(a.show ?? []), ...flows.flatMap((f) => [f.from, f.to]), ...Object.keys(a.state ?? {}), ...(a.highlight ?? [])]);
    const entering = Array.from(needed).filter((id) => !visible.has(id) && !stepVisibleBefore.has(id));
    for (const id of a.hide ?? []) {
      events.push({ action: "exit", target: id, start: 0, duration: 380, easing: "easeInOutCubic" });
      visible.delete(id);
      // Een lijn naar iets dat verdwijnt, verdwijnt mee (anders wijst hij naar het niets).
      for (const cidv of Array.from(drawn)) {
        const cn = conns.get(cidv);
        if (cn && (cn.from === id || cn.to === id)) {
          events.push({ action: "undraw", target: cidv, start: 0, duration: 300, easing: "easeInOutCubic" });
          drawn.delete(cidv);
        }
      }
    }
    let t = 0;
    entering.forEach((id, i) => {
      events.push({ action: "enter", target: id, start: t + i * STAGGER, duration: ENTER, easing: "easeOutQuint", from: "below" });
      visible.add(id);
      changes.push(label.get(id) ?? id);
    });
    if (entering.length) {
      altParts.push(`Verschijnt: ${entering.map((id) => label.get(id)).join(", ")}.`);
      t += (entering.length - 1) * STAGGER + ENTER + SETTLE;
    } else t += 120;
    const focusOn = a.focus ?? Array.from(visible);
    if (focusOn.length) events.push({ action: "focus", target: "camera", start: 0, duration: 900, easing: "easeInOutCubic", on: focusOn, padding: 1 });
    for (const id of a.highlight ?? []) events.push({ action: "highlight", target: id, start: t, duration: STATE, easing: "easeOutCubic", on: true });
    flows.forEach((f) => {
      const id = cid(f.from, f.to);
      // Afstand in rastereenheden van vóór het uitrekken: meer ruimte voor labels maakt de animatie niet trager.
      const d = dist(pos[f.from], pos[f.to]) / scale;
      if (!drawn.has(id)) {
        const dur = Math.min(DRAW_MAX, DRAW + Math.round(DRAW_PER_UNIT * d));
        events.push({ action: "draw", target: id, start: t, duration: dur, easing: "easeInOutCubic" });
        drawn.add(id);
        // In de samenvatting tekenen nieuwe lijnen vrijwel tegelijk; anders na elkaar, met rust ertussen.
        t += a.flow === "all" ? 120 : dur + GAP;
      }
      // Richting en "hoort bij" dragen niets over: de lijn tekent, er reist geen pakketje (motion-semantics.md).
      const kind = conns.get(id)?.kind ?? f.kind;
      if (kind === "arrow" || kind === "dependency" || kind === "possible") {
        if (a.flow !== "all") t += 120;
        changes.push(`${label.get(f.from)} ${kind === "arrow" ? "→" : kind === "possible" ? "⇢" : "·"} ${label.get(f.to)}`);
        altParts.push(kind === "arrow" ? `${label.get(f.from)} leidt naar ${label.get(f.to)}.` : kind === "possible" ? `${label.get(f.from)} kan leiden tot ${label.get(f.to)}, maar dat hoeft niet.` : `${label.get(f.from)} hoort bij ${label.get(f.to)}.`);
        return;
      }
      const travel = Math.min(TRAVEL_MAX, Math.max(600, Math.round(MS_PER_UNIT * d)));
      events.push({ action: "travel", target: id, start: t, duration: travel, easing: "easeInOutSine", count: f.count, stagger: 140, direction: "forward", tone: f.tone });
      // In de samenvatting ("all") lopen de stromen elkaar op de hielen; anders na elkaar.
      t += a.flow === "all" ? 260 : travel + (f.count - 1) * 140 + GAP;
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

  /** Eindtijd van een gebeurtenis (een reis met meerdere pakketjes duurt langer). */
  const endOf = (e: TimelineEvent) => e.start + e.duration + (e.action === "travel" ? (e.count - 1) * e.stagger : 0);
  /**
   * Een stap als leermomenten: eerst wat de stap dimt of verbergt, dan elk moment met zijn eigen
   * beweging, na elkaar (zodat de speler op elk rustpunt kan wachten), dan wat de stap verder nog
   * zet. Eén camerabeweging aan het begin, op wat er aan het eind staat: de camera reist niet mee
   * met elk moment. Een moment zonder eigen beweging laat zijn object even oplichten (signaleren).
   */
  const choreographStory = (st: StepSpec): { events: TimelineEvent[]; changes: string[]; alt: string; beatAt: number[] } => {
    const segs: ActionSpec[] = [];
    const setup = Boolean(st.dim?.length || st.hide?.length);
    if (setup) segs.push({ dim: st.dim, hide: st.hide });
    for (const b of st.story ?? []) {
      const touches = b.at && [...(b.show ?? []), ...Object.keys(b.state ?? {}), ...(b.highlight ?? []), ...(Array.isArray(b.flow) ? b.flow.flatMap((f) => { const n = norm(f); return [n.from, n.to]; }) : [])].includes(b.at);
      segs.push({ show: b.show, flow: b.flow, state: b.state, highlight: touches || !b.at ? b.highlight : [...(b.highlight ?? []), b.at], dim: b.dim, hide: b.hide });
    }
    if (st.show?.length || st.flow || st.state || st.highlight?.length) segs.push({ show: st.show, flow: st.flow, state: st.state, highlight: st.highlight });
    const events: TimelineEvent[] = [];
    const changes: string[] = [];
    const alts: string[] = [];
    let T = 0;
    const starts: number[] = [];
    for (const seg of segs) {
      starts.push(T);
      const r = choreograph(seg, new Set());
      const own = r.events.filter((e) => e.action !== "focus");
      for (const e of own) events.push({ ...e, start: e.start + T });
      changes.push(...r.changes);
      if (r.alt) alts.push(r.alt);
      if (own.length) T += Math.max(...own.map(endOf)) + 240;
    }
    const on = st.focus ?? Array.from(visible);
    if (on.length) events.unshift({ action: "focus", target: "camera", start: 0, duration: 900, easing: "easeInOutCubic", on, padding: 1 });
    // Het begin van elk leermoment op de tijdlijn: daar wacht de speler (SceneView, pace "user").
    const beatAt = (st.story ?? []).map((_, i) => starts[i + (setup ? 1 : 0)] ?? T);
    return { events, changes, alt: alts.join(" "), beatAt };
  };

  const steps: SceneInput["steps"] = spec.steps.map((st, si) => {
    const before = new Set(visible);
    const main: { events: TimelineEvent[]; changes: string[]; alt: string; beatAt?: number[] } = st.story?.length ? choreographStory(st) : choreograph(st, new Set());
    // Samenvatting (feedback 01-12-2026): in de laatste stap van een les verdwijnen de gestippelde
    // "hoort bij"- en "kan gebeuren"-lijnen, zodat alleen de hoofdlijn van het model overblijft en er
    // geen lijnen door elkaar lopen. Deterministisch: gewoon "undraw" op de tijdlijn van die stap.
    if (si === spec.steps.length - 1 && spec.steps.length > 2 && spec.walkthrough !== false && !st.choice && !st.practice) {
      for (const c of connDefs) {
        if ((c.kind === "dependency" || c.kind === "possible") && drawn.has(c.id)) {
          main.events.push({ action: "undraw", target: c.id, start: 0, duration: 300, easing: "easeInOutCubic" });
          drawn.delete(c.id);
        }
      }
    }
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
      short: st.short,
      goal: st.goal,
      // De kijkwijzer is platte tekst: zonder de **vet**-markering van de vertelkaart.
      guide: st.guide ?? st.story?.map((b) => b.say.replace(/\*\*/g, "")),
      exhibit: st.exhibit,
      example: st.example,
      practice: st.practice,
      insights: st.insights,
      lead: st.lead,
      intro: st.intro,
      takeaway: st.takeaway,
      takeawayNote: st.takeawayNote,
      anchor: st.anchor,
      marks: st.marks ?? st.story?.map((b) => b.at ?? ""),
      story: st.story?.map((b, i) => ({ say: b.say, at: b.at, lines: b.lines, tag: b.tag, t: main.beatAt?.[i], wp: b.wp })),
      predict: st.predict,
      roles: st.roles,
      more: st.more,
    };
  });

  checkWorkplace(spec);
  return defineScene({ workplace: spec.workplace, id: spec.id, title: spec.title, outcomes: spec.outcomes, objective: spec.objective, objects, connections: connDefs, steps, sources: spec.sources, subs: spec.subs, version: spec.version, reviewedAt: spec.reviewedAt, model: spec.model, ending: spec.ending, presentation: spec.presentation, walkthrough: spec.walkthrough, pace: spec.pace, opening: spec.opening, ...(spec.grid ? { layout: { allowOverlap: [], grid: spec.grid } } : {}) });
}

function toneWord(t: Tone) {
  return { request: "vraag", response: "antwoord", data: "pakketje data", event: "gebeurtenis", ok: "bevestiging", error: "fout" }[t];
}
function statusWord(s: Status) {
  return { idle: "rustig", busy: "bezig", ok: "gelukt", warn: "een waarschuwing", error: "een fout", waiting: "gedimd" }[s];
}

/**
 * Werkplekregels (01-12-2026): een stap speelt helemaal op de werkplek of helemaal op het diagram; elk
 * werkplekmoment noemt een bestaand bureau (of "all") en bestaande documenten en regels.
 */
function checkWorkplace(spec: SceneSpec) {
  const wp = spec.workplace;
  const stations = new Set(wp?.stations.map((s) => s.id) ?? []);
  const docs = new Map<string, number>();
  for (const st of wp?.stations ?? []) for (const d of st.docs) docs.set(d.id, "rows" in d ? d.rows.length : 1);
  const row = (ref: string, where: string) => {
    const [d, i] = ref.split(":");
    if (!docs.has(d) || Number(i) >= (docs.get(d) ?? 0)) throw new Error(`${spec.id}/${where}: onbekende regel ${ref}`);
  };
  const doc = (d: string, where: string) => {
    if (!docs.has(d)) throw new Error(`${spec.id}/${where}: onbekend document ${d}`);
  };
  for (const st of spec.steps) {
    const beats = st.story ?? [];
    const n = beats.filter((b) => b.wp).length;
    if (!n) continue;
    if (!wp) throw new Error(`${spec.id}/${st.id}: werkplekmomenten zonder werkplek`);
    if (n !== beats.length) throw new Error(`${spec.id}/${st.id}: een stap speelt helemaal op de werkplek of helemaal op het diagram`);
    beats.forEach((b, i) => {
      const where = `${st.id}#${i + 1}`;
      const w = b.wp!;
      if (w.focus !== "all" && !stations.has(w.focus)) throw new Error(`${spec.id}/${where}: onbekend bureau ${w.focus}`);
      const verbs = (list: NonNullable<typeof w.do>) => {
        for (const v of list) {
          if (v.v === "show" || v.v === "stack") doc(v.doc, where);
          if (v.v === "carry") (row(v.from, where), row(v.to, where));
          if (v.v === "write") (v.target.includes(":") ? row(v.target, where) : doc(v.target, where));
          if (v.v === "scan") (doc(v.a, where), doc(v.b, where));
          if (v.v === "mark") row(v.target, where);
        }
      };
      verbs(w.do ?? []);
      if (w.wait?.kind === "pick")
        for (const o of w.wait.options) {
          for (const id of [o.station, o.focus]) if (id && !stations.has(id)) throw new Error(`${spec.id}/${where}: onbekend bureau ${id}`);
          verbs(o.do ?? []);
        }
    });
  }
}
