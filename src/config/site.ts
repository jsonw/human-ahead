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
  tagline: "Blijf voor. Werk slimmer met AI.",
  taglineInternational: "Stay human. Stay ahead.",
  proposition: "Van AI begrijpen naar AI gebruiken.",
  campaignLine: "Leer wat verandert. Pas toe wat werkt.",
  commercialLine: "Leer wat werkt. Bouw het voor je bedrijf. Meet wat het oplevert.",
  description:
    "Leer hoe je AI inzet voor marketing, SEO, GEO, content, automatisering, software en klantcontact. Praktische cursussen, guides en tools voor ondernemers en MKB.",
  /** Short, consistent entity description for structured data and llms.txt. */
  entityDescription:
    "Human Ahead is een Nederlands leer- en groeiplatform dat ondernemers, zzp'ers, startups en MKB helpt AI te begrijpen en praktisch toe te passen: vindbaarheid (SEO en GEO), marketing, content, automatisering, software bouwen, klantcontact en AI-strategie.",
  audience: ["Startende ondernemers", "Zzp'ers", "Kleine bedrijven (2–50)", "MKB"],
  region: "Nederland",
  email: "hallo@humanahead.nl",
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
