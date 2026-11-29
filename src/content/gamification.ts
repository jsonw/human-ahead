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
  { slug: "explorer", name: "Verkenner", minXp: 500 },
  { slug: "builder", name: "Bouwer", minXp: 1500 },
  { slug: "operator", name: "Uitvoerder", minXp: 3000 },
  { slug: "strategist", name: "Strateeg", minXp: 5000 },
  { slug: "ahead", name: "Expert", minXp: 8000 },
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
  { slug: "first-step", name: "Eerste stap", description: "Je eerste les afgerond.", rule: { kind: "first-lesson" } },
  { slug: "grounded", name: "Stevige basis", description: "AI voor ondernemers afgerond.", rule: { kind: "course-complete", course: "ai-voor-ondernemers" } },
  { slug: "prompted", name: "Goed gevraagd", description: "Werken met ChatGPT, Claude & AI-assistenten afgerond.", rule: { kind: "course-complete", course: "ai-assistenten" } },
  { slug: "visible", name: "Zichtbaar", description: "SEO + GEO afgerond.", rule: { kind: "course-complete", course: "seo-geo-ai-search" } },
  { slug: "growth-engine", name: "Groeimotor", description: "Marketing met AI afgerond.", rule: { kind: "course-complete", course: "ai-marketing" } },
  { slug: "creator", name: "Maker", description: "Content maken met AI afgerond.", rule: { kind: "course-complete", course: "ai-content" } },
  { slug: "automator", name: "Automatiseerder", description: "Automatiseren met AI afgerond.", rule: { kind: "course-complete", course: "ai-automatiseren" } },
  { slug: "builder", name: "Bouwer", description: "Bouwen met AI afgerond.", rule: { kind: "course-complete", course: "bouwen-met-ai" } },
  { slug: "customer-first", name: "Klant voorop", description: "AI voor klantcontact afgerond.", rule: { kind: "course-complete", course: "ai-klantcontact" } },
  { slug: "operator", name: "Regisseur", description: "AI organiseren in je bedrijf afgerond.", rule: { kind: "course-complete", course: "ai-operating-system" } },
  { slug: "human-ahead", name: "Alles afgerond", description: "Alle negen cursussen afgerond.", rule: { kind: "all-courses" } },
  { slug: "seven-day-learner", name: "Zeven dagen op rij", description: "Zeven dagen op rij geleerd.", rule: { kind: "streak-days", days: 7 } },
  { slug: "hundred-lessons", name: "Honderd lessen", description: "Honderd lessen afgerond.", rule: { kind: "lessons-count", count: 100 } },
  { slug: "founding-member", name: "Founding Member", description: "Lid vanaf het begin.", rule: { kind: "founding-member" } },
];

export function getBadge(slug: string) {
  return badges.find((b) => b.slug === slug);
}
