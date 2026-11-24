"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, CornerRightDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Gedeelde onderdelen van de lesweergave: de stappenbalk onderaan en het
 * kompas rechts. Zowel de tekstles (koppen als stappen) als de scèneles
 * (geanimeerde stappen) gebruiken ze, zodat beide lessoorten precies
 * hetzelfde aanvoelen.
 */

import type { Hue } from "@/content/hues";

export type StepBadge = { label: string; hue: Hue };

/**
 * Stappenbalk als tijdlijn: genummerde punten op één lijn met de titel
 * eronder. In één oogopslag zie je waar je bent, wat je had en wat komt.
 */
export function StepRail({
  steps,
  active,
  onSelect,
  className,
}: {
  steps: Array<{ id: string; title: string }>;
  active: number;
  onSelect: (index: number, focus?: boolean) => void;
  className?: string;
}) {
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const last = steps.length - 1;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last };
    const next = map[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    const clamped = Math.min(Math.max(next, 0), last);
    onSelect(clamped, true);
    window.setTimeout(() => tabsRef.current[clamped]?.focus(), 0);
  }

  return (
    <div className={cn("surface px-4 pb-3 pt-3", className)}>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">In deze les</p>
        <p className="font-mono text-micro tabular-nums text-fg-subtle">
          Stap {active + 1} van {steps.length}
        </p>
      </div>
      <div role="tablist" aria-label="Stappen in deze les" onKeyDown={onKeyDown} className="scroll-thin relative mt-2 flex items-start overflow-x-auto pb-1">
        {steps.map((s, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onSelect(i)}
              title={s.title}
              className="group relative flex min-w-[4.5rem] flex-1 flex-col items-center gap-1.5 px-1 py-1 text-center outline-none"
            >
              {/* Lijnstukken links en rechts van de stip; gevuld tot en met de actieve stap. */}
              {i > 0 && <span className={cn("absolute left-0 top-[1.1rem] h-px w-1/2", i <= active ? "bg-edge" : "bg-line-strong")} aria-hidden />}
              {i < last && <span className={cn("absolute right-0 top-[1.1rem] h-px w-1/2", i < active ? "bg-edge" : "bg-line-strong")} aria-hidden />}
              <span
                className={cn(
                  "relative z-10 grid size-6 shrink-0 place-items-center rounded-full border font-mono text-micro tabular-nums transition-colors",
                  on ? "border-edge bg-bg-inverse text-fg-inverse" : done ? "border-edge bg-bg-elevated text-fg" : "border-line-strong bg-bg-elevated text-fg-subtle group-hover:border-edge",
                  "group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2",
                )}
                aria-hidden
              >
                {done ? <Check className="size-3" strokeWidth={3} /> : i + 1}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-1 truncate text-center text-ui font-semibold text-fg">{steps[active]?.title}</p>
    </div>
  );
}

export function Compass({
  index,
  total,
  badge,
  title,
  nextTitle,
  onPrev,
  onNext,
  onFinish,
  outcomes,
  learned,
  scroll = false,
  children,
}: {
  index: number;
  total: number;
  badge: StepBadge;
  title: string;
  nextTitle?: string;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
  outcomes: string[];
  learned: boolean;
  /** Scrollt zelfstandig binnen de beschikbare hoogte (lespagina op één scherm). */
  scroll?: boolean;
  /** Inhoud van de stap: uitleg, notitie, wat er veranderde. */
  children?: ReactNode;
}) {
  const last = index === total - 1;
  return (
    <aside aria-label="Stapinformatie" className={cn("min-w-0", scroll ? "scroll-thin flex min-h-0 flex-col xl:overflow-y-auto" : "xl:sticky xl:top-20 xl:self-start")}>
      <div className="surface-outline p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">
            Stap {index + 1} / {total}
          </p>
          <span
            className="rounded-full border px-2 py-0.5 font-mono text-micro uppercase tracking-[0.12em]"
            style={{ backgroundColor: `var(--tint-${badge.hue})`, borderColor: `var(--line-${badge.hue})`, color: `var(--ink-${badge.hue})` }}
          >
            {badge.label}
          </span>
        </div>
        <h2 className="mt-3 font-display text-h3 font-semibold leading-snug">{title}</h2>

        {/* De notitie van de stap: in het kompas altijd `--info-soft` met een kop in `--info-text` (bord 2b). */}
        <div className="[&_[data-callout]]:my-4 [&_[data-callout]]:rounded-[10px] [&_[data-callout]]:border-0 [&_[data-callout]]:bg-info-soft [&_[data-callout]]:p-4 [&_[data-callout]>p:first-child]:text-info-text">{children}</div>

        {!last && nextTitle && (
          <p className="mt-4 truncate text-sm text-fg-muted">
            <span className="text-fg-subtle">Hierna: </span>
            {nextTitle}
          </p>
        )}
        <div className="mt-3 flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onPrev} disabled={index === 0} className="shrink-0">
            <ArrowLeft className="size-3.5" aria-hidden />
            Terug
          </Button>
          {!last ? (
            <Button size="sm" onClick={onNext} className="min-w-0 flex-1 justify-center">
              Volgende stap
              <ArrowRight className="size-3.5 shrink-0" aria-hidden />
            </Button>
          ) : (
            <Button size="sm" onClick={onFinish} className="flex-1 justify-center">
              Naar afronden
              <CornerRightDown className="size-3.5 shrink-0" aria-hidden />
            </Button>
          )}
        </div>
        <KeyHints className="mt-3" />
      </div>

      {outcomes.length > 0 && (
        <div className="mt-4 px-1">
          <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">Wat je leert</p>
          <ul className="mt-2.5 space-y-2">
            {outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2.5 text-copy leading-snug">
                <span
                  className={cn(
                    "mt-0.5 grid size-4 shrink-0 place-items-center rounded-[4px] border transition-colors duration-300",
                    learned ? "border-accent bg-accent text-accent-fg" : "border-line-strong bg-bg-elevated",
                  )}
                  aria-hidden
                >
                  {learned && <Check className="size-3" strokeWidth={3} />}
                </span>
                <span className={cn(learned ? "text-fg-muted" : "text-fg")}>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

/** Sneltoetsen als kbd-chips in `surface-outline`, mono 10,5 px (bord 1h). */
export function KeyHints({ className, scene = false }: { className?: string; scene?: boolean }) {
  const kbd = "surface-outline inline-grid h-5 min-w-5 place-items-center rounded-[5px] px-1 font-mono text-[10.5px] text-fg-muted";
  return (
    <p className={cn("flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-subtle", className)}>
      <kbd className={kbd}>←</kbd>
      <kbd className={kbd}>→</kbd> stap
      {scene && (
        <>
          <span aria-hidden>·</span>
          <kbd className={kbd}>R</kbd> opnieuw
          <span aria-hidden>·</span>
          <kbd className={kbd}>spatie</kbd> pauze
        </>
      )}
    </p>
  );
}

/** Soort stap → label en pigment, voor het kompas. */
export const SCENE_BADGES: Record<string, StepBadge> = {
  probleem: { label: "Probleem", hue: "clay" },
  idee: { label: "Idee", hue: "lavender" },
  techniek: { label: "Techniek", hue: "sky" },
  voorbeeld: { label: "Voorbeeld", hue: "mint" },
  check: { label: "Check", hue: "lemon" },
  samenvatting: { label: "Samenvatting", hue: "peach" },
};
