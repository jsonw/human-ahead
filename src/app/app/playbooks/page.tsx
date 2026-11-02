import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CATEGORY_LABEL } from "@/content/courses";
import { playbooks } from "@/content/playbooks";

export const metadata: Metadata = { title: "Playbooks", robots: { index: false } };

export default function AppPlaybooksPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Playbooks</h1>
        <p className="mt-2 text-fg-muted">Stap-voor-stap uitvoeren, in één sessie. Elk playbook eindigt met een concreet resultaat.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {playbooks.map((p) => (
          <Link key={p.slug} href={`/app/playbooks/${p.slug}`} className="flex h-full flex-col rounded-lg border border-line bg-bg-elevated p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-line-strong">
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
