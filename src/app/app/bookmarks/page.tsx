import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmptyState } from "@/components/ui/Nav";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";
import { EMPTY_MINI } from "@/content/mini-scenes";

export const metadata: Metadata = { title: "Opgeslagen", robots: { index: false } };

const kindLabel: Record<string, string> = { lesson: "Les", article: "Artikel", tool: "Tool", playbook: "Stappenplan", glossary: "Begrip", prompt: "Prompt" };

export default async function BookmarksPage() {
  const { repo } = await requireSession("/app/bookmarks");
  const bookmarks = await repo.getBookmarks();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Opgeslagen</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Lessen, gidsen, tools en stappenplannen die je later opnieuw wilt gebruiken.</p>
      </header>
      {bookmarks.length === 0 ? (
        <EmptyState
          scene={EMPTY_MINI.bookmarks}
          title="Nog niets opgeslagen"
          body="Bewaar lessen, gidsen en tools die je later opnieuw wilt gebruiken."
          action={
            <Button href="/app/learn">
              Bekijk de cursussen
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          }
        />
      ) : (
        <ul className="surface divide-y divide-line">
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
