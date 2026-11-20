/**
 * Storyboards uit scènedata.
 *
 * Voor elke scène een document in docs/learning/lesson-storyboards/ met
 * leerdoel, objecten, stappen, keuzes, choreografie en toegankelijkheid,
 * geregenereerd uit de bron. Zo kan het storyboard niet afwijken van wat
 * er daadwerkelijk speelt. Draai: npx tsx scripts/scene-storyboards.ts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { allScenes } from "../src/content/scenes";
import { publishedCourses } from "../src/content/courses";
import { KIND_LABEL } from "../src/engine/primitives";
import { stepDuration } from "../src/engine/timeline";

const root = path.resolve(__dirname, "..");
const dir = path.join(root, "docs/learning/lesson-storyboards");
mkdirSync(dir, { recursive: true });

const lessonFor = new Map<string, string>();
for (const c of publishedCourses) for (const m of c.modules) for (const l of m.lessons) if (l.scene) lessonFor.set(l.scene, `${c.slug}/${l.slug} · ${c.title} · module "${m.title}"`);

const BADGE: Record<string, string> = { probleem: "Probleem", idee: "Idee", techniek: "Techniek", voorbeeld: "Voorbeeld", check: "Check", samenvatting: "Samenvatting" };

for (const s of allScenes) {
  const lines: string[] = [];
  lines.push(`# Storyboard — ${s.title}`);
  lines.push("");
  lines.push(`Scène \`${s.id}\` · versie ${s.version}${s.reviewedAt ? ` · gecontroleerd ${s.reviewedAt}` : ""} · les: ${lessonFor.get(s.id) ?? "nog niet gekoppeld"}`);
  lines.push("");
  lines.push(`Gegenereerd uit \`src/content/scenes/${s.id}.ts\` door \`scripts/scene-storyboards.ts\`. Niet met de hand bewerken; pas de scène aan.`);
  lines.push("");
  lines.push("## Leerdoelen");
  lines.push("");
  for (const o of s.outcomes) lines.push(`- ${o}`);
  lines.push("");
  lines.push("## Objecten");
  lines.push("");
  lines.push("| id | soort | label | toelichting | positie | bij start |");
  lines.push("|---|---|---|---|---|:---:|");
  for (const o of s.objects) lines.push(`| \`${o.id}\` | ${KIND_LABEL[o.kind]} | ${o.label ?? ""} | ${o.sub ?? ""} | (${o.at.x}, ${o.at.y}) | ${o.visible ? "zichtbaar" : "—"} |`);
  lines.push("");
  lines.push("## Verbindingen");
  lines.push("");
  lines.push(s.connections.map((c) => `\`${c.from}\` → \`${c.to}\`${c.shape === "arc" ? " (boog)" : ""}`).join(" · ") || "—");
  lines.push("");
  lines.push("## Stappen");
  lines.push("");
  s.steps.forEach((st, i) => {
    lines.push(`### ${i + 1}. ${st.title}`);
    lines.push("");
    lines.push(`**Soort:** ${BADGE[st.badge]} · **duur tijdlijn:** ${stepDuration(st)} ms · **wat verandert:** ${st.changes.join(", ") || "—"}`);
    lines.push("");
    lines.push("**Uitleg**");
    lines.push("");
    for (const p of st.body) lines.push(p);
    lines.push("");
    if (st.callout) lines.push(`> **${st.callout.title}.** ${st.callout.body}`, "");
    if (st.metrics.length) lines.push(`**Meetwaarden:** ${st.metrics.map((m) => `${m.label} = ${m.value}`).join(" · ")}`, "");
    lines.push("**Choreografie**");
    lines.push("");
    lines.push("| start | actie | doel | duur | details |");
    lines.push("|---:|---|---|---:|---|");
    for (const e of st.timeline) {
      const details = e.action === "travel" ? `${e.count}× ${e.tone}${e.direction === "back" ? ", terug" : ""}` : e.action === "focus" ? `op ${e.on.join(", ")}` : e.action === "state" ? e.state : e.action === "enter" ? `van ${e.from}` : e.action === "move" ? `naar (${e.to.x}, ${e.to.y})` : e.action === "highlight" ? (e.on ? "aan" : "uit") : "";
      lines.push(`| ${e.start} | ${e.action} | \`${e.target}\` | ${e.duration} | ${details} |`);
    }
    lines.push("");
    if (st.choice) {
      lines.push(`**Keuze:** ${st.choice.prompt}`);
      lines.push("");
      for (const o of st.choice.options) lines.push(`- **${o.label}**${o.correct === true ? " ✓" : o.correct === false ? " ✗" : ""} — ${o.note}${o.timeline.length ? ` *(speelt ${o.timeline.length} gebeurtenissen)*` : ""}`);
      lines.push("");
    }
    lines.push(`**Tekstalternatief:** ${st.alt}`);
    lines.push("");
  });
  if (s.sources.length) {
    lines.push("## Bronnen");
    lines.push("");
    for (const src of s.sources) lines.push(`- [${src.title}](${src.url}) — geraadpleegd ${src.accessed}${src.note ? `. ${src.note}` : ""}`);
    lines.push("");
  }
  writeFileSync(path.join(dir, `${s.id}.md`), lines.join("\n"));
}
console.log(`${allScenes.length} storyboards → docs/learning/lesson-storyboards/`);
