"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, BookOpen, Hammer, Lightbulb } from "lucide-react";
import { HumanIcon } from "@/components/brand/HumanIcon";
import { cn } from "@/lib/utils";

const noise = ["ChatGPT", "Claude", "Gemini", "GEO", "MCP", "Agents", "n8n", "Lovable", "AI Search", "RAG", "Copilot", "Perplexity", "LLM", "Automatisering", "Reasoning", "Prompting"];

const order = [
  { icon: BookOpen, label: "Learn", sub: "Begrijp wat ertoe doet" },
  { icon: Hammer, label: "Build", sub: "Pas het toe op je bedrijf" },
  { icon: BarChart3, label: "Measure", sub: "Zie wat er gebeurt" },
  { icon: Lightbulb, label: "Improve", sub: "Weet wat je hierna doet" },
];

/**
 * Section 2 of the homepage. Sixteen scattered terms drift in a loose field;
 * when the section scrolls into view they settle into four columns:
 * Learn, Build, Measure, Improve. Pure CSS transitions, reduced-motion aware,
 * all content readable without the animation.
 */
export function ChaosToClarity() {
  const ref = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setSettled(true), 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.setTimeout(() => setSettled(true), 700);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    const fallback = window.setTimeout(() => setSettled(true), 4000);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  // Deterministic scatter positions (percent) for the chaos state.
  const scatter = noise.map((_, i) => ({
    x: 8 + ((i * 37) % 84),
    y: 10 + ((i * 53) % 70),
    r: ((i * 23) % 21) - 10,
  }));

  return (
    <div ref={ref} className="relative">
      {/* Chaos layer */}
      <div aria-hidden className={cn("relative h-64 transition-opacity duration-700 sm:h-72", settled ? "opacity-0" : "opacity-100")}>
        {noise.map((n, i) => (
          <span
            key={n}
            className="absolute rounded-full border border-line bg-bg-elevated px-3 py-1.5 font-mono text-xs text-fg-muted shadow-card transition-all duration-700"
            style={{
              left: `${scatter[i].x}%`,
              top: `${scatter[i].y}%`,
              transform: settled ? `translate(-50%,-50%) scale(0.6)` : `translate(-50%,-50%) rotate(${scatter[i].r}deg)`,
              transitionDelay: `${(i % 6) * 40}ms`,
            }}
          >
            {n}
          </span>
        ))}
      </div>

      {/* Order layer */}
      <ol className={cn("-mt-56 grid gap-3 transition-all duration-700 sm:-mt-64 sm:grid-cols-2 lg:grid-cols-4", settled ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")} style={{ transitionDelay: settled ? "250ms" : "0ms" }}>
        {order.map((o, i) => (
          <li key={o.label} className="rounded-xl border border-line bg-bg-elevated p-5 shadow-card" style={{ transitionDelay: `${i * 80}ms` }}>
            <HumanIcon icon={o.icon} tone={i === 1 ? "accent" : i === 2 ? "info" : "neutral"} directional={i === 3} />
            <p className="mt-4 font-display text-xl font-bold">{o.label}</p>
            <p className="mt-0.5 text-sm text-fg-muted">{o.sub}</p>
          </li>
        ))}
      </ol>
      <noscript>
        <ol className="grid gap-3 sm:grid-cols-4">
          {order.map((o) => <li key={o.label} className="rounded-xl border border-line p-5"><p className="font-display text-xl font-bold">{o.label}</p><p className="text-sm text-fg-muted">{o.sub}</p></li>)}
        </ol>
      </noscript>
    </div>
  );
}
