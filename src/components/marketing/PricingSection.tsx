"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LISTED_PLAN_IDS, getPlan, plans, yearlyAsMonthly, yearlySavings, type BillingInterval } from "@/config/pricing";
import { cn, formatEuro } from "@/lib/utils";

/**
 * De prijsweergave voor /pricing: twee keuzes (Gratis en Lidmaatschap), met
 * één schakelaar voor per jaar of per maand. Elk bedrag komt uit
 * config/pricing.ts.
 */
export function PricingSection({ showHeading = true }: { showHeading?: boolean }) {
  const [interval, setInterval] = useState<BillingInterval>("yearly");
  const listed = LISTED_PLAN_IDS.map(getPlan);
  const member = getPlan("ahead");
  const savings = yearlySavings(member);

  return (
    <div>
      {showHeading && (
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">Prijzen</p>
          <h2 className="max-w-2xl font-display text-h2 font-semibold sm:text-h1">Begin gratis. Word lid als het je helpt.</h2>
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <div role="radiogroup" aria-label="Betaalperiode" className="surface inline-flex rounded-full p-1">
          {(["yearly", "monthly"] as BillingInterval[]).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={interval === value}
              onClick={() => setInterval(value)}
              className={cn("min-h-10 rounded-full px-4 text-sm font-medium transition-colors", interval === value ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted hover:text-fg")}
            >
              {value === "yearly" ? "Per jaar" : "Per maand"}
            </button>
          ))}
        </div>
        {interval === "yearly" && savings ? <span className="text-sm text-fg-muted">Per jaar betaal je {formatEuro(savings)} minder</span> : null}
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl items-stretch gap-5 md:grid-cols-2">
        {listed.map((plan) => {
          const isFree = plan.monthly === 0;
          const price = interval === "yearly" ? plan.yearly : plan.monthly;
          const perMonth = yearlyAsMonthly(plan);
          return (
            <article key={plan.id} className={cn("surface relative flex h-full flex-col p-6 sm:p-7", plan.highlighted && "border-edge")}>
              <h3 className="font-display text-h3 font-semibold">{plan.name}</h3>
              <p className="mt-1 text-copy text-fg-muted">{plan.headline}</p>

              <div className="mt-6 min-h-[5.5rem]">
                <p className="font-display text-4xl font-semibold">
                  {formatEuro(isFree ? 0 : price!)}
                  {!isFree && <span className="ml-1.5 text-base font-medium text-fg-muted">per {interval === "yearly" ? "jaar" : "maand"}</span>}
                </p>
                {!isFree && interval === "yearly" && perMonth !== null && <p className="mt-1 text-sm text-fg-muted">Dat is {formatEuro(perMonth, 2)} per maand.</p>}
                {!isFree && interval === "monthly" && plan.yearly && <p className="mt-1 text-sm text-fg-muted">Of {formatEuro(plan.yearly)} per jaar.</p>}
                {isFree && <p className="mt-1 text-sm text-fg-muted">Voor altijd.</p>}
              </div>

              <ul className="mt-2 space-y-2.5 border-t border-line pt-5">
                {plan.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-copy text-fg-muted">
                    <Check className="mt-1 size-4 shrink-0 text-ok-text" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <Button href={plan.id === "ahead" ? `/register?plan=ahead&interval=${interval}` : plan.ctaHref} variant={plan.highlighted ? "primary" : "secondary"} size="lg" className="w-full">
                  {plan.cta}
                </Button>
                {plan.note && <p className="mt-2 text-center text-ui text-fg-muted">{plan.note}</p>}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export { plans };
