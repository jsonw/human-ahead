"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown, Maximize, PanelRightClose, PanelRightOpen, RotateCcw, Target, X } from "lucide-react";
import { SceneView } from "@/engine/SceneView";
import { familyOf, labelOf } from "@/engine/primitives";
import { FAMILY_LABEL } from "@/engine/visuals/library";
import type { SceneDef, StepDef, TimelineEvent } from "@/engine/types";
import { ExhibitSlot, hasExhibit } from "@/components/learn/exhibits";
import { ExampleCard, exampleFor } from "@/components/learn/ExampleCard";
import { beatSchedule } from "@/engine/beats";
import { PracticeCompose } from "@/components/learn/PracticeCompose";
import { PracticeCompare } from "@/components/learn/PracticeCompare";
import { PracticeClassify } from "@/components/learn/PracticeClassify";
import { SCENE_BADGES } from "@/components/learn/LessonChrome";
import { ProductTour, replayTour, tourSeen } from "@/components/learn/ProductTour";
import type { PracticeState } from "@/components/learn/practice-ui";
import { cn } from "@/lib/utils";

/**
 * Canvasweergave van een les (wireframe-voorstel A, "Canvas eerst"; docs/human-ahead/canvas-eerst-voorstel.html).
 *
 * - Het model krijgt de volle hoogte. Kijkwijzer, bediening en legenda zweven erin.
 * - De camera kadert de focus van de stap (dichterbij dan het hele model) en de rest dimt.
 * - De podiumkaart staat ernaast en zit met een lijntje vast aan het object waar ze over gaat.
 * - Elke zin van de kijkwijzer heeft een nummer; hetzelfde nummer staat bij het object in het model.
 *
 * Gebaseerd op ruimtelijke nabijheid, gelijktijdigheid en signaleren (Mayer): uitleg naast wat ze
 * uitlegt, op het moment dat het gebeurt, en het belangrijke deel aangelicht.
 */


function focusOf(timeline: TimelineEvent[]): string[] {
  const f = [...timeline].reverse().find((e) => e.action === "focus");
  return f && f.action === "focus" ? f.on : [];
}

