import { cn } from "@/lib/utils";

/**
 * Badge graphics in the Human Ahead system: a rounded tile with a simple
 * geometric mark per badge. Drawn in SVG so they stay crisp and themeable.
 */
const marks: Record<string, React.ReactNode> = {
  "first-step": <path d="M10 22 L16 10 L22 22" strokeLinecap="round" strokeLinejoin="round" />,
  grounded: <path d="M7 24 h18 M10 24 v-5 h12 v5 M13 19 v-5 h6 v5" strokeLinejoin="round" />,
  "growth-engine": <path d="M8 23 L14 17 L18 20 L24 11 M19 11 h5 v5" strokeLinecap="round" strokeLinejoin="round" />,
  operator: <><circle cx="16" cy="16" r="7" /><path d="M16 9 v-2 M16 25 v-2 M9 16 h-2 M25 16 h-2 M16 16 l4 -3" strokeLinecap="round" /></>,
  prompted: <path d="M9 12 h14 M9 16 h10 M9 20 h6" strokeLinecap="round" />,
  visible: <><circle cx="16" cy="16" r="5" /><path d="M4 16 Q16 4 28 16 Q16 28 4 16 Z" /></>,
  creator: <path d="M9 23 L20 12 L23 15 L12 26 L8 27 Z M18 14 L21 17" strokeLinejoin="round" />,
  automator: <><circle cx="11" cy="16" r="3" /><circle cx="21" cy="16" r="3" /><path d="M14 16 h4" /></>,
  builder: <path d="M8 24 h16 M10 24 V14 l6 -5 6 5 v10" strokeLinejoin="round" />,
  "customer-first": <path d="M16 25 C8 19 7 13 11 11 C14 10 16 13 16 13 C16 13 18 10 21 11 C25 13 24 19 16 25 Z" strokeLinejoin="round" />,
  "human-ahead": <><path d="M9 24 L16 8 L23 24" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 14 L25 16 L20 18" strokeLinecap="round" strokeLinejoin="round" /></>,
  "seven-day-learner": <><rect x="7" y="9" width="18" height="16" rx="2" /><path d="M7 14 h18 M12 7 v4 M20 7 v4" /></>,
  "hundred-lessons": <path d="M9 22 V11 M15 22 a3 3 0 1 0 0 -0.1 M23 22 a3 3 0 1 0 0 -0.1" strokeLinecap="round" />,
  "founding-member": <path d="M16 7 L18.5 13 L25 13.5 L20 17.5 L21.5 24 L16 20.5 L10.5 24 L12 17.5 L7 13.5 L13.5 13 Z" strokeLinejoin="round" />,
};

export function BadgeIcon({ slug, earned, size = 48 }: { slug: string; earned: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className={cn("shrink-0 rounded-lg", earned ? "text-accent-fg" : "text-fg-subtle")}>
      <rect width="32" height="32" rx="8" fill={earned ? "var(--accent)" : "var(--bg-muted)"} />
      <g fill="none" stroke="currentColor" strokeWidth="2">
        {marks[slug] ?? <circle cx="16" cy="16" r="6" />}
      </g>
    </svg>
  );
}
