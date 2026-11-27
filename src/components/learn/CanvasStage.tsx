"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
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

  const focusIds = useMemo(() => {
    const own = variant ? focusOf(variant) : [];
    return own.length ? own : focusOf(step.timeline);
  }, [step, variant]);
  const anchor = step.anchor ?? focusIds[0] ?? null;
  const marks = useMemo(() => step.marks ?? [], [step.marks]);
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
  }, [anchor, marks, showCard, sceneStep]);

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
          frameIds={focusIds}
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
        <aside ref={card} className="stage relative min-w-0 max-lg:shrink-0 lg:min-h-0 lg:overflow-y-auto lg:w-[42%] lg:min-w-[360px] lg:max-w-[540px] lg:border-l lg:border-line" data-exhibit={exhibit} aria-label="Voorbeeld bij deze stap">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg-elevated/95 px-4 py-2.5">
            <p className="min-w-0 truncate font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">Voorbeeld{anchorDef ? ` · bij ${(anchorDef.label ?? labelOf(anchorDef.kind)).toLowerCase()}` : ""}</p>
            <button type="button" onClick={toggleCard} className="hidden h-8 shrink-0 items-center gap-1.5 rounded-[8px] px-2 text-[13px] text-fg-muted ring-1 ring-inset ring-line hover:bg-bg-muted hover:text-fg lg:inline-flex" aria-label="Voorbeeld verbergen, model groter">
              <PanelRightClose className="size-4" aria-hidden />
              Verberg
            </button>
          </div>
          <div className="@container p-4">
            <ExhibitSlot key={exhibit} id={exhibit} />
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
