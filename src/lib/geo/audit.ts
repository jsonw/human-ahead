import { safeFetch, safeProbe } from "./safe-fetch";

/**
 * Human Ahead GEO Readiness Audit — automated, observable-factors only.
 *
 * It does NOT claim to know how any assistant ranks sources. It measures
 * what can be observed on a page (and robots/sitemap), groups the checks
 * into the seven dimensions the course teaches, and turns failed checks
 * into findings with a lesson link. Scores are a transparent checklist
 * score, not a ranking prediction.
 */

export type Check = { id: string; dimension: Dimension; label: string; weight: number; pass: boolean; detail: string };
export type Dimension = "discoverability" | "entity" | "answerability" | "evidence" | "structure" | "topics" | "conversion";

export type AuditFindingOut = { impact: "high" | "medium" | "low"; title: string; body: string; lesson?: string };

export type AuditOutput = {
  url: string;
  finalUrl: string;
  status: number;
  scores: Record<Dimension, number>;
  overall: number;
  checks: Check[];
  findings: AuditFindingOut[];
  observations: Record<string, unknown>;
};

export const DIMENSION_LABEL: Record<Dimension, string> = {
  discoverability: "Vindbaarheid",
  entity: "Entiteitshelderheid",
  answerability: "Antwoordbaarheid",
  evidence: "Bewijs",
  structure: "Structuur",
  topics: "Onderwerpdekking",
  conversion: "Conversie",
};

const LESSON: Record<Dimension, string> = {
  discoverability: "/app/courses/seo-geo-ai-search/crawlbaarheid-interne-links-en-paginakwaliteit",
  entity: "/app/courses/seo-geo-ai-search/entiteitshelderheid-en-antwoordbaarheid",
  answerability: "/app/courses/seo-geo-ai-search/directe-antwoordblokken-en-definities",
  evidence: "/app/courses/seo-geo-ai-search/bronkwaliteit-bewijs-en-originele-data",
  structure: "/app/courses/seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt",
  topics: "/app/courses/seo-geo-ai-search/topic-authority-opbouwen",
  conversion: "/app/courses/seo-geo-ai-search/van-ai-bezoek-naar-conversie",
};

// ---------------------------------------------------------------- parsing

export type PageFacts = {
  title: string;
  metaDescription: string;
  canonical: string | null;
  robotsMeta: string;
  lang: string | null;
  h1: string[];
  h2: string[];
  h3: string[];
  wordCount: number;
  firstParagraph: string;
  links: { internal: number; external: number };
  jsonLdTypes: string[];
  hasFaqSchema: boolean;
  hasOrgSchema: boolean;
  hasBreadcrumbSchema: boolean;
  hasArticleOrCourseSchema: boolean;
  ogTitle: boolean;
  ogImage: boolean;
  questionsInHeadings: number;
  hasAuthorSignal: boolean;
  hasDateSignal: boolean;
  hasContactSignal: boolean;
  hasAboutLink: boolean;
  hasCta: boolean;
  hasPhoneOrEmail: boolean;
  numbersInText: number;
  hasNoscriptOnly: boolean;
  images: number;
  imagesWithoutAlt: number;
};

const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");

