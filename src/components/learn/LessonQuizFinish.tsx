"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ArrowLeft, ArrowRight, Check, Download, FileText, Loader2, RotateCcw, Trophy, X } from "lucide-react";
import { setLessonComplete, submitLessonQuiz } from "@/app/app/actions";
import { useShellOptional } from "@/components/learn/AppShell";
import { RewardNote, type Reward } from "@/components/learn/LessonCompleteButton";
import { ResourceList } from "@/components/learn/ResourceList";
import type { Resource } from "@/content/types";
import type { LessonPractice } from "@/content/quizzes/types";
import { cn } from "@/lib/utils";

export type QuizQuestionView = { id: string; prompt: string; options: Array<{ id: string; label: string }> };

/**
 * Een les afronden met een quiz (feedback 01-12-2026; één vraag per keer en zeven vragen sinds 02-12-2026).
 * Zeventig procent goed rondt de les af. Daarna: wat je verdiende, wat je nu hebt (het werkstuk en het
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
  const [step, setStep] = useState(0);
  const [showResults, setShowResults] = useState(false);
  // De antwoorden van de laatste poging, voor de uitslag nadat "opnieuw" de foute heeft gewist.
  const [lastAnswers, setLastAnswers] = useState<Record<string, string>>({});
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
      setLastAnswers(answers);
      setShowResults(true);
      if (res.passed && res.reward?.ok) {
        const w = res.reward;
        setReward({ xp: w.xp ?? 0, badges: w.badges ?? [], moduleDone: w.moduleDone, courseDone: w.courseDone, certificate: w.certificate, weekGoal: w.weekGoal, credentials: w.credentials });
        // Eerst de uitslag; "Verder" toont daarna wat je verdiende.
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
        setStep(0);
        setShowResults(false);
        router.refresh();
      }
    });

  const primary = "inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88] disabled:opacity-50";
  const nextHref = next?.href ?? courseHref;

  if (done && !showResults) {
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

  // Eén vraag per keer (feedback 02-12-2026, voorbeeld LMS-Design 11 en 12): links de lijst met
  // vragen en hun stand, rechts de vraag die nu aan de beurt is. Na "Controleer" de uitslag met per
  // vraag jouw antwoord en de uitleg.
  const steps: Array<{ kind: "practice" } | { kind: "question"; q: QuizQuestionView; n: number }> = [
    ...(practice ? [{ kind: "practice" as const }] : []),
    ...questions.map((q, n) => ({ kind: "question" as const, q, n })),
  ];
  const current = steps[Math.min(step, steps.length - 1)];
  const isLast = step >= steps.length - 1;
  const locked = (id: string) => Boolean(results?.[id]?.correct);
  const stepAnswered = (st: (typeof steps)[number]) => (st.kind === "practice" ? compared : Boolean(answers[st.q.id]));
  const canNext = stepAnswered(current);
  const answeredCount = questions.filter((q) => answers[q.id]).length;
  const correctCount = results ? Object.values(results).filter((r) => r.correct).length : 0;

  const goRetry = () => {
    retry();
    const firstWrong = steps.findIndex((st) => st.kind === "question" && !results?.[st.q.id]?.correct);
    setStep(firstWrong === -1 ? 0 : firstWrong);
    setShowResults(false);
  };

  if (showResults && results) {
    const passed = done || (score !== null && !failed);
    return (
      <section aria-labelledby="lesquiz-title" className="space-y-5" data-lesson-quiz data-quiz-results>
        <div>
          <p className="text-[14px] font-medium text-fg-muted">Uitslag</p>
          <h3 id="lesquiz-title" className="mt-1 font-display text-[22px] font-semibold leading-snug text-fg">
            Je had er {correctCount} van {questions.length} goed.{" "}
            <span className={passed ? "text-ok-text" : "text-warn-text"}>{passed ? "De les is afgerond." : `Nodig: ${Math.ceil(questions.length * 0.7)}.`}</span>
          </h3>
        </div>
        <ol className="space-y-2.5">
          {questions.map((q, n) => {
            const r = results[q.id];
            const mine = q.options.find((o) => o.id === answers[q.id]) ?? q.options.find((o) => o.id === lastAnswers[q.id]);
            return (
              <li key={q.id} className={cn("rounded-[14px] px-4 py-3.5", r?.correct ? "bg-ok-soft" : "bg-warn-soft")} data-quiz-result={q.id} data-correct={r?.correct ? "true" : "false"}>
                <p className="flex items-center gap-2 text-[13.5px] font-semibold">
                  {r?.correct ? <Check className="size-4 text-ok-text" aria-hidden /> : <X className="size-4 text-warn-text" aria-hidden />}
                  <span className={r?.correct ? "text-ok-text" : "text-warn-text"}>Vraag {n + 1}: {r?.correct ? "goed" : "nog niet"}</span>
                </p>
                <p className="mt-1 text-[15.5px] font-semibold leading-snug text-fg">{q.prompt}</p>
                {mine && <p className="mt-1.5 text-[14.5px] leading-snug text-fg-muted">Jouw antwoord: <span className="text-fg">{mine.label}</span></p>}
                {r && <p className="mt-1.5 text-[14.5px] leading-snug text-fg">{r.why}</p>}
              </li>
            );
          })}
        </ol>
        <div className="sticky -bottom-6 -mx-1 flex flex-wrap items-center justify-between gap-3 bg-bg-elevated px-1 pb-6 pt-3">
          {passed ? (
            <>
              <span className="text-[14px] text-fg-muted">Hierna: wat je verdiende en wat je nu hebt.</span>
              <button type="button" onClick={() => setShowResults(false)} className={primary} data-quiz-continue>
                Verder
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </>
          ) : (
            <>
              <span className="text-[14px] text-fg-muted">De goede antwoorden blijven staan; je doet alleen de vragen die nog niet goed waren.</span>
              <button type="button" onClick={goRetry} className={primary} data-quiz-retry>
                <RotateCcw className="size-4" aria-hidden />
                Probeer die opnieuw
              </button>
            </>
          )}
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="lesquiz-title" className="flex min-h-[26rem] flex-col gap-5 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-7" data-lesson-quiz>
      {/* Links: de lijst met vragen. Op een telefoon een balk met de stand. */}
      <nav aria-label="Vragen in deze quiz" className="hidden lg:block">
        <h3 id="lesquiz-title" className="font-display text-[17px] font-semibold leading-snug text-fg">
          Rond de les af
        </h3>
        <p className="mt-1 text-[13.5px] leading-snug text-fg-muted">
          {questions.length} vragen{practice ? " en zelf schrijven" : ""}; {Math.ceil(questions.length * 0.7)} goed rondt de les af.
        </p>
        <ol className="mt-3 space-y-1">
          {steps.map((st, i) => {
            const on = i === step;
            const r = st.kind === "question" ? results?.[st.q.id] : undefined;
            const answered = stepAnswered(st);
            return (
              <li key={st.kind === "practice" ? "practice" : st.q.id}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-current={on ? "step" : undefined}
                  className={cn(
                    "w-full rounded-[10px] px-3 py-2 text-left transition-colors",
                    on ? "bg-tint-lavender" : r?.correct ? "bg-ok-soft" : "hover:bg-bg-muted",
                  )}
                  data-quiz-step={i}
                >
                  <span className={cn("flex items-center gap-1.5 text-[12.5px] font-semibold", on ? "text-ink-lavender" : "text-fg-muted")}>
                    {st.kind === "practice" ? "Zelf schrijven" : `Vraag ${st.n + 1}`}
                    {(answered || r?.correct) && <Check className={cn("size-3.5", r?.correct ? "text-ok-text" : "text-fg-muted")} aria-label="beantwoord" />}
                  </span>
                  <span className="mt-0.5 line-clamp-1 text-[13px] leading-snug text-fg">{st.kind === "practice" ? practice!.prompt : st.q.prompt}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3 lg:hidden">
          <span className="text-[14px] font-medium text-fg-muted">
            {current.kind === "practice" ? "Zelf schrijven" : `Vraag ${current.n + 1} van ${questions.length}`}
          </span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-muted" aria-hidden>
            <span className="block h-full rounded-full bg-ink-lavender transition-[width]" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
          </span>
        </div>

        {current.kind === "practice" && practice ? (
          <section aria-labelledby="practice-title" className="mt-3 lg:mt-0" data-lesson-practice>
            <p className="hidden text-[14px] font-medium text-fg-muted lg:block">Eerst zelf schrijven</p>
            <h4 id="practice-title" className="mt-1 font-display text-[21px] font-semibold leading-snug text-fg">
              {practice.prompt}
            </h4>
            <label className="sr-only" htmlFor="practice-draft">
              Jouw antwoord
            </label>
            <textarea
              id="practice-draft"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              readOnly={compared}
              rows={5}
              placeholder={practice.placeholder ?? "Schrijf hier je eigen versie."}
              className="mt-4 w-full resize-y rounded-[12px] bg-bg-muted px-4 py-3 text-[15.5px] leading-relaxed text-fg outline-none focus-visible:ring-2 focus-visible:ring-edge"
              data-practice-draft
            />
            {!compared ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => setCompared(true)} disabled={draft.trim().length < 40} className="inline-flex h-10 items-center rounded-[10px] bg-bg-muted px-4 text-[14.5px] font-medium text-fg hover:bg-[var(--control-hover)] disabled:opacity-50" data-practice-compare>
                  Vergelijk met de criteria
                </button>
                {draft.trim().length < 40 && <span className="text-[13.5px] text-fg-muted">Schrijf minstens een volledige zin.</span>}
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <fieldset className="space-y-1.5" data-practice-criteria>
                  <legend className="mb-1.5 text-[14.5px] font-semibold text-fg">Wat staat er in jouw versie?</legend>
                  {practice.criteria.map((c, i) => (
                    <label key={c} className={cn("flex cursor-pointer items-start gap-2.5 rounded-[10px] px-3 py-2 text-[14.5px] leading-snug", met[i] ? "bg-ok-soft" : "bg-bg-muted")}>
                      <input type="checkbox" checked={Boolean(met[i])} onChange={() => setMet((m) => ({ ...m, [i]: !m[i] }))} className="mt-0.5 size-4 accent-[var(--ok-text)]" />
                      <span className="text-fg">{c}</span>
                    </label>
                  ))}
                </fieldset>
                <div className="rounded-[12px] bg-tint-lavender px-4 py-3">
                  <p className="text-[13px] font-semibold text-ink-lavender">Een sterk voorbeeld</p>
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
        ) : current.kind === "question" ? (
          <fieldset key={current.q.id} className="mt-3 lg:mt-0" data-quiz-question={current.q.id}>
            <p className="hidden text-[14px] font-medium text-fg-muted lg:block">
              Vraag {current.n + 1} van {questions.length}
            </p>
            <legend className="sr-only">
              Vraag {current.n + 1}: {current.q.prompt}
            </legend>
            <p className="mt-1 font-display text-[21px] font-semibold leading-snug text-fg" aria-hidden>
              {current.q.prompt}
            </p>
            {locked(current.q.id) && <p className="mt-2 text-[14px] font-medium text-ok-text">Deze had je goed.</p>}
            <div className="mt-5 space-y-2.5">
              {current.q.options.map((o) => {
                const on = answers[current.q.id] === o.id;
                return (
                  <label
                    key={o.id}
                    className={cn(
                      "flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[12px] px-4 py-3 text-[15.5px] leading-snug transition-colors",
                      // Witte keuzes met een zachte rand, gekozen in lavendel (voorbeeld LMS-Design 11), niet grijs.
                      on ? "bg-tint-lavender text-fg ring-2 ring-ink-lavender" : "bg-bg-elevated ring-1 ring-line hover:ring-ink-lavender/60",
                      locked(current.q.id) && "cursor-default",
                    )}
                  >
                    <input type="radio" name={`q-${current.q.id}`} value={o.id} checked={on} disabled={locked(current.q.id) || pending} onChange={() => setAnswers((a) => ({ ...a, [current.q.id]: o.id }))} className="size-4 shrink-0 accent-[var(--ink-lavender)]" />
                    <span className="text-fg">{o.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ) : null}

        <div className="sticky -bottom-6 mt-auto flex flex-wrap items-center justify-between gap-3 bg-bg-elevated pb-6 pt-5">
          <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex h-11 items-center gap-2 rounded-[10px] px-3 text-[15px] font-medium text-fg hover:bg-bg-muted disabled:invisible" data-quiz-prev>
            <ArrowLeft className="size-4" aria-hidden />
            Vorige
          </button>
          <div className="flex items-center gap-3">
            {isLast && !all && <span className="text-[13.5px] text-fg-muted">{answeredCount < questions.length ? `Nog ${questions.length - answeredCount} ${questions.length - answeredCount === 1 ? "vraag" : "vragen"} open.` : "Vergelijk eerst je eigen versie."}</span>}
            {isLast ? (
              <button type="button" onClick={submit} disabled={!all || pending} className={primary} data-quiz-submit>
                {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Check className="size-4" aria-hidden />}
                Controleer en rond af
              </button>
            ) : (
              <button type="button" onClick={() => setStep((s) => s + 1)} disabled={!canNext} className={primary} data-quiz-next>
                {current.kind === "practice" ? "Naar de vragen" : "Volgende vraag"}
                <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
          </div>
        </div>
        {error && (
          <p role="alert" className="mt-2 text-[13.5px] text-error-text">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
