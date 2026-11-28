"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Producttour (28-11-2026): één keer, in de eerste uitlegstap die iemand ziet. Geen rij tooltips:
 * je leert het podium door één echte handeling (een object aanklikken), daarna één zin over de
 * bediening. Overslaan kan altijd; opnieuw bekijken via "Zo werkt Human Ahead" (event "ha:tour").
 */

const KEY = "ha-tour-v1";

export function tourSeen() {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return true;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(KEY, "1");
  } catch {}
}

/** Start de tour opnieuw (knop "Zo werkt Human Ahead"). */
export function replayTour() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event("ha:tour"));
}

export function ProductTour({ stage, target, selected, onDone }: { stage: React.RefObject<HTMLElement | null>; target: string | null; selected: string | null; onDone: () => void }) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const box = useRef<HTMLDivElement>(null);
  const wasSelected = useRef(false);

  // Fase 0 → 1 zodra er een object open is; 1 → 2 zodra het weer dicht is.
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (selected && phase === 0) setPhase(1);
      if (!selected && phase === 1 && wasSelected.current) setPhase(2);
      wasSelected.current = Boolean(selected);
    }, 0);
    return () => window.clearTimeout(t);
  }, [selected, phase]);

  // Fase 0 staat naast het object dat je moet aanklikken; de andere fasen onderin, boven de bediening.
  useEffect(() => {
    if (phase !== 0) return;
    let raf = 0;
    const place = () => {
      const root = stage.current;
      const el = box.current;
      const g = target && root?.querySelector<SVGGraphicsElement>(`[data-scene] [data-object="${CSS.escape(target)}"]`);
      if (root && el && g) {
        const c = root.getBoundingClientRect();
        const r = g.getBoundingClientRect();
        if (r.width > 1) {
          const x = Math.min(Math.max(r.right - c.left + 14, 12), c.width - el.offsetWidth - 12);
          const y = Math.min(Math.max(r.top - c.top + r.height / 2 - el.offsetHeight / 2, 12), c.height - el.offsetHeight - 90);
          el.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px)`;
          el.style.visibility = "visible";
        }
      }
      raf = requestAnimationFrame(place);
    };
    raf = requestAnimationFrame(place);
    return () => cancelAnimationFrame(raf);
  }, [phase, stage, target]);

  const finish = () => {
    markSeen();
    onDone();
  };
  const label = target ? (stage.current?.querySelector(`[data-scene] [data-object="${CSS.escape(target)}"]`)?.getAttribute("aria-label")?.replace(/: bekijken$/, "") ?? "een blok") : "een blok";

  return (
    <div
      ref={box}
      role="status"
      aria-live="polite"
      className={cn(
        "z-[13] w-[min(19rem,calc(100%-24px))] rounded-[14px] bg-bg-elevated p-3.5 text-fg shadow-float ring-1 ring-inset ring-line-strong",
        // Fase 0 naast het object; daarna rechts op het podium (onderin staat het inzicht van de stap).
        phase === 0 ? "pointer-events-auto absolute left-0 top-0" : "pointer-events-auto absolute right-[64px] top-[110px] max-lg:static max-lg:mx-4 max-lg:mb-3",
      )}
      style={phase === 0 ? { visibility: "hidden" } : { transform: "none", visibility: "visible" }}
      data-tour={phase}
    >
      <p className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">
        <span className="rounded-full bg-tint-mint px-2 py-0.5 text-ink-mint ring-1 ring-inset ring-line-mint">Zo werkt het</span>
        {phase + 1} van 3
      </p>
      <p className="mt-1.5 text-[14.5px] leading-snug">
        {phase === 0 && (
          <>
            Klik op <strong>{label}</strong> om te zien wat het is en wat het in deze stap doet.
          </>
        )}
        {phase === 1 && "Zo zie je bij elk object wat het is en wat het hier doet. Sluit de uitleg met Esc of het kruisje."}
        {phase === 2 && "Onderin pauzeer je, speel je een stap opnieuw en kies je het tempo. Als de stap klaar is, zie je wat je meeneemt en ga je verder."}
      </p>
      <div className="mt-2.5 flex items-center gap-2">
        {phase === 2 ? (
          <button type="button" onClick={finish} className="inline-flex min-h-10 items-center rounded-[10px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse hover:opacity-90">
            Begrepen
          </button>
        ) : (
          <button type="button" onClick={finish} className="inline-flex min-h-10 items-center rounded-[10px] px-3 text-[13.5px] font-medium text-fg-muted ring-1 ring-inset ring-line hover:bg-bg-muted hover:text-fg">
            Overslaan
          </button>
        )}
      </div>
    </div>
  );
}
