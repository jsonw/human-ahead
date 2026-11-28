"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SceneView } from "@/engine/SceneView";
import type { SceneDef } from "@/engine/types";
import { cn } from "@/lib/utils";

/**
 * Cursusintroductie (28-11-2026): vier korte scènes in eigen tempo, vóór de eerste les.
 *   1 Waarom          het probleem dat de cursus oplost, van de situatie nu naar daarna
 *   2 Wat leer je     de belangrijkste leerdoelen
 *   3 Hoe werkt het   de modules als route naar het eindproject (dezelfde engine als de lessen)
 *   4 Wat levert het op  wat je bouwt en oplevert, en de eerste les
 * Overslaan kan altijd; de introductie is geen voorwaarde voor les 1 en blijft terug te vinden.
 */

export type CourseIntroData = {
  slug: string;
  title: string;
  why: { title: string; text: string; from: string; to: string };
  learn: string[];
  forWho: string | null;
  modules: number;
  lessons: number;
  hours: string;
  outcome: string;
  builds: string;
  deliverables: string[];
  /** Aantal opdrachten in de cursus (lessen van het soort "exercise"). */
  exercises: number;
  /** Welkomstscène: één uitspraak en wat je leert (de onderdelen staan in `welcomeScene`). */
  welcome: { quote: string; promise: string } | null;
};

const NAMES = ["Waarom", "Wat leer je?", "Hoe werkt het?", "Wat levert het op?"] as const;

export function introSeenKey(slug: string) {
  return `ha-intro-${slug}`;
}

