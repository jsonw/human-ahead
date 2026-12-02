import { describe, expect, it } from "vitest";
import { flatLessons, publishedCourses } from "@/content/courses";
import { getScene } from "@/content/scenes";
import { quizForScene } from "@/content/quizzes";
import { LESSON_QUIZ_SIZE } from "@/content/quizzes/types";

/**
 * Afrondingsquiz per les (01-12-2026): elke les met een scène heeft precies zeven vragen (02-12-2026), elk met drie
 * opties en een geldig antwoord, uitleg, en zonder vet of gedachtestreepjes.
 */
describe("afrondingsquizzen", () => {
  const lessons = publishedCourses.flatMap((c) => flatLessons(c).filter((l) => l.scene && getScene(l.scene)).map((l) => ({ course: c.slug, lesson: l.slug, scene: l.scene! })));

  it("elke les met een scène heeft een quiz", () => {
    const missing = lessons.filter((l) => !quizForScene(l.scene)).map((l) => `${l.course}/${l.lesson} (${l.scene})`);
    expect(missing).toEqual([]);
  });

  it("zeven vragen, drie opties, een geldig antwoord en uitleg", () => {
    const issues: string[] = [];
    for (const l of lessons) {
      const q = quizForScene(l.scene);
      if (!q) continue;
      if (q.questions.length !== LESSON_QUIZ_SIZE) issues.push(`${l.scene}: ${q.questions.length} vragen`);
      // Het goede antwoord staat niet steeds op dezelfde plek.
      const perLetter = ["a", "b", "c"].map((x) => q.questions.filter((v) => v.answer === x).length);
      if (Math.max(...perLetter) > 4) issues.push(`${l.scene}: antwoorden te vaak op dezelfde letter (${perLetter.join("/")})`);
      const ids = new Set<string>();
      for (const v of q.questions) {
        if (ids.has(v.id)) issues.push(`${l.scene}: dubbel id ${v.id}`);
        ids.add(v.id);
        if (v.options.length !== 3) issues.push(`${l.scene}/${v.id}: ${v.options.length} opties`);
        if (!v.options.some((o) => o.id === v.answer)) issues.push(`${l.scene}/${v.id}: antwoord ${v.answer} bestaat niet`);
        if (v.why.trim().length < 20) issues.push(`${l.scene}/${v.id}: uitleg te kort`);
        for (const t of [v.prompt, v.why, ...v.options.map((o) => o.label)]) {
          if (t.includes("**")) issues.push(`${l.scene}/${v.id}: vet in quiztekst`);
          if (/[—–]/.test(t)) issues.push(`${l.scene}/${v.id}: gedachtestreepje`);
        }
      }
    }
    expect(issues).toEqual([]);
  });
});
