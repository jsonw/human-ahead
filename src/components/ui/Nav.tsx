import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Kruimelpad. Beantwoordt "waar ben ik?" en geeft een voorspelbare weg
 * terug. De laatste stap is de huidige pagina en is geen link.
 */
export function Breadcrumbs({ items, className }: { items: Array<{ label: string; href?: string }>; className?: string }) {
  return (
    <nav aria-label="Kruimelpad" className={cn("min-w-0", className)}>
      <ol className="flex flex-wrap items-center gap-1 text-copy text-fg-subtle">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="inline-flex min-w-0 items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 shrink-0 opacity-60" aria-hidden />}
              {item.href && !last ? (
                <Link href={item.href} className="rounded-sm transition-colors hover:text-fg">
                  {item.label}
                </Link>
              ) : (
                <span className="truncate text-fg-muted" aria-current={last ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Paginakop voor de leeromgeving. Eén vorm voor elke app-pagina, zodat
 * "waar ben ik?" en "wat kan ik hier?" overal op dezelfde plek staan:
 * kruimelpad, titel, één regel uitleg, en rechts maximaal één actie.
 */
export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  intro,
  action,
  meta,
  className,
}: {
  breadcrumbs?: Array<{ label: string; href?: string }>;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  meta?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("min-w-0", className)}>
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} className="mb-4" />}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          {eyebrow && <p className="mb-2 font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">{eyebrow}</p>}
          <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{title}</h1>
          {intro && <p className="mt-2 max-w-2xl text-lead text-fg-muted">{intro}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {meta && <div className="mt-5">{meta}</div>}
    </header>
  );
}

/**
 * Filterpillen voor contentontdekking. Eén actieve waarde, altijd zichtbaar
 * welke; het aantal staat erbij zodat niemand op een lege uitkomst klikt.
 */
export function FilterPills({
  items,
  active,
  className,
  ariaLabel,
}: {
  items: Array<{ label: string; href: string; count?: number }>;
  active: string;
  className?: string;
  ariaLabel: string;
}) {
  return (
    <nav aria-label={ariaLabel} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => {
        const on = item.href === active;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-copy transition-colors",
              on ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg-muted ring-1 ring-inset ring-line hover:text-fg hover:ring-line-strong",
            )}
          >
            {item.label}
            {typeof item.count === "number" && (
              <span className={cn("text-micro font-mono tabular-nums", on ? "text-fg-inverse/60" : "text-fg-subtle")}>{item.count}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * Lege staat. Nooit "geen data": zeg wat er ontbreekt, waarom, en wat de
 * volgende stap is.
 */
export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
  className,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  body: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("surface-quiet flex flex-col items-center px-6 py-12 text-center", className)}>
      {Icon && (
        <span className="mb-4 grid size-11 place-items-center rounded-full bg-bg-elevated text-fg-subtle">
          <Icon className="size-5" aria-hidden />
        </span>
      )}
      <p className="font-display text-h3 font-bold">{title}</p>
      <div className="mt-2 max-w-md text-copy text-fg-muted">{body}</div>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/** Skeleton voor laadtoestanden; respecteert prefers-reduced-motion. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-md bg-bg-muted motion-reduce:animate-none", className)} />;
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("space-y-2", className)} aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={cn("h-3.5", i === lines - 1 ? "w-2/3" : "w-full")} />
      ))}
    </div>
  );
}
