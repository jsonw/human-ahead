import { workByScene } from "./index";

/**
 * Het werkstuk als bestand (feedback 01-12-2026): de laatste versie, als Markdown, om te downloaden
 * na het afronden van de les en later vanuit je profiel.
 */
export function workMarkdown(sceneId: string): { filename: string; title: string; body: string } | null {
  const work = workByScene[sceneId];
  if (!work) return null;
  const last = work.versions[work.versions.length - 1];
  if (!last) return null;
  const lines = [`# ${work.title}`, ""];
  for (const l of last.lines) {
    if (l.head) lines.push("", `## ${l.text}`, "");
    else lines.push(l.text, "");
  }
  lines.push("", "---", "Gemaakt in een les van Human Ahead. Pas het aan op je eigen bedrijf voordat je het gebruikt.");
  const base = work.name.replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase() || "werkstuk";
  return { filename: `${base}.md`, title: work.title, body: lines.join("\n").replace(/\n{3,}/g, "\n\n") };
}

/** Begin van een zin over het werkstuk: "De prompt die", "Het plan dat". */
export function workNoun(sceneId: string): string {
  const kind = workByScene[sceneId]?.kind ?? "content";
  // Met het juiste betrekkelijk voornaamwoord: "Het plan dat", "De prompt die".
  return { prompt: "De prompt die", content: "De tekst die", plan: "Het plan dat", workflow: "De workflow die", checklist: "De checklist die", message: "Het bericht dat", data: "De tabel die" }[kind];
}
