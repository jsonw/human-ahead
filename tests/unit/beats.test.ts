import { describe, expect, it, test } from "vitest";
import { allScenes } from "@/content/scenes";
import { beatSchedule, readTime } from "@/engine/beats";
import { stepGuideItems } from "@/engine/guide";
import { endState, evaluate, eventsDuration, initialState } from "@/engine/timeline";

/**
 * Regie van de kijkwijzer (motion-and-focus-system.md, "Regie"). De klok wacht op het moment van
 * de volgende zin; ligt dat moment vóór de vorige zin, dan wacht hij op iets dat nooit komt. Dat
 * mag in geen enkele stap van geen enkele les gebeuren.
 */
describe("regie van de kijkwijzer", () => {
  test("leestijd tussen 2,2 en 6 seconden", () => {
    expect(readTime("Kort.")).toBe(2200);
    expect(readTime(Array(40).fill("woord").join(" "))).toBe(6000);
  });

  test("in elke stap lopen de momenten vooruit en vallen ze binnen de tijdlijn", () => {
    const problems: string[] = [];
    for (const sc of allScenes) {
      sc.steps.forEach((st, i) => {
        const items = st.guide ? st.guide.map((text, k) => ({ text, id: st.marks?.[k] || null })) : stepGuideItems(sc, i);
        const { at, hold } = beatSchedule(sc, st.timeline, items.map((g) => g.text), items.map((g) => g.id ?? ""));
        expect(hold.length).toBe(items.length);
        const end = eventsDuration(st.timeline);
        let prev = -1;
        at.forEach((t, k) => {
          if (t === null) return;
          if (t < prev) problems.push(`${sc.id} › ${st.id}: zin ${k + 1} begint vóór zin ${k}`);
          if (t > end) problems.push(`${sc.id} › ${st.id}: zin ${k + 1} begint na het einde van de tijdlijn`);
          prev = t;
        });
      });
    }
    expect(problems, problems.slice(0, 20).join("\n")).toEqual([]);
  });
});

describe("leermomenten op het podium (pace user)", () => {
  const scenes = allScenes.filter((s) => s.pace === "user");
  it("er is minstens één referentieles", () => expect(scenes.length).toBeGreaterThan(0));
  it("elk moment begint ná het vorige en zijn object staat in beeld als het moment wacht", () => {
    for (const sc of scenes) {
      sc.steps.forEach((st, i) => {
        const story = st.story ?? [];
        if (!story.length) return;
        const base = i === 0 ? initialState(sc) : endState(sc, i - 1);
        story.forEach((b, k) => {
          expect(typeof b.t, `${sc.id} stap ${i + 1} moment ${k + 1}: geen begintijd`).toBe("number");
          if (k > 0) expect(b.t!, `${sc.id} stap ${i + 1} moment ${k + 1} begint vóór het vorige`).toBeGreaterThanOrEqual(story[k - 1].t!);
          // Het rustpunt van dit moment: het begin van het volgende (of het einde van de stap).
          const rest = story[k + 1]?.t ?? Number.POSITIVE_INFINITY;
          if (b.at) expect(evaluate(sc, i, base, rest).objects[b.at].opacity, `${sc.id} stap ${i + 1} moment ${k + 1}: ${b.at} niet in beeld`).toBeGreaterThan(0.5);
        });
      });
    }
  });
});
