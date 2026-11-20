/**
 * Structurele contentaudit over alle lessen en artikelen.
 *
 * Meet wat meetbaar is — leerdoel aanwezig, samenvatting, kennischeck,
 * omvang, zinslengte, lange alinea's, componenten, verwijzingen naar de
 * volgende les, dubbele definities — en schrijft docs/learning/content-audit.md.
 * De inhoudelijke beoordeling (juistheid, didactiek) staat in hetzelfde
 * document als handmatige notities; dit script levert de feiten eronder.
 * Draai: npx tsx scripts/content-audit.ts
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { publishedCourses } from "../src/content/courses";
import { glossary } from "../src/content/glossary";

const root = path.resolve(__dirname, "..");

type Row = {
  course: string; lesson: string; title: string; kind: string; minutes: number; words: number; sentences: number; avgSentence: number;
  longParas: number; hasObjectives: boolean; hasSummary: boolean; hasCheck: boolean; hasExample: boolean; visuals: number; nextRef: string | null; nextOk: boolean | null; defs: string[]; flags: string[];
};

const allTitles = new Set([...publishedCourses.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => l.title))), ...publishedCourses.map((c) => c.title), ...publishedCourses.flatMap((c) => c.modules.map((m) => m.title))]);
const rows: Row[] = [];
const defCounts = new Map<string, string[]>();

for (const c of publishedCourses) {
  for (const m of c.modules) {
    for (const l of m.lessons) {
      const file = path.join(root, "src/content/lessons", c.slug, `${l.slug}.mdx`);
      if (!existsSync(file)) continue;
      const raw = readFileSync(file, "utf8");
      const prose = raw.replace(/<[^>]+>/g, " ").replace(/\{[^}]*\}/g, " ");
      const wordsArr = prose.split(/\s+/).filter(Boolean);
      const words = wordsArr.length;
      const sentences = (prose.match(/[.!?](\s|$)/g) ?? []).length || 1;
      const paras = raw.split(/\n\s*\n/).filter((p) => !p.trim().startsWith("<") && !p.trim().startsWith("#") && !p.trim().startsWith("-") && !/^\d+\./.test(p.trim()));
      const longParas = paras.filter((p) => p.split(/\s+/).length > 110).length;
      const visuals = (raw.match(/<(ConceptDiagram|WorkflowMap|AutomationMap|BeforeAfter|DecisionMatrix|ComparisonCards|MetricExplainer|ExampleComparison)\b/g) ?? []).length;
      const defs = [...raw.matchAll(/<Definition term="([^"]+)"/g)].map((x) => x[1]);
      for (const d of defs) defCounts.set(d, [...(defCounts.get(d) ?? []), `${c.slug}/${l.slug}`]);
      const nextSection = raw.split(/^## Volgende les/m)[1] ?? "";
      const nextRef = nextSection.match(/\*\*([^*]+)\*\*/)?.[1]?.trim() ?? null;
      const nextOk = nextRef ? allTitles.has(nextRef) || [...allTitles].some((t) => t.toLowerCase() === nextRef.toLowerCase()) : null;
      const flags: string[] = [];
      const hasObjectives = /^## Wat je leert/m.test(raw) || /^## Wat je maakt/m.test(raw);
      const hasSummary = /^## Samengevat/m.test(raw);
      const hasCheck = /^## Controleer jezelf/m.test(raw) || Boolean(m.quiz?.length);
      const hasExample = /<ExampleBusiness|^## Voorbeeld/m.test(raw);
      if (!hasObjectives) flags.push("geen leerdoel");
      if (!hasSummary) flags.push("geen samenvatting");
      if (!hasCheck) flags.push("geen kennischeck");
      if (!hasExample) flags.push("geen voorbeeld");
      if (words > 1500) flags.push(`lang (${words} woorden)`);
      if (longParas > 0) flags.push(`${longParas} lange alinea's`);
      if (visuals === 0 && l.kind !== "exercise" && l.kind !== "project") flags.push("geen visueel component");
      if (nextRef && nextOk === false) flags.push(`verwijzing naar onbekende les "${nextRef}"`);
      const avgSentence = Math.round(words / sentences);
      if (avgSentence > 22) flags.push(`lange zinnen (${avgSentence} w/zin)`);
      rows.push({ course: c.slug, lesson: l.slug, title: l.title, kind: l.kind, minutes: l.minutes, words, sentences, avgSentence, longParas, hasObjectives, hasSummary, hasCheck, hasExample, visuals, nextRef, nextOk, defs, flags });
    }
  }
}

const dupDefs = [...defCounts.entries()].filter(([, v]) => v.length > 1);
const glossaryTerms = new Set(glossary.map((g) => g.term.toLowerCase()));
const defsNotInGlossary = [...defCounts.keys()].filter((d) => !glossaryTerms.has(d.toLowerCase().replace(/\s*\(.*\)$/, "")));

