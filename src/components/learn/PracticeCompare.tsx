"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import type { PracticeCompare as CompareDef } from "@/engine/types";
import { cn } from "@/lib/utils";
import { trackClient } from "@/components/consent/Analytics";
import { PRIMARY, PracticeHead, SECONDARY, SLIP, ToneBox, clock, flyToObject, since, type PracticeState } from "@/components/learn/practice-ui";

/**
 * Vergelijken op het podium (walkthrough, tweede leerhandeling; walkthrough-pattern.md).
 *
 * Leesvolgorde zoals de audit van stap 4 vroeg: eerst wat je gaat doen (de vraag), dan een keuze
 * (een uitspraak), dan het resultaat (per tegenpartij: kan die dit ook zeggen?), dan de betekenis
 * ("Wat leer je hieruit?"). Daarna één vervolgvraag: wat controleer je nu, zodat een eerste indruk
 * een onderbouwde conclusie wordt. Het podium laat de vergelijking zien: de uitspraak schuift in het
 * onderwerp, de tegenpartijen lichten op (waarschuwing als iemand hetzelfde kan zeggen).
 */

type Phase = "choose" | "compare" | "followup" | "feedback" | "result";

export function PracticeCompare({ practice, stage, onState, lessonId, stepId }: { practice: CompareDef; stage: React.RefObject<HTMLElement | null>; onState: (s: PracticeState) => void; lessonId: string; stepId: string }) {
  const [phase, setPhase] = useState<Phase>("choose");
  const [claim, setClaim] = useState<string | null>(null);
  const [check, setCheck] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const shownAt = useRef(0);
  const startedAt = useRef(0);
  const revisions = useRef(0);

  const cand = practice.candidates.find((c) => c.id === claim) ?? null;
  const opt = practice.followup.options.find((o) => o.id === check) ?? null;
  const count = cand ? cand.matches.filter(Boolean).length : 0;

  useEffect(() => {
    if (phase !== "choose" && phase !== "followup") return;
    shownAt.current = clock();
    if (!startedAt.current) startedAt.current = shownAt.current;
  }, [phase]);

  // Het podium: de uitspraak in het onderwerp; na de keuze verbinden de tegenpartijen en lichten ze op.
  useEffect(() => {
    const compared = Boolean(cand) && phase !== "choose";
    onState({
      target: phase === "choose" ? practice.subject : practice.against,
      subs: cand ? { [practice.subject]: cand.short } : { [practice.subject]: "?" },
      objects: [practice.subject, practice.against],
      links: compared ? [[practice.against, practice.subject]] : [],
      states: compared ? { [practice.against]: count > 0 ? "warn" : "ok", [practice.subject]: count > 0 ? "warn" : "ok" } : {},
      key: compared ? `c:${claim}` : "",
    });
  }, [cand, claim, count, phase, practice.subject, practice.against, onState]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [phase]);

  const pickClaim = (id: string, el: HTMLElement) => {
    flyToObject(el, stage.current, practice.subject);
    const c = practice.candidates.find((x) => x.id === id);
    trackClient("practice_choice", { lesson: lessonId, step: stepId, part: "claim", option: id, tone: c?.tone ?? "", ms: since(shownAt.current) });
    setClaim(id);
    setPhase("compare");
  };
  const pickCheck = (id: string) => {
    const o = practice.followup.options.find((x) => x.id === id);
    trackClient("practice_choice", { lesson: lessonId, step: stepId, part: "check", option: id, tone: o?.tone ?? "", ms: since(shownAt.current) });
    setCheck(id);
    setPhase("feedback");
  };
  const finish = () => {
    setPhase("result");
    trackClient("practice_completed", { lesson: lessonId, step: stepId, all_strong: cand?.tone === "ok" && opt?.tone === "ok", revisions: revisions.current, ms: since(startedAt.current) });
  };
  const again = (to: Phase) => {
    revisions.current += 1;
    setPhase(to);
  };
  const restart = () => {
    setClaim(null);
    setCheck(null);
    setPhase("choose");
  };

  const strong = cand?.tone === "ok" && opt?.tone === "ok";
  const onFollow = phase === "followup" || phase === "feedback";

  return (
    <>
      <PracticeHead
        task={practice.task}
        steps={[
          { done: Boolean(claim) && phase !== "choose", now: phase === "choose" || phase === "compare" },
          { done: phase === "result", now: onFollow },
        ]}
        label={phase === "result" ? "Conclusie" : onFollow ? "2 van 2" : "1 van 2"}
      />

      <div className="z-[12] px-4 py-4 lg:absolute lg:bottom-[78px] lg:left-1/2 lg:w-[min(48rem,calc(100%-140px))] lg:-translate-x-1/2 lg:p-0" data-practice={phase}>
        <div className="rounded-[16px] bg-bg/95 p-4 shadow-float ring-1 ring-inset ring-line-strong">
          {phase === "choose" && (
            <>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">Oefening · 1 van 2</p>
              <h3 ref={heading} tabIndex={-1} className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {practice.question}
              </h3>
              {practice.hint && <p className="mt-1 text-[14px] leading-snug text-fg-muted">{practice.hint}</p>}
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3" role="group" aria-label={practice.question}>
                {practice.candidates.map((c, k) => (
                  <button key={c.id} type="button" onClick={(e) => pickClaim(c.id, e.currentTarget)} aria-pressed={claim === c.id} className={cn(SLIP, claim === c.id && "bg-bg-muted")} style={{ ["--in" as string]: `${k * 80}ms` }}>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted">Uitspraak {String.fromCharCode(65 + k)}</span>
                    <span className="text-[14.5px] leading-snug text-fg">{c.text}</span>
                  </button>
                ))}
                <p className="text-[12.5px] text-fg-muted sm:col-span-3">Na je keuze zie je welke concurrenten dit ook kunnen zeggen.</p>
              </div>
            </>
          )}

          {phase === "compare" && cand && (
            <div className="space-y-2.5" aria-live="polite">
              <h3 ref={heading} tabIndex={-1} className="font-display text-[16.5px] font-semibold leading-snug text-fg outline-none">
                &ldquo;{cand.text}&rdquo;: {count === 0 ? "geen van de concurrenten zegt dit" : `${count} van de ${practice.rivals.length} concurrenten kunnen dit ook zeggen`}
              </h3>
              <ul className="grid gap-1.5 sm:grid-cols-3">
                {practice.rivals.map((r, i) => {
                  const can = cand.matches[i];
                  return (
                    <li key={r.name} className={cn("example-in rounded-[10px] px-3 py-2 ring-1 ring-inset", can ? "bg-warn-soft ring-warn" : "bg-ok-soft ring-ok")} style={{ ["--in" as string]: `${i * 140}ms` }}>
                      <p className="flex items-center gap-1.5 text-[13px] font-semibold leading-snug text-fg">
                        {can ? <X className="size-3.5 shrink-0 text-warn-text" aria-hidden /> : <Check className="size-3.5 shrink-0 text-ok-text" aria-hidden />}
                        {r.name}
                        <span className="sr-only">{can ? ": kan dit ook zeggen" : ": kan dit niet zeggen"}</span>
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-fg-muted">&ldquo;{r.says}&rdquo;</p>
                    </li>
                  );
                })}
              </ul>
              <ToneBox tone={cand.tone} title="Wat leer je hieruit?" text={cand.meaning} />
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setPhase("followup")} className={PRIMARY} data-practice-next>
                  Volgende vraag
                  <ArrowRight className="size-4" aria-hidden />
                </button>
                <button type="button" onClick={() => again("choose")} className={SECONDARY}>
                  Andere uitspraak
                </button>
              </div>
            </div>
          )}

          {phase === "followup" && (
            <>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">Oefening · 2 van 2</p>
              <h3 ref={heading} tabIndex={-1} className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {practice.followup.question}
              </h3>
              {practice.followup.hint && <p className="mt-1 text-[14px] leading-snug text-fg-muted">{practice.followup.hint}</p>}
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3" role="group" aria-label={practice.followup.question}>
                {practice.followup.options.map((o, k) => (
                  <button key={o.id} type="button" onClick={() => pickCheck(o.id)} aria-pressed={check === o.id} className={cn(SLIP, check === o.id && "bg-bg-muted")} style={{ ["--in" as string]: `${k * 80}ms` }}>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted">Bouwsteen {String.fromCharCode(65 + k)}</span>
                    <span className="text-[14.5px] leading-snug text-fg">{o.text}</span>
                  </button>
                ))}
                <p className="text-[12.5px] text-fg-muted sm:col-span-3">Na je keuze zie je wat die controle oplevert.</p>
              </div>
            </>
          )}

          {phase === "feedback" && opt && (
            <div className="space-y-3" aria-live="polite">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">Oefening · 2 van 2</p>
              <h3 ref={heading} tabIndex={-1} className="font-display text-[17px] font-semibold leading-snug text-fg outline-none">
                {practice.followup.question}
              </h3>
              <ToneBox tone={opt.tone} title={opt.text} text={opt.why} />
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={finish} className={PRIMARY} data-practice-next>
                  Bekijk je conclusie
                  <ArrowRight className="size-4" aria-hidden />
                </button>
                <button type="button" onClick={() => again("followup")} className={SECONDARY}>
                  Andere keuze
                </button>
              </div>
            </div>
          )}

          {phase === "result" && cand && opt && (
            <div className="space-y-3" aria-live="polite">
              <h3 ref={heading} tabIndex={-1} className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted outline-none">
                Jouw conclusie
              </h3>
              <p className="font-display text-[18px] font-semibold leading-[1.5] text-fg" data-practice-result>
                &ldquo;{cand.text}&rdquo; {count === 0 ? "zegt geen van de drie concurrenten op hun homepage" : `kunnen ${count} van de ${practice.rivals.length} concurrenten ook zeggen`}. Volgende controle: {opt.text.charAt(0).toLowerCase() + opt.text.slice(1)}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className={cn("rounded-[10px] px-3.5 py-2.5 ring-1 ring-inset", strong ? "bg-ok-soft ring-ok" : "bg-warn-soft ring-warn")} role="status">
                  <p className="text-[13px] font-semibold text-fg">{strong ? "Wat maakt dit sterk?" : "Wat is nog te algemeen?"}</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-fg">{strong ? practice.result.strong : practice.result.weak}</p>
                </div>
                {practice.result.verify && (
                  <div className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 ring-1 ring-inset ring-line">
                    <p className="text-[13px] font-semibold text-fg">Wat moet je nog controleren?</p>
                    <p className="mt-0.5 text-[14px] leading-snug text-fg">{practice.result.verify}</p>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => again("choose")} className={SECONDARY}>
                  Andere uitspraak toetsen
                </button>
                <button type="button" onClick={restart} className={cn(SECONDARY, "ml-auto")}>
                  <RotateCcw className="size-3.5" aria-hidden />
                  Opnieuw beginnen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
