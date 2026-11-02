import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { articles } from "@/content/articles";
import { courses, flatLessons } from "@/content/courses";
import { playbooks } from "@/content/playbooks";
import { tools } from "@/content/tools";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin · Review", robots: { index: false } };

/** Days after which content must be re-checked. Volatile categories sooner. */
const THRESHOLDS = { tool: 90, article: 180, lesson: 180, course: 180, playbook: 180 } as const;
type Kind = keyof typeof THRESHOLDS;

type Item = { kind: Kind; title: string; href: string; reviewedAt: string; category: string; priority: "hoog" | "middel" | "laag"; daysOver: number };

export function reviewQueue(now = new Date()): Item[] {
  const items: Item[] = [];
  const age = (d: string) => Math.floor((now.getTime() - new Date(d).getTime()) / 86_400_000);
  const push = (kind: Kind, title: string, href: string, reviewedAt: string, category: string, volatile = false) => {
    const over = age(reviewedAt) - THRESHOLDS[kind];
    if (over < -30) return; // not due within a month
    items.push({ kind, title, href, reviewedAt, category, daysOver: over, priority: volatile || over > 60 ? "hoog" : over > 0 ? "middel" : "laag" });
  };
  for (const t of tools) push("tool", t.name, `/tools/${t.slug}`, t.reviewedAt, t.category, true);
  for (const a of articles) push("article", a.title, `/blog/${a.slug}`, a.reviewedAt, a.category, a.category === "vindbaarheid" || a.category === "automatisering");
  for (const p of playbooks) push("playbook", p.title, `/playbooks/${p.slug}`, p.reviewedAt, p.category);
  for (const c of courses) {
    push("course", c.title, `/courses/${c.slug}`, c.reviewedAt, c.category, c.slug === "seo-geo-ai-search" || c.slug === "bouwen-met-ai");
    for (const l of flatLessons(c)) if (l.reviewedAt) push("lesson", `${c.title} · ${l.title}`, `/app/courses/${c.slug}/${l.slug}`, l.reviewedAt, c.category);
  }
  return items.sort((a, b) => b.daysOver - a.daysOver);
}

function Table({ rows, title }: { rows: Item[]; title: string }) {
  const prio = { hoog: "coral", middel: "info", laag: "neutral" } as const;
  return (
    <section>
      <h2 className="font-display text-lg font-bold">{title} ({rows.length})</h2>
      {rows.length === 0 ? <p className="mt-2 text-sm text-fg-subtle">Niets. Alle content is binnen de controletermijn.</p> : (
        <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-bg-elevated">
          {rows.map((i) => (
            <li key={i.href} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
              <Badge tone={prio[i.priority]}>{i.priority}</Badge>
              <Badge tone="outline">{i.kind}</Badge>
              <Link href={i.href} className="min-w-0 flex-1 truncate font-medium underline-offset-4 hover:underline">{i.title}</Link>
              <span className="text-xs text-fg-subtle">{i.category} · gecontroleerd {formatDate(i.reviewedAt)} · {i.daysOver >= 0 ? `${i.daysOver} dagen over tijd` : `over ${-i.daysOver} dagen`}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function AdminReviewPage() {
  const items = reviewQueue();
  const due = items.filter((i) => i.daysOver >= 0);
  const soon = items.filter((i) => i.daysOver < 0);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Reviewwachtrij</h1>
        <p className="mt-1 text-sm text-fg-muted">Content waarvan de controledatum ouder is dan de termijn: tools 90 dagen, artikelen, lessen, cursussen en playbooks 180 dagen. Vluchtige onderwerpen (tools, GEO, bouwen) krijgen voorrang. Controleren = tekst nalopen, feiten checken, <code>reviewedAt</code> bijwerken in <code>src/content</code>.</p>
      </div>
      <Table rows={due} title="Controle nodig" />
      <Table rows={soon} title="Binnen 30 dagen" />
    </div>
  );
}