export function CanvasStage({
  scene,
  step,
  sceneStep,
  variant,
  variantKey,
  onStepChange,
  selected,
  onSelect,
  legend,
  guide,
  marks,
}: {
  scene: SceneDef;
  step: StepDef;
  sceneStep: number;
  variant: TimelineEvent[] | null;
  variantKey: string;
  onStepChange: (i: number) => void;
  selected: string | null;
  onSelect: (id: string | null) => void;
  legend?: ReactNode;
  guide: string[];
  /** Per zin van de kijkwijzer het object met dat nummer ("" = geen). */
  marks: string[];
  /** Niet meer gebruikt: de canvasweergave toont haar eigen objectinspector naast het object. */
  inspect?: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const leader = useRef<SVGPathElement>(null);
  const pins = useRef<Array<HTMLSpanElement | null>>([]);
  // Verbergen geldt voor deze stap: bij de volgende stap staat de kaart weer open, zodat je een oefening niet mist.
  const [hiddenAt, setHiddenAt] = useState<number | null>(null);
  const exhibit = hasExhibit(step.exhibit) ? step.exhibit : null;
  // Oefenstap: de oefening ís het podium. Geen kaart, geen ondertitel, geen nummers.
  const practice = step.practice ?? null;
  const [pState, setPState] = useState<{ key: string; s: PracticeState } | null>(null);
  const onPractice = useCallback((s: PracticeState) => setPState({ key: `${sceneStep}`, s }), [sceneStep]);
  const ps = practice && pState?.key === `${sceneStep}` ? pState.s : null;
  // Tijdens het oefenen opent een klik op een object geen inspector (de renderer blijft dezelfde).
  const ignoreSelect = useCallback(() => {}, []);
  const example = exhibit || practice ? null : (exampleFor(scene, step)?.example ?? null);
  const hasCard = !practice && Boolean(exhibit || example);
  // Walkthrough (uitlegstap): titel en "wat je gaat zien" bovenaan het podium, dan de beweging, dan het inzicht.
  // Een voorbeeldkaart komt pas als de stap uitgespeeld is, op verzoek ("Bekijk het voorbeeld").
  const walk = scene.walkthrough && !practice;
  const [settled, setSettled] = useState<{ step: number; on: boolean }>({ step: -1, on: false });
  const done = walk && settled.step === sceneStep && settled.on;
  const onSettled = useCallback((on: boolean, at: number) => setSettled({ step: at, on }), []);
  const [cardAt, setCardAt] = useState<number | null>(null);
  const [replayKey, setReplayKey] = useState(0);
  const takeaway = step.takeaway ?? (example && "takeaway" in example ? example.takeaway : undefined) ?? null;
  const badgeLabel = SCENE_BADGES[step.badge]?.label ?? "";
  // Producttour: één keer, in de eerste uitlegstap die iemand ziet (of opnieuw via "Zo werkt Human Ahead").
  const [tourOn, setTourOn] = useState(false);
  useEffect(() => {
    if (!walk) return;
    const t = window.setTimeout(() => setTourOn(!tourSeen()), 0);
    const again = () => setTourOn(true);
    window.addEventListener("ha:tour", again);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("ha:tour", again);
    };
  }, [walk]);
  const toggleCard = () => setHiddenAt((h) => (h === sceneStep ? null : sceneStep));
  // Hele model in beeld, alleen voor deze stap (overzichtskaartje).
  const [overviewAt, setOverviewAt] = useState<number | null>(null);
  const overview = overviewAt === sceneStep;
  // Telefoon: het voorbeeld als onderblad. Elke nieuwe stap begint half open.
  // Een stap met een keuze begint ingeklapt: de knoppen in het paneel moeten bereikbaar zijn.
  const sheetStart = step.choice ? "peek" : "half";
  const [sheetFor, setSheetFor] = useState<{ step: number; mode: "peek" | "half" | "full" }>({ step: -1, mode: "half" });
  const sheet = sheetFor.step === sceneStep ? sheetFor.mode : sheetStart;
  const setSheet = (mode: "peek" | "half" | "full") => setSheetFor({ step: sceneStep, mode });
  const cycleSheet = () => setSheet(sheet === "peek" ? "half" : sheet === "half" ? "full" : "peek");
  const drag = useRef<number | null>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const frame = wrap.current?.closest("section");
    if (!frame || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.02 });
    io.observe(frame);
    return () => io.disconnect();
  }, []);
  // Voorspellingen per stap; blijven staan als je terugbladert.
  const [predicted, setPredicted] = useState<Record<number, string>>({});
  const mini = useRef<SVGSVGElement>(null);
  const miniRects = useRef(new Map<string, SVGRectElement>());
  const miniView = useRef<SVGRectElement>(null);
  const miniBtn = useRef<HTMLButtonElement>(null);
  const inspector = useRef<HTMLDivElement>(null);
  const diagram = useRef<HTMLDivElement>(null);

  // Kijkwijzer in beats: één zin tegelijk, op het moment dat het gebeurt. Met minder beweging: alle zinnen meteen.
  const beatKey = `${sceneStep}:${variantKey}`;
  const [beatFor, setBeatFor] = useState<{ key: string; i: number; manual: boolean }>({ key: "", i: 0, manual: false });
  const beat = beatFor.key === beatKey ? beatFor.i : 0;
  const manual = beatFor.key === beatKey && beatFor.manual;
  const [reduced, setReduced] = useState(false);
  const [allLines, setAllLines] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), 0);
    return () => window.clearTimeout(t);
  }, []);
  // De speler meldt welke zin aan de beurt is; wie zelf een zin kiest, neemt de regie over.
  const onBeat = (i: number) => setBeatFor((b) => (b.key === beatKey && b.manual ? b : { key: beatKey, i, manual: false }));
  const goBeat = (i: number) => setBeatFor({ key: beatKey, i, manual: true });
  const schedule = useMemo(() => beatSchedule(scene, variant ?? step.timeline, guide, marks), [scene, step, variant, guide, marks]);
  // Plek van de inspector: één kant kiezen en daarna rustig meebewegen.
  const inspPos = useRef<{ key: string; x: number; y: number; side: "r" | "l" | "b" | "a" | "f" } | null>(null);

  // Objectinspector: Esc sluit, en de focus gaat naar de kaart zodra hij opent.
  const selectedDef = selected ? scene.objects.find((o) => o.id === selected) ?? null : null;
  useEffect(() => {
    if (!selectedDef) return;
    inspector.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelect(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedDef, onSelect]);

  const focusIds = useMemo(() => {
    const own = variant ? focusOf(variant) : [];
    return own.length ? own : focusOf(step.timeline);
  }, [step, variant]);
  // Het lijntje hoort bij een kaart die over een object gaat: een eigen kaart (exhibit) of een voorbeeld met `at`.
  const anchor = practice ? null : (step.anchor ?? (example ? (example.at ?? null) : (focusIds[0] ?? null)));
  const showCard = walk ? Boolean(hasCard && cardAt === sceneStep) : Boolean(hasCard && hiddenAt !== sceneStep);

  // Dimmen buiten de focus: objecten, hun labels en lijnen die niet tussen twee focusobjecten lopen.
  // In de oefening: alleen de objecten van de oefening scherp.
  const stageFocus = practice
    ? practice.kind === "compose"
      ? [...practice.parts.map((p) => p.object), practice.result.object]
      : practice.kind === "compare"
        ? [practice.subject, practice.against]
        : [practice.target, ...practice.categories.map((c) => c.object).filter((o): o is string => Boolean(o)), ...(practice.resultObject ? [practice.resultObject] : [])]
    : focusIds;
  const stageFocusKey = stageFocus.join("|");
  const dimCss = useMemo(() => {
    const focusIds = stageFocusKey ? stageFocusKey.split("|") : [];
    if (!focusIds.length || focusIds.length >= scene.objects.length) return "";
    const f = new Set(focusIds);
    const keepObj = focusIds.map((id) => `[data-object="${id}"]`).join(",");
    const keepLabel = focusIds.map((id) => `[data-label-for="${id}"]`).join(",");
    const links = scene.connections.filter((c) => f.has(c.from) && f.has(c.to)).map((c) => `[data-link="${c.id}"]`);
    const sel = [`[data-canvas] [data-object]:not(${keepObj})`, `[data-canvas] [data-label-for]:not(${keepLabel})`, `[data-canvas] [data-link]${links.length ? `:not(${links.join(",")})` : ""}`];
    return `${sel.join(",")}{filter:opacity(.28) saturate(.5);transition:filter .45s ease}`;
  }, [stageFocusKey, scene]);

  // Wat de oefening op het podium laat gebeuren (verbinden, oplichten): een eigen tijdlijn, zoals bij een keuze.
  const practiceKey = ps?.key ?? "";
  const practiceLinks = ps ? JSON.stringify([ps.links, ps.states, ps.animate ?? null]) : "";
  // Lijnen die er al stonden (eerdere keuze in dezelfde oefening) staan er meteen; alleen nieuwe tekenen zich (`animate`).
  const practiceVariant = useMemo<TimelineEvent[] | null>(() => {
    if (!practice || !practiceLinks) return null;
    const [links, states, animate] = JSON.parse(practiceLinks) as [Array<[string, string]>, Record<string, "ok" | "warn" | "error">, Array<[string, string]> | null];
    if (!links.length && !Object.keys(states).length) return null;
    const ev: TimelineEvent[] = [];
    const isNew = (a: string, b: string) => !animate || animate.some(([x, y]) => x === a && y === b);
    let fresh = 0;
    links.forEach(([from, to]) => {
      const c = scene.connections.find((x) => (x.from === from && x.to === to) || (x.from === to && x.to === from));
      if (!c) return;
      if (!isNew(from, to)) ev.push({ action: "draw", target: c.id, start: 0, duration: 0, easing: "linear" });
      else ev.push({ action: "draw", target: c.id, start: fresh++ * 320, duration: 460, easing: "easeInOutCubic" });
    });
    const t = fresh * 320 + 200;
    for (const [id, st] of Object.entries(states)) {
      ev.push({ action: "state", target: id, start: t, duration: 0, easing: "linear", state: st });
      ev.push({ action: "highlight", target: id, start: t, duration: 320, easing: "easeOutCubic", on: true });
    }
    return ev;
  }, [practice, practiceLinks, scene]);

  // Ruimte voor de oefening onderin het podium (laptop): een vaste maat, zodat de camera in één beweging kadert.
  // Vergelijken heeft na de keuze een hogere dock (tegenpartijen en betekenis) dan samenstellen.
  const DOCK_RESERVE = practice?.kind === "compare" || practice?.kind === "classify" ? 350 : 310;

  // Lijntje en nummers volgen de objecten op het scherm (camera, zoom, slepen): elk frame meten, direct in de DOM zetten.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const root = wrap.current;
      if (root) {
        const c = root.getBoundingClientRect();
        const rectOf = (id: string) => {
          const el = root.querySelector<SVGGraphicsElement>(`[data-scene] [data-object="${CSS.escape(id)}"]`);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return r.width > 1 ? r : null;
        };
        // Aanwijslijn: van de rechterkant van het object naar de linkerkant van de kaart.
        const path = leader.current;
        const k = card.current?.getBoundingClientRect();
        const a = anchor ? rectOf(anchor) : null;
        if (path) {
          if (a && k && k.left > a.right + 8 && showCard) {
            const x1 = a.right - c.left + 6;
            const y1 = a.top + a.height / 2 - c.top;
            const x2 = k.left - c.left;
            const y2 = Math.min(Math.max(y1, k.top - c.top + 28), k.top - c.top + 120);
            const mx = (x1 + x2) / 2;
            path.setAttribute("d", `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
            path.style.opacity = "1";
          } else path.style.opacity = "0";
        }
        // Overzichtskaartje: alle zichtbare objecten in het klein, met het beeld van de camera als kader.
        const svg = mini.current;
        if (svg) {
          const items: Array<{ id: string; r: DOMRect }> = [];
          root.querySelectorAll<SVGGElement>("[data-scene] [data-object]").forEach((g) => {
            if (Number(g.getAttribute("opacity") ?? "1") < 0.05) return;
            const r = g.getBoundingClientRect();
            if (r.width > 1) items.push({ id: g.dataset.object ?? "", r });
          });
          const view = root.querySelector("[data-scene]")?.getBoundingClientRect();
          // Alleen nodig als er iets buiten de focus valt (of als het hele model al aan staat).
          if (miniBtn.current) miniBtn.current.style.display = overview || items.some((i) => !focusIds.includes(i.id)) ? "" : "none";
          if (items.length && view) {
            const x0 = Math.min(...items.map((i) => i.r.left));
            const y0 = Math.min(...items.map((i) => i.r.top));
            const x1 = Math.max(...items.map((i) => i.r.right));
            const y1 = Math.max(...items.map((i) => i.r.bottom));
            const W = 156;
            const H = 70;
            const k = Math.min(W / Math.max(x1 - x0, 1), H / Math.max(y1 - y0, 1));
            const ox = 6 + (W - (x1 - x0) * k) / 2;
            const oy = 6 + (H - (y1 - y0) * k) / 2;
            const map = (x: number, y: number) => [ox + (x - x0) * k, oy + (y - y0) * k];
            const seen = new Set<string>();
            for (const it of items) {
              seen.add(it.id);
              let el = miniRects.current.get(it.id);
              if (!el) {
                el = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                el.setAttribute("rx", "1.5");
                svg.insertBefore(el, miniView.current);
                miniRects.current.set(it.id, el);
              }
              const [x, y] = map(it.r.left, it.r.top);
              el.setAttribute("x", x.toFixed(1));
              el.setAttribute("y", y.toFixed(1));
              el.setAttribute("width", Math.max(it.r.width * k, 2).toFixed(1));
              el.setAttribute("height", Math.max(it.r.height * k, 2).toFixed(1));
              el.setAttribute("fill", focusIds.includes(it.id) ? "var(--fg-subtle)" : "var(--line)");
            }
            for (const [id, el] of miniRects.current) el.style.display = seen.has(id) ? "" : "none";
            const v = miniView.current;
            if (v) {
              const [vx, vy] = map(Math.max(view.left, x0 - 40), Math.max(view.top, y0 - 40));
              const [vx2, vy2] = map(Math.min(view.right, x1 + 40), Math.min(view.bottom, y1 + 40));
              v.setAttribute("x", Math.max(vx, 1).toFixed(1));
              v.setAttribute("y", Math.max(vy, 1).toFixed(1));
              v.setAttribute("width", Math.max(Math.min(vx2, 167) - Math.max(vx, 1), 4).toFixed(1));
              v.setAttribute("height", Math.max(Math.min(vy2, 81) - Math.max(vy, 1), 4).toFixed(1));
            }
          }
        }
        // Nummers: linksboven op het object; het nummer van de huidige zin is groot, de rest klein.
        marks.forEach((id, i) => {
          const pin = pins.current[i];
          if (!pin) return;
          const r = id ? rectOf(id) : null;
          if (!r) {
            pin.style.visibility = "hidden";
            return;
          }
          pin.style.visibility = "visible";
          pin.style.transform = `translate(${(r.left - c.left - 11).toFixed(1)}px, ${(r.top - c.top - 11).toFixed(1)}px)`;
        });
        // Ondertitel naast het object van de huidige zin. De kant (rechts, links, eronder) wordt per zin
        // één keer gekozen; daarna volgt de kaart het object rustig (camera, zoom) zonder te springen.
        // Een object dat nog binnenkomt, wacht: de zin verschijnt als het object er is.
        // Zonder object staat de zin als ondertitel onderin het model.
        const d = diagram.current?.getBoundingClientRect();
        const place = (el: HTMLElement | null, id: string | null, key: string, mem: { current: { key: string; x: number; y: number; side: "r" | "l" | "b" | "a" | "f" } | null }) => {
          if (!el || !d) return;
          const w = el.offsetWidth;
          const h = el.offsetHeight;
          const L = d.left - c.left;
          const kc = card.current?.getBoundingClientRect();
          const R = kc && kc.width > 1 && kc.left > d.left + 200 && window.matchMedia("(min-width: 64rem)").matches ? kc.left - c.left - 8 : d.right - c.left;
          const T = d.top - c.top;
          const B = d.bottom - c.top;
          let m = mem.current && mem.current.key === key ? mem.current : null;
          const g = id ? root.querySelector<SVGGElement>(`[data-scene] [data-object="${CSS.escape(id)}"]`) : null;
          const r = id ? rectOf(id) : null;
          // Klaar = binnengekomen; een gedimd object (wachtend, dekking 0,3) telt ook.
          const ready = r && Number(g?.getAttribute("opacity") ?? "1") > 0.2;
          if (id && !ready && !m) {
            el.style.visibility = "hidden";
            return;
          }
          let tx: number;
          let ty: number;
          // Kant kiezen: rechts, links, eronder of erboven, de eerste die binnen het model valt en geen
          // ander object bedekt. Lukt dat nergens, dan de plek die het minst bedekt.
          const spot = (sd: "r" | "l" | "b" | "a", q: DOMRect) => {
            const x = sd === "r" ? q.right - c.left + 14 : sd === "l" ? q.left - c.left - 14 - w : q.left - c.left + q.width / 2 - w / 2;
            const y = sd === "b" ? q.bottom - c.top + 10 : sd === "a" ? q.top - c.top - 10 - h : q.top - c.top + q.height / 2 - h / 2;
            return [x, y] as const;
          };
          const pick = (q: DOMRect): "r" | "l" | "b" | "a" => {
            const others: DOMRect[] = [];
            root.querySelectorAll<SVGGElement>("[data-scene] [data-object]").forEach((o) => {
              if (o.dataset.object === id || Number(o.getAttribute("opacity") ?? "1") < 0.05) return;
              const b = o.getBoundingClientRect();
              if (b.width > 1) others.push(b);
            });
            let best: "r" | "l" | "b" | "a" = "b";
            let bestCost = Infinity;
            (["r", "l", "b", "a"] as const).forEach((sd, k) => {
              const [x, y] = spot(sd, q);
              const out = x < L + 8 || x + w > R - 8 || y < T + 60 || y + h > B - 88;
              const ax = x + c.left;
              const ay = y + c.top;
              const cover = others.reduce((sum, o) => sum + Math.max(0, Math.min(ax + w, o.right) - Math.max(ax, o.left)) * Math.max(0, Math.min(ay + h, o.bottom) - Math.max(ay, o.top)), 0);
              const cost = (out ? 1e7 : 0) + cover + k;
              if (cost < bestCost) {
                bestCost = cost;
                best = sd;
              }
            });
            return best;
          };
          const side = m?.side ?? (!id ? "f" : pick(r!));
          if (side === "f" || !r || !ready) {
            if (side === "f") {
              tx = L + (R - L - w) / 2;
              ty = B - h - 78;
            } else {
              tx = m!.x;
              ty = m!.y;
            }
          } else {
            [tx, ty] = spot(side as "r" | "l" | "b" | "a", r);
            ty = Math.max(T + 60, Math.min(ty, B - h - 88));
            tx = Math.max(L + 8, Math.min(tx, R - w - 8));
          }
          if (!m) m = { key, x: tx, y: ty, side };
          else {
            m.x += (tx - m.x) * 0.3;
            m.y += (ty - m.y) * 0.3;
          }
          mem.current = m;
          el.style.transform = `translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px)`;
          el.style.visibility = "visible";
        };
        if (selected) place(inspector.current, selected, `${sceneStep}:${selected}`, inspPos);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anchor, marks, showCard, sceneStep, focusIds, overview, beat, beatKey, allLines, reduced, selected]);

  const anchorDef = anchor ? scene.objects.find((o) => o.id === anchor) : null;

  const guideList = (
    <>
      <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">
        Kijk mee
        {scene.model && <span data-model className="rounded-full border border-line-strong px-2 py-0.5 text-[10px]">{scene.model}</span>}
      </p>
      <ol className="mt-1.5 space-y-1">
        {guide.map((g, i) => (
          <li key={g} className="flex items-start gap-2 text-[14px] leading-[1.4] text-fg">
            <span className={cn("mt-px grid size-[18px] shrink-0 place-items-center rounded-full font-mono text-[10.5px]", marks[i] ? "bg-bg-inverse text-fg-inverse" : "border border-line-strong text-fg-muted")} aria-hidden>
              {i + 1}
            </span>
            {g}
          </li>
        ))}
      </ol>
    </>
  );
  const beats = !reduced && !allLines && guide.length > 0;

  return (
    <div ref={wrap} className="relative flex min-w-0 flex-col max-lg:flex-none lg:min-h-0 lg:flex-1 lg:flex-row" data-canvas>
      {dimCss && <style>{dimCss}</style>}

      {/* Het model, over de volle hoogte. Op een telefoon blijft het bovenin staan terwijl de kaart eronder scrolt. */}
      <div ref={diagram} className={cn("relative min-h-0 min-w-0 max-lg:shrink-0 max-lg:border-b max-lg:border-line lg:flex-1", walk ? "flex flex-col max-lg:h-[min(76vh,40rem)]" : "max-lg:h-[min(58vh,32rem)]")}>
        {walk && (
          /* Bovenaan het podium: waar je bent, wat je gaat zien, en (rustig) de zin van nu. */
          <header className="relative z-10 shrink-0 px-5 pb-1 pt-4 lg:px-6" data-walk-head>
            <div className="flex items-center justify-between gap-3 pr-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
                Stap {sceneStep + 1} van {scene.steps.length}
                {badgeLabel ? ` · ${badgeLabel}` : ""}
              </p>
              <button type="button" onClick={replayTour} className="hidden h-8 items-center rounded-full px-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted ring-1 ring-inset ring-line hover:text-fg lg:inline-flex" data-tour-replay>
                Zo werkt Human Ahead
              </button>
            </div>
            <h2 className="mt-1 max-w-[40rem] font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.01em] text-fg lg:text-[26px]">{step.title}</h2>
            {(step.lead ?? step.goal) && <p className="mt-1.5 max-w-[40rem] text-[15.5px] leading-[1.5] text-fg">{step.lead ?? step.goal}</p>}
            {beats && guide.length > 1 && (
              <div className="mt-2 flex max-w-[40rem] items-start gap-2">
                <span className="mt-px flex shrink-0 items-center gap-1" role="group" aria-label="Zinnen van de kijkwijzer">
                  {guide.map((g, i) => (
                    <button key={g} type="button" onClick={() => goBeat(i)} aria-label={`Zin ${i + 1}: ${g}`} aria-current={i === beat ? "step" : undefined} className={cn("grid size-6 place-items-center rounded-full font-mono text-[10.5px] transition-colors", i === beat ? "bg-bg-inverse text-fg-inverse" : i < beat ? "bg-bg-muted text-fg" : "text-fg-muted ring-1 ring-inset ring-line-strong hover:text-fg")}>
                      {i + 1}
                    </button>
                  ))}
                </span>
                {guide[beat] && (
                  <p key={`${beatKey}:${beat}`} className="canvas-caption text-[14px] leading-snug text-fg-muted" aria-live="polite" data-caption>
                    {guide[beat]}
                  </p>
                )}
              </div>
            )}
          </header>
        )}
        <div className={walk ? "relative min-h-0 flex-1" : "h-full"}>
        <SceneView
          scene={scene}
          step={sceneStep}
          onStepChange={onStepChange}
          variant={practice ? practiceVariant : variant}
          variantKey={practice ? `practice:${practiceKey}` : variantKey}
          fill
          frameless
          rail
          frameIds={practice ? stageFocus : overview ? undefined : focusIds}
          maxZoom={2.2}
          hud={practice ? undefined : legend}
          selected={practice ? (ps?.target ?? null) : selected}
          onSelect={practice ? ignoreSelect : onSelect}
          beats={!practice && !manual && !reduced && !allLines && guide.length > 1 ? schedule : null}
          cardRight={showCard}
          reserveBottom={practice ? DOCK_RESERVE : walk ? 150 : 0}
          onSettled={walk ? onSettled : undefined}
          replayKey={replayKey}
          subOverride={ps?.subs ?? null}
          quiet={Boolean(practice)}
          railExtra={
            // Overzicht: één kleine knop naast de legenda, die wisselt tussen de stap en het hele model.
            // Alleen als er iets buiten de focus valt (de frame-lus zet hem aan of uit); niet tijdens het oefenen.
            !practice && (
              <button
                ref={miniBtn}
                type="button"
                onClick={() => setOverviewAt((o) => (o === sceneStep ? null : sceneStep))}
                aria-pressed={overview}
                aria-label={overview ? "Terug naar de stap" : "Hele model tonen"}
                className="pointer-events-auto hidden h-8 items-center gap-1.5 rounded-full bg-bg-elevated px-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted ring-1 ring-inset ring-line hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge lg:inline-flex"
                data-minimap
              >
                {overview ? <Target className="size-3.5" aria-hidden /> : <Maximize className="size-3.5" aria-hidden />}
                {overview ? "Terug naar de stap" : "Hele model"}
              </button>
            )
          }
          onBeat={onBeat}
          className="aspect-auto h-full sm:aspect-auto lg:min-h-0"
        />
        </div>
        {/* Kijkwijzer linksboven: de stand (puntjes) en de zin van nu. Het nummer staat bij het object;
            geen zwevende ondertitel over het model (walkthrough-audit 27-11-2026). */}
        <div className={cn("pointer-events-none absolute left-[14px] right-20 top-[14px] z-10 hidden flex-col items-start gap-2", !practice && !walk && "lg:flex")}>
          <div className="surface-raised pointer-events-auto max-w-[30rem] px-3 py-2" data-guide>
            {beats ? (
              <div className="flex items-center gap-2">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">Kijk mee</p>
                {scene.model && <span data-model className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-fg-muted">{scene.model}</span>}
                <span className="flex items-center gap-1" role="group" aria-label="Zinnen van de kijkwijzer">
                  {guide.map((g, i) => (
                    <button key={g} type="button" onClick={() => goBeat(i)} aria-label={`Zin ${i + 1}: ${g}`} aria-current={i === beat ? "step" : undefined} className={cn("grid size-6 place-items-center rounded-full font-mono text-[10.5px] transition-colors", i === beat ? "bg-bg-inverse text-fg-inverse" : i < beat ? "bg-bg-muted text-fg" : "text-fg-muted ring-1 ring-inset ring-line-strong hover:text-fg")}>
                      {i + 1}
                    </button>
                  ))}
                </span>
                <button type="button" onClick={() => setAllLines(true)} className="inline-flex h-6 items-center gap-0.5 rounded-full px-1.5 text-[12px] text-fg-muted hover:text-fg" aria-label="Alle zinnen tonen">
                  <ChevronDown className="size-3.5" aria-hidden />
                </button>
              </div>
            ) : null}
            {beats && guide[beat] ? (
              <p key={`${beatKey}:${beat}`} className="canvas-caption mt-1.5 text-[14.5px] leading-snug text-fg" aria-live="polite" data-caption>
                {guide[beat]}
              </p>
            ) : (
              <div>
                {guideList}
                {!reduced && (
                  <button type="button" onClick={() => setAllLines(false)} className="mt-1.5 text-[12.5px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg">
                    Eén zin tegelijk
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        {/* Objectinspector naast het aangeklikte object. */}
        {selectedDef && (
          <div
            ref={inspector}
            tabIndex={-1}
            role="dialog"
            aria-modal="false"
            aria-label={`Over ${selectedDef.label ?? labelOf(selectedDef.kind)}`}
            className="absolute left-0 top-0 z-[14] w-[min(19rem,calc(100%-24px))] rounded-[12px] border border-line-strong bg-bg-elevated p-3.5 text-fg shadow-float outline-none focus-visible:ring-2 focus-visible:ring-edge"
            style={{ visibility: "hidden" }}
            data-inspect={selectedDef.id}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">{FAMILY_LABEL[familyOf(selectedDef.kind)]}</p>
                <p className="mt-0.5 font-display text-[17px] font-semibold leading-tight">{selectedDef.label ?? labelOf(selectedDef.kind)}</p>
              </div>
              <button type="button" onClick={() => onSelect(null)} className="grid size-8 shrink-0 place-items-center rounded-[8px] text-fg-muted ring-1 ring-inset ring-line hover:bg-bg-muted hover:text-fg" aria-label="Sluiten (Esc)">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <p className="mt-2 text-[14px] leading-snug text-fg">{selectedDef.about ?? selectedDef.sub ?? labelOf(selectedDef.kind)}</p>
            {step.roles?.[selectedDef.id] && (
              <p className="mt-2 rounded-[8px] bg-bg px-2.5 py-2 text-[13.5px] leading-snug text-fg">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-muted">In deze stap · </span>
                {step.roles[selectedDef.id]}
              </p>
            )}
            {selectedDef.example && (
              <p className="mt-2 text-[13px] leading-snug text-fg-muted">
                <span className="font-semibold text-fg">Voorbeeld: </span>
                {selectedDef.example}
              </p>
            )}
            {(() => {
              const rel = scene.connections.filter((c) => c.from === selectedDef.id || c.to === selectedDef.id).slice(0, 3);
              if (!rel.length) return null;
              const nm = (id: string) => scene.objects.find((o) => o.id === id)?.label ?? id;
              return (
                <p className="mt-2 text-[12.5px] leading-snug text-fg-muted">
                  <span className="font-semibold text-fg">Hangt samen met: </span>
                  {rel.map((c) => (c.from === selectedDef.id ? nm(c.to) : nm(c.from))).join(", ")}
                </p>
              );
            })()}
          </div>
        )}

        {/* Nummers bij de objecten; verschijnen na elkaar, in de volgorde van de kijkwijzer. */}
        <div key={`${sceneStep}:${variantKey}`} className={cn("pointer-events-none absolute inset-0 z-[5]", practice && "hidden")} aria-hidden>
          {marks.map((id, i) => (
            <span
              key={`${i}:${id}`}
              ref={(el) => {
                pins.current[i] = el;
              }}
              className="canvas-pin absolute left-0 top-0 grid size-[22px] place-items-center rounded-full bg-bg-inverse font-mono text-[11px] text-fg-inverse shadow-raised"
              data-on={!beats ? "now" : i === beat ? "now" : i < beat ? "past" : "off"}
              style={{ visibility: "hidden" }}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>

      {/* Walkthrough: het inzicht pas als de stap uitgespeeld is, met de volgende handeling erbij. */}
      {walk && done && (
        <div className="z-[12] px-4 pb-4 lg:absolute lg:bottom-[78px] lg:left-1/2 lg:w-[min(40rem,calc(100%-140px))] lg:-translate-x-1/2 lg:p-0" data-walk-insight>
          <div className="example-in rounded-[16px] bg-bg/95 p-4 shadow-float ring-1 ring-inset ring-line-strong">
            {takeaway && (
              <>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">Dit neem je mee</p>
                <p className="mt-1 text-[16px] font-semibold leading-snug text-fg">{takeaway}</p>
              </>
            )}
            <div className={cn("flex flex-wrap items-center gap-2", takeaway && "mt-3")}>
              <button type="button" onClick={() => setReplayKey((k) => k + 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted">
                <RotateCcw className="size-3.5" aria-hidden />
                Bekijk opnieuw
              </button>
              {hasCard && (
                <button type="button" onClick={() => setCardAt((c) => (c === sceneStep ? null : sceneStep))} aria-pressed={showCard} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted" data-walk-example>
                  {showCard ? "Verberg het voorbeeld" : "Bekijk het voorbeeld"}
                </button>
              )}
              {sceneStep + 1 < scene.steps.length && (
                <button type="button" onClick={() => onStepChange(sceneStep + 1)} className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge" data-walk-next>
                  Volgende stap
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {walk && tourOn && <ProductTour stage={wrap} target={anchor ?? stageFocus[0] ?? scene.objects[0]?.id ?? null} selected={selected} onDone={() => setTourOn(false)} />}

      {/* Oefenstap: opdracht en bouwstenen op het podium (laptop) of eronder (telefoon). */}
      {practice?.kind === "compose" && <PracticeCompose key={sceneStep} practice={practice} stage={wrap} onState={onPractice} lessonId={scene.id} stepId={step.id} />}
      {practice?.kind === "compare" && <PracticeCompare key={sceneStep} practice={practice} stage={wrap} onState={onPractice} lessonId={scene.id} stepId={step.id} />}
      {practice?.kind === "classify" && <PracticeClassify key={sceneStep} practice={practice} stage={wrap} onState={onPractice} lessonId={scene.id} stepId={step.id} />}

      {/* Op een telefoon staat de kijkwijzer onder het model, zodat hij het niet bedekt. */}
      {!practice && (
        <div className="border-b border-line bg-bg-elevated px-4 py-3 lg:hidden" data-guide-mobile>
          {guideList}
        </div>
      )}

      {/* Aanwijslijn tussen object en kaart. */}
      <svg className="pointer-events-none absolute inset-0 z-[6] hidden h-full w-full lg:block" aria-hidden>
        <path ref={leader} fill="none" stroke="var(--edge)" strokeWidth="1.2" strokeDasharray="3 3" style={{ opacity: 0, transition: "opacity .3s" }} />
      </svg>

      {/* De kaart: het voorbeeld van deze stap, naast het model. */}
      {hasCard && showCard && (
        <aside
          ref={card}
          className={cn(
            // Laptop: een kaart op het podium, rechts naast de zoomknoppen; het model blijft de achtergrond.
            "stage relative min-w-0 lg:absolute lg:right-[64px] lg:top-[14px] lg:z-[11] lg:max-h-[calc(100%-112px)] lg:w-[min(26rem,40%)] lg:overflow-y-auto lg:rounded-[14px] lg:border lg:border-line-strong lg:bg-bg lg:shadow-float",
            // Telefoon: onderblad over de pagina, met drie standen.
            "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-[70] max-lg:rounded-t-[18px] max-lg:border-t max-lg:border-line-strong max-lg:shadow-float max-lg:transition-[height] max-lg:duration-300 motion-reduce:transition-none",
            sheet === "peek" ? "max-lg:h-[68px] max-lg:overflow-hidden" : sheet === "half" ? "max-lg:h-[40dvh] max-lg:overflow-y-auto" : "max-lg:h-[86dvh] max-lg:overflow-y-auto",
            !inView && "max-lg:hidden",
          )}
          data-exhibit={exhibit ?? undefined}
          data-example-card={example ? example.kind : undefined}
          data-sheet={sheet}
          aria-label="Voorbeeld bij deze stap"
        >
          {/* Greep: tikken wisselt de stand, vegen omhoog of omlaag ook. */}
          <button
            type="button"
            onClick={cycleSheet}
            onPointerDown={(e) => {
              drag.current = e.clientY;
            }}
            onPointerUp={(e) => {
              const start = drag.current;
              drag.current = null;
              if (start === null) return;
              const dy = e.clientY - start;
              if (Math.abs(dy) < 30) return;
              e.preventDefault();
              setSheet(dy < 0 ? (sheet === "peek" ? "half" : "full") : sheet === "full" ? "half" : "peek");
            }}
            aria-expanded={sheet !== "peek"}
            aria-label={sheet === "full" ? "Voorbeeld kleiner" : "Voorbeeld groter"}
            className="sticky top-0 z-20 flex w-full touch-none justify-center bg-bg-elevated pb-1 pt-2.5 lg:hidden"
          >
            <span className="h-1.5 w-12 rounded-full bg-line-strong" aria-hidden />
          </button>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg-elevated/95 px-4 py-2.5 max-lg:top-[22px]">
            <p className="min-w-0 truncate font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">Voorbeeld{anchorDef ? ` · bij ${(anchorDef.label ?? labelOf(anchorDef.kind)).toLowerCase()}` : ""}</p>
            {sheet !== "peek" && (
              <button type="button" onClick={() => setSheet("peek")} className="h-8 shrink-0 rounded-[8px] px-2.5 text-[13px] text-fg-muted ring-1 ring-inset ring-line hover:bg-bg-muted hover:text-fg lg:hidden">
                Inklappen
              </button>
            )}
            <button type="button" onClick={toggleCard} className="hidden h-8 shrink-0 items-center gap-1.5 rounded-[8px] px-2 text-[13px] text-fg-muted ring-1 ring-inset ring-line hover:bg-bg-muted hover:text-fg lg:inline-flex" aria-label="Voorbeeld verbergen, model groter">
              <PanelRightClose className="size-4" aria-hidden />
              Verberg
            </button>
          </div>
          <div className="@container space-y-4 p-4">
            {step.predict && (
              <Predict
                key={sceneStep}
                predict={step.predict}
                picked={predicted[sceneStep] ?? null}
                onPick={(id) => setPredicted((p) => ({ ...p, [sceneStep]: id }))}
              />
            )}
            {(!step.predict || predicted[sceneStep] !== undefined) && (exhibit ? <ExhibitSlot key={exhibit} id={exhibit} /> : example ? <ExampleCard key={`${sceneStep}:${example.title}`} example={example} /> : null)}
          </div>
        </aside>
      )}
      {hasCard && !showCard && !walk && (
        <button type="button" onClick={toggleCard} className="absolute right-[64px] top-[14px] z-10 hidden h-9 items-center gap-1.5 rounded-[10px] bg-bg-elevated px-3 text-[13px] font-medium text-fg shadow-raised ring-1 ring-inset ring-line-strong hover:bg-bg-muted lg:inline-flex">
          <PanelRightOpen className="size-4" aria-hidden />
          Toon voorbeeld
        </button>
      )}
    </div>
  );
}

/**
 * Voorspel eerst (Nicky Case, "place your bets"): kies wat je verwacht, dan pas het voorbeeld.
 * Overslaan mag; dan zie je het voorbeeld meteen. De uitleg verschijnt pas na een keuze.
 */
function Predict({ predict, picked, onPick }: { predict: NonNullable<StepDef["predict"]>; picked: string | null; onPick: (id: string) => void }) {
  const done = picked !== null;
  const right = picked === predict.answer;
  return (
    <section className={cn("rounded-[12px] border p-4", done ? (picked === "skip" ? "border-line bg-bg-elevated" : right ? "border-ok bg-ok-soft" : "border-warn bg-warn-soft") : "border-edge bg-bg-elevated")} data-predict>
      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">Voorspel eerst</p>
      <h3 className="mt-1 font-display text-[17px] font-semibold leading-snug text-fg">{predict.prompt}</h3>
      <div className="mt-3 grid gap-1.5" role="group" aria-label={predict.prompt}>
        {predict.options.map((o) => {
          const on = picked === o.id;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => onPick(o.id)}
              aria-pressed={on}
              disabled={done}
              className={cn(
                "flex min-h-11 items-center gap-2.5 rounded-[10px] px-3 text-left text-[14.5px] leading-snug ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge disabled:cursor-default",
                on ? "bg-bg-inverse text-fg-inverse ring-edge" : done && o.id === predict.answer ? "bg-bg-elevated text-fg ring-ok" : "bg-bg-elevated text-fg ring-line-strong enabled:hover:bg-bg-muted",
              )}
            >
              {done && o.id === predict.answer && <Check className="size-4 shrink-0 text-ok-text" aria-label="uitkomst" />}
              {o.label}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {done ? (
          <p className="mt-3 text-[14px] leading-snug text-fg">
            {picked !== "skip" && <strong>{right ? "Goed voorspeld. " : "Anders dan je dacht. "}</strong>}
            {predict.explain} Bekijk het voorbeeld hieronder.
          </p>
        ) : (
          <button type="button" onClick={() => onPick("skip")} className="mt-2 min-h-11 text-[13.5px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg">
            Overslaan en meteen kijken
          </button>
        )}
      </div>
    </section>
  );
}
