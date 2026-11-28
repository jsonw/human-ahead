"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import type { PracticeCompose as ComposeDef } from "@/engine/types";
import { TONE, clock, flyToObject, load, save, since, type PracticeState, type Picks } from "@/components/learn/practice-ui";

type Phase = "choose" | "feedback" | "result";
import { cn } from "@/lib/utils";
import { trackClient } from "@/components/consent/Analytics";

/**
 * Oefening op het podium (walkthrough-patroon, docs/human-ahead/walkthrough-pattern.md).
 *
 * Eén vraag tegelijk. De keuzes zijn bouwstenen onderin het podium; de gekozen steen schuift het
 * object in waar hij bij hoort, en dat object draagt daarna de keuze als ondertitel. Pas na de
 * uitleg bij je keuze ga je verder. Aan het eind komen de onderdelen samen in het resultaat, met
 * feedback en de mogelijkheid om een onderdeel te herzien.
 *
 * Geen kaart naast het model, geen zwevende ondertitel: de oefening ís het podium.
 */

export function PracticeCompose({ practice, stage, onState, lessonId, stepId }: { practice: ComposeDef; stage: React.RefObject<HTMLElement | null>; onState: (s: PracticeState) => void; lessonId: string; stepId: string }) {
  const parts = practice.parts;
  // Meten voor de gebruikerstest (alleen met toestemming, zonder identiteit): tijd tot een keuze, herzieningen, uitkomst.
  const shownAt = useRef(0);
  const startedAt = useRef(0);
  const revisions = useRef(0);
  const [picks, setPicks] = useState<Picks>({});
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("choose");
  const dock = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Terugkomen: eerder gemaakte keuzes staan er nog; alles gekozen = meteen het resultaat.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const saved = load(practice.store);
      const valid: Picks = {};
      for (const p of parts) if (p.options.some((o) => o.id === saved[p.id])) valid[p.id] = saved[p.id];
      if (Object.keys(valid).length === 0) return;
      setPicks(valid);
      if (parts.every((p) => valid[p.id])) setPhase("result");
      else setIndex(parts.findIndex((p) => !valid[p.id]));
    }, 0);
    return () => window.clearTimeout(t);
  }, [practice.store, parts]);

  const part = parts[Math.min(index, parts.length - 1)];
  useEffect(() => {
    if (phase !== "choose") return;
    shownAt.current = clock();
    if (!startedAt.current) startedAt.current = shownAt.current;
  }, [phase, index]);
  const chosen = (pid: string) => parts.find((p) => p.id === pid)?.options.find((o) => o.id === picks[pid]) ?? null;

  // De speler hoort wat er op het podium moet gebeuren: welk object is aan de beurt, welke keuzes dragen de objecten.
  useEffect(() => {
    const subs: Record<string, string> = {};
    for (const p of parts) {
      const o = p.options.find((x) => x.id === picks[p.id]);
      if (o) subs[p.object] = o.short;
      else if (phase !== "result" && p.id === part.id) subs[p.object] = "?";
    }
    const done = phase === "result";
    onState({
      target: done ? practice.result.object : part.object,
      subs,
      objects: [...parts.map((p) => p.object), practice.result.object],
      // Klaar: de onderdelen verbinden zich met het resultaat.
      links: done ? parts.map((p) => [p.object, practice.result.object] as [string, string]) : [],
      states: done ? { [practice.result.object]: "ok" } : {},
      key: done ? "done" : "",
    });
  }, [picks, phase, part, parts, practice.result.object, onState]);

  // Na elke overgang (niet bij het openen) de focus op de kop van de dock, zodat toetsenbord en schermlezer meegaan.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [index, phase]);

  const fly = (from: HTMLElement, objectId: string) => flyToObject(from, stage.current, objectId);

  const pick = (optId: string, el: HTMLElement) => {
    fly(el, part.object);
    const o = part.options.find((x) => x.id === optId);
    trackClient("practice_choice", { lesson: lessonId, step: stepId, part: part.id, option: optId, tone: o?.tone ?? "", ms: since(shownAt.current) });
    const next = { ...picks, [part.id]: optId };
    setPicks(next);
    save(practice.store, next);
    setPhase("feedback");
  };
  const advance = () => {
    if (index + 1 < parts.length) {
      setIndex(index + 1);
      setPhase(picks[parts[index + 1].id] ? "feedback" : "choose");
    } else {
      setPhase("result");
      const all = parts.every((p) => p.options.find((o) => o.id === picks[p.id])?.tone === "ok");
      trackClient("practice_completed", { lesson: lessonId, step: stepId, all_strong: all, revisions: revisions.current, ms: since(startedAt.current) });
    }
  };
  const revise = (i: number) => {
    revisions.current += 1;
    setIndex(i);
    setPhase("choose");
  };
  const restart = () => {
    setPicks({});
    save(practice.store, {});
    setIndex(0);
    setPhase("choose");
  };

  const chunks = practice.result.template.split(/(\{[^}]+\})/);
  const sentence = chunks.map((chunk, i) => {
    const m = chunk.match(/^\{([^}]+)\}$/);
    if (!m) return <span key={i}>{chunk}</span>;
    // Midden in de zin met een kleine letter; aan het begin van een zin met een hoofdletter.
    const start = chunks.slice(0, i).join("").trim() === "" || /[.!?]\s*$/.test(chunks.slice(0, i).join(""));
    const fit = (t: string) => (start ? t : t.charAt(0).toLowerCase() + t.slice(1));
    const pid = m[1];
    const o = chosen(pid);
    const pi = parts.findIndex((p) => p.id === pid);
    return (
      <span
        key={i}
        role="button"
        tabIndex={0}
        onClick={() => revise(pi)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            revise(pi);
          }
        }}
        className={cn("cursor-pointer rounded-[5px] px-1 py-0.5 underline decoration-dotted underline-offset-4 transition-colors [box-decoration-break:clone] hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-edge", o ? (o.tone === "ok" ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-muted text-fg-subtle")}
        aria-label={`${parts[pi]?.question} Nu: ${o?.text ?? "nog niet gekozen"}. Aanpassen.`}
      >
        {o ? fit(o.text) : "…"}
      </span>
    );
  });

  const allStrong = parts.every((p) => chosen(p.id)?.tone === "ok");
  const cur = chosen(part.id);

  return (
    <>
      {/* Kop: de opdracht en waar je bent. Vervangt de kijkwijzer tijdens het oefenen. */}
      <div className="pointer-events-none z-10 px-4 pt-3 lg:absolute lg:left-[14px] lg:top-[14px] lg:p-0" data-practice-head>
        <div className="pointer-events-auto inline-flex max-w-full flex-col gap-1 rounded-[12px] bg-bg/90 px-3 py-2 ring-1 ring-inset ring-line lg:max-w-[30rem]">
          {/* Een andere modus dan "Kijk mee": hier doe je het zelf. */}
          <p className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">
            <span className="rounded-full bg-tint-mint px-2 py-0.5 text-ink-mint ring-1 ring-inset ring-line-mint">Oefening</span>
            Nu doe jij het
          </p>
          <p className="text-[14.5px] font-semibold leading-snug text-fg">{practice.task}</p>
          <ol className="mt-0.5 flex items-center gap-1.5" aria-label="Onderdelen">
            {parts.map((p, i) => {
              const done = Boolean(picks[p.id]) && (phase === "result" || i < index || (i === index && phase === "feedback"));
              const now = phase !== "result" && i === index;
              return (
                <li key={p.id} className="flex items-center gap-1.5">
                  <span className={cn("grid size-5 place-items-center rounded-full font-mono text-[10.5px]", now ? "bg-bg-inverse text-fg-inverse" : done ? "bg-ok-soft text-ok-text ring-1 ring-inset ring-ok" : "text-fg-muted ring-1 ring-inset ring-line-strong")} aria-current={now ? "step" : undefined}>
                    {done && !now ? <Check className="size-3" aria-label="gekozen" /> : i + 1}
                  </span>
                  {i < parts.length - 1 && <span className="h-px w-3 bg-line-strong" aria-hidden />}
                </li>
              );
            })}
            <li className="ml-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">{phase === "result" ? "Resultaat" : `${index + 1} van ${parts.length}`}</li>
          </ol>
        </div>
      </div>

      {/* De dock: één vraag, bouwstenen, uitleg bij je keuze. */}
      <div
        ref={dock}
        className="z-[12] px-4 py-4 lg:absolute lg:bottom-[78px] lg:left-1/2 lg:w-[min(48rem,calc(100%-140px))] lg:-translate-x-1/2 lg:p-0"
        data-practice={phase}
      >
        <div className="rounded-[16px] bg-bg/95 p-4 shadow-float ring-1 ring-inset ring-line-strong">
          {phase !== "result" ? (
            <>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">
                Oefening · {index + 1} van {parts.length}
              </p>
              <h3 ref={heading} tabIndex={-1} className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {part.question}
              </h3>
              {part.hint && phase === "choose" && <p className="mt-1 text-[14px] leading-snug text-fg-muted">{part.hint}</p>}
              {phase === "choose" ? (
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3" role="group" aria-label={part.question}>
                  {part.options.map((o, k) => {
                    const was = picks[part.id] === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        onClick={(e) => pick(o.id, e.currentTarget)}
                        aria-pressed={was}
                        className={cn(
                          "practice-slip flex min-h-[76px] flex-col justify-between gap-2 rounded-[8px] border-[1.5px] border-edge bg-bg-elevated px-3.5 pb-3 pt-2 text-left transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge motion-reduce:transition-none",
                          was && "bg-bg-muted",
                        )}
                        style={{ ["--in" as string]: `${k * 80}ms` }}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted">Bouwsteen {String.fromCharCode(65 + k)}</span>
                        <span className="text-[14.5px] leading-snug text-fg">{o.text}</span>
                      </button>
                    );
                  })}
                  <p className="text-[12.5px] text-fg-muted sm:col-span-3">Na je keuze zie je wat die keuze doet.</p>
                </div>
              ) : (
                cur && (
                  <div className="mt-3 space-y-3" aria-live="polite">
                    <div className={cn("flex items-start gap-2.5 rounded-[10px] px-3.5 py-3 ring-1 ring-inset", TONE[cur.tone].box)}>
                      {(() => {
                        const Icon = TONE[cur.tone].icon;
                        return <Icon className={cn("mt-0.5 size-4 shrink-0", TONE[cur.tone].text)} aria-hidden />;
                      })()}
                      <div className="min-w-0">
                        <p className={cn("font-mono text-[10.5px] uppercase tracking-[0.08em]", TONE[cur.tone].text)}>{TONE[cur.tone].label}</p>
                        <p className="mt-0.5 text-[14.5px] font-semibold leading-snug text-fg">{cur.text}</p>
                        <p className="mt-0.5 text-[14px] leading-snug text-fg">{cur.why}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button type="button" onClick={advance} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge" data-practice-next>
                        {index + 1 < parts.length ? "Volgend onderdeel" : "Bekijk je zin"}
                        <ArrowRight className="size-4" aria-hidden />
                      </button>
                      <button type="button" onClick={() => setPhase("choose")} className="inline-flex min-h-11 items-center rounded-[10px] px-3 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted">
                        Andere keuze
                      </button>
                    </div>
                  </div>
                )
              )}
            </>
          ) : (
            <div className="space-y-3" aria-live="polite">
              <h3 ref={heading} tabIndex={-1} className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted outline-none">
                Jouw positionering
              </h3>
              <p className="font-display text-[19px] font-semibold leading-[1.55] text-fg" data-practice-result>
                {sentence}
              </p>
              {/* Reflectie: hoe de keuzes samen een positionering vormen, en wat een goede zin nog niet bewijst. */}
              <div className="grid gap-2 sm:grid-cols-2">
                <div className={cn("rounded-[10px] px-3.5 py-2.5 ring-1 ring-inset", allStrong ? "bg-ok-soft ring-ok" : "bg-warn-soft ring-warn")} role="status">
                  <p className="text-[13px] font-semibold text-fg">{allStrong ? "Wat maakt dit sterk?" : "Wat is nog te algemeen?"}</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-fg">{allStrong ? practice.result.strong : practice.result.weak}</p>
                  {!allStrong && (
                    <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-fg">
                      {parts
                        .map((p) => ({ p, o: chosen(p.id) }))
                        .filter(({ o }) => o && o.tone !== "ok")
                        .map(({ p, o }) => (
                          <li key={p.id}>
                            <span className="font-semibold">{o!.text}: </span>
                            {o!.why}
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
                {practice.result.verify && (
                  <div className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 ring-1 ring-inset ring-line">
                    <p className="text-[13px] font-semibold text-fg">Wat moet je nog controleren?</p>
                    <p className="mt-0.5 text-[14px] leading-snug text-fg">{practice.result.verify}</p>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] text-fg-muted">Klik op een deel van de zin om het aan te passen.</span>
                <button type="button" onClick={restart} className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted">
                  <RotateCcw className="size-3.5" aria-hidden />
                  Opnieuw bouwen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
