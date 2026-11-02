"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky table of contents; highlights the section in view. */
export function ArticleToc({ headings }: { headings: Array<{ id: string; text: string }> }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [headings]);

  return (
    <nav aria-label="Inhoud">
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-fg-subtle">Inhoud</p>
      <ol className="mt-2 space-y-0.5 border-l border-line">
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className={cn("-ml-px block border-l-2 py-1 pl-3 text-sm transition-colors", active === h.id ? "border-accent text-fg" : "border-transparent text-fg-muted hover:text-fg")}>{h.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
