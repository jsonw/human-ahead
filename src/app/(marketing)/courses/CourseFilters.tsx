"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Gevorderd" },
];

export function CourseFilters({
  categories,
  active,
}: {
  categories: Array<[string, string]>;
  active: { category: string; level: string; q: string };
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

  const hasFilters = active.category || active.level || active.q;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium uppercase tracking-[0.12em] text-fg-subtle">Onderwerp</span>
        {categories.map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => update("categorie", value)}
            aria-pressed={active.category === value}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm transition-colors",
              active.category === value ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg-muted ring-1 ring-inset ring-line hover:text-fg",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium uppercase tracking-[0.12em] text-fg-subtle">Niveau</span>
        {levels.map((l) => (
          <button
            key={l.value}
            type="button"
            onClick={() => update("niveau", l.value)}
            aria-pressed={active.level === l.value}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm transition-colors",
              active.level === l.value ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg-muted ring-1 ring-inset ring-line hover:text-fg",
            )}
          >
            {l.label}
          </button>
        ))}
        <label className="relative ml-auto w-full sm:w-64">
          <span className="sr-only">Zoek cursus</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" aria-hidden />
          <input
            type="search"
            defaultValue={active.q}
            placeholder="Zoek in cursussen"
            onChange={(e) => update("q", e.target.value)}
            className="w-full rounded-full border border-line bg-bg-elevated py-2 pl-10 pr-4 text-sm focus:border-info focus:outline-none"
          />
        </label>
        {hasFilters && (
          <button
            type="button"
            onClick={() => router.replace(pathname, { scroll: false })}
            className="inline-flex items-center gap-1 text-sm text-fg-subtle hover:text-fg"
          >
            <X className="size-3.5" aria-hidden />
            Wis filters
          </button>
        )}
      </div>
    </div>
  );
}
