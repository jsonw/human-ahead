import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResourceList } from "@/components/learn/ResourceList";
import { Breadcrumbs } from "@/components/ui/Nav";
import { publishedCourses } from "@/content/courses";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Materiaal", robots: { index: false } };

export default async function TemplatesPage({ searchParams }: PageProps<"/app/templates">) {
  const { profile } = await requireSession("/app/templates");
  const paid = getEntitlements(profile).paid;
  const params = await searchParams;
  const filter = typeof params.course === "string" ? params.course : "";
  const list = publishedCourses.filter((c) => !filter || c.slug === filter);

  const current = publishedCourses.find((c) => c.slug === filter) ?? null;
  const total = publishedCourses.reduce((n, c) => n + c.resources.length, 0);
  const chip = "inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-[14px] font-medium transition-colors";

  return (
    <div className="space-y-8">
      {/* Waar je bent en hoe je terugkomt bij alles (feedback 02-12-2026). */}
      <Breadcrumbs items={current ? [{ label: "Leren", href: "/app/learn" }, { label: "Materiaal", href: "/app/templates" }, { label: current.title }] : [{ label: "Leren", href: "/app/learn" }, { label: "Materiaal" }]} />
      <header>
        <h1 className="font-display text-h1 font-semibold">{current ? `Materiaal bij ${current.title}` : "Materiaal"}</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">
          {current ? `${current.resources.length} bestanden bij deze cursus.` : `${total} bestanden bij ${publishedCourses.length} cursussen.`} Templates, checklists, canvassen, prompts en werkboeken. Vul ze in in Word of Excel, print of lees ze als PDF, of kopieer de prompts. {!paid && "Als lid download je alles."}
        </p>
        {current && (
          <Link href={`/app/courses/${current.slug}`} className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-[15px] font-medium text-fg underline underline-offset-4 hover:no-underline">
            Naar de cursus
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </header>

      {/* Overzicht: alle cursussen als filter, met het aantal bestanden. */}
      <nav aria-label="Materiaal per cursus" className="flex flex-wrap gap-2">
        <Link href="/app/templates" aria-current={!current ? "page" : undefined} className={`${chip} ${!current ? "bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg hover:bg-[var(--control-hover)]"}`}>
          Alle cursussen <span className="tabular-nums opacity-70">{total}</span>
        </Link>
        {publishedCourses.map((c) => {
          const on = current?.slug === c.slug;
          return (
            <Link key={c.slug} href={`/app/templates?course=${c.slug}`} aria-current={on ? "page" : undefined} className={`${chip} ${on ? "bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg hover:bg-[var(--control-hover)]"}`}>
              {c.title} <span className="tabular-nums opacity-70">{c.resources.length}</span>
            </Link>
          );
        })}
      </nav>

      {list.map((c) => (
        <section key={c.slug} aria-labelledby={`mat-${c.slug}`}>
          {!current && (
            <h2 id={`mat-${c.slug}`} className="font-display text-h3 font-semibold">
              <Link href={`/app/templates?course=${c.slug}`} className="hover:underline hover:underline-offset-4">
                {c.title}
              </Link>
            </h2>
          )}
          {current && <h2 id={`mat-${c.slug}`} className="sr-only">{c.title}</h2>}
          <div className={current ? "" : "mt-3"}>
            <ResourceList resources={c.resources} paid={paid} />
          </div>
        </section>
      ))}
    </div>
  );
}
