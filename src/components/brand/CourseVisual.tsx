import { cn } from "@/lib/utils";

/**
 * One visual identity per course: a single, recognisable object drawn with
 * the same stroke weight and corner radius on a soft tinted tile. One blue
 * accent per visual, nothing decorative. Theme-aware through CSS variables;
 * works at 48px (dashboard) and 320px (course hero) alike.
 */

type Props = { slug: string; className?: string; title?: string };

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const soft = { ...line, opacity: 0.45 };
const blue = { fill: "none", stroke: "var(--accent)", strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const visuals: Record<string, { tint: string; body: React.ReactNode }> = {
  // 01 — AI for founders: a spark (the four-point star every assistant uses)
  "ai-voor-ondernemers": {
    tint: "var(--tint-sky)",
    body: (
      <>
        <path d="M64 30 C66 50 78 62 98 64 C78 66 66 78 64 98 C62 78 50 66 30 64 C50 62 62 50 64 30 Z" fill="var(--accent)" />
        <path d="M94 26 c1 7 5 11 12 12 c-7 1 -11 5 -12 12 c-1 -7 -5 -11 -12 -12 c7 -1 11 -5 12 -12 Z" {...line} strokeWidth={2.25} />
        <path d="M32 86 c0.7 4.5 3.5 7.3 8 8 c-4.5 0.7 -7.3 3.5 -8 8 c-0.7 -4.5 -3.5 -7.3 -8 -8 c4.5 -0.7 7.3 -3.5 8 -8 Z" {...line} strokeWidth={2.25} />
      </>
    ),
  },
  // 02 — assistants: two chat bubbles
  "ai-assistenten": {
    tint: "var(--tint-lavender)",
    body: (
      <>
        <path d="M24 34 h52 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-30 l-12 10 v-10 h-10 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8 z" {...line} />
        <path d="M56 80 h40 a8 8 0 0 0 8 -8 v-18 a8 8 0 0 0 -8 -8 h-4" {...blue} />
        <path d="M92 80 l10 10 v-10" {...blue} />
        <path d="M34 48 h32 M34 58 h20" {...soft} />
      </>
    ),
  },
  // 03 — SEO + GEO: magnifier over an answer card
  "seo-geo-ai-search": {
    tint: "var(--tint-mint)",
    body: (
      <>
        <rect x="22" y="30" width="84" height="68" rx="12" {...line} />
        <path d="M36 50 h40 M36 62 h52 M36 74 h28" {...soft} />
        <circle cx="86" cy="80" r="14" {...blue} fill="var(--bg-elevated)" />
        <path d="M96 90 l12 12" {...blue} strokeWidth={3} />
      </>
    ),
  },
  // 04 — marketing: rising bars with a target
  "ai-marketing": {
    tint: "var(--tint-peach)",
    body: (
      <>
        <path d="M30 98 v-22 M52 98 v-38 M74 98 v-54" {...line} strokeWidth={6} />
        <path d="M22 98 h84" {...soft} />
        <circle cx="98" cy="36" r="12" {...blue} />
        <circle cx="98" cy="36" r="4" fill="var(--accent)" />
      </>
    ),
  },
  // 05 — content: a document with a pen
  "ai-content": {
    tint: "var(--tint-lemon)",
    body: (
      <>
        <path d="M34 22 h40 l18 18 v62 a6 6 0 0 1 -6 6 h-52 a6 6 0 0 1 -6 -6 v-74 a6 6 0 0 1 6 -6 z" {...line} />
        <path d="M74 22 v18 h18" {...line} />
        <path d="M44 58 h40 M44 70 h40 M44 82 h24" {...soft} />
        <path d="M86 70 l16 16 -4 10 -10 -4 -16 -16 z" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth={2} strokeLinejoin="round" />
      </>
    ),
  },
  // 06 — automation: three nodes on a wire, one active
  "ai-automatiseren": {
    tint: "var(--tint-sky)",
    body: (
      <>
        <path d="M24 64 h80" {...soft} />
        <rect x="18" y="50" width="28" height="28" rx="8" {...line} fill="var(--bg-elevated)" />
        <rect x="50" y="50" width="28" height="28" rx="8" fill="var(--accent)" stroke="var(--accent)" strokeWidth={2.5} />
        <rect x="82" y="50" width="28" height="28" rx="8" {...line} fill="var(--bg-elevated)" />
        <path d="M58 64 l5 5 l9 -10" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M64 50 v-14 M64 78 v14" {...soft} />
      </>
    ),
  },
  // 07 — building: a browser window with blocks
  "bouwen-met-ai": {
    tint: "var(--tint-lavender)",
    body: (
      <>
        <rect x="18" y="24" width="92" height="80" rx="10" {...line} />
        <path d="M18 42 H110" {...line} />
        <circle cx="30" cy="33" r="2.5" fill="currentColor" />
        <circle cx="39" cy="33" r="2.5" fill="currentColor" />
        <rect x="28" y="52" width="24" height="42" rx="5" fill="var(--accent)" stroke="none" />
        <rect x="60" y="52" width="40" height="18" rx="5" {...soft} />
        <rect x="60" y="76" width="40" height="18" rx="5" {...soft} />
      </>
    ),
  },
  // 08 — customer contact: a headset
  "ai-klantcontact": {
    tint: "var(--tint-rose)",
    body: (
      <>
        <path d="M30 76 v-14 a34 34 0 0 1 68 0 v14" {...line} />
        <rect x="24" y="68" width="18" height="26" rx="7" {...line} fill="var(--bg-elevated)" />
        <rect x="86" y="68" width="18" height="26" rx="7" fill="var(--accent)" stroke="var(--accent)" strokeWidth={2.5} />
        <path d="M98 94 v4 a8 8 0 0 1 -8 8 h-14" {...blue} />
        <circle cx="72" cy="106" r="4" fill="var(--accent)" />
      </>
    ),
  },
  // 09 — operating system: a system of four parts around a core
  "ai-operating-system": {
    tint: "var(--tint-mint)",
    body: (
      <>
        <rect x="22" y="22" width="36" height="36" rx="9" {...line} />
        <rect x="70" y="22" width="36" height="36" rx="9" {...line} />
        <rect x="22" y="70" width="36" height="36" rx="9" {...line} />
        <rect x="70" y="70" width="36" height="36" rx="9" {...line} />
        <circle cx="64" cy="64" r="11" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth={4} />
      </>
    ),
  },
};

export function CourseVisual({ slug, className, title }: Props) {
  const v = visuals[slug] ?? visuals["ai-voor-ondernemers"];
  return (
    <svg viewBox="0 0 128 128" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} className={cn("rounded-xl text-fg", className)}>
      <rect width="128" height="128" rx="20" fill={v.tint} />
      {v.body}
    </svg>
  );
}
