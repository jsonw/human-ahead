import { flatLessons, getCourse, lessonXp } from "@/content/courses";
import { XP } from "@/content/gamification";
import type { Badge, Bookmark, Business, Certificate, Enrollment, GeoAudit, ImplementationTask, Measurement, Preferences, Profile, ReferralSummary, VisibilityQuery } from "./types";

/**
 * Demo member: Sam de Vries, owner of Studio Noord — a fictional five-person
 * interior-design studio in Rotterdam. Everything here is clearly fictional
 * and labelled as demo data in the UI. The seed is deterministic so the
 * demo looks the same for everyone.
 */

export const DEMO_USER_ID = "00000000-0000-4000-8000-00000000d3m0";
export const DEMO_EMAIL = "sam@studionoord.nl";

export type DemoState = {
  profile: Profile;
  preferences: Preferences;
  enrollments: Enrollment[];
  progress: Map<string, Set<string>>;
  xp: Map<string, number>; // reason → amount
  activity: Map<string, number>; // day → lessons
  badges: Badge[];
  bookmarks: Bookmark[];
  notes: Map<string, string>; // course/lesson → body
  certificates: Certificate[];
  /** Gehaalde modulequizzen als "cursus/module". */
  passedQuizzes: Set<string>;
  tasks: ImplementationTask[];
  business: Business;
  queries: VisibilityQuery[];
  measurements: Measurement[];
  audits: GeoAudit[];
  referral: ReferralSummary;
  seq: number;
};

const day = (offset: number) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - offset);
  return d.toISOString().slice(0, 10);
};
const iso = (daysAgo: number, hour = 10) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - daysAgo);
  d.setUTCHours(hour, 0, 0, 0);
  return d.toISOString();
};

function firstLessons(courseSlug: string, pct: number) {
  const course = getCourse(courseSlug)!;
  const all = flatLessons(course);
  const n = Math.round((pct / 100) * all.length);
  return all.slice(0, n);
}

