/**
 * Inventaris van de lesvorm: per les hoeveel stappen er zijn en welke onderdelen van de nieuwe
 * lesvorm (visual-is-the-lesson.md) er staan: opening, lead/takeaway, leermomenten, oefeningen,
 * controlevragen en bronnen. Een telling, geen kwaliteitsoordeel.
 * Schrijft docs/human-ahead/content-inventory.md. Draai: npx tsx scripts/lesson-form-inventory.ts
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { publishedCourses } from "../src/content/courses";
import { getScene } from "../src/content/scenes";

const root = path.resolve(__dirname, "..");
const date = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
const tot = { lessons: 0, withScene: 0, steps: 0, lead: 0, takeaway: 0, storySteps: 0, beats: 0, practice: 0, checks: 0, sources: 0, openings: 0, explainFull: 0, explain: 0 };
const body: string[] = [];
for (const c of publishedCourses) {
  body.push(`## ${c.title}`, "", "| Les | Scène | Stappen | Opening | `lead` / `takeaway` | Leermomenten (stappen · momenten) | Oefening | Controlevraag | Bronnen |", "|---|---|---|---|---|---|---|---|---|");
  for (const m of c.modules) for (const l of m.lessons) {
    tot.lessons++;
    const sc = getScene(l.scene);
    if (!sc) { body.push(`| ${l.title} | geen | | | | | | | |`); continue; }
    tot.withScene++;
    const steps = sc.steps;
    const n = steps.length;
    const lead = steps.filter((s) => s.lead).length;
    const take = steps.filter((s) => s.takeaway).length;
    const story = steps.filter((s) => s.story?.length);
    const beats = story.reduce((a, s) => a + (s.story?.length ?? 0), 0);
    const practice = steps.filter((s) => s.practice).length;
    const checks = steps.filter((s) => s.choice).length;
    const sources = sc.sources?.length ?? 0;
    for (const s of steps) if (!s.practice && !s.choice) { tot.explain++; if (s.lead && s.takeaway && s.story?.length) tot.explainFull++; }
    Object.assign(tot, { steps: tot.steps + n, lead: tot.lead + lead, takeaway: tot.takeaway + take, storySteps: tot.storySteps + story.length, beats: tot.beats + beats, practice: tot.practice + practice, checks: tot.checks + checks, sources: tot.sources + (sources ? 1 : 0), openings: tot.openings + (sc.opening ? 1 : 0) });
    body.push(`| ${l.title} | \`${sc.id}\` | ${n} | ${sc.opening ? "ja" : "afgeleid"} | ${lead}/${n} · ${take}/${n} | ${story.length}/${n} · ${beats} | ${practice} | ${checks} | ${sources} |`);
  }
  body.push("");
}
const head = [
  "# Inhoudsinventaris van de Academy",
  "",
  `Gegenereerd op ${date} door \`scripts/lesson-form-inventory.ts\` uit de scènes (\`src/content/scenes\`) en de cursussen (\`src/content/courses\`). Dit is een telling, geen kwaliteitsoordeel; het inhoudelijke oordeel van de referentieles staat in \`tool-first-bronnen.md\`.`,
  "",
  "- **Opening**: *ja* = een eigen opening (`scene.opening`); *afgeleid* = de speler maakt hem uit de samenvatting van de les.",
  "- **`lead` / `takeaway`**: wat je gaat zien en wat je meeneemt.",
  "- **Leermomenten**: stappen die als reeks momenten op het podium verteld worden (`story`), en het totaal aantal momenten.",
  "",
  `**Totaal:** ${tot.lessons} lessen, ${tot.withScene} met een scène, ${tot.steps} stappen. Eigen opening in ${tot.openings} scènes. Leermomenten in ${tot.storySteps} stappen (${tot.beats} momenten); \`lead\` in ${tot.lead} stappen, \`takeaway\` in ${tot.takeaway}. Uitlegstappen met lead, takeaway en momenten: ${tot.explainFull} van ${tot.explain}. ${tot.practice} oefeningen, ${tot.checks} controlevragen, ${tot.sources} scènes met bronnen.`,
  "",
];
writeFileSync(path.join(root, "docs/human-ahead/content-inventory.md"), [...head, ...body].join("\n"));
console.log(JSON.stringify(tot));
