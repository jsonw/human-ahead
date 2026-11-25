import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Breadcrumbs } from "@/components/ui/Nav";
import { ProgressBar } from "@/components/ui/Progress";
import { getCourse, hoursLabel } from "@/content/courses";
import { getPath, learningPaths } from "@/content/paths";
import { percentDone } from "@/lib/learning";
import { requireSession } from "@/lib/session";

export function generateStaticParams() {
  return learningPaths.map((p) => ({ pathSlug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/app/paths/[pathSlug]">): Promise<Metadata> {
  const { pathSlug } = await params;
  return { title: getPath(pathSlug)?.title ?? "Route", robots: { index: false } };
}

export default async function PathPage({ params }: PageProps<"/app/paths/[pathSlug]">) {
  const { pathSlug } = await params;
  const path = getPath(pathSlug);
  if (!path) notFound();
  const { repo } = await requireSession(`/app/paths/${pathSlug}`);
  const progress = await repo.getProgressMap();

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[{ label: "Leren", href: "/app/learn" }, { label: "Routes", href: "/app/learn#routes" }, { label: path.title }]} />
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">Route · {path.forWho}</p>
      <h1 className="mt-2 font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{path.title}</h1>
      <p className="mt-2 max-w-2xl text-lead text-fg-muted">{path.description}</p>
      <ol className="mt-8 space-y-3">
        {path.courses.map((slug, i) => {
          const c = getCourse(slug);
          if (!c) return null;
          const pct = percentDone(c, progress.get(c.slug) ?? new Set());
          return (
            <li key={slug}>
              <Link href={`/app/courses/${c.slug}`} className="surface flex items-center gap-4 p-5 transition-colors hover:border-line-strong">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-bg-inverse font-mono text-xs font-bold text-fg-inverse">{i + 1}</span>
                <CourseVisual slug={c.slug} className="size-12 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-base font-semibold">{c.title}</p>
                  <p className="text-xs text-fg-subtle">{hoursLabel(c)} · Je bouwt: {c.builds}</p>
                  <div className="mt-2 flex items-center gap-3"><div className="flex-1"><ProgressBar value={pct} label={`Voortgang ${c.title}`} /></div><span className="font-mono text-xs">{pct}%</span></div>
                </div>
                <ArrowRight className="size-4 shrink-0 text-fg-subtle" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
