"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Quote, RotateCcw } from "lucide-react";
import type { PracticeClassify as ClassifyDef } from "@/engine/types";
import { cn } from "@/lib/utils";
import { trackClient } from "@/components/consent/Analytics";
import { DOCK, PRIMARY, PracticeHead, SECONDARY, SLIP, ToneBox, clock, flyToObject, since, type PracticeState } from "@/components/learn/practice-ui";

/**
 * Indelen op het podium (walkthrough, derde leerhandeling; walkthrough-pattern.md).
 *
 * Vier aandachtstoestanden die elkaar vervangen: één uitspraak tegelijk indelen (met uitleg na elke
 * keuze), dan het patroon als eigen moment, dan één keuze die eruit volgt, dan de conclusie.
 * Hoort een categorie bij een object, dan schuift de keuze daarheen en licht dat object op.
 */

type Phase = "item" | "itemFeedback" | "pattern" | "decide" | "decideFeedback" | "result";
const DEFAULT_STAGES = ["Deel in", "Patroon", "Kies", "Conclusie"];
const stageOf = (p: Phase) => (p === "item" || p === "itemFeedback" ? 0 : p === "pattern" ? 1 : p === "decide" || p === "decideFeedback" ? 2 : 3);

export function PracticeClassify({ practice, stage, onState, lessonId, stepId, next }: { practice: ClassifyDef; stage: React.RefObject<HTMLElement | null>; onState: (s: PracticeState) => void; lessonId: string; stepId: string; /** Volgende handeling na het resultaat (walkthrough: "Volgende stap"). */ next?: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("item");
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [choice, setChoice] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const shownAt = useRef(0);
  const startedAt = useRef(0);
  const revisions = useRef(0);

  const items = practice.items;
  const item = items[Math.min(index, items.length - 1)];
  const cat = (id: string | undefined) => practice.categories.find((c) => c.id === id) ?? null;
  const picked = cat(picks[item.id]);
  const right = picks[item.id] === item.answer;
  const opt = practice.decide.options.find((o) => o.id === choice) ?? null;
  const done = items.filter((it) => picks[it.id]).length;
  const matches = items.filter((it) => picks[it.id] === it.answer).length;
  const stages = practice.stages ?? DEFAULT_STAGES;
  const labelFor = (tone: "ok" | "warn" | "weak") => practice.decide.labels?.[tone];

  useEffect(() => {
    if (phase !== "item" && phase !== "decide") return;
    shownAt.current = clock();
    if (!startedAt.current) startedAt.current = shownAt.current;
  }, [phase, index]);

  // Het podium: categorieën met een object lichten op en verbinden zich met het doel; de conclusie schuift in het resultaat.
  useEffect(() => {
    const used = new Set(items.map((it) => cat(picks[it.id])?.object).filter((o): o is string => Boolean(o)));
    const links: Array<[string, string]> = [...used].map((o) => [o, practice.target]);
    const states: Record<string, "ok" | "warn"> = {};
    for (const o of used) states[o] = "ok";
    const finished = phase === "result" && opt;
    if (finished && practice.resultObject) {
      links.push([practice.target, practice.resultObject]);
      states[practice.resultObject] = opt.tone === "ok" ? "ok" : "warn";
    }
    const subs: Record<string, string> = { [practice.target]: phase === "item" || phase === "itemFeedback" ? `${done} van ${items.length} ingedeeld` : "ingedeeld" };
    if (finished && practice.resultObject) subs[practice.resultObject] = opt.text.length > 28 ? `${opt.text.slice(0, 26)}…` : opt.text;
    // Alleen de lijn van de laatste keuze (of naar het resultaat) tekent zich; eerdere lijnen staan er al.
    const last = phase === "itemFeedback" && picked?.object ? [[picked.object, practice.target] as [string, string]] : [];
    const animate = finished && practice.resultObject ? [[practice.target, practice.resultObject] as [string, string]] : last;
    onState({
      animate,
      target: (phase === "itemFeedback" && picked?.object) || (phase === "decide" || phase === "decideFeedback" || phase === "result" ? (practice.resultObject ?? practice.target) : practice.target),
      subs,
      objects: [practice.target, ...practice.categories.map((c) => c.object).filter((o): o is string => Boolean(o)), ...(practice.resultObject ? [practice.resultObject] : [])],
      links,
      states,
      key: JSON.stringify([links, states]),
    });
    // cat is stabiel voor deze practice
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picks, phase, opt, done, picked, practice, items, onState]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [phase, index]);

  const pick = (catId: string, el: HTMLElement) => {
    const c = cat(catId);
    flyToObject(el, stage.current, c?.object ?? practice.target);
    trackClient("practice_choice", { lesson: lessonId, step: stepId, part: item.id, option: catId, tone: catId === item.answer ? "ok" : "warn", ms: since(shownAt.current) });
    setPicks((p) => ({ ...p, [item.id]: catId }));
    setPhase("itemFeedback");
  };
  const nextItem = () => {
    if (index + 1 < items.length) {
      setIndex(index + 1);
      setPhase("item");
    } else setPhase("pattern");
  };
  const decide = (id: string) => {
    const o = practice.decide.options.find((x) => x.id === id);
    trackClient("practice_choice", { lesson: lessonId, step: stepId, part: "decide", option: id, tone: o?.tone ?? "", ms: since(shownAt.current) });
    setChoice(id);
    setPhase("decideFeedback");
  };
  const finish = () => {
    setPhase("result");
    trackClient("practice_completed", { lesson: lessonId, step: stepId, all_strong: opt?.tone === "ok" && matches === items.length, revisions: revisions.current, ms: since(startedAt.current) });
  };
  const restart = () => {
    setPicks({});
    setChoice(null);
    setIndex(0);
    setPhase("item");
  };

  // Telling per categorie, uit de bedoelde indeling (de feedback heeft een afwijkende keuze al uitgelegd).
  const tally = practice.categories.map((c) => ({ c, n: items.filter((it) => it.answer === c.id).length }));
  const max = Math.max(...tally.map((t) => t.n), 1);
  const at = stageOf(phase);

  return (
    <>
      <PracticeHead task={practice.task} steps={stages.map((name, i) => ({ name, done: i < at, now: i === at }))} />

      <div className={DOCK} data-practice={phase}>
        <div className="rounded-[16px] bg-bg/95 p-4 shadow-float ring-1 ring-inset ring-line-strong">
          {(phase === "item" || phase === "itemFeedback") && (
            <div className="space-y-3" aria-live={phase === "itemFeedback" ? "polite" : undefined}>
              <p className="text-[12.5px] text-fg-muted font-medium">
                1 · {stages[0]} · {index + 1} van {items.length}
              </p>
              <h3 ref={heading} tabIndex={-1} className="font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {practice.question}
              </h3>
              {practice.hint && phase === "item" && index === 0 && <p className="-mt-1.5 text-[14px] leading-snug text-fg-muted">{practice.hint}</p>}
              {/* De uitspraak of situatie zelf: één tegelijk. */}
              <figure className="rounded-[12px] bg-bg-elevated px-3.5 py-3 ring-1 ring-inset ring-line-sky" data-practice-item>
                {item.source && (
                  <figcaption className="mb-1 flex items-center gap-1.5 text-[12.5px] text-fg-muted font-medium">
                    <Quote className="size-3.5" aria-hidden />
                    {item.source}
                  </figcaption>
                )}
                <blockquote className="text-[15.5px] leading-snug text-fg">{item.source ? <>&ldquo;{item.text}&rdquo;</> : item.text}</blockquote>
              </figure>
              {phase === "item" ? (
                <div className="grid gap-2 @xl:grid-cols-2" role="group" aria-label={practice.question}>
                  {practice.categories.map((c, k) => (
                    <button key={c.id} type="button" onClick={(e) => pick(c.id, e.currentTarget)} className={cn(SLIP, "min-h-[52px] justify-center")} style={{ ["--in" as string]: `${k * 70}ms` }}>
                      <span className="text-[14.5px] leading-snug text-fg">{c.label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                picked && (
                  <>
                    <ToneBox tone={right ? "ok" : "warn"} label={right ? "Klopt" : `Eerder: ${cat(item.answer)?.label}`} title={right ? picked.label : `Jij koos: ${picked.label}`} text={item.why} />
                    <div className="flex flex-wrap items-center gap-2">
                      <button type="button" onClick={nextItem} className={PRIMARY} data-practice-next>
                        {index + 1 < items.length ? "Volgende" : "Bekijk het patroon"}
                        <ArrowRight className="size-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          revisions.current += 1;
                          setPhase("item");
                        }}
                        className={SECONDARY}
                      >
                        Andere keuze
                      </button>
                    </div>
                  </>
                )
              )}
            </div>
          )}

          {phase === "pattern" && (
            <div className="space-y-3" aria-live="polite">
              <p className="text-[12.5px] text-fg-muted font-medium">2 · {stages[1]}</p>
              <h3 ref={heading} tabIndex={-1} className="font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {practice.pattern.question}
              </h3>
              <ul className="space-y-1.5" aria-label="Telling per onderwerp">
                {tally.map(({ c, n }, i) => (
                  <li key={c.id} className="example-in grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1" style={{ ["--in" as string]: `${i * 120}ms` }}>
                    <span className="text-[14px] leading-snug text-fg">{c.label}</span>
                    <span className="text-[13px] tabular-nums text-fg-muted font-medium">
                      {n} van {items.length}
                    </span>
                    <span className="col-span-2 h-2 overflow-hidden rounded-full bg-bg-muted" aria-hidden>
                      <span className={cn("block h-full rounded-full", n === max ? "bg-bg-inverse" : "bg-line-strong")} style={{ width: `${(n / items.length) * 100}%` }} />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[14px] leading-snug text-fg" role="status">
                {practice.pattern.text}
                <span className="text-fg-muted"> Jij deelde er {matches} van de {items.length} hetzelfde in.</span>
              </p>
              <button type="button" onClick={() => setPhase("decide")} className={PRIMARY} data-practice-next>
                {practice.decide.question}
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          )}

          {phase === "decide" && (
            <>
              <p className="text-[12.5px] text-fg-muted font-medium">3 · {stages[2]}</p>
              <h3 ref={heading} tabIndex={-1} className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {practice.decide.question}
              </h3>
              {practice.decide.hint && <p className="mt-1 text-[14px] leading-snug text-fg-muted">{practice.decide.hint}</p>}
              <div className="mt-3 grid gap-2.5 @xl:grid-cols-3" role="group" aria-label={practice.decide.question}>
                {practice.decide.options.map((o, k) => (
                  <button key={o.id} type="button" onClick={() => decide(o.id)} className={cn(SLIP, "min-h-[64px]")} style={{ ["--in" as string]: `${k * 80}ms` }}>
                    <span className="text-[12.5px] text-fg-muted font-medium">Keuze {String.fromCharCode(65 + k)}</span>
                    <span className="text-[14.5px] leading-snug text-fg">{o.text}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {phase === "decideFeedback" && opt && (
            <div className="space-y-3" aria-live="polite">
              <h3 ref={heading} tabIndex={-1} className="font-display text-[17px] font-semibold leading-snug text-fg outline-none">
                {practice.decide.question}
              </h3>
              <ToneBox tone={opt.tone} label={labelFor(opt.tone)} title={opt.text} text={opt.why} />
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={finish} className={PRIMARY} data-practice-next>
                  Bekijk je conclusie
                  <ArrowRight className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    revisions.current += 1;
                    setPhase("decide");
                  }}
                  className={SECONDARY}
                >
                  Andere keuze
                </button>
              </div>
            </div>
          )}

          {phase === "result" && opt && (
            <div className="space-y-3" aria-live="polite">
              <h3 ref={heading} tabIndex={-1} className="text-[12.5px] text-fg-muted outline-none font-medium">
                4 · {stages[3]}
              </h3>
              <p className="flex items-start gap-2 font-display text-[18px] font-semibold leading-[1.45] text-fg" data-practice-result>
                {opt.tone === "ok" && <Check className="mt-1 size-4 shrink-0 text-ok-text" aria-hidden />}
                {opt.text}
              </p>
              <div className="grid gap-2 @xl:grid-cols-2">
                <div className={cn("rounded-[10px] px-3.5 py-2.5 ring-1 ring-inset", opt.tone === "ok" ? "bg-ok-soft ring-ok" : "bg-warn-soft ring-warn")} role="status">
                  <p className="text-[13px] font-semibold text-fg">Wat weet je nu?</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-fg">{opt.tone === "ok" ? practice.result.strong : practice.result.weak}</p>
                </div>
                {practice.result.verify && (
                  <div className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 ring-1 ring-inset ring-line">
                    <p className="text-[13px] font-semibold text-fg">Wat weet je nog niet?</p>
                    <p className="mt-0.5 text-[14px] leading-snug text-fg">{practice.result.verify}</p>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    revisions.current += 1;
                    setPhase("decide");
                  }}
                  className={SECONDARY}
                >
                  Andere keuze
                </button>
                <button type="button" onClick={restart} className={cn(SECONDARY, "ml-auto")}>
                  <RotateCcw className="size-3.5" aria-hidden />
                  Opnieuw beginnen
                </button>
              </div>
              {next && <div className="flex justify-end">{next}</div>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
