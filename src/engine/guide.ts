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

export function stepGuide(scene: SceneDef, index: number, extra: TimelineEvent[] = []): string[] {
  const step = scene.steps[index];
  if (!step) return [];
  if (step.badge === "samenvatting") return ["Alles staat nu op een rij. Volg de lijnen van begin tot eind en lees rechts de samenvatting."];
  const name = (id: string) => {
    const o = scene.objects.find((x) => x.id === id);
    return o ? (o.label ?? labelOf(o.kind)) : id;
  };
  const conn = (id: string) => scene.connections.find((c) => c.id === id);
  const events = [...step.timeline, ...extra];
  const out: string[] = [];

  const entered = events.filter((e) => e.action === "enter").map((e) => name(e.target));
  if (entered.length) out.push(entered.length === 1 ? `Nieuw in beeld: ${entered[0]}.` : `Nieuw in beeld: ${list(entered)}.`);

  // Lijnen: wat er reist en pijlen die alleen getekend worden. Opeenvolgende stromen worden één route ("van A via B naar C").
  const seen = new Set<string>();
  const flows: Array<[string, string]> = [];
  const others: string[] = [];
  for (const e of events) {
    if (e.action !== "travel" && e.action !== "draw") continue;
    const c = conn(e.target);
    if (!c) continue;
    if (e.action === "draw" && c.kind === "flow" && events.some((x) => x.action === "travel" && x.target === c.id)) continue;
    const back = e.action === "travel" && e.direction === "back";
    const [a, b] = back ? [name(c.to), name(c.from)] : [name(c.from), name(c.to)];
    const key = c.kind === "exchange" || c.kind === "dependency" ? [a, b].sort().join("|") + c.kind : `${a}>${b}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (c.kind === "exchange") others.push(`${a} en ${b} wisselen uit.`);
    else if (c.kind === "dependency") others.push(`${a} hoort bij ${b}.`);
    else if (c.kind === "arrow") others.push(`De pijl loopt van ${a} naar ${b}.`);
    else flows.push([a, b]);
  }
  const routes: string[][] = [];
  for (const [a, b] of flows) {
    const r = routes.find((x) => x[x.length - 1] === a);
    if (r) r.push(b);
    else routes.push([a, b]);
  }
  const lineText = [
    ...routes.map((r) => {
      const end = r[r.length - 1];
      if (r.length > 2 && end === r[0]) return `Volg de lijn van ${r[0]} naar ${list(r.slice(1, -1))} en weer terug.`;
      return r.length === 2 ? `Volg de lijn van ${r[0]} naar ${end}.` : `Volg de lijn van ${r[0]} via ${list(r.slice(1, -1))} naar ${end}.`;
    }),
    ...others,
  ];
  for (const l of lineText.slice(0, 2)) if (out.length < MAX) out.push(l);

  const states = (s: string) => events.filter((e) => e.action === "state" && e.state === s).map((e) => name(e.target));
  const lines: string[] = [];
  const err = states("error");
  const warn = states("warn");
  const ok = states("ok");
  const busy = states("busy");
  if (err.length) lines.push(`Bij ${list(err)} gaat het mis.`);
  if (warn.length) lines.push(`Let op bij ${list(warn)}.`);
  if (busy.length) lines.push(`${list(busy)} ${busy.length > 1 ? "zijn" : "is"} aan het werk.`);
  if (ok.length) lines.push(`${list(ok)} ${ok.length > 1 ? "zijn" : "is"} klaar.`);
  const lit = events.filter((e) => e.action === "highlight" && e.on).map((e) => name(e.target));
  if (lit.length) lines.push(`Kijk naar ${list(lit)}.`);
  const gone = events.filter((e) => e.action === "exit").map((e) => name(e.target));
  if (gone.length) lines.push(`${list(gone)} ${gone.length > 1 ? "verdwijnen" : "verdwijnt"} uit beeld.`);
  for (const l of lines) if (out.length < MAX) out.push(l);

  if (step.choice && out.length < MAX) out.push("Kies je antwoord; het diagram laat zien wat er dan gebeurt.");
  if (!out.length) out.push("Bekijk het diagram en lees rechts wat het betekent.");
  return out.slice(0, MAX);
}