export function createDemoState(): DemoState {
  let seq = 1;
  const id = (p: string) => `${p}-${String(seq++).padStart(4, "0")}`;

  // --- Progress -------------------------------------------------------------
  const plan: Array<[string, number, number]> = [
    ["ai-voor-ondernemers", 100, 62],
    ["ai-assistenten", 72, 40],
    ["seo-geo-ai-search", 46, 21],
    ["ai-marketing", 12, 6],
  ];
  const progress = new Map<string, Set<string>>();
  const enrollments: Enrollment[] = [];
  const xp = new Map<string, number>();
  for (const [slug, pct, startedDaysAgo] of plan) {
    const done = firstLessons(slug, pct);
    progress.set(slug, new Set(done.map((l) => l.slug)));
    enrollments.push({ courseSlug: slug, startedAt: iso(startedDaysAgo), completedAt: pct === 100 ? iso(12) : null });
    for (const l of done) xp.set(`lesson:${slug}/${l.slug}`, lessonXp(l));
    const course = getCourse(slug)!;
    for (const m of course.modules) if (m.lessons.every((l) => progress.get(slug)!.has(l.slug))) xp.set(`module:${slug}/${m.slug}`, XP.module);
    if (pct === 100) xp.set(`course:${slug}`, XP.course);
  }
  // Quizzes passed in the completed course and the first two modules of course 2.
  for (const m of getCourse("ai-voor-ondernemers")!.modules) xp.set(`quiz:ai-voor-ondernemers/${m.slug}`, XP.quizPass);
  for (const m of getCourse("ai-assistenten")!.modules.slice(0, 2)) xp.set(`quiz:ai-assistenten/${m.slug}`, XP.quizPass);
  // Balance to the agreed demo total so the number on screen is stable.
  const target = 1840;
  const sum = [...xp.values()].reduce((s, v) => s + v, 0);
  if (sum < target) xp.set("demo:baseline", target - sum);
  else if (sum > target) {
    // Trim lesson XP from the oldest entries until we hit the target.
    let excess = sum - target;
    for (const [k, v] of xp) {
      if (excess <= 0) break;
      if (!k.startsWith("lesson:")) continue;
      const cut = Math.min(v, excess);
      xp.set(k, v - cut);
      excess -= cut;
      if (xp.get(k) === 0) xp.delete(k);
    }
  }

  // --- Activity: 5-day streak, exactly 2 lessons in the current week ---------
  const activity = new Map<string, number>();
  const monday = (() => {
    const d = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate()));
    const wd = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() - wd + 1);
    return d.toISOString().slice(0, 10);
  })();
  for (let i = 0; i < 5; i++) activity.set(day(i), 0);
  if (day(1) >= monday) {
    activity.set(day(0), 1);
    activity.set(day(1), 1);
  } else {
    activity.set(day(0), 2);
  }
  // Some older activity for the calendar.
  for (const i of [8, 9, 11, 14, 15, 16, 19, 22, 23]) activity.set(day(i), 1);

  // --- Badges, bookmarks, notes, certificates --------------------------------
  const badges: Badge[] = [
    { slug: "first-step", earnedAt: iso(60) },
    { slug: "seven-day-learner", earnedAt: iso(30) },
    { slug: "prompted", earnedAt: iso(12) },
  ];
  // "Prompted" is earned on completing course 2; in the demo Sam finished its
  // quizzes early. We keep the badge list as agreed and the course at 72%.
  const bookmarks: Bookmark[] = [
    { id: id("bm"), kind: "lesson", ref: "seo-geo-ai-search/wat-is-geo-en-wat-verandert-er-werkelijk", title: "Wat is GEO en wat verandert er werkelijk?", href: "/app/courses/seo-geo-ai-search/wat-is-geo-en-wat-verandert-er-werkelijk", createdAt: iso(9) },
    { id: id("bm"), kind: "playbook", ref: "seo-geo-pagina-audit", title: "SEO + GEO pagina-audit", href: "/app/playbooks/seo-geo-pagina-audit", createdAt: iso(7) },
    { id: id("bm"), kind: "tool", ref: "notebooklm", title: "NotebookLM", href: "/tools/notebooklm", createdAt: iso(3) },
  ];
  const notes = new Map<string, string>([
    [
      "ai-assistenten/de-zes-onderdelen-van-een-briefing",
      "Toonprofiel Studio Noord: warm maar zakelijk, je-vorm, geen 'wij zijn gepassioneerd'. Voorbeeld-offerte van kantoor Delfshaven als referentie meegeven.\n\nTODO: briefing voor LinkedIn-posts afmaken met de drie projectfoto's.",
    ],
  ]);
  const certificates: Certificate[] = [
    { id: id("cert"), courseSlug: "ai-voor-ondernemers", learnerName: "Sam de Vries", verificationCode: "demo-7f3a9c21e4b8", public: true, issuedAt: iso(12), kind: "completion" },
    { id: id("cert"), courseSlug: "ai-voor-ondernemers", learnerName: "Sam de Vries", verificationCode: "demo-a41c09e7d2b65f18", public: true, issuedAt: iso(11), kind: "assessed" },
  ];
  // Demo: de modulequizzen van AI voor ondernemers zijn gehaald (hoort bij het bewijs "Kennis getoetst").
  const passedQuizzes = new Set<string>((getCourse("ai-voor-ondernemers")?.modules ?? []).filter((m) => m.quiz).map((m) => `ai-voor-ondernemers/${m.slug}`));

  // --- Implementation tasks --------------------------------------------------
  const tasks: ImplementationTask[] = [];
  const addTasks = (slug: string, doneCount: number) => {
    const c = getCourse(slug)!;
    c.finalProject.deliverables.forEach((title, i) => tasks.push({ id: id("task"), courseSlug: slug, title, position: i, doneAt: i < doneCount ? iso(20 - i * 2) : null }));
  };
  addTasks("ai-voor-ondernemers", 4); // AI-kansenkaart — done
  addTasks("ai-assistenten", 2); // company assistant started
  addTasks("seo-geo-ai-search", 2); // SEO + AI referral baseline done; GEO action plan in progress
  addTasks("ai-marketing", 0);

  // --- Business --------------------------------------------------------------
  const business: Business = {
    name: "Studio Noord",
    website: "https://studionoord.nl",
    sector: "Interieurontwerp en -advies",
    audience: "Kleine en middelgrote bedrijven in de regio Rotterdam die een kantoor of winkel willen inrichten",
    services: "Interieuradvies voor bedrijfsruimtes, ontwerp en begeleiding van kantoorinrichting, duurzaam hergebruik van bestaand meubilair",
    objectives: "Beter gevonden worden door bedrijven die een kantoor willen inrichten; minder tijd kwijt aan offertes en opvolging",
    competitors: ["Bureau Linde", "Kantoor & Co"],
    brandDescription: "Studio Noord ontwerpt werkplekken waar mensen graag zijn. Vijf ontwerpers, één studio in Rotterdam-Noord, en de overtuiging dat een goed kantoor begint bij hoe een team écht werkt.",
  };

  // --- AI Visibility -----------------------------------------------------------
  const competitors = ["Bureau Linde", "Kantoor & Co"];
  const queryDefs: Array<[string, string, string, number, number]> = [
    // query, topic, location, mention share, citation share
    ["Wat is een goed interieuradviesbureau voor een klein kantoor in Rotterdam?", "Interieuradvies kantoor", "Rotterdam", 0.67, 0.5],
    ["Wie helpt bedrijven met een duurzaam kantoorinterieur?", "Duurzaam kantoor", "", 0.5, 0.33],
    ["Wat kost interieuradvies voor een kleine bedrijfsruimte?", "Prijs interieuradvies", "", 0.33, 0.17],
    ["Hoe richt ik een kantoor in voor hybride werken?", "Hybride werken", "", 0.33, 0.33],
    ["Welk bureau ontwerpt winkelinterieurs in Rotterdam?", "Winkelinterieur", "Rotterdam", 0.17, 0],
    ["Kan ik bestaand kantoormeubilair hergebruiken bij een nieuwe inrichting?", "Hergebruik meubilair", "", 0.67, 0.5],
    ["Hoeveel vierkante meter kantoor heb ik nodig per medewerker?", "Kantoorruimte per medewerker", "", 0.33, 0.17],
    ["Wat zijn de stappen van een kantoorinrichting?", "Proces kantoorinrichting", "", 0.33, 0.33],
    ["Interieurarchitect of interieuradviseur: wat is het verschil?", "Interieurarchitect vs adviseur", "", 0.33, 0.17],
    ["Hoe maak ik een kantoor akoestisch rustiger?", "Akoestiek kantoor", "", 0.17, 0],
    ["Welke kleuren werken goed in een vergaderruimte?", "Kleur vergaderruimte", "", 0.33, 0.17],
    ["Interieuradvies voor een tandartspraktijk in Rotterdam", "Praktijkinrichting", "Rotterdam", 0.33, 0.33],
    ["Hoe lang duurt een kantoorinrichting van ontwerp tot oplevering?", "Doorlooptijd", "", 0.33, 0.17],
    ["Wat is een circulair kantoorinterieur?", "Circulair interieur", "", 0.67, 0.5],
    ["Kantoor inrichten met een klein budget: waar begin ik?", "Klein budget", "", 0.17, 0],
    ["Welke interieurbureaus in Zuid-Holland werken voor het MKB?", "Interieurbureau MKB", "Zuid-Holland", 0.33, 0.17],
  ];
  const queries: VisibilityQuery[] = queryDefs.map(([query, topic, location]) => ({ id: id("q"), query, topic, intent: "commercieel", location, competitors, createdAt: iso(70) }));
  const measurements: Measurement[] = [];
  // Six fortnightly measurements per query. The agreed demo totals — 38%
  // mentioned, 24% cited over 96 measurements — come from the per-query
  // shares above; positives sit in the most recent rounds so the trend
  // reads as improving.
  queryDefs.forEach(([, , , mentionShare, citeShare], qi) => {
    const q = queries[qi];
    const mentionedCount = Math.round(mentionShare * 6);
    const citedCount = Math.min(mentionedCount, Math.round(citeShare * 6));
    for (let m = 5; m >= 0; m--) {
      const roundFromEnd = m; // 0 = most recent
      const mentioned = roundFromEnd < mentionedCount;
      const cited = roundFromEnd < citedCount;
      const seed = (qi * 7 + m * 3) % 10;
      const compA = seed < 6;
      const compB = (seed + 5) % 10 < 4;
      measurements.push({
        id: id("m"),
        queryId: q.id,
        provider: "demo",
        brandMentioned: mentioned,
        domainCited: cited,
        pageCited: cited ? "/interieuradvies-bedrijven" : null,
        competitorsMentioned: [compA ? "Bureau Linde" : null, compB ? "Kantoor & Co" : null].filter((x): x is string => Boolean(x)),
        position: mentioned ? 1 + ((seed + qi) % 3) : null,
        notes: m === 0 && mentioned ? "Antwoord noemt Studio Noord als voorbeeld van een bureau dat werkt met hergebruik van bestaand meubilair." : "",
        measuredAt: iso(m * 14 + 2),
      });
    }
  });

  const audits: GeoAudit[] = [
    {
      id: id("audit"),
      url: "https://studionoord.nl",
      scores: { discoverability: 86, entity: 64, answerability: 79, evidence: 58, structure: 71, topics: 72, conversion: 81 },
      findings: [
        { impact: "high", title: "Maak je expertise explicieter", body: "De site toont sterk portfoliowerk, maar legt nauwelijks uit hoe een project wordt aangepakt. Maak een pagina 'Hoe werkt interieuradvies voor bedrijven?' met stappen, doorlooptijd en wat de klant zelf doet.", lesson: "/app/courses/seo-geo-ai-search/directe-antwoordblokken-en-definities" },
        { impact: "high", title: "Eén organisatie-entiteit", body: "'Over ons', de footer en het Google Business Profile beschrijven Studio Noord alle drie anders (ontwerpstudio / interieurbureau / interieurarchitecten). Kies één omschrijving en voer die overal door.", lesson: "/app/courses/seo-geo-ai-search/entiteitshelderheid-en-antwoordbaarheid" },
        { impact: "medium", title: "Bewijs uit eigen projecten", body: "Geen enkele pagina noemt een cijfer uit de praktijk. 'In 14 van onze laatste 20 projecten is 60% van het meubilair hergebruikt' is citeerbaar; 'wij werken duurzaam' niet.", lesson: "/app/courses/seo-geo-ai-search/bronkwaliteit-bewijs-en-originele-data" },
        { impact: "medium", title: "Prijsvraag onbeantwoord", body: "'Wat kost interieuradvies?' is de derde meest gestelde vraag in je prompt set (de vaste vragen die je elke maand meet) en staat nergens op de site. Een bandbreedte met uitleg is genoeg.", lesson: "/app/courses/seo-geo-ai-search/topic-authority-opbouwen" },
        { impact: "low", title: "BreadcrumbList toevoegen", body: "Projectpagina's missen breadcrumbs in de gestructureerde data.", lesson: "/app/courses/seo-geo-ai-search/organization-article-course-en-breadcrumb" },
      ],
      mode: "demo",
      createdAt: iso(18),
    },
  ];

  const referral: ReferralSummary = {
    period: "Afgelopen 30 dagen",
    visits: 312,
    trendPct: 22,
    conversions: 18,
    sources: [
      { name: "ChatGPT", visits: 146 },
      { name: "Perplexity", visits: 83 },
      { name: "Copilot", visits: 41 },
      { name: "Overig AI", visits: 42 },
    ],
    landingPages: [
      { path: "/interieuradvies-bedrijven", visits: 118 },
      { path: "/projecten/kantoor-delfshaven", visits: 64 },
      { path: "/duurzaam-hergebruik", visits: 51 },
      { path: "/", visits: 43 },
      { path: "/contact", visits: 36 },
    ],
    series: [
      { label: "w-7", visits: 31 },
      { label: "w-6", visits: 38 },
      { label: "w-5", visits: 44 },
      { label: "w-4", visits: 52 },
      { label: "w-3", visits: 61 },
      { label: "w-2", visits: 74 },
      { label: "w-1", visits: 83 },
      { label: "nu", visits: 94 },
    ],
    competitorShare: [
      { name: "Bureau Linde", share: 34 },
      { name: "Studio Noord", share: 27, you: true },
      { name: "Kantoor & Co", share: 19 },
      { name: "Overig", share: 20 },
    ],
    demo: true,
  };

  return {
    profile: {
      id: DEMO_USER_ID,
      email: DEMO_EMAIL,
      fullName: "Sam de Vries",
      company: "Studio Noord",
      role: "member",
      plan: "ahead",
      avatarUrl: null,
      onboardingCompleted: true,
      weeklyGoal: 3,
      learningReminders: true,
      certificatePublic: true,
      foundingMember: true,
    },
    preferences: { persona: "mkb", interests: ["marketing", "content", "vindbaarheid", "automatisering"], experience: "occasional" },
    enrollments,
    progress,
    xp,
    activity,
    badges,
    bookmarks,
    notes,
    certificates,
    passedQuizzes,
    tasks,
    business,
    queries,
    measurements,
    audits,
    referral,
    seq,
  };
}