export function parsePage(html: string, pageUrl: string): PageFacts {
  const head = html.slice(0, 200_000);
  const get = (re: RegExp) => decode(strip(head.match(re)?.[1] ?? ""));
  const meta = (name: string) => {
    const re = new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`, "i");
    const re2 = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${name}["']`, "i");
    return decode(head.match(re)?.[1] ?? head.match(re2)?.[1] ?? "");
  };
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<nav[\s\S]*?<\/nav>/gi, "").replace(/<footer[\s\S]*?<\/footer>/gi, "");
  const text = decode(strip(body));
  const headings = (tag: string) => [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi"))].map((m) => decode(strip(m[1]))).filter(Boolean);
  const h1 = headings("h1");
  const h2 = headings("h2");
  const h3 = headings("h3");
  const canonicalMatch = head.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ?? head.match(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
  const origin = (() => {
    try {
      return new URL(pageUrl).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  })();
  let internal = 0;
  let external = 0;
  for (const m of html.matchAll(/<a[^>]+href=["']([^"'#?]+)[^"']*["']/gi)) {
    const href = m[1];
    if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) continue;
    if (href.startsWith("/") || href.includes(origin)) internal++;
    else if (href.startsWith("http")) external++;
  }
  const jsonLd: string[] = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1]);
      const nodes = Array.isArray(parsed) ? parsed : parsed["@graph"] ? parsed["@graph"] : [parsed];
      for (const n of nodes) {
        const t = n?.["@type"];
        if (Array.isArray(t)) jsonLd.push(...t.map(String));
        else if (t) jsonLd.push(String(t));
      }
    } catch {
      /* invalid JSON-LD counts as absent */
    }
  }
  const paragraphs = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => decode(strip(m[1]))).filter((p) => p.length > 40);
  const lower = text.toLowerCase();
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  return {
    title: get(/<title[^>]*>([\s\S]*?)<\/title>/i),
    metaDescription: meta("description"),
    canonical: canonicalMatch?.[1] ?? null,
    robotsMeta: meta("robots").toLowerCase(),
    lang: head.match(/<html[^>]+lang=["']([^"']+)["']/i)?.[1] ?? null,
    h1,
    h2,
    h3,
    wordCount: text.split(/\s+/).filter(Boolean).length,
    firstParagraph: paragraphs[0] ?? "",
    links: { internal, external },
    jsonLdTypes: jsonLd,
    hasFaqSchema: jsonLd.includes("FAQPage"),
    hasOrgSchema: jsonLd.some((t) => ["Organization", "LocalBusiness", "ProfessionalService", "Corporation"].includes(t) || t.endsWith("Business")),
    hasBreadcrumbSchema: jsonLd.includes("BreadcrumbList"),
    hasArticleOrCourseSchema: jsonLd.some((t) => ["Article", "BlogPosting", "NewsArticle", "Course", "Service", "Product", "HowTo"].includes(t)),
    ogTitle: Boolean(meta("og:title")),
    ogImage: Boolean(meta("og:image")),
    questionsInHeadings: [...h1, ...h2, ...h3].filter((h) => /\?$/.test(h.trim()) || /^(wat|hoe|waarom|wanneer|welke|wie|kan|moet|is)\b/i.test(h.trim())).length,
    hasAuthorSignal: /<[^>]+(rel=["']author["']|class=["'][^"']*author[^"']*["']|itemprop=["']author["'])/i.test(html) || jsonLd.includes("Person") || /\b(geschreven door|auteur|door )\s*[A-Z][a-z]+/.test(text),
    hasDateSignal: /<time\b/i.test(html) || /\b(bijgewerkt|gepubliceerd|laatst gewijzigd|updated|published)\b/i.test(text) || Boolean(meta("article:modified_time") || meta("article:published_time")),
    hasContactSignal: /\b(contact|bel ons|neem contact|offerte aanvragen)\b/i.test(text),
    hasAboutLink: /href=["'][^"']*\/(over(-ons)?|about)[^"']*["']/i.test(html),
    hasCta: /<(a|button)[^>]*>[^<]*(offerte|contact|bel|plan|afspraak|aanvragen|bestel|start|probeer|demo)[^<]*<\/(a|button)>/i.test(html),
    hasPhoneOrEmail: /href=["'](tel:|mailto:)/i.test(html) || /\b0[1-9][0-9\s-]{7,}\b/.test(text) || /\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b/i.test(text),
    numbersInText: (text.match(/\b\d{2,}(?:[.,]\d+)?\s?(%|€|euro|jaar|klanten|projecten|minuten|uur|m2|kWh)?/g) ?? []).length,
    hasNoscriptOnly: lower.length < 300 && /<div id=["'](root|app|__next)["']>\s*<\/div>/i.test(html),
    images: imgs.length,
    imagesWithoutAlt: imgs.filter((i) => !/\balt=/.test(i)).length,
  };
}

// ---------------------------------------------------------------- scoring

export function evaluate(facts: PageFacts, ctx: { status: number; redirects: number; robotsTxt: { status: number; body: string } | null; sitemap: { status: number } | null; finalUrl: string }): { checks: Check[]; scores: Record<Dimension, number>; overall: number; findings: AuditFindingOut[] } {
  const c: Check[] = [];
  const add = (dimension: Dimension, id: string, label: string, weight: number, pass: boolean, detail: string) => c.push({ dimension, id, label, weight, pass, detail });

  // Discoverability
  add("discoverability", "status", "Pagina geeft 200 OK", 3, ctx.status === 200, `HTTP ${ctx.status}${ctx.redirects ? ` na ${ctx.redirects} redirect(s)` : ""}`);
  add("discoverability", "noindex", "Geen noindex", 3, !/noindex/.test(facts.robotsMeta), facts.robotsMeta ? `robots: ${facts.robotsMeta}` : "geen robots-meta");
  add("discoverability", "robots", "robots.txt aanwezig en blokkeert niet alles", 1, Boolean(ctx.robotsTxt && ctx.robotsTxt.status === 200 && !/disallow:\s*\/\s*$/im.test(ctx.robotsTxt.body)), ctx.robotsTxt ? `robots.txt: HTTP ${ctx.robotsTxt.status}` : "robots.txt niet opgehaald");
  add("discoverability", "sitemap", "sitemap.xml aanwezig", 1, ctx.sitemap?.status === 200, ctx.sitemap ? `sitemap.xml: HTTP ${ctx.sitemap.status}` : "sitemap.xml niet opgehaald");
  add("discoverability", "canonical", "Canonical ingesteld", 1, Boolean(facts.canonical), facts.canonical ? `canonical: ${facts.canonical}` : "geen canonical");
  add("discoverability", "rendered", "Inhoud leesbaar zonder JavaScript", 3, !facts.hasNoscriptOnly && facts.wordCount > 80, `${facts.wordCount} woorden in de HTML`);
  add("discoverability", "lang", "Taal gedeclareerd", 1, Boolean(facts.lang), facts.lang ? `lang=${facts.lang}` : "geen lang-attribuut");

  // Entity
  add("entity", "title", "Titel aanwezig en specifiek", 2, facts.title.length >= 15 && facts.title.length <= 70, facts.title ? `"${facts.title}" (${facts.title.length} tekens)` : "geen titel");
  add("entity", "description", "Meta description aanwezig", 1, facts.metaDescription.length >= 50, facts.metaDescription ? `${facts.metaDescription.length} tekens` : "ontbreekt");
  add("entity", "org", "Organisatie in structured data", 2, facts.hasOrgSchema, facts.jsonLdTypes.length ? `JSON-LD: ${[...new Set(facts.jsonLdTypes)].join(", ")}` : "geen JSON-LD gevonden");
  add("entity", "about", "Over-ons bereikbaar vanaf deze pagina", 1, facts.hasAboutLink, facts.hasAboutLink ? "link naar over-ons gevonden" : "geen link naar over-ons");
  add("entity", "contact", "Contactgegevens zichtbaar", 1, facts.hasPhoneOrEmail, facts.hasPhoneOrEmail ? "telefoon of e-mail gevonden" : "geen telefoon of e-mail in de HTML");
  add("entity", "og", "Open Graph titel en afbeelding", 1, facts.ogTitle && facts.ogImage, `og:title ${facts.ogTitle ? "✓" : "✗"}, og:image ${facts.ogImage ? "✓" : "✗"}`);

  // Answerability
  const h1ok = facts.h1.length === 1;
  add("answerability", "h1", "Precies één H1", 2, h1ok, `${facts.h1.length} H1-kop(pen)`);
  add("answerability", "question", "Kop of titel beantwoordt een vraag", 2, facts.questionsInHeadings > 0 || /\?/.test(facts.title), `${facts.questionsInHeadings} vraagkop(pen)`);
  add("answerability", "lead", "Eerste alinea geeft direct een antwoord (60–400 tekens)", 2, facts.firstParagraph.length >= 60 && facts.firstParagraph.length <= 400, facts.firstParagraph ? `${facts.firstParagraph.length} tekens` : "geen alinea gevonden");
  add("answerability", "faq", "FAQ-blok met structured data", 1, facts.hasFaqSchema, facts.hasFaqSchema ? "FAQPage gevonden" : "geen FAQPage");
  add("answerability", "subheads", "Minstens drie tussenkoppen", 1, facts.h2.length + facts.h3.length >= 3, `${facts.h2.length} H2, ${facts.h3.length} H3`);

  // Evidence
  add("evidence", "author", "Auteur of expertise-signaal", 2, facts.hasAuthorSignal, facts.hasAuthorSignal ? "auteursignaal gevonden" : "geen auteur, Person-schema of 'geschreven door'");
  add("evidence", "date", "Publicatie- of bijwerkdatum", 2, facts.hasDateSignal, facts.hasDateSignal ? "datum gevonden" : "geen datum/time-element");
  add("evidence", "numbers", "Concrete cijfers of voorbeelden", 1, facts.numbersInText >= 3, `${facts.numbersInText} getallen in de tekst`);
  add("evidence", "external", "Verwijzingen naar externe bronnen", 1, facts.links.external >= 1, `${facts.links.external} externe link(s)`);

  // Structure
  add("structure", "schema", "Pagina-type in structured data (Article/Service/Course/Product)", 2, facts.hasArticleOrCourseSchema, facts.hasArticleOrCourseSchema ? "pagina-type gevonden" : "geen pagina-type schema");
  add("structure", "breadcrumb", "Breadcrumbs in structured data", 1, facts.hasBreadcrumbSchema, facts.hasBreadcrumbSchema ? "BreadcrumbList gevonden" : "geen BreadcrumbList");
  add("structure", "hierarchy", "Logische kopstructuur (H1 → H2)", 1, h1ok && facts.h2.length >= 1, `${facts.h1.length} H1, ${facts.h2.length} H2`);
  add("structure", "alt", "Afbeeldingen hebben alt-tekst", 1, facts.images === 0 || facts.imagesWithoutAlt === 0, `${facts.imagesWithoutAlt} van ${facts.images} zonder alt`);

  // Topics
  add("topics", "depth", "Voldoende diepte (≥ 400 woorden)", 2, facts.wordCount >= 400, `${facts.wordCount} woorden`);
  add("topics", "internal", "Interne links naar verwante pagina's (≥ 5)", 2, facts.links.internal >= 5, `${facts.links.internal} interne link(s)`);
  add("topics", "coverage", "Meerdere deelvragen gedekt (≥ 2 vraagkoppen)", 1, facts.questionsInHeadings >= 2, `${facts.questionsInHeadings} vraagkop(pen)`);

  // Conversion
  add("conversion", "cta", "Duidelijke volgende stap (knop of link)", 2, facts.hasCta, facts.hasCta ? "call-to-action gevonden" : "geen herkenbare call-to-action");
  add("conversion", "contactsignal", "Contactmogelijkheid genoemd in de tekst", 1, facts.hasContactSignal, facts.hasContactSignal ? "contact/offerte genoemd" : "geen contact-signaal");

  const scores = {} as Record<Dimension, number>;
  for (const d of Object.keys(DIMENSION_LABEL) as Dimension[]) {
    const items = c.filter((x) => x.dimension === d);
    const max = items.reduce((n, x) => n + x.weight, 0);
    const got = items.filter((x) => x.pass).reduce((n, x) => n + x.weight, 0);
    scores[d] = max ? Math.round((got / max) * 100) : 0;
  }
  const overall = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 7);

  const findings: AuditFindingOut[] = c
    .filter((x) => !x.pass)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 8)
    .map((x) => ({
      impact: x.weight >= 3 ? "high" : x.weight === 2 ? "medium" : "low",
      title: x.label,
      body: `${DIMENSION_LABEL[x.dimension]} · waargenomen: ${x.detail}. ${ADVICE[x.id] ?? ""}`.trim(),
      lesson: LESSON[x.dimension],
    }));

  return { checks: c, scores, overall, findings };
}

const ADVICE: Record<string, string> = {
  status: "Zorg dat de URL direct 200 geeft; elke redirect of fout verlaagt de kans dat een systeem de pagina als bron gebruikt.",
  noindex: "Verwijder noindex als deze pagina gevonden moet worden.",
  robots: "Publiceer een robots.txt die crawlers toelaat en naar je sitemap verwijst.",
  sitemap: "Publiceer /sitemap.xml met je belangrijkste pagina's en bijwerkdata.",
  canonical: "Voeg een canonical-link toe zodat varianten (www, trailing slash, parameters) naar één URL wijzen.",
  rendered: "Lever de tekst in de HTML zelf; content die alleen via JavaScript verschijnt, wordt vaak niet gelezen.",
  lang: "Zet lang=\"nl\" op het html-element.",
  title: "Schrijf een titel van 15–70 tekens die zegt wat, voor wie en waar.",
  description: "Voeg een meta description toe met het antwoord in één zin.",
  org: "Voeg Organization/LocalBusiness JSON-LD toe met naam, adres, telefoon en sameAs-links; houd die identiek aan je andere kanalen.",
  about: "Link vanaf deze pagina naar een over-ons-pagina die uitlegt wie je bent en waarom je dit kunt weten.",
  contact: "Zet telefoon of e-mail zichtbaar in de HTML (header of footer).",
  og: "Voeg og:title en og:image toe; ze worden ook door assistenten gebruikt om de pagina samen te vatten.",
  h1: "Gebruik precies één H1 met de kernvraag of het kernonderwerp.",
  question: "Formuleer de H1 of een H2 als de vraag die een klant letterlijk stelt.",
  lead: "Begin met het antwoord: een alinea van twee tot drie zinnen direct onder de kop.",
  faq: "Voeg drie tot vijf echte vragen met korte antwoorden toe en markeer ze als FAQPage — alleen als ze zichtbaar op de pagina staan.",
  subheads: "Deel de tekst op in tussenkoppen die elk één deelvraag beantwoorden.",
  author: "Vermeld wie dit schrijft en waarom die persoon het weet; voeg eventueel Person-schema toe.",
  date: "Toon een zichtbare bijwerkdatum (time-element) en houd die actueel.",
  numbers: "Voeg eigen cijfers, voorbeelden of een casus toe — bewijs dat alleen jij hebt.",
  external: "Verwijs naar één of twee betrouwbare externe bronnen waar je claims op steunen.",
  schema: "Markeer het paginatype (Article, Service, Course, Product) in JSON-LD, alleen voor wat echt op de pagina staat.",
  breadcrumb: "Voeg BreadcrumbList toe zodat de plek van deze pagina in je site duidelijk is.",
  hierarchy: "Gebruik één H1 en daaronder H2's; sla geen niveaus over.",
  alt: "Geef elke betekenisvolle afbeelding een beschrijvende alt-tekst.",
  depth: "Breid uit tot het onderwerp echt is beantwoord; dun is onbruikbaar als bron.",
  internal: "Link naar minstens vijf verwante pagina's (diensten, uitleg, cases) zodat het onderwerp een cluster vormt.",
  coverage: "Dek meerdere deelvragen in aparte koppen in plaats van één lange tekst.",
  cta: "Maak de volgende stap in één oogopslag duidelijk: bellen, offerte, afspraak.",
  contactsignal: "Noem in de tekst hoe iemand contact opneemt; een formulier onderaan is niet genoeg.",
};

// ---------------------------------------------------------------- runner

export async function runGeoAudit(input: string): Promise<{ ok: true; result: AuditOutput } | { ok: false; error: string }> {
  const page = await safeFetch(input);
  if (!page.ok) return page;
  const origin = new URL(page.url).origin;
  const [robotsTxt, sitemap] = await Promise.all([safeProbe(`${origin}/robots.txt`), safeProbe(`${origin}/sitemap.xml`)]);
  const facts = parsePage(page.html, page.url);
  const { checks, scores, overall, findings } = evaluate(facts, { status: page.status, redirects: page.redirects, robotsTxt, sitemap: sitemap ? { status: sitemap.status } : null, finalUrl: page.url });
  return {
    ok: true,
    result: {
      url: input,
      finalUrl: page.url,
      status: page.status,
      scores,
      overall,
      checks,
      findings,
      observations: {
        title: facts.title,
        description: facts.metaDescription,
        canonical: facts.canonical,
        lang: facts.lang,
        h1: facts.h1,
        wordCount: facts.wordCount,
        jsonLdTypes: [...new Set(facts.jsonLdTypes)],
        links: facts.links,
        robotsTxt: robotsTxt?.status ?? null,
        sitemap: sitemap?.status ?? null,
        redirects: page.redirects,
      },
    },
  };
}
