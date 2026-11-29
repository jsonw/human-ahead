/**
 * Central pricing configuration.
 *
 * Every price shown anywhere on the site is derived from these records.
 * Never hardcode a price or a calculated monthly equivalent in a component:
 * change it here and it changes everywhere.
 *
 * Amounts are in euros. `vat` says how the amount is presented; checkout
 * decides the final VAT treatment based on customer type and country.
 */

import { LIMITS } from "@/lib/entitlements";

export type PlanId = "explore" | "ahead" | "ahead-pro" | "teams";
export type BillingInterval = "monthly" | "yearly";

export type Plan = {
  id: PlanId;
  name: string;
  /** Short positioning line shown under the plan name. */
  headline: string;
  monthly: number | null;
  yearly: number | null;
  /** Teams is priced per seat bundle, not per person. */
  perSeatsLabel?: string;
  highlighted: boolean;
  /** Staat in het aanbod op de site. Niet-getoonde plannen blijven werken voor bestaande klanten. */
  listed: boolean;
  badge?: string;
  cta: string;
  ctaHref: string;
  /** Feature list in display order. */
  includes: string[];
  /** For Pro: what it adds on top of Ahead. */
  addsTo?: PlanId;
  /** Small print under the CTA. */
  note?: string;
  vat: "excl" | "incl";
};

/**
 * Het aanbod is bewust klein: twee keuzes op de site (Gratis en Lidmaatschap,
 * per maand of per jaar). Pro en Teams bestaan nog voor bestaande klanten en
 * offertes, maar staan niet in het aanbod (`listed: false`).
 */
export const plans: Plan[] = [
  {
    id: "explore",
    name: "Gratis",
    headline: "Kijk eerst of het bij je past.",
    monthly: 0,
    yearly: 0,
    highlighted: false,
    listed: true,
    cta: "Begin gratis",
    ctaHref: "/register",
    includes: [
      "De eerste les van elke cursus",
      "Alle gidsen, artikelen en de begrippenlijst",
      "Je voortgang blijft bewaard",
      `${LIMITS.auditsPerDay.free} vindbaarheidscheck van je website per dag`,
    ],
    note: "Geen betaalgegevens nodig.",
    vat: "incl",
  },
  {
    id: "ahead",
    name: "Lidmaatschap",
    headline: "Alle cursussen, toegepast op je eigen bedrijf.",
    monthly: 39,
    yearly: 349,
    highlighted: true,
    listed: true,
    cta: "Word lid",
    ctaHref: "/register?plan=ahead",
    includes: [
      "Alle cursussen en lessen",
      "Oefeningen en een eindproject per cursus",
      "Een certificaat bij elke afgeronde cursus",
      "Templates, prompts en werkboeken",
      `AI-zichtbaarheid: zie of AI-assistenten je bedrijf noemen (tot ${LIMITS.visibilityQueries.ahead} vragen)`,
      `${LIMITS.auditsPerDay.ahead} vindbaarheidschecks van je website per dag`,
      "Nieuwe cursussen en updates zonder meerprijs",
    ],
    note: "Per maand betalen? Dan zeg je maandelijks op.",
    vat: "incl",
  },
  {
    id: "ahead-pro",
    name: "Lidmaatschap Pro",
    headline: "Lidmaatschap met uitgebreide meting.",
    monthly: 79,
    yearly: 749,
    highlighted: false,
    listed: false,
    cta: "Kies Pro",
    ctaHref: "/register?plan=ahead-pro",
    addsTo: "ahead",
    includes: [
      `AI-zichtbaarheid: tot ${LIMITS.visibilityQueries.pro} vragen`,
      "Vergelijking met concurrenten",
      "Bronvermeldingen volgen, met trends",
      `${LIMITS.auditsPerDay.pro} vindbaarheidschecks per dag, met advies per kanaal`,
      "Maandelijkse rapportage om te downloaden",
    ],
    vat: "incl",
  },
  {
    id: "teams",
    name: "Teams",
    headline: "Alle cursussen voor je team, met overzicht.",
    monthly: 299,
    yearly: 2990,
    perSeatsLabel: "tot vijf gebruikers",
    highlighted: false,
    listed: false,
    cta: "Plan een gesprek",
    ctaHref: "/teams",
    includes: [
      "Alle cursussen voor ieder teamlid",
      "Eén werkruimte, met uitnodigingen",
      "Plekken toewijzen en overdragen",
      "Leerroutes per rol",
      "Voortgang en afronding per cursus",
      "Certificaten per teamlid",
      "Gedeelde bedrijfscontext en materialen",
      "AI-volwassenheidsscan voor de organisatie",
      "Beheeromgeving",
    ],
    note: "Jaarlijks betalen scheelt twee maanden.",
    vat: "excl",
  },
];

