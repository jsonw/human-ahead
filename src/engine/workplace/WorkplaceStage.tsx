"use client";

import { Check, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SceneDef } from "@/engine/types";
import { wpBeatDuration, wpEvaluate, wpMeta, wpOwnDuration } from "./evaluate";
import { OverviewRow, WP_H, WP_W, WorkplaceSvg, stationFrame } from "./WorkplaceSvg";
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
type Box = { x: number; y: number; w: number; h: number };

/** Camerabeweging tussen bureaus (10-bewegingsregie: een overgang van 0,7 s, kubisch in en uit). */
const CAM_MS = 700;
/** De hele werkplek: het beginbeeld als de camera vanuit het overzicht naar een bureau inzoomt. */
const WHOLE: Box = { x: 0, y: 150, w: WP_W, h: WP_H - 150 };
const easeIO = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const boxKey = (b: Box | null) => (b ? `${b.x},${b.y},${b.w},${b.h}` : "overzicht");

/**
 * De camera: glijdt van het vorige kader naar het nieuwe (bureau naar bureau), of zoomt vanuit de hele
 * werkplek in op een bureau. Bij minder beweging staat hij meteen op zijn plek. Zuiver afgeleid van
 * (vorig kader, doel, tijd); alleen de tijd tikt in een requestAnimationFrame-lus.
 */
