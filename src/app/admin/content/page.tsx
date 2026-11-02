import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { articles } from "@/content/articles";
import { glossary } from "@/content/glossary";
import { playbooks } from "@/content/playbooks";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin · Content", robots: { index: false } };

export default function AdminContentPage() {
  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">Content</h1>
      <section>
        <h2 className="font-display text-lg font-bold">Artikelen ({articles.length})</h2>
        <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-bg-elevated">
          {articles.map((a) => (
            <li key={a.slug} className="flex items-center gap-4 px-4 py-3 text-sm">
              <span className="min-w-0 flex-1 truncate font-medium">{a.title}</span>
              <Badge tone="neutral">{a.category}</Badge>
              <Badge tone={a.status === "published" ? "accent" : "outline"}>{a.status}</Badge>
              <span className="text-xs text-fg-subtle">{formatDate(a.reviewedAt)}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-lg font-bold">Playbooks ({playbooks.length})</h2>
        <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-bg-elevated">
          {playbooks.map((p) => (
            <li key={p.slug} className="flex items-center gap-4 px-4 py-3 text-sm"><span className="min-w-0 flex-1 truncate font-medium">{p.title}</span><span className="text-xs text-fg-subtle">{p.steps.length} stappen · {formatDate(p.reviewedAt)}</span></li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-lg font-bold">Begrippen ({glossary.length})</h2>
        <p className="mt-2 text-sm text-fg-muted">{glossary.map((g) => g.term).join(" · ")}</p>
      </section>
      <p className="rounded-md border border-line bg-bg-muted/60 px-4 py-3 text-xs text-fg-subtle">Teksten (lessen, artikelen, begrippen) worden bewust in de repository beheerd en via een review in productie gezet — dit beheer wijzigt alleen status en controledatum. Een tekst bewerken: pas het bestand in <code>src/content</code> aan, open een pull request en draai na merge <code>npm run seed</code>.</p>
    </div>
  );
}
