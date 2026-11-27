/**
 * Site-wide identity. One place for the facts that search engines and
 * answer engines should see consistently: who we are, what we do, for whom.
 */
export const site = {
  name: "Human Ahead",
  legalName: "Human Ahead",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3210",
  locale: "nl-NL",
  language: "nl",
  /**
   * De boodschap in drie lagen. Gebruik deze, verzin per pagina geen nieuwe slogan.
   * - brandLine: de merkregel. Footer, slotbanden, certificaat.
   * - proposition: wat we doen, in één zin. Titels en metabeschrijvingen.
   * - campaignLine: de campagnekop van de homepage (het wisselende woord staat in de hero).
   */
  brandLine: "Blijf mens. Blijf voor.",
  proposition: "Leer AI door te zien hoe het werkt.",
  campaignLine: "Minder handwerk. Meer ondernemen.",
  description:
    "Korte, visuele AI-lessen voor ondernemers en MKB. Je ziet stap voor stap hoe AI werkt en past het daarna toe in je eigen bedrijf: van mail en offertes tot vindbaarheid en automatisering. De eerste les is gratis.",
  /** Short, consistent entity description for structured data and llms.txt. */
  entityDescription:
    "Human Ahead is een Nederlands leer- en groeiplatform dat ondernemers, zzp'ers, startups en MKB helpt AI te begrijpen en praktisch toe te passen: vindbaarheid (SEO en GEO), marketing, content, automatisering, software bouwen, klantcontact en AI-strategie.",
  audience: ["Startende ondernemers", "Zzp'ers", "Kleine bedrijven (2–50)", "MKB"],
  region: "Nederland",
  email: "hallo@humanahead.nl",
  /**
   * Numeriek id van de LinkedIn-pagina van Human Ahead, voor "Toevoegen aan profiel" (logo en
   * link bij het certificaat). Zonder id gebruikt LinkedIn alleen de naam. In te vullen zodra de
   * pagina er is: NEXT_PUBLIC_LINKEDIN_ORG_ID.
   */
  linkedinOrganizationId: process.env.NEXT_PUBLIC_LINKEDIN_ORG_ID || undefined,
  social: {
    linkedin: "https://www.linkedin.com/company/humanahead",
    youtube: "https://www.youtube.com/@humanahead",
  },
  /** Until real names are supplied, content is attributed to the editorial team. */
  editorialAuthor: {
    name: "Human Ahead Redactie",
    slug: "redactie",
    bio: "De redactie van Human Ahead schrijft en controleert lesmateriaal, guides en artikelen. We vermelden bij elke tekst wanneer die voor het laatst is gecontroleerd.",
  },
} as const;

export type Site = typeof site;