function useCamera(target: Box | null, reduced: boolean): Box | null {
  const key = boxKey(target);
  const [anim, setAnim] = useState<{ key: string; from: Box | null; to: Box | null; t0: number }>({ key, from: target, to: target, t0: 0 });
  const [now, setNow] = useState(0);
  const at = (a: typeof anim, n: number): Box | null => {
    if (!a.to) return null;
    if (!a.from) return a.to;
    const k = a.t0 < 0 ? 0 : easeIO(Math.min(1, Math.max(0, (n - a.t0) / CAM_MS)));
    return { x: a.from.x + (a.to.x - a.from.x) * k, y: a.from.y + (a.to.y - a.from.y) * k, w: a.from.w + (a.to.w - a.from.w) * k, h: a.from.h + (a.to.h - a.from.h) * k };
  };
  if (anim.key !== key) {
    // Een nieuw doel: vertrek vanaf waar de camera nu is (ook midden in een beweging).
    const cur = at(anim, now);
    setAnim({ key, from: target ? (cur ?? WHOLE) : null, to: target, t0: -1 });
  }
  useEffect(() => {
    if (reduced || anim.t0 >= 0 || !anim.to || !anim.from) return;
    let raf = 0;
    let start = -1;
    const tick = (ts: number) => {
      if (start < 0) {
        start = ts;
        setAnim((a) => (a.key === key ? { ...a, t0: ts } : a));
      }
      setNow(ts);
      if (ts - start < CAM_MS) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anim.key, reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  return reduced ? target : at(anim, now);
}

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
  // Verandert het bureau, dan beweegt eerst de camera en daarna pas het werk: één handeling tegelijk.
  const prevFocus = gi > 0 ? entries[gi - 1]?.wp.focus : null;
  const camDelay = !reduced && prevFocus != null && cur && cur.focus !== prevFocus && (cur.focus !== "all" || prevFocus !== "all") ? CAM_MS : 0;
  const dur = useMemo(() => (offset < 0 ? 0 : camDelay + wpBeatDuration(beats, gi, picks)), [beats, gi, offset, picks, camDelay]);
  const [clock, setClock] = useState<{ key: string; t: number }>({ key: "", t: 0 });
  const beatKey = `${stepKey}:${beat}`;
  const t = clock.key === beatKey ? clock.t : 0;
  const moved = reduced || t >= dur;
  const p = useMemo(() => (offset < 0 ? {} : wpEvaluate(beats, gi, reduced ? dur : Math.max(0, t - camDelay), picks)), [beats, gi, t, reduced, dur, offset, picks, camDelay]);
  /** Kiezen: het gevolg speelt vanaf het eind van het moment zelf; opnieuw kiezen speelt het andere gevolg. */
  const choose = (opt: number) => {
    const next = { ...picks, [gi]: opt };
    setPicks(next);
    setClock({ key: beatKey, t: camDelay + wpOwnDuration(beats, gi, next) });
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

  const target = cur ? (() => {
    const id = (pickWait_(cur, picks[gi])?.focus) ?? cur.focus;
    return wp.stations.some((x) => x.id === id) ? stationFrame(wp, id) : null;
  })() : null;
  const cam = useCamera(target, reduced);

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
  // Aanvinken bij een ingezoomd bureau: dezelfde lip, met de lijst om aan te vinken.
  const checkBelow = Boolean(frame && wait?.kind === "check" && moved);
  // De lip staat midden onder het beeld (links van de vertelkaart), niet over de kaart heen.
  const sheetW = Math.min(576, leftW - 32);
  const sheetBox = { left: Math.max(16, (leftW - sheetW) / 2), width: sheetW, bottom: controls ? 72 : 16 };
  const below = 0;
  const maxMin = Math.max(1, ...wp.stations.map((s) => (s.week ? s.week.times * s.week.minutes : 0)));
  const say = (scene.steps[step].story?.[beat]?.say ?? "").replace(/\*\*/g, "");

  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-stage" data-workplace data-wp-beat={beat} data-wp-ready={waiting ? "true" : "false"}>
      {frame ? (
        <svg
          className="absolute"
          style={{ left: 0, top, width: leftW, height: Math.max(200, size.h - top - bottom - below), transition: reduced ? undefined : "height .5s cubic-bezier(.65,0,.35,1)" }}
          viewBox={`${(cam ?? frame).x} ${(cam ?? frame).y} ${(cam ?? frame).w} ${(cam ?? frame).h}`}
          preserveAspectRatio="xMidYMid meet"
          data-wp-camera
          role="img"
          aria-label={`${wp.stations[focusI].name}, ${wp.stations[focusI].role}. ${say}`}
        >
          <WorkplaceSvg wp={wp} p={p} meta={meta} dim={dim} active={focusId} />
        </svg>
      ) : (
        <div className="example-in absolute overflow-y-auto px-4 motion-reduce:[animation:none]" style={{ left: 0, top, width: leftW, bottom }}>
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
              <div className="mt-2 rounded-[14px] bg-bg-elevated p-3 ring-1 ring-line">
                <CheckList wait={wait} ticked={ticked} satisfied={satisfied} onToggle={(id) => setChecks((v) => ({ ...v, [gi]: { ...ticked, [id]: !ticked[id] } }))} />
              </div>
            )}
            {pickedNow && <Verdict option={pickedNow} />}
          </div>
        </div>
      )}

      {/* Kiezen (feedback 01-12-2026, 2): een lip die van onderen opkomt, midden op het podium, met het beeld
          erachter licht vervaagd. Zo ligt de aandacht op de keuze; het oordeel verschijnt in dezelfde lip. */}
      {checkBelow && wait?.kind === "check" && (
        <>
          <style>{"@keyframes wp-sheet-up{from{transform:translateY(calc(100% + 96px));opacity:.4}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){[data-wp-choice]{animation:none!important}}"}</style>
          <div className={cn("pointer-events-none absolute inset-0 z-[11] transition-[backdrop-filter,background-color] duration-500 motion-reduce:transition-none", !satisfied ? "bg-bg-elevated/35 backdrop-blur-[3px]" : "bg-transparent backdrop-blur-0")} aria-hidden data-wp-choice-backdrop />
          <div
            className="absolute z-[13] max-h-[calc(100%-96px)] overflow-y-auto rounded-[20px] bg-bg-elevated px-5 pb-5 pt-3 shadow-float ring-1 ring-line"
            style={{ ...sheetBox, animation: reduced ? undefined : "wp-sheet-up .5s cubic-bezier(.22,1,.36,1) both" }}
            data-wp-choice
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-line-strong" aria-hidden />
            <CheckList wait={wait} ticked={ticked} satisfied={satisfied} large onToggle={(id) => setChecks((v) => ({ ...v, [gi]: { ...ticked, [id]: !ticked[id] } }))} />
          </div>
        </>
      )}

      {pickBelow && pickWait && (
        <>
          <style>{"@keyframes wp-sheet-up{from{transform:translateY(calc(100% + 96px));opacity:.4}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){[data-wp-choice]{animation:none!important}}"}</style>
          {/* Vervaagd zolang je nog kiest; daarna weer scherp, zodat je het gevolg van je keuze in het beeld ziet. */}
          <div className={cn("pointer-events-none absolute inset-0 z-[11] transition-[backdrop-filter,background-color] duration-500 motion-reduce:transition-none", picks[gi] === undefined ? "bg-bg-elevated/35 backdrop-blur-[3px]" : "bg-transparent backdrop-blur-0")} aria-hidden data-wp-choice-backdrop />
          <div
            className="absolute z-[13] rounded-[20px] bg-bg-elevated px-5 pb-5 pt-3 shadow-float ring-1 ring-line"
            style={{ ...sheetBox, animation: reduced ? undefined : "wp-sheet-up .5s cubic-bezier(.22,1,.36,1) both" }}
            role="group"
            aria-labelledby="wp-choice-title"
            data-wp-choice
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-line-strong" aria-hidden />
            <p id="wp-choice-title" className="font-display text-[20px] font-semibold leading-tight text-fg">
              {pickWait.prompt}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {pickWait.options.map((o, i) => (
                <button
                  key={o.label}
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={picks[gi] === i}
                  // Gekozen: in de kleur van het oordeel (groen goed, rood niet doen), nooit zwart.
                  className={cn(
                    "inline-flex h-12 items-center justify-center rounded-[12px] px-4 text-[15.5px] font-semibold transition-colors",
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
        </>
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

/** De keuze die op dit moment gemaakt is (voor de camera: een keuze kan naar een ander bureau sturen). */
function pickWait_(beat: WpBeat, chosen: number | undefined) {
  return beat.wait?.kind === "pick" && chosen !== undefined ? beat.wait.options[chosen] : null;
}

/** Aanvinken: elke optie krijgt na het aanvinken uitleg; groen als hij klopt, oker als hij er niet bij hoort. */
function CheckList({ wait, ticked, satisfied, onToggle, large = false }: { wait: Extract<WpBeat["wait"], { kind: "check" }>; ticked: Record<string, boolean>; satisfied: boolean; onToggle: (id: string) => void; large?: boolean }) {
  return (
    <fieldset className="space-y-1.5" data-wp-check>
      <legend className={cn("float-left mb-2 w-full font-semibold text-fg", large ? "font-display text-[20px] leading-tight" : "text-[15px]")}>{wait.prompt}</legend>
      {wait.options.map((o) => {
        const on = Boolean(ticked[o.id]);
        return (
          <label key={o.id} className={cn("clear-both flex cursor-pointer items-start gap-2.5 rounded-[10px] px-3 py-2 text-[14.5px]", on ? (o.right ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-muted")}>
            <input type="checkbox" checked={on} onChange={() => onToggle(o.id)} className="mt-1 size-4 accent-[var(--ok-text)]" />
            <span>
              <span className="font-medium text-fg">{o.label}</span>
              {on && <span className="mt-0.5 block text-[13.5px] leading-snug text-fg-muted">{o.why}</span>}
            </span>
          </label>
        );
      })}
      {!satisfied && Object.values(ticked).some(Boolean) && wait.hint && <p className="text-[13px] text-fg-muted">{wait.hint}</p>}
    </fieldset>
  );
}
