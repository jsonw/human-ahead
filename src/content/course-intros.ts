import { buildScene } from "@/content/scenes/patterns";
import type { Course } from "@/content/types";

/**
 * Cursusintroductie (28-11-2026): vier korte scènes vóór de eerste les. Waarom deze cursus, wat
 * leer je, hoe werkt het, wat levert het op. Alleen het "waarom" staat hier; de rest komt uit de
 * cursus zelf (youLearn, modules, finalProject, outcome, builds). Gewone taal, geen beloften die
 * de cursus niet waarmaakt, geen verzonnen cijfers.
 */
export type CourseIntro = {
  /** Het probleem dat de cursus oplost, als kop. */
  title: string;
  /** Twee zinnen: waarom dit nu speelt en wat er misgaat zonder deze cursus. */
  text: string;
  /** Van (de situatie nu) naar (na de cursus), elk een korte zin. */
  from: string;
  to: string;
  /**
   * Welkomstscène (rework 4.0): een rustige opening met één uitspraak, drie herkenbare onderdelen
   * die na elkaar verschijnen, en wat je leert. Eerst in AI organiseren in je bedrijf.
   */
  welcome?: { quote: string; parts: Array<{ id: string; kind: string; label: string; sub?: string; about: string }>; promise: string };
  /** Eigen leerdoelen voor de introductie (gecontroleerd tegen de modules); anders de eerste vier van youLearn. */
  learn?: string[];
};

export const courseIntros: Record<string, CourseIntro> = {
  "ai-voor-ondernemers": {
    title: "AI is overal, maar wat heb jij eraan?",
    text: "Iedereen roept dat je iets met AI moet. Zonder te weten wat het wel en niet kan, kies je op gevoel, of je doet niets.",
    from: "Vage verhalen over AI en geen idee waar je begint",
    to: "Een lijst met kansen voor je eigen bedrijf, eerlijk gerangschikt",
  },
  "ai-assistenten": {
    title: "Een assistent is pas goed als hij jouw bedrijf kent",
    text: "Een losse vraag aan ChatGPT of Claude geeft een algemeen antwoord. Pas met jouw context, toon en regels wordt het werk waar je iets aan hebt.",
    from: "Steeds opnieuw uitleggen wat je bedoelt",
    to: "Een eigen bedrijfsassistent die je toon en je regels kent",
  },
  "seo-geo-ai-search": {
    title: "Klanten zoeken nu ook via AI",
    text: "Mensen stellen hun vraag aan Google én aan AI-assistenten. Wie daar niet als bron opduikt, wordt minder gevonden, ook met een goede website.",
    from: "Een website die vooral over jezelf vertelt",
    to: "Pagina's die de vragen van klanten beantwoorden, en een manier om te meten",
  },
  "ai-marketing": {
    title: "Goede marketing begint vóór je content maakt",
    text: "AI maakt snel teksten en campagnes. Maar zonder duidelijke doelgroep, belofte en kanaal levert meer content niet vanzelf meer klanten op.",
    from: "Veel posts, weinig aanvragen",
    to: "Een positionering, een kanaal en een campagne die daarop aansluit",
  },
  "ai-content": {
    title: "Meer content is niet het doel",
    text: "Met AI is schrijven makkelijk geworden. Het lastige is weten wat je schrijft, voor wie, en wat de lezer daarna doet.",
    from: "Content omdat het moet, zonder lezer of volgende stap",
    to: "Een herhaalbaar contentsysteem in jouw stem",
  },
  "ai-automatiseren": {
    title: "Elke dag hetzelfde handwerk",
    text: "Gegevens overtypen, mails doorsturen, offertes klaarzetten. Met n8n of Make en AI kan veel vanzelf, als je weet waar het mis kan gaan.",
    from: "Terugkerend handwerk dat tijd kost",
    to: "Een werkende automatisering met controle op de plekken die ertoe doen",
  },
  "bouwen-met-ai": {
    title: "Een eigen tool bouwen kan, maar niet zonder plan",
    text: "Met Lovable en AI-codeerhulp maak je in een middag iets wat werkt. Of het blijft werken, veilig is en iemand er iets aan heeft, is een ander verhaal.",
    from: "Een idee voor een tool, en geen programmeur",
    to: "Een werkend prototype dat je kunt laten zien en testen",
  },
  "ai-klantcontact": {
    title: "Klanten willen snel antwoord, en een mens als het ertoe doet",
    text: "AI kan veel klantvragen beantwoorden. Maar een fout antwoord of een chatbot zonder uitweg kost je meer vertrouwen dan een trage mail.",
    from: "Dezelfde vragen, steeds opnieuw met de hand",
    to: "Een plan voor AI in je klantcontact, met duidelijke grenzen",
  },
  "ai-operating-system": {
    welcome: {
      quote: "AI gebruiken is één ding. Zorgen dat het iets oplevert voor je bedrijf is iets anders.",
      parts: [
        { id: "processen", kind: "workflow", label: "Processen", sub: "het werk dat terugkomt", about: "Het werk in je bedrijf dat elke week terugkomt: offertes, facturen, klantvragen." },
        { id: "mensen", kind: "team", label: "Medewerkers", sub: "die het werk doen", about: "De mensen die het werk doen en weten waar het vastloopt." },
        { id: "tools", kind: "assistant", label: "AI-tools", sub: "die je al hebt of overweegt", about: "De AI-tools die er al zijn of die je overweegt." },
      ],
      promise: "In deze cursus leer je waar AI kan helpen, hoe je verantwoord kiest en hoe je meet wat het oplevert.",
    },
    // Per module gecontroleerd (09-ai-operating-system.ts): les 1 en 2, module 2, modules 3 en 4, module 6, module 7.
    learn: [
      "Een bedrijfsprobleem concreet en meetbaar maken, vóór je een tool kiest",
      "Inventariseren welke AI-tools er al gebruikt worden, ook onofficieel",
      "Bepalen hoe ver je bedrijf is met AI, met een volwassenheidsmeting",
      "Afspraken maken over tools, gegevens en controle, ook voor privacy",
      "De waarde van een toepassing doorrekenen, met nulmeting en aannames",
      "Een roadmap voor 90 dagen maken: Nu, Volgende, Later",
    ],
    title: "Losse AI-tools zijn nog geen aanpak",
    text: "Iedereen in je bedrijf gebruikt wel iets met AI. Zonder afspraken over wat, wie en hoe, weet niemand wat het oplevert of wat er misgaat.",
    from: "Losse experimenten, geen overzicht",
    to: "Een roadmap voor 90 dagen, met afspraken die iedereen kent",
  },
};


