"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ExternalLink, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { KeyHints, SCENE_BADGES } from "@/components/learn/LessonChrome";
import { LessonBar } from "@/components/learn/LessonBar";
import { Badge } from "@/components/ui/Badge";
import { SceneView } from "@/engine/SceneView";
import { familyOf, labelOf } from "@/engine/primitives";
import { CONNECTOR_LABEL, TONE, TONE_LABEL } from "@/engine/renderer";
import { FAMILY_LABEL } from "@/engine/visuals/library";
import type { SceneDef } from "@/engine/types";
import type { Resource } from "@/content/types";
import { ResourceList } from "@/components/learn/ResourceList";

/**
 * Lesspeler voor een geanimeerde les, naar bord 1h: de scène leidt, de
 * interface blijft stil.
 *
 * Eén kader op één scherm. Bovenin de lesbalk: merkteken, cursus en les
 * links, de stappen als pillen in het midden, zoeken en account rechts.
 * Daaronder drie kolommen: de cursusboom (288), het podium op papier met
 * het doel linksboven en de zwevende bediening onderin, en het paneel
 * (360) met het inzicht van de stap, de keuze en één brede knop naar de
 * volgende stap.
 *
 * De laatste stap is de afronding (brief §10): het podium toont de
 * eindtoestand, de middenkolom de notities, het materiaal, de bronnen en
 * de verdieping; het paneel wat je meeneemt, "Rond deze les af" en de
 * volgende les. Niets staat meer onder het kader.
 */

