"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/lib/reduced-motion";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { useId, type ReactNode } from "react";
import { T, TONE, type Tone } from "@/lab/tokens";
import { cn } from "@/lib/utils";

/**
 * Bouwstenen voor interactieve labs. Dezelfde taal als het podium en de
 * lespagina: papier en inkt, pigment alleen met betekenis, mono-labels,
 * radius 10, geen schaduw of verloop. Elk lab is een `LabFrame` met een
 * doel, een werkvlak en (als er iets afspeelt) een `LabControls`-balk.
 */

export function LabFrame({ eyebrow = "Lab", title, intro, children, controls, note, className }: { eyebrow?: string; title: string; intro?: ReactNode; children: ReactNode; controls?: ReactNode; note?: ReactNode; className?: string }) {
  return (
    <figure className={cn("surface my-8 overflow-hidden", className)} data-lab>
      <figcaption className="border-b border-line px-5 py-4">
        <p className="eyebrow">{eyebrow}</p>
        <p className="mt-1 font-display text-[18px] font-semibold leading-tight">{title}</p>
        {intro && <p className="mt-1.5 text-[14px] leading-[1.5] text-fg-muted">{intro}</p>}
      </figcaption>
      <div className="bg-stage p-5">{children}</div>
      {controls && <div className="border-t border-line px-3 py-2">{controls}</div>}
      {note && <p className="border-t border-line px-5 py-3 text-[13px] leading-[1.5] text-fg-muted">{note}</p>}
    </figure>
  );
}

/** Schuifregelaar met label, waarde en toetsenbord; de waarde staat er altijd als tekst bij. */
export function Slider({ label, value, min, max, step = 1, onChange, format = (v) => String(v), hint }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; format?: (v: number) => string; hint?: string }) {
  const id = useId();
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[14px] font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-[12px] tabular-nums text-fg-muted">
          {format(value)}
        </output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={format(value)} onChange={(e) => onChange(Number(e.target.value))} className="lab-range mt-1.5 w-full" />
      {hint && <p className="mt-1 text-[12px] text-fg-subtle">{hint}</p>}
    </div>
  );
}

/** Een token als chip: mono, met de id eronder; `piece` is een vervolgstukje van een woord. */
export function TokenChip({ text, id, piece, tone = "data", selected, muted, onClick, index = 0 }: { text: string; id?: number; piece?: boolean; tone?: Tone; selected?: boolean; muted?: boolean; onClick?: () => void; index?: number }) {
  const reduced = useReducedMotionSafe();
  const t = TONE[tone];
  const Tag = onClick ? motion.button : motion.span;
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-pressed={onClick ? Boolean(selected) : undefined}
      initial={reduced ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: muted ? 0.4 : 1, y: 0 }}
      transition={{ ...T.enter, delay: reduced ? 0 : index * 0.05 }}
      layout
      className={cn("inline-flex flex-col items-center rounded-[6px] border px-2 py-1 font-mono text-[13px] leading-none", piece ? "-ml-1 rounded-l-none border-l-0" : "", selected ? "bg-bg-inverse text-fg-inverse" : "text-fg", onClick && "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-edge")}
      style={selected ? { borderColor: "var(--edge)" } : { backgroundColor: t.tint, borderColor: t.line }}
    >
      <span>{text}</span>
      {id !== undefined && <span className={cn("mt-1 text-[9.5px] tabular-nums", selected ? "opacity-70" : "text-fg-subtle")}>{id}</span>}
    </Tag>
  );
}

/** Een rij met balk: label, balk in de inkt van de toon, waarde in mono. Laat zich sorteren met `layout`. */
export function BarRow({ label, value, max = 1, tone = "ai", format = (v) => `${Math.round(v * 100)}%`, active, onClick }: { label: string; value: number; max?: number; tone?: Tone; format?: (v: number) => string; active?: boolean; onClick?: () => void }) {
  const t = TONE[tone];
  const Tag = onClick ? motion.button : motion.div;
  return (
    <Tag type={onClick ? "button" : undefined} onClick={onClick} layout transition={T.move} className={cn("grid w-full grid-cols-[6.5rem_minmax(0,1fr)_3.5rem] items-center gap-3 rounded-[6px] px-1.5 py-1 text-left", onClick && "cursor-pointer outline-none hover:bg-bg-elevated focus-visible:ring-2 focus-visible:ring-edge", active && "bg-bg-elevated")}>
      <span className={cn("truncate font-mono text-[13px]", active ? "font-semibold text-fg" : "text-fg")}>{label}</span>
      <span className="h-[10px] w-full overflow-hidden rounded-[3px] bg-line">
        <motion.span className="block h-full rounded-[3px]" style={{ backgroundColor: t.ink }} initial={false} animate={{ width: `${Math.max(2, (value / max) * 100)}%` }} transition={T.move} />
      </span>
      <span className="text-right font-mono text-[12px] tabular-nums text-fg-muted">{format(value)}</span>
    </Tag>
  );
}

/** Legenda met pigmentblokjes, zoals op het podium. */
export function Legend({ items }: { items: Array<{ tone: Tone; label: string }> }) {
  return (
    <ul className="flex flex-wrap items-center gap-3" aria-label="Legenda">
      {items.map((i) => (
        <li key={i.label} className="inline-flex items-center gap-1.5 font-sans font-semibold text-[11px] text-fg-muted">
          <span className="size-2.5 rounded-[2px] border" style={{ backgroundColor: TONE[i.tone].tint, borderColor: TONE[i.tone].line }} aria-hidden />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

/** Afspeelbalk, dezelfde vorm als op het podium: afspelen/pauze (inkt, rond), stap, opnieuw, teller. */
export function LabControls({ playing, onToggle, onStep, onReset, counter, stepLabel = "Volgende stap", children }: { playing: boolean; onToggle: () => void; onStep?: () => void; onReset: () => void; counter?: string; stepLabel?: string; children?: ReactNode }) {
  const icon = "grid size-[38px] place-items-center rounded-[8px] text-fg transition-colors hover:bg-bg-muted disabled:opacity-35";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={onToggle} className="grid size-[38px] place-items-center rounded-full bg-bg-inverse text-fg-inverse transition-opacity hover:opacity-85" aria-label={playing ? "Pauzeren" : "Afspelen"}>
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4 translate-x-px" aria-hidden />}
      </button>
      {onStep && (
        <button type="button" onClick={onStep} className={icon} aria-label={stepLabel} title={stepLabel}>
          <SkipForward className="size-[18px]" strokeWidth={1.8} aria-hidden />
        </button>
      )}
      <button type="button" onClick={onReset} className={icon} aria-label="Opnieuw" title="Opnieuw">
        <RotateCcw className="size-[18px]" strokeWidth={1.8} aria-hidden />
      </button>
      {counter && <span className="ml-1 font-mono text-[12px] tabular-nums text-fg-muted">{counter}</span>}
      <div className="ml-auto flex items-center gap-3">{children}</div>
    </div>
  );
}
