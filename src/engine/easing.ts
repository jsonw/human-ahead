import type { EasingName } from "./types";

/**
 * Bewegingscurves. Eén set voor de hele engine, zodat alle lessen dezelfde
 * bewegingstaal spreken. Invoer en uitvoer lopen van 0 tot 1, zonder
 * overshoot: een object landt, het veert niet.
 */
export const easings: Record<EasingName, (t: number) => number> = {
  linear: (t) => t,
  easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
  easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  easeOutQuint: (t) => 1 - Math.pow(1 - t, 5),
  easeInOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
};

export function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Voortgang 0..1 van een gebeurtenis op tijd t, met easing toegepast. */
export function progressAt(t: number, start: number, duration: number, easing: EasingName) {
  if (duration <= 0) return t >= start ? 1 : 0;
  return easings[easing](clamp01((t - start) / duration));
}
