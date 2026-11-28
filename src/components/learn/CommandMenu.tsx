"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { FileText, ListChecks, ListOrdered, Search, Type, Wrench } from "lucide-react";
import { Folder, LESSON_ICON } from "@/components/learn/LessonSidebar";
import { publishedArticles } from "@/content/articles";
import { lessonCount, publishedCourses } from "@/content/courses";
import { glossary } from "@/content/glossary";
import { courseHue, type Hue } from "@/content/hues";
import { playbooks } from "@/content/playbooks";
import type { SceneDef } from "@/engine/types";
import { tools } from "@/content/tools";
import { cn } from "@/lib/utils";

type Hit = {
  kind: "Cursus" | "Les" | "Stap" | "Artikel" | "Playbook" | "Tool" | "Begrip";
  title: string;
  sub: string;
  href: string;
  /** Groepskop waar de treffer onder valt. */
  group: string;
  groupSub?: string;
  hue?: Hue;
  icon?: typeof FileText;
  meta?: string;
};

/**
 * ⌘K-zoeken over de catalogus. Draait client-side op het register, dus
 * direct en zonder database. Zonder zoekterm toont het palet de cursussen
 * met hun lessen, gegroepeerd en op kleur, zodat het ook als inhoudsopgave
 * werkt; met zoekterm blijven de groepen staan en vallen de treffers erin.
 */
/** Het scèneregister bouwt 170 scènes op; dat laden we pas als het palet opengaat, niet bij elke pagina. */
type SceneLookup = (id: string | undefined) => SceneDef | null;

function buildIndex(getScene: SceneLookup | null): Hit[] {
  const hits: Hit[] = [];
  // Staptitels van scènes: vindbaar, maar achter de lessen, en ze springen direct naar die stap.
  const steps: Hit[] = [];
  publishedCourses.forEach((c, ci) => {
    const hue = courseHue(c.slug);
    const group = `${String(ci + 1).padStart(2, "0")} · ${c.title}`;
    const groupSub = `${lessonCount(c)} lessen`;
    hits.push({ kind: "Cursus", title: c.title, sub: c.subtitle, href: `/app/courses/${c.slug}`, group, groupSub, hue, meta: `${lessonCount(c)} lessen` });
    for (const m of c.modules) {
      for (const l of m.lessons) {
        const scene = getScene?.(l.scene) ?? null;
        hits.push({
          kind: "Les",
          title: l.title,
          sub: l.summary,
          href: `/app/courses/${c.slug}/${l.slug}`,
          group,
          groupSub,
          hue,
          icon: LESSON_ICON[l.kind],
          meta: scene ? `${scene.steps.length} stappen` : `${l.minutes} min`,
        });
        scene?.steps.forEach((st, si) => {
          steps.push({ kind: "Stap", title: st.title, sub: `${l.title} · stap ${si + 1} van ${scene.steps.length}`, href: `/app/courses/${c.slug}/${l.slug}#stap-${si + 1}`, group, groupSub, hue, icon: ListOrdered, meta: `stap ${si + 1}` });
        });
      }
    }
  });
  for (const a of publishedArticles) hits.push({ kind: "Artikel", title: a.title, sub: a.description, href: `/blog/${a.slug}`, group: "Artikelen", icon: FileText });
  for (const p of playbooks) hits.push({ kind: "Playbook", title: p.title, sub: p.subtitle, href: `/app/playbooks/${p.slug}`, group: "Playbooks", icon: ListChecks });
  for (const t of tools) hits.push({ kind: "Tool", title: t.name, sub: t.what, href: `/tools/${t.slug}`, group: "Tools", icon: Wrench });
  for (const g of glossary) hits.push({ kind: "Begrip", title: g.term, sub: g.short, href: `/glossary/${g.slug}`, group: "Begrippen", icon: Type });
  return [...hits, ...steps];
}

