import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { aheadOffer, getPlan, yearlyAsMonthly } from "@/config/pricing";
import { formatEuro } from "@/lib/utils";

/**
 * Prijzen in het kort, voor de homepage: de twee keuzes naast elkaar.
 * Eén primaire knop (de gratis les), het lidmaatschap als tweede keuze.
 * Alle bedragen komen uit config/pricing.ts.
 */
export function PricingTeaser({ lessons, courses }: { lessons: number; courses: number }) {
  const ahead = getPlan("ahead");
  const free = getPlan("explore");
  const perMonth = yearlyAsMonthly(ahead);
  const offer = aheadOffer();

  return (
    <div>
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="eyebrow">Prijzen</p>
        <h2 className="max-w-2xl font-display text-h2 font-semibold sm:text-h1">Begin gratis. Word lid als het je helpt.</h2>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
        {/* Gratis */}
        <article className="surface flex flex-col p-6 sm:p-7">
          <h3 className="font-display text-h3 font-semibold">{free.name}</h3>
          <p className="mt-1 text-copy text-fg-muted">{free.headline}</p>
          <p className="mt-5 font-display text-h1 font-semibold">{formatEuro(0)}</p>
          <ul className="mt-5 space-y-2.5 text-copy text-fg-muted">
            {["De eerste les van elke cursus", "Alle gidsen, artikelen en de begrippenlijst", "Geen betaalgegevens nodig"].map((item) => (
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

        {/* Lidmaatschap */}
        <article className="surface flex flex-col border-edge p-6 sm:p-7">
          <h3 className="font-display text-h3 font-semibold">{ahead.name}</h3>
          <p className="mt-1 text-copy text-fg-muted">{ahead.headline}</p>
          <div className="mt-5">
            <p className="font-display text-h1 font-semibold">
              {formatEuro(offer.yearly)}
              <span className="ml-1.5 text-copy font-normal text-fg-muted">per jaar</span>
            </p>
            <p className="mt-1 text-ui text-fg-muted">
              {offer.founding ? "Founding Member-prijs. " : perMonth !== null ? `${formatEuro(perMonth, 2)} per maand bij jaarbetaling. ` : ""}
              {offer.terms}
            </p>
          </div>
          <ul className="mt-5 space-y-2.5 text-copy text-fg-muted">
            {[`Alle ${courses} cursussen, ${lessons} lessen`, "Een eindproject en certificaat per cursus", "Templates, prompts en werkboeken"].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-ok-text" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-7">
            <Button href={offer.href} variant="secondary" size="lg" className="w-full">
              {ahead.cta}
            </Button>
          </div>
        </article>
      </div>

      <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-3 text-center text-copy text-fg-muted">
        <Link href="/pricing" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-fg underline underline-offset-4 hover:no-underline">
          Bekijk wat er in het lidmaatschap zit
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
