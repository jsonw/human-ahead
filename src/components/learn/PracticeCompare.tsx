"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Equal, Minus, RotateCcw } from "lucide-react";
import type { PracticeCompare as CompareDef } from "@/engine/types";
import { cn } from "@/lib/utils";
import { trackClient } from "@/components/consent/Analytics";
import { DOCK, PRIMARY, PracticeHead, SECONDARY, SLIP, ToneBox, clock, flyToObject, since, type PracticeState } from "@/components/learn/practice-ui";

/**
 * Vergelijken op het podium (walkthrough, tweede leerhandeling; walkthrough-pattern.md).
 *
 * Vier aandachtstoestanden die elkaar vervángen, niet opstapelen (review iteratie 4):
 *   Kies         een uitspraak
 *   Vergelijk    wat de drie homepages zeggen, dan apart: wat leer je hieruit?
 *   Controleer   wat je nu nakijkt om van indruk naar bewijs te gaan
 *   Conclusie    wat je nu weet, en wat je nog niet weet
 *
 * Geen uitspraken die verder gaan dan de getoonde bron: per concurrent alleen wat de homepage zegt
 * (zelfde bewoording, vergelijkbare claim, niet op de homepage). "Bewijs" pas bij de controle.
 */

type Phase = "choose" | "compare" | "meaning" | "followup" | "feedback" | "result";
type Seen = "same" | "similar" | "absent";

const SEEN: Record<Seen, { label: string; icon: typeof Check; box: string; text: string }> = {
  same: { label: "zelfde bewoording", icon: Equal, box: "bg-warn-soft ring-warn", text: "text-warn-text" },
  similar: { label: "vergelijkbare claim", icon: Equal, box: "bg-warn-soft ring-warn", text: "text-warn-text" },
  absent: { label: "niet op de homepage", icon: Minus, box: "bg-bg-elevated ring-line-strong", text: "text-fg-muted" },
};

/** Wat de vergelijking laat zien, zonder verder te gaan dan de bron. */
function summary(seen: Seen[]) {
  const n = seen.filter((x) => x !== "absent").length;
  if (n === 0) return { head: `Bij deze ${seen.length} homepages komt deze belofte niet terug.`, note: "Dat betekent nog niet dat Van Dijk uniek is: een homepage is maar één bron." };
  return { head: `${n} van de ${seen.length} homepages ${n === 1 ? "doet" : "doen"} dezelfde of een vergelijkbare belofte.`, note: "En de andere bedrijven kunnen het zonder te liegen ook zeggen." };
}

