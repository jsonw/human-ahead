import { UNIT, depthKey, hull, polygon, project, type Vec2 } from "./iso";
import { footprint, footprintCorners, hueOf, primitiveMarkup, topOf } from "./primitives";
import type { ConnectionDef, ObjectDef, ObjectState, SceneDef, SceneState } from "./types";
import { placeLabels, type LabelInput } from "./labels";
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
type ConnectionNode = { def: ConnectionDef; groove: SVGPolylineElement; line: SVGPolylineElement; path: Vec2[]; floor: [number, number][]; length: number; lastKey: string };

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

const LABEL_FONT = "var(--font-mono)";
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
  private layers: { floor: SVGGElement; rings: SVGGElement; objects: SVGGElement; particles: SVGGElement; over: SVGGElement };
  private lastOrder = "";

  constructor(
    private svg: SVGSVGElement,
    private scene: SceneDef,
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
    const g = el("g", { "data-object": def.id });
    g.innerHTML = primitiveMarkup(def);
    this.layers.objects.appendChild(g);
    const ring = el("polygon", { "data-part": "ring", fill: "none", "stroke-width": 1.4, "stroke-linejoin": "round", opacity: 0 });
    this.layers.rings.appendChild(ring);
    const label = el("g", { "data-part": "label" });
    const pill = el("rect", { rx: 3, fill: EDGE, opacity: 0 });
    const text = el("text", { "text-anchor": "middle", "font-family": LABEL_FONT, "font-size": 10.5, "font-weight": 500, "letter-spacing": 0.8, fill: "var(--fg)", stroke: "var(--stage)", "stroke-width": 3.2, "paint-order": "stroke", "stroke-linejoin": "round" });
    const sub = el("text", { "text-anchor": "middle", "font-family": SUB_FONT, "font-size": 11.5, fill: "var(--fg-subtle)", stroke: "var(--stage)", "stroke-width": 3.2, "paint-order": "stroke", "stroke-linejoin": "round" });
    const leader = el("polyline", { fill: "none", stroke: "var(--fg-subtle)", "stroke-width": 0.8, "stroke-dasharray": "2 2", opacity: 0 });
    label.append(leader, pill, text, sub);
    this.layers.over.appendChild(label);
    const badge = el("g", { "data-part": "badge", opacity: 0 });
    badge.innerHTML = `<circle r="7.5" stroke="var(--stage)" stroke-width="1.5"/><polyline data-ok points="-3.2,0 -0.8,2.4 3.4,-2.6" fill="none" stroke="var(--fg-inverse)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><g data-alert><line x1="0" y1="-3.6" x2="0" y2="0.8" stroke="var(--fg-inverse)" stroke-width="1.7" stroke-linecap="round"/><circle cy="3.3" r="1" fill="var(--fg-inverse)"/></g>`;
    this.layers.over.appendChild(badge);
    this.objects.set(def.id, { def, g, base: project(def.at), ring, badge, label, labelText: text, labelSub: sub, labelPill: pill, leader });
  }

  private buildConnection(def: ConnectionDef) {
    const groove = el("polyline", { "data-connection": def.id, fill: "none", stroke: "var(--groove)", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" });
    const line = el("polyline", { fill: "none", stroke: "var(--fg-subtle)", "stroke-width": 1.1, "stroke-linecap": "round", "stroke-linejoin": "round" });
    this.layers.floor.append(groove, line);
    this.connections.set(def.id, { def, groove, line, path: [], floor: [], length: 0, lastKey: "" });
  }

  /** Pad op de vloer tussen twee objecten: orthogonaal langs het raster, eerst x dan y. */
  private floorPath(c: ConnectionDef, state: SceneState): [number, number][] {
    const a = state.objects[c.from];
    const b = state.objects[c.to];
    if (c.shape === "straight" || c.shape === "arc") return [[a.x, a.y], [b.x, b.y]];
    return [[a.x, a.y], [b.x, a.y], [b.x, b.y]];
  }

  render(state: SceneState) {
    // Verbindingen op de vloer. Deeltjes meten hun positie langs het pad van dit frame.
    for (const [id, node] of this.connections) {
      const s = state.connections[id];
      const fp = this.floorPath(node.def, state);
      const key = fp.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("|");
      if (key !== node.lastKey) {
        node.floor = fp;
        node.path = fp.map(([x, y]) => project({ x, y, z: 0 }));
        node.length = 0;
        for (let i = 1; i < node.path.length; i++) node.length += Math.hypot(node.path[i].x - node.path[i - 1].x, node.path[i].y - node.path[i - 1].y);
        const pts = polygon(node.path);
        node.groove.setAttribute("points", pts);
        node.line.setAttribute("points", pts);
        node.lastKey = key;
      }
      const visible = s.drawn > 0.001;
      node.groove.style.display = visible ? "" : "none";
      node.line.style.display = visible ? "" : "none";
      if (visible) {
        const full = s.drawn > 0.995;
        const dash = `${node.length * s.drawn} ${node.length}`;
        node.groove.setAttribute("stroke-dasharray", full ? "" : dash);
        node.line.setAttribute("stroke-dasharray", node.def.style === "dashed" && full ? "4 4" : full ? "" : dash);
        node.line.setAttribute("stroke", s.active ? EDGE : "var(--fg-subtle)");
        node.line.setAttribute("stroke-width", s.active ? "1.4" : "1.1");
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
      const ringState = o.status !== "idle" && o.status !== "waiting" ? o.status : o.highlight > 0.01 ? "active" : null;
      if (ringState && o.opacity > 0.02) {
        const [w, d] = footprint(node.def);
        const m = 0.35;
        const pts = [[-w / 2 - m, -d / 2 - m], [w / 2 + m, -d / 2 - m], [w / 2 + m, d / 2 + m], [-w / 2 - m, d / 2 + m]].map(([x, y]) => project({ x: o.x + x, y: o.y + y, z: o.z + 0.005 }));
        const hue = hueOf(node.def);
        const col = ringState === "active" ? `var(--ink-${hue === "paper" || hue === "ink" ? "clay" : hue})` : STATE_COLOR[o.status];
        node.ring.setAttribute("points", polygon(pts));
        node.ring.setAttribute("stroke", col);
        node.ring.setAttribute("fill", col);
        node.ring.setAttribute("fill-opacity", "0.1");
        node.ring.setAttribute("stroke-dasharray", ringState === "busy" ? "3 4" : "");
        node.ring.setAttribute("opacity", (o.opacity * (ringState === "active" ? o.highlight : 1)).toFixed(2));
      } else {
        node.ring.setAttribute("opacity", "0");
      }
      // Badge boven het object bij gelukt, fout of waarschuwing.
      if ((o.status === "ok" || o.status === "error" || o.status === "warn") && o.opacity > 0.02) {
        const t = project({ x: o.x, y: o.y, z: o.z + lift + topOf(node.def) });
        node.badge.setAttribute("transform", `translate(${t.x.toFixed(1)} ${(t.y - 16).toFixed(1)})`);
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
    this.renderParticles(state);
  }

  /** Labels onder het object (zie labels.ts); een uitgeweken label krijgt een aanwijslijn. */
  private placeLabels(infos: Array<{ node: ObjectNode; o: ObjectState; floor: Vec2[]; top: Vec2[] }>) {
    const prio = (id: string, o: ObjectState) => (id === this.selected ? 4 : o.status === "error" || o.status === "warn" || o.status === "busy" ? 3 : o.highlight > 0.5 ? 3 : o.status === "ok" ? 2 : o.status === "waiting" ? 0 : 1);
    const inputs: LabelInput[] = infos
      .filter((i) => i.o.opacity > 0.02)
      .map((i) => {
        const showSub = Boolean(i.node.def.sub) && (this.scene.subs === "all" || i.o.status !== "idle" || i.o.highlight > 0.5 || i.node.def.id === this.selected);
        return { id: i.node.def.id, floor: i.floor, top: i.top, text: (i.node.def.label ?? "").toUpperCase(), sub: showSub ? i.node.def.sub! : null, priority: prio(i.node.def.id, i.o), solid: i.o.opacity > 0.2 };
      });
    const placements = new Map(placeLabels(inputs).map((p) => [p.id, p]));
    for (const i of infos) {
      const n = i.node;
      const pl = placements.get(n.def.id);
      if (!pl) {
        n.label.style.display = "none";
        continue;
      }
      n.labelText.setAttribute("x", pl.x.toFixed(1));
      n.labelText.setAttribute("y", (pl.y + 1).toFixed(1));
      const txt = (n.def.label ?? "").toUpperCase();
      if (n.labelText.textContent !== txt) n.labelText.textContent = txt;
      const on = n.def.id === this.selected;
      n.labelPill.setAttribute("opacity", on ? "1" : "0");
      if (on) {
        n.labelPill.setAttribute("x", (pl.x - pl.width / 2).toFixed(1));
        n.labelPill.setAttribute("y", (pl.y - 8).toFixed(1));
        n.labelPill.setAttribute("width", pl.width.toFixed(1));
        n.labelPill.setAttribute("height", "16");
      }
      n.labelText.style.fill = on ? "var(--bg)" : "";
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
      // Vervagen binnen 0,8 eenheid van elk uiteinde.
      const total = this.floorLength(node.floor);
      const d = along * total;
      const fade = Math.min(1, d / 0.8) * Math.min(1, (total - d) / 0.8);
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
