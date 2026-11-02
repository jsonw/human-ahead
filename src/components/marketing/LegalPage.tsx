import type { ReactNode } from "react";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { formatDate } from "@/lib/utils";

const docs = [
  ["Privacyverklaring", "/privacy"],
  ["Cookieverklaring", "/cookies"],
  ["Algemene voorwaarden", "/terms"],
  ["Abonnement en opzeggen", "/abonnementsvoorwaarden"],
  ["Disclaimer", "/disclaimer"],
] as const;

/** Shared frame for the legal documents: title, version date, sibling navigation, readable typography. */
export function LegalPage({ title, updated, version, intro, children }: { title: string; updated: string; version?: string; intro?: string; children: ReactNode }) {
  return (
    <Section width="narrow" className="pt-12 sm:pt-16">
      <nav aria-label="Juridische documenten" className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-fg-subtle">
        {docs.map(([label, href]) => (
          <Link key={href} href={href} className={href === `/${title === "Privacyverklaring" ? "privacy" : ""}` ? "text-fg" : "hover:text-fg"}>{label}</Link>
        ))}
      </nav>
      <h1 className="mt-6 text-4xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-fg-subtle">Versie {version ?? formatDate(updated)} · geldig vanaf {formatDate(updated)}</p>
      {intro && <p className="mt-6 text-lg leading-relaxed text-fg-muted">{intro}</p>}
      <div className="mt-8 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-base [&_h3]:font-bold [&_li]:mt-1.5 [&_li]:text-[0.9375rem] [&_li]:leading-relaxed [&_li]:text-fg-muted [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-3 [&_p]:text-[0.9375rem] [&_p]:leading-relaxed [&_p]:text-fg-muted [&_strong]:text-fg [&_table]:mt-4 [&_table]:w-full [&_table]:text-sm [&_td]:py-2 [&_td]:pr-4 [&_td]:align-top [&_td]:text-fg-muted [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:text-xs [&_th]:uppercase [&_th]:tracking-[0.12em] [&_th]:text-fg-subtle [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </Section>
  );
}
