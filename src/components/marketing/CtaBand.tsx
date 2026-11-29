import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { site } from "@/config/site";

/**
 * De ene `surface-inverse`-CTA per pagina. Geen gloed, geen verloop.
 * Standaard leidt de primaire knop naar de gratis eerste les; de noot hoort
 * bij die knop. Geef je een andere primaire actie mee, geef dan ook een
 * passende `note` mee (of `null`).
 */
export function CtaBand({
  eyebrow = site.proposition,
  title,
  follow,
  body,
  primary = { label: FIRST_LESSON.label, href: FIRST_LESSON.href },
  secondary = { label: "Bekijk de cursussen", href: "/courses" },
  note,
}: {
  eyebrow?: string | null;
  title: string;
  follow?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
  note?: string | null;
}) {
  // Zonder eigen noot alleen de standaardnoot als de knop naar een gratis voorbeeldles gaat.
  const resolvedNote = note === undefined ? (primary.href.includes("/preview/") ? `${FIRST_LESSON.note}.` : null) : note;
  return (
    <Section tone="inverse" className="relative overflow-hidden">
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        {eyebrow && <p className="eyebrow text-fg-inverse/70">{eyebrow}</p>}
        <h2 className="mt-5 font-display text-h1 font-semibold sm:text-display">
          {title}
          {follow && (
            <>
              <br />
              <span className="text-fg-inverse/70">{follow}</span>
            </>
          )}
        </h2>
        {body && <p className="mt-6 max-w-xl text-lead text-fg-inverse/80">{body}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={primary.href} size="lg" variant="inverse">
            {primary.label}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="secondary" size="lg" className="bg-fg-inverse/10 text-fg-inverse ring-fg-inverse/20 hover:bg-fg-inverse/15">
              {secondary.label}
            </Button>
          )}
        </div>
        {resolvedNote && <p className="mt-4 font-mono text-label text-fg-inverse/60">{resolvedNote}</p>}
      </div>
    </Section>
  );
}
