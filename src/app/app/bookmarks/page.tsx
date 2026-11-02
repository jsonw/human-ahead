import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bookmark } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Opgeslagen", robots: { index: false } };

const kindLabel: Record<string, string> = { lesson: "Les", article: "Artikel", tool: "Tool", playbook: "Playbook", glossary: "Begrip", prompt: "Prompt" };

export default async function BookmarksPage() {
  const { repo } = await requireSession("/app/bookmarks");
  const bookmarks = await repo.getBookmarks();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Opgeslagen</h1>
        <p className="mt-2 text-fg-muted">Lessen, guides, tools en playbooks die je later opnieuw wilt gebruiken.</p>
      </header>
      {bookmarks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong p-10 text-center">
          <Bookmark className="mx-auto size-8 text-fg-subtle" aria-hidden />
          <p className="mt-4 font-display text-lg font-semibold">Nog niets opgeslagen.</p>
          <p className="mt-2 text-sm text-fg-muted">Bewaar lessen, guides en tools die je later opnieuw wilt gebruiken.</p>
          <div className="mt-6"><Button href="/app/learn">Ontdek content<ArrowRight className="size-4" aria-hidden /></Button></div>
        </div>
      ) : (
        <ul className="divide-y divide-line rounded-xl border border-line bg-bg-elevated">
          {bookmarks.map((b) => (
            <li key={b.id}>
              <Link href={b.href} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-bg-muted/40">
                <Badge tone="neutral">{kindLabel[b.kind] ?? b.kind}</Badge>
                <span className="min-w-0 flex-1 truncate font-medium">{b.title}</span>
                <span className="text-xs text-fg-subtle">{formatDate(b.createdAt)}</span>
                <ArrowRight className="size-4 text-fg-subtle" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
