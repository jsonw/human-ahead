"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { LIGHT_TOKENS } from "@/engine/tokens";

/** Kleur uit het thema van de pagina (licht of donker); valt terug op de lichte tokens. */
function cssVar(el: Element, name: string) {
  const v = getComputedStyle(el).getPropertyValue(name).trim();
  return v || LIGHT_TOKENS[name];
}
import { EMBEDDINGS, neighbours, type Point } from "@/lab/toy-model";

/**
 * Dezelfde ruimte als het 2D-lab, maar echt driedimensionaal: draai hem
 * en zie dat buren buren blijven. Three.js laadt alleen hier, lazy, en
 * tekent alleen punten, lijnen en labels; kleuren komen uit de tokens.
 */
const GROUP_COLOR: Record<Point["group"], string> = { klantcontact: "--mat-peach-right", geld: "--mat-lavender-right", techniek: "--mat-sky-right", dieren: "--mat-lemon-right" };

function labelSprite(text: string, color: string) {
  const c = document.createElement("canvas");
  const s = 2;
  c.width = 160 * s;
  c.height = 32 * s;
  const ctx = c.getContext("2d")!;
  ctx.scale(s, s);
  ctx.font = "500 11px JetBrains Mono, ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(text.toUpperCase(), 80, 16);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(0.5, 0.1, 1);
  return sp;
}

type Scene3D = { renderer: THREE.WebGLRenderer; scene: THREE.Scene; camera: THREE.PerspectiveCamera; controls: OrbitControls; points: Map<string, THREE.Mesh>; lines: THREE.Group; raf: number };

function applySelection(s: Scene3D, el: Element, selected: string) {
  const ink = new THREE.Color(cssVar(el, "--edge"));
  for (const [word, m] of s.points) {
    const p = EMBEDDINGS.find((e) => e.word === word)!;
    (m.material as THREE.MeshBasicMaterial).color = word === selected ? ink : new THREE.Color(cssVar(el, GROUP_COLOR[p.group]));
    m.scale.setScalar(word === selected ? 1.6 : 1);
  }
  s.lines.clear();
  const from = EMBEDDINGS.find((e) => e.word === selected);
  if (!from) return;
  for (const n of neighbours(selected, 3)) {
    const to = EMBEDDINGS.find((e) => e.word === n.word)!;
    const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...from.v), new THREE.Vector3(...to.v)]);
    const line = new THREE.Line(g, new THREE.LineDashedMaterial({ color: ink, dashSize: 0.03, gapSize: 0.02 }));
    line.computeLineDistances();
    s.lines.add(line);
  }
}

export function EmbeddingSpace3D({ selected, onSelect }: { selected: string; onSelect: (w: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef<Scene3D | null>(null);
  const selectRef = useRef(onSelect);
  useEffect(() => {
    selectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.clientWidth;
    const h = 320;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(1.9, 1.5, 2.3);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.5, 0.45, 0.5);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 1.2;
    controls.maxDistance = 4;

    // Assenkruis in --line-strong en de drie vlakken als raster.
    const lineCol = new THREE.Color(cssVar(el, "--line-strong"));
    const grid = new THREE.GridHelper(1, 4, lineCol, lineCol);
    grid.position.set(0.5, 0, 0.5);
    scene.add(grid);
    const axes = new THREE.AxesHelper(1);
    (axes.material as THREE.LineBasicMaterial).color = lineCol;
    scene.add(axes);

    const points = new Map<string, THREE.Mesh>();
    const geo = new THREE.SphereGeometry(0.028, 16, 16);
    for (const p of EMBEDDINGS) {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(cssVar(el, GROUP_COLOR[p.group])) });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(p.v[0], p.v[1], p.v[2]);
      m.userData.word = p.word;
      scene.add(m);
      const label = labelSprite(p.word, cssVar(el, "--fg-muted"));
      label.position.set(p.v[0], p.v[1] + 0.07, p.v[2]);
      scene.add(label);
      points.set(p.word, m);
    }
    const lines = new THREE.Group();
    scene.add(lines);

    const ray = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const onClick = (e: MouseEvent) => {
      const r = renderer.domElement.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(Array.from(points.values()))[0];
      if (hit) selectRef.current(hit.object.userData.word as string);
    };
    renderer.domElement.addEventListener("click", onClick);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    controls.autoRotate = !reduced;
    controls.autoRotateSpeed = 0.6;
    let raf = 0;
    const loop = () => {
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => {
      const nw = el.clientWidth;
      renderer.setSize(nw, h);
      camera.aspect = nw / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(el);
    state.current = { renderer, scene, camera, controls, points, lines, raf };
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener("click", onClick);
      controls.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
      state.current = null;
    };
  }, []);

  // Selectie: het gekozen punt in inkt, lijnen naar de drie buren. Three.js is
  // imperatief: de scène in de ref wordt hier bewust ter plekke bijgewerkt.
  useEffect(() => {
    const s = state.current;
    const el = ref.current;
    if (!s || !el) return;
    applySelection(s, el, selected);
  }, [selected]);

  return <div ref={ref} className="stage h-[320px] overflow-hidden rounded-[10px] border border-line" role="img" aria-label={`Driedimensionale betekenisruimte met ${selected} geselecteerd; sleep om te draaien, klik op een punt om te kiezen.`} />;
}
