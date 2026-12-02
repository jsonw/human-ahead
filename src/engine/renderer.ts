import { UNIT, depthKey, hull, isFlat, polygon, project, type Vec2 } from "./iso";
import { footprint, footprintCorners, hueOf, labelOf, primitiveMarkup, topOf } from "./primitives";
import type { ConnectionDef, ObjectDef, ObjectState, SceneDef, SceneState } from "./types";
import { labelWidth, placeLabels, subWidth, type LabelInput } from "./labels";
import { EDGE, escape } from "./visuals/shapes";

/**
 * SVG-renderer.
 *
 * Bouwt de scène één keer op in de DOM en werkt daarna per frame alleen
 * attributen bij. Lagen, van onder naar boven: groeven en verbindingen op
 * de vloer, vloerringen (toestand), objecten (op diepte gesorteerd),
 * deeltjes, en daaroverheen labels, badges en aanwijslijnen. Objecten zijn
 * eenmalig getekend op hun startpositie; omdat de projectie lineair is,
 * is verplaatsen een `translate`. Alleen deeltjes en labels worden per
 * frame opnieuw berekend.
 */
const SVG = "http://www.w3.org/2000/svg";

type ObjectNode = { def: ObjectDef; g: SVGGElement; base: Vec2; ring: SVGPolygonElement; badge: SVGGElement; label: SVGGElement; labelText: SVGTextElement; labelSub: SVGTextElement; labelPill: SVGRectElement; leader: SVGPolylineElement };
type ConnectionNode = { def: ConnectionDef; groove: SVGPolylineElement; line: SVGPolylineElement; head: SVGPolygonElement; tail: SVGPolygonElement; dots: SVGGElement; text: SVGTextElement | null; path: Vec2[]; floor: [number, number][]; length: number; lastKey: string };

/** Vorm per betekenis van een verbinding: pijlpunten, stippen, stippellijn. */
const CONNECTOR: Record<ConnectionDef["kind"], { head: boolean; tail: boolean; dots: boolean; dashed: boolean; width: number }> = {
  flow: { head: true, tail: false, dots: false, dashed: false, width: 1.1 },
  arrow: { head: true, tail: false, dots: false, dashed: false, width: 1.4 },
  exchange: { head: true, tail: true, dots: false, dashed: false, width: 1.1 },
  dependency: { head: false, tail: false, dots: true, dashed: true, width: 1.1 },
  possible: { head: true, tail: false, dots: false, dashed: true, width: 1.2 },
};
export const CONNECTOR_LABEL: Record<ConnectionDef["kind"], string> = { flow: "stroom", arrow: "richting", exchange: "uitwisseling", dependency: "hoort bij", possible: "mogelijk" };

/** Toestand → kleur van ring en badge. */
const STATE_COLOR: Record<ObjectState["status"], string> = {
  idle: "transparent",
  busy: "var(--info)",
  ok: "var(--ok)",
  warn: "var(--warn)",
  error: "var(--error)",
  waiting: "transparent",
};

/** Deeltjes: kleur = herkomst van wat er reist. */
export const TONE: Record<string, { top: string; side: string }> = {
  request: { top: "var(--mat-peach-top)", side: "var(--mat-peach-left)" },
  response: { top: "var(--mat-lavender-top)", side: "var(--mat-lavender-left)" },
  data: { top: "var(--mat-sky-top)", side: "var(--mat-sky-left)" },
  event: { top: "var(--mat-lemon-top)", side: "var(--mat-lemon-left)" },
  ok: { top: "var(--mat-mint-top)", side: "var(--mat-mint-left)" },
  error: { top: "var(--mat-error-top)", side: "var(--mat-error-left)" },
};
export const TONE_LABEL: Record<string, string> = { request: "mens", response: "AI", data: "data", event: "gebeurtenis", ok: "gelukt", error: "fout" };

/** Objectnamen in Instrument Sans (masterrework 28-11-2026): leesbaar boven technisch. De breedte
 *  wordt nog in kapitalen gemeten (labels.ts); dat is ruim genoeg voor gewone letters. */
const LABEL_FONT = "var(--font-sans)";
const SUB_FONT = "var(--font-sans)";


