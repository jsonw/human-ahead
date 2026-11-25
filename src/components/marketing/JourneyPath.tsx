"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Learn → Build → Measure → Improve as a horizontal journey: one idea
 * (a dot) travels the Ahead Path and leaves something behind at each
 * stage. Scroll-triggered, CSS-driven, reduced-motion safe (static).
 */
const stages = [
  { key: "learn", label: "Leren", title: "Begrijp wat ertoe doet", body: "Een les van twaalf minuten, met één beslisregel die je morgen gebruikt.", href: "/courses", link: "Bekijk de cursussen", artifact: "Beslisregel" },
  { key: "build", label: "Bouwen", title: "Maak het voor je bedrijf", body: "Elke module eindigt met iets dat in je bedrijf blijft staan: een briefing, een workflow, een pagina.", href: "/academy", link: "Zo werkt leren", artifact: "Workflow" },
  { key: "measure", label: "Meten", title: "Zie wat het oplevert", body: "AI-verkeer, vermeldingen en citaties apart gemeten; een audit die zegt wat als eerste moet.", href: "/membership#visibility", link: "Bekijk AI Visibility", artifact: "Meting" },
  { key: "improve", label: "Verbeteren", title: "Verbeter gericht", body: "Elke bevinding wijst naar de les die hem oplost. Zo blijft het een cirkel, geen cursus.", href: "/membership", link: "Bekijk membership", artifact: "Actieplan" },
];

export function JourneyPath({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setOn(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("journey", on && "journey-on", className)}>
      <style>{`
        .journey .jp-line { stroke-dasharray: 1; stroke-dashoffset: 1; }
        .journey .jp-dot { opacity: 0; }
        .journey .jp-stage { opacity: 0; transform: translateY(12px); }
        @media (prefers-reduced-motion: no-preference) {
          .journey-on .jp-line { animation: jp-draw 2.2s cubic-bezier(.3,.7,.2,1) forwards; }
          .journey-on .jp-dot { animation: jp-dot 2.2s cubic-bezier(.3,.7,.2,1) forwards; }
          .journey-on .jp-stage { animation: jp-in .6s ease-out forwards; }
          @keyframes jp-draw { to { stroke-dashoffset: 0 } }
          @keyframes jp-dot { 0% { opacity: 0; offset-distance: 0% } 10% { opacity: 1 } 100% { opacity: 1; offset-distance: 100% } }
          @keyframes jp-in { to { opacity: 1; transform: none } }
        }
        @media (prefers-reduced-motion: reduce) {
          .journey .jp-line { stroke-dashoffset: 0 } .journey .jp-dot { opacity: 1; offset-distance: 100% } .journey .jp-stage { opacity: 1; transform: none }
        }
      `}</style>
      <div className="relative hidden h-16 lg:block" aria-hidden>
        <svg viewBox="0 0 1000 64" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <path d="M20 40 C 180 40, 220 24, 380 24 S 620 40, 760 40 S 920 24, 980 24" fill="none" stroke="var(--line-strong)" strokeWidth="2" pathLength={1} className="jp-line" />
        </svg>
        <span className="jp-dot absolute size-4 rounded-full bg-accent shadow-[0_0_0_6px_rgba(0,102,255,0.15)]" style={{ offsetPath: "path('M20 40 C 180 40, 220 24, 380 24 S 620 40, 760 40 S 920 24, 980 24')", offsetRotate: "0deg", transform: "scale(1)" } as React.CSSProperties} />
      </div>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.key} className="surface jp-stage p-5" style={{ animationDelay: `${400 + i * 450}ms` }}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">{s.label}</span>
              <span className="rounded-full bg-bg-muted px-2.5 py-1 font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">{s.artifact}</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{s.body}</p>
            <Link href={s.href} className="mt-3 inline-block text-sm text-accent-text underline underline-offset-4">{s.link}</Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