const pct = (n: number) => `${Math.round((n / rows.length) * 100)}%`;
const total = rows.length;
const lines: string[] = [];
lines.push("# Contentaudit");
lines.push("");
lines.push(`Structureel deel gegenereerd door \`scripts/content-audit.ts\` op ${new Date().toISOString().slice(0, 10)} over ${total} lessen. Het inhoudelijke deel (juistheid, didactiek, relevantie) staat onderaan en is handmatig.`);
lines.push("");
lines.push("## Structuur in cijfers");
lines.push("");
lines.push("| Kenmerk | Lessen | Aandeel |");
lines.push("|---|---:|---:|");
lines.push(`| Leerdoel aanwezig (\"Wat je leert\" of \"Wat je maakt\") | ${rows.filter((r) => r.hasObjectives).length} | ${pct(rows.filter((r) => r.hasObjectives).length)} |`);
lines.push(`| Samenvatting aanwezig | ${rows.filter((r) => r.hasSummary).length} | ${pct(rows.filter((r) => r.hasSummary).length)} |`);
lines.push(`| Kennischeck (in les of modulequiz) | ${rows.filter((r) => r.hasCheck).length} | ${pct(rows.filter((r) => r.hasCheck).length)} |`);
lines.push(`| Voorbeeld uit een bedrijf | ${rows.filter((r) => r.hasExample).length} | ${pct(rows.filter((r) => r.hasExample).length)} |`);
lines.push(`| Minstens één visueel component | ${rows.filter((r) => r.visuals > 0).length} | ${pct(rows.filter((r) => r.visuals > 0).length)} |`);
lines.push(`| Geanimeerde scène | ${publishedCourses.flatMap((c) => c.modules.flatMap((m) => m.lessons)).filter((l) => l.scene).length} | ${pct(publishedCourses.flatMap((c) => c.modules.flatMap((m) => m.lessons)).filter((l) => l.scene).length)} |`);
lines.push(`| Langer dan 1.500 woorden | ${rows.filter((r) => r.words > 1500).length} | ${pct(rows.filter((r) => r.words > 1500).length)} |`);
lines.push(`| Met alinea's boven 110 woorden | ${rows.filter((r) => r.longParas > 0).length} | ${pct(rows.filter((r) => r.longParas > 0).length)} |`);
lines.push(`| Gemiddelde zinslengte boven 22 woorden | ${rows.filter((r) => r.avgSentence > 22).length} | ${pct(rows.filter((r) => r.avgSentence > 22).length)} |`);
lines.push(`| Verwijzing \"Volgende les\" naar onbekende titel | ${rows.filter((r) => r.nextOk === false).length} | ${pct(rows.filter((r) => r.nextOk === false).length)} |`);
lines.push("");
const avgWords = Math.round(rows.reduce((n, r) => n + r.words, 0) / total);
const avgSent = Math.round(rows.reduce((n, r) => n + r.avgSentence, 0) / total);
lines.push(`Gemiddeld ${avgWords} woorden per les, ${avgSent} woorden per zin. Lestekst is daarmee de dominante drager: een les van ${avgWords} woorden kost bij 200 woorden per minuut ruim vijf minuten lezen vóór er iets te zien is.`);
lines.push("");
lines.push("## Definities");
lines.push("");
lines.push(`${defCounts.size} begrippen gedefinieerd met \`<Definition>\`; ${dupDefs.length} daarvan op meer dan één plek:`);
for (const [d, where] of dupDefs) lines.push(`- **${d}** in ${where.join(", ")}`);
lines.push("");
lines.push(`${defsNotInGlossary.length} gedefinieerde begrippen ontbreken in de glossary: ${defsNotInGlossary.map((d) => `*${d}*`).join(", ") || "—"}.`);
lines.push("");
lines.push("## Per cursus");
lines.push("");
for (const c of publishedCourses) {
  const rs = rows.filter((r) => r.course === c.slug);
  lines.push(`### ${c.title}`);
  lines.push("");
  lines.push(`${rs.length} lessen · gemiddeld ${Math.round(rs.reduce((n, r) => n + r.words, 0) / rs.length)} woorden · ${rs.filter((r) => r.visuals > 0).length} met visueel component · ${rs.filter((r) => r.flags.length === 0).length} zonder signalen`);
  lines.push("");
  lines.push("| Les | Soort | Woorden | w/zin | Visuals | Signalen |");
  lines.push("|---|---|---:|---:|---:|---|");
  for (const r of rs) lines.push(`| ${r.title} | ${r.kind} | ${r.words} | ${r.avgSentence} | ${r.visuals} | ${r.flags.join("; ") || "—"} |`);
  lines.push("");
}
mkdirSync(path.join(root, "docs/learning"), { recursive: true });
const manualPath = path.join(root, "docs/learning/content-audit.manual.md");
const manual = existsSync(manualPath) ? readFileSync(manualPath, "utf8") : "";
writeFileSync(path.join(root, "docs/learning/content-audit.md"), lines.join("\n") + "\n" + manual);
console.log(`audit: ${total} lessen, ${rows.filter((r) => r.flags.length).length} met signalen, ${dupDefs.length} dubbele definities, gemiddeld ${avgWords} woorden`);
