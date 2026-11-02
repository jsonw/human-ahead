import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Nav";
import { notFound } from "next/navigation";
import { Lightbulb } from "lucide-react";
import { Checklist } from "@/components/content/Checklist";
import { BookmarkButton } from "@/components/learn/BookmarkButton";
import { getPlaybook, playbooks } from "@/content/playbooks";
import { requireSession } from "@/lib/session";

export function generateStaticParams() {
  return playbooks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/app/playbooks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPlaybook(slug)?.title ?? "Playbook", robots: { index: false } };
}

export default async function AppPlaybookPage({ params }: PageProps<"/app/playbooks/[slug]">) {
  const { slug } = await params;
  const p = getPlaybook(slug);
  if (!p) notFound();
  const { repo } = await requireSession(`/app/playbooks/${slug}`);
  const bookmarked = await repo.isBookmarked("playbook", p.slug);

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[{ label: "Playbooks", href: "/app/playbooks" }, { label: p.title }]} />
      <header className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{p.title}</h1>
          <p className="mt-1 text-fg-muted">{p.subtitle} · {p.minutes} min</p>
        </div>
        <BookmarkButton kind="playbook" refId={p.slug} title={p.title} href={`/app/playbooks/${p.slug}`} initial={bookmarked} />
      </header>
      <div className="mt-6 rounded-lg border border-accent/40 bg-accent-soft/30 p-5">
        <p className="font-mono text-label uppercase tracking-[0.14em] text-accent-text">Resultaat</p>
        <p className="mt-2 text-lead">{p.outcome}</p>
      </div>
      <Checklist id={`playbook-${p.slug}`} title="Voortgang" items={p.steps.map((s) => s.title)} />
      <ol className="space-y-4">
        {p.steps.map((s, i) => (
          <li key={s.title} className="surface p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-bg-inverse font-mono text-xs font-bold text-fg-inverse">{i + 1}</span>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold">{s.title}</h2>
                <p className="mt-2 text-copy leading-relaxed text-fg-muted">{s.body}</p>
                {s.tip && <p className="mt-3 flex items-start gap-2 rounded-md bg-bg-muted px-3.5 py-2.5 text-sm text-fg-muted"><Lightbulb className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />{s.tip}</p>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
