"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Counts up to a number when it scrolls into view.
 *
 * The final number is the truth; the animation is decoration. The correct
 * value is rendered in the HTML and only replaced with a count-up when we
 * know we can animate (visible tab, rAF available, no reduced motion).
 */
export function CountUp({
  to,
  durationMs = 900,
  className,
  suffix = "",
  prefix = "",
}: {
  to: number;
  durationMs?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canAnimate =
      typeof IntersectionObserver !== "undefined" &&
      typeof requestAnimationFrame !== "undefined" &&
      document.visibilityState === "visible" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // State already holds the final value; nothing to do when we can't animate.
    if (!canAnimate) return;

    let frame = 0;
    let stopped = false;

    const start = () => {
      const t0 = performance.now();
      const step = (now: number) => {
        if (stopped) return;
        const p = Math.min((now - t0) / durationMs, 1);
        // `--ease-move`: cubic-bezier(0.65, 0, 0.35, 1), benaderd met smoothstep-achtige in-out.
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        setValue(Math.round(to * eased));
        if (p < 1) frame = requestAnimationFrame(step);
        else setValue(to);
      };
      setValue(0);
      frame = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          start();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    const onHide = () => {
      if (document.visibilityState === "hidden") {
        stopped = true;
        cancelAnimationFrame(frame);
        setValue(to);
      }
    };
    document.addEventListener("visibilitychange", onHide);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [to, durationMs]);

  return (
    <span ref={ref} className={cn("font-mono tabular-nums", className)}>
      {prefix}
      {value.toLocaleString("nl-NL")}
      {suffix}
    </span>
  );
}
