import { TILE, depthKey, project, type Vec2 } from "./iso";
import { KIND_FAMILY, KIND_HEIGHT, KIND_HUE, KIND_RADIUS, hueVars, primitiveMarkup } from "./primitives";
import type { ConnectionDef, ObjectDef, ObjectState, SceneDef, SceneState } from "./types";
import { sceneDefs } from "./visuals/defs";

/**
 * SVG-renderer.
 *
 * Bouwt de scène één keer op in de DOM en werkt daarna per frame alleen
 * attributen bij: transform, opacity, dashoffset, cx/cy. Geen React in de
 * frame-lus, geen hertekenen van vormen. Deeltjes komen uit een pool en
 * volgen de werkelijk getekende paden via getPointAtLength, zodat ze ook
 * kloppen als een verbinding net nog getekend wordt of een object beweegt.
 */
const SVG = "http://www.w3.org/2000/svg";

type ObjectNode = { def: ObjectDef; g: SVGGElement; ring: SVGGElement; status: SVGGElement; body: SVGGElement };
type ConnectionNode = { def: ConnectionDef; path: SVGPathElement; length: number; lastD: string; dashed: boolean };

const STATUS_COLOR: Record<ObjectState["status"], string> = {
  idle: "transparent",
  busy: "var(--accent)",
  ok: "var(--pkt-response)",
  warn: "var(--pkt-event)",
  error: "var(--coral)",
  waiting: "var(--fg-subtle)",
};

export const TONE: Record<string, string> = {
  request: "var(--pkt-request)",
  response: "var(--pkt-response)",
  ok: "var(--pkt-response)",
  event: "var(--pkt-event)",
  error: "var(--coral)",
};

export const TONE_LABEL: Record<string, string> = { request: "verzoek", response: "antwoord", ok: "antwoord", event: "gebeurtenis", error: "fout" };

export class SceneRenderer {
  private objects = new Map<string, ObjectNode>();
  private connections = new Map<string, ConnectionNode>();
  private particlePool: SVGCircleElement[] = [];
  private layers: { floor: SVGGElement; connections: SVGGElement; objects: SVGGElement; particles: SVGGElement };
  private lastOrder = "";

  constructor(
    private svg: SVGSVGElement,
    private scene: SceneDef,
  ) {
    svg.textContent = "";
    const defs = document.createElementNS(SVG, "defs");
    defs.innerHTML = sceneDefs();
    svg.appendChild(defs);
    const mk = (cls: string) => {
      const g = document.createElementNS(SVG, "g");
      g.setAttribute("class", cls);
      svg.appendChild(g);
      return g;
    };
    this.layers = { floor: mk("scene-floor"), connections: mk("scene-connections"), objects: mk("scene-objects"), particles: mk("scene-particles") };
    this.buildFloor();
    for (const c of scene.connections) this.buildConnection(c);
    for (const o of scene.objects) this.buildObject(o);
  }

  /** Rastermotief dat naar de randen vervaagt: een vloer zonder de aandacht te trekken. */
  private buildFloor() {
    const rect = document.createElementNS(SVG, "rect");
    rect.setAttribute("x", "-5000");
    rect.setAttribute("y", "-5000");
    rect.setAttribute("width", "10000");
    rect.setAttribute("height", "10000");
    rect.setAttribute("fill", "url(#hv-grid)");
    rect.setAttribute("mask", "url(#hv-grid-mask)");
    this.layers.floor.appendChild(rect);
  }

  private buildObject(def: ObjectDef) {
    const g = document.createElementNS(SVG, "g");
    g.setAttribute("data-object", def.id);
    g.setAttribute("style", hueVars(def.hue ?? KIND_HUE[def.kind] ?? "sky"));
    g.innerHTML = primitiveMarkup(def);
    this.layers.objects.appendChild(g);
    this.objects.set(def.id, {
      def,
      g,
      ring: g.querySelector('[data-part="ring"]') as SVGGElement,
      status: g.querySelector('[data-part="status"]') as SVGGElement,
      body: g.querySelector('[data-part="body"]') as SVGGElement,
    });
  }

