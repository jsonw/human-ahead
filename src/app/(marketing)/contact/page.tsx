import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/marketing/ContactForm";
import { LessonNudge } from "@/components/marketing/funnel";
import { Section, SectionHeading } from "@/components/ui/Section";
import { company } from "@/config/company";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = { title: "Contact en support", description: "Hulp bij een les, je account of lidmaatschap, een correctie of een vraag. Een mens antwoordt doorgaans binnen één werkdag.", alternates: { canonical: "/contact" } };

const KINDS = new Set(["help", "account", "billing", "content", "correction", "contact", "press"]);

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const params = await searchParams;
  const kind = typeof params.onderwerp === "string" && KINDS.has(params.onderwerp) ? params.onderwerp : "contact";
  const url = typeof params.url === "string" ? params.url.slice(0, 500) : "";
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <Section className="pt-14 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Contact en support" title="Een mens antwoordt." intro="Hulp bij een les, je account of lidmaatschap, een correctie op de inhoud of gewoon een vraag. Doorgaans binnen één werkdag." as="h1" size="lg" />
            <ul className="mt-8 space-y-4 text-sm text-fg-muted">
              <li className="flex items-start gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-fg" aria-hidden /><span><strong className="text-fg">Liever mailen?</strong> <a href={`mailto:${company.supportEmail}`} className="underline underline-offset-4">{company.supportEmail}</a> voor support, <a href={`mailto:${company.privacyEmail}`} className="underline underline-offset-4">{company.privacyEmail}</a> voor privacyverzoeken.</span></li>
              <li><strong className="text-fg">Lidmaatschap opzeggen of wijzigen</strong> hoeft niet via ons: dat doe je zelf onder Lidmaatschap in de leeromgeving.</li>
              <li><strong className="text-fg">Klopt iets niet meer?</strong> AI-tools veranderen snel. Kies &ldquo;Klopt iets niet (meer)?&rdquo;, noem de pagina, en we controleren het.</li>
            </ul>
            <LessonNudge className="mt-8 border-t border-line pt-6" />
          </div>
          <div className="surface p-6 sm:p-8"><ContactForm defaultKind={kind} defaultUrl={url} /></div>
        </div>
      </Section>
    </>
  );
}
