import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { TOOL_CATEGORY_LABEL, tools } from "@/content/tools";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin · Tools", robots: { index: false } };

// Evaluated when the module loads; precise enough for an admin freshness hint.
const STALE_AFTER_MS = 1000 * 60 * 60 * 24 * 120;
const LOADED_AT = Date.now();
const stale = (d: string) => LOADED_AT - new Date(d).getTime() > STALE_AFTER_MS;

export default function AdminToolsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Tools</h1>
      <p className="text-sm text-fg-muted">Tools ouder dan 120 dagen sinds de laatste controle zijn gemarkeerd.</p>
      <ul className="divide-y divide-line rounded-xl border border-line bg-bg-elevated">
        {tools.map((t) => (
          <li key={t.slug} className="flex items-center gap-4 px-4 py-3 text-sm">
            <span className="min-w-0 flex-1 truncate font-medium">{t.name} <span className="text-fg-subtle">· {t.vendor}</span></span>
            <Badge tone="neutral">{TOOL_CATEGORY_LABEL[t.category]}</Badge>
            <Badge tone={stale(t.reviewedAt) ? "coral" : "accent"}>{formatDate(t.reviewedAt)}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
