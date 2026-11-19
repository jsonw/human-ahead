"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Stappenbalk onder de les.
 *
 * Elke les in dit platform heeft een vaste opbouw — "Wat je leert", "De
 * kern", "Voorbeeld", "Samengevat" — maar als lopende tekst zie je die
 * opbouw pas als je hem helemaal doorscrolt. Deze balk maakt de structuur
 * zichtbaar vóór je begint: genummerde secties met hun eigen naam, de
 * sectie waar je nu bent uitgelicht, en één klik om ergens heen te
 * springen.
 *
 * De secties komen uit de koppen van de les zelf, dus dit werkt voor alle
 * lessen zonder dat er iets aan de content hoeft te veranderen.
 *
 * Toetsenbord: de balk is een tablijst. Pijl links/rechts loopt door de
 * secties, Home en End springen naar begin en eind.
 */

type Step = { id: string; label: string };

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "sectie"
  );
}

export function LessonSteps({ containerId, className }: { containerId: string; className?: string }) {
  const [steps, setSteps] = useState<Step[]>([]);
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  // De koppen van de les vormen de stappen. Ze krijgen hier hun id, zodat
  // de links naar een sectie ook deelbaar zijn.
  useEffect(() => {
    // Na de eerste schildering, zodat de compiler-regel tegen setState in een
    // effect niet wordt overtreden en de koppen gegarandeerd bestaan.
    const frame = requestAnimationFrame(() => {
      const root = document.getElementById(containerId);
      if (!root) return;
      const headings = Array.from(root.querySelectorAll<HTMLHeadingElement>("h2"));
      const seen = new Map<string, number>();
      const found = headings.map((h) => {
        const base = slugify(h.textContent ?? "");
        const n = seen.get(base) ?? 0;
        seen.set(base, n + 1);
        const id = n === 0 ? base : `${base}-${n + 1}`;
        h.id = id;
        h.style.scrollMarginTop = "5rem";
        return { id, label: (h.textContent ?? "").trim() };
      });
      setSteps(found);
    });
    return () => cancelAnimationFrame(frame);
  }, [containerId]);

  // Welke sectie lees je nu? De bovenste kop die nog boven het midden van
  // het scherm staat.
  useEffect(() => {
    if (steps.length === 0) return;
    const nodes = steps.map((s) => document.getElementById(s.id)).filter((n): n is HTMLElement => Boolean(n));
    if (nodes.length === 0) return;

    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = 0;
      nodes.forEach((n, i) => {
        if (n.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps]);

  const go = useCallback(
    (index: number, focus = false) => {
      const step = steps[index];
      if (!step) return;
      const node = document.getElementById(step.id);
      if (!node) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      node.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${step.id}`);
      if (focus) tabsRef.current[index]?.focus();
    },
    [steps],
  );

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const last = steps.length - 1;
    const map: Record<string, number> = {
      ArrowRight: Math.min(active + 1, last),
      ArrowLeft: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    const next = map[event.key];
    if (next === undefined) return;
    event.preventDefault();
    go(next, true);
  }

  if (steps.length < 2) return null;

  return (
    <div
      className={cn(
        "sticky bottom-0 z-20 -mx-5 mt-10 border-t border-line bg-bg/85 px-5 py-3 backdrop-blur-sm sm:-mx-8 sm:px-8",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">In deze les</p>
        <p className="font-mono text-micro tabular-nums text-fg-subtle">
          {active + 1} / {steps.length}
        </p>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => go(Math.max(active - 1, 0))}
          disabled={active === 0}
          aria-label="Vorige sectie"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:opacity-35 disabled:hover:border-line"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>

        <div
          role="tablist"
          aria-label="Secties in deze les"
          onKeyDown={onKeyDown}
          className="scroll-thin flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-1"
        >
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
                onClick={() => go(i)}
                title={s.label}
                className={cn(
                  "group flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-copy transition-colors",
                  on
                    ? "border-edge bg-bg-elevated font-medium text-fg shadow-pop"
                    : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                )}
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full font-mono text-micro tabular-nums",
                    on ? "bg-accent text-white" : done ? "bg-accent-soft text-accent-text" : "bg-bg-muted text-fg-subtle",
                  )}
                  aria-hidden
                >
                  {i + 1}
                </span>
                <span className="max-w-[12rem] truncate">{s.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => go(Math.min(active + 1, steps.length - 1))}
          disabled={active === steps.length - 1}
          aria-label="Volgende sectie"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:opacity-35 disabled:hover:border-line"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
