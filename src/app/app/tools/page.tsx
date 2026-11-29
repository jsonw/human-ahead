import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { TOOL_CATEGORY_LABEL, tools } from "@/content/tools";
import type { ToolCategory } from "@/content/types";

export const metadata: Metadata = { title: "Tools", robots: { index: false } };

export default function AppToolsPage() {
  const categories = Object.keys(TOOL_CATEGORY_LABEL) as ToolCategory[];
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Tools</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Welke tool voor welk werk. Door ons gekozen, met datum, en zonder prijzen die volgende maand al niet meer kloppen.</p>
      </header>
      {categories.map((cat) => {
        const list = tools.filter((t) => t.category === cat);
        if (!list.length) return null;
        return (
          <section key={cat}>
            <h2 className="font-display text-lg font-bold">{TOOL_CATEGORY_LABEL[cat]}</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {list.map((t) => (
                <Link key={t.slug} href={`/tools/${t.slug}`} className="surface flex h-full flex-col p-4 transition-colors hover:border-line-strong">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-base font-semibold">{t.name}</p>
                    <ExternalLink className="size-3.5 text-fg-subtle" aria-hidden />
                  </div>
                  <p className="mt-1.5 text-sm text-fg-muted">{t.what}</p>
                  <div className="mt-auto pt-3"><Badge tone="neutral">{t.bestFor[0]}</Badge></div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
