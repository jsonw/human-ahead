"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * THE AHEAD PATH — the brand's one motion device. Fragments enter
 * scattered, align into a single line and move forward. Pure SVG + CSS:
 * no JS animation loop, honours prefers-reduced-motion (renders the
 * aligned end state), and is decorative (aria-hidden).
 *
 * Use sparingly: hero, section transitions, certificates, learning paths.
 */
export function AheadPath({ className, segments = 7, tone = "accent", animate = true }: { className?: string; segments?: number; tone?: "accent" | "muted" | "inverse"; animate?: boolean }) {
  const id = useId().replace(/:/g, "");
  const stroke = tone === "accent" ? "var(--accent)" : tone === "inverse" ? "var(--fg-inverse)" : "var(--line-strong)";
  const w = 640;
  const seg = w / segments;
  // Deterministic scatter so SSR and client agree.
  const offsets = Array.from({ length: segments }, (_, i) => ({ dy: ((i * 37) % 23) - 11, dx: ((i * 53) % 17) - 8, rot: ((i * 29) % 19) - 9 }));
  return (
    <svg viewBox={`0 0 ${w} 48`} className={cn("block w-full", className)} aria-hidden preserveAspectRatio="none">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .ap-${id} .seg { animation: ap-${id}-align 2.4s cubic-bezier(.2,.7,.2,1) both; }
          .ap-${id} .head { animation: ap-${id}-head 2.4s cubic-bezier(.2,.7,.2,1) both; }
          @keyframes ap-${id}-align { 0% { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity: .35 } 55% { transform: translate(0, 0) rotate(0); opacity: 1 } 100% { transform: translate(0,0) rotate(0); opacity: 1 } }
          @keyframes ap-${id}-head { 0%, 55% { transform: translateX(-18px); opacity: 0 } 100% { transform: translateX(0); opacity: 1 } }
        }
      `}</style>
      <g className={animate ? `ap-${id}` : undefined} stroke={stroke} strokeWidth="3" strokeLinecap="round" fill="none">
        {offsets.map((o, i) => (
          <line key={i} className="seg" x1={i * seg + 6} y1={24} x2={(i + 1) * seg - 6} y2={24} style={{ ["--dx" as string]: `${o.dx}px`, ["--dy" as string]: `${o.dy}px`, ["--rot" as string]: `${o.rot}deg`, transformOrigin: `${i * seg + seg / 2}px 24px`, animationDelay: `${i * 90}ms` }} />
        ))}
        <path className="head" d={`M${w - 22} 14 l10 10 l-10 10`} style={{ animationDelay: `${segments * 90}ms` }} />
      </g>
    </svg>
  );
}
