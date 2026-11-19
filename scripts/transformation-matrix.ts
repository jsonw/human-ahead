/**
 * Visuele transformatiematrix.
 *
 * Leest alle gepubliceerde cursussen en lessen, kijkt in elke MDX welke
 * visuele componenten erin zitten, en deelt de les in bij het dominante
 * visualisatiepatroon. Schrijft docs/human-ahead/visual-transformation-matrix.md
 * en een JSON-bestand voor scripts. Draai: npx tsx scripts/transformation-matrix.ts
 *
 * De indeling is een heuristiek op basis van lessoort en gebruikte
 * componenten; de kolom "scène" geeft aan of er al een geanimeerde scène is.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { publishedCourses } from "../src/content/courses";
import { allScenes } from "../src/content/scenes";

type Pattern = "animated-process" | "system-architecture" | "interactive-comparison" | "interactive-simulation" | "decision-tree" | "practical-workflow" | "progressive-concept";

const PATTERN_LABEL: Record<Pattern, string> = {
  "animated-process": "Geanimeerd proces",
  "system-architecture": "Systeemarchitectuur",
  "interactive-comparison": "Interactieve vergelijking",
  "interactive-simulation": "Interactieve simulatie",
  "decision-tree": "Beslisboom",
  "practical-workflow": "Praktische workflow",
  "progressive-concept": "Stapsgewijze uitleg",
};

const COMPONENTS = ["ConceptDiagram", "WorkflowMap", "AutomationMap", "BeforeAfter", "DecisionMatrix", "ComparisonCards", "MetricExplainer", "ExampleComparison", "BuildStep", "WatchPoint", "MistakeCard", "Checklist", "PromptBlock", "TryIt", "Callout", "Definition"] as const;

const root = path.resolve(__dirname, "..");
const sceneByLesson = new Set(publishedCourses.flatMap((c) => c.modules.flatMap((m) => m.lessons.filter((l) => l.scene).map((l) => `${c.slug}/${l.slug}`))));
const sceneIds = new Set(allScenes.map((s) => s.id));

type Row = {
  course: string;
  courseTitle: string;
  module: string;
  lesson: string;
  title: string;
  kind: string;
  minutes: number;
  free: boolean;
  components: Record<string, number>;
  headings: string[];
  pattern: Pattern;
  rationale: string;
  scene: "ja" | "nee";
  priority: 1 | 2 | 3;
};

function classify(kind: string, c: Record<string, number>, course: string, title: string): { pattern: Pattern; rationale: string } {
  const has = (k: string) => (c[k] ?? 0) > 0;
  const t = title.toLowerCase();
  if (has("WorkflowMap") || has("AutomationMap")) return { pattern: "animated-process", rationale: "workflow-/automatiseringskaart: trigger → stappen → actie" };
  if (has("DecisionMatrix") || /kies|keuze|welk|wanneer wel|of niet|beslis/.test(t)) return { pattern: "decision-tree", rationale: "keuze tussen opties met gevolgen" };
  if (has("ComparisonCards") || has("ExampleComparison") || has("BeforeAfter") || /vergelijk|versus|naast elkaar|zwak en sterk/.test(t)) return { pattern: "interactive-comparison", rationale: "twee of meer varianten naast elkaar" };
  if (kind === "watch-me-build" || kind === "build-with-me" || kind === "exercise" || kind === "project" || has("BuildStep")) return { pattern: "practical-workflow", rationale: "hands-on: stappen die de lezer zelf uitvoert" };
  if (has("TryIt") && (has("PromptBlock") || kind === "quick-win")) return { pattern: "interactive-simulation", rationale: "de lezer probeert invoer en ziet het effect" };
  if (course === "bouwen-met-ai" || course === "ai-operating-system" || /architect|api|database|systeem|stack|infrastruct|integrat/.test(t)) return { pattern: "system-architecture", rationale: "onderdelen en hun verbindingen" };
  if (has("ConceptDiagram") && (c.ConceptDiagram ?? 0) >= 1 && /werkt|proces|van .* naar|flow|stroom|reis/.test(t)) return { pattern: "animated-process", rationale: "conceptdiagram met een stroom van links naar rechts" };
  return { pattern: "progressive-concept", rationale: "begrip dat laag voor laag wordt opgebouwd" };
}

const rows: Row[] = [];
for (const c of publishedCourses) {
  c.modules.forEach((m, mi) => {
    m.lessons.forEach((l, li) => {
      const file = path.join(root, "src/content/lessons", c.slug, `${l.slug}.mdx`);
      const raw = existsSync(file) ? readFileSync(file, "utf8") : "";
      const components: Record<string, number> = {};
      for (const name of COMPONENTS) {
        const n = (raw.match(new RegExp(`<${name}\\b`, "g")) ?? []).length;
        if (n) components[name] = n;
      }
      const headings = [...raw.matchAll(/^## (.+)$/gm)].map((x) => x[1].trim());
      const { pattern, rationale } = classify(l.kind, components, c.slug, l.title);
      const hasScene = Boolean(l.scene && sceneIds.has(l.scene)) || sceneByLesson.has(`${c.slug}/${l.slug}`);
      // Prioriteit: 1 = eerste les van een cursus of gratis (publiek zichtbaar); 2 = eerste les van een module; 3 = overig.
      const priority: 1 | 2 | 3 = (mi === 0 && li === 0) || l.free ? 1 : li === 0 ? 2 : 3;
      rows.push({ course: c.slug, courseTitle: c.title, module: m.title, lesson: l.slug, title: l.title, kind: l.kind, minutes: l.minutes, free: Boolean(l.free), components, headings, pattern, rationale, scene: hasScene ? "ja" : "nee", priority });
    });
  });
}

const byPattern = new Map<Pattern, Row[]>();
for (const r of rows) byPattern.set(r.pattern, [...(byPattern.get(r.pattern) ?? []), r]);

const lines: string[] = [];
lines.push("# Visuele transformatiematrix — alle lessen");
lines.push("");
lines.push(`Gegenereerd door \`scripts/transformation-matrix.ts\` op ${new Date().toISOString().slice(0, 10)}. ${rows.length} lessen in ${publishedCourses.length} cursussen. Niet met de hand bewerken; pas het script of de content aan.`);
lines.push("");
lines.push("## Samenvatting per patroon");
lines.push("");
lines.push("| Patroon | Lessen | Met scène | Prioriteit 1 | Typische bouwstenen |");
lines.push("|---|---:|---:|---:|---|");
const hints: Record<Pattern, string> = {
  "animated-process": "trigger, workflow, ai-model, action/app, result; `travel` langs de keten",
  "system-architecture": "app, api, ai-model, database, knowledge-base, security; verbindingen die één voor één tekenen",
  "interactive-comparison": "twee lanen met dezelfde objecten; `choices` wisselen de variant",
  "interactive-simulation": "human, chat, ai-model, approval; `choices` bepalen de uitkomst",
  "decision-tree": "decision-knopen; `choices` lichten een pad op",
  "practical-workflow": "document, spreadsheet, app, human; stappen als genummerde handelingen",
  "progressive-concept": "memory, document, knowledge-base; objecten komen laag voor laag binnen",
};
for (const p of Object.keys(PATTERN_LABEL) as Pattern[]) {
  const rs = byPattern.get(p) ?? [];
  lines.push(`| ${PATTERN_LABEL[p]} | ${rs.length} | ${rs.filter((r) => r.scene === "ja").length} | ${rs.filter((r) => r.priority === 1).length} | ${hints[p]} |`);
}
lines.push("");
lines.push("## Lessen");
lines.push("");
for (const c of publishedCourses) {
  lines.push(`### ${c.title} (\`${c.slug}\`)`);
  lines.push("");
  lines.push("| # | Les | Soort | Patroon | Bestaande visuals | Scène | Prio |");
  lines.push("|---:|---|---|---|---|:---:|:---:|");
  rows
    .filter((r) => r.course === c.slug)
    .forEach((r, i) => {
      const comps = Object.entries(r.components)
        .filter(([k]) => ["ConceptDiagram", "WorkflowMap", "AutomationMap", "BeforeAfter", "DecisionMatrix", "ComparisonCards", "MetricExplainer", "ExampleComparison", "BuildStep", "TryIt"].includes(k))
        .map(([k, n]) => (n > 1 ? `${k}×${n}` : k))
        .join(", ");
      lines.push(`| ${i + 1} | ${r.title}${r.free ? " (gratis)" : ""} | ${r.kind} | ${PATTERN_LABEL[r.pattern]} | ${comps || "—"} | ${r.scene} | ${r.priority} |`);
    });
  lines.push("");
}
lines.push("## Indelingsregels");
lines.push("");
lines.push("1. `WorkflowMap`/`AutomationMap` → geanimeerd proces.");
lines.push("2. `DecisionMatrix` of een keuzetitel → beslisboom.");
lines.push("3. `ComparisonCards`/`ExampleComparison`/`BeforeAfter` of een vergelijkingstitel → interactieve vergelijking.");
lines.push("4. Lessoort watch-me-build, build-with-me, exercise, project of `BuildStep` → praktische workflow.");
lines.push("5. `TryIt` met `PromptBlock` of quick-win → interactieve simulatie.");
lines.push("6. Cursus bouwen-met-ai of ai-operating-system, of een titel over architectuur/API/database/systeem → systeemarchitectuur.");
lines.push("7. `ConceptDiagram` met een stroomtitel → geanimeerd proces; anders → stapsgewijze uitleg.");
lines.push("");
lines.push("Prioriteit 1 = eerste les van een cursus of gratis les (publiek zichtbaar, meeste bereik); 2 = eerste les van een module; 3 = overige.");

const outDir = path.join(root, "docs/human-ahead");
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "visual-transformation-matrix.md"), lines.join("\n") + "\n");
writeFileSync(path.join(outDir, "visual-transformation-matrix.json"), JSON.stringify(rows, null, 1));
const summary = (Object.keys(PATTERN_LABEL) as Pattern[]).map((p) => `${PATTERN_LABEL[p]}: ${(byPattern.get(p) ?? []).length}`).join(" · ");
console.log(`${rows.length} lessen → ${summary}`);
console.log(`met scène: ${rows.filter((r) => r.scene === "ja").length} · prioriteit 1: ${rows.filter((r) => r.priority === 1).length}`);
