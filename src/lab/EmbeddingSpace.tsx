"use client";

import { motion, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { LabFrame, Legend } from "@/lab/primitives";
import { T, TONE, type Tone } from "@/lab/tokens";
import { EMBEDDINGS, neighbours, type Point } from "@/lab/toy-model";
import { cn } from "@/lib/utils";

/**
 * Lab 3: woorden in een ruimte. "Een gevoel voor wat erbij hoort" is
 * letterlijk afstand: verwante woorden liggen dicht bij elkaar. Kies een
 * woord en zie zijn buren; zet de ruimte op 3D om te zien dat het een
 * echte ruimte is (de 3D-weergave laadt alleen als je erom vraagt).
 */
const Space3D = dynamic(() => import("@/lab/EmbeddingSpace3D").then((m) => m.EmbeddingSpace3D), { ssr: false, loading: () => <div className="stage grid h-[320px] place-items-center rounded-[10px] border border-line font-sans font-semibold text-[11px] uppercase tracking-[0.04em] text-fg-subtle">3D laden…</div> });

const GROUP_TONE: Record<Point["group"], Tone> = { klantcontact: "human", geld: "ai", techniek: "data", dieren: "event" };
const W = 560;
const H = 320;

export function EmbeddingSpace() {
  const [selected, setSelected] = useState("factuur");
  const [mode, setMode] = useState<"2d" | "3d">("2d");
  const reduced = useReducedMotion();
  const near = useMemo(() => neighbours(selected, 3), [selected]);
  const sel = EMBEDDINGS.find((e) => e.word === selected)!;
  const px = (p: Point) => ({ x: 40 + p.v[0] * (W - 80), y: H - 30 - p.v[1] * (H - 60) });

  return (
    <LabFrame
      eyebrow="Lab 3 · betekenisruimte"
      title="Wat erbij hoort, ligt dichtbij"
      intro="Het model slaat geen definities op; het zet elk token op een plek in een ruimte, zó dat woorden die in dezelfde zinnen voorkomen bij elkaar liggen. Kies een woord."
      note={
        <>
          Dichtstbij <span className="font-mono text-fg">{selected}</span>: {near.map((n) => `${n.word} (${Math.round(n.sim * 100)}%)`).join(", ")}. Echte modellen gebruiken honderden dimensies in plaats van drie; de buren werken precies zo.
        </>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Legend items={[{ tone: "human", label: "klantcontact" }, { tone: "ai", label: "geld" }, { tone: "data", label: "techniek" }, { tone: "event", label: "dieren" }]} />
        <div className="inline-flex rounded-[8px] border border-line-strong p-0.5" role="group" aria-label="Weergave">
          {(["2d", "3d"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m} className={cn("rounded-[6px] px-2.5 py-1 font-sans font-semibold text-[11px] uppercase tracking-[0.04em]", mode === m ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted hover:text-fg")}>
              {m}
            </button>
          ))}
        </div>
      </div>

      {mode === "3d" ? (
        <div className="mt-4">
          <Space3D selected={selected} onSelect={setSelected} />
        </div>
      ) : (
        <div className="scroll-thin mt-4 overflow-x-auto rounded-[10px] border border-line bg-bg-elevated">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full min-w-[560px]" role="group" aria-label="Woorden in een tweedimensionale ruimte">
          <g stroke="var(--line)" strokeWidth="1">
            {[0.25, 0.5, 0.75].map((f) => (
              <g key={f}>
                <line x1={40 + f * (W - 80)} y1={30} x2={40 + f * (W - 80)} y2={H - 30} />
                <line x1={40} y1={H - 30 - f * (H - 60)} x2={W - 40} y2={H - 30 - f * (H - 60)} />
              </g>
            ))}
          </g>
          {near.map((n) => {
            const p = EMBEDDINGS.find((e) => e.word === n.word)!;
            const a = px(sel);
            const b = px(p);
            return <motion.line key={n.word} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--edge)" strokeWidth={1 + n.sim * 2} strokeDasharray="4 3" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={T.move} />;
          })}
          {EMBEDDINGS.map((p) => {
            const { x, y } = px(p);
            const on = p.word === selected;
            const isNear = near.some((n) => n.word === p.word);
            const t = TONE[GROUP_TONE[p.group]];
            return (
              <g key={p.word} transform={`translate(${x} ${y})`} className="cursor-pointer outline-none focus-visible:[&>circle]:stroke-[3]" role="button" tabIndex={0} aria-pressed={on} aria-label={p.word} onClick={() => setSelected(p.word)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSelected(p.word))}>
                <motion.circle r={on ? 8 : isNear ? 6.5 : 5} fill={on ? "var(--edge)" : t.tint} stroke={on ? "var(--edge)" : t.line} strokeWidth={1.4} initial={false} animate={{ r: on ? 8 : isNear ? 6.5 : 5 }} transition={T.state} />
                <text y={-11} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="0.6" fill={on ? "var(--fg)" : "var(--fg-muted)"} style={{ paintOrder: "stroke", stroke: "var(--bg-elevated)", strokeWidth: 3 }}>
                  {p.word.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
        </div>
      )}
    </LabFrame>
  );
}
