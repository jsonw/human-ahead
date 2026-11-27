"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, Maximize, PanelRightClose, PanelRightOpen, Target } from "lucide-react";
import { SceneView } from "@/engine/SceneView";
import { labelOf } from "@/engine/primitives";
import type { SceneDef, StepDef, TimelineEvent } from "@/engine/types";
import { ExhibitSlot, hasExhibit } from "@/components/learn/exhibits";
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
  inspect,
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
  /** Tooltipkaart van een aangeklikt object. */
  inspect?: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const leader = useRef<SVGPathElement>(null);
  const pins = useRef<Array<HTMLSpanElement | null>>([]);
  // Verbergen geldt voor deze stap: bij de volgende stap staat de kaart weer open, zodat je een oefening niet mist.
  const [hiddenAt, setHiddenAt] = useState<number | null>(null);
  const exhibit = hasExhibit(step.exhibit) ? step.exhibit : null;
  const toggleCard = () => setHiddenAt((h) => (h === sceneStep ? null : sceneStep));
  // Hele model in beeld, alleen voor deze stap (overzichtskaartje).
  const [overviewAt, setOverviewAt] = useState<number | null>(null);
  const overview = overviewAt === sceneStep;
  // Telefoon: het voorbeeld als onderblad. Elke nieuwe stap begint half open.
  const [sheetFor, setSheetFor] = useState<{ step: number; mode: "peek" | "half" | "full" }>({ step: -1, mode: "half" });
  const sheet = sheetFor.step === sceneStep ? sheetFor.mode : "half";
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

  const focusIds = useMemo(() => {
    const own = variant ? focusOf(variant) : [];
    return own.length ? own : focusOf(step.timeline);
  }, [step, variant]);
  const anchor = step.anchor ?? focusIds[0] ?? null;
  const showCard = Boolean(exhibit && hiddenAt !== sceneStep);

  // Dimmen buiten de focus: objecten, hun labels en lijnen die niet tussen twee focusobjecten lopen.
  const dimCss = useMemo(() => {
    if (!focusIds.length || focusIds.length >= scene.objects.length) return "";
    const f = new Set(focusIds);
    const keepObj = focusIds.map((id) => `[data-object="${id}"]`).join(",");
    const keepLabel = focusIds.map((id) => `[data-label-for="${id}"]`).join(",");
    const links = scene.connections.filter((c) => f.has(c.from) && f.has(c.to)).map((c) => `[data-link="${c.id}"]`);
    const sel = [`[data-canvas] [data-object]:not(${keepObj})`, `[data-canvas] [data-label-for]:not(${keepLabel})`, `[data-canvas] [data-link]${links.length ? `:not(${links.join(",")})` : ""}`];
    return `${sel.join(",")}{filter:opacity(.28) saturate(.5);transition:filter .45s ease}`;
  }, [focusIds, scene]);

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
        // Nummers: linksboven op het object.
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
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anchor, marks, showCard, sceneStep, focusIds, overview]);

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

  return (
    <div ref={wrap} className="relative flex min-w-0 flex-col max-lg:flex-none lg:min-h-0 lg:flex-1 lg:flex-row" data-canvas>
      {dimCss && <style>{dimCss}</style>}

      {/* Het model, over de volle hoogte. Op een telefoon blijft het bovenin staan terwijl de kaart eronder scrolt. */}
      <div className="relative min-h-0 min-w-0 max-lg:h-[min(58vh,32rem)] max-lg:shrink-0 max-lg:border-b max-lg:border-line lg:flex-1">
        <SceneView
          scene={scene}
          step={sceneStep}
          onStepChange={onStepChange}
          variant={variant}
          variantKey={variantKey}
          fill
          frameless
          rail
          frameIds={overview ? undefined : focusIds}
          maxZoom={2.2}
          hud={legend}
          selected={selected}
          onSelect={onSelect}
          className="aspect-auto h-full sm:aspect-auto lg:min-h-0"
        />
        {/* Kijkwijzer: één zin per nummer, linksboven in het model. */}
        <div className="pointer-events-none absolute left-[14px] right-20 top-[14px] z-10 flex flex-col items-start gap-2">
          <div className="surface-raised pointer-events-auto hidden max-w-[30rem] px-3.5 py-2.5 lg:block" data-guide aria-live="polite">
            {guideList}
          </div>
          {inspect}
        </div>
        {/* Overzicht: het hele model in het klein. Klikken wisselt tussen het hele model en de stap. */}
        <button
          ref={miniBtn}
          type="button"
          onClick={() => setOverviewAt((o) => (o === sceneStep ? null : sceneStep))}
          aria-pressed={overview}
          aria-label={overview ? "Terug naar de stap" : "Hele model tonen"}
          className="absolute bottom-[118px] left-[14px] z-10 hidden rounded-[10px] bg-bg-elevated/95 p-1.5 text-left shadow-raised ring-1 ring-inset ring-line-strong transition-colors hover:ring-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge lg:block"
          data-minimap
        >
          <span className="flex items-center justify-between gap-2 px-1 pb-1 font-mono text-[10px] uppercase tracking-[0.08em] text-fg-muted">
            Overzicht
            <span className="inline-flex items-center gap-1 normal-case tracking-normal">
              {overview ? <Target className="size-3" aria-hidden /> : <Maximize className="size-3" aria-hidden />}
              {overview ? "stap" : "alles"}
            </span>
          </span>
          <svg ref={mini} width="168" height="82" viewBox="0 0 168 82" className="block rounded-[6px] bg-stage" aria-hidden>
            <rect ref={miniView} fill="none" stroke="var(--edge)" strokeWidth="1.5" rx="3" />
          </svg>
        </button>

        {/* Nummers bij de objecten; verschijnen na elkaar, in de volgorde van de kijkwijzer. */}
        <div key={`${sceneStep}:${variantKey}`} className="pointer-events-none absolute inset-0 z-[5]" aria-hidden>
          {marks.map((id, i) => (
            <span
              key={`${i}:${id}`}
              ref={(el) => {
                pins.current[i] = el;
              }}
              className="canvas-pin absolute left-0 top-0 grid size-[22px] place-items-center rounded-full bg-bg-inverse font-mono text-[11px] text-fg-inverse shadow-raised"
              style={{ visibility: "hidden", ["--pin-delay" as string]: `${400 + i * 700}ms` }}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>

      {/* Op een telefoon staat de kijkwijzer onder het model, zodat hij het niet bedekt. */}
      <div className="border-b border-line bg-bg-elevated px-4 py-3 lg:hidden" data-guide-mobile>
        {guideList}
      </div>

      {/* Aanwijslijn tussen object en kaart. */}
      <svg className="pointer-events-none absolute inset-0 z-[6] hidden h-full w-full lg:block" aria-hidden>
        <path ref={leader} fill="none" stroke="var(--edge)" strokeWidth="1.2" strokeDasharray="3 3" style={{ opacity: 0, transition: "opacity .3s" }} />
      </svg>

      {/* De kaart: het voorbeeld van deze stap, naast het model. */}
      {exhibit && showCard && (
        <aside
          ref={card}
          className={cn(
            "stage relative min-w-0 lg:min-h-0 lg:w-[42%] lg:min-w-[360px] lg:max-w-[540px] lg:overflow-y-auto lg:border-l lg:border-line",
            // Telefoon: onderblad over de pagina, met drie standen.
            "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-[70] max-lg:rounded-t-[18px] max-lg:border-t max-lg:border-line-strong max-lg:shadow-float max-lg:transition-[height] max-lg:duration-300 motion-reduce:transition-none",
            sheet === "peek" ? "max-lg:h-[68px] max-lg:overflow-hidden" : sheet === "half" ? "max-lg:h-[40dvh] max-lg:overflow-y-auto" : "max-lg:h-[86dvh] max-lg:overflow-y-auto",
            !inView && "max-lg:hidden",
          )}
          data-exhibit={exhibit}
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
            {(!step.predict || predicted[sceneStep] !== undefined) && <ExhibitSlot key={exhibit} id={exhibit} />}
          </div>
        </aside>
      )}
      {exhibit && !showCard && (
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
