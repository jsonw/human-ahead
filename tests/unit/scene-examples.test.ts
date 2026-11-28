import { describe, expect, test } from "vitest";
import type { SceneDef, StepExample } from "@/engine/types";
import { endState } from "@/engine/timeline";

/**
 * Voorbeeldkaarten (docs/human-ahead/example-cards.md): per bronbestand heeft elke stap een
 * voorbeeld (behalve de samenvatting en stappen met een eigen kaart), elk object een uitleg, en
 * blijven de teksten kort. Per bestand een eigen test, zodat één bestand los te controleren is:
 *   npx vitest run tests/unit/scene-examples.test.ts -t "lessons/ai-marketing"
 */
const modules = import.meta.glob<Record<string, unknown>>("../../src/content/scenes/**/*.ts");
const files = Object.keys(modules)
  .filter((p) => !/\/(index|patterns)\.ts$/.test(p))
  .sort();

const isScene = (v: unknown): v is SceneDef => typeof v === "object" && v !== null && "steps" in v && "objects" in v;

function texts(ex: StepExample): string[] {
  switch (ex.kind) {
    case "chat":
      return ex.messages.flatMap((m) => [m.text, m.note ?? ""]);
    case "compare":
      return [...ex.a.lines, ...ex.b.lines];
    case "doc":
      return [...ex.lines, ex.note ?? ""];
    case "list":
      return ex.items.flatMap((i) => [i.text, i.note ?? ""]);
    case "table":
      return ex.rows.flat();
    case "note":
      return [];
  }
}

describe.each(files.map((f) => [f.replace(/^.*content\/scenes\//, "").replace(/\.ts$/, ""), f]))("voorbeeldkaarten %s", (_name, path) => {
  test("elke stap een voorbeeld, elk object een uitleg, korte teksten", async () => {
    const mod = await modules[path]();
    const scenes = Object.values(mod).filter(isScene);
    expect(scenes.length).toBeGreaterThan(0);
    const problems: string[] = [];
    for (const sc of scenes) {
      sc.steps.forEach((st, i) => {
        const where = `${sc.id} › ${st.id}`;
        if (st.badge === "samenvatting") {
          if (st.example) problems.push(`${where}: samenvatting heeft geen voorbeeld nodig (de speler toont de route)`);
          return;
        }
        if (st.exhibit || st.practice) return;
        // De les op het podium (pace "user"): het voorbeeld staat in de leermomenten zelf, en de
        // controlevraag staat op het podium. Dan geldt: elk moment kort, elk object bestaat.
        if (sc.pace === "user" && (st.story?.length || st.choice)) {
          for (const b of st.story ?? []) {
            if (b.say.length > 160) problems.push(`${where}: leermoment te lang (${b.say.length}): ${b.say.slice(0, 40)}…`);
            for (const l of b.lines ?? []) if (l.length > 120) problems.push(`${where}: regel in leermoment te lang (${l.length})`);
            for (const t of [b.say, ...(b.lines ?? [])]) if (t.includes("—")) problems.push(`${where}: gedachtestreepje in "${t.slice(0, 40)}…"`);
            if (b.at && (endState(sc, i).objects[b.at]?.opacity ?? 0) < 0.01) problems.push(`${where}: leermoment hoort bij ${b.at}, maar dat object is in deze stap niet in beeld`);
          }
          return;
        }
        const ex = st.example;
        if (!ex) {
          problems.push(`${where}: geen voorbeeld`);
          return;
        }
        if (ex.title.length > 80) problems.push(`${where}: titel te lang (${ex.title.length})`);
        if ((ex.takeaway ?? "").length > 170) problems.push(`${where}: takeaway te lang`);
        if (ex.kind === "chat" && ex.messages.length > 4) problems.push(`${where}: meer dan 4 berichten`);
        if (ex.kind === "list" && ex.items.length > 6) problems.push(`${where}: meer dan 6 items`);
        if (ex.kind === "table" && ex.rows.length > 6) problems.push(`${where}: meer dan 6 rijen`);
        for (const t of [ex.title, ex.takeaway ?? "", ...texts(ex)]) {
          if (t.length > 180) problems.push(`${where}: regel te lang (${t.length}): ${t.slice(0, 40)}…`);
          if (t.includes("—")) problems.push(`${where}: gedachtestreepje in "${t.slice(0, 40)}…"`);
        }
        if (ex.at) {
          const o = sc.objects.find((x) => x.id === ex.at);
          if (!o) problems.push(`${where}: voorbeeld hangt aan onbekend object ${ex.at}`);
          else if ((endState(sc, i).objects[ex.at]?.opacity ?? 0) < 0.01) problems.push(`${where}: voorbeeld hangt aan ${ex.at}, maar dat object is in deze stap niet in beeld`);
        }
      });
      for (const o of sc.objects) if (!o.about) problems.push(`${sc.id} › object ${o.id}: geen about`);
    }
    expect(problems, problems.join("\n")).toEqual([]);
  });
});
