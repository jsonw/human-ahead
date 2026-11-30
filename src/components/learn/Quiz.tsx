"use client";

import { useState, useTransition } from "react";
import { Check, X } from "lucide-react";
import { submitQuiz } from "@/app/app/actions";
import { Button } from "@/components/ui/Button";
import type { QuizQuestion } from "@/content/types";
import { cn } from "@/lib/utils";
import { CredentialReveal } from "@/components/credentials/CredentialReveal";
import type { AwardedCredential } from "@/app/app/actions";

export function Quiz({ courseSlug, moduleSlug, questions, next }: { courseSlug: string; moduleSlug: string; questions: QuizQuestion[]; /** Eerste les van de volgende module, als die er is. */ next?: { href: string; title: string } | null }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<{ score: number; total: number; passed: boolean; xp?: number; credentials?: AwardedCredential[] } | null>(null);
  const [pending, start] = useTransition();

  const gradable = questions.filter((q) => q.kind !== "reflection");
  const reflections = questions.filter((q) => q.kind === "reflection");
  // Alleen een reflectie: inleveren kan pas met minstens één echte zin (de server controleert hetzelfde).
  const reflectionOnly = gradable.length === 0;
  const answered = reflectionOnly ? reflections.length > 0 && reflections.every((q) => (answers[q.id] ?? "").trim().length >= 20) : gradable.every((q) => answers[q.id]);

  const submit = () =>
    start(async () => {
      const res = await submitQuiz(courseSlug, moduleSlug, answers);
      if (res.ok && typeof res.score === "number") setResult({ score: res.score, total: res.total ?? gradable.length, passed: Boolean(res.passed), xp: res.xp, credentials: res.credentials });
    });

  return (
    <div className="space-y-6">
      {questions.map((q, i) => {
        const chosen = answers[q.id];
        const show = revealed[q.id];
        const correctId = q.options?.find((o) => o.correct)?.id;
        return (
          <section key={q.id} className="surface p-6">
            <p className="text-xs text-fg-subtle font-medium">Vraag {i + 1}{q.kind === "reflection" && " · reflectie"}</p>
            <h2 className="mt-2 font-display text-lg font-semibold leading-snug">{q.prompt}</h2>

            {q.kind === "reflection" ? (
              <div className="mt-4">
                <textarea
                  rows={3}
                  value={answers[q.id] ?? ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  placeholder="Schrijf je antwoord in een paar zinnen."
                  className="field"
                />
                <button type="button" onClick={() => setRevealed((r) => ({ ...r, [q.id]: true }))} className="mt-2 text-xs text-accent-text underline underline-offset-4">Toon toelichting</button>
              </div>
            ) : (
              <ul className="mt-4 space-y-2">
                {q.options?.map((o) => {
                  const isChosen = chosen === o.id;
                  const isCorrect = o.id === correctId;
                  return (
                    <li key={o.id}>
                      <button
                        type="button"
                        disabled={show}
                        onClick={() => {
                          setAnswers((a) => ({ ...a, [q.id]: o.id }));
                          setRevealed((r) => ({ ...r, [q.id]: true }));
                        }}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-md border px-4 py-3 text-left text-sm transition-colors",
                          !show && "border-line hover:border-line-strong",
                          show && isCorrect && "border-accent bg-accent-soft/40",
                          show && isChosen && !isCorrect && "border-error bg-error-soft",
                          show && !isChosen && !isCorrect && "border-line opacity-60",
                        )}
                      >
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[12.5px] font-medium bg-bg-muted">
                          {show && isCorrect ? <Check className="size-3 text-accent-text" aria-hidden /> : show && isChosen ? <X className="size-3 text-error-text" aria-hidden /> : o.id.toUpperCase()}
                        </span>
                        {o.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {show && (
              <div className="mt-4 rounded-md bg-bg-muted/60 p-4 text-sm leading-relaxed text-fg-muted">
                <p className="font-medium text-fg">{q.kind === "reflection" ? "Toelichting" : chosen === correctId ? "Klopt." : "Niet helemaal."}</p>
                <p className="mt-1">{q.explanation}</p>
              </div>
            )}
          </section>
        );
      })}

      <div className="surface p-6">
        {result ? (
          <div>
            <p className="font-display text-2xl font-bold">
              {reflectionOnly ? (result.passed ? "Reflectie ingeleverd." : "Nog niet ingevuld.") : `${result.score} van ${result.total} goed${result.passed ? ". Gehaald." : "."}`}
            </p>
            {result.passed && result.xp ? <p className="mt-1 text-sm text-accent-text">+{result.xp} XP</p> : null}
            {result.credentials && result.credentials.length > 0 && <CredentialReveal items={result.credentials} />}
            <p className="mt-2 text-sm text-fg-muted">
              {result.passed ? "Gehaald. Je kunt dit nu toepassen in je eigen bedrijf." : "Lees de toelichtingen nog eens en probeer het opnieuw wanneer je wilt."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {result.passed && next ? (
                <>
                  <Button href={next.href}>Door naar de volgende module</Button>
                  <Button href={`/app/courses/${courseSlug}`} variant="secondary">Terug naar de cursus</Button>
                </>
              ) : (
                <Button href={`/app/courses/${courseSlug}`}>Terug naar de cursus</Button>
              )}
              {!result.passed && (
                <Button variant="secondary" onClick={() => { setAnswers({}); setRevealed({}); setResult(null); }}>Opnieuw</Button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-fg-muted">{reflectionOnly ? "Schrijf minstens één zin om je reflectie in te leveren." : `${gradable.filter((q) => answers[q.id]).length} van ${gradable.length} beantwoord`}</p>
            <Button onClick={submit} disabled={!answered || pending}>{pending ? "Even geduld…" : "Quiz inleveren"}</Button>
          </div>
        )}
      </div>
    </div>
  );
}