const STAGES = ["Kies", "Vergelijk", "Controleer", "Conclusie"] as const;
const stageOf = (p: Phase) => (p === "choose" ? 0 : p === "compare" || p === "meaning" ? 1 : p === "followup" || p === "feedback" ? 2 : 3);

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
  const shared = cand ? cand.seen.filter((x) => x !== "absent").length : 0;
  const sum = cand ? summary(cand.seen) : null;

  useEffect(() => {
    if (phase !== "choose" && phase !== "followup") return;
    shownAt.current = clock();
    if (!startedAt.current) startedAt.current = shownAt.current;
  }, [phase]);

  // Het podium: de uitspraak in het onderwerp; bij het vergelijken verbinden de concurrenten en lichten ze op.
  useEffect(() => {
    const compared = Boolean(cand) && phase !== "choose";
    onState({
      target: phase === "choose" ? practice.subject : phase === "compare" || phase === "meaning" ? practice.against : practice.subject,
      subs: cand ? { [practice.subject]: cand.short } : { [practice.subject]: "?" },
      objects: [practice.subject, practice.against],
      links: compared ? [[practice.against, practice.subject]] : [],
      // Een waarschuwing als een homepage hetzelfde belooft; anders geen oordeel over de concurrenten (een vinkje zou "goed" suggereren).
      states: compared && shared > 0 ? { [practice.against]: "warn" } : {},
      key: compared ? `c:${claim}` : "",
    });
  }, [cand, claim, shared, phase, practice.subject, practice.against, onState]);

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
  const at = stageOf(phase);
  // Eén regel die zegt waar je vandaan komt, zodat je niet terug hoeft te kijken.
  const recap = cand && phase !== "choose" && phase !== "compare" && (
    <p className="mb-2 flex flex-wrap items-baseline gap-x-1.5 text-[12.5px] leading-snug text-fg-muted" data-practice-recap>
      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em]">Jouw uitspraak</span>
      <span className="text-fg">&ldquo;{cand.text}&rdquo;</span>
      {sum && <span>· {sum.head}</span>}
    </p>
  );

  return (
    <>
      <PracticeHead task={practice.task} steps={STAGES.map((name, i) => ({ name, done: i < at, now: i === at }))} />

      <div className={DOCK} data-practice={phase}>
        <div className="rounded-[16px] bg-bg/95 p-4 shadow-float ring-1 ring-inset ring-line-strong">
          {phase === "choose" && (
            <>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">1 · Kies een uitspraak</p>
              <h3 ref={heading} tabIndex={-1} className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {practice.question}
              </h3>
              {practice.hint && <p className="mt-1 text-[14px] leading-snug text-fg-muted">{practice.hint}</p>}
              <div className="mt-3 grid gap-2.5 @xl:grid-cols-3" role="group" aria-label={practice.question}>
                {practice.candidates.map((c, k) => (
                  <button key={c.id} type="button" onClick={(e) => pickClaim(c.id, e.currentTarget)} aria-pressed={claim === c.id} className={cn(SLIP, "min-h-[64px]", claim === c.id && "bg-bg-muted")} style={{ ["--in" as string]: `${k * 80}ms` }}>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted">Uitspraak {String.fromCharCode(65 + k)}</span>
                    <span className="text-[14.5px] leading-snug text-fg">{c.text}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[12.5px] text-fg-muted">Daarna zie je wat de homepages van drie concurrenten zeggen.</p>
            </>
          )}

          {phase === "compare" && cand && sum && (
            <div className="space-y-2.5" aria-live="polite">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">2 · Vergelijk met drie homepages</p>
              <h3 ref={heading} tabIndex={-1} className="font-display text-[16.5px] font-semibold leading-snug text-fg outline-none">
                &ldquo;{cand.text}&rdquo;
              </h3>
              <ul className="grid gap-1.5 @xl:grid-cols-3">
                {practice.rivals.map((r, i) => {
                  const s = SEEN[cand.seen[i]];
                  const Icon = s.icon;
                  return (
                    <li key={r.name} className={cn("example-in rounded-[10px] px-3 py-2 ring-1 ring-inset", s.box)} style={{ ["--in" as string]: `${i * 140}ms` }}>
                      <p className="text-[13px] font-semibold leading-snug text-fg">{r.name}</p>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-fg-muted">Homepage: &ldquo;{r.says}&rdquo;</p>
                      <p className={cn("mt-1 flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.06em]", s.text)}>
                        <Icon className="size-3.5 shrink-0" aria-hidden />
                        {s.label}
                      </p>
                    </li>
                  );
                })}
              </ul>
              <p className="text-[14px] leading-snug text-fg" role="status">
                <span className="font-semibold">{sum.head}</span> {sum.note}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setPhase("meaning")} className={PRIMARY} data-practice-next>
                  Wat leer je hieruit?
                  <ArrowRight className="size-4" aria-hidden />
                </button>
                <button type="button" onClick={() => again("choose")} className={SECONDARY}>
                  Andere uitspraak
                </button>
              </div>
            </div>
          )}

          {phase === "meaning" && cand && (
            <div className="space-y-3" aria-live="polite">
              {recap}
              <h3 ref={heading} tabIndex={-1} className="font-display text-[17px] font-semibold leading-snug text-fg outline-none">
                Wat leer je hieruit?
              </h3>
              <ToneBox tone={cand.tone} label={cand.tone === "ok" ? "Concreet en toetsbaar" : "Te algemeen om te onderscheiden"} text={cand.meaning} />
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setPhase("followup")} className={PRIMARY} data-practice-next>
                  Wat controleer je nu?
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
              {recap}
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">3 · Controleer</p>
              <h3 ref={heading} tabIndex={-1} className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-fg outline-none">
                {practice.followup.question}
              </h3>
              {practice.followup.hint && <p className="mt-1 text-[14px] leading-snug text-fg-muted">{practice.followup.hint}</p>}
              <div className="mt-3 grid gap-2.5 @xl:grid-cols-3" role="group" aria-label={practice.followup.question}>
                {practice.followup.options.map((o, k) => (
                  <button key={o.id} type="button" onClick={() => pickCheck(o.id)} aria-pressed={check === o.id} className={cn(SLIP, "min-h-[64px]", check === o.id && "bg-bg-muted")} style={{ ["--in" as string]: `${k * 80}ms` }}>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-muted">Controle {String.fromCharCode(65 + k)}</span>
                    <span className="text-[14.5px] leading-snug text-fg">{o.text}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {phase === "feedback" && opt && (
            <div className="space-y-3" aria-live="polite">
              {recap}
              <h3 ref={heading} tabIndex={-1} className="font-display text-[17px] font-semibold leading-snug text-fg outline-none">
                {practice.followup.question}
              </h3>
              <ToneBox tone={opt.tone} label={opt.tone === "ok" ? "Levert bewijs op" : "Levert geen bewijs op"} title={opt.text} text={opt.why} />
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={finish} className={PRIMARY} data-practice-next>
                  Bekijk je conclusie
                  <ArrowRight className="size-4" aria-hidden />
                </button>
                <button type="button" onClick={() => again("followup")} className={SECONDARY}>
                  Andere controle
                </button>
              </div>
            </div>
          )}

          {phase === "result" && cand && opt && sum && (
            <div className="space-y-3" aria-live="polite">
              <h3 ref={heading} tabIndex={-1} className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted outline-none">
                4 · Jouw conclusie
              </h3>
              <p className="font-display text-[17px] font-semibold leading-[1.5] text-fg" data-practice-result>
                &ldquo;{cand.text}&rdquo;: {sum.head.charAt(0).toLowerCase() + sum.head.slice(1)} Volgende controle: {opt.text.charAt(0).toLowerCase() + opt.text.slice(1)}.
              </p>
              <div className="grid gap-2 @xl:grid-cols-2">
                <div className={cn("rounded-[10px] px-3.5 py-2.5 ring-1 ring-inset", strong ? "bg-ok-soft ring-ok" : "bg-warn-soft ring-warn")} role="status">
                  <p className="text-[13px] font-semibold text-fg">Wat weet je nu?</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-fg">{strong ? practice.result.strong : practice.result.weak}</p>
                </div>
                {practice.result.verify && (
                  <div className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 ring-1 ring-inset ring-line">
                    <p className="text-[13px] font-semibold text-fg">Wat weet je nog niet?</p>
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
