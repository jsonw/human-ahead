import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function CtaBand({
  eyebrow,
  title,
  follow,
  body,
  primary = { label: "Start met Human Ahead", href: "/register" },
  secondary = { label: "Begin gratis", href: "/register" },
  note = "Geen betaalgegevens nodig voor Explore.",
}: {
  eyebrow?: string;
  title: string;
  follow?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
  note?: string | null;
}) {
  return (
    <Section tone="inverse" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-info/15 blur-3xl" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        {eyebrow && <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-bright">{eyebrow}</p>}
        <h2 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
          {title}
          {follow && (
            <>
              <br />
              <span className="text-accent-bright">{follow}</span>
            </>
          )}
        </h2>
        {body && <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-80">{body}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={primary.href} size="lg">
            {primary.label}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="secondary" size="lg" className="bg-white/10 text-fg-inverse ring-white/20 hover:bg-white/15">
              {secondary.label}
            </Button>
          )}
        </div>
        {note && <p className="mt-4 text-xs opacity-60">{note}</p>}
      </div>
    </Section>
  );
}
