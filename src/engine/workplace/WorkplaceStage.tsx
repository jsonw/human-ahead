"use client";

import { Check, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SceneDef } from "@/engine/types";
import { wpBeatDuration, wpEvaluate, wpMeta, wpOwnDuration } from "./evaluate";
import { OverviewRow, WorkplaceSvg, stationFrame } from "./WorkplaceSvg";
import type { WpBeat } from "./types";

/**
 * De werkplek op het lespodium (Visual Storytelling 2.0, 01-12-2026).
 *
 * Volgt hetzelfde contract als SceneView in de les op eigen tempo: één moment tegelijk, de beweging
 * eerst, dan wacht het moment op de leerling (`onBeatWait`), "Verder" komt van buiten (`advanceKey`),
 * terugspringen via `beatJump`, en `onSettled` als het laatste moment klaar is. Zo blijven opening,
 * vertelkaart, "Dit neem je mee", werkstuk en afronding van de les precies hetzelfde.
 *
 * Laptop: het actieve bureau ingezoomd links van de vertelkaart (documenttekst leesbaar); bij het
 * overzicht de taken onder elkaar. Telefoon: hetzelfde, de vertelkaart staat eronder.
 */

type Entry = { step: number; beat: number; wp: WpBeat };

export function WorkplaceStage({
  scene,
  step,
  onStepChange,
  advanceKey = 0,
  beatJump = null,
  onBeat,
  onBeatWait,
  onMoved,
  onSettled,
  hold = false,
  replayKey = 0,
  reduced = false,
  reducedBeat = 0,
  noteRoom = 0,
  controls = true,
  railSteps,
  railWork,
}: {
  scene: SceneDef;
  step: number;
  onStepChange?: (next: number) => void;
  advanceKey?: number;
  beatJump?: { i: number; n: number } | null;
  onBeat?: (i: number) => void;
  onBeatWait?: (waiting: boolean) => void;
  /** De beweging van moment `i` is klaar (ook als het moment nog op een opdracht wacht). */
  onMoved?: (i: number) => void;
  onSettled?: (settled: boolean, step: number) => void;
  hold?: boolean;
  replayKey?: number;
  reduced?: boolean;
  /** Bij minder beweging bepaalt het podium zelf welk moment er staat. */
  reducedBeat?: number;
  /** Laptop: zoveel px rechts is voor de vertelkaart; de werkplek staat links daarvan. */
  noteRoom?: number;
  controls?: boolean;
  railSteps?: ReactNode;
  railWork?: ReactNode;
}) {
  const wp = scene.workplace!;
  // Alle werkplekmomenten van de les achter elkaar: de werkplek loopt door over de stappen heen.
  const entries = useMemo(() => {
    const out: Entry[] = [];
    scene.steps.forEach((s, si) => s.story?.forEach((b, bi) => b.wp && out.push({ step: si, beat: bi, wp: b.wp })));
    return out;
  }, [scene]);
  const beats = useMemo(() => entries.map((e) => e.wp), [entries]);
  const meta = useMemo(() => wpMeta(beats), [beats]);
  const offset = entries.findIndex((e) => e.step === step);
  const count = entries.filter((e) => e.step === step).length;

  const [local, setLocal] = useState<{ key: string; i: number }>({ key: "", i: 0 });
  const stepKey = `${step}:${replayKey}`;
  const own = local.key === stepKey ? local.i : 0;
  const beat = reduced ? Math.min(reducedBeat, count - 1) : own;
  const gi = offset + beat;
  const cur = entries[gi]?.wp;
  // Wat de leerling doet: aanvinken of kiezen. Een keuze blijft over de stappen heen staan en speelt haar gevolg af.
  const [checks, setChecks] = useState<Record<string, Record<string, boolean>>>({});
  const [picks, setPicks] = useState<Record<number, number>>({});
  const dur = useMemo(() => (offset < 0 ? 0 : wpBeatDuration(beats, gi, picks)), [beats, gi, offset, picks]);
  const [clock, setClock] = useState<{ key: string; t: number }>({ key: "", t: 0 });
  const beatKey = `${stepKey}:${beat}`;
  const t = clock.key === beatKey ? clock.t : 0;
  const moved = reduced || t >= dur;
  const p = useMemo(() => (offset < 0 ? {} : wpEvaluate(beats, gi, reduced ? dur : t, picks)), [beats, gi, t, reduced, dur, offset, picks]);
  /** Kiezen: het gevolg speelt vanaf het eind van het moment zelf; opnieuw kiezen speelt het andere gevolg. */
  const choose = (opt: number) => {
    const next = { ...picks, [gi]: opt };
    setPicks(next);
    setClock({ key: beatKey, t: wpOwnDuration(beats, gi, next) });
  };

  const wait = cur?.wait ?? null;
  const ticked = checks[gi] ?? {};
  const satisfied = !wait ? true : wait.kind === "check" ? wait.options.every((o) => Boolean(ticked[o.id]) === o.right) : picks[gi] !== undefined;
  const waiting = moved && satisfied;

  // De klok van het moment: één requestAnimationFrame-lus, alleen zolang er iets beweegt en niets het podium vasthoudt.
  useEffect(() => {
    if (reduced || hold || t >= dur) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setClock((c) => ({ key: beatKey, t: Math.min(dur, (c.key === beatKey ? c.t : 0) + dt) }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [beatKey, dur, reduced, hold, t >= dur]); // eslint-disable-line react-hooks/exhaustive-deps

  // Meldingen aan het podium, net als SceneView.
  useEffect(() => onBeat?.(beat), [beat, stepKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => onBeatWait?.(waiting), [waiting, beatKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (moved) onMoved?.(beat);
  }, [moved, beatKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => onSettled?.(beat >= count - 1 && waiting, step), [beat, count, waiting, step]); // eslint-disable-line react-hooks/exhaustive-deps

  // "Verder" van buiten: het volgende moment (alleen als dit moment klaar is). Bijgehouden tijdens het
  // renderen (vorige waarde in state), zodat er geen extra effect-ronde nodig is.
  const [seenAdvance, setSeenAdvance] = useState(advanceKey);
  if (advanceKey !== seenAdvance) {
    setSeenAdvance(advanceKey);
    if (waiting && own < count - 1) setLocal({ key: stepKey, i: own + 1 });
  }
  // Een eerder moment opnieuw (of terug): exact die toestand, vanaf het begin van dat moment.
  const [seenJump, setSeenJump] = useState(beatJump?.n ?? 0);
  if (beatJump && beatJump.n !== seenJump) {
    setSeenJump(beatJump.n);
    setLocal({ key: stepKey, i: Math.max(0, Math.min(count - 1, beatJump.i)) });
    setClock({ key: "", t: 0 });
  }

  // Afmeting van het podium, voor het kader van het actieve bureau.
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1100, h: 640, lg: true });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight, lg: window.matchMedia("(min-width: 64rem)").matches }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (offset < 0 || !cur) return null;
  const pickWait = wait?.kind === "pick" ? wait : null;
  const pickedNow = pickWait && picks[gi] !== undefined ? pickWait.options[picks[gi]] : null;
  // Een keuze kan het beeld naar een ander bureau sturen (de concepttekst gaat naar Sam).
  const focusId = pickedNow?.focus ?? cur.focus;
  const focusI = wp.stations.findIndex((s) => s.id === focusId);
  const chosen = Object.entries(picks)
    .filter(([k]) => Number(k) <= gi)
    .sort((a, b) => Number(b[0]) - Number(a[0]))[0];
  const chosenStation = chosen ? ((entries[Number(chosen[0])].wp.wait as Extract<WpBeat["wait"], { kind: "pick" }>).options[chosen[1]].station ?? null) : null;
  const people = p.people ?? 0;
  const dim = (i: number) => {
    if (chosenStation) return wp.stations[i].id === chosenStation ? 1 : 0.35;
    return focusI < 0 || focusI === i ? 1 : 0.28;
  };
  const right = size.lg ? noteRoom : 0;
  const leftW = Math.max(280, size.w - right);
  const top = 16;
  const bottom = controls ? 76 : 20;
  const frame = focusI >= 0 ? stationFrame(wp, focusId) : null;
  // Een keuze bij een ingezoomd bureau staat onder het beeld; het beeld maakt er ruimte voor.
  // Ook tijdens het gevolg van een keuze blijven de keuzes en het oordeel staan.
  const pickBelow = Boolean(frame && pickWait && (moved || picks[gi] !== undefined));
  const below = pickBelow ? (pickedNow ? 196 : 112) : 0;
  const maxMin = Math.max(1, ...wp.stations.map((s) => (s.week ? s.week.times * s.week.minutes : 0)));
  const say = (scene.steps[step].story?.[beat]?.say ?? "").replace(/\*\*/g, "");

  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-stage" data-workplace data-wp-beat={beat} data-wp-ready={waiting ? "true" : "false"}>
      {frame ? (
        <svg
          className="absolute"
          style={{ left: 0, top, width: leftW, height: Math.max(200, size.h - top - bottom - below) }}
          viewBox={`${frame.x} ${frame.y} ${frame.w} ${frame.h}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`${wp.stations[focusI].name}, ${wp.stations[focusI].role}. ${say}`}
        >
          <WorkplaceSvg wp={wp} p={p} meta={meta} dim={dim} active={focusId} />
        </svg>
      ) : (
        <div className="absolute overflow-y-auto px-4" style={{ left: 0, top, width: leftW, bottom }}>
          <div className="mx-auto flex min-h-full max-w-[26rem] flex-col justify-center gap-2 py-2" data-object="overzicht">
            <ul className="space-y-2" role={pickWait ? "group" : undefined} aria-label={pickWait ? pickWait.prompt : `${wp.company}. ${say}`} style={{ opacity: Math.max(people, 0.001) }}>
              {wp.stations.map((st, i) => {
                const row = <OverviewRow st={st} p={p} dim={dim(i)} maxMin={maxMin} />;
                const opt = pickWait?.options.findIndex((o) => o.station === st.id) ?? -1;
                return (
                  <li key={st.id}>
                    {pickWait && opt >= 0 ? (
                      <button
                        type="button"
                        onClick={() => choose(opt)}
                        aria-pressed={picks[gi] === opt}
                        aria-label={pickWait.options[opt].label}
                        className={cn("block w-full rounded-[14px] bg-bg-elevated text-left ring-1 transition-shadow hover:ring-line-strong", picks[gi] === opt ? "ring-2 ring-ok-text" : "ring-line")}
                        data-wp-pick={st.id}
                      >
                        {row}
                      </button>
                    ) : (
                      <div className="rounded-[14px] bg-bg-elevated ring-1 ring-line">{row}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            {wait?.kind === "check" && moved && (
              <fieldset className="mt-2 space-y-1.5 rounded-[14px] bg-bg-elevated p-3 ring-1 ring-line" data-wp-check>
                <legend className="float-left mb-1.5 w-full text-[15px] font-semibold text-fg">{wait.prompt}</legend>
                {wait.options.map((o) => {
                  const on = Boolean(ticked[o.id]);
                  return (
                    <label key={o.id} className={cn("flex cursor-pointer items-start gap-2.5 rounded-[10px] px-3 py-2 text-[14.5px]", on ? (o.right ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-muted")}>
                      <input type="checkbox" checked={on} onChange={() => setChecks((v) => ({ ...v, [gi]: { ...ticked, [o.id]: !on } }))} className="mt-1 size-4 accent-[var(--ok-text)]" />
                      <span>
                        <span className="font-medium text-fg">{o.label}</span>
                        {on && <span className="mt-0.5 block text-[13.5px] leading-snug text-fg-muted">{o.why}</span>}
                      </span>
                    </label>
                  );
                })}
                {!satisfied && Object.values(ticked).some(Boolean) && wait.hint && <p className="text-[13px] text-fg-muted">{wait.hint}</p>}
              </fieldset>
            )}
            {pickedNow && <Verdict option={pickedNow} />}
          </div>
        </div>
      )}

      {pickBelow && pickWait && (
        <div className="absolute px-4" style={{ left: 0, width: leftW, bottom: bottom - 4 }} data-wp-choice>
          <div className="mx-auto max-w-[30rem] space-y-2">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={pickWait.prompt}>
              <p className="mr-1 text-[15px] font-semibold text-fg">{pickWait.prompt}</p>
              {pickWait.options.map((o, i) => (
                <button
                  key={o.label}
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={picks[gi] === i}
                  // Gekozen: in de kleur van het oordeel (groen goed, rood niet doen), nooit zwart.
                  className={cn(
                    "inline-flex h-10 items-center rounded-[10px] px-3.5 text-[14.5px] font-medium transition-colors",
                    picks[gi] !== i && "bg-bg-muted text-fg hover:bg-[var(--control-hover)]",
                    picks[gi] === i && (o.tone === "error" ? "bg-error-soft text-error-text ring-2 ring-error" : o.tone === "warn" ? "bg-warn-soft text-warn-text ring-2 ring-warn" : "bg-ok-text text-fg-inverse"),
                  )}
                  data-wp-pick={o.station ?? `optie-${i + 1}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            {pickedNow && <Verdict option={pickedNow} />}
          </div>
        </div>
      )}

      {/* Eén compacte balk: vorige stap, dit moment opnieuw, volgende stap, de stappen en het werkstuk. */}
      {controls && (
        <div className="absolute inset-x-0 bottom-[14px] z-[12] mx-auto flex h-11 w-fit max-w-[calc(100%-36px)] items-center gap-1 rounded-[12px] bg-toolbar px-1.5 shadow-raised pointer-coarse:h-[52px]" data-stage-bar data-shown="true">
          <button type="button" onClick={() => onStepChange?.(step - 1)} disabled={step === 0} className="grid size-9 shrink-0 place-items-center rounded-[9px] text-fg hover:bg-bg-elevated disabled:opacity-35" aria-label="Vorige stap">
            <ChevronLeft className="size-5" strokeWidth={1.8} aria-hidden />
          </button>
          <button type="button" onClick={() => setClock({ key: beatKey, t: 0 })} disabled={reduced || !moved} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[9px] px-2.5 text-[13.5px] font-medium text-fg hover:bg-bg-elevated disabled:opacity-35" title="Speel dit moment nog eens" data-wp-replay>
            <RotateCcw className="size-4" strokeWidth={1.8} aria-hidden />
            Nog eens
          </button>
          <button type="button" onClick={() => onStepChange?.(step + 1)} disabled={step >= scene.steps.length - 1} className="grid size-9 shrink-0 place-items-center rounded-[9px] text-fg hover:bg-bg-elevated disabled:opacity-35" aria-label="Volgende stap">
            <ChevronRight className="size-5" strokeWidth={1.8} aria-hidden />
          </button>
          {railSteps && <div className="mx-1.5 hidden min-w-0 flex-1 items-center justify-center lg:flex [&_[role=tab][aria-selected=false]]:bg-bg-elevated">{railSteps}</div>}
          {railWork}
          {waiting && beat >= count - 1 && <Check className="mx-1.5 size-4 text-ok-text" aria-label="Stap klaar" />}
        </div>
      )}
    </div>
  );
}

/** Het oordeel over een keuze, met uitleg. De toon staat er in woorden bij, niet alleen in kleur. */
function Verdict({ option }: { option: { verdict: string; text: string; tone?: "ok" | "warn" | "error" } }) {
  const tone = option.tone;
  return (
    <div className={cn("mt-1 rounded-[12px] px-3.5 py-2.5", tone === "ok" ? "bg-ok-soft" : tone === "warn" ? "bg-warn-soft" : tone === "error" ? "bg-error-soft" : "bg-tint-lavender")} role="status">
      <p className={cn("text-[13px] font-semibold", tone === "ok" ? "text-ok-text" : tone === "warn" ? "text-warn-text" : tone === "error" ? "text-error-text" : "text-ink-lavender")}>{option.verdict}</p>
      <p className="mt-0.5 text-[14.5px] leading-snug text-fg">{option.text}</p>
    </div>
  );
}