export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [lookup, setLookup] = useState<SceneLookup | null>(null);
  useEffect(() => {
    if (!open || lookup) return;
    let live = true;
    void import("@/content/scenes").then((m) => live && setLookup(() => m.getScene));
    return () => {
      live = false;
    };
  }, [open, lookup]);
  const index = useMemo(() => buildIndex(lookup), [lookup]);
  const totals = useMemo(() => {
    const lessons = index.filter((h) => h.kind === "Les").length;
    const steps = publishedCourses.flatMap((c) => c.modules.flatMap((m) => m.lessons)).reduce((n, l) => n + (lookup?.(l.scene)?.steps.length ?? 0), 0);
    return { lessons, steps, terms: glossary.length };
  }, [index, lookup]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return index.filter((h) => h.kind === "Les").slice(0, 60);
    // Een stap telt alleen mee op zijn eigen titel; anders vult de cursusnaam de lijst met stappen.
    return index.filter((h) => (h.kind === "Stap" ? h.title : `${h.title} ${h.sub} ${h.kind} ${h.group}`).toLowerCase().includes(term)).slice(0, 40);
  }, [q, index]);

  // Groepen in volgorde van eerste treffer.
  const groups = useMemo(() => {
    const map = new Map<string, { sub?: string; hue?: Hue; items: Array<{ hit: Hit; i: number }> }>();
    results.forEach((hit, i) => {
      const g = map.get(hit.group) ?? { sub: hit.groupSub, hue: hit.hue, items: [] };
      g.items.push({ hit, i });
      map.set(hit.group, g);
    });
    return Array.from(map.entries());
  }, [results]);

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

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const go = (hit: Hit) => {
    onClose();
    // Een stap in de les die al open staat: alleen de hash zetten, dan springt de speler via "hashchange".
    const [path, hash] = hit.href.split("#");
    if (hash && path === window.location.pathname) window.location.hash = hash;
    else router.push(hit.href);
  };

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Zoeken">
      <div className="absolute inset-0 bg-edge/40" onClick={onClose} aria-hidden />
      <div className="surface-raised absolute left-1/2 top-[10vh] flex max-h-[78vh] w-[min(44rem,calc(100vw-2rem))] -translate-x-1/2 flex-col overflow-hidden shadow-float">
        <div className="flex shrink-0 items-center gap-3 border-b border-line px-4">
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
            placeholder="Zoek lessen, cursussen, begrippen, tools…"
            className="h-14 flex-1 bg-transparent text-copy placeholder:text-fg-subtle focus:outline-none"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-micro text-fg-subtle">Esc</kbd>
        </div>
        <ul ref={listRef} className="scroll-thin min-h-0 flex-1 overflow-y-auto p-2" role="listbox">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-fg-subtle">Niets gevonden.</li>}
          {groups.map(([name, g]) => (
            <li key={name} role="presentation">
              <div className="flex items-center justify-between gap-3 px-3 pb-1 pt-3">
                <p className="eyebrow flex items-center gap-2">
                  {g.hue && <span className="size-2 rounded-[2px]" style={{ backgroundColor: `var(--line-${g.hue})` }} aria-hidden />}
                  {name}
                </p>
                {g.sub && <p className="text-[12.5px] tabular-nums text-fg-subtle font-medium">{g.sub}</p>}
              </div>
              <ul role="presentation">
                {g.items.map(({ hit, i }) => {
                  const Icon = hit.icon;
                  return (
                    <li key={hit.href + hit.title} role="option" aria-selected={i === active} data-index={i}>
                      <button
                        type="button"
                        onMouseEnter={() => setActive(i)}
                        onClick={() => go(hit)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-md border px-3 py-2 text-left transition-colors",
                          i === active ? "border-transparent bg-accent-soft" : "border-transparent hover:bg-accent-soft/60",
                        )}
                      >
                        <span
                          className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-line bg-bg-elevated"
                          style={hit.hue ? { borderColor: `var(--line-${hit.hue})`, backgroundColor: `var(--tint-${hit.hue})`, color: `var(--ink-${hit.hue})` } : undefined}
                          aria-hidden
                        >
                          {hit.kind === "Cursus" && hit.hue ? <Folder hue={hit.hue} open /> : Icon ? <Icon className="size-3.5" /> : null}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{hit.title}</span>
                          <span className="line-clamp-1 text-xs text-fg-subtle">{hit.sub}</span>
                        </span>
                        <span className="shrink-0 pt-0.5 text-[12.5px] tabular-nums text-fg-subtle font-medium">{hit.meta ?? hit.kind}</span>
                        {i === active && <kbd className="shrink-0 rounded border border-line px-1 py-0.5 font-mono text-micro text-fg-subtle">↵</kbd>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-4 py-2 text-[12.5px] text-fg-subtle font-medium">
          <p>
            <kbd className="rounded border border-line px-1 py-0.5">↑</kbd> <kbd className="rounded border border-line px-1 py-0.5">↓</kbd> bewegen · <kbd className="rounded border border-line px-1 py-0.5">↵</kbd> openen · <kbd className="rounded border border-line px-1 py-0.5">esc</kbd> sluiten
          </p>
          <p className="tabular-nums">
            {totals.lessons} lessen · {totals.steps} stappen · {totals.terms} begrippen
          </p>
        </div>
      </div>
    </div>
  );
}
