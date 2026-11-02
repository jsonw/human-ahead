import type { ReactNode } from "react";
import { Hammer } from "lucide-react";

/** Small in-lesson exercise. */
export function TryIt({ title, minutes, children }: { title: string; minutes?: number; children: ReactNode }) {
  return (
    <section className="my-8 rounded-xl border border-line-strong bg-bg-muted/60 p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent-text">
          <Hammer className="size-3.5" aria-hidden />
          Zelf doen
        </p>
        {minutes && <span className="font-mono text-xs text-fg-subtle">± {minutes} min</span>}
      </div>
      <h3 className="mt-2 font-display text-lg font-bold">{title}</h3>
      <div className="mt-3.5 space-y-3.5 text-[0.9375rem] leading-relaxed text-fg-muted [&>ol]:mt-2 [&>p]:mt-0 [&>p]:text-[0.9375rem] [&>ul]:mt-2">{children}</div>
    </section>
  );
}
