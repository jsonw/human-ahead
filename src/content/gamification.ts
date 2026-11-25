import type { Badge } from "@/content/types";

/**
 * XP, levels and badges. XP is written to an immutable ledger in Supabase
 * (xp_ledger) with a unique reason key per event, so repeating an action
 * never awards twice.
 */
export const XP = {
  lesson: 20,
  exercise: 40,
  module: 75,
  course: 400,
  project: 150,
  quizPass: 30,
  weekGoal: 50,
} as const;

export const levels = [
  { slug: "starter", name: "Starter", minXp: 0 },
  { slug: "explorer", name: "Explorer", minXp: 500 },
  { slug: "builder", name: "Builder", minXp: 1500 },
  { slug: "operator", name: "Operator", minXp: 3000 },
  { slug: "strategist", name: "Strategist", minXp: 5000 },
  { slug: "ahead", name: "Ahead", minXp: 8000 },
] as const;

export type LevelSlug = (typeof levels)[number]["slug"];

export type Level = (typeof levels)[number];

export function levelFor(xp: number) {
  let current: Level = levels[0];
  for (const level of levels) if (xp >= level.minXp) current = level;
  const next = levels.find((l) => l.minXp > current.minXp) ?? null;
  const progress = next ? Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100) : 100;
  return { current, next, progress };
}

export const badges: Badge[] = [
  { slug: "first-step", name: "First Step", description: "Je eerste les afgerond.", rule: { kind: "first-lesson" } },
  { slug: "grounded", name: "Grounded", description: "AI voor ondernemers afgerond.", rule: { kind: "course-complete", course: "ai-voor-ondernemers" } },
  { slug: "prompted", name: "Prompted", description: "Werken met ChatGPT, Claude & AI-assistenten afgerond.", rule: { kind: "course-complete", course: "ai-assistenten" } },
  { slug: "visible", name: "Visible", description: "SEO + GEO afgerond.", rule: { kind: "course-complete", course: "seo-geo-ai-search" } },
  { slug: "growth-engine", name: "Growth Engine", description: "AI Marketing afgerond.", rule: { kind: "course-complete", course: "ai-marketing" } },
  { slug: "creator", name: "Creator", description: "AI Content Engine afgerond.", rule: { kind: "course-complete", course: "ai-content" } },
  { slug: "automator", name: "Automator", description: "Automatiseren met AI afgerond.", rule: { kind: "course-complete", course: "ai-automatiseren" } },
  { slug: "builder", name: "Builder", description: "Bouwen met AI afgerond.", rule: { kind: "course-complete", course: "bouwen-met-ai" } },
  { slug: "customer-first", name: "Customer First", description: "AI voor klantcontact afgerond.", rule: { kind: "course-complete", course: "ai-klantcontact" } },
  { slug: "operator", name: "Operator", description: "AI Operating System afgerond.", rule: { kind: "course-complete", course: "ai-operating-system" } },
  { slug: "human-ahead", name: "Human Ahead", description: "Alle negen cursussen afgerond.", rule: { kind: "all-courses" } },
  { slug: "seven-day-learner", name: "7 Day Learner", description: "Zeven dagen op rij geleerd.", rule: { kind: "streak-days", days: 7 } },
  { slug: "hundred-lessons", name: "100 Lessons", description: "Honderd lessen afgerond.", rule: { kind: "lessons-count", count: 100 } },
  { slug: "founding-member", name: "Founding Member", description: "Vanaf het begin bij Human Ahead.", rule: { kind: "founding-member" } },
];

export function getBadge(slug: string) {
  return badges.find((b) => b.slug === slug);
}
