"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, CornerRightDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Gedeelde onderdelen van de lesweergave: de stappenbalk onderaan en het
 * kompas rechts. Zowel de tekstles (koppen als stappen) als de scèneles
 * (geanimeerde stappen) gebruiken ze, zodat beide lessoorten precies
 * hetzelfde aanvoelen.
 */

export type StepBadge = { label: string; hue: string };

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
    <div className={cn("sticky bottom-0 z-20 -mx-4 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6", className)}>
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">In deze les</p>
        <p className="font-mono text-micro tabular-nums text-fg-subtle">
          Stap {active + 1} van {steps.length}
        </p>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSelect(Math.max(active - 1, 0))}
          disabled={active === 0}
          aria-label="Vorige stap"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:opacity-35"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <div role="tablist" aria-label="Stappen in deze les" onKeyDown={onKeyDown} className="scroll-thin flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-1">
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
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-copy transition-colors",
                  on ? "border-edge bg-bg-elevated font-medium text-fg shadow-pop" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                )}
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full font-mono text-micro tabular-nums",
                    on ? "bg-accent text-white" : done ? "bg-accent-soft text-accent-text" : "bg-bg-muted text-fg-subtle",
                  )}
                  aria-hidden
                >
                  {done ? <Check className="size-3" strokeWidth={3} /> : i + 1}
                </span>
                <span className="max-w-[11rem] truncate">{s.title}</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => onSelect(Math.min(active + 1, last))}
          disabled={active === last}
          aria-label="Volgende stap"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:opacity-35"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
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
  /** Inhoud van de stap: uitleg, notitie, wat er veranderde. */
  children?: ReactNode;
}) {
  const last = index === total - 1;
  return (
    <aside aria-label="Stapinformatie" className="min-w-0 xl:sticky xl:top-20 xl:self-start">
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
        <h2 className="mt-3 font-display text-h3 font-bold leading-snug">{title}</h2>

        {children}

        {!last ? (
          <p className="mt-4 text-copy text-fg-muted">
            <span className="text-fg-subtle">Hierna: </span>
            {nextTitle}
          </p>
        ) : (
          <p className="mt-4 text-copy text-fg-muted">
            <span className="text-fg-subtle">Laatste stap. </span>
            Rond de les hieronder af.
          </p>
        )}
        <div className="mt-3 flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onPrev} disabled={index === 0} className="shrink-0">
            <ArrowLeft className="size-3.5" aria-hidden />
            Terug
          </Button>
          {!last ? (
            <Button size="sm" onClick={onNext} className="flex-1 justify-center">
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
        <p className="mt-3 font-mono text-micro text-fg-subtle">
          <kbd className="rounded border border-line px-1 py-0.5">←</kbd> <kbd className="rounded border border-line px-1 py-0.5">→</kbd> stap
        </p>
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
                    learned ? "border-accent bg-accent text-white" : "border-line-strong bg-bg-elevated",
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

/** Soort stap → label en pigment, voor het kompas. */
export const SCENE_BADGES: Record<string, StepBadge> = {
  probleem: { label: "Probleem", hue: "peach" },
  idee: { label: "Idee", hue: "lavender" },
  techniek: { label: "Techniek", hue: "mint" },
  voorbeeld: { label: "Voorbeeld", hue: "peach" },
  check: { label: "Check", hue: "rose" },
  samenvatting: { label: "Samenvatting", hue: "sky" },
};
