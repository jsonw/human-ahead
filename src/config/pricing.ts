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
    headline: "Eerst ontdekken.",
    monthly: 0,
    yearly: 0,
    highlighted: false,
    cta: "Maak een gratis account",
    ctaHref: "/register",
    includes: [
      "Human Ahead account",
      "De eerste les van elke cursus, zonder account te proberen",
      "Publieke guides en blog",
      "Tool directory",
      "Begrippenlijst",
      "Basisvoortgang en profiel",
      "Basis AI Visibility preview",
      "Eén introductie-assessment voor je bedrijf",
    ],
    note: "Geen betaalgegevens nodig.",
    vat: "incl",
  },
  {
    id: "ahead",
    name: "Ahead",
    headline: "Van leren naar uitvoeren.",
    monthly: 39,
    yearly: 349,
    highlighted: true,
    cta: "Word Ahead",
    ctaHref: "/register?plan=ahead",
    includes: [
      "Alle 9 cursussen en modules",
      "Alle diagramlessen en bouwlessen",
      "Alle quizzen, oefeningen en eindprojecten",
      "Cursuscertificaten",
      "Complete template- en promptbibliotheek",
      "Alle playbooks en werkboeken",
      "Learning paths",
      "XP, achievements, bookmarks en notities",
      "Persoonlijke aanbevelingen",
      "AI Referral Tracking",
      "Basis AI Visibility Monitor",
      "Basis GEO-audits",
      "Nieuwe cursussen en doorlopende updates",
    ],
    note: "Direct toegang na registratie.",
    vat: "incl",
  },
  {
    id: "ahead-pro",
    name: "Ahead Pro",
    headline: "Meten. Verbeteren. Voorblijven.",
    monthly: 79,
    yearly: 749,
    highlighted: false,
    cta: "Word Ahead Pro",
    ctaHref: "/register?plan=ahead-pro",
    addsTo: "ahead",
    includes: [
      "Geavanceerde AI Visibility Monitor",
      "Grotere set gemonitorde vragen",
      "Concurrentievergelijking op AI-zichtbaarheid",
      "Citatiemonitoring en historische trends",
      "Diepere GEO-audits en kanaaladvies",
      "Maandelijkse Implementation Labs (binnenkort)",
      "Maandelijkse masterclass en live Q&A (binnenkort)",
      "Pro-playbooks en Pro-templates",
      "Geavanceerde rapportages, maandelijks te downloaden",
      "Eerste toegang tot nieuwe platformfuncties",
    ],
    vat: "incl",
  },
  {
    id: "teams",
    name: "Teams",
    headline: "Maak AI-vaardigheid onderdeel van je team.",
    monthly: 299,
    yearly: 2990,
    perSeatsLabel: "tot 5 gebruikers",
    highlighted: false,
    cta: "Bekijk Teams",
    ctaHref: "/teams",
    includes: [
      "Alle Ahead-content voor ieder teamlid",
      "Organisatie-werkruimte en uitnodigingen",
      "Seat management",
      "Team learning paths",
      "Voortgang en afrondingsrapportage",
      "Certificaten per teamlid",
      "Gedeelde bedrijfscontext en resources",
      "AI maturity-assessment voor de organisatie",
      "Beheerdersdashboard",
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
