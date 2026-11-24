import type { MiniItem } from "@/engine/mini";

/**
 * Eén mini-scène per cursus: drie objecten uit de bibliotheek die zeggen
 * waar de cursus over gaat, in dezelfde taal als de lessen. Gebruikt op
 * cursuskaarten, in "Verdergaan" en bij "Hierna". Het actieve object is
 * wat je er bouwt.
 */
export const COURSE_MINI: Record<string, MiniItem[]> = {
  "ai-voor-ondernemers": [
    { kind: "owner", at: [0, 0] },
    { kind: "decision", at: [3.2, 0], active: true },
    { kind: "ai-model", at: [1.6, 3.2] },
  ],
  "ai-assistenten": [
    { kind: "user", at: [0, 0] },
    { kind: "prompt", at: [3, 0] },
    { kind: "assistant", at: [1.5, 3.2], active: true },
  ],
  "seo-geo-ai-search": [
    { kind: "browser", at: [0, 0], active: true },
    { kind: "retrieval", at: [3.2, 0] },
    { kind: "output", at: [1.6, 3.2] },
  ],
  "ai-marketing": [
    { kind: "customer", at: [0, 0] },
    { kind: "canvas", at: [3.2, 0], active: true },
    { kind: "report", at: [1.6, 3.2] },
  ],
  "ai-content": [
    { kind: "prompt", at: [0, 0] },
    { kind: "article", at: [3.2, 0], active: true },
    { kind: "image", at: [1.6, 3.2] },
  ],
  "ai-automatiseren": [
    { kind: "trigger", at: [0, 0] },
    { kind: "workflow", at: [3.6, 0], active: true },
    { kind: "email", at: [1.8, 3.2] },
  ],
  "bouwen-met-ai": [
    { kind: "browser", at: [0, 0], active: true },
    { kind: "api", at: [3.2, 0] },
    { kind: "database", at: [1.6, 3.2] },
  ],
  "ai-klantcontact": [
    { kind: "caller", at: [0, 0] },
    { kind: "kcc-agent", at: [3.2, 0], active: true },
    { kind: "knowledge-base", at: [1.6, 3.2] },
  ],
  "ai-operating-system": [
    { kind: "org", at: [0, 0] },
    { kind: "approval", at: [3.2, 0], active: true },
    { kind: "guardrail", at: [1.6, 3.2] },
  ],
};

export function courseMini(slug: string): MiniItem[] {
  return COURSE_MINI[slug] ?? COURSE_MINI["ai-voor-ondernemers"];
}

/** Lege staat: wat er nog niet is (vervaagd) en wat je ervoor doet. */
export const EMPTY_MINI: Record<"lessons" | "bookmarks" | "notes" | "tasks" | "data" | "search" | "certificates", MiniItem[]> = {
  lessons: [
    { kind: "learner", at: [0, 0], active: true },
    { kind: "document", at: [3, 0], dim: true },
  ],
  bookmarks: [
    { kind: "folder", at: [0, 0], dim: true },
    { kind: "article", at: [3, 0], active: true },
  ],
  notes: [
    { kind: "document", at: [0, 0], dim: true },
    { kind: "learner", at: [3, 0], active: true },
  ],
  tasks: [
    { kind: "workflow", at: [0, 0], dim: true },
    { kind: "owner", at: [3.6, 0], active: true },
  ],
  data: [
    { kind: "monitor", at: [0, 0], dim: true },
    { kind: "browser", at: [3.2, 0], active: true },
  ],
  search: [
    { kind: "retrieval", at: [0, 0], active: true },
    { kind: "output", at: [3.2, 0], dim: true },
  ],
  certificates: [
    { kind: "approval", at: [0, 0], dim: true },
    { kind: "learner", at: [3.2, 0], active: true },
  ],
};