function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}): SVGElementTagNameMap[K] {
  const e = document.createElementNS(SVG, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  return e;
}

export class SceneRenderer {
  private objects = new Map<string, ObjectNode>();
  /** Geselecteerd object: inktpil achter het label (bord 1h, "Selected object"). */
  private selected: string | null = null;
  private connections = new Map<string, ConnectionNode>();
  private particles: SVGGElement[] = [];
  /** Als gezet: alleen lijnen in deze set tonen hun label (de lijnen van de huidige stap). */
  labelLinks: Set<string> | null = null;
  /** Canvas: een groen vinkje alleen bij objecten die in deze stap klaar komen (fout en waarschuwing blijven altijd). */
  badgeObjects: Set<string> | null = null;
  /** Oefening op het podium: de keuze van de leerling als ondertitel van een object (altijd zichtbaar). */
  subOverride: Map<string, string> | null = null;
  /** Oefening: verbindingslabels helemaal uit (rust op het podium). */
  hideLinkLabels = false;
  private layers: { floor: SVGGElement; rings: SVGGElement; objects: SVGGElement; particles: SVGGElement; over: SVGGElement };
  private lastOrder = "";

  constructor(
    private svg: SVGSVGElement,
    private scene: SceneDef,
    /** Objecten aanklikbaar en met Tab bereikbaar (alleen als de speler een selectie afhandelt). */
    private options: { selectable?: boolean } = {},
  ) {
    svg.textContent = "";
    const mk = (cls: string) => {
      const g = el("g", { class: cls });
      svg.appendChild(g);
      return g;
    };
    this.layers = { floor: mk("scene-floor"), rings: mk("scene-rings"), objects: mk("scene-objects"), particles: mk("scene-particles"), over: mk("scene-over") };
    this.layers.particles.style.pointerEvents = "none";
    this.layers.over.style.pointerEvents = "none";
    for (const c of scene.connections) this.buildConnection(c);
    for (const o of scene.objects) this.buildObject(o);
  }

  private buildObject(def: ObjectDef) {
    const g = el("g", this.options.selectable ? { "data-object": def.id, tabindex: 0, role: "button", "aria-label": `${def.label ?? labelOf(def.kind)}: bekijken` } : { "data-object": def.id });
    g.innerHTML = primitiveMarkup(def);
    this.layers.objects.appendChild(g);
    const ring = el("polygon", { "data-part": "ring", fill: "none", "stroke-width": 1.4, "stroke-linejoin": "round", opacity: 0 });
    this.layers.rings.appendChild(ring);
    const label = el("g", { "data-part": "label", "data-label-for": def.id });
    // Gekozen object: label met een markeerstift-kleur (feedback 02-12-2026), niet zwart.
    const pill = el("rect", { rx: 4, fill: "var(--mark)", opacity: 0 });
    const text = el("text", { "text-anchor": "middle", "font-family": LABEL_FONT, "font-size": 12.5, "font-weight": 600, "letter-spacing": 0, fill: "var(--fg)", stroke: "var(--stage)", "stroke-width": 3.2, "paint-order": "stroke", "stroke-linejoin": "round" });
    const sub = el("text", { "text-anchor": "middle", "font-family": SUB_FONT, "font-size": 11.5, fill: "var(--fg-muted)", stroke: "var(--stage)", "stroke-width": 3.2, "paint-order": "stroke", "stroke-linejoin": "round" });
    const leader = el("polyline", { fill: "none", stroke: "var(--fg-subtle)", "stroke-width": 0.8, "stroke-dasharray": "2 2", opacity: 0 });
    label.append(leader, pill, text, sub);
    this.layers.over.appendChild(label);
    const badge = el("g", { "data-part": "badge", opacity: 0 });
    badge.innerHTML = `<circle r="7.5" stroke="var(--stage)" stroke-width="1.5"/><polyline data-ok points="-3.2,0 -0.8,2.4 3.4,-2.6" fill="none" stroke="var(--fg-inverse)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><g data-alert><line x1="0" y1="-3.6" x2="0" y2="0.8" stroke="var(--fg-inverse)" stroke-width="1.7" stroke-linecap="round"/><circle cy="3.3" r="1" fill="var(--fg-inverse)"/></g>`;
    this.layers.over.appendChild(badge);
    this.objects.set(def.id, { def, g, base: project(def.at), ring, badge, label, labelText: text, labelSub: sub, labelPill: pill, leader });
  }

  private buildConnection(def: ConnectionDef) {
    const groove = el("polyline", { "data-connection": def.id, "data-link": def.id, "data-kind": def.kind, fill: "none", stroke: "var(--groove)", "stroke-width": isFlat() ? 5 : 7, "stroke-linecap": "round", "stroke-linejoin": "round" });
    // Elk deel van de lijn draagt het id (data-link), zodat een speler lijnen buiten de focus kan dimmen.
    const line = el("polyline", { "data-link": def.id, fill: "none", stroke: "var(--fg-subtle)", "stroke-width": CONNECTOR[def.kind].width, "stroke-linecap": "round", "stroke-linejoin": "round" });
    const head = el("polygon", { "data-link": def.id, "data-arrow": "head", fill: "var(--fg-subtle)", stroke: "none", opacity: 0 });
    const tail = el("polygon", { "data-link": def.id, "data-arrow": "tail", fill: "var(--fg-subtle)", stroke: "none", opacity: 0 });
    const dots = el("g", { "data-link": def.id, "data-arrow": "dots", fill: "var(--fg-subtle)", opacity: 0 });
    dots.append(el("circle", { r: 2.2 }), el("circle", { r: 2.2 }));
    this.layers.floor.append(groove, line, head, tail, dots);
    // De betekenis van de lijn in een paar woorden, met een halo zodat hij over lijnen heen leesbaar blijft.
    let text: SVGTextElement | null = null;
    if (def.label) {
      text = el("text", { "data-connection-label": def.id, "data-link": def.id, "text-anchor": "middle", "dominant-baseline": "middle", "font-family": SUB_FONT, "font-size": 11.5, "font-weight": 500, fill: "var(--fg-muted)", stroke: "var(--stage)", "stroke-width": 4, "paint-order": "stroke", "stroke-linejoin": "round", opacity: 0 });
      text.textContent = def.label;
      this.layers.over.appendChild(text);
    }
    this.connections.set(def.id, { def, groove, line, head, tail, dots, text, path: [], floor: [], length: 0, lastKey: "" });
  }

  /**
   * Pad op de vloer tussen twee objecten: orthogonaal langs het raster (eerst x,
   * dan y) of recht. De uiteinden stoppen aan de rand van de footprint, zodat
   * een pijlpunt of stip zichtbaar is en niet onder het object verdwijnt.
   */
  private floorPath(c: ConnectionDef, state: SceneState, routed: Map<string, [number, number][]> = new Map()): [number, number][] {
    const a = state.objects[c.from];
    const b = state.objects[c.to];
    if (isFlat()) return this.diagramPath(c, state, routed);
    const pts: [number, number][] = c.shape === "straight" || c.shape === "arc" ? [[a.x, a.y], [b.x, b.y]] : [[a.x, a.y], [b.x, a.y], [b.x, b.y]];
    const fromDef = this.objects.get(c.from)?.def;
    const toDef = this.objects.get(c.to)?.def;
    if (fromDef && pts.length >= 2) pts[0] = exitPoint(pts[0], pts[1], footprint(fromDef));
    if (toDef && pts.length >= 2) pts[pts.length - 1] = exitPoint(pts[pts.length - 1], pts[pts.length - 2], footprint(toDef));
    return pts;
  }

  /**
   * Diagram: een haakse route die geen andere blokken kruist. Kandidaten: recht (als de twee
   * op één lijn staan), eerst horizontaal, eerst verticaal, een Z via het midden, en een omweg
   * onder of boven de rij langs. De route met de minste botsingen wint, daarna de kortste met
   * de minste knikken. De uiteinden stoppen aan de rand van het blok.
   */
  private diagramPath(c: ConnectionDef, state: SceneState, routed: Map<string, [number, number][]>): [number, number][] {
    const a = state.objects[c.from];
    const b = state.objects[c.to];
    const fa = this.objects.get(c.from)?.def;
    const fb = this.objects.get(c.to)?.def;
    if (!fa || !fb) return [[a.x, a.y], [b.x, b.y]];
    // De auteur koos een rechte lijn (bijvoorbeeld een ster rond één object): geen route zoeken.
    if (c.shape === "straight") {
      const p0: [number, number] = [a.x, a.y];
      const p1: [number, number] = [b.x, b.y];
      return [exitPoint(p0, p1, footprint(fa)), exitPoint(p1, p0, footprint(fb))];
    }
    const [aw, ad] = footprint(fa);
    const [bw, bd] = footprint(fb);
    // Obstakels: andere blokken (zwaar) en alle labels onder de blokken, ook het eigen label (licht).
    const obstacles: Array<[number, number, number, number, number]> = [];
    for (const [id, node] of this.objects) {
      const o = state.objects[id];
      if (!o || o.opacity < 0.05) continue;
      const [w, d] = footprint(node.def);
      if (id !== c.from && id !== c.to) obstacles.push([o.x - w / 2 - 0.25, o.y - d / 2 - 0.25, o.x + w / 2 + 0.25, o.y + d / 2 + 0.25, 1000]);
      const lw = Math.max(w, labelWidth((node.def.label ?? "").toUpperCase()) / UNIT, node.def.sub ? subWidth(node.def.sub) / UNIT : 0) / 2;
      obstacles.push([o.x - lw, o.y + d / 2 + 0.35, o.x + lw, o.y + d / 2 + 2.0, 300]);
    }
    // Andere lijnen: een kruising kost iets, over dezelfde lijn lopen meer.
    for (const [id, floor] of routed) {
      if (id === c.id || floor.length < 2 || (state.connections[id]?.drawn ?? 0) < 0.01) continue;
      for (let i = 1; i < floor.length; i++) {
        const [p, q] = [floor[i - 1], floor[i]];
        obstacles.push([Math.min(p[0], q[0]) - 0.05, Math.min(p[1], q[1]) - 0.05, Math.max(p[0], q[0]) + 0.05, Math.max(p[1], q[1]) + 0.05, 150]);
      }
    }
    const P = (x: number, y: number): [number, number] => [x, y];
    const cands: Array<[number, number][]> = [];
    const aligned = Math.abs(a.y - b.y) < 0.05 || Math.abs(a.x - b.x) < 0.05;
    if (aligned) cands.push([P(a.x, a.y), P(b.x, b.y)]);
    cands.push([P(a.x, a.y), P(b.x, a.y), P(b.x, b.y)]);
    cands.push([P(a.x, a.y), P(a.x, b.y), P(b.x, b.y)]);
    const my = (a.y + b.y) / 2;
    const mx = (a.x + b.x) / 2;
    if (Math.abs(a.y - b.y) > 0.05) cands.push([P(a.x, a.y), P(a.x, my), P(b.x, my), P(b.x, b.y)]);
    if (Math.abs(a.x - b.x) > 0.05) cands.push([P(a.x, a.y), P(mx, a.y), P(mx, b.y), P(b.x, b.y)]);
    const below = Math.max(a.y + ad / 2, b.y + bd / 2) + 1.6;
    const above = Math.min(a.y - ad / 2, b.y - bd / 2) - 1.0;
    for (const yy of [below, above]) cands.push([P(a.x, a.y), P(a.x, yy), P(b.x, yy), P(b.x, b.y)]);
    // Zijbanen: via de zijkant van het blok naar buiten, dan op en neer langs het label heen.
    const half = (def: ObjectDef, w: number) => Math.max(w, labelWidth((def.label ?? "").toUpperCase()) / UNIT, def.sub ? subWidth(def.sub) / UNIT : 0) / 2 + 0.6;
    const ha = half(fa, aw);
    const hb = half(fb, bw);
    for (const xx of [a.x + ha, a.x - ha, b.x + hb, b.x - hb]) {
      cands.push([P(a.x, a.y), P(xx, a.y), P(xx, b.y), P(b.x, b.y)]);
      cands.push([P(a.x, a.y), P(xx, a.y), P(xx, my), P(b.x, my), P(b.x, b.y)]);
    }

    const hits = (pts: [number, number][]) => {
      let n = 0;
      for (let i = 1; i < pts.length; i++) {
        const x1 = Math.min(pts[i - 1][0], pts[i][0]);
        const x2 = Math.max(pts[i - 1][0], pts[i][0]);
        const y1 = Math.min(pts[i - 1][1], pts[i][1]);
        const y2 = Math.max(pts[i - 1][1], pts[i][1]);
        for (const r of obstacles) if (x1 < r[2] && x2 > r[0] && y1 < r[3] && y2 > r[1]) n += r[4];
      }
      return n;
    };
    const cost = (pts: [number, number][]) => {
      let len = 0;
      for (let i = 1; i < pts.length; i++) len += Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]);
      return hits(pts) + len + (pts.length - 2) * 1.5;
    };
    const clean = (pts: [number, number][]) => pts.filter((p, i) => i === 0 || Math.abs(p[0] - pts[i - 1][0]) + Math.abs(p[1] - pts[i - 1][1]) > 1e-3);
    let best = clean(cands[0]);
    let bestCost = cost(best);
    for (const cand of cands.slice(1)) {
      const q = clean(cand);
      const k = cost(q);
      if (k < bestCost - 1e-6) {
        best = q;
        bestCost = k;
      }
    }
    if (best.length < 2) return [[a.x, a.y], [b.x, b.y]];
    const pts = best.map((p) => [p[0], p[1]] as [number, number]);
    pts[0] = edgePoint(pts[0], pts[1], [aw, ad]);
    pts[pts.length - 1] = edgePoint(pts[pts.length - 1], pts[pts.length - 2], [bw, bd]);
    return pts;
  }

  /**
   * Diagram: komen meer lijnen aan dezelfde kant van een blok aan, dan krijgen ze elk een eigen
   * aansluitpunt, verdeeld over die zijde en gesorteerd zodat ze elkaar niet kruisen. Het stuk
   * ervoor schuift mee, zodat de lijn haaks blijft.
   */
  private spreadPorts(paths: Map<string, [number, number][]>, state: SceneState) {
    type End = { id: string; at: number; prev: number; side: "l" | "r" | "t" | "b"; node: string; key: number };
    const groups = new Map<string, End[]>();
    for (const [id, pts] of paths) {
      if (pts.length < 3 || (state.connections[id]?.drawn ?? 0) < 0.01) continue;
      const def = this.connections.get(id)!.def;
      for (const [at, prev, node] of [[0, 1, def.from], [pts.length - 1, pts.length - 2, def.to]] as const) {
        const o = state.objects[node];
        if (!o) continue;
        const [ex, ey] = pts[at];
        const side = Math.abs(ex - o.x) > Math.abs(ey - o.y) ? (ex > o.x ? "r" : "l") : ey > o.y ? "b" : "t";
        const key = side === "l" || side === "r" ? pts[prev][1] : pts[prev][0];
        const list = groups.get(`${node}|${side}`) ?? [];
        list.push({ id, at, prev, side, node, key });
        groups.set(`${node}|${side}`, list);
      }
    }
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const def = this.objects.get(list[0].node)?.def;
      if (!def) continue;
      const [w, d] = footprint(def);
      const vertical = list[0].side === "l" || list[0].side === "r";
      const room = (vertical ? d : w) / 2 - 0.35;
      const step = Math.min(0.7, (room * 2) / (list.length - 1));
      list.sort((a, b) => a.key - b.key);
      list.forEach((e, i) => {
        const off = (i - (list.length - 1) / 2) * step;
        const pts = paths.get(e.id)!;
        const axis = vertical ? 1 : 0;
        pts[e.at] = axis ? [pts[e.at][0], pts[e.at][1] + off] : [pts[e.at][0] + off, pts[e.at][1]];
        pts[e.prev] = axis ? [pts[e.prev][0], pts[e.prev][1] + off] : [pts[e.prev][0] + off, pts[e.prev][1]];
      });
    }
  }

  render(state: SceneState) {
    // Verbindingen op de vloer. Deeltjes meten hun positie langs het pad van dit frame.
    // Vaste volgorde, binnen dit frame: elke lijn ontwijkt de lijnen die al gelegd zijn. (Eerst ontweken
    // lijnen elkaars pad van het vórige frame; dan sprongen twee lijnen elk frame heen en weer.)
    const paths = new Map<string, [number, number][]>();
    for (const [id, node] of this.connections) paths.set(id, this.floorPath(node.def, state, paths));
    if (isFlat()) this.spreadPorts(paths, state);
    for (const [id, node] of this.connections) {
      const s = state.connections[id];
      const fp = paths.get(id)!;
      const key = fp.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("|");
      if (key !== node.lastKey) {
        node.floor = fp;
        node.path = fp.map(([x, y]) => project({ x, y, z: 0 }));
        node.length = 0;
        for (let i = 1; i < node.path.length; i++) node.length += Math.hypot(node.path[i].x - node.path[i - 1].x, node.path[i].y - node.path[i - 1].y);
        const pts = polygon(node.path);
        node.groove.setAttribute("points", pts);
        node.line.setAttribute("points", pts);
        if (node.text) {
          // Midden van het langste stuk: daar is de meeste ruimte en hoort het label bij één richting.
          let best = 1;
          let bestLen = -1;
          for (let i = 1; i < node.path.length; i++) {
            const l = Math.hypot(node.path[i].x - node.path[i - 1].x, node.path[i].y - node.path[i - 1].y);
            if (l > bestLen) {
              bestLen = l;
              best = i;
            }
          }
          const a = node.path[best - 1];
          const b = node.path[best];
          const horizontal = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
          node.text.setAttribute("x", ((a.x + b.x) / 2 + (horizontal ? 0 : 6)).toFixed(1));
          node.text.setAttribute("y", ((a.y + b.y) / 2 - (horizontal ? 9 : 0)).toFixed(1));
          node.text.setAttribute("text-anchor", horizontal ? "middle" : "start");
        }
        // Pijlpunten en stippen aan de uiteinden, op de vloer, in de richting van het laatste stuk.
        const n = fp.length;
        node.head.setAttribute("points", arrowHead(fp[n - 2], fp[n - 1]));
        node.tail.setAttribute("points", arrowHead(fp[1], fp[0]));
        const [c0, c1] = Array.from(node.dots.children) as SVGCircleElement[];
        const p0 = project({ x: fp[0][0], y: fp[0][1], z: 0 });
        const p1 = project({ x: fp[n - 1][0], y: fp[n - 1][1], z: 0 });
        c0.setAttribute("cx", p0.x.toFixed(1));
        c0.setAttribute("cy", p0.y.toFixed(1));
        c1.setAttribute("cx", p1.x.toFixed(1));
        c1.setAttribute("cy", p1.y.toFixed(1));
        node.lastKey = key;
      }
      const visible = s.drawn > 0.001;
      node.groove.style.display = visible ? "" : "none";
      node.line.style.display = visible ? "" : "none";
      const shape = CONNECTOR[node.def.kind];
      const full = s.drawn > 0.995;
      const endColor = s.active ? EDGE : "var(--fg-subtle)";
      node.head.setAttribute("opacity", visible && full && (shape.head || node.def.arrow) ? "1" : "0");
      node.tail.setAttribute("opacity", visible && full && shape.tail ? "1" : "0");
      node.dots.setAttribute("opacity", visible && full && shape.dots ? "1" : "0");
      node.head.setAttribute("fill", endColor);
      node.tail.setAttribute("fill", endColor);
      node.dots.setAttribute("fill", endColor);
      if (node.text) node.text.setAttribute("opacity", visible && full && !this.hideLinkLabels && (!this.labelLinks || this.labelLinks.has(node.def.id)) ? (s.active ? "1" : "0.92") : "0");
      if (visible) {
        const dash = `${node.length * s.drawn} ${node.length}`;
        const dashed = node.def.style === "dashed" || shape.dashed;
        node.groove.setAttribute("stroke-dasharray", full ? "" : dash);
        node.line.setAttribute("stroke-dasharray", dashed && full ? "4 4" : full ? "" : dash);
        node.line.setAttribute("stroke", endColor);
        node.line.setAttribute("stroke-width", s.active ? String(shape.width + 0.3) : String(shape.width));
      }
    }

    // Objecten: verschuiven, dimmen, ring en badge.
    const order: Array<{ id: string; key: number }> = [];
    const infos: Array<{ node: ObjectNode; o: ObjectState; floor: Vec2[]; top: Vec2[] }> = [];
    for (const [id, node] of this.objects) {
      const o = state.objects[id];
      const lift = o.lift + (o.highlight > 0.01 ? 0.12 * o.highlight : 0);
      const p = project({ x: o.x, y: o.y, z: o.z + lift });
      const dx = p.x - node.base.x;
      const dy = p.y - node.base.y;
      const scale = o.scale * (1 + o.pulse * 0.03);
      node.g.setAttribute("transform", scale === 1 ? `translate(${dx.toFixed(2)} ${dy.toFixed(2)})` : `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) scale(${scale.toFixed(3)}) translate(${(-node.base.x).toFixed(2)} ${(-node.base.y).toFixed(2)})`);
      const opacity = o.opacity * (o.status === "waiting" ? 0.3 : 1);
      node.g.setAttribute("opacity", opacity.toFixed(3));
      node.g.style.display = o.opacity > 0.001 ? "" : "none";
      node.label.style.display = o.opacity > 0.02 ? "" : "none";
      node.label.setAttribute("opacity", opacity.toFixed(3));

      const corners = footprintCorners(node.def, o, lift);
      // Vloerring bij een actieve of veranderde toestand.
      // Diagram: "gelukt" toont alleen het vinkje op de hoek, zodat een afgerond schema rustig blijft.
      const ringState = o.status !== "idle" && o.status !== "waiting" && !(isFlat() && o.status === "ok") ? o.status : o.highlight > 0.01 ? "active" : null;
      if (ringState && o.opacity > 0.02) {
        const [w, d] = footprint(node.def);
        const m = isFlat() ? 0.28 : 0.35;
        const pts = [[-w / 2 - m, -d / 2 - m], [w / 2 + m, -d / 2 - m], [w / 2 + m, d / 2 + m], [-w / 2 - m, d / 2 + m]].map(([x, y]) => project({ x: o.x + x, y: o.y + y, z: o.z + 0.005 }));
        const hue = hueOf(node.def);
        const col = ringState === "active" ? `var(--ink-${hue === "paper" || hue === "ink" ? "clay" : hue})` : STATE_COLOR[o.status];
        node.ring.setAttribute("points", polygon(pts));
        node.ring.setAttribute("stroke", col);
        node.ring.setAttribute("fill", col);
        node.ring.setAttribute("fill-opacity", isFlat() ? "0.06" : "0.1");
        node.ring.setAttribute("stroke-dasharray", ringState === "busy" ? "3 4" : "");
        node.ring.setAttribute("data-busy", ringState === "busy" ? "1" : "0");
        node.ring.setAttribute("opacity", (o.opacity * (ringState === "active" ? o.highlight : 1)).toFixed(2));
      } else {
        node.ring.setAttribute("opacity", "0");
      }
      // Badge boven het object bij gelukt, fout of waarschuwing.
      if ((o.status === "error" || o.status === "warn" || (o.status === "ok" && (!this.badgeObjects || this.badgeObjects.has(id)))) && o.opacity > 0.02) {
        // Diagram: op de rechterbovenhoek van de kaart. Isometrisch: zwevend boven de top.
        const [bw, bd] = footprint(node.def);
        const t = isFlat() ? project({ x: o.x + bw / 2, y: o.y - bd / 2, z: 0 }) : project({ x: o.x, y: o.y, z: o.z + lift + topOf(node.def) });
        node.badge.setAttribute("transform", `translate(${t.x.toFixed(1)} ${(t.y - (isFlat() ? 0 : 16)).toFixed(1)})`);
        node.badge.setAttribute("opacity", o.opacity.toFixed(2));
        node.badge.querySelector("circle")!.setAttribute("fill", STATE_COLOR[o.status]);
        (node.badge.querySelector("[data-ok]") as SVGElement).style.display = o.status === "ok" ? "" : "none";
        (node.badge.querySelector("[data-alert]") as SVGElement).style.display = o.status === "ok" ? "none" : "";
      } else {
        node.badge.setAttribute("opacity", "0");
      }
      order.push({ id, key: depthKey({ x: o.x, y: o.y, z: o.z }) });
      infos.push({ node, o, floor: corners.floor, top: corners.top });
    }
    // Dieptesortering: alleen de DOM aanraken als de volgorde echt verandert.
    order.sort((a, b) => a.key - b.key);
    const sig = order.map((x) => x.id).join("|");
    if (sig !== this.lastOrder) {
      for (const { id } of order) this.layers.objects.appendChild(this.objects.get(id)!.g);
      this.lastOrder = sig;
    }

    this.placeLabels(infos);
    this.avoidLinkLabels(infos);
    this.renderParticles(state);
  }

  /** Plekken van de objectlabels van dit frame (voor de lijnlabels). */
  private labelBoxes: Array<{ x0: number; y0: number; x1: number; y1: number }> = [];

  /**
   * Een lijnlabel mag geen object of objectlabel raken. Probeer het midden van elk stuk van de lijn,
   * het langste eerst; past het nergens, dan geen label (beter geen tekst dan tekst over tekst).
   */
  private avoidLinkLabels(infos: Array<{ node: ObjectNode; o: ObjectState; floor: Vec2[]; top: Vec2[] }>) {
    const boxes = [...this.labelBoxes];
    for (const i of infos) {
      if (i.o.opacity <= 0.02) continue;
      const pts = [...i.floor, ...i.top];
      boxes.push({ x0: Math.min(...pts.map((p) => p.x)), y0: Math.min(...pts.map((p) => p.y)), x1: Math.max(...pts.map((p) => p.x)), y1: Math.max(...pts.map((p) => p.y)) });
    }
    const hit = (b: { x0: number; y0: number; x1: number; y1: number }) => boxes.some((o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0);
    for (const node of this.connections.values()) {
      const t = node.text;
      if (!t || t.getAttribute("opacity") === "0" || node.path.length < 2) continue;
      const w = (node.def.label ?? "").length * 6.4 + 6;
      const h = 15;
      const segs = node.path.slice(1).map((b, k) => ({ a: node.path[k], b, len: Math.hypot(b.x - node.path[k].x, b.y - node.path[k].y) })).sort((x, y) => y.len - x.len);
      let placed = false;
      for (const { a, b } of segs) {
        const horizontal = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
        const x = (a.x + b.x) / 2 + (horizontal ? 0 : 6);
        const y = (a.y + b.y) / 2 - (horizontal ? 9 : 0);
        const box = horizontal ? { x0: x - w / 2, y0: y - h / 2, x1: x + w / 2, y1: y + h / 2 } : { x0: x, y0: y - h / 2, x1: x + w, y1: y + h / 2 };
        if (hit(box)) continue;
        t.setAttribute("x", x.toFixed(1));
        t.setAttribute("y", y.toFixed(1));
        t.setAttribute("text-anchor", horizontal ? "middle" : "start");
        boxes.push(box);
        placed = true;
        break;
      }
      if (!placed) t.setAttribute("opacity", "0");
    }
  }

  /** Labels onder het object (zie labels.ts); een uitgeweken label krijgt een aanwijslijn. */
  private placeLabels(infos: Array<{ node: ObjectNode; o: ObjectState; floor: Vec2[]; top: Vec2[] }>) {
    const prio = (id: string, o: ObjectState) => (id === this.selected ? 4 : o.status === "error" || o.status === "warn" || o.status === "busy" ? 3 : o.highlight > 0.5 ? 3 : o.status === "ok" ? 2 : o.status === "waiting" ? 0 : 1);
    const inputs: LabelInput[] = infos
      .filter((i) => i.o.opacity > 0.02)
      .map((i) => {
        const own = this.subOverride?.get(i.node.def.id);
        const showSub = Boolean(i.node.def.sub) && (this.scene.subs === "all" || i.o.status !== "idle" || i.o.highlight > 0.5 || i.node.def.id === this.selected);
        return { id: i.node.def.id, floor: i.floor, top: i.top, text: (i.node.def.label ?? "").toUpperCase(), sub: own ?? (showSub ? i.node.def.sub! : null), priority: own ? 4 : prio(i.node.def.id, i.o), solid: i.o.opacity > 0.2 };
      });
    const placements = new Map(placeLabels(inputs).map((p) => [p.id, p]));
    this.labelBoxes = Array.from(placements.values()).map((p) => ({ x0: p.x - p.width / 2, y0: p.y - 9, x1: p.x + p.width / 2, y1: p.y + (p.sub ? 22 : 6) }));
    for (const i of infos) {
      const n = i.node;
      const pl = placements.get(n.def.id);
      if (!pl) {
        n.label.style.display = "none";
        continue;
      }
      n.labelText.setAttribute("x", pl.x.toFixed(1));
      n.labelText.setAttribute("y", (pl.y + 1).toFixed(1));
      const txt = n.def.label ?? "";
      if (n.labelText.textContent !== txt) n.labelText.textContent = txt;
      const on = n.def.id === this.selected;
      n.labelPill.setAttribute("opacity", on ? "1" : "0");
      if (on) {
        n.labelPill.setAttribute("x", (pl.x - pl.width / 2 - 4).toFixed(1));
        n.labelPill.setAttribute("y", (pl.y - 10).toFixed(1));
        n.labelPill.setAttribute("width", (pl.width + 8).toFixed(1));
        n.labelPill.setAttribute("height", "21");
      }
      n.labelText.style.fill = on ? "var(--mark-fg)" : "";
      n.labelText.style.stroke = on ? "none" : "";
      if (pl.sub) {
        n.labelSub.style.display = "";
        n.labelSub.setAttribute("x", pl.x.toFixed(1));
        n.labelSub.setAttribute("y", (pl.y + 17).toFixed(1));
        if (n.labelSub.textContent !== pl.sub) n.labelSub.textContent = pl.sub;
      } else {
        n.labelSub.style.display = "none";
      }
      n.leader.setAttribute("opacity", pl.moved ? "1" : "0");
      if (pl.moved) n.leader.setAttribute("points", `${pl.anchorX.toFixed(1)},${pl.anchorY.toFixed(1)} ${pl.x.toFixed(1)},${(pl.y - 12).toFixed(1)}`);
    }
  }

  /** Deeltjes als kleine kubussen (0,34 eenheid) in de kleur van hun herkomst. */
  private renderParticles(state: SceneState) {
    const n = state.particles.length;
    while (this.particles.length < n) {
      const g = el("g", { "data-particle": "" });
      g.innerHTML = `<polygon data-side stroke="${EDGE}" stroke-width="0.9" stroke-linejoin="round"/><polygon data-top stroke="${EDGE}" stroke-width="0.9" stroke-linejoin="round"/>`;
      this.layers.particles.appendChild(g);
      this.particles.push(g);
    }
    for (let i = 0; i < this.particles.length; i++) {
      const g = this.particles[i];
      const pt = state.particles[i];
      const node = pt ? this.connections.get(pt.connection) : null;
      if (!pt || !node || node.floor.length < 2) {
        g.style.display = "none";
        continue;
      }
      const along = pt.direction === "forward" ? pt.progress : 1 - pt.progress;
      // Vervagen binnen 0,5 eenheid van elk uiteinde (de lijn stopt al aan de rand van de footprint).
      const total = this.floorLength(node.floor);
      const d = along * total;
      const fade = Math.min(1, d / 0.5) * Math.min(1, (total - d) / 0.5);
      if (fade <= 0.02) {
        g.style.display = "none";
        continue;
      }
      const q = this.floorAt(node.floor, d);
      const r = 0.17;
      const hh = 0.34;
      const zz = 0.02;
      const t = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([dx, dy]) => project({ x: q[0] + dx, y: q[1] + dy, z: zz + hh }));
      const b = [[r, -r], [r, r], [-r, r]].map(([dx, dy]) => project({ x: q[0] + dx, y: q[1] + dy, z: zz }));
      const tone = TONE[pt.tone] ?? TONE.request;
      g.style.display = "";
      g.setAttribute("opacity", fade.toFixed(2));
      const side = g.querySelector("[data-side]")!;
      const top = g.querySelector("[data-top]")!;
      side.setAttribute("points", polygon(hull(t.concat(b))));
      side.setAttribute("fill", tone.side);
      top.setAttribute("points", polygon(t));
      top.setAttribute("fill", tone.top);
    }
  }

  private floorLength(p: [number, number][]) {
    let L = 0;
    for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    return L;
  }

  private floorAt(p: [number, number][], d: number): [number, number] {
    for (let i = 1; i < p.length; i++) {
      const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (d <= s || i === p.length - 1) {
        const t = s ? Math.max(0, Math.min(1, d / s)) : 0;
        return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t];
      }
      d -= s;
    }
    return p[0];
  }

  /** Aantal deeltjes dat nu zichtbaar is — voor tests en foutopsporing. */
  visibleParticles() {
    return this.particles.filter((c) => c.style.display !== "none").length;
  }

  /** Markeer één object als geselecteerd (of niets); het volgende frame tekent de inktpil. */
  setSelected(id: string | null) {
    this.selected = id;
  }

  destroy() {
    this.svg.textContent = "";
    this.objects.clear();
    this.connections.clear();
    this.particles = [];
  }
}

