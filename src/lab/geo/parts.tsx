"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Bouwstenen voor de podiumkaarten van de GEO-les. Alles op tokens; geen losse kleuren.
 * Beweging alleen als die iets uitlegt, en met minder beweging staat alles meteen in de eindtoestand.
 */

/** Zegt eerlijk wat dit is: een nagespeeld voorbeeld, geen echte uitkomst. */
export function SimLabel({ children = "Gesimuleerd voorbeeld" }: { children?: ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-dashed border-line-strong px-2 py-0.5 font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-fg-muted">{children}</span>;
}

export function Card({ title, eyebrow, aside, children, className, tone = "plain" }: { title?: ReactNode; eyebrow?: ReactNode; aside?: ReactNode; children: ReactNode; className?: string; tone?: "plain" | "ai" | "source" | "warn" | "ok" }) {
  const tones = {
    plain: "border-line bg-bg-elevated",
    ai: "border-line-lavender bg-bg-elevated",
    source: "border-line-mint bg-bg-elevated",
    warn: "border-warn bg-warn-soft",
    ok: "border-ok bg-ok-soft",
  } as const;
  return (
    <section className={cn("rounded-[12px] border p-4", tones[tone], className)}>
      {(title || eyebrow || aside) && (
        <header className="mb-2.5 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            {eyebrow && <p className="font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-fg-muted">{eyebrow}</p>}
            {title && <h3 className="font-display text-[16px] font-semibold leading-snug text-fg">{title}</h3>}
          </div>
          {aside}
        </header>
      )}
      {children}
    </section>
  );
}

/** Bronchip in een antwoord: [1]. */
export function Cite({ n, label }: { n: number | string; label: string }) {
  return (
    <span className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] border border-line-strong bg-bg px-1 align-[1px] font-mono text-[10.5px] text-fg" title={label} aria-label={`bron ${n}: ${label}`}>
      {n}
    </span>
  );
}

/**
 * Een korte reeks fasen op tijd (0 … steps). Speelt vanaf het begin bij `replay()`.
 * Met minder beweging: meteen de laatste fase.
 */
export function useSequence(steps: number, ms = 1100) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timers = [window.setTimeout(() => setPhase(0), 0)];
    for (let i = 1; i <= steps; i++) timers.push(window.setTimeout(() => setPhase(i), i * ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [run, steps, ms, reduced]);
  return { phase: reduced ? steps : phase, replay: () => setRun((r) => r + 1), done: reduced || phase >= steps };
}

export function Replay({ onClick, label = "Speel opnieuw" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
      <RotateCcw className="size-3.5" aria-hidden />
      {label}
    </button>
  );
}

/** Zachte verschijning: gebruikt opacity en transform, met minder beweging alleen opacity. */
export function Appear({ on, children, className }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cn("transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none", on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1.5 opacity-0", className)} aria-hidden={!on || undefined}>
      {children}
    </div>
  );
}

/** Knop die aan/uit staat (markeringen, varianten). */
export function Toggle({ on, onClick, children, className }: { on: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-[10px] px-3.5 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge",
        on ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted",
        className,
      )}
    >
      {children}
    </button>
  );
}
