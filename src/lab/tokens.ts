import type { Transition } from "motion/react";

/**
 * Bewegingstokens voor de labs, één op één met globals.css en de engine
 * (design-system.md: enter 560, exit 380, move 700, micro 120; settle voor
 * binnenkomst, move voor verplaatsing). Motion krijgt dezelfde curves als
 * cubic-bezier-arrays, zodat een lab en een scène dezelfde taal spreken.
 */
export const DUR = { micro: 0.12, enter: 0.56, exit: 0.38, move: 0.7, camera: 0.9, state: 0.26 } as const;

export const EASE = {
  settle: [0.25, 1, 0.5, 1] as [number, number, number, number],
  move: [0.65, 0, 0.35, 1] as [number, number, number, number],
  exit: [0.5, 0, 0.75, 0] as [number, number, number, number],
};

export const T = {
  enter: { duration: DUR.enter, ease: EASE.settle } satisfies Transition,
  exit: { duration: DUR.exit, ease: EASE.exit } satisfies Transition,
  move: { duration: DUR.move, ease: EASE.move } satisfies Transition,
  state: { duration: DUR.state, ease: EASE.settle } satisfies Transition,
  micro: { duration: DUR.micro, ease: EASE.settle } satisfies Transition,
};

/** Gestaffeld binnenkomen: 90 ms per element, zoals op het podium. */
export const STAGGER = 0.09;

/** Pigment per betekenis, zoals de deeltjes op het podium: mens peach, AI lavendel, data sky, gebeurtenis lemon. */
export const TONE = {
  human: { tint: "var(--tint-peach)", ink: "var(--ink-peach)", line: "var(--line-peach)" },
  ai: { tint: "var(--tint-lavender)", ink: "var(--ink-lavender)", line: "var(--line-lavender)" },
  data: { tint: "var(--tint-sky)", ink: "var(--ink-sky)", line: "var(--line-sky)" },
  event: { tint: "var(--tint-lemon)", ink: "var(--ink-lemon)", line: "var(--line-lemon)" },
  ok: { tint: "var(--ok-soft)", ink: "var(--ok-text)", line: "var(--ok)" },
  error: { tint: "var(--error-soft)", ink: "var(--error-text)", line: "var(--error)" },
} as const;
export type Tone = keyof typeof TONE;