export function CourseIntroduction({ data, route, welcomeScene = null, startHref, overviewHref }: { data: CourseIntroData; route: SceneDef; welcomeScene?: SceneDef | null; startHref: string; overviewHref: string }) {
  const [i, setI] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const last = NAMES.length - 1;

  const markSeen = () => {
    try {
      window.localStorage.setItem(introSeenKey(data.slug), "1");
    } catch {}
  };
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [i]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea")) return;
      if (e.key === "ArrowRight") setI((v) => Math.min(v + 1, last));
      if (e.key === "ArrowLeft") setI((v) => Math.max(v - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last]);

  return (
    <section className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-5xl flex-col px-4 py-6 lg:px-8" aria-label={`Introductie: ${data.title}`} data-course-intro={i}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12.5px] text-fg-muted font-medium">Human Ahead · Introductie · {data.title}</p>
        <Link href={startHref} onClick={markSeen} className="text-[14px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg" data-intro-skip>
          Overslaan, naar les 1
        </Link>
      </div>

      {/* Waar je bent: vier scènes met naam. */}
      <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Onderdelen van de introductie">
        {NAMES.map((n, k) => (
          <li key={n}>
            <button type="button" onClick={() => setI(k)} aria-current={k === i ? "step" : undefined} className="group w-full text-left">
              <span className={cn("block h-1.5 rounded-full transition-colors", k < i ? "bg-fg-subtle" : k === i ? "bg-bg-inverse" : "bg-bg-muted")} />
              <span className={cn("mt-1.5 hidden text-[12.5px] sm:block font-medium", k === i ? "text-fg" : "text-fg-muted group-hover:text-fg")}>
                {k + 1}. {n}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="stage mt-6 flex flex-1 flex-col rounded-[18px] p-6 ring-1 ring-inset ring-line lg:p-10" aria-live="polite">
        <p className="text-[12.5px] text-fg-muted font-medium">
          {i + 1} van 4 · {NAMES[i]}
        </p>

        {i === 0 && data.welcome && welcomeScene && (
          /* Welkom: één uitspraak, drie herkenbare onderdelen die rustig binnenkomen, dan wat je leert. */
          <div className="mt-3 flex flex-1 flex-col" data-intro-welcome>
            <h1 ref={heading} tabIndex={-1} className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-fg outline-none lg:text-[40px]">
              Welkom bij {data.title.replace(/ voor je bedrijf$/, "")}
            </h1>
            <p className="mt-3 max-w-2xl text-[19px] leading-[1.5] text-fg">{data.welcome.quote}</p>
            <div className="mt-4 min-h-[200px] flex-1 overflow-hidden rounded-[14px]" aria-hidden>
              <SceneView scene={welcomeScene} step={0} fill frameless controls={false} className="aspect-auto h-full min-h-[200px] sm:aspect-auto" />
            </div>
            <p className="example-in mt-4 max-w-2xl text-[17px] font-semibold leading-[1.5] text-fg" style={{ ["--in" as string]: "1600ms" }}>
              {data.welcome.promise}
            </p>
            <p className="example-in mt-2 max-w-2xl text-[15px] leading-[1.5] text-fg-muted" style={{ ["--in" as string]: "2000ms" }}>
              Van: {data.why.from.charAt(0).toLowerCase() + data.why.from.slice(1)}. Naar: {data.why.to.charAt(0).toLowerCase() + data.why.to.slice(1)}.
            </p>
          </div>
        )}

        {i === 0 && !(data.welcome && welcomeScene) && (
          <div className="mt-3 grid flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <h1 ref={heading} tabIndex={-1} className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-fg outline-none lg:text-[40px]">
                {data.why.title}
              </h1>
              <p className="mt-4 max-w-xl text-[17px] leading-[1.6] text-fg">{data.why.text}</p>
            </div>
            {/* Van nu naar straks: twee bouwstenen met een pijl. */}
            <div className="grid gap-3" aria-label="Van nu naar na de cursus">
              <div className="example-in rounded-[12px] border-[1.5px] border-edge bg-bg-elevated px-4 py-3 shadow-[0_3px_0_var(--edge)]" style={{ ["--in" as string]: "150ms" }}>
                <p className="text-[12.5px] text-fg-muted font-medium">Nu</p>
                <p className="mt-1 text-[16px] leading-snug text-fg">{data.why.from}</p>
              </div>
              <ArrowRight className="example-in mx-auto size-6 rotate-90 text-fg-muted" style={{ ["--in" as string]: "500ms" }} aria-hidden />
              <div className="example-in rounded-[12px] border-[1.5px] border-edge bg-ok-soft px-4 py-3 shadow-[0_3px_0_var(--edge)]" style={{ ["--in" as string]: "850ms" }}>
                <p className="text-[12.5px] text-ok-text font-medium">Na deze cursus</p>
                <p className="mt-1 text-[16px] font-semibold leading-snug text-fg">{data.why.to}</p>
              </div>
            </div>
          </div>
        )}

        {i === 1 && (
          <div className="mt-3 flex-1">
            <h1 ref={heading} tabIndex={-1} className="font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-fg outline-none lg:text-[36px]">
              Wat je leert
            </h1>
            {data.forWho && <p className="mt-2 text-[16px] text-fg-muted">Voor {data.forWho.charAt(0).toLowerCase() + data.forWho.slice(1)}</p>}
            <ul className="mt-6 grid gap-3 lg:grid-cols-2">
              {data.learn.map((l, k) => (
                <li key={l} className="example-in flex items-start gap-3 rounded-[12px] bg-bg-elevated px-4 py-3 ring-1 ring-inset ring-line" style={{ ["--in" as string]: `${k * 220}ms` }}>
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ok-soft text-ok-text ring-1 ring-inset ring-ok">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  <span className="text-[16px] leading-snug text-fg">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {i === 2 && (
          <div className="mt-3 flex flex-1 flex-col">
            <h1 ref={heading} tabIndex={-1} className="font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-fg outline-none lg:text-[36px]">
              Zo is de cursus opgebouwd
            </h1>
            <p className="mt-2 text-[16px] text-fg-muted">
              {data.modules} modules · {data.lessons} lessen · {data.hours}. Elke module brengt je een stap dichter bij je eindproject.
            </p>
            <div className="mt-4 min-h-[260px] flex-1 overflow-hidden rounded-[14px] ring-1 ring-inset ring-line" data-intro-route>
              <SceneView scene={route} step={0} fill frameless controls={false} className="aspect-auto h-full min-h-[260px] sm:aspect-auto" />
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3" aria-label="Zo werkt een les">
              {[
                ["Kijken", "Elke les laat met een model zien hoe iets werkt, in je eigen tempo."],
                ["Begrijpen", "Na elk moment lees je wat je meeneemt."],
                ["Zelf doen", data.exercises > 0 ? `${data.exercises} opdrachten voor je eigen bedrijf, en een eindproject.` : "Je maakt keuzes en krijgt uitleg bij elke keuze."],
              ].map(([t, d], k) => (
                <li key={t} className="example-in rounded-[12px] bg-bg-elevated px-4 py-3 ring-1 ring-inset ring-line" style={{ ["--in" as string]: `${300 + k * 200}ms` }}>
                  <p className="text-[15px] font-semibold text-fg">{t}</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-fg-muted">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {i === 3 && (
          <div className="mt-3 grid flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div>
              <h1 ref={heading} tabIndex={-1} className="font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-fg outline-none lg:text-[36px]">
                Wat het je oplevert
              </h1>
              <p className="mt-4 text-[17px] leading-[1.6] text-fg">{data.outcome}</p>
              <p className="mt-4 text-[16px] text-fg">
                <span className="text-fg-muted">Je bouwt: </span>
                <span className="font-semibold">{data.builds}</span>
              </p>
            </div>
            <div className="rounded-[14px] bg-bg-elevated p-5 ring-1 ring-inset ring-line">
              <p className="text-[12.5px] text-fg-muted font-medium">Wat je oplevert</p>
              <ul className="mt-2 space-y-2">
                {data.deliverables.map((d, k) => (
                  <li key={d} className="example-in flex items-start gap-2.5 text-[15px] leading-snug text-fg" style={{ ["--in" as string]: `${k * 200}ms` }}>
                    <Check className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {i > 0 && (
            <button type="button" onClick={() => setI(i - 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-4 text-[15px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted">
              <ArrowLeft className="size-4" aria-hidden />
              Vorige
            </button>
          )}
          {i < last ? (
            <button type="button" onClick={() => setI(i + 1)} className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse hover:opacity-90" data-intro-next>
              Volgende
              <ArrowRight className="size-4" aria-hidden />
            </button>
          ) : (
            <div className="ml-auto flex flex-wrap items-center gap-3">
              <Link href={overviewHref} onClick={markSeen} className="inline-flex min-h-11 items-center rounded-[10px] px-4 text-[15px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted">
                Naar het cursusoverzicht
              </Link>
              <Link href={startHref} onClick={markSeen} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse hover:opacity-90" data-intro-start>
                Start les 1
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
