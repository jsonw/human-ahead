"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SCENE_BADGES } from "@/components/learn/LessonChrome";
import { Badge } from "@/components/ui/Badge";
import { SceneView } from "@/engine/SceneView";
import { TONE, TONE_LABEL } from "@/engine/renderer";
import type { SceneDef } from "@/engine/types";

/**
 * Lesspeler voor een geanimeerde les, naar bord 1h: de scène leidt, de
 * interface blijft stil.
 *
 * Eén kader op één scherm. Bovenin de kop: cursus en les links, de stappen
 * als pillen in het midden. Daaronder drie kolommen: de cursusboom (288),
 * het podium met zwevende bediening, en het paneel (360) met de uitleg van
 * de stap, de keuze, en één brede knop naar de volgende stap. Verdieping
 * en afronden staan onder het kader.
 */

function stepFromHash() {
  const m = /^#stap-(\d+)$/.exec(window.location.hash);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

function isEditable(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || Boolean(el.closest("[role=dialog]"));
}

export type LessonNeighbour = { href: string; title: string } | null;

export function ScenePlayer({
  scene,
  title,
  courseTitle,
  courseHref,
  prev,
  next,
  meta,
  nav,
  extra,
  finale,
}: {
  scene: SceneDef;
  title: string;
  courseTitle: string;
  courseHref: string;
  prev: LessonNeighbour;
  next: LessonNeighbour;
  /** Rechts van de titel: module en lesnummer. */
  meta?: ReactNode;
  /** De cursusboom (servercomponent). */
  nav?: ReactNode;
  /** Verdieping onder het kader, bijvoorbeeld de uitleg als tekst. */
  extra?: ReactNode;
  finale: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const finaleRef = useRef<HTMLDivElement>(null);
  const previous = useRef<number | null>(null);
  const last = scene.steps.length - 1;
  const step = scene.steps[active];

  // Startpositie uit de URL (deep link), en daarna volgt de URL de stap.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const start = Math.min(stepFromHash(), last);
      setActive(start);
      history.replaceState(null, "", `#stap-${start + 1}`);
      previous.current = start;
    }, 0);
    const onHash = () => setActive(Math.min(stepFromHash(), last));
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHash);
    };
  }, [last]);

  useEffect(() => {
    if (previous.current === null || previous.current === active) return;
    history.replaceState(null, "", `#stap-${active + 1}`);
    previous.current = active;
  }, [active]);

  const go = useCallback(
    (index: number) => {
      setPicked(null);
      setActive(Math.min(Math.max(index, 0), last));
    },
    [last],
  );
  const option = step.choice?.options.find((o) => o.id === picked) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isEditable(e.target)) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(active + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(active - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  // Meetwaarden tellen op over de stappen heen; een latere waarde vervangt een eerdere met hetzelfde id.
  const metrics = useMemo(() => {
    const map = new Map<string, { label: string; value: string; fresh: boolean }>();
    scene.steps.slice(0, active + 1).forEach((s, i) => {
      for (const m of s.metrics) map.set(m.id, { label: m.label, value: m.value, fresh: i === active });
    });
    for (const m of option?.metrics ?? []) map.set(m.id, { label: m.label, value: m.value, fresh: true });
    return Array.from(map.values());
  }, [scene, active, option]);

  // Legenda: alleen de tonen die in deze scène voorkomen.
  const tones = useMemo(() => {
    const seen = new Set<string>();
    const all = scene.steps.flatMap((s) => [...s.timeline, ...(s.choice?.options.flatMap((o) => o.timeline) ?? [])]);
    for (const e of all) if (e.action === "travel") seen.add(e.tone);
    return ["request", "response", "data", "event", "ok", "error"].filter((t) => seen.has(t));
  }, [scene]);

  const summaryIndex = Math.max(
    scene.steps.findIndex((s) => s.badge === "samenvatting"),
    last,
  );
  const learned = active >= summaryIndex;
  const badge = SCENE_BADGES[step.badge] ?? SCENE_BADGES.idee;
  const isLast = active === last;

  return (
    <>
      <section className="surface flex flex-col overflow-hidden border-line-strong lg:h-[calc(100dvh-var(--shell-offset,7.5rem))]" aria-label={title}>
        {/* Kop: cursus en les, stappen als pillen. */}
        <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-line-strong px-5 py-2">
          <p className="flex min-w-0 items-center gap-2 text-copy">
            <Link href={courseHref} className="truncate text-fg-muted hover:text-fg">
              {courseTitle}
            </Link>
            <span className="text-fg-subtle">/</span>
            <span className="truncate font-semibold text-fg">{title}</span>
          </p>
          <div role="tablist" aria-label="Stappen in deze les" className="scroll-thin mx-auto flex max-w-full items-center gap-1.5 overflow-x-auto">
            {scene.steps.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => go(i)}
                  title={s.title}
                  aria-label={`${i + 1} · ${s.title}`}
                  className={cn(
                    "flex h-8 shrink-0 items-center gap-1.5 rounded-full font-mono text-[12px] transition-colors",
                    on ? "bg-bg-inverse px-3.5 text-fg-inverse" : "w-8 justify-center border border-line-strong text-fg-muted hover:border-edge hover:text-fg",
                  )}
                >
                  {on ? (
                    <>
                      {i + 1} · <span className="max-w-[16rem] truncate">{s.title}</span>
                    </>
                  ) : i < active ? (
                    <Check className="size-3" strokeWidth={2.4} aria-hidden />
                  ) : (
                    i + 1
                  )}
                </button>
              );
            })}
          </div>
          <p className="hidden shrink-0 font-mono text-[11px] text-fg-subtle xl:block">
            <kbd className="rounded border border-line px-1">←</kbd> <kbd className="rounded border border-line px-1">→</kbd> stap · <kbd className="rounded border border-line px-1">R</kbd> opnieuw · <kbd className="rounded border border-line px-1">spatie</kbd> pauze
          </p>
        </header>

        <div className={cn("grid min-h-0 flex-1", nav ? "lg:grid-cols-[288px_minmax(0,1fr)] xl:grid-cols-[288px_minmax(0,1fr)_360px]" : "xl:grid-cols-[minmax(0,1fr)_360px]")}>
          {/* Cursusboom */}
          {nav && <div className="hidden min-h-0 border-r border-line-strong lg:block">{nav}</div>}

          {/* Podium */}
          <div className="relative flex min-h-0 flex-col p-5">
            <div className="mb-4 flex shrink-0 items-start justify-between gap-4">
              <h1 className="font-display text-h1 font-semibold leading-none tracking-[-0.025em]">{title}</h1>
              {meta && <div className="shrink-0 text-right">{meta}</div>}
            </div>
            <ul className="pointer-events-none absolute left-8 right-24 top-[5.75rem] z-10 flex flex-wrap gap-1.5" aria-label="Meetwaarden">
              {metrics.map((m) => (
                <li key={m.label} className={cn("surface inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[14px]", m.fresh ? "border-edge" : "")}>
                  <span className="eyebrow">{m.label}</span>
                  <span className="font-medium">{m.value}</span>
                </li>
              ))}
            </ul>
            <div className="min-h-0 flex-1">
              <SceneView scene={scene} step={active} onStepChange={go} variant={option?.timeline ?? null} variantKey={picked ?? ""} fill className="border-line-strong" />
            </div>
            {tones.length > 0 && (
              <ul className="pointer-events-none absolute bottom-[5rem] left-8 flex items-center gap-3" aria-label="Legenda">
                {tones.map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5 font-mono text-[12px] text-fg-muted">
                    <span className="size-2.5 rounded-[2px] border border-edge" style={{ backgroundColor: TONE[t].side }} aria-hidden />
                    {TONE_LABEL[t]}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Paneel */}
          <aside aria-label="Stapinformatie" className="flex min-h-0 flex-col border-t border-line-strong xl:border-l xl:border-t-0">
            <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-6" tabIndex={0}>
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[12.5px] uppercase tracking-[0.08em] text-info-text">
                  Stap {active + 1} van {scene.steps.length}
                </p>
                <Badge hue={badge.hue}>{badge.label}</Badge>
              </div>
              <h2 className="mt-4 font-display text-h2 font-semibold leading-tight">{step.title}</h2>
              <div className="mt-4 space-y-3 text-[17px] leading-[1.6] text-fg-muted">
                {step.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {step.callout && (
                <div className="mt-5 rounded-[10px] bg-tint-peach p-4">
                  <p className="eyebrow">{step.callout.title}</p>
                  <p className="mt-2 text-[16px] leading-relaxed text-fg">{step.callout.body}</p>
                </div>
              )}

              {step.choice && (
                <div className="mt-5" data-choice>
                  <p className="text-[17px] font-semibold">{step.choice.prompt}</p>
                  <div className="mt-2.5 grid gap-2" role="group" aria-label={step.choice.prompt}>
                    {step.choice.options.map((o) => {
                      const on = o.id === picked;
                      const isCheck = step.choice!.options.some((x) => x.correct !== undefined);
                      const tone = on && isCheck ? (o.correct ? "border-ok bg-ok-soft" : "border-error bg-error-soft") : on ? "border-edge bg-bg-elevated" : "border-line bg-bg-elevated hover:border-line-strong";
                      return (
                        <button key={o.id} type="button" onClick={() => setPicked(o.id)} aria-pressed={on} className={cn("flex items-start gap-3 rounded-[10px] border px-3.5 py-3 text-left text-[16px] leading-snug transition-colors", tone)}>
                          <span className={cn("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-edge" : "border-line-strong")} aria-hidden>
                            {on && isCheck ? o.correct ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} /> : on ? <span className="size-2 rounded-full bg-edge" /> : null}
                          </span>
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                  {option && (
                    <p className="mt-3 text-[16px] leading-relaxed text-fg-muted" role="status">
                      {option.correct === true && <span className="font-semibold text-ok-text">Klopt. </span>}
                      {option.correct === false && <span className="font-semibold text-error-text">Niet helemaal. </span>}
                      {option.note}
                    </p>
                  )}
                </div>
              )}

              {step.changes.length > 0 && (
                <div className="mt-5">
                  <p className="eyebrow">Wat er verandert</p>
                  <ul className="mt-2 space-y-1 font-mono text-[13px] text-fg-muted">
                    {step.changes.map((c) => (
                      <li key={c}>+ {c}</li>
                    ))}
                  </ul>
                </div>
              )}

              {scene.outcomes.length > 0 && (
                <div className="mt-6">
                  <p className="eyebrow">Je leert</p>
                  <ul className="mt-2 space-y-1.5">
                    {scene.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2 text-[15px] leading-snug text-fg-muted">
                        <span className={cn("mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-[3px] border", learned ? "border-ok bg-ok text-fg-inverse" : "border-line-strong")} aria-hidden>
                          {learned && <Check className="size-2.5" strokeWidth={3} />}
                        </span>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="shrink-0 border-t border-line-strong p-6 pt-5">
              <div className="flex gap-2">
                <button type="button" onClick={() => go(active - 1)} disabled={active === 0} className="grid h-12 w-12 shrink-0 place-items-center rounded-[10px] text-fg ring-1 ring-inset ring-line-strong transition-colors hover:bg-bg-muted disabled:opacity-35" aria-label="Vorige stap">
                  <ChevronLeft className="size-4" aria-hidden />
                </button>
                {!isLast ? (
                  <button type="button" onClick={() => go(active + 1)} className="h-12 flex-1 rounded-[10px] bg-bg-inverse text-copy font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]">
                    Volgende stap
                  </button>
                ) : (
                  <button type="button" onClick={() => finaleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} className="h-12 flex-1 rounded-[10px] bg-bg-inverse text-copy font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]">
                    Naar afronden
                  </button>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 text-[15px] text-fg-muted">
                {prev ? (
                  <Link href={prev.href} className="inline-flex min-w-0 items-center gap-1 hover:text-fg">
                    <ArrowLeft className="size-3.5 shrink-0" aria-hidden />
                    <span className="truncate">{prev.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link href={next.href} className="inline-flex min-w-0 items-center gap-1 text-right hover:text-fg">
                    <span className="truncate">{next.title}</span>
                    <ArrowRight className="size-3.5 shrink-0" aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-3xl">
        {extra}
        <div ref={finaleRef} className="scroll-mt-20">
          {finale}
        </div>
      </div>
    </>
  );
}
