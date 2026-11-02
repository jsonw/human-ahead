import { site } from "@/config/site";
import { publishedArticles } from "@/content/articles";
import { publishedCourses } from "@/content/courses";
import { glossary } from "@/content/glossary";
import { playbooks } from "@/content/playbooks";

/**
 * /llms.txt — an experimental, machine-readable content map.
 * Not an official standard and not a ranking factor; a courtesy for systems
 * that look for one. Only public content is listed.
 */
export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.entityDescription}`,
    "",
    `Taal: Nederlands (nl-NL). Regio: ${site.region}. Contact: ${site.email}.`,
    "",
    "## Cursussen",
    ...publishedCourses.map((c) => `- [${c.title}](${site.url}/courses/${c.slug}): ${c.outcome} Eindproject: ${c.builds}.`),
    "",
    "## Artikelen",
    ...publishedArticles.map((a) => `- [${a.title}](${site.url}/blog/${a.slug}): ${a.directAnswer}`),
    "",
    "## Playbooks",
    ...playbooks.map((p) => `- [${p.title}](${site.url}/playbooks/${p.slug}): ${p.outcome}`),
    "",
    "## Begrippen",
    ...glossary.map((t) => `- [${t.term}](${site.url}/glossary/${t.slug}): ${t.short}`),
    "",
    "## Overig",
    `- [Membership](${site.url}/membership)`,
    `- [Prijzen](${site.url}/pricing)`,
    `- [Over ons](${site.url}/about)`,
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
