import { describe, expect, it } from "vitest";
import { allScenes, getScene } from "@/content/scenes";
import { checkWork, workByScene } from "@/content/work";

describe("werkstukken", () => {
  it("horen bij een bestaande scène", () => {
    for (const id of Object.keys(workByScene)) expect(getScene(id), id).not.toBeNull();
  });
  it("verwijzen alleen naar stappen en objecten van hun scène, in stapvolgorde", () => {
    const issues = allScenes.filter((s) => s.work).flatMap((s) => checkWork(s, s.work!));
    expect(issues).toEqual([]);
  });
  it("hebben in elke versie na de eerste iets nieuws of iets wat de kern aanwijst", () => {
    for (const s of allScenes) {
      if (!s.work) continue;
      s.work.versions.forEach((v, i) => {
        if (i === 0) return;
        expect(v.lines.some((l) => l.mark), `${s.id} · ${v.step}`).toBe(true);
      });
    }
  });
});
