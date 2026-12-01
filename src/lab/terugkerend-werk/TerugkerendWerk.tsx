"use client";

import { ArrowLeft, ArrowRight, Check, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { readMs, wpBeatDuration, wpEvaluate, wpMeta } from "@/engine/workplace/evaluate";
import { OverviewRow, WP_H, WP_W, WorkplaceSvg, fmtHours, stationFrame, stationX, SW } from "@/engine/workplace/WorkplaceSvg";
import { BEATS, STEPS, WORKPLACE, beatIndex } from "./scene";

/**
 * Referentiescène "Drie terugkerende taken" (Visual Storytelling 2.0, 01-12-2026).
 *
 * Principes uit het onderzoek (docs/human-ahead/visual-storytelling-2): één vaste werkplek en camera,
 * echte voorwerpen die echt bewegen (overtypen, vergelijken, herhalen), één focuspunt tegelijk, de tekst
 * bij de actie, eerst de beweging en dan de tekst, eigen tempo, een zichtbaar gevolg van elke keuze, en
 * de stand van de les in de URL. Alleen SVG en tokens; geen extra bibliotheken.
 */

const W = WP_W;
const H = WP_H;
const STATIONS = WORKPLACE.stations;
const META = wpMeta(BEATS);
const MAX_MIN = Math.max(...STATIONS.map((s) => (s.week ? s.week.times * s.week.minutes : 0)));

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = () => setR(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}

function useNarrow() {
  const [n, setN] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 767px)");
    setN(m.matches);
    const on = () => setN(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return n;
}

export function TerugkerendWerk() {
  const reduced = useReducedMotion();
  const narrow = useNarrow();
  const [step, setStep] = useState(0);
  const [beat, setBeat] = useState(0);
  const [t, setT] = useState(0);
  const [auto, setAuto] = useState(false);
  const [textOnly, setTextOnly] = useState(false);
  const [measures, setMeasures] = useState<Record<string, boolean>>({});
  const [chosen, setChosen] = useState<number | null>(null);
  const caption = useRef<HTMLDivElement>(null);

  const s = STEPS[step];
  const b = s.beats[beat];
  const gi = beatIndex(step, beat);
  const dur = wpBeatDuration(BEATS, gi);
  const done = reduced || t >= dur;
  const p = useMemo(() => wpEvaluate(BEATS, gi, reduced ? dur : t), [gi, t, reduced, dur]);
  const check = b.wait?.kind === "check" ? b.wait : null;
  const pick = b.wait?.kind === "pick" ? b.wait : null;

  // Stand van de les in de URL (#stap-3): delen en terugkomen op dezelfde plek.
  // Eerst lezen, dan pas schrijven: anders overschrijft stap 1 de link naar een latere stap.
  const [hashRead, setHashRead] = useState(false);
  useEffect(() => {
    const m = /^#stap-(\d+)$/.exec(window.location.hash);
    if (m) setStep(clamp(Number(m[1]) - 1, 0, STEPS.length - 1));
    setHashRead(true);
  }, []);
  useEffect(() => {
    if (!hashRead) return;
    const h = `#stap-${step + 1}`;
    if (window.location.hash !== h) history.replaceState(null, "", h);
  }, [step, hashRead]);

  // De klok van het moment: één requestAnimationFrame-lus, alleen zolang er iets beweegt.
  useEffect(() => {
    if (reduced || t >= dur) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setT((v) => Math.min(dur, v + dt));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step, beat, dur, reduced, t >= dur]); // eslint-disable-line react-hooks/exhaustive-deps

  const measuredOk = !check || check.options.every((m) => Boolean(measures[m.id]) === m.right);
  const blocked = Boolean((check && !measuredOk) || (pick && chosen === null));
  const last = step === STEPS.length - 1 && beat === s.beats.length - 1;

  const go = useCallback((ns: number, nb = 0) => {
    setStep(ns);
    setBeat(nb);
    setT(0);
  }, []);
  const next = useCallback(() => {
    if (beat < s.beats.length - 1) go(step, beat + 1);
    else if (step < STEPS.length - 1) go(step + 1, 0);
  }, [beat, step, s.beats.length, go]);
  const prev = useCallback(() => {
    if (beat > 0) go(step, beat - 1);
    else if (step > 0) go(step - 1, STEPS[step - 1].beats.length - 1);
  }, [beat, step, go]);

  // Automatisch verder (uit tenzij de leerling het aanzet): na de beweging plus de leestijd.
  useEffect(() => {
    if (!auto || !done || blocked || last) return;
    const id = window.setTimeout(next, readMs(b.say));
    return () => window.clearTimeout(id);
  }, [auto, done, blocked, last, next, b.say]);

  // Toetsenbord: pijlen bladeren, R speelt het moment opnieuw.
  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).closest("input,button")) return;
    if (e.key === "ArrowRight" && done && !blocked) next();
    if (e.key === "ArrowLeft") prev();
    if (e.key.toLowerCase() === "r") setT(0);
  };

  // Telefoon: de camera kadert het bureau waar het nu om gaat; op een laptop staat de werkplek vast.
  const focusI = STATIONS.findIndex((st) => st.id === b.focus);
  const frame = focusI >= 0 ? stationFrame(WORKPLACE, b.focus) : null;
  // Telefoon bij meten en kiezen: de hele werkplek is dan te klein; toon de drie taken onder elkaar.
  const stacked = narrow && (s.id === "meten" || s.id === "kiezen");
  const viewBox = narrow && frame ? `${frame.x} ${frame.y} ${frame.w} ${H - frame.y}` : `0 0 ${W} ${H}`;
  // Na een keuze: het gekozen bureau blijft scherp, de andere twee wijken (een zichtbaar gevolg).
  const dim = (i: number) => (s.id === "kiezen" && chosen !== null ? (chosen === i ? 1 : 0.35) : focusI < 0 || focusI === i ? 1 : 0.28);
  const anchorX = focusI >= 0 ? stationX(STATIONS.length, focusI) + SW / 2 : W / 2;

  return (
    <section className="surface overflow-hidden" aria-label="Drie terugkerende taken" onKeyDown={onKey} data-reference-scene>
      {/* Kop: waar je bent en wat je leert. Eén regel, geen paneel. */}
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-5 py-3.5">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-fg-muted">
            Stap {step + 1} van {STEPS.length} · Van Dijk Installatie
          </p>
          <h2 className="font-display text-[22px] font-bold leading-tight text-fg">{s.title}</h2>
        </div>
        <p className="max-w-[34rem] text-[14.5px] leading-snug text-fg-muted">{s.goal}</p>
      </header>

      {textOnly ? (
        <TextVersion />
      ) : (
        <div className="relative bg-stage">
          {stacked ? (
            /* Telefoon, meten en kiezen: de drie taken onder elkaar, elk met naam, streepjes, balk en uren.
               Bij kiezen is elke rij zelf de knop. */
            <ul className="space-y-2 px-3 pt-3" role={pick ? "group" : undefined} aria-label={pick ? pick.prompt : `${s.title}. ${b.say}`} data-stacked>
              {STATIONS.map((st, i) => {
                const row = <OverviewRow st={st} p={p} dim={dim(i)} maxMin={MAX_MIN} />;
                return (
                  <li key={st.id}>
                    {pick ? (
                      <button
                        type="button"
                        onClick={() => setChosen(i)}
                        aria-pressed={chosen === i}
                        aria-label={pick.options.find((o) => o.station === st.id)?.label ?? st.name}
                        className={cn("block w-full rounded-[12px] bg-bg-elevated text-left ring-1 transition-shadow", chosen === i ? "ring-2 ring-ok-text" : "ring-line")}
                        data-choose={st.id}
                      >
                        {row}
                      </button>
                    ) : (
                      <div className="rounded-[12px] bg-bg-elevated ring-1 ring-line">{row}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <svg viewBox={viewBox} className="block h-auto w-full transition-[all] duration-700" role="img" aria-label={`${s.title}. ${b.say}`}>
              <WorkplaceSvg wp={WORKPLACE} p={p} meta={META} dim={dim} active={focusI >= 0 ? b.focus : null} />
            </svg>
          )}

          {/* De tekst van nu, bij de actie (laptop), na de beweging. Eén plek om te lezen. */}
          <div
            ref={caption}
            className={cn(
              "z-10 transition-[left,opacity] duration-500 motion-reduce:transition-none",
              narrow ? "relative mx-4 mb-4" : "absolute top-3 w-[min(30rem,calc(100%-32px))] -translate-x-1/2",
              done ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            style={narrow ? undefined : { left: `${clamp((anchorX / W) * 100, 22, 78)}%` }}
            aria-live="polite"
            data-caption-ready={done ? "true" : "false"}
          >
            <div className="rounded-[14px] bg-bg-elevated p-4 shadow-raised ring-1 ring-line">
              <p className="text-[16.5px] leading-[1.5] text-fg">{b.say}</p>

              {check && (
                <fieldset className="mt-3 space-y-1.5" data-measure>
                  <legend className="sr-only">{check.prompt}</legend>
                  {check.options.map((m) => {
                    const on = Boolean(measures[m.id]);
                    return (
                      <label key={m.id} className={cn("flex cursor-pointer items-start gap-2.5 rounded-[10px] px-3 py-2 text-[14.5px]", on ? (m.right ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-muted")}>
                        <input type="checkbox" checked={on} onChange={() => setMeasures((v) => ({ ...v, [m.id]: !on }))} className="mt-1 size-4 accent-[var(--edge)]" />
                        <span>
                          <span className="font-medium text-fg">{m.label}</span>
                          {on && <span className="mt-0.5 block text-[13.5px] leading-snug text-fg-muted">{m.why}</span>}
                        </span>
                      </label>
                    );
                  })}
                  {!measuredOk && Object.keys(measures).length > 0 && check.hint && <p className="text-[13px] text-fg-muted">{check.hint}</p>}
                </fieldset>
              )}

              {pick && chosen !== null && (
                <div className="mt-3 rounded-[10px] bg-tint-lavender px-3 py-2.5" role="status">
                  <p className="text-[13px] font-semibold text-ink-lavender">{pick.options[chosen].verdict}</p>
                  <p className="mt-0.5 text-[14.5px] leading-snug text-fg">{pick.options[chosen].text}</p>
                </div>
              )}

              <div className="mt-3 flex items-center gap-2">
                <button type="button" onClick={() => setT(0)} className="inline-flex h-9 items-center gap-1.5 rounded-[9px] px-2.5 text-[13.5px] font-medium text-fg-muted hover:bg-bg-muted hover:text-fg" disabled={reduced}>
                  <RotateCcw className="size-3.5" aria-hidden />
                  Nog eens
                </button>
                {!last && (
                  <button type="button" onClick={next} disabled={!done || blocked} className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse hover:opacity-90 disabled:opacity-35" data-scene-next>
                    {check?.cta ?? "Verder"}
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Kiezen: de bureaus zelf zijn de knoppen (laptop); op een telefoon drie knoppen. */}
          {pick && !stacked && (
            <div className={cn(narrow ? "mx-4 mb-4 grid gap-2" : "absolute inset-x-0 bottom-[30%] flex justify-around px-[2.5%]")} role="group" aria-label={pick.prompt}>
              {pick.options.map((o, i) => (
                <button
                  key={o.station}
                  type="button"
                  onClick={() => setChosen(i)}
                  aria-pressed={chosen === i}
                  className={cn("rounded-[10px] px-4 py-2.5 text-[14.5px] font-medium shadow-raised", chosen === i ? "bg-ok-text text-fg-inverse" : "bg-bg-elevated text-fg ring-1 ring-line hover:ring-edge")}
                  data-choose={o.station}
                >
                  {o.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bediening: één balk. Vorige, stappen, volgende, automatisch verder, tekstversie. */}
      <nav className="flex flex-wrap items-center gap-2 border-t border-line px-3 py-2.5" aria-label="Bediening van de scène">
        <button type="button" onClick={prev} disabled={step === 0 && beat === 0} className="grid size-9 place-items-center rounded-[9px] bg-bg-muted text-fg disabled:opacity-35" aria-label="Vorig moment">
          <ArrowLeft className="size-4" aria-hidden />
        </button>
        <ol className="flex items-center gap-1.5">
          {STEPS.map((st, i) => (
            <li key={st.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === step ? "step" : undefined}
                aria-label={`Stap ${i + 1}: ${st.title}`}
                className={cn("grid size-7 place-items-center rounded-full text-[12.5px] font-semibold tabular-nums", i === step ? "bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg")}
              >
                {i < step ? <Check className="size-3.5" aria-hidden /> : i + 1}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={next} disabled={!done || blocked || last} className="grid size-9 place-items-center rounded-[9px] bg-bg-muted text-fg disabled:opacity-35" aria-label="Volgend moment">
          <ArrowRight className="size-4" aria-hidden />
        </button>
        <span className="ml-1 text-[13px] tabular-nums text-fg-muted">
          Moment {beat + 1} van {s.beats.length}
        </span>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={() => setAuto((v) => !v)} aria-pressed={auto} className={cn("inline-flex h-9 items-center gap-1.5 rounded-[9px] px-3 text-[13.5px] font-medium", auto ? "bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg")}>
            {auto ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
            Automatisch verder
          </button>
          <button type="button" onClick={() => setTextOnly((v) => !v)} aria-pressed={textOnly} className={cn("inline-flex h-9 items-center rounded-[9px] px-3 text-[13.5px] font-medium", textOnly ? "bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg")} data-text-version>
            Tekstversie
          </button>
        </div>
      </nav>
    </section>
  );
}

/** Toegankelijk alternatief: dezelfde les als lopende tekst, zonder beeld. */
function TextVersion() {
  return (
    <div className="space-y-5 px-5 py-5" data-text-only>
      {STEPS.map((st, i) => (
        <section key={st.id}>
          <h3 className="font-display text-[18px] font-semibold">
            {i + 1}. {st.title}
          </h3>
          <p className="mt-1 text-[14.5px] text-fg-muted">{st.goal}</p>
          <ul className="mt-2 space-y-1.5 text-[15.5px] leading-[1.55] text-fg">
            {st.beats.map((b) => (
              <li key={b.say}>{b.say}</li>
            ))}
          </ul>
          {st.beats.some((b) => b.do.some((v) => v.v === "count")) && (
            <ul className="mt-2 space-y-1 text-[14.5px] text-fg-muted">
              {STATIONS.filter((s) => s.week).map((s) => (
                <li key={s.id}>
                  {s.name} ({s.role}): {s.week!.times} keer per week, {s.week!.minutes} minuten per keer, samen {fmtHours(s.week!.times * s.week!.minutes)}; {s.week!.errors}. Voorbeeldcijfers.
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
