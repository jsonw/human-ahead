"use client";

import { ArrowLeft, ArrowRight, Check, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CHOICES, MEASURES, STATIONS, STEPS, WEEK, beatDuration, evaluate, readMs, type Params } from "./scene";

/**
 * Referentiescène "Drie terugkerende taken" (Visual Storytelling 2.0, 01-12-2026).
 *
 * Principes uit het onderzoek (docs/human-ahead/visual-storytelling-2): één vaste werkplek en camera,
 * echte voorwerpen die echt bewegen (overtypen, vergelijken, herhalen), één focuspunt tegelijk, de tekst
 * bij de actie, eerst de beweging en dan de tekst, eigen tempo, een zichtbaar gevolg van elke keuze, en
 * de stand van de les in de URL. Alleen SVG en tokens; geen extra bibliotheken.
 */

const W = 1200;
const H = 740;
const DESK_Y = 548;
/** De documenten staan iets lager, zodat de tekst bij de actie erboven past. */
const DOCS_Y = 64;
const SW = 360;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fmtHours = (min: number) => `${(min / 60).toFixed(1).replace(".", ",")} uur`;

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
  const dur = beatDuration(b);
  const done = reduced || t >= dur;
  const p: Params = useMemo(() => evaluate(step, beat, reduced ? dur : t), [step, beat, t, reduced, dur]);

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

  const measuredOk = MEASURES.every((m) => Boolean(measures[m.id]) === m.right);
  const blocked = (b.wait === "measure" && !measuredOk) || (b.wait === "choose" && chosen === null);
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
  const station = b.focus < 3 ? STATIONS[b.focus as 0 | 1 | 2] : null;
  // Telefoon bij meten en kiezen: de hele werkplek is dan te klein; toon de drie taken onder elkaar.
  const stacked = narrow && (s.id === "meten" || s.id === "kiezen");
  const viewBox = narrow && station ? `${station.x - 14} 150 ${SW + 28} ${H - 150}` : `0 0 ${W} ${H}`;
  // Na een keuze: het gekozen bureau blijft scherp, de andere twee wijken (een zichtbaar gevolg).
  const dim = (i: number) => (s.id === "kiezen" && chosen !== null ? (chosen === i ? 1 : 0.35) : b.focus === 3 || b.focus === i ? 1 : 0.28);
  const anchorX = station ? station.x + SW / 2 : W / 2;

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
            <ul className="space-y-2 px-3 pt-3" role={b.wait === "choose" ? "group" : undefined} aria-label={b.wait === "choose" ? "Waar begin je?" : `${s.title}. ${b.say}`} data-stacked>
              {STATIONS.map((st, i) => {
                const row = <MobileRow i={i} p={p} dim={dim(i)} />;
                return (
                  <li key={st.id}>
                    {b.wait === "choose" ? (
                      <button
                        type="button"
                        onClick={() => setChosen(i)}
                        aria-pressed={chosen === i}
                        aria-label={`Begin bij ${st.name}: ${st.task}`}
                        className={cn("block w-full rounded-[12px] bg-bg-elevated text-left ring-1 transition-shadow", chosen === i ? "ring-2 ring-edge" : "ring-line")}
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
              <Workplace p={p} dim={dim} />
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

              {b.wait === "measure" && (
                <fieldset className="mt-3 space-y-1.5" data-measure>
                  <legend className="sr-only">Wat meet je per taak?</legend>
                  {MEASURES.map((m) => {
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
                  {!measuredOk && Object.keys(measures).length > 0 && <p className="text-[13px] text-fg-muted">Kies de drie dingen die je over het werk zelf wilt weten.</p>}
                </fieldset>
              )}

              {b.wait === "choose" && chosen !== null && (
                <div className="mt-3 rounded-[10px] bg-tint-lavender px-3 py-2.5" role="status">
                  <p className="text-[13px] font-semibold text-ink-lavender">{CHOICES[chosen].verdict}</p>
                  <p className="mt-0.5 text-[14.5px] leading-snug text-fg">{CHOICES[chosen].text}</p>
                </div>
              )}

              <div className="mt-3 flex items-center gap-2">
                <button type="button" onClick={() => setT(0)} className="inline-flex h-9 items-center gap-1.5 rounded-[9px] px-2.5 text-[13.5px] font-medium text-fg-muted hover:bg-bg-muted hover:text-fg" disabled={reduced}>
                  <RotateCcw className="size-3.5" aria-hidden />
                  Nog eens
                </button>
                {!last && (
                  <button type="button" onClick={next} disabled={!done || blocked} className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse hover:opacity-90 disabled:opacity-35" data-scene-next>
                    {b.wait === "measure" ? "Meet een week" : "Verder"}
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Kiezen: de bureaus zelf zijn de knoppen (laptop); op een telefoon drie knoppen. */}
          {b.wait === "choose" && !stacked && (
            <div className={cn(narrow ? "mx-4 mb-4 grid gap-2" : "absolute inset-x-0 bottom-[30%] flex justify-around px-[2.5%]")} role="group" aria-label="Waar begin je?">
              {STATIONS.map((st, i) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setChosen(i)}
                  aria-pressed={chosen === i}
                  className={cn("rounded-[10px] px-4 py-2.5 text-[14.5px] font-medium shadow-raised", chosen === i ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg ring-1 ring-line hover:ring-edge")}
                  data-choose={st.id}
                >
                  Begin bij {st.name}: {st.task}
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
          {st.id === "meten" && (
            <ul className="mt-2 space-y-1 text-[14.5px] text-fg-muted">
              {STATIONS.map((s, k) => (
                <li key={s.id}>
                  {s.name} ({s.task}): {WEEK[k].times} keer per week, {WEEK[k].minutes} minuten per keer, samen {fmtHours(WEEK[k].times * WEEK[k].minutes)}; {WEEK[k].errorLabel}. Voorbeeldcijfers.
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * De werkplek. Alles is een functie van de parameters; geen eigen toestand.
 * ---------------------------------------------------------------------------------------------- */

function Workplace({ p, dim }: { p: Params; dim: (i: number) => number }) {
  return (
    <g fontFamily="var(--font-sans)">
      {/* Vloer en bureaus: één doorlopend werkblad, drie plekken. */}
      <rect x={18} y={DESK_Y} width={W - 36} height={10} rx={3} fill="var(--line-strong)" opacity={0.55 * p.people + 0.2} />
      {STATIONS.map((st, i) => (
        <g key={st.id} opacity={dim(i)} style={{ transition: "opacity .5s ease" }}>
          {/* Het scherm op het bureau: daar gebeurt het werk. */}
          <g opacity={p.people}>
            <rect x={st.x + 2} y={DOCS_Y + 104} width={SW - 4} height={282} rx={12} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.8} />
            <text x={st.x + 16} y={DOCS_Y + 126} fontSize={12} fontWeight={600} fill="var(--fg-subtle)">
              {APPS[i]}
            </text>
            <rect x={st.x + SW / 2 - 7} y={DOCS_Y + 386} width={14} height={DESK_Y - DOCS_Y - 392} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.6} />
            <rect x={st.x + SW / 2 - 40} y={DESK_Y - 7} width={80} height={7} rx={3} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.6} />
          </g>
          <Pile x={st.x + SW - 92} y={DESK_Y} label={PILES[i]} show={p.people} />
          <Person x={st.x + 26} y={DESK_Y} name={st.name} task={st.task} show={p.people} hue={(["lavender", "sky", "mint"] as const)[i]} />
        </g>
      ))}
      <g opacity={dim(0)} transform={`translate(0 ${DOCS_Y})`} style={{ transition: "opacity .5s ease" }}>
        <Anouk p={p} x={STATIONS[0].x} />
      </g>
      <g opacity={dim(1)} transform={`translate(0 ${DOCS_Y})`} style={{ transition: "opacity .5s ease" }}>
        <Ruud p={p} x={STATIONS[1].x} />
      </g>
      <g opacity={dim(2)} transform={`translate(0 ${DOCS_Y})`} style={{ transition: "opacity .5s ease" }}>
        <Sanne p={p} x={STATIONS[2].x} />
      </g>
      <WeekMeter p={p} />
    </g>
  );
}

const PILES = ["aanvragen", "facturen", "vragen"];
const APPS = ["Mail en offertes", "Inkoop en boekhouding", "Klantenservice"];

/** Een stapel werk op het bureau: wat er elke dag binnenkomt. */
function Pile({ x, y, label, show }: { x: number; y: number; label: string; show: number }) {
  return (
    <g opacity={show}>
      {[0, 1, 2].map((k) => (
        <rect key={k} x={x + k * 3} y={y - 14 - k * 7} width={64} height={12} rx={2} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.4} />
      ))}
      <text x={x + 34} y={y + 22} textAnchor="middle" fontSize={12.5} fill="var(--fg-muted)">
        {label}
      </text>
    </g>
  );
}

function Person({ x, y, name, task, show, hue }: { x: number; y: number; name: string; task: string; show: number; hue: "lavender" | "sky" | "mint" }) {
  return (
    <g opacity={show} transform={`translate(0 ${(1 - show) * 12})`}>
      {/* Een eenvoudige figuur achter het bureau: hoofd en schouders, inktlijn, pigment met betekenis. */}
      <path d={`M ${x - 22} ${y} q 0 -38 22 -38 q 22 0 22 38 z`} fill={`var(--tint-${hue})`} stroke="var(--edge)" strokeWidth={2} />
      <circle cx={x} cy={y - 52} r={14} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={2} />
      <text x={x - 22} y={y + 34} fontSize={16} fontWeight={700} fill="var(--fg)">
        {name}
      </text>
      <text x={x - 22} y={y + 54} fontSize={14} fill="var(--fg-muted)">
        {task}
      </text>
    </g>
  );
}

/** Een document: papier met inktrand en een titelbalk. */
function Doc({ x, y, w, h, title, tone = "paper", children, show = 1 }: { x: number; y: number; w: number; h: number; title: string; tone?: "paper" | "lavender" | "sky" | "mint"; children?: React.ReactNode; show?: number }) {
  return (
    <g opacity={show} transform={`translate(0 ${(1 - show) * 16})`}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.8} />
      <rect x={x} y={y} width={w} height={30} rx={8} fill={tone === "paper" ? "var(--bg-muted)" : `var(--tint-${tone})`} stroke="var(--edge)" strokeWidth={1.8} />
      <rect x={x + 1} y={y + 22} width={w - 2} height={8} fill={tone === "paper" ? "var(--bg-muted)" : `var(--tint-${tone})`} />
      <text x={x + 12} y={y + 20} fontSize={13.5} fontWeight={700} fill="var(--fg)">
        {title}
      </text>
      {children}
    </g>
  );
}

const MAIL = ["Fam. Jansen", "Kerkstraat 12", "3811 AB", "HR-ketel 28 kW"];
const QUOTE = ["Klant", "Adres", "Postcode", "Ketel"];
const TYPED = ["Fam. Jansen", "Kerkstraat 12", "3811 BA", "HR-ketel 28 kW"];

function Anouk({ p, x }: { p: Params; x: number }) {
  const mx = x + 14;
  const qx = x + 196;
  const rowY = (i: number) => 190 + i * 46;
  return (
    <g>
      <Doc x={mx} y={140} w={160} h={226} title="Mail: aanvraag" tone="sky" show={p["a.mail"]}>
        {MAIL.map((v, i) => (
          <g key={v}>
            <rect x={mx + 10} y={rowY(i) - 14} width={140} height={26} rx={5} fill={i === 2 && p["a.typo"] > 0.5 ? "var(--tint-lemon)" : "transparent"} />
            <text x={mx + 16} y={rowY(i) + 4} fontSize={14} fill="var(--fg)">
              {v}
            </text>
          </g>
        ))}
      </Doc>
      <Doc x={qx} y={140} w={160} h={226} title="Offerte" show={Math.max(p["a.mail"], 0)}>
        {QUOTE.map((l, i) => {
          const f = p[`a.f${i + 1}`];
          return (
            <g key={l}>
              <text x={qx + 12} y={rowY(i) - 6} fontSize={11.5} fill="var(--fg-muted)">
                {l}
              </text>
              <rect x={qx + 10} y={rowY(i) - 2} width={140} height={24} rx={5} fill="var(--bg)" stroke="var(--line-strong)" />
              <clipPath id={`qf${i}`}>
                <rect x={qx + 12} y={rowY(i) - 2} width={136 * f} height={24} />
              </clipPath>
              <text x={qx + 16} y={rowY(i) + 15} fontSize={14} fill="var(--fg)" clipPath={`url(#qf${i})`}>
                {TYPED[i]}
              </text>
              {/* De schrijfcursor tijdens het typen. */}
              {f > 0 && f < 1 && <rect x={qx + 16 + 126 * f} y={rowY(i) + 2} width={1.6} height={16} fill="var(--edge)" />}
            </g>
          );
        })}
        {p["a.typo"] > 0 && (
          <g opacity={p["a.typo"]} transform={`translate(${qx + 142} ${rowY(2) + 10})`}>
            <circle r={11} fill="var(--warn)" stroke="var(--edge)" strokeWidth={1.6} />
            <text textAnchor="middle" y={5} fontSize={14} fontWeight={800} fill="var(--fg-inverse)">
              !
            </text>
          </g>
        )}
      </Doc>
      {/* Wat er reist: het gegeven zelf, van de mail naar het veld. */}
      {MAIL.map((v, i) => {
        const c = p[`a.c${i + 1}`];
        if (c <= 0 || c >= 1) return null;
        const x0 = mx + 16;
        const x1 = qx + 16;
        const y0 = rowY(i) - 10;
        const y1 = rowY(i) + 2;
        const cx = x0 + (x1 - x0) * c;
        const cy = y0 + (y1 - y0) * c - Math.sin(Math.PI * c) * 34;
        return (
          <g key={v} transform={`translate(${cx} ${cy})`}>
            <rect width={118} height={24} rx={6} fill="var(--tint-sky)" stroke="var(--edge)" strokeWidth={1.4} />
            <text x={8} y={16.5} fontSize={13} fontWeight={600} fill="var(--fg)">
              {TYPED[i]}
            </text>
          </g>
        );
      })}
    </g>
  );
}

const LINES: Array<[string, number, number]> = [
  ["Ketel 28 kW", 1, 1],
  ["Expansievat", 1, 1],
  ["Flexslang", 4, 4],
  ["Radiatorkraan", 10, 12],
];

function Ruud({ p, x }: { p: Params; x: number }) {
  const ox = x + 14;
  const fx = x + 196;
  const rowY = (i: number) => 196 + i * 40;
  const scan = p["r.scan"];
  const scanning = scan > 0 && scan < 4;
  return (
    <g>
      <Doc x={ox} y={140} w={160} h={226} title="Bestelling" tone="mint" show={p["r.docs"]}>
        {LINES.map(([a, q], i) => (
          <Row key={a} x={ox} y={rowY(i)} label={a} qty={q} state={rowState(i, scan, p["r.diff"])} />
        ))}
      </Doc>
      <Doc x={fx} y={140} w={160} h={226} title="Factuur" tone="lavender" show={p["r.docs"]}>
        {LINES.map(([a, , q], i) => (
          <Row key={a} x={fx} y={rowY(i)} label={a} qty={q} state={rowState(i, scan, p["r.diff"])} />
        ))}
      </Doc>
      {/* De leesband: hij gaat regel voor regel over beide documenten tegelijk. */}
      {scanning && (
        <rect x={ox - 4} y={rowY(0) - 17 + Math.min(scan, 3) * 40} width={350} height={28} rx={6} fill="none" stroke="var(--edge)" strokeWidth={2} />
      )}
      {p["r.diff"] > 0 && (
        <g opacity={p["r.diff"]}>
          <text x={x + SW - 14} y={126} textAnchor="end" fontSize={13} fontWeight={700} fill="var(--error-text)">
            Besteld 10, gefactureerd 12
          </text>
        </g>
      )}
    </g>
  );
}

function rowState(i: number, scan: number, diff: number): "idle" | "ok" | "bad" {
  if (i === 3) return diff > 0.5 ? "bad" : "idle";
  return scan > i + 0.6 ? "ok" : "idle";
}

function Row({ x, y, label, qty, state }: { x: number; y: number; label: string; qty: number; state: "idle" | "ok" | "bad" }) {
  return (
    <g>
      <rect x={x + 8} y={y - 15} width={144} height={26} rx={5} fill={state === "ok" ? "var(--ok-soft)" : state === "bad" ? "var(--error-soft)" : "transparent"} style={{ transition: "fill .3s" }} />
      <text x={x + 14} y={y + 3} fontSize={13.5} fill="var(--fg)">
        {label}
      </text>
      <text x={x + 146} y={y + 3} textAnchor="end" fontSize={13.5} fontWeight={700} fill={state === "bad" ? "var(--error-text)" : "var(--fg)"}>
        {qty}
      </text>
    </g>
  );
}

const ASKERS = ["Fam. Jansen", "Dhr. Bos", "Mevr. Kok", "Fam. Smit"];

function Sanne({ p, x }: { p: Params; x: number }) {
  const ix = x + 14;
  const rx = x + 198;
  const msgs = p["s.msgs"];
  const reply = p["s.reply"];
  const sent = Math.floor(reply + 0.001);
  const typing = reply - sent;
  const answer = "De monteur komt donderdag tussen 8 en 12 uur.";
  return (
    <g>
      <Doc x={ix} y={140} w={178} h={226} title="Inbox" tone="sky" show={clamp(msgs * 3)}>
        {ASKERS.map((n, i) => {
          const o = clamp(msgs - i);
          if (o <= 0) return null;
          return (
            <g key={n} opacity={o} transform={`translate(0 ${(1 - o) * -10})`}>
              <rect x={ix + 8} y={178 + i * 44} width={162} height={38} rx={6} fill={i < sent ? "var(--ok-soft)" : "var(--tint-lemon)"} stroke="var(--line-strong)" />
              <text x={ix + 16} y={194 + i * 44} fontSize={11.5} fill="var(--fg-muted)">
                {n}
              </text>
              <text x={ix + 16} y={209 + i * 44} fontSize={11.5} fontWeight={600} fill="var(--fg)">
                Wanneer komt de monteur?
              </text>
            </g>
          );
        })}
      </Doc>
      <Doc x={rx} y={140} w={156} h={226} title="Antwoord" show={clamp(reply * 4 + (msgs >= 1 ? 1 : 0))}>
        <foreignObject x={rx + 10} y={178} width={140} height={110}>
          <p style={{ fontSize: 13.5, lineHeight: 1.4, color: "var(--fg)", margin: 0 }}>
            {answer.slice(0, Math.round(answer.length * (typing > 0.001 ? typing : sent >= 1 ? 1 : 0)))}
          </p>
        </foreignObject>
        <text x={rx + 12} y={336} fontSize={13} fontWeight={700} fill="var(--fg)">
          Zelfde antwoord: {sent}×
        </text>
      </Doc>
    </g>
  );
}

/** De meetweek onder het werkblad: streepjes per keer, een balk voor de tijd. */
function WeekMeter({ p }: { p: Params }) {
  const week = p.week;
  if (week <= 0) return null;
  const k = clamp(week / 5);
  const maxMin = Math.max(...WEEK.map((w) => w.times * w.minutes));
  return (
    <g>
      <text x={W / 2} y={726} textAnchor="middle" fontSize={13} fill="var(--fg-muted)">
        {["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Vrijdag"][Math.min(5, Math.floor(week))]} · voorbeeldcijfers
      </text>
      {STATIONS.map((st, i) => {
        const w = WEEK[i];
        const n = Math.round(w.times * k);
        const min = w.times * w.minutes * k;
        const bx = st.x + 4;
        return (
          <g key={st.id}>
            {/* Streepjes: per vijf een bundel. */}
            {Array.from({ length: n }, (_, j) => {
              const grp = Math.floor(j / 5);
              const inG = j % 5;
              const x0 = bx + grp * 22 + inG * 3.6;
              return inG === 4 ? <line key={j} x1={x0 - 16} y1={652} x2={x0 + 2} y2={640} stroke="var(--edge)" strokeWidth={1.6} /> : <line key={j} x1={x0} y1={636} x2={x0} y2={656} stroke="var(--edge)" strokeWidth={1.6} />;
            })}
            <rect x={bx} y={668} width={((SW - 20) * min) / maxMin} height={14} rx={4} fill={`var(--tint-${(["lavender", "sky", "mint"] as const)[i]})`} stroke="var(--edge)" strokeWidth={1.4} />
            {k >= 1 && (
              <text x={bx} y={702} fontSize={13} fill="var(--fg)">
                <tspan fontWeight={700}>{fmtHours(w.times * w.minutes)}</tspan>
                <tspan fill="var(--fg-muted)"> · {w.errorLabel}</tspan>
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

const EVIDENCE = [
  { text: "Postcode verkeerd overgetypt", tone: "lemon" },
  { text: "Regel 4: besteld 10, gefactureerd 12", tone: "rose" },
  { text: "4× dezelfde vraag, 4× hetzelfde antwoord", tone: "sky" },
] as const;

/** Telefoon, meten en kiezen: één compacte rij per taak, met het bewijs van eerder en de meetweek. */
function MobileRow({ i, p, dim }: { i: number; p: Params; dim: number }) {
  const st = STATIONS[i as 0 | 1 | 2];
  const w = WEEK[i as 0 | 1 | 2];
  const ev = EVIDENCE[i as 0 | 1 | 2];
  const hue = (["lavender", "sky", "mint"] as const)[i];
  const k = clamp(p.week / 5);
  const hasWeek = p.week > 0;
  const n = Math.round(w.times * k);
  const maxMin = Math.max(...WEEK.map((x) => x.times * x.minutes));
  return (
    <svg viewBox={`0 0 360 ${hasWeek ? 158 : 96}`} className="block h-auto w-full" style={{ opacity: dim, transition: "opacity .5s ease" }} aria-hidden fontFamily="var(--font-sans)">
      <path d="M 14 70 q 0 -30 18 -30 q 18 0 18 30 z" fill={`var(--tint-${hue})`} stroke="var(--edge)" strokeWidth={1.8} />
      <circle cx={32} cy={28} r={11} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.8} />
      <text x={62} y={30} fontSize={17} fontWeight={700} fill="var(--fg)">
        {st.name}
      </text>
      <text x={62} y={50} fontSize={14} fill="var(--fg-muted)">
        {st.task}
      </text>
      <rect x={62} y={60} width={286} height={26} rx={6} fill={`var(--tint-${ev.tone})`} stroke="var(--edge)" strokeWidth={1.2} />
      <text x={72} y={78} fontSize={13} fontWeight={600} fill="var(--fg)">
        {ev.text}
      </text>
      {hasWeek && (
        <g>
          {Array.from({ length: n }, (_, j) => {
            const grp = Math.floor(j / 5);
            const inG = j % 5;
            const x0 = 16 + grp * 24 + inG * 4;
            return inG === 4 ? <line key={j} x1={x0 - 17} y1={118} x2={x0 + 2} y2={104} stroke="var(--edge)" strokeWidth={1.6} /> : <line key={j} x1={x0} y1={100} x2={x0} y2={122} stroke="var(--edge)" strokeWidth={1.6} />;
          })}
          <rect x={16} y={128} width={(328 * w.times * w.minutes * k) / maxMin} height={10} rx={3} fill={`var(--tint-${hue})`} stroke="var(--edge)" strokeWidth={1.2} />
          {k >= 1 && (
            <text x={16} y={154} fontSize={13} fill="var(--fg)">
              <tspan fontWeight={700}>{fmtHours(w.times * w.minutes)}</tspan>
              <tspan fill="var(--fg-muted)"> · {w.errors === 0 ? "geen fouten" : w.errors === 1 ? "1 verschil" : `${w.errors} tikfouten`}</tspan>
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
