"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, FileText, ListChecks, Search, Type, Wrench } from "lucide-react";
import { publishedArticles } from "@/content/articles";
import { flatLessons, publishedCourses } from "@/content/courses";
import { glossary } from "@/content/glossary";
import { playbooks } from "@/content/playbooks";
import { tools } from "@/content/tools";
import { cn } from "@/lib/utils";

type Hit = { kind: string; title: string; sub: string; href: string; icon: typeof BookOpen };

/**
 * ⌘K search over the public catalog. Runs client-side on the registry so it
 * is instant and works without Supabase; the DB full-text index backs the
 * server-side search API for larger content later.
 */
function buildIndex(): Hit[] {
  const hits: Hit[] = [];
  for (const c of publishedCourses) {
    hits.push({ kind: "Cursus", title: c.title, sub: c.subtitle, href: `/app/courses/${c.slug}`, icon: BookOpen });
    for (const l of flatLessons(c)) hits.push({ kind: "Les", title: l.title, sub: c.title, href: `/app/courses/${c.slug}/${l.slug}`, icon: FileText });
  }
  for (const a of publishedArticles) hits.push({ kind: "Artikel", title: a.title, sub: a.description, href: `/blog/${a.slug}`, icon: FileText });
  for (const p of playbooks) hits.push({ kind: "Playbook", title: p.title, sub: p.subtitle, href: `/app/playbooks/${p.slug}`, icon: ListChecks });
  for (const t of tools) hits.push({ kind: "Tool", title: t.name, sub: t.what, href: `/tools/${t.slug}`, icon: Wrench });
  for (const g of glossary) hits.push({ kind: "Begrip", title: g.term, sub: g.short, href: `/glossary/${g.slug}`, icon: Type });
  return hits;
}

export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const index = useMemo(() => buildIndex(), []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return index.slice(0, 8);
    return index.filter((h) => `${h.title} ${h.sub} ${h.kind}`.toLowerCase().includes(term)).slice(0, 12);
  }, [q, index]);

  // Reset the query when the palette opens — state adjusted during render.
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (open) {
      setQ("");
      setActive(0);
    }
  }

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  if (!open) return null;

  const go = (hit: Hit) => {
    onClose();
    router.push(hit.href);
  };

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Zoeken">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div className="absolute left-1/2 top-[12vh] w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-bg-elevated shadow-float">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 text-fg-subtle" aria-hidden />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, results.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              }
              if (e.key === "Enter" && results[active]) go(results[active]);
            }}
            placeholder="Zoek cursussen, lessen, guides, tools, playbooks, begrippen…"
            className="h-14 flex-1 bg-transparent text-[0.9375rem] placeholder:text-fg-subtle focus:outline-none"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.625rem] text-fg-subtle">Esc</kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2 scroll-thin" role="listbox">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-fg-subtle">Niets gevonden.</li>}
          {results.map((hit, i) => (
            <li key={hit.href + hit.title} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => go(hit)}
                className={cn("flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left", i === active ? "bg-bg-muted" : "hover:bg-bg-muted/60")}
              >
                <hit.icon className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{hit.title}</span>
                  <span className="block truncate text-xs text-fg-subtle">{hit.sub}</span>
                </span>
                <span className="shrink-0 rounded-full bg-bg px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.12em] text-fg-subtle">{hit.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
