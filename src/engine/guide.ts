import { labelOf } from "./primitives";
import type { SceneDef, TimelineEvent } from "./types";

/**
 * Kijkwijzer: per stap een paar korte zinnen die zeggen waar je op het diagram naar kijkt.
 * Afgeleid uit de tijdlijn van de stap, zodat elke scène (handgeschreven of gebouwd) dezelfde
 * begeleiding krijgt: wat er nieuw in beeld komt, welke lijn je volgt, en wat er klaar is of
 * misgaat. De uitleg zelf (wat het betekent) staat in het paneel naast het podium.
 */
const MAX = 3;

function list(names: string[]) {
  const u = Array.from(new Set(names));
  if (u.length <= 1) return u[0] ?? "";
  if (u.length > 4) return `${u.slice(0, 3).join(", ")} en nog ${u.length - 3}`;
  return `${u.slice(0, -1).join(", ")} en ${u[u.length - 1]}`;
}

/** Kijkwijzer met per zin het object dat erbij hoort (voor de genummerde markeringen op het canvas). */
export type GuideItem = { text: string; id: string | null };

export function stepGuide(scene: SceneDef, index: number, extra: TimelineEvent[] = []): string[] {
  return stepGuideItems(scene, index, extra).map((g) => g.text);
}

export function stepGuideItems(scene: SceneDef, index: number, extra: TimelineEvent[] = []): GuideItem[] {
  const step = scene.steps[index];
  if (!step) return [];
  if (step.badge === "samenvatting") return [{ text: "Alles staat nu op een rij. Volg de lijnen van begin tot eind en lees de samenvatting.", id: null }];
  const name = (id: string) => {
    const o = scene.objects.find((x) => x.id === id);
    return o ? (o.label ?? labelOf(o.kind)) : id;
  };
  const conn = (id: string) => scene.connections.find((c) => c.id === id);
  const events = [...step.timeline, ...extra];
  const out: GuideItem[] = [];

  const enteredIds = events.filter((e) => e.action === "enter").map((e) => e.target);
  const entered = enteredIds.map(name);
  if (entered.length) out.push({ text: entered.length === 1 ? `Nieuw in beeld: ${entered[0]}.` : `Nieuw in beeld: ${list(entered)}.`, id: enteredIds[0] });

  // Lijnen: wat er reist en pijlen die alleen getekend worden. Opeenvolgende stromen worden één route ("van A via B naar C").
  const seen = new Set<string>();
  const flows: Array<[string, string]> = [];
  const others: GuideItem[] = [];
  for (const e of events) {
    if (e.action !== "travel" && e.action !== "draw") continue;
    const c = conn(e.target);
    if (!c) continue;
    if (e.action === "draw" && c.kind === "flow" && events.some((x) => x.action === "travel" && x.target === c.id)) continue;
    const back = e.action === "travel" && e.direction === "back";
    const [ia, ib] = back ? [c.to, c.from] : [c.from, c.to];
    const [a, b] = [name(ia), name(ib)];
    const key = c.kind === "exchange" || c.kind === "dependency" ? [a, b].sort().join("|") + c.kind : `${a}>${b}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (c.kind === "exchange") others.push({ text: `${a} en ${b} wisselen uit.`, id: ia });
    else if (c.kind === "dependency") others.push({ text: `${a} hoort bij ${b}.`, id: ia });
    else if (c.kind === "possible") others.push({ text: `${a} kan leiden tot ${b}, maar dat hoeft niet.`, id: ib });
    else if (c.kind === "arrow") others.push({ text: `De pijl loopt van ${a} naar ${b}.`, id: ia });
    else flows.push([ia, ib]);
  }
  const routes: string[][] = [];
  for (const [a, b] of flows) {
    const r = routes.find((x) => x[x.length - 1] === a);
    if (r) r.push(b);
    else routes.push([a, b]);
  }
  const lineItems: GuideItem[] = [
    ...routes.map((ids) => {
      const r = ids.map(name);
      const end = r[r.length - 1];
      const text = r.length > 2 && end === r[0] ? `Volg de lijn van ${r[0]} naar ${list(r.slice(1, -1))} en weer terug.` : r.length === 2 ? `Volg de lijn van ${r[0]} naar ${end}.` : `Volg de lijn van ${r[0]} via ${list(r.slice(1, -1))} naar ${end}.`;
      return { text, id: ids[0] };
    }),
    ...others,
  ];
  for (const l of lineItems.slice(0, 2)) if (out.length < MAX) out.push(l);

  const states = (s: string) => events.filter((e) => e.action === "state" && e.state === s).map((e) => e.target);
  const lines: GuideItem[] = [];
  const err = states("error");
  const warn = states("warn");
  const ok = states("ok");
  const busy = states("busy");
  if (err.length) lines.push({ text: `Bij ${list(err.map(name))} gaat het mis.`, id: err[0] });
  if (warn.length) lines.push({ text: `Let op bij ${list(warn.map(name))}.`, id: warn[0] });
  if (busy.length) lines.push({ text: `${list(busy.map(name))} ${busy.length > 1 ? "zijn" : "is"} aan het werk.`, id: busy[0] });
  if (ok.length) lines.push({ text: `${list(ok.map(name))} ${ok.length > 1 ? "zijn" : "is"} klaar.`, id: ok[0] });
  const lit = events.filter((e) => e.action === "highlight" && e.on).map((e) => e.target);
  if (lit.length) lines.push({ text: `Kijk naar ${list(lit.map(name))}.`, id: lit[0] });
  const gone = events.filter((e) => e.action === "exit").map((e) => name(e.target));
  if (gone.length) lines.push({ text: `${list(gone)} ${gone.length > 1 ? "verdwijnen" : "verdwijnt"} uit beeld.`, id: null });
  for (const l of lines) if (out.length < MAX) out.push(l);

  if (step.choice && out.length < MAX) out.push({ text: "Kies je antwoord; het diagram laat zien wat er dan gebeurt.", id: null });
  if (!out.length) out.push({ text: "Bekijk het diagram en lees de uitleg ernaast.", id: null });
  // Eén nummer per object: een tweede zin over hetzelfde object krijgt geen eigen markering.
  const used = new Set<string>();
  return out.slice(0, MAX).map((g) => {
    if (!g.id || used.has(g.id)) return { ...g, id: null };
    used.add(g.id);
    return g;
  });
}