/** Welkomstscène: de drie onderdelen komen rustig na elkaar in beeld, zonder verbindingen of beweging daarna. */
export function courseWelcomeScene(slug: string, w: NonNullable<CourseIntro["welcome"]>) {
  return buildScene({
    id: `intro-welkom-${slug}`,
    title: "Welkom",
    outcomes: [w.promise],
    objects: w.parts.map((p) => ({ id: p.id, kind: p.kind, label: p.label, sub: p.sub, about: p.about })),
    perRow: w.parts.length,
    subs: "all",
    ending: "inline",
    steps: [{ id: "welkom", title: "Welkom", badge: "idee", body: [w.promise], show: w.parts.map((p) => p.id) }],
  });
}

/** Kort label voor een module op het podium. */
function shortTitle(t: string, max = 30) {
  const clean = t.replace(/\s*\(.*?\)\s*/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

/**
 * "Hoe werkt het": de modules van de cursus als één route naar het eindproject, met dezelfde
 * engine en objecten als de lessen. Eén stap: de modules komen na elkaar in beeld en lopen uit
 * op wat je bouwt.
 */
export function courseRouteScene(course: Course) {
  const mods = course.modules.map((m, i) => ({ id: `m${i + 1}`, kind: "doc-stack", label: `Module ${i + 1}`, sub: shortTitle(m.title), about: m.promise }));
  const chain = [...mods.map((m) => m.id), "project"];
  return buildScene({
    id: `intro-route-${course.slug}`,
    title: `Opbouw van ${course.title}`,
    outcomes: [course.outcome],
    objects: [...mods, { id: "project", kind: "package", label: "Eindproject", sub: shortTitle(course.builds), about: course.finalProject.description }],
    perRow: Math.min(3, chain.length),
    subs: "all",
    ending: "inline",
    steps: [
      {
        id: "route",
        title: "De route door de cursus",
        badge: "idee",
        body: [`${course.modules.length} modules, die samen uitlopen op ${course.builds}.`],
        flow: chain.slice(1).map((to, i) => ({ from: chain[i], to, kind: "arrow" as const, tone: "data" as const })),
      },
    ],
  });
}
