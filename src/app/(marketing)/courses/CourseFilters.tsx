"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Gevorderd" },
];

/**
 * Filterpillen met aantallen. Het aantal staat erbij zodat niemand op een
 * filter klikt dat nul resultaten geeft; een filter zonder resultaat is
 * uitgeschakeld in plaats van verborgen, want verdwijnende knoppen
 * verwarren meer dan ze oplossen.
 */
function Pill({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  const empty = count === 0 && !active;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      disabled={empty}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-copy transition-colors",
        active
          ? "bg-bg-inverse text-fg-inverse"
          : empty
            ? "cursor-not-allowed bg-bg-elevated text-fg-subtle opacity-45 ring-1 ring-inset ring-line"
            : "bg-bg-elevated text-fg-muted ring-1 ring-inset ring-line hover:text-fg hover:ring-line-strong",
      )}
    >
      {label}
      <span className={cn("font-mono text-micro tabular-nums", active ? "text-fg-inverse/60" : "text-fg-subtle")}>{count}</span>
    </button>
  );
}

export function CourseFilters({
  categories,
  active,
  counts,
  total,
  shown,
}: {
  categories: Array<[string, string]>;
  active: { category: string; level: string; q: string };
  counts: { category: Record<string, number>; level: Record<string, number> };
  total: number;
  shown: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value && next.get(key) !== value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  };

  const hasFilters = Boolean(active.category || active.level || active.q);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-label uppercase text-fg-subtle">Onderwerp</span>
        <div className="flex flex-wrap gap-2">
          {categories.map(([value, label]) => (
            <Pill key={value} label={label} count={counts.category[value] ?? 0} active={active.category === value} onClick={() => update("categorie", value)} />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-label uppercase text-fg-subtle">Niveau</span>
        <div className="flex flex-wrap gap-2">
          {levels.map((l) => (
            <Pill key={l.value} label={l.label} count={counts.level[l.value] ?? 0} active={active.level === l.value} onClick={() => update("niveau", l.value)} />
          ))}
        </div>

        <label className="relative ml-auto w-full sm:w-64">
          <span className="sr-only">Zoek cursus</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" aria-hidden />
          <input
            type="search"
            defaultValue={active.q}
            placeholder="Zoek in cursussen"
            onChange={(e) => update("q", e.target.value)}
            className="surface-outline w-full rounded-full bg-bg-elevated py-2 pl-10 pr-4 text-copy"
          />
        </label>
      </div>

      {/* Altijd zichtbaar hoeveel er overblijft; screenreaders horen de wijziging. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3">
        <p className="text-copy text-fg-muted" aria-live="polite">
          {hasFilters ? (
            <>
              <span className="font-medium text-fg">{shown}</span> van {total} cursussen
            </>
          ) : (
            <>
              Alle <span className="font-medium text-fg">{total}</span> cursussen
            </>
          )}
        </p>
        {hasFilters && (
          <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="inline-flex items-center gap-1 rounded-sm text-copy text-fg-subtle transition-colors hover:text-fg">
            <X className="size-3.5" aria-hidden />
            Wis filters
          </button>
        )}
      </div>
    </div>
  );
}
