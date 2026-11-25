import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { foundingOffer, getPlan, yearlyAsMonthly } from "@/config/pricing";
import { formatEuro } from "@/lib/utils";

/**
 * Prijzen in het kort, voor de homepage: Explore naast Ahead, de rest op
 * /pricing. Eén primaire knop (de gratis les), Ahead als tweede keuze.
 * Alle bedragen komen uit config/pricing.ts.
 */
export function PricingTeaser({ lessons, courses }: { lessons: number; courses: number }) {
  const ahead = getPlan("ahead");
  const teams = getPlan("teams");
  const perMonth = yearlyAsMonthly(ahead);
  const founding = foundingOffer.active;

  return (
    <div>
      <div className="flex flex-col items-center gap-3 text-center">
        <Eyebrow>Prijzen</Eyebrow>
        <h2 className="max-w-2xl font-display text-h2 font-semibold sm:text-h1">Begin gratis. Word Ahead als het werkt.</h2>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
        {/* Explore */}
        <article className="surface flex flex-col p-6 sm:p-7">
          <h3 className="font-display text-h3 font-semibold">Explore</h3>
          <p className="mt-1 text-copy text-fg-muted">Eerst zien of het bij je past.</p>
          <p className="mt-5 font-display text-h1 font-semibold">{formatEuro(0)}</p>
          <ul className="mt-5 space-y-2.5 text-copy text-fg-muted">
            {["De eerste les van elke cursus", "Guides, blog, tools en begrippen", "Geen betaalgegevens nodig"].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-ok-text" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-7">
            <Button href={FIRST_LESSON.href} size="lg" className="w-full">
              {FIRST_LESSON.label}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <p className="mt-2 text-center text-ui text-fg-muted">{FIRST_LESSON.note}</p>
          </div>
        </article>

        {/* Ahead */}
        <article className="surface flex flex-col border-edge p-6 sm:p-7">
          <h3 className="font-display text-h3 font-semibold">Ahead</h3>
          <p className="mt-1 text-copy text-fg-muted">Alles, om het in je bedrijf toe te passen.</p>
          {founding ? (
            <div className="mt-5">
              <p className="font-display text-h1 font-semibold">
                {formatEuro(foundingOffer.yearly)}
                <span className="ml-1.5 text-copy font-normal text-fg-muted">eerste jaar</span>
              </p>
              <p className="mt-1 text-ui text-fg-muted">
                Founding Member-prijs, daarna {formatEuro(ahead.yearly!)} per jaar. Of {formatEuro(ahead.monthly!)} per maand.
              </p>
            </div>
          ) : (
            <div className="mt-5">
              <p className="font-display text-h1 font-semibold">
                {formatEuro(ahead.yearly!)}
                <span className="ml-1.5 text-copy font-normal text-fg-muted">per jaar</span>
              </p>
              {perMonth !== null && <p className="mt-1 text-ui text-fg-muted">{formatEuro(perMonth, 2)} per maand bij jaarbetaling, of {formatEuro(ahead.monthly!)} per maand.</p>}
            </div>
          )}
          <ul className="mt-5 space-y-2.5 text-copy text-fg-muted">
            {[`Alle ${courses} cursussen, ${lessons} lessen`, "Elke cursus eindigt in een eindproject", "Templates, playbooks en AI Visibility"].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-ok-text" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-7">
            <Button href={founding ? "/register?plan=founding" : "/register?plan=ahead"} variant="secondary" size="lg" className="w-full">
              Word Ahead
            </Button>
            <p className="mt-2 text-center text-ui text-fg-muted">Maandelijks opzegbaar bij maandbetaling.</p>
          </div>
        </article>
      </div>

      <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-3 text-center text-copy text-fg-muted">
        <Link href="/pricing" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-fg underline underline-offset-4 hover:no-underline">
          Vergelijk alle abonnementen
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <p>
          Voor een team? Teams is er vanaf vijf gebruikers voor {formatEuro(teams.monthly!)} per maand, excl. btw.{" "}
          <Link href="/teams" className="text-fg underline underline-offset-4 hover:no-underline">
            Bekijk Teams
          </Link>
        </p>
      </div>
    </div>
  );
}
