/** Public and app navigation. Labels are Dutch; routes follow the spec. */

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; links: NavLink[] };

export const publicNav: Array<NavGroup | NavLink> = [
  {
    label: "Leren",
    links: [
      { label: "Academy", href: "/academy", description: "Hoe leren bij Human Ahead werkt" },
      { label: "Cursussen", href: "/courses", description: "Negen cursussen, elk met een eindproject" },
      { label: "Learning paths", href: "/academy#paths", description: "Gecureerde routes per doel" },
    ],
  },
  {
    label: "Groeien",
    links: [
      { label: "AI Visibility", href: "/membership#visibility", description: "Zie of AI jouw bedrijf ziet" },
      { label: "SEO + GEO", href: "/courses/seo-geo-ai-search", description: "Gevonden worden in Google én AI" },
      { label: "Automatiseren", href: "/courses/ai-automatiseren", description: "Werk dat vanzelf loopt" },
      { label: "Playbooks", href: "/playbooks", description: "Stap-voor-stap uitvoeren" },
    ],
  },
  {
    label: "Kennis",
    links: [
      { label: "Guides", href: "/guides", description: "Uitleg die je kunt gebruiken" },
      { label: "Blog", href: "/blog", description: "Wat verandert en wat je ermee doet" },
      { label: "Tools", href: "/tools", description: "Welke tool voor welk werk" },
      { label: "Begrippen", href: "/glossary", description: "AI zonder jargon" },
    ],
  },
  { label: "Voor bedrijven", href: "/for-business" },
  { label: "Prijzen", href: "/pricing" },
];

export const appNav: NavLink[] = [
  { label: "Vandaag", href: "/app" },
  { label: "Leren", href: "/app/learn" },
  { label: "Uitvoeren", href: "/app/execute" },
  { label: "Groei", href: "/app/growth" },
  { label: "AI Visibility", href: "/app/visibility" },
  { label: "Playbooks", href: "/app/playbooks" },
  { label: "Tools", href: "/app/tools" },
  { label: "Opgeslagen", href: "/app/bookmarks" },
  { label: "Achievements", href: "/app/achievements" },
];

export const footerColumns: NavGroup[] = [
  {
    label: "Leren",
    links: [
      { label: "Cursussen", href: "/courses" },
      { label: "Academy", href: "/academy" },
      { label: "Learning paths", href: "/academy#paths" },
      { label: "Membership", href: "/membership" },
    ],
  },
  {
    label: "Kennis",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Guides", href: "/guides" },
      { label: "Tools", href: "/tools" },
      { label: "Begrippen", href: "/glossary" },
      { label: "Playbooks", href: "/playbooks" },
    ],
  },
  {
    label: "Human Ahead",
    links: [
      { label: "Over ons", href: "/about" },
      { label: "Redactie", href: "/redactie" },
      { label: "Voor bedrijven", href: "/for-business" },
      { label: "Teams", href: "/teams" },
      { label: "Prijzen", href: "/pricing" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
      { label: "Voorwaarden", href: "/terms" },
      { label: "Abonnement en opzeggen", href: "/abonnementsvoorwaarden" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