export { UNIT, escape };

/** Het punt waar een lijn vanuit het middelpunt van een object de rand van zijn footprint verlaat (met 0,2 eenheid marge). */
function exitPoint(center: [number, number], towards: [number, number], fp: [number, number]): [number, number] {
  const dx = towards[0] - center[0];
  const dy = towards[1] - center[1];
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return center;
  const hw = fp[0] / 2 + 0.2;
  const hd = fp[1] / 2 + 0.2;
  const tx = Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : Infinity;
  const ty = Math.abs(dy) > 1e-6 ? hd / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty, 0.48);
  return [center[0] + dx * t, center[1] + dy * t];
}

/** Pijlpunt op de vloer: driehoek met de punt op `tip`, wijzend van `from` af. */
function arrowHead(from: [number, number], tip: [number, number]): string {
  const dx = tip[0] - from[0];
  const dy = tip[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const L = 0.42;
  const W = 0.2;
  const base: [number, number] = [tip[0] - ux * L, tip[1] - uy * L];
  const pts = [tip, [base[0] - uy * W, base[1] + ux * W], [base[0] + uy * W, base[1] - ux * W]].map(([x, y]) => project({ x, y, z: 0.003 }));
  return polygon(pts);
}

/** Diagram: het punt waar een haakse lijn de rand van een blok verlaat (met 0,25 eenheid lucht). */
function edgePoint(center: [number, number], towards: [number, number], fp: [number, number]): [number, number] {
  const dx = towards[0] - center[0];
  const dy = towards[1] - center[1];
  if (Math.abs(dx) >= Math.abs(dy)) return [center[0] + Math.sign(dx) * (fp[0] / 2 + 0.25), center[1]];
  return [center[0], center[1] + Math.sign(dy) * (fp[1] / 2 + 0.25)];
}
