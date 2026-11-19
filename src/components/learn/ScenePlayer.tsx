"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Info, Plus } from "lucide-react";
import { Compass, SCENE_BADGES, StepRail } from "@/components/learn/LessonChrome";
import { SceneView } from "@/engine/SceneView";
import type { SceneDef } from "@/engine/types";

/**
 * Lesspeler voor een geanimeerde les.
 *
 * Dezelfde drie zones als de tekstles, maar het podium is nu een scène die
 * per stap afspeelt. De uitleg komt uit de scènedata en staat in het
 * kompas rechts, exact synchroon met wat er in beeld gebeurt: stap wisselen
 * wisselt beeld, tekst, meetwaarden en notitie in één keer.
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
  /** Verdieping onder het podium, bijvoorbeeld de uitleg als tekst. */
  extra?: ReactNode;
  finale: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const finaleRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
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
    // Eerste run: de deep link is nog niet gelezen, dus de URL blijft met rust.
    if (previous.current === null) return;
    if (previous.current === active) return;
    history.replaceState(null, "", `#stap-${active + 1}`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stageRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    previous.current = active;
  }, [active]);

  const go = useCallback((index: number) => setActive(Math.min(Math.max(index, 0), last)), [last]);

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
    return Array.from(map.values());
  }, [scene, active]);

  const summaryIndex = Math.max(
    scene.steps.findIndex((s) => s.badge === "samenvatting"),
    last,
  );
  const learned = active >= summaryIndex;

  return (
    <div data-wide className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_19rem] xl:gap-10">
      <div className="min-w-0">
        {header}

        <div ref={stageRef} className="mt-6 scroll-mt-20">
          {metrics.length > 0 && (
            <ul className="mb-3 flex flex-wrap gap-2" aria-label="Meetwaarden">
              {metrics.map((m) => (
                <li
                  key={m.label}
                  className="inline-flex items-baseline gap-2 rounded-md border border-line bg-bg-elevated px-3 py-1.5 transition-colors"
                  style={m.fresh ? { borderColor: "var(--line-sky)", backgroundColor: "var(--tint-sky)" } : undefined}
                >
                  <span className="font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">{m.label}</span>
                  <span className="text-copy font-medium">{m.value}</span>
                </li>
              ))}
            </ul>
          )}

          <SceneView scene={scene} step={active} onStepChange={go} />

          {step.changes.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-copy text-fg-muted">
              <span className="font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">Wat er verandert</span>
              {step.changes.map((c) => (
                <span key={c} className="inline-flex items-center gap-1">
                  <Plus className="size-3 text-fg-subtle" aria-hidden />
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>

        {extra && <div className="mt-8">{extra}</div>}

        <StepRail steps={scene.steps} active={active} onSelect={go} className="mt-8" />

        <div ref={finaleRef} hidden={active !== last} className="scroll-mt-20">
          {finale}
        </div>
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
      >
        <div className="mt-3 space-y-3 text-copy leading-relaxed text-fg-muted">
          {step.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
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
  );
}
