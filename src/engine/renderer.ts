import { TILE, depthKey, project } from "./iso";
import { KIND_HEIGHT, KIND_HUE, hueVars, primitiveMarkup } from "./primitives";
import type { ConnectionDef, ObjectDef, ObjectState, SceneDef, SceneState } from "./types";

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
type ConnectionNode = { def: ConnectionDef; path: SVGPathElement; length: number; lastD: string };

const STATUS_COLOR: Record<ObjectState["status"], string> = {
  idle: "transparent",
  busy: "var(--accent)",
  ok: "var(--ink-mint)",
  warn: "var(--ink-lemon)",
  error: "var(--coral)",
  waiting: "var(--fg-subtle)",
};

const TONE: Record<string, string> = {
  request: "var(--accent)",
  response: "var(--ink-mint)",
  ok: "var(--ink-mint)",
  error: "var(--coral)",
};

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
    const mk = (cls: string) => {
      const g = document.createElementNS(SVG, "g");
      g.setAttribute("class", cls);
      svg.appendChild(g);
      return g;
    };
    svg.textContent = "";
    this.layers = { floor: mk("scene-floor"), connections: mk("scene-connections"), objects: mk("scene-objects"), particles: mk("scene-particles") };
    this.buildFloor();
    for (const c of scene.connections) this.buildConnection(c);
    for (const o of scene.objects) this.buildObject(o);
  }

  /** Fijn isometrisch raster: geeft het podium een vloer zonder de aandacht te trekken. */
  private buildFloor() {
    const g = this.layers.floor;
    const n = 14;
    for (let i = -n; i <= n; i++) {
      const a = project({ x: i, y: -n, z: 0 });
      const b = project({ x: i, y: n, z: 0 });
      const c = project({ x: -n, y: i, z: 0 });
      const d = project({ x: n, y: i, z: 0 });
      for (const [p, q] of [
        [a, b],
        [c, d],
      ]) {
        const line = document.createElementNS(SVG, "line");
        line.setAttribute("x1", p.x.toFixed(1));
        line.setAttribute("y1", p.y.toFixed(1));
        line.setAttribute("x2", q.x.toFixed(1));
        line.setAttribute("y2", q.y.toFixed(1));
        line.setAttribute("stroke", "var(--line)");
        line.setAttribute("stroke-width", "0.6");
        line.setAttribute("opacity", "0.5");
        g.appendChild(line);
      }
    }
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
    path.setAttribute("stroke", "var(--fg-subtle)");
    path.setAttribute("stroke-width", "1.6");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("opacity", "0.9");
    this.layers.connections.appendChild(path);
    this.connections.set(def.id, { def, path, length: 0, lastD: "" });
  }

  /** Aanhechtpunt van een verbinding: het hart van het object, iets boven de vloer. */
  private anchor(id: string, state: SceneState) {
    const o = state.objects[id];
    const def = this.objects.get(id)?.def;
    const h = def ? Math.min(KIND_HEIGHT[def.kind], 0.7) * 0.5 : 0.3;
    return project({ x: o.x, y: o.y, z: o.z + h + o.lift });
  }

  private pathFor(c: ConnectionDef, state: SceneState) {
    const a = this.anchor(c.from, state);
    const b = this.anchor(c.to, state);
    if (c.shape === "arc") {
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.22;
      return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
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
        node.path.setAttribute("stroke-dasharray", `${node.length}`);
        node.path.setAttribute("stroke-dashoffset", `${node.length * (1 - s.drawn)}`);
        node.path.setAttribute("stroke", s.active ? "var(--fg-muted)" : "var(--fg-subtle)");
      }
    }

    // Objecten.
    const order: Array<{ id: string; key: number }> = [];
    for (const [id, node] of this.objects) {
      const o = state.objects[id];
      const p = project({ x: o.x, y: o.y, z: o.z });
      const lift = o.lift * TILE;
      const scale = o.scale * (1 + o.pulse * 0.04);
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
      c.setAttribute("r", "4");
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
      c.setAttribute("stroke", "var(--bg-elevated)");
      c.setAttribute("stroke-width", "1.5");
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
