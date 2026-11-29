import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CATEGORY_LABEL } from "@/content/courses";
import { playbooks } from "@/content/playbooks";

export const metadata: Metadata = { title: "Stappenplannen", robots: { index: false } };

export default function AppPlaybooksPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Stappenplannen</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Stap voor stap uitvoeren, in één keer. Elk stappenplan eindigt met een concreet resultaat.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {playbooks.map((p) => (
          <Link key={p.slug} href={`/app/playbooks/${p.slug}`} className="surface flex h-full flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-line-strong">
            <div className="flex items-center justify-between">
              <Badge tone="neutral">{CATEGORY_LABEL[p.category]}</Badge>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{p.minutes} min</span>
            </div>
            <h2 className="mt-3 font-display text-base font-semibold leading-snug">{p.title}</h2>
            <p className="mt-1 text-sm text-fg-muted">{p.subtitle}</p>
            <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-fg-subtle"><ListChecks className="size-3.5" aria-hidden />{p.steps.length} stappen</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
