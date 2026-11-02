import type { Metadata } from "next";
import Link from "next/link";
import { Download, Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { publishedCourses } from "@/content/courses";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Templates", robots: { index: false } };

const kindLabel: Record<string, string> = { template: "Template", checklist: "Checklist", workbook: "Werkboek", canvas: "Canvas", "prompt-set": "Promptset" };

export default async function TemplatesPage({ searchParams }: PageProps<"/app/templates">) {
  const { profile } = await requireSession("/app/templates");
  const paid = getEntitlements(profile).paid;
  const params = await searchParams;
  const filter = typeof params.course === "string" ? params.course : "";
  const list = publishedCourses.filter((c) => !filter || c.slug === filter);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Templates</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Canvassen, checklists, promptsets en werkboeken, per cursus. {!paid && "Met Ahead download je alles."}</p>
      </header>
      {list.map((c) => (
        <section key={c.slug}>
          <h2 className="font-display text-lg font-bold"><Link href={`/app/courses/${c.slug}`} className="hover:text-accent-text">{c.title}</Link></h2>
          <ul className="surface mt-3 divide-y divide-line">
            {c.resources.map((r) => (
              <li key={r.title} className="flex items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{r.title}</p>
                  <p className="text-xs text-fg-subtle">{r.description}</p>
                </div>
                <Badge tone="neutral">{kindLabel[r.kind]}</Badge>
                {paid ? (
                  r.file ? (
                    <a href={`/templates/${r.file}`} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm ring-1 ring-inset ring-line-strong hover:bg-bg-muted" download><Download className="size-4" aria-hidden />Download</a>
                  ) : (
                    <span className="text-xs text-fg-subtle">Volgt</span>
                  )
                ) : (
                  <Link href="/membership" className="inline-flex items-center gap-1.5 text-sm text-fg-subtle"><Lock className="size-4" aria-hidden />Ahead</Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
