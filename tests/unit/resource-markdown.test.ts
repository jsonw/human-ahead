import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { inlineRuns, parseResource } from "@/lib/resource-markdown";
import { resourceFormats } from "@/content/resources";
import { publishedCourses } from "@/content/courses";

const dir = path.join(process.cwd(), "src/content/resources");

describe("materiaal", () => {
  it("leest koppen, afvinkvakjes, tabellen en invulregels", () => {
    const blocks = parseResource("# Titel\n\n## Kop\n\n- [ ] eerste\n- [x] tweede\n- los\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\nNaam: ______");
    expect(blocks.map((b) => b.t)).toEqual(["h", "h", "ul", "table", "p"]);
    const ul = blocks[2];
    expect(ul.t === "ul" && ul.items.map((i) => i.check)).toEqual([false, true, null]);
    expect(inlineRuns("Naam: ______ en **vet**").map((r) => r.kind)).toEqual(["text", "fill", "text", "strong"]);
  });
  it("elke bron begint met een titel en elke checklist heeft afvinkvakjes, zodat afvinken in de app zin heeft", () => {
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".md"))) {
      expect(parseResource(readFileSync(path.join(dir, f), "utf8"))[0], f).toMatchObject({ t: "h", level: 1 });
    }
    const checklists = publishedCourses.flatMap((c) => c.resources).filter((r) => r.kind === "checklist" && r.file);
    expect(checklists.length).toBeGreaterThan(5);
    for (const r of checklists) {
      const boxes = parseResource(readFileSync(path.join(dir, r.file!), "utf8")).flatMap((b) => (b.t === "ul" ? b.items.filter((i) => i.check !== null) : []));
      expect(boxes.length, r.file).toBeGreaterThan(0);
    }
    expect(resourceFormats("checklist")[0]).toBe("app");
  });
});
