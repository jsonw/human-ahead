import type { Metadata } from "next";
import Link from "next/link";
import { ResourceList } from "@/components/learn/ResourceList";
import { publishedCourses } from "@/content/courses";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Materiaal", robots: { index: false } };

export default async function TemplatesPage({ searchParams }: PageProps<"/app/templates">) {
  const { profile } = await requireSession("/app/templates");
  const paid = getEntitlements(profile).paid;
  const params = await searchParams;
  const filter = typeof params.course === "string" ? params.course : "";
  const list = publishedCourses.filter((c) => !filter || c.slug === filter);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-h1 font-semibold">Materiaal</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Sjablonen, checklists, canvassen, promptsets en werkboeken per cursus. Invullen in Word (DOCX), printen of lezen (PDF), prompts kopiëren. {!paid && "Met Ahead download je alles."}</p>
      </header>
      {list.map((c) => (
        <section key={c.slug}>
          <h2 className="font-display text-h3 font-semibold"><Link href={`/app/courses/${c.slug}`} className="hover:text-accent-text">{c.title}</Link></h2>
          <div className="mt-3">
            <ResourceList resources={c.resources} paid={paid} />
          </div>
        </section>
      ))}
    </div>
  );
}