  private buildConnection(def: ConnectionDef) {
    const path = document.createElementNS(SVG, "path");
    path.setAttribute("data-connection", def.id);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "var(--edge)");
    path.setAttribute("stroke-width", "1.7");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    this.layers.connections.appendChild(path);
    this.connections.set(def.id, { def, path, length: 0, lastD: "", dashed: def.style === "dashed" });
  }

  /** Aanhechtpunt: het hart van het object, op halve lichaamshoogte. */
  private anchor(id: string, state: SceneState) {
    const o = state.objects[id];
    const def = this.objects.get(id)?.def;
    const fam = def ? KIND_FAMILY[def.kind] : "prism";
    const h = !def ? 0.3 : fam === "prism" ? KIND_HEIGHT[def.kind] - 0.5 : fam === "cylinder" ? 0.3 : fam === "figure" ? 0.45 : fam === "crowd" ? 0.25 : 0.12;
    return project({ x: o.x, y: o.y, z: o.z + h + o.lift });
  }

  private radius(id: string) {
    const def = this.objects.get(id)?.def;
    return def ? KIND_RADIUS[KIND_FAMILY[def.kind]] * def.size : 40;
  }

  /** Pad tussen twee objecten, ingekort tot aan de rand van beide silhouetten. */
  private pathFor(c: ConnectionDef, state: SceneState) {
    const a = this.anchor(c.from, state);
    const b = this.anchor(c.to, state);
    const ra = this.radius(c.from);
    const rb = this.radius(c.to);
    if (c.shape === "route") {
      const oa = state.objects[c.from];
      const ob = state.objects[c.to];
      const corner = project({ x: ob.x, y: oa.y, z: oa.z + 0.2 });
      const p1 = trim(a, corner, ra);
      const p2 = trim(b, corner, rb);
      const r = 10;
      const c1 = towards(corner, p1, r);
      const c2 = towards(corner, p2, r);
      return `M ${pt(p1)} L ${pt(c1)} Q ${pt(corner)} ${pt(c2)} L ${pt(p2)}`;
    }
    const p1 = trim(a, b, ra);
    const p2 = trim(b, a, rb);
    if (c.shape === "arc") {
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2 - Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.22;
      return `M ${pt(p1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${pt(p2)}`;
    }
    return `M ${pt(p1)} L ${pt(p2)}`;
  }

  render(state: SceneState) {
    // Verbindingen eerst: deeltjes meten hun positie langs het pad van dit frame.
    for (const [id, node] of this.connections) {
      const s = state.connections[id];
      const d = this.pathFor(node.def, state);
      if (d !== node.lastD) {
        node.path.setAttribute("d", d);
        node.length = node.path.getTotalLength();
        node.lastD = d;
      }
      const visible = s.drawn > 0.001;
      node.path.style.display = visible ? "" : "none";
      if (visible) {
        const full = s.drawn > 0.995;
        if (node.dashed && full) {
          node.path.setAttribute("stroke-dasharray", "6 5");
          node.path.setAttribute("stroke-dashoffset", "0");
        } else {
          node.path.setAttribute("stroke-dasharray", `${node.length}`);
          node.path.setAttribute("stroke-dashoffset", `${node.length * (1 - s.drawn)}`);
        }
        node.path.setAttribute("stroke", s.active ? "var(--edge)" : "var(--fg-subtle)");
        if (node.def.arrow && full) node.path.setAttribute("marker-end", s.active ? "url(#hv-arrow)" : "url(#hv-arrow-muted)");
        else node.path.removeAttribute("marker-end");
      }
    }

    // Objecten.
    const order: Array<{ id: string; key: number }> = [];
    for (const [id, node] of this.objects) {
      const o = state.objects[id];
      const p = project({ x: o.x, y: o.y, z: o.z });
      const lift = o.lift * TILE;
      const scale = o.scale * node.def.size * (1 + o.pulse * 0.04);
      node.g.setAttribute("transform", `translate(${p.x.toFixed(2)} ${(p.y - lift).toFixed(2)}) scale(${scale.toFixed(3)})`);
      node.g.setAttribute("opacity", o.opacity.toFixed(3));
      node.g.style.display = o.opacity > 0.001 ? "" : "none";
      node.ring.setAttribute("opacity", (o.highlight * 0.9).toFixed(2));
      const statusOn = o.status !== "idle";
      node.status.setAttribute("opacity", statusOn ? "1" : "0");
      if (statusOn) node.status.style.setProperty("--prim-status", STATUS_COLOR[o.status]);
      order.push({ id, key: depthKey(o) });
    }
    // Dieptesortering: alleen de DOM aanraken als de volgorde echt verandert.
    order.sort((a, b) => a.key - b.key);
    const sig = order.map((x) => x.id).join("|");
    if (sig !== this.lastOrder) {
      for (const { id } of order) this.layers.objects.appendChild(this.objects.get(id)!.g);
      this.lastOrder = sig;
    }

    // Deeltjes uit de pool.
    const n = state.particles.length;
    while (this.particlePool.length < n) {
      const c = document.createElementNS(SVG, "circle");
      c.setAttribute("r", "4.4");
      c.setAttribute("data-particle", "");
      this.layers.particles.appendChild(c);
      this.particlePool.push(c);
    }
    for (let i = 0; i < this.particlePool.length; i++) {
      const c = this.particlePool[i];
      const pt = state.particles[i];
      if (!pt) {
        c.style.display = "none";
        continue;
      }
      const node = this.connections.get(pt.connection);
      if (!node || node.length === 0) {
        c.style.display = "none";
        continue;
      }
      const along = pt.direction === "forward" ? pt.progress : 1 - pt.progress;
      const pos = node.path.getPointAtLength(along * node.length);
      c.style.display = "";
      c.setAttribute("cx", pos.x.toFixed(2));
      c.setAttribute("cy", pos.y.toFixed(2));
      c.setAttribute("fill", TONE[pt.tone]);
      c.setAttribute("stroke", "var(--edge)");
      c.setAttribute("stroke-width", "1.4");
    }
  }

  /** Aantal deeltjes dat nu zichtbaar is — voor tests en foutopsporing. */
  visibleParticles() {
    return this.particlePool.filter((c) => c.style.display !== "none").length;
  }

  destroy() {
    this.svg.textContent = "";
    this.objects.clear();
    this.connections.clear();
    this.particlePool = [];
  }
}

function pt(p: Vec2) {
  return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
}

/** Punt op afstand `r` van `from` in de richting van `to`; nooit voorbij het midden. */
function trim(from: Vec2, to: Vec2, r: number): Vec2 {
  const d = Math.hypot(to.x - from.x, to.y - from.y);
  if (d === 0) return from;
  const t = Math.min(r, d / 2 - 4) / d;
  return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
}

function towards(from: Vec2, to: Vec2, r: number): Vec2 {
  const d = Math.hypot(to.x - from.x, to.y - from.y);
  if (d === 0) return from;
  const t = Math.min(r, d) / d;
  return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
}
