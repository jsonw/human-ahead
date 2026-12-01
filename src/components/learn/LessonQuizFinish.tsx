"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ArrowRight, Check, Download, FileText, Loader2, RotateCcw, Trophy } from "lucide-react";
import { setLessonComplete, submitLessonQuiz } from "@/app/app/actions";
import { useShellOptional } from "@/components/learn/AppShell";
import { RewardNote, type Reward } from "@/components/learn/LessonCompleteButton";
import { ResourceList } from "@/components/learn/ResourceList";
import type { Resource } from "@/content/types";
import type { LessonPractice } from "@/content/quizzes/types";
import { cn } from "@/lib/utils";

export type QuizQuestionView = { id: string; prompt: string; options: Array<{ id: string; label: string }> };

/**
 * Een les afronden met een korte quiz (feedback 01-12-2026). Drie vragen over wat de les liet zien;
 * minstens twee goed rondt de les af. Daarna: wat je verdiende, wat je nu hebt (het werkstuk en het
 * materiaal, met waarvoor het dient en waar je het terugvindt) en wat nu komt.
 *
 * De antwoorden staan niet in de pagina: de server kijkt na en geeft per vraag de uitleg terug.
 */
export function LessonQuizFinish({
  courseSlug,
  lessonSlug,
  questions,
  initial,
  next,
  courseHref,
  work,
  resources,
  paid,
  practice,
}: {
  courseSlug: string;
  lessonSlug: string;
  questions: QuizQuestionView[];
  initial: boolean;
  next?: { href: string; title: string } | null;
  courseHref: string;
  /** Het werkstuk van deze les, als bestand. */
  work?: { title: string; noun: string; href: string } | null;
  resources?: Resource[];
  paid: boolean;
  /** Eerst zelf schrijven (een regel, een prompt), dan vergelijken; daarna de drie vragen. */
  practice?: LessonPractice | null;
}) {
  const router = useRouter();
  const shell = useShellOptional();
  const demo = Boolean(shell?.user.isDemo);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, { correct: boolean; why: string }> | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [done, setDone] = useState(initial);
  const [reward, setReward] = useState<Reward | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  // Zelf schrijven: minstens een echte zin, dan vergelijken met de criteria en het voorbeeld.
  const [draft, setDraft] = useState("");
  const [compared, setCompared] = useState(false);
  const [met, setMet] = useState<Record<number, boolean>>({});
  const practiceDone = !practice || compared;
  const all = questions.every((q) => answers[q.id]) && practiceDone;
  const failed = results !== null && !done;

  const submit = () => {
    setError(null);
    start(async () => {
      const res = await submitLessonQuiz(courseSlug, lessonSlug, answers);
      if (!res.ok && !res.results) {
        setError(res.message ?? "Nakijken mislukt. Probeer het opnieuw.");
        return;
      }
      setResults(Object.fromEntries((res.results ?? []).map((r) => [r.id, { correct: r.correct, why: r.why }])));
      setScore(res.score ?? 0);
      if (res.passed && res.reward?.ok) {
        const w = res.reward;
        setReward({ xp: w.xp ?? 0, badges: w.badges ?? [], moduleDone: w.moduleDone, courseDone: w.courseDone, certificate: w.certificate, weekGoal: w.weekGoal, credentials: w.credentials });
        setDone(true);
        router.refresh();
      } else if (res.passed && res.reward && !res.reward.ok) {
        setError(res.reward.message ?? "Opslaan mislukt.");
      }
    });
  };

  // Opnieuw: de goede antwoorden blijven staan, de foute maak je opnieuw.
  const retry = () => {
    if (!results) return;
    setAnswers((a) => Object.fromEntries(Object.entries(a).filter(([id]) => results[id]?.correct)));
    setResults(null);
    setScore(null);
  };

  const undo = () =>
    start(async () => {
      const res = await setLessonComplete(courseSlug, lessonSlug, false);
      if (res.ok) {
        setDone(false);
        setReward(null);
        setResults(null);
        setAnswers({});
        router.refresh();
      }
    });

  const primary = "inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88] disabled:opacity-50";
  const nextHref = next?.href ?? courseHref;

  if (done) {
    return (
      <div className="space-y-4" data-lesson-done>
        <RewardNote reward={reward} demo={demo} onUndo={undo} pending={pending} />
        {(work || (resources && resources.length > 0)) && (
          <section aria-labelledby="unlocked-title" className="space-y-3" data-unlocked>
            <h3 id="unlocked-title" className="font-display text-[18px] font-semibold">
              Wat je nu hebt
            </h3>
            {work && (
              <div className="@container rounded-[12px] bg-bg-muted px-4 py-3.5">
                <div className="flex flex-col gap-3 @md:flex-row @md:items-center">
                <FileText className="hidden size-5 shrink-0 text-fg-muted @md:block" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-snug text-fg">{work.title}</p>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-fg-muted">
                    {work.noun} je in deze les stap voor stap opbouwde. Pas hem aan op je eigen bedrijf en gebruik hem in je werk.
                  </p>
                </div>
                <a href={work.href} download className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[9px] bg-bg-elevated px-3.5 text-[14px] font-medium text-fg hover:bg-[var(--control-hover)]" data-work-download>
                  <Download className="size-4" aria-hidden />
                  Download (.md)
                </a>
                </div>
              </div>
            )}
            {resources && resources.length > 0 && (
              <div>
                <p className="mb-2 text-[14px] leading-snug text-fg-muted">Materiaal bij deze cursus, om de les in je eigen bedrijf toe te passen:</p>
                <ResourceList resources={resources} paid={paid} compact />
              </div>
            )}
            <p className="flex items-center gap-2 text-[14px] text-fg-muted">
              <Trophy className="size-4 shrink-0" aria-hidden />
              Je vindt dit later terug onder{" "}
              <Link href="/app/achievements#ontgrendeld" className="font-medium text-fg underline underline-offset-4">
                Prestaties
              </Link>
              , bij je afgeronde lessen.
            </p>
          </section>
        )}
        <div>
          <p className="mb-2 text-[14px] text-fg-muted">{next ? `Wat nu: ${next.title}` : "Wat nu: terug naar het cursusoverzicht."}</p>
          <Link href={nextHref} className={primary} data-lesson-next>
            {next ? "Volgende les" : "Naar het cursusoverzicht"}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="lesquiz-title" className="space-y-4" data-lesson-quiz>
      <div>
        <h3 id="lesquiz-title" className="font-display text-[19px] font-semibold">
          {practice ? "Rond de les af: zelf schrijven en drie vragen" : "Rond de les af: drie vragen"}
        </h3>
        <p className="mt-1 text-[14.5px] leading-snug text-fg-muted">Heb je er minstens twee goed, dan is de les afgerond. Bij elke vraag lees je daarna waarom.</p>
      </div>
      {practice && (
        <section className="rounded-[14px] bg-tint-lavender p-4" aria-labelledby="practice-title" data-lesson-practice>
          <h4 id="practice-title" className="text-[13px] font-semibold text-ink-lavender">
            Probeer het zelf
          </h4>
          <p className="mt-1 text-[15.5px] font-semibold leading-snug text-fg">{practice.prompt}</p>
          <label className="sr-only" htmlFor="practice-draft">
            Jouw antwoord
          </label>
          <textarea
            id="practice-draft"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            readOnly={compared}
            rows={4}
            placeholder={practice.placeholder ?? "Schrijf hier je eigen versie."}
            className="mt-2.5 w-full resize-y rounded-[10px] bg-bg-elevated px-3 py-2.5 text-[15px] leading-relaxed text-fg ring-1 ring-line outline-none focus-visible:ring-2 focus-visible:ring-edge"
            data-practice-draft
          />
          {!compared ? (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setCompared(true)} disabled={draft.trim().length < 40} className="inline-flex h-10 items-center rounded-[10px] bg-bg-elevated px-4 text-[14.5px] font-medium text-fg ring-1 ring-line hover:bg-bg-muted disabled:opacity-50" data-practice-compare>
                Vergelijk met de criteria
              </button>
              {draft.trim().length < 40 && <span className="text-[13px] text-fg-muted">Schrijf minstens een volledige zin.</span>}
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <fieldset className="space-y-1.5" data-practice-criteria>
                <legend className="mb-1.5 text-[14px] font-semibold text-fg">Wat staat er in jouw versie?</legend>
                {practice.criteria.map((c, i) => (
                  <label key={c} className={cn("flex cursor-pointer items-start gap-2.5 rounded-[10px] px-3 py-2 text-[14.5px] leading-snug", met[i] ? "bg-ok-soft" : "bg-bg-elevated")}>
                    <input type="checkbox" checked={Boolean(met[i])} onChange={() => setMet((m) => ({ ...m, [i]: !m[i] }))} className="mt-0.5 size-4 accent-[var(--ok-text)]" />
                    <span className="text-fg">{c}</span>
                  </label>
                ))}
              </fieldset>
              <div className="rounded-[10px] bg-bg-elevated px-3.5 py-3">
                <p className="text-[13px] font-semibold text-fg-muted">Een sterk voorbeeld</p>
                <p className="mt-1 whitespace-pre-line text-[14.5px] leading-relaxed text-fg">{practice.example}</p>
              </div>
              <p className="text-[13.5px] text-fg-muted">
                {Object.values(met).filter(Boolean).length} van {practice.criteria.length} criteria in jouw versie.{" "}
                <button type="button" onClick={() => setCompared(false)} className="underline underline-offset-4 hover:text-fg">
                  Aanpassen
                </button>
              </p>
            </div>
          )}
        </section>
      )}
      <ol className="space-y-3">
        {questions.map((q, n) => {
          const r = results?.[q.id];
          return (
            <li key={q.id}>
              <fieldset className={cn("rounded-[12px] p-4", r ? (r.correct ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-muted")} data-quiz-question={q.id}>
                <legend className="float-left mb-2.5 w-full text-[15.5px] font-semibold leading-snug text-fg">
                  <span className="mr-1.5 text-fg-muted">{n + 1}.</span>
                  {q.prompt}
                </legend>
                <div className="clear-both space-y-1.5">
                  {q.options.map((o) => {
                    const on = answers[q.id] === o.id;
                    return (
                      <label
                        key={o.id}
                        className={cn(
                          "flex cursor-pointer items-start gap-2.5 rounded-[10px] px-3 py-2.5 text-[15px] leading-snug transition-colors",
                          on ? "bg-bg-elevated ring-2 ring-ok-text" : "bg-bg-elevated/70 hover:bg-bg-elevated",
                          results && "cursor-default",
                        )}
                      >
                        <input type="radio" name={`q-${q.id}`} value={o.id} checked={on} disabled={Boolean(results) || pending} onChange={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))} className="mt-0.5 size-4 accent-[var(--ok-text)]" />
                        <span className="text-fg">{o.label}</span>
                      </label>
                    );
                  })}
                </div>
                {r && (
                  <p className="mt-2.5 text-[14.5px] leading-snug text-fg" role="status">
                    <span className={cn("font-semibold", r.correct ? "text-ok-text" : "text-warn-text")}>{r.correct ? "Goed. " : "Nog niet. "}</span>
                    {r.why}
                  </p>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>
      {failed && score !== null && (
        <p className="rounded-[12px] bg-warn-soft px-4 py-3 text-[15px] leading-snug text-fg" role="alert">
          Je had er {score} van {questions.length} goed. Lees de uitleg en probeer de vragen die nog niet goed waren opnieuw.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        {failed ? (
          <button type="button" onClick={retry} className={primary} data-quiz-retry>
            <RotateCcw className="size-4" aria-hidden />
            Probeer opnieuw
          </button>
        ) : (
          <button type="button" onClick={submit} disabled={!all || pending} className={primary} data-quiz-submit>
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Check className="size-4" aria-hidden />}
            Controleer en rond af
          </button>
        )}
        {!all && !failed && <span className="text-[13.5px] text-fg-muted">{practiceDone ? "Beantwoord eerst alle drie de vragen." : "Schrijf eerst je eigen versie en vergelijk die, en beantwoord de drie vragen."}</span>}
      </div>
      {error && (
        <p role="alert" className="text-[13.5px] text-error-text">
          {error}
        </p>
      )}
    </section>
  );
}
