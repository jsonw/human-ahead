"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { INDIVIDUAL_PLAN_IDS, foundingOffer, getPlan, plans, yearlyAsMonthly, yearlySavings, type BillingInterval } from "@/config/pricing";
import { cn, formatEuro } from "@/lib/utils";

/**
 * De volledige prijsweergave voor /pricing. Elk bedrag komt uit
 * config/pricing.ts. Het Founding Member-aanbod zit ín de Ahead-kaart, zodat
 * er maar één primaire knop op de rij staat.
 */
export function PricingSection({
  compact = false,
  showTeams = false,
  showHeading = true,
}: {
  compact?: boolean;
  showTeams?: boolean;
  showHeading?: boolean;
}) {
  const [interval, setInterval] = useState<BillingInterval>("yearly");
  const individual = INDIVIDUAL_PLAN_IDS.map(getPlan);
  const ahead = getPlan("ahead");

  return (
    <div>
      {showHeading && (
        <div className="flex flex-col items-center gap-4 text-center">
          <Eyebrow>Kies wat bij je past</Eyebrow>
          <h2 className="max-w-2xl font-display text-h2 font-semibold sm:text-h1">Begin gratis. Word Ahead als het werkt.</h2>
        </div>
      )}

      {/* Interval toggle */}
      <div className="mt-10 flex items-center justify-center">
        <div role="radiogroup" aria-label="Betaalperiode" className="surface inline-flex rounded-full p-1">
          {(["yearly", "monthly"] as BillingInterval[]).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={interval === value}
              onClick={() => setInterval(value)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                interval === value ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted hover:text-fg",
              )}
            >
              {value === "yearly" ? "Jaarlijks" : "Maandelijks"}
            </button>
          ))}
        </div>
        {interval === "yearly" && yearlySavings(ahead) !== null && (
          <span className="ml-3 hidden text-sm text-fg-muted sm:inline">
            Bespaar {formatEuro(yearlySavings(ahead)!)} op Ahead
          </span>
        )}
      </div>

      <div className={cn("mt-10 grid items-start gap-5", showTeams ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
        {[...individual, ...(showTeams ? [getPlan("teams")] : [])].map((plan) => {
          const isFree = plan.monthly === 0;
          const monthlyEquivalent = yearlyAsMonthly(plan);
          const price = interval === "yearly" ? plan.yearly : plan.monthly;
          const savings = yearlySavings(plan);
          // Founding Member: alleen bij jaarbetaling, alleen op Ahead, alleen zolang het aanbod loopt.
          const founding = plan.id === foundingOffer.regularPlan && foundingOffer.active && interval === "yearly";
          const badge = founding ? "Founding Member-prijs" : plan.badge;

          return (
            <article
              key={plan.id}
              id={plan.id === foundingOffer.regularPlan ? "founding" : undefined}
              className={cn(
                "scroll-mt-24",
                "relative flex h-full flex-col rounded-lg border bg-bg-elevated p-6 shadow-card",
                plan.highlighted ? "border-edge ring-1 ring-edge" : "border-line",
              )}
            >
              {badge && (
                <span className="absolute -top-3 left-6 rounded-full bg-bg-inverse px-3 py-1 text-xs font-semibold text-fg-inverse">
                  {badge}
                </span>
              )}

              <h3 className="font-display text-xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-fg-muted">{plan.headline}</p>

              <div className="mt-6">
                {isFree ? (
                  <p className="font-display text-4xl font-bold">€ 0</p>
                ) : plan.id === "teams" ? (
                  <>
                    <p className="font-display text-4xl font-bold">
                      {formatEuro(interval === "yearly" ? plan.yearly! : plan.monthly!)}
                      <span className="ml-1 text-base font-medium text-fg-subtle">/ {interval === "yearly" ? "jaar" : "maand"}</span>
                    </p>
                    <p className="mt-1 text-sm text-fg-muted">
                      {plan.perSeatsLabel}
                      {interval === "yearly" && monthlyEquivalent !== null ? ` · ${formatEuro(monthlyEquivalent, 2)} per maand bij jaarbetaling` : ""}
                    </p>
                  </>
                ) : (
                  <>
                    {founding ? (
                      <>
                        <p className="font-display text-4xl font-bold">
                          {formatEuro(foundingOffer.yearly)}
                          <span className="ml-1 text-base font-medium text-fg-muted">/ eerste jaar</span>
                        </p>
                        <p className="mt-1 text-sm text-fg-muted">
                          In plaats van <span className="line-through">{formatEuro(price!)}</span> per jaar.
                        </p>
                      </>
                    ) : (
                    <p className="font-display text-4xl font-bold">
                      {formatEuro(price!)}
                      <span className="ml-1 text-base font-medium text-fg-muted">/ {interval === "yearly" ? "jaar" : "maand"}</span>
                    </p>
                    )}
                    {interval === "monthly" && plan.yearly && <p className="mt-1 text-sm text-fg-muted">Of {formatEuro(plan.yearly)} per jaar</p>}
                    {interval === "yearly" && !founding && monthlyEquivalent !== null && (
                      <p className="mt-1 text-sm text-fg-muted">
                        {formatEuro(monthlyEquivalent, 2)} per maand bij jaarbetaling
                        {savings ? <span className="text-fg"> · bespaar {formatEuro(savings)} ten opzichte van maandelijks</span> : null}
                      </p>
                    )}
                  </>
                )}
                {plan.vat === "excl" && <p className="mt-1 text-xs text-fg-muted">Exclusief btw</p>}
              </div>

              <div className="mt-6">
                <Button href={founding ? "/register?plan=founding" : plan.ctaHref} variant={plan.highlighted ? "primary" : "secondary"} className="w-full">
                  {plan.cta}
                </Button>
                {founding ? (
                  <p className="mt-2 text-center text-xs text-fg-muted">
                    Founding Member: {formatEuro(foundingOffer.yearly)} voor je eerste jaar
                    {foundingOffer.lockedRenewalYears ? `, dat tarief ook bij de volgende ${foundingOffer.lockedRenewalYears} verlengingen` : ""}.
                    {foundingOffer.maxMembers ? ` Voor de eerste ${foundingOffer.maxMembers} leden.` : ""}
                  </p>
                ) : (
                  plan.note && <p className="mt-2 text-center text-xs text-fg-muted">{plan.note}</p>
                )}
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                {plan.addsTo && (
                  <li className="text-xs font-medium uppercase tracking-[0.12em] text-fg-muted">
                    Alles in {getPlan(plan.addsTo).name}, plus
                  </li>
                )}
                {(compact ? plan.includes.slice(0, 6) : plan.includes).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden />
                    {item}
                  </li>
                ))}
                {compact && plan.includes.length > 6 && (
                  <li className="text-sm text-fg-muted">+ {plan.includes.length - 6} meer</li>
                )}
              </ul>
            </article>
          );
        })}
      </div>

      {compact && (
        <p className="mt-6 text-center text-sm text-fg-muted">
          <a href="/pricing" className="font-medium text-fg underline underline-offset-4">
            Vergelijk alle abonnementen
          </a>
        </p>
      )}
    </div>
  );
}

export { plans };
