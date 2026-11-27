import { describe, expect, it } from "vitest";
import { credentials, earnedCredentials, getCredential, linkedInAddUrl, progressToward } from "@/content/credentials";
import { flatLessons, getCourse } from "@/content/courses";
import { stepGuideItems } from "@/engine/guide";
import { allScenes } from "@/content/scenes";

const course = getCourse("ai-voor-ondernemers")!;
const allLessons = new Set(flatLessons(course).map((l) => l.slug));
const quizzes = course.modules.filter((m) => m.quiz?.some((q) => q.kind !== "reflection")).map((m) => `${course.slug}/${m.slug}`);

describe("credentials", () => {
  it("heeft per cursus drie soorten en per leerroute één, met unieke ids", () => {
    const ids = credentials.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(getCredential(course.slug, "completion")).toBeTruthy();
    expect(getCredential(course.slug, "assessed")).toBeTruthy();
    expect(getCredential(course.slug, "project")?.available).toBe(false);
  });

  it("geeft geen bewijs voor alleen lessen bekijken als er een toets voor nodig is", () => {
    const p = { done: new Map([[course.slug, allLessons]]), passedQuizzes: new Set<string>() };
    const earned = earnedCredentials(p).map((c) => c.id);
    expect(earned).toContain(`${course.slug}:completion`);
    expect(earned).not.toContain(`${course.slug}:assessed`);
  });

  it("geeft 'Kennis getoetst' pas met alle lessen én alle modulequizzen", () => {
    const some = { done: new Map([[course.slug, allLessons]]), passedQuizzes: new Set(quizzes.slice(0, -1)) };
    expect(earnedCredentials(some).map((c) => c.id)).not.toContain(`${course.slug}:assessed`);
    const all = { done: new Map([[course.slug, allLessons]]), passedQuizzes: new Set(quizzes) };
    expect(earnedCredentials(all).map((c) => c.id)).toContain(`${course.slug}:assessed`);
  });

  it("reikt nooit een projectbewijs uit zonder beoordeling", () => {
    const all = { done: new Map([[course.slug, allLessons]]), passedQuizzes: new Set(quizzes) };
    expect(earnedCredentials(all).some((c) => c.kind === "project")).toBe(false);
    expect(progressToward(getCredential(course.slug, "project")!, all).met).toBe(false);
  });

  it("bouwt een LinkedIn-link met de verificatie-URL en zonder persoonsgegevens", () => {
    const url = new URL(linkedInAddUrl({ name: "Kennis getoetst: AI voor ondernemers", organizationName: "Human Ahead", issued: new Date("2026-11-16T00:00:00Z"), certUrl: "https://humanahead.nl/verify/abc", certId: "abc" }));
    expect(url.hostname).toBe("www.linkedin.com");
    expect(url.searchParams.get("startTask")).toBe("CERTIFICATION_NAME");
    expect(url.searchParams.get("certUrl")).toBe("https://humanahead.nl/verify/abc");
    expect(url.searchParams.get("issueMonth")).toBe("11");
    expect([...url.searchParams.keys()]).not.toContain("email");
  });
});

describe("kijkwijzer met objecten", () => {
  it("geeft per zin hooguit één object, en nooit twee keer hetzelfde nummer", () => {
    for (const s of allScenes) {
      s.steps.forEach((_, i) => {
        const items = stepGuideItems(s, i);
        const ids = items.map((g) => g.id).filter(Boolean);
        expect(new Set(ids).size, `${s.id}/${i}`).toBe(ids.length);
        for (const id of ids) expect(s.objects.some((o) => o.id === id), `${s.id}/${i}: ${id}`).toBe(true);
      });
    }
  });
});
