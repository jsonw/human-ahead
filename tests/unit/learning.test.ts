import { describe, expect, it } from "vitest";
import { levelInfo, nextLesson, percentDone, streakFrom, weekLessons } from "@/lib/learning";
import { courses, flatLessons } from "@/content/courses";

const course = courses[0];
const day = (offset: number) => new Date(Date.now() - offset * 86_400_000).toISOString().slice(0, 10);

describe("progress helpers", () => {
  it("percentDone rounds and never exceeds 100", () => {
    const all = new Set(flatLessons(course).map((l) => l.slug));
    expect(percentDone(course, new Set())).toBe(0);
    expect(percentDone(course, all)).toBe(100);
    const half = new Set([...all].slice(0, Math.ceil(all.size / 2)));
    expect(percentDone(course, half)).toBeGreaterThan(0);
    expect(percentDone(course, half)).toBeLessThanOrEqual(100);
  });
  it("nextLesson returns the first unfinished lesson in order", () => {
    const flat = flatLessons(course);
    expect(nextLesson(course, new Set())?.slug).toBe(flat[0].slug);
    expect(nextLesson(course, new Set([flat[0].slug]))?.slug).toBe(flat[1].slug);
    expect(nextLesson(course, new Set(flat.map((l) => l.slug)))).toBeNull();
  });
  it("levels follow the XP thresholds", () => {
    expect(levelInfo(0).current.name).toBe("Starter");
    expect(levelInfo(1840).current.name).toBe("Bouwer");
    expect(levelInfo(1840).next?.name).toBe("Uitvoerder");
    expect(levelInfo(8000).current.name).toBe("Expert");
    expect(levelInfo(8000).next).toBeNull();
  });
  it("streak counts consecutive days ending today or yesterday", () => {
    const a = new Map<string, number>([[day(0), 1], [day(1), 2], [day(2), 1], [day(5), 1]]);
    expect(streakFrom(a)).toBe(3);
    expect(streakFrom(new Map([[day(3), 1]]))).toBe(0);
  });
  it("weekLessons sums only the current week", () => {
    const a = new Map<string, number>([[day(0), 2], [day(20), 5]]);
    expect(weekLessons(a)).toBeGreaterThanOrEqual(2);
    expect(weekLessons(a)).toBeLessThan(7);
  });
});
