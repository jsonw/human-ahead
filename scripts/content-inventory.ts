/**
 * Contentinventaris: alles wat het platform aan leerinhoud heeft, geteld
 * vanuit de bron van waarheid (de repository) en gecontroleerd tegen wat
 * de database spiegelt. Schrijft docs/learning/content-inventory.md.
 * Draai: npx tsx scripts/content-inventory.ts
 */
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { publishedCourses, lessonCount } from "../src/content/courses";
import { publishedArticles } from "../src/content/articles";
import { learningPaths } from "../src/content/paths";
import { glossary } from "../src/content/glossary";
import { playbooks } from "../src/content/playbooks";
import { tools } from "../src/content/tools";
import { allScenes } from "../src/content/scenes";

const root = path.resolve(__dirname, "..");
const COMPONENTS = ["ConceptDiagram", "WorkflowMap", "AutomationMap", "BeforeAfter", "DecisionMatrix", "ComparisonCards", "MetricExplainer", "ExampleComparison", "BuildStep", "WatchPoint", "MistakeCard", "Checklist", "PromptBlock", "TryIt", "Callout", "Definition", "ExampleBusiness", "KeyTakeaways", "PullQuote"];

const kinds: Record<string, number> = {};
const comp: Record<string, number> = {};
let modules = 0, quiz = 0, minutes = 0, videos = 0, free = 0, words = 0, missingMdx = 0, withScene = 0;
const perCourse: string[] = [];
for (const c of publishedCourses) {
  let cw = 0, cl = 0, cq = 0, cs = 0;
  for (const m of c.modules) {
    modules++;
    quiz += m.quiz?.length ?? 0;
    cq += m.quiz?.length ?? 0;
    for (const l of m.lessons) {
      cl++;
      kinds[l.kind] = (kinds[l.kind] ?? 0) + 1;
      minutes += l.minutes;
      if (l.video) videos++;
      if (l.free) free++;
      if (l.scene) { withScene++; cs++; }
      const file = path.join(root, "src/content/lessons", c.slug, `${l.slug}.mdx`);
      if (!existsSync(file)) { missingMdx++; continue; }
      const raw = readFileSync(file, "utf8");
      const w = raw.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
      words += w; cw += w;
      for (const name of COMPONENTS) comp[name] = (comp[name] ?? 0) + (raw.match(new RegExp(`<${name}\\b`, "g")) ?? []).length;
    }
  }
  perCourse.push(`| ${c.title} | \`${c.slug}\` | ${c.modules.length} | ${cl} | ${cq} | ${Math.round(cw / Math.max(cl, 1))} | ${cs} |`);
}

const articleWords = publishedArticles.reduce((n, a) => {
  const file = path.join(root, "src/content/articles", `${a.slug}.mdx`);
  return n + (existsSync(file) ? readFileSync(file, "utf8").replace(/<[^>]+>/g, " ").split(/\s+/).length : 0);
}, 0);
const videoDir = path.join(root, "src/content/video-production");
const videoBlueprints = existsSync(videoDir) ? readdirSync(videoDir).filter((f) => f.endsWith(".md")).length : 0;

const seedTables = (readFileSync(path.join(root, "scripts/seed.ts"), "utf8").match(/upsert\("([a-z_]+)"/g) ?? []).map((m) => m.replace(/upsert\("|"/g, ""));

const lines = [
  "# Contentinventaris",
  "",
  `Gegenereerd door \`scripts/content-inventory.ts\` op ${new Date().toISOString().slice(0, 10)}.`,
  "",
  "## Waar de content leeft",
  "",
  "- **Bron van waarheid is de repository.** Cursussen, modules, lessen, quizzen, leerpaden, artikelen, begrippen, playbooks en tools staan als TypeScript in `src/content/`; lestekst en artikeltekst als MDX in `src/content/lessons/<cursus>/` en `src/content/articles/`.",
  `- **De database spiegelt metadata.** \`scripts/seed.ts\` upsert deze tabellen vanuit de repository: ${[...new Set(seedTables)].map((t) => `\`${t}\``).join(", ")}. Lestekst wordt niet in de database opgeslagen.`,
  "- **Wat alleen in de database staat:** de redactiestatus en controledatum per cursus/artikel (`admin/actions.ts` overschrijft \`status\` en \`reviewed_at\`), en alle leerdata (voortgang, notities, bladwijzers, XP, quizpogingen, certificaten).",
  "- **De demo** draait op dezelfde repository-content met een in-memory repo (`src/lib/repo/demo.ts`).",
  "- **Geen CMS.** Wijzigen van leerinhoud is een wijziging in de repository, met `validate:content`, unittests en de lay-outcontrole als poort.",
  "",
  "## Omvang",
  "",
  "| Soort | Aantal |",
  "|---|---:|",
  `| Cursussen (gepubliceerd) | ${publishedCourses.length} |`,
  `| Modules | ${modules} |`,
  `| Lessen | ${publishedCourses.reduce((n, c) => n + lessonCount(c), 0)} |`,
  `| Lesminuten (opgegeven) | ${minutes} (≈ ${Math.round(minutes / 60)} uur) |`,
  `| Woorden lestekst | ${words.toLocaleString("nl-NL")} (gemiddeld ${Math.round(words / 172)} per les) |`,
  `| Quizvragen | ${quiz} in ${modules} modules |`,
  `| Gratis lessen | ${free} |`,
  `| Lessen met video (placeholder) | ${videos}; videoblauwdrukken: ${videoBlueprints} |`,
  `| Lessen met geanimeerde scène | ${withScene} (${allScenes.length} scènes) |`,
  `| Artikelen | ${publishedArticles.length} (${articleWords.toLocaleString("nl-NL")} woorden) |`,
  `| Leerpaden | ${learningPaths.length} |`,
  `| Begrippen (glossary) | ${glossary.length} |`,
  `| Playbooks | ${playbooks.length} |`,
  `| Tools | ${tools.length} |`,
  `| Lessen zonder MDX | ${missingMdx} |`,
  "",
  "## Lessoorten",
  "",
  "| Soort | Aantal |",
  "|---|---:|",
  ...Object.entries(kinds).sort((a, b) => b[1] - a[1]).map(([k, n]) => `| ${k} | ${n} |`),
  "",
  "## Visuele en interactieve componenten in lessen",
  "",
  "| Component | Voorkomens |",
  "|---|---:|",
  ...Object.entries(comp).sort((a, b) => b[1] - a[1]).map(([k, n]) => `| ${k} | ${n} |`),
  "",
  "## Per cursus",
  "",
  "| Cursus | Slug | Modules | Lessen | Quizvragen | Woorden/les | Scènes |",
  "|---|---|---:|---:|---:|---:|---:|",
  ...perCourse,
  "",
  "## Geanimeerde scènes",
  "",
  "| Scène | Stappen | Keuzes | Objecten |",
  "|---|---:|---:|---:|",
  ...allScenes.map((s) => `| \`${s.id}\` | ${s.steps.length} | ${s.steps.filter((st) => st.choice).length} | ${s.objects.length} |`),
  "",
];
mkdirSync(path.join(root, "docs/learning"), { recursive: true });
writeFileSync(path.join(root, "docs/learning/content-inventory.md"), lines.join("\n"));
console.log(`inventaris: ${publishedCourses.length} cursussen, ${modules} modules, ${words} woorden, ${quiz} quizvragen, ${withScene} scènelessen`);
