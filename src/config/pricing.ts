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

export const plans: Plan[] = [
  {
    id: "explore",
    name: "Explore",
    headline: "Eerst zien of het bij je past.",
    monthly: 0,
    yearly: 0,
    highlighted: false,
    cta: "Maak een gratis account",
    ctaHref: "/register",
    includes: [
      "De eerste les van elke cursus, ook zonder account",
      "Guides, blog, playbooks en de toolgids",
      "Begrippenlijst",
      "Voortgang en profiel",
      `${LIMITS.auditsPerDay.free} automatische GEO-audit per dag`,
      "Eén korte AI-scan van je bedrijf",
    ],
    note: "Geen betaalgegevens nodig.",
    vat: "incl",
  },
  {
    id: "ahead",
    name: "Ahead",
    headline: "Alles om het in je bedrijf toe te passen.",
    monthly: 39,
    yearly: 349,
    highlighted: true,
    cta: "Word Ahead",
    ctaHref: "/register?plan=ahead",
    includes: [
      "Alle cursussen, met alle lessen en bouwlessen",
      "Alle quizzen, oefeningen en eindprojecten",
      "Een certificaat per afgeronde cursus",
      "De complete template- en promptbibliotheek",
      "Alle playbooks en werkboeken",
      "Leerroutes per doel",
      "XP, badges, bladwijzers en notities",
      "Persoonlijke aanbevelingen",
      "AI-verkeer meten: bezoek vanuit AI-assistenten",
      `AI Visibility: tot ${LIMITS.visibilityQueries.ahead} gemonitorde vragen`,
      `${LIMITS.auditsPerDay.ahead} automatische GEO-audits per dag`,
      "Nieuwe cursussen en doorlopende updates",
    ],
    note: "Direct toegang zodra je betaling rond is.",
    vat: "incl",
  },
  {
    id: "ahead-pro",
    name: "Ahead Pro",
    headline: "Voor wie wil blijven meten en verbeteren.",
    monthly: 79,
    yearly: 749,
    highlighted: false,
    cta: "Word Ahead Pro",
    ctaHref: "/register?plan=ahead-pro",
    addsTo: "ahead",
    includes: [
      `AI Visibility: tot ${LIMITS.visibilityQueries.pro} gemonitorde vragen`,
      "Vergelijking met concurrenten op AI-zichtbaarheid",
      "Citaties volgen, met historische trends",
      `${LIMITS.auditsPerDay.pro} automatische GEO-audits per dag, met kanaaladvies`,
      "Uitgebreide rapportages, maandelijks te downloaden",
      "Als eerste nieuwe functies",
      "Maandelijkse implementatielabs (binnenkort)",
      "Maandelijkse masterclass en live vragenuur (binnenkort)",
      "Pro-playbooks en Pro-templates (binnenkort)",
    ],
    vat: "incl",
  },
  {
    id: "teams",
    name: "Teams",
    headline: "AI-vaardigheid voor je hele team, met overzicht.",
    monthly: 299,
    yearly: 2990,
    perSeatsLabel: "tot vijf gebruikers",
    highlighted: false,
    cta: "Bekijk Teams",
    ctaHref: "/teams",
    includes: [
      "Alle Ahead-content voor ieder teamlid",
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

/**
 * Founding Member offer. Rendered only while `active` is true.
 * Set `maxMembers` to null when there is no real hard cap — never show a
 * number that is not actually enforced.
 */
export const foundingOffer = {
  active: true,
  yearly: 249,
  regularPlan: "ahead" as PlanId,
  maxMembers: null as number | null,
  endsOn: null as string | null, // ISO date, e.g. "2026-12-31"
  /** How many renewal years keep the founding rate. */
  lockedRenewalYears: 2,
  badgeName: "Founding Member",
};

/**
 * Het Ahead-aanbod zoals het overal op de site staat: met Founding Member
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
      label: `${formatEuroPlain(foundingOffer.yearly)} per jaar als Founding Member`,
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
