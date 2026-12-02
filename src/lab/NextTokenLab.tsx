"use client";

import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/lib/reduced-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BarRow, LabControls, LabFrame, Legend, Slider, TokenChip } from "@/lab/primitives";
import { T } from "@/lab/tokens";
import { nextCandidates, rng, sample, type Candidate } from "@/lab/toy-model";

/**
 * Lab 2: het volgende woord. Het ene mechanisme uit de les, vastgepakt:
 * een begin, de kansverdeling voor het volgende woord, een temperatuur
 * die de verdeling scherper of vlakker maakt, en een knop die woord voor
 * woord verder schrijft. Met "uurtarief" zie je het verzinnen gebeuren:
 * plausibele bedragen, geen van alle waar.
 */
const PRESETS: Array<{ label: string; text: string }> = [
  { label: "Herinnering", text: "beste klant , uw factuur is nog niet" },
  { label: "Uurtarief", text: "ons uurtarief voor projectmanagement is €" },
  { label: "Hoofdstad", text: "de hoofdstad van frankrijk is" },
];

export function NextTokenLab() {
  const [preset, setPreset] = useState(0);
  const [prompt, setPrompt] = useState(PRESETS[0].text);
  const [written, setWritten] = useState<string[]>([]);
  const [temperature, setTemperature] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [seed, setSeed] = useState(1);
  const random = useRef(rng(1));
  const reduced = useReducedMotionSafe();

  const context = useMemo(() => [prompt, ...written].join(" "), [prompt, written]);
  const candidates = useMemo(() => nextCandidates(context, temperature), [context, temperature]);
  const done = written.length >= 8 || candidates[0]?.token === "</s>";

  const reset = useCallback((i = preset) => {
    setPreset(i);
    setPrompt(PRESETS[i].text);
    setWritten([]);
    setPlaying(false);
    setSeed((s) => s + 1);
  }, [preset]);

  useEffect(() => {
    random.current = rng(seed);
  }, [seed]);

  const step = useCallback(
    (pick?: Candidate) => {
      const c = pick ?? sample(candidates, random.current());
      if (!c || c.token === "</s>") {
        setPlaying(false);
        return;
      }
      setWritten((w) => [...w, c.token]);
    },
    [candidates],
  );

  // Afspelen: elke 760 ms een woord, tot de tekst af is. Het stoppen gebeurt in de timer, niet in de effect-body.
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => (done ? setPlaying(false) : step()), done ? 0 : reduced ? 250 : 760);
    return () => window.clearTimeout(t);
  }, [playing, done, step, reduced, written.length]);

  return (
    <LabFrame
      eyebrow="Lab 2 · het volgende woord"
      title="Voorspel, voeg toe, herhaal"
      intro="Het model doet één ding, steeds opnieuw: welk stukje tekst komt hier het waarschijnlijkst? Kies een begin, zet de temperatuur en laat het schrijven, of kies zelf een woord."
      controls={
        <LabControls playing={playing} onToggle={() => setPlaying((p) => !p)} onStep={done ? undefined : () => step()} onReset={() => reset()} counter={`${written.length} / 8 woorden`} stepLabel="Volgend woord trekken">
          <Legend items={[{ tone: "human", label: "jouw begin" }, { tone: "ai", label: "voorspeld" }]} />
        </LabControls>
      }
      note={
        preset === 1 ? (
          <>
            Let op de bedragen: het model heeft in zijn voorbeelden tarieven gezien, dus na &ldquo;€&rdquo; komen cijfers die eruitzien als een tarief. Geen van die bedragen is <em>jouw</em> tarief. Dat is wat verzinnen is: een plausibel patroon zonder feit.
          </>
        ) : preset === 2 ? (
          <>Na &ldquo;de hoofdstad van frankrijk is&rdquo; komt vrijwel altijd &ldquo;parijs&rdquo;: niet omdat het model het weet, maar omdat het in de voorbeelden zo vaak samen voorkwam. Waar en waarschijnlijk vallen hier toevallig samen.</>
        ) : (
          <>Een herinneringsmail volgt een patroon; daarom gaat dit goed. De temperatuur laat je zien dat het model niet kiest wat waar is, maar wat waarschijnlijk is, en soms bewust iets minder waarschijnlijks.</>
        )
      }
    >
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Begin">
        {PRESETS.map((p, i) => (
          <button key={p.label} type="button" onClick={() => reset(i)} aria-pressed={i === preset} className={i === preset ? "rounded-full bg-bg-inverse px-3 py-1 text-[12px] font-medium text-fg-inverse" : "rounded-full bg-bg-elevated px-3 py-1 text-[12px] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"}>
            {p.label}
          </button>
        ))}
      </div>

      <p className="eyebrow mt-5">De tekst tot nu toe</p>
      <div className="mt-2 flex min-h-[3.25rem] flex-wrap items-start gap-x-1.5 gap-y-2" aria-live="polite" aria-atomic="true" data-written={written.join(" ")}>
        {prompt.split(" ").map((w, i) => (
          <TokenChip key={`p${i}`} text={w} tone="human" index={0} />
        ))}
        <AnimatePresence initial={false}>
          {written.map((w, i) => (
            <TokenChip key={`w${i}-${w}`} text={w} tone="ai" index={0} />
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div>
          <p className="eyebrow">Kans op het volgende woord</p>
          <motion.div layout className="mt-2 space-y-0.5" aria-label="Kandidaten">
            <AnimatePresence initial={false}>
              {candidates.map((c) => (
                <motion.div key={c.token} layout initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={T.state}>
                  <BarRow label={c.token === "</s>" ? "(einde)" : c.token} value={c.p} tone="ai" active={false} onClick={done ? undefined : () => step(c)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          <p className="mt-2 text-[12px] text-fg-subtle">Klik op een woord om het zelf te kiezen; de kansen komen uit {`${candidates.reduce((s, c) => s + c.count, 0)}`} keer dat dit begin in de voorbeelden voorkwam.</p>
        </div>
        <div className="space-y-4">
          <Slider label="Temperatuur" value={temperature} min={0.2} max={3} step={0.1} onChange={setTemperature} format={(v) => v.toFixed(1)} hint="Laag: altijd het waarschijnlijkste. Hoog: ook de minder waarschijnlijke woorden krijgen een kans." />
          <dl className="grid grid-cols-2 gap-x-3 gap-y-1 rounded-[10px] bg-bg-elevated px-3 py-2.5 font-mono text-[12px]">
            <dt className="text-fg-subtle">kandidaten</dt>
            <dd className="text-right tabular-nums">{candidates.length}</dd>
            <dt className="text-fg-subtle">hoogste kans</dt>
            <dd className="text-right tabular-nums">{Math.round((candidates[0]?.p ?? 0) * 100)}%</dd>
            <dt className="text-fg-subtle">context</dt>
            <dd className="text-right tabular-nums">{context.split(" ").length} tokens</dd>
          </dl>
        </div>
      </div>
    </LabFrame>
  );
}
