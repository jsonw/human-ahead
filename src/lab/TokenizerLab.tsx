"use client";

import { AnimatePresence } from "motion/react";
import { useReducedMotionSafe } from "@/lib/reduced-motion";
import { useId, useMemo, useState } from "react";
import { LabFrame, Legend, TokenChip } from "@/lab/primitives";
import { tokenize } from "@/lab/toy-model";

/**
 * Lab 1: tekst wordt stukjes. Typ iets en zie hoe het model het in tokens
 * hakt: korte woorden heel, lange woorden in stukken, elk stukje met een
 * nummer. Zo wordt "het model leest woorden" meteen preciezer.
 */
const PRESETS = ["Schrijf een vriendelijke herinnering voor een klant die zijn factuur nog niet heeft betaald.", "Wat is ons uurtarief voor projectmanagement?", "Hoeveel staat er nog open bij klant Jansen?"];

export function TokenizerLab({ initial = PRESETS[0] }: { initial?: string }) {
  const [text, setText] = useState(initial);
  const tokens = useMemo(() => tokenize(text), [text]);
  const pieces = tokens.filter((t) => t.piece).length;
  const id = useId();
  const reduced = useReducedMotionSafe();

  return (
    <LabFrame
      eyebrow="Lab 1 · tokens"
      title="Tekst wordt stukjes"
      intro="Een model leest geen woorden maar tokens: stukjes tekst met een nummer. Typ of kies een zin en kijk waar de grenzen vallen."
      note={
        <>
          Dit is een vereenvoudigde tokenizer met een paar Nederlandse stukjes; echte modellen gebruiken tienduizenden stukjes die uit de trainingsdata zijn geleerd. Het principe is hetzelfde: <span className="text-fg">{tokens.length} tokens</span> voor {text.trim().split(/\s+/).filter(Boolean).length} woorden, waarvan {pieces} {pieces === 1 ? "vervolgstukje" : "vervolgstukjes"}.
        </>
      }
    >
      <label htmlFor={id} className="eyebrow">
        Jouw tekst
      </label>
      <textarea id={id} value={text} onChange={(e) => setText(e.target.value.slice(0, 160))} rows={2} className="field mt-2 resize-none font-sans text-[15px]" aria-describedby={`${id}-count`} />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button key={p} type="button" onClick={() => setText(p)} className="rounded-full bg-bg-elevated px-2.5 py-1 text-[12px] text-fg-muted transition-colors hover:border-line-strong hover:text-fg" aria-pressed={text === p}>
            {p.length > 42 ? `${p.slice(0, 40)}…` : p}
          </button>
        ))}
      </div>

      <div className="mt-5 flex min-h-[4.5rem] flex-wrap items-start gap-x-1.5 gap-y-2" role="list" aria-label="Tokens" id={`${id}-count`}>
        <AnimatePresence initial={!reduced}>
          {tokens.map((t, i) => (
            <span role="listitem" key={`${i}-${t.text}`}>
              <TokenChip text={t.text} id={t.id} piece={t.piece} tone={t.piece ? "event" : /\p{L}/u.test(t.text) ? "data" : "human"} index={i} />
            </span>
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-4">
        <Legend items={[{ tone: "data", label: "woord" }, { tone: "event", label: "vervolgstukje" }, { tone: "human", label: "leesteken" }]} />
      </div>
    </LabFrame>
  );
}
