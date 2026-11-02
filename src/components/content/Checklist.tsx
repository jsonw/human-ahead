"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Interactive checklist. Ticks persist per viewer in localStorage under the
 * given id — a convenience, not a record of completion.
 */
export function Checklist({ id, title, items }: { id: string; title?: string; items: string[] }) {
  const key = `ha-checklist-${id}`;
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as boolean[];
        // Deferred so hydration finishes with the server-rendered (unticked) state first.
        if (Array.isArray(parsed) && parsed.length === items.length) queueMicrotask(() => setDone(parsed));
      }
    } catch {
      // Storage unavailable: start unticked.
    }
  }, [key, items.length]);

  const toggle = (i: number) => {
    const next = done.map((d, j) => (j === i ? !d : d));
    setDone(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Ignore.
    }
  };

  const count = done.filter(Boolean).length;

  return (
    <section className="my-8 rounded-lg border border-line bg-bg-elevated p-5">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent-text">Checklist</p>
        <span className="font-mono text-xs text-fg-subtle">
          {count}/{items.length}
        </span>
      </div>
      {title && <h3 className="mt-1 font-display text-base font-semibold">{title}</h3>}
      <ul className="mt-4 space-y-2">
        {items.map((item, i) => (
          <li key={item}>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={done[i]}
                onChange={() => toggle(i)}
                className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
              />
              <span className={cn("text-[0.9375rem] leading-relaxed", done[i] ? "text-fg-subtle line-through" : "text-fg-muted")}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