function stepFromHash() {
  const m = /^#stap-(\d+)$/.exec(window.location.hash);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

function isEditable(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || Boolean(el.closest("[role=dialog]"));
}

export type LessonNeighbour = { href: string; title: string } | null;
export type LessonPosition = { moduleNumber: number; moduleTitle: string; lessonIndex: number; lessonTotal: number; minutes: number };
export type ResourceItem = Resource;
export type SourceItem = { title: string; url?: string; note?: string; accessed?: string };

export type Finale = {
  /** De afrondknop (of op de publieke voorproef: de knop om een account te maken). */
  complete?: ReactNode;
  /** Vorige en volgende les. */
  prev: LessonNeighbour;
  next: LessonNeighbour;
  notes?: ReactNode;
  resources?: ResourceItem[];
  /** Mag de lezer het materiaal downloaden (Ahead)? */
  paid?: boolean;
  sources?: SourceItem[];
  /** Verdieping: de volledige uitleg als tekst, ingeklapt. */
  extra?: ReactNode;
  /** Module-quiz, als deze les de laatste van de module is. */
  quiz?: LessonNeighbour;
};


export function ScenePlayer({
  scene,
  title,
  courseTitle,
  courseHref,
  position,
  nav,
  finale,
}: {
  scene: SceneDef;
  title: string;
  courseTitle: string;
  courseHref: string;
  /** Waar deze les in de cursus staat: module en lesnummer. */
  position?: LessonPosition;
  /** De cursusboom (servercomponent). */
  nav?: ReactNode;
  finale: Finale;
}) {
  const total = scene.steps.length + 1; // de afronding is de laatste stap
  const last = total - 1;
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const previous = useRef<number | null>(null);
  const isFinale = active === last;
  const sceneStep = Math.min(active, scene.steps.length - 1);
  const step = scene.steps[sceneStep];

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

  const frameRef = useRef<HTMLElement>(null);
  const go = useCallback(
    (index: number) => {
      setPicked(null);
      setSelected(null);
      setActive(Math.min(Math.max(index, 0), last));
      // Onder lg staan podium en paneel onder elkaar: breng het podium in beeld, anders speelt de stap buiten beeld.
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        frameRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    },
    [last],
  );

  // De actieve pil blijft in beeld in de (op een telefoon scrollende) strook.
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('[role="tablist"][aria-label="Stappen in deze les"] [aria-selected="true"]');
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active]);
  const option = step.choice?.options.find((o) => o.id === picked) ?? null;
  const selectedDef = selected ? scene.objects.find((o) => o.id === selected) ?? null : null;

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
    scene.steps.slice(0, sceneStep + 1).forEach((s, i) => {
      for (const m of s.metrics) map.set(m.id, { label: m.label, value: m.value, fresh: i === sceneStep });
    });
    for (const m of option?.metrics ?? []) map.set(m.id, { label: m.label, value: m.value, fresh: true });
    return Array.from(map.values());
  }, [scene, sceneStep, option]);

  // Legenda: de deeltjestonen en verbindingsvormen die in deze scène voorkomen.
  const tones = useMemo(() => {
    const seen = new Set<string>();
    const all = scene.steps.flatMap((s) => [...s.timeline, ...(s.choice?.options.flatMap((o) => o.timeline) ?? [])]);
    for (const e of all) if (e.action === "travel") seen.add(e.tone);
    return ["request", "response", "data", "event", "ok", "error"].filter((t) => seen.has(t));
  }, [scene]);
  const kinds = useMemo(() => Array.from(new Set(scene.connections.map((c) => c.kind))).filter((k) => k !== "flow"), [scene]);

  const summaryIndex = Math.max(
    scene.steps.findIndex((s) => s.badge === "samenvatting"),
    scene.steps.length - 1,
  );
  const learned = active >= summaryIndex;
  const badge = SCENE_BADGES[step.badge] ?? SCENE_BADGES.idee;
  const objective = scene.objective ?? scene.outcomes[0];

  const pills = (
    <div role="tablist" aria-label="Stappen in deze les" className="scroll-thin flex max-w-full items-center gap-1.5 overflow-x-auto">
      {[...scene.steps.map((s) => s.title), "Afronden"].map((titleOf, i) => {
        const on = i === active;
        const done = i < active;
        return (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => go(i)}
            title={titleOf}
            aria-label={i === last ? "Afronden" : `${i + 1} · ${titleOf}`}
            className={cn(
              "flex h-7 shrink-0 items-center gap-1.5 rounded-full font-mono text-[11px] transition-colors pointer-coarse:h-10",
              on ? "bg-bg-inverse px-2.5 text-fg-inverse" : i === last ? "border border-line-strong px-2.5 text-fg hover:border-edge" : "w-[29px] justify-center border border-line-strong text-fg hover:border-edge pointer-coarse:w-10",
            )}
          >
            {on ? (
              <>
                {i === last ? "✓" : i + 1} · <span className="max-w-[16rem] truncate">{titleOf}</span>
              </>
            ) : done ? (
              <Check className="size-3" strokeWidth={2.4} aria-hidden />
            ) : i === last ? (
              "Afronden"
            ) : (
              i + 1
            )}
          </button>
        );
      })}
    </div>
  );

  const legend = (tones.length > 0 || kinds.length > 0) && (
    <ul className="flex flex-wrap items-center gap-3" aria-label="Legenda">
      {tones.map((t) => (
        <li key={t} className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
          <span className="size-2.5 rounded-[2px] border border-edge" style={{ backgroundColor: TONE[t].side }} aria-hidden />
          {TONE_LABEL[t]}
        </li>
      ))}
      {kinds.map((k) => (
        <li key={k} className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
          <span className="font-sans text-[12px] leading-none text-fg" aria-hidden>
            {k === "arrow" ? "→" : k === "exchange" ? "⇄" : "┈"}
          </span>
          {CONNECTOR_LABEL[k]}
        </li>
      ))}
    </ul>
  );

  const orientation = position && (
    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">
      Module {String(position.moduleNumber).padStart(2, "0")} · {position.moduleTitle} · les {position.lessonIndex} van {position.lessonTotal}
    </p>
  );

  return (
    <section ref={frameRef} className="surface flex scroll-mt-4 flex-col overflow-hidden rounded-[14px] lg:h-[calc(100dvh-var(--shell-offset,2rem))]" aria-label={title}>
      <h1 className="sr-only">{title}</h1>
      <LessonBar courseTitle={courseTitle} courseHref={courseHref} title={title} tree={nav}>
        {pills}
      </LessonBar>

      <div className={cn("grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)]", nav ? "lg:grid-cols-[288px_minmax(0,1fr)] xl:grid-cols-[288px_minmax(0,1fr)_360px]" : "xl:grid-cols-[minmax(0,1fr)_360px]")}>
        {/* Cursusboom */}
        {nav && <div className="hidden min-h-0 border-r border-line lg:block">{nav}</div>}

        {/* Podium, of op de laatste stap: de afronding (notities, materiaal, bronnen, verdieping). */}
        {isFinale ? (
          <div className="scroll-thin min-h-0 min-w-0 overflow-y-auto bg-stage p-5 sm:p-7" data-finale>
            <div className="mx-auto max-w-2xl space-y-6">
              <div>
                <p className="eyebrow">Afronden</p>
                <h2 className="mt-1 font-display text-[28px] font-semibold leading-tight">Wat je meeneemt uit deze les</h2>
                <ul className="mt-4 space-y-2">
                  {scene.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5 text-[16px] leading-[1.5]">
                      <span className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] border border-ok bg-ok text-fg-inverse" aria-hidden>
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              {finale.notes && (
                <div>
                  <p className="eyebrow">Jouw notities</p>
                  <div className="mt-2">{finale.notes}</div>
                </div>
              )}

              {finale.resources && finale.resources.length > 0 && (
                <div>
                  <p className="eyebrow">Materiaal bij deze cursus</p>
                  <div className="mt-2">
                    <ResourceList resources={finale.resources} paid={Boolean(finale.paid)} compact />
                  </div>
                </div>
              )}

              {finale.sources && finale.sources.length > 0 && (
                <div>
                  <p className="eyebrow">Bronnen bij deze les</p>
                  <ul className="mt-2 space-y-1.5 text-[14px] leading-[1.5]">
                    {finale.sources.map((s) => (
                      <li key={s.title} className="text-fg-muted">
                        {s.url ? (
                          <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-fg underline underline-offset-4 hover:opacity-80">
                            {s.title}
                            <ExternalLink className="size-3" aria-hidden />
                          </a>
                        ) : (
                          <span className="text-fg">{s.title}</span>
                        )}
                        {s.note && <span> · {s.note}</span>}
                        {s.accessed && <span className="font-mono text-[11px] text-fg-subtle"> · geraadpleegd {s.accessed}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {finale.extra}
            </div>
          </div>
        ) : (
          <div className="relative flex min-h-0 min-w-0 flex-col bg-stage">
            <SceneView scene={scene} step={sceneStep} onStepChange={go} variant={option?.timeline ?? null} variantKey={picked ?? ""} fill frameless hud={legend || undefined} selected={selected} onSelect={setSelected} />
            <div className="pointer-events-none absolute left-[18px] right-20 top-[18px] z-10 flex flex-col items-start gap-1.5">
              {objective && (
                <p className="surface inline-flex max-w-full items-center gap-2.5 rounded-full py-[7px] pl-2.5 pr-3.5 text-[13.5px] leading-[18px]">
                  <span className="eyebrow shrink-0 text-[10.5px]">Doel</span>
                  <span className="truncate text-fg">{objective}</span>
                </p>
              )}
              {/* Geselecteerd object: inkt-tooltipkaart met familie, naam en één zin (bord 1h). */}
              {selectedDef && (
                <div className="pointer-events-auto max-w-[280px] rounded-[10px] bg-bg-inverse px-3.5 py-3 text-fg-inverse" role="status" data-inspect={selectedDef.id}>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] opacity-70">{FAMILY_LABEL[familyOf(selectedDef.kind)]}</p>
                  <p className="mt-1 font-display text-[16px] font-semibold leading-tight">{selectedDef.label ?? labelOf(selectedDef.kind)}</p>
                  <p className="mt-1 text-[13.5px] leading-snug opacity-85">{selectedDef.sub ?? labelOf(selectedDef.kind)}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Paneel: het inzicht van de stap, niet de hele lestekst. */}
        <aside aria-label="Stapinformatie" className="flex min-h-0 min-w-0 flex-col border-t border-line xl:border-l xl:border-t-0">
          <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-[26px] pb-6 pt-7" tabIndex={0}>
            {orientation}
            <div className={cn("flex items-center justify-between gap-3", orientation && "mt-2")}>
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-info-text">{isFinale ? "Afronden" : `Stap ${active + 1} van ${scene.steps.length}`}</p>
              {!isFinale && <Badge hue={badge.hue}>{badge.label}</Badge>}
            </div>

            {isFinale ? (
              <>
                <h2 className="mt-[18px] font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.015em]">Klaar met deze les</h2>
                <p className="mt-[18px] text-[18px] leading-[1.55] text-fg-muted">Rond de les af om je voortgang te bewaren. Je notities en het materiaal blijven hier staan.</p>
                {finale.complete && <div className="mt-[18px]">{finale.complete}</div>}
                {finale.quiz && (
                  <div className="mt-[18px] rounded-[10px] bg-bg p-4">
                    <p className="eyebrow text-[11px]">Laatste les van de module</p>
                    <p className="mt-2 text-[15px] leading-[1.5] text-fg">
                      Controleer jezelf met de modulequiz:{" "}
                      <Link href={finale.quiz.href} className="underline underline-offset-4">
                        {finale.quiz.title}
                      </Link>
                      .
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 className="mt-[18px] font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.015em]">{step.title}</h2>
                <div className="mt-[18px] space-y-3 text-[18px] leading-[1.55] text-fg-muted">
                  {step.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {metrics.length > 0 && (
                  <dl className="mt-[18px] grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 rounded-[10px] border border-line px-4 py-3" aria-label="Meetwaarden">
                    {metrics.map((m) => (
                      <div key={m.label} className="contents">
                        <dt className="eyebrow self-center text-[10.5px]">{m.label}</dt>
                        <dd className={cn("text-[14px] leading-snug", m.fresh ? "font-medium text-fg" : "text-fg-muted")}>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {step.callout && (
                  <div className="mt-[18px] rounded-[10px] bg-bg p-4">
                    <p className="eyebrow text-[11px]">{step.callout.title}</p>
                    <p className="mt-2 text-[15px] leading-[1.5] text-fg">{step.callout.body}</p>
                  </div>
                )}

                {step.choice && (
                  <div className="mt-[18px]" data-choice>
                    <p className="text-[17px] font-semibold">{step.choice.prompt}</p>
                    <div className="mt-2.5 grid gap-2" role="group" aria-label={step.choice.prompt}>
                      {step.choice.options.map((o) => {
                        const on = o.id === picked;
                        const isCheck = step.choice!.options.some((x) => x.correct !== undefined);
                        const tone = on && isCheck ? (o.correct ? "border-ok bg-ok-soft" : "border-error bg-error-soft") : on ? "border-edge bg-bg-elevated" : "border-line bg-bg-elevated hover:border-line-strong";
                        return (
                          <button key={o.id} type="button" onClick={() => setPicked(o.id)} aria-pressed={on} className={cn("flex items-start gap-3 rounded-[10px] border px-3.5 py-3 text-left text-[16px] leading-snug transition-colors", tone)}>
                            <span className={cn("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-edge" : "border-line-strong")} aria-hidden>
                              {on && isCheck ? o.correct ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} /> : on ? <span className="size-2 rounded-full bg-edge" /> : null}
                            </span>
                            {o.label}
                          </button>
                        );
                      })}
                    </div>
                    {option && (
                      <p className="mt-3 text-[16px] leading-relaxed text-fg-muted" role="status">
                        {option.correct === true && <span className="font-semibold text-ok-text">Klopt. </span>}
                        {option.correct === false && <span className="font-semibold text-error-text">Niet helemaal. </span>}
                        {option.note}
                      </p>
                    )}
                  </div>
                )}

                {active < 2 && <p className="mt-[18px] text-[14px] leading-[1.5] text-fg-muted">Klik op een object in de scène om het te bekijken.</p>}
                {active === scene.steps.length - 1 && finale.extra && (
                  <p className="mt-[18px] text-[14px] leading-[1.5] text-fg-muted">
                    Liever lezen?{" "}
                    <button type="button" onClick={() => go(last)} className="text-fg underline underline-offset-4">
                      De uitleg als tekst
                    </button>{" "}
                    staat bij de afronding.
                  </p>
                )}

                {step.changes.length > 0 && (
                  <div className="mt-5">
                    <p className="eyebrow text-[11px]">Wat er verandert</p>
                    <ul className="mt-2 space-y-1 font-mono text-[12px] leading-snug text-fg-muted">
                      {step.changes.map((c) => (
                        <li key={c}>+ {c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {scene.outcomes.length > 0 && (active === 0 || learned) && (
                  <div className="mt-6">
                    <p className="eyebrow text-[11px]">Je leert</p>
                    <ul className="mt-2 space-y-1.5">
                      {scene.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2 text-[14px] leading-[1.5] text-fg-muted">
                          <span className={cn("mt-1 grid size-3.5 shrink-0 place-items-center rounded-[3px] border", learned ? "border-ok bg-ok text-fg-inverse" : "border-line-strong")} aria-hidden>
                            {learned && <Check className="size-2.5" strokeWidth={3} />}
                          </span>
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="shrink-0 px-[26px] pb-7 pt-2">
            {isFinale ? (
              finale.next ? (
                <Link href={finale.next.href} className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-bg-inverse text-[16px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]">
                  Volgende les
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              ) : (
                <Link href={courseHref} className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-bg-inverse text-[16px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]">
                  Terug naar cursusoverzicht
                </Link>
              )
            ) : (
              <button type="button" onClick={() => go(active + 1)} className="h-12 w-full rounded-[10px] bg-bg-inverse text-[16px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]">
                {active === scene.steps.length - 1 ? "Rond deze les af" : "Volgende stap"}
              </button>
            )}
            {/* Eén handeling per toestand: tijdens de les alleen "Volgende stap"; bij de afronding de volgende les, met de vorige als kleine link. */}
            {isFinale && finale.prev && (
              <div className="mt-2.5 flex items-center justify-between gap-3 text-[13px] text-fg-muted">
                <Link href={finale.prev.href} className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-fg">
                  <ArrowLeft className="size-3.5 shrink-0" aria-hidden />
                  <span className="truncate">Vorige les: {finale.prev.title}</span>
                </Link>
              </div>
            )}
            <KeyHints scene className="mt-3 hidden xl:flex" />
          </div>
        </aside>
      </div>
    </section>
  );
}
