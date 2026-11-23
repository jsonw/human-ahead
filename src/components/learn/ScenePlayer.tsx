"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, Info, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Compass, SCENE_BADGES, StepRail } from "@/components/learn/LessonChrome";
import { SceneView } from "@/engine/SceneView";
import { TONE, TONE_LABEL } from "@/engine/renderer";
import type { SceneDef } from "@/engine/types";

/**
 * Lesspeler voor een geanimeerde les: alles op één scherm.
 *
 * Links de cursusboom (buiten dit onderdeel), in het midden het podium dat
 * de beschikbare hoogte vult met de stappenbalk eronder, rechts het kompas
 * met de uitleg van de stap. Stap wisselen wisselt beeld, tekst, meetwaarden
 * en notitie in één keer; niets hoeft te scrollen om de les te volgen. De
 * verdieping (uitleg als tekst, notities, afronden) staat onder het scherm
 * voor wie verder wil.
 */

function stepFromHash() {
  const m = /^#stap-(\d+)$/.exec(window.location.hash);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

function isEditable(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || Boolean(el.closest("[role=dialog]"));
}

export function ScenePlayer({
  scene,
  header,
  extra,
  finale,
}: {
  scene: SceneDef;
  header: ReactNode;
  /** Verdieping onder het scherm, bijvoorbeeld de uitleg als tekst. */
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
    for (const e of all) if (e.action === "travel") seen.add(e.tone === "ok" ? "response" : e.tone);
    return ["request", "response", "event", "error"].filter((t) => seen.has(t));
  }, [scene]);

  const summaryIndex = Math.max(
    scene.steps.findIndex((s) => s.badge === "samenvatting"),
    last,
  );
  const learned = active >= summaryIndex;

  return (
    <>
      <div className="flex min-h-0 flex-col gap-4 lg:h-[calc(100dvh-var(--shell-offset,7.5rem))] xl:grid xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-6">
        <div className="flex min-h-0 min-w-0 flex-col">
          {header}

          <div className="mt-3 min-h-0 flex-1">
            <SceneView scene={scene} step={active} onStepChange={go} variant={option?.timeline ?? null} variantKey={picked ?? ""} fill />
          </div>

          <div className="mt-2 flex min-h-7 shrink-0 items-center gap-x-4 overflow-hidden whitespace-nowrap text-copy text-fg-muted">
            {metrics.length > 0 && (
              <ul className="flex shrink-0 items-center gap-1.5" aria-label="Meetwaarden">
                {metrics.map((m) => (
                  <li
                    key={m.label}
                    className="inline-flex items-baseline gap-1.5 rounded-md border border-line bg-bg-elevated px-2 py-0.5 transition-colors"
                    style={m.fresh ? { borderColor: "var(--line-sky)", backgroundColor: "var(--tint-sky)" } : undefined}
                  >
                    <span className="font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">{m.label}</span>
                    <span className="text-sm font-medium">{m.value}</span>
                  </li>
                ))}
              </ul>
            )}
            {tones.length > 0 && (
              <ul className="flex shrink-0 items-center gap-3" aria-label="Legenda">
                {tones.map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5 font-mono text-micro text-fg-subtle">
                    <span className="size-2.5 rounded-full border border-edge" style={{ backgroundColor: TONE[t] }} aria-hidden />
                    {TONE_LABEL[t]}
                  </li>
                ))}
              </ul>
            )}
            {step.changes.length > 0 && (
              <>
                <span className="ml-auto shrink-0 font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">Wat er verandert</span>
                {step.changes.map((c) => (
                  <span key={c} className="inline-flex shrink-0 items-center gap-1 text-sm">
                    <Plus className="size-3 text-fg-subtle" aria-hidden />
                    {c}
                  </span>
                ))}
              </>
            )}
          </div>

          <StepRail steps={scene.steps} active={active} onSelect={go} className="mt-3 shrink-0" />
        </div>

        <Compass
          index={active}
          total={scene.steps.length}
          badge={SCENE_BADGES[step.badge] ?? SCENE_BADGES.idee}
          title={step.title}
          nextTitle={scene.steps[active + 1]?.title}
          onPrev={() => go(active - 1)}
          onNext={() => go(active + 1)}
          onFinish={() => finaleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          outcomes={scene.outcomes}
          learned={learned}
          scroll
        >
          <div className="mt-3 space-y-3 text-copy leading-relaxed text-fg-muted">
            {step.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {step.choice && (
            <div className="mt-4" data-choice>
              <p className="text-copy font-medium">{step.choice.prompt}</p>
              <div className="mt-2 grid gap-1.5" role="group" aria-label={step.choice.prompt}>
                {step.choice.options.map((o) => {
                  const on = o.id === picked;
                  const isCheck = step.choice!.options.some((x) => x.correct !== undefined);
                  const tone = on && isCheck ? (o.correct ? "border-[var(--line-mint)] bg-tint-mint" : "border-[var(--line-rose)] bg-tint-rose") : on ? "border-edge bg-bg-elevated shadow-pop" : "border-line bg-bg-elevated hover:border-line-strong";
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setPicked(o.id)}
                      aria-pressed={on}
                      className={cn("flex items-start gap-2.5 rounded-md border px-3 py-2 text-left text-copy transition-colors", tone)}
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-line-strong text-micro" aria-hidden>
                        {on && isCheck ? o.correct ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} /> : on ? <Check className="size-3" strokeWidth={3} /> : null}
                      </span>
                      {o.label}
                    </button>
                  );
                })}
              </div>
              {option && (
                <p className="mt-2.5 text-copy leading-relaxed text-fg-muted" role="status">
                  {option.correct === true && <span className="font-medium text-[var(--ink-mint)]">Klopt. </span>}
                  {option.correct === false && <span className="font-medium text-[var(--ink-rose)]">Niet helemaal. </span>}
                  {option.note}
                </p>
              )}
            </div>
          )}
          {step.callout && (
            <div className="mt-4 rounded-md border border-info/40 bg-info-soft p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-info-text">
                <Info className="size-4" aria-hidden />
                {step.callout.title}
              </p>
              <p className="mt-1.5 text-copy leading-relaxed text-fg-muted">{step.callout.body}</p>
            </div>
          )}
        </Compass>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        {extra}
        <div ref={finaleRef} className="scroll-mt-20">
          {finale}
        </div>
      </div>
    </>
  );
}