/** De twee keuzes die de site toont. */
export const LISTED_PLAN_IDS: PlanId[] = plans.filter((p) => p.listed).map((p) => p.id);

/**
 * Founding Member offer. Rendered only while `active` is true.
 * Set `maxMembers` to null when there is no real hard cap — never show a
 * number that is not actually enforced.
 */
export const foundingOffer = {
  // Uit (29-11-2026): één prijs per periode, geen derde variant. Bestaande Founding-leden houden hun tarief.
  active: false,
  yearly: 249,
  regularPlan: "ahead" as PlanId,
  maxMembers: null as number | null,
  endsOn: null as string | null, // ISO date, e.g. "2026-12-31"
  /** How many renewal years keep the founding rate. */
  lockedRenewalYears: 2,
  badgeName: "Founding Member",
};

/**
 * Het lidmaatschap zoals het overal op de site staat: met Founding Member
 * zolang dat loopt, anders de gewone jaarprijs. Eén plek, zodat de homepage,
 * de membership-pagina en de prijspagina hetzelfde zeggen.
 */
export function aheadOffer() {
  const ahead = getPlan("ahead");
  if (foundingOffer.active) {
    const years = foundingOffer.lockedRenewalYears;
    return {
      founding: true,
      yearly: foundingOffer.yearly,
      href: "/register?plan=founding",
      label: `${formatEuroPlain(foundingOffer.yearly)} per jaar (Founding Member)`,
      terms: `Dat tarief houd je ook bij de volgende ${years === 1 ? "verlenging" : `${years} verlengingen`}. Daarna ${formatEuroPlain(ahead.yearly!)} per jaar. Of ${formatEuroPlain(ahead.monthly!)} per maand, maandelijks opzegbaar.`,
    };
  }
  return {
    founding: false,
    yearly: ahead.yearly!,
    href: "/register?plan=ahead",
    label: `${formatEuroPlain(ahead.yearly!)} per jaar`,
    terms: `Of ${formatEuroPlain(ahead.monthly!)} per maand, maandelijks opzegbaar.`,
  };
}

function formatEuroPlain(n: number) {
  return "€ " + n.toLocaleString("nl-NL");
}

export function getPlan(id: PlanId): Plan {
  const plan = plans.find((p) => p.id === id);
  if (!plan) throw new Error(`Unknown plan: ${id}`);
  return plan;
}

/** Monthly equivalent when paying yearly, e.g. 349 / 12 = 29.08 */
export function yearlyAsMonthly(plan: Plan): number | null {
  if (plan.yearly === null) return null;
  return Math.round((plan.yearly / 12) * 100) / 100;
}

/** What you save per year by paying yearly instead of monthly. */
export function yearlySavings(plan: Plan): number | null {
  if (plan.yearly === null || plan.monthly === null) return null;
  return plan.monthly * 12 - plan.yearly;
}

export const INDIVIDUAL_PLAN_IDS: PlanId[] = ["explore", "ahead", "ahead-pro"];
