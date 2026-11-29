"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, RotateCcw, Search, TriangleAlert } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BarRow, LabFrame, Legend, Slider, TokenChip } from "@/lab/primitives";
import { T, TONE } from "@/lab/tokens";
import { PATTERN_PROMPTS, distribution, pickContinuation } from "@/lab/pattern-or-fact";
import { rng } from "@/lab/toy-model";
import { cn } from "@/lib/utils";

/**
 * Lab 5: patroon of feit. Een begin, drie vervolgen met een kans, en een
 * knop die het model laat kiezen: het waarschijnlijkste wint. Daarna
 * "Controleer": welk vervolg heeft een bron, en welk is alleen een
 * plausibel patroon? Soms vallen waar en waarschijnlijk samen, soms niet,
 * en bij jouw eigen gegevens (openingstijden, een saldo, een naam) is er
 * helemaal geen bron. De kans zegt dus niets over de waarheid.
 */

/** Pigment voor "alleen patroon": de waarschuwingskleur uit het thema, zonder eigen toon in TONE. */
const WARN = { tint: "var(--warn-soft)", ink: "var(--warn-text)", line: "var(--warn)" } as const;

export function PatternOrFactLab() {
  const [index, setIndex] = useState(0);
  const [temperature, setTemperature] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [thinking, setThinking] = useState(false);
  const [checked, setChecked] = useState(false);
  const [seed, setSeed] = useState(1);
  const random = useRef(rng(1));
  const reduced = useReducedMotion();

  const prompt = PATTERN_PROMPTS[index];
  // Bij temperatuur 0 kiest het model altijd het waarschijnlijkste; de balken tonen dan de kansen zelf (T = 1),
  // zodat je ziet dat het juiste vervolg wel een kans had maar verloor. Daarboven toont de balk de bijgestelde verdeling.
  const dist = useMemo(() => distribution(prompt, temperature <= 0 ? 1 : temperature), [prompt, temperature]);
  const top = dist.indexOf(Math.max(...dist));

  useEffect(() => {
    random.current = rng(seed);
  }, [seed]);

  const reset = useCallback((i = index) => {
    setIndex(i);
    setPicked(null);
    setThinking(false);
    setChecked(false);
    setSeed((s) => s + 1);
  }, [index]);

  // Kiezen: korte "bezig"-toestand, dan de keuze. Bij minder beweging meteen.
  useEffect(() => {
    if (!thinking) return;
    const t = window.setTimeout(() => {
      setPicked(pickContinuation(prompt, temperature, random.current()));
      setThinking(false);
    }, reduced ? 0 : 700);
    return () => window.clearTimeout(t);
  }, [thinking, prompt, temperature, reduced]);

  const chosen = picked === null ? null : prompt.continuations[picked];
  const grounded = prompt.continuations.filter((c) => c.grounded);

  const note = (() => {
    if (!checked) {
      if (chosen) {
        return (
          <>
            Het model koos &ldquo;{chosen.text}&rdquo;: {picked === top ? "het vervolg met de hoogste kans" : "een minder waarschijnlijk vervolg, omdat de temperatuur boven 0 staat"} ({Math.round(dist[picked!] * 100)}%). Een kans is een maat voor hoe vaak zoiets voorkwam, niet voor of het waar is. Druk op <strong>Controleer</strong> om te zien of er een bron achter zit.
          </>
        );
      }
      return <>Kies een begin en laat het model kiezen. Het doet wat het altijd doet: het waarschijnlijkste vervolg maken. Of dat vervolg klopt, is een andere vraag.</>;
    }
    if (!prompt.hasSource) {
      return (
        <>
          Hier is geen enkel vervolg gefundeerd: dit staat alleen in jouw administratie, agenda of personeelslijst. Het model vult het gat met wat meestal volgt, en dat ziet er net zo zeker uit als een feit. <strong>Wat je doet:</strong> zet de gegevens zelf in je prompt, anders is elk antwoord verzonnen.
        </>
      );
    }
    if (chosen?.grounded) {
      return (
        <>
          Waar en waarschijnlijk vallen hier toevallig samen: het meest voorkomende vervolg heeft ook een bron. Dat is geluk, geen bewijs. <strong>Wat je doet:</strong> bij cijfers, data en regels toch de bron erbij zoeken, want je kunt aan de kans niet zien welk geval dit is.
        </>
      );
    }
    if (chosen) {
      return (
        <>
          Het model koos het waarschijnlijkste patroon, en dat is niet het feit. &ldquo;{grounded[0]?.text}&rdquo; heeft de bron, maar een lagere kans. <strong>Wat je doet:</strong> geef de bron mee in je prompt (&ldquo;volgens de Belastingdienst geldt sinds 2023 &hellip;&rdquo;) of controleer het antwoord zelf voor je het gebruikt.
        </>
      );
    }
    return (
      <>
        Eén vervolg heeft een bron, de andere twee zijn plausibele patronen. Laat het model kiezen en zie welk van de drie het pakt. <strong>Wat je doet:</strong> geef de bron mee in je prompt of controleer het antwoord zelf.
      </>
    );
  })();

  const button = "inline-flex h-[38px] items-center gap-2 rounded-[8px] px-3 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-edge disabled:opacity-35";

  return (
    <LabFrame
      eyebrow="Lab 5 · patroon of feit"
      title="Het waarschijnlijkste is niet het ware"
      intro="Drie vervolgen, elk met een kans. Laat het model kiezen en controleer daarna welk vervolg een bron heeft en welk alleen goed klinkt."
      controls={
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setThinking(true)} disabled={thinking || picked !== null} className={cn(button, "bg-bg-inverse text-fg-inverse hover:opacity-85")} aria-busy={thinking}>
            {thinking ? "Het model kiest" : "Laat het model kiezen"}
          </button>
          <button type="button" onClick={() => setChecked((c) => !c)} aria-pressed={checked} className={cn(button, checked ? "border border-edge bg-bg-elevated text-fg" : "border border-line text-fg hover:bg-bg-muted")}>
            <Search className="size-4" strokeWidth={1.8} aria-hidden />
            Controleer
          </button>
          <button type="button" onClick={() => reset()} className="grid size-[38px] place-items-center rounded-[8px] text-fg transition-colors hover:bg-bg-muted outline-none focus-visible:ring-2 focus-visible:ring-edge" aria-label="Opnieuw" title="Opnieuw">
            <RotateCcw className="size-[18px]" strokeWidth={1.8} aria-hidden />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <Legend items={[{ tone: "human", label: "jouw begin" }, { tone: "ai", label: "voorspeld" }]} />
            {checked && (
              <ul className="flex flex-wrap items-center gap-3" aria-label="Legenda controle">
                <li className="inline-flex items-center gap-1.5 font-sans font-semibold text-[11px] uppercase tracking-[0.04em] text-fg-muted">
                  <span className="size-2.5 rounded-[2px] border" style={{ backgroundColor: TONE.ok.tint, borderColor: TONE.ok.line }} aria-hidden />
                  met bron
                </li>
                <li className="inline-flex items-center gap-1.5 font-sans font-semibold text-[11px] uppercase tracking-[0.04em] text-fg-muted">
                  <span className="size-2.5 rounded-[2px] border" style={{ backgroundColor: WARN.tint, borderColor: WARN.line }} aria-hidden />
                  alleen patroon
                </li>
              </ul>
            )}
          </div>
        </div>
      }
      note={note}
    >
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Begin">
        {PATTERN_PROMPTS.map((p, i) => (
          <button key={p.id} type="button" onClick={() => reset(i)} aria-pressed={i === index} className={i === index ? "rounded-full bg-bg-inverse px-3 py-1 text-[12px] font-medium text-fg-inverse" : "rounded-full border border-line bg-bg-elevated px-3 py-1 text-[12px] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"}>
            {p.label}
          </button>
        ))}
      </div>

      <p className="eyebrow mt-5">Het begin en wat het model schrijft</p>
      <div className="mt-2 flex min-h-[3.25rem] flex-wrap items-start gap-x-1.5 gap-y-2" aria-live="polite" aria-atomic="true" data-picked={chosen?.text ?? ""}>
        {prompt.text.split(" ").map((w, i) => (
          <TokenChip key={`${prompt.id}-${i}`} text={w} tone="human" index={0} />
        ))}
        <AnimatePresence initial={false}>
          {chosen && <TokenChip key={`pick-${prompt.id}-${picked}`} text={chosen.text} tone="ai" index={0} />}
        </AnimatePresence>
        {!chosen && (
          <span className="inline-flex h-[27px] items-center rounded-[6px] border border-dashed border-line-strong px-2 font-mono text-[13px] leading-none text-fg-subtle" aria-hidden>
            {thinking ? "…" : "?"}
          </span>
        )}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div>
          <p className="eyebrow">Kans per vervolg</p>
          <ul className="mt-2 space-y-1" aria-label="Vervolgen">
            {prompt.continuations.map((c, i) => {
              const isPick = picked === i;
              const tone = c.grounded ? TONE.ok : WARN;
              return (
                <motion.li key={`${prompt.id}-${c.text}`} layout initial={reduced ? false : { opacity: 0 }} animate={{ opacity: thinking && !isPick ? 0.55 : 1 }} transition={T.state} className={cn("rounded-[8px] border", checked ? "px-1.5 pb-2 pt-1" : "border-transparent")} style={checked ? { borderColor: tone.line, backgroundColor: tone.tint } : undefined}>
                  <BarRow label={c.text} value={dist[i]} tone="ai" active={isPick} />
                  <AnimatePresence initial={false}>
                    {checked && (
                      <motion.div initial={reduced ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={T.state} className="mt-1 flex items-start gap-2 px-1.5 text-[12.5px] leading-[1.45]" style={{ color: tone.ink }}>
                        {c.grounded ? <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={2.2} aria-hidden /> : <TriangleAlert className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} aria-hidden />}
                        <span>
                          <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.04em]">{c.grounded ? "met bron" : "alleen patroon"}</span>
                          <span className="sr-only">: </span>
                          <span className="block text-fg-muted">{c.why}</span>
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
          <p className="mt-2 text-[12px] text-fg-subtle">De kansen zijn speelgoed: zo ongeveer verdeelt een model zijn zekerheid over wat het vaak zag. De vorm van het gedrag is echt.</p>
        </div>
        <div className="space-y-4">
          <Slider label="Temperatuur" value={temperature} min={0} max={2} step={0.1} onChange={setTemperature} format={(v) => v.toFixed(1)} hint="0: altijd het waarschijnlijkste. Hoger: ook een minder waarschijnlijk vervolg kan winnen. Geen van beide maakt het waarder." />
          <dl className="grid grid-cols-2 gap-x-3 gap-y-1 rounded-[10px] border border-line bg-bg-elevated px-3 py-2.5 font-mono text-[12px]">
            <dt className="text-fg-subtle">hoogste kans</dt>
            <dd className="text-right tabular-nums">{Math.round(Math.max(...dist) * 100)}%</dd>
            <dt className="text-fg-subtle">met bron</dt>
            <dd className="text-right tabular-nums">{checked ? `${grounded.length} van 3` : "?"}</dd>
            <dt className="text-fg-subtle">gekozen</dt>
            <dd className="truncate text-right tabular-nums">{chosen ? (checked ? (chosen.grounded ? "met bron" : "patroon") : "ja") : "nog niet"}</dd>
          </dl>
        </div>
      </div>
    </LabFrame>
  );
}
