import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { ResourceViewer } from "@/components/learn/ResourceViewer";
import { publishedCourses } from "@/content/courses";
import { KIND_LABEL, KIND_USE, resourceHref, resourceMarkdownHref } from "@/content/resources";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

/** Eén stuk materiaal in de app: lezen en afvinken zonder te downloaden. */
function find(name: string) {
  for (const course of publishedCourses) {
    const resource = course.resources.find((r) => r.file === `${name}.md`);
    if (resource) return { course, resource };
  }
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  const found = find(name);
  return { title: found ? found.resource.title : "Materiaal", robots: { index: false } };
}

export default async function ResourcePage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const { profile } = await requireSession(`/app/templates/${name}`);
  const found = find(name);
  if (!found) notFound();
  const { course, resource } = found;
  const paid = getEntitlements(profile).paid;
  const file = resource.file!;

  return (
    <div className="space-y-6">
      <Link href={`/app/templates?course=${course.slug}`} className="inline-flex items-center gap-1.5 text-[13px] text-fg-subtle hover:text-fg">
        <ArrowLeft className="size-3.5" aria-hidden />
        Materiaal bij {course.title}
      </Link>
      <header>
        <p className="eyebrow">
          {KIND_LABEL[resource.kind]} · {course.title}
        </p>
        <h1 className="mt-2 font-display text-h1 font-semibold">{resource.title}</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">{resource.description}</p>
        <p className="mt-1 text-[14px] text-fg-subtle">{KIND_USE[resource.kind]}</p>
        {paid && (
          <div className="mt-4 flex flex-wrap gap-2">
            {(resource.sheet ? (["docx", "xlsx", "pdf"] as const) : (["pdf", "docx"] as const)).map((f) => (
              <a key={f} href={resourceHref(file, f)} download className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3 text-[13px] font-medium text-fg hover:bg-bg-muted pointer-coarse:h-11 bg-bg-muted">
                <Download className="size-3.5" strokeWidth={1.8} aria-hidden />
                {f === "xlsx" ? "Download Excel" : `Download ${f.toUpperCase()}`}
              </a>
            ))}
          </div>
        )}
      </header>
      {paid ? (
        <ResourceViewer name={name} src={resourceMarkdownHref(file)} />
      ) : (
        <div className="surface-outline max-w-2xl p-5">
          <p className="text-copy text-fg">Dit materiaal is voor leden. Als lid lees je het hier en vink je af wat je gedaan hebt. Of je downloadt het als PDF en Word.</p>
          <Link href="/app/billing?plan=ahead&interval=yearly" className="mt-3 inline-flex h-10 items-center rounded-[8px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-[0.88]">
            Word lid
          </Link>
        </div>
      )}
    </div>
  );
}
