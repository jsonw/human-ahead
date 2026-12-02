"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/lib/reduced-motion";
import { useState } from "react";
import { LabFrame } from "@/lab/primitives";
import { T } from "@/lab/tokens";
import { ATTENTION, ATTENTION_SENTENCE } from "@/lab/toy-model";
import { cn } from "@/lib/utils";

/**
 * Lab 4: waar het model naar kijkt. Bij elk woord weegt het model de
 * eerdere woorden: "zijn" kijkt vooral naar "klant", "betaald" naar
 * "factuur". Dat wegen heet aandacht; het is waarom context zoveel
 * uitmaakt en waarom alles in het venster moet staan.
 */
const W = 620;
const H = 150;

export function AttentionLab() {
  const [focus, setFocus] = useState(7);
  const reduced = useReducedMotionSafe();
  const rows = ATTENTION[focus] ?? [];
  const n = ATTENTION_SENTENCE.length;
  const x = (i: number) => 24 + (i + 0.5) * ((W - 48) / n);
  const targets = Object.keys(ATTENTION).map(Number);

  return (
    <LabFrame
      eyebrow="Lab 4 · aandacht"
      title="Elk woord kijkt terug"
      intro="Om het volgende stukje te voorspellen weegt het model de eerdere woorden: sommige zwaar, de meeste nauwelijks. Kies een woord en zie waar het naar kijkt."
      note={
        rows.length ? (
          <>
            <span className="font-mono text-fg">{ATTENTION_SENTENCE[focus].toLowerCase()}</span> kijkt vooral naar {rows.map(([j, w]) => `${ATTENTION_SENTENCE[j].toLowerCase()} (${Math.round(w * 100)}%)`).join(", ")}. Daarom moet alles waar een woord naar terug moet kunnen kijken in het venster staan: wat niet in het venster zit, krijgt geen gewicht.
          </>
        ) : (
          <>Voor dit woord is geen voorbeeld uitgewerkt; kies een onderstreept woord.</>
        )
      }
    >
      <div className="scroll-thin overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full min-w-[620px]" role="img" aria-label={`Aandachtsgewichten vanuit ${ATTENTION_SENTENCE[focus]}`}>
        {rows.map(([j, w]) => {
          const a = x(focus);
          const b = x(j);
          const mid = (a + b) / 2;
          const lift = Math.min(80, 20 + Math.abs(a - b) * 0.35);
          return <motion.path key={j} d={`M${a},${H - 48} Q${mid},${H - 48 - lift} ${b},${H - 48}`} fill="none" stroke="var(--ink-lavender)" strokeWidth={1 + w * 6} strokeLinecap="round" opacity={0.35 + w * 0.65} initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={T.move} />;
        })}
        {ATTENTION_SENTENCE.map((word, i) => {
          const weight = rows.find(([j]) => j === i)?.[1] ?? 0;
          const on = i === focus;
          const pickable = targets.includes(i);
          return (
            <g key={i} transform={`translate(${x(i)} ${H - 30})`} role={pickable ? "button" : undefined} tabIndex={pickable ? 0 : -1} aria-pressed={pickable ? on : undefined} aria-label={pickable ? `Kijk vanuit ${word}` : undefined} onClick={pickable ? () => setFocus(i) : undefined} onKeyDown={pickable ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setFocus(i)) : undefined} className={cn(pickable && "cursor-pointer outline-none focus-visible:[&>rect]:stroke-[2]")}>
              <motion.rect x={-26} y={-13} width={52} height={26} rx={6} fill={on ? "var(--edge)" : weight > 0 ? "var(--tint-lavender)" : "var(--bg-elevated)"} stroke={on ? "var(--edge)" : pickable ? "var(--line-strong)" : "var(--line)"} strokeWidth={1.2} initial={false} animate={{ fill: on ? "var(--edge)" : weight > 0 ? "var(--tint-lavender)" : "var(--bg-elevated)" }} transition={T.state} />
              <text textAnchor="middle" y={4} fontFamily="var(--font-mono)" fontSize="11" fill={on ? "var(--fg-inverse)" : "var(--fg)"}>
                {word}
              </text>
              {pickable && !on && <line x1={-18} x2={18} y1={17} y2={17} stroke="var(--line-strong)" strokeWidth={1.2} strokeDasharray="2 2" />}
              {weight > 0 && (
                <text textAnchor="middle" y={-20} fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-lavender)">
                  {Math.round(weight * 100)}%
                </text>
              )}
            </g>
          );
        })}
      </svg>
      </div>
    </LabFrame>
  );
}
