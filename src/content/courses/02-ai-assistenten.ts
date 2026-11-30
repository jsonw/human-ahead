import type { Course } from "@/content/types";

export const aiAssistenten: Course = {
  number: 2,
  slug: "ai-assistenten",
  title: "Werken met ChatGPT, Claude & AI-assistenten",
  subtitle: "Van losse prompts naar een slimme digitale collega.",
  category: "basis",
  level: "beginner",
  hours: "5–6 uur",
  outcome: "Na deze cursus heb je herhaalbare AI-workflows in plaats van losse prompts, en een assistent die jouw bedrijf begrijpt.",
  builds: "Bedrijfs-AI-assistent",
  description:
    "De meeste mensen gebruiken een AI-assistent als een betere zoekmachine. Deze cursus maakt er een collega van: je leert instructies geven die werken, context meegeven in plaats van trucjes, de tien patronen die vrijwel al het werk afdekken, en hoe je dat vastlegt in herbruikbare assistenten voor marketing, offertes, klantmails, onderzoek en vergaderingen.",
  forWho: ["Je schrijft elke dag mails, offertes of andere teksten", "Je wilt een vaste manier van werken met AI", "Je legt AI elke keer opnieuw uit wie je bent en wat je doet"],
  youLearn: [
    "Een opdracht opbouwen uit doel, context, grenzen, bronmateriaal, vorm en kwaliteitscriteria",
    "Waarom context belangrijker is dan de perfecte prompt",
    "Tien promptpatronen met voor-en-na-voorbeelden",
    "De iteratieve werkwijze: concept → kritiek → verbeteren → controleren",
    "Herbruikbare assistenten en projecten bouwen",
    "Betrouwbaarheid bewaken: bronnen, onzekerheid, gevoelige gegevens, menselijke controle",
  ],
  prerequisites: ["Cursus 1 of vergelijkbare basiskennis", "Een betaald account bij minstens één assistent is handig, niet verplicht"],
  topics: ["Prompts schrijven", "Context", "Promptpatronen", "Projecten", "Betrouwbaarheid"],
  modules: [
    {
      slug: "goede-instructies-geven",
      title: "Goede instructies geven",
      promise: "Je krijgt bruikbaar werk terug in plaats van gebabbel.",
      lessons: [
        { slug: "hoe-werkt-een-ai-assistent", title: "Hoe werkt een AI-assistent?", kind: "explain", minutes: 10, free: true, scene: "ai-assistent", summary: "Wat er gebeurt tussen jouw vraag en het antwoord, stap voor stap in beeld. Eén regel om te onthouden: het antwoord is nooit slimmer dan het venster." },
        { slug: "waarom-context-belangrijker-is-dan-de-perfecte-prompt", scene: "trucje-of-briefing", title: "Waarom context belangrijker is dan de perfecte prompt", kind: "read", minutes: 12, free: true, summary: "Er bestaat geen magische formule. Er bestaat wel een briefing die werkt: dezelfde die je een nieuwe collega geeft." },
        { slug: "de-zes-onderdelen-van-een-briefing", scene: "de-zes-onderdelen-van-een-briefing", version: 2, title: "De zes onderdelen van een briefing", kind: "explain", minutes: 15, summary: "Doel, context, grenzen, bronmateriaal, vorm en kwaliteitscriteria. Met één voorbeeld dat je meteen kunt kopiëren." },
        { slug: "bouw-je-eerste-briefing", scene: "bouw-je-eerste-briefing", version: 2, title: "Bouw je eerste briefing", kind: "exercise", minutes: 25, summary: "Neem een taak van deze week en schrijf de briefing uit. Vergelijk het resultaat met je eerdere losse prompt." },
      ],
      quiz: [
        { id: "c2m1q1", kind: "single", prompt: "Welk onderdeel helpt het model het meest om jouw stijl en jouw feiten te gebruiken in plaats van een gemiddelde?", options: [{ id: "a", text: "Het doel" }, { id: "b", text: "Bronmateriaal en voorbeelden", correct: true }, { id: "c", text: "De lengte" }], explanation: "Zonder voorbeelden of bronmateriaal valt het model terug op een algemeen gemiddelde. Een paar goede voorbeelden zeggen vaak meer dan regels uitleg; in het vak heet dat few-shot prompting." },
        { id: "c2m1q2", kind: "scenario", prompt: "Je vraagt 'schrijf een nieuwsbrief over ons nieuwe product'. Wat ontbreekt er het meest?", options: [{ id: "a", text: "Een vriendelijke toon" }, { id: "b", text: "Voor wie, met welk doel, in welke stijl, en wat het product precies is", correct: true }, { id: "c", text: "Het woord 'alsjeblieft'" }], explanation: "Dit is geen briefing maar een wens. Het model vult alle gaten zelf in en het resultaat klinkt daardoor als iedereen." },
        { id: "c2m1q3", kind: "reflection", prompt: "Welke taak van deze week ga je gebruiken voor je eerste uitgeschreven briefing?", explanation: "Kies iets wat echt af moet. Oefenen op verzonnen voorbeelden leert je weinig over je eigen werk." },
      ],
    },
    {
      slug: "context-is-belangrijker-dan-trucs",
      title: "Context is belangrijker dan trucs",
      promise: "Je weet wat een model wel en niet 'weet' op het moment dat je iets vraagt.",
      lessons: [
        { slug: "het-contextvenster-uitgelegd", scene: "het-contextvenster-uitgelegd", version: 2, sources: [{ title: "Anthropic, Context windows", url: "https://platform.claude.com/docs/en/build-with-claude/context-windows", accessed: "2026-11-19", note: "definitie; chatinterfaces beheren het venster rollend (first in, first out); nauwkeurigheid daalt bij grote context" }], title: "Het contextvenster uitgelegd", kind: "read", minutes: 12, summary: "Alles wat het model ziet, zit in één venster. Wat erbuiten valt bestaat niet. Wat dat betekent voor lange gesprekken." },
        { slug: "bijlagen-projectkennis-en-gespreksstatus", scene: "drie-manieren-context", version: 2, title: "Bijlagen, projectkennis en gespreksstatus", kind: "explain", minutes: 14, summary: "Drie manieren om context mee te geven, en wanneer je welke gebruikt." },
        { slug: "een-gestructureerde-briefing-schrijven", scene: "een-gestructureerde-briefing-schrijven", version: 2, title: "Een gestructureerde briefing schrijven", kind: "exercise", minutes: 25, summary: "Zet je bedrijfscontext één keer goed op papier: wie je bent, voor wie, hoe je klinkt, wat je nooit zegt." },
      ],
      quiz: [
        { id: "c2m2q1", kind: "single", prompt: "Je hebt gisteren een lang gesprek gevoerd en begint vandaag een nieuw gesprek. Wat weet het model nog?", options: [{ id: "a", text: "Alles van gisteren" }, { id: "b", text: "Niets, tenzij je het opnieuw meegeeft of de tool het expliciet bewaart", correct: true }, { id: "c", text: "De hoofdlijnen" }], explanation: "Het gesprek van gisteren staat niet vanzelf in het nieuwe venster. Sommige assistenten, zoals ChatGPT met geheugen aan, nemen wel hoofdlijnen mee, maar je weet niet welke. Vaste bedrijfscontext zet je daarom bewust in projectkennis of een bewaard bedrijfsprofiel." },
        { id: "c2m2q2", kind: "scenario", prompt: "Je plakt een rapport van 80 pagina's in een gesprek en vraagt om een samenvatting van pagina 3. Het antwoord klopt niet. Wat is de waarschijnlijkste oorzaak?", options: [{ id: "a", text: "Het model is slecht in samenvatten" }, { id: "b", text: "Het begin van de tekst is uit het contextvenster gevallen of krijgt minder aandacht", correct: true }, { id: "c", text: "Pagina 3 was leeg" }], explanation: "Een lange input wordt niet gelijkmatig 'gelezen': wat in het midden staat, raakt vaker kwijt (lost in the middle). Deel op, vraag per sectie, of geef alleen de relevante pagina's mee." },
        { id: "c2m2q3", kind: "reflection", prompt: "Welke drie dingen moet een assistent over jouw bedrijf weten voordat hij iets bruikbaars kan maken?", explanation: "Dit worden de eerste regels van je bedrijfscontext in module 5." },
      ],
    },
    {
      slug: "prompt-patterns",
      title: "Promptpatronen",
      promise: "Tien patronen die vrijwel al je tekstwerk afdekken, met voor-en-na.",
      lessons: [
        { slug: "herschrijven-samenvatten-en-analyseren", scene: "drie-patronen-dagelijks", version: 2, title: "Herschrijven, samenvatten en analyseren", kind: "explain", minutes: 16, summary: "De drie patronen die je dagelijks gebruikt, elk met een zwakke en een sterke versie naast elkaar." },
        { slug: "vergelijken-genereren-en-bekritiseren", scene: "vergelijken-genereren-en-bekritiseren", version: 2, title: "Vergelijken, genereren en bekritiseren", kind: "explain", minutes: 16, summary: "Opties naast elkaar zetten, twintig varianten maken, en het model je eigen werk laten afbreken." },
        { slug: "extraheren-transformeren-classificeren-en-plannen", scene: "extraheren-transformeren-classificeren-en-plannen", version: 2, title: "Extraheren, transformeren, classificeren en plannen", kind: "explain", minutes: 16, summary: "Van rommel naar structuur: gegevens eruit halen, omzetten naar een ander formaat, indelen en stappenplannen maken." },
        { slug: "bouw-je-patroonbibliotheek", scene: "bouw-je-patroonbibliotheek", version: 2, title: "Bouw je patroonbibliotheek", kind: "exercise", minutes: 30, summary: "Kies de vijf patronen die je het meest gebruikt en schrijf ze uit in jouw woorden, met een voorbeeld uit je eigen werk: je eigen prompt library." },
      ],
      quiz: [
        { id: "c2m3q1", kind: "single", prompt: "Welk patroon levert bij de meeste ondernemers de grootste kwaliteitssprong op?", options: [{ id: "a", text: "Genereren" }, { id: "b", text: "Bekritiseren: het model je eigen concept laten afbreken voordat je het verstuurt", correct: true }, { id: "c", text: "Vertalen" }], explanation: "De meeste mensen laten AI schrijven. De winst zit vaak in AI laten lezen: 'noem drie dingen die onduidelijk zijn' levert bijna altijd een betere tekst op." },
        { id: "c2m3q2", kind: "scenario", prompt: "Je hebt 200 klantreacties en wilt weten wat de vijf grootste thema's zijn. Welk patroon past?", options: [{ id: "a", text: "Samenvatten" }, { id: "b", text: "Classificeren, daarna samenvatten per klasse", correct: true }, { id: "c", text: "Genereren" }], explanation: "Eerst indelen, dan per groep samenvatten. Direct samenvatten van 200 reacties geeft een vaag gemiddelde en verliest de kleine, vaak belangrijkste groep." },
        { id: "c2m3q3", kind: "reflection", prompt: "Welke vijf patronen komen in jouw werk het vaakst voor?", explanation: "Dat zijn de vijf die je in de oefening uitwerkt. De rest kun je altijd nog opzoeken." },
      ],
    },
    {
      slug: "ai-als-sparringpartner",
      title: "AI als sparringpartner",
      promise: "Je werkt in rondes, niet in één poging.",
      lessons: [
        { slug: "concept-kritiek-verbeteren-controleren", scene: "vier-rondes", version: 2, title: "Concept → kritiek → verbeteren → controleren", kind: "explain", minutes: 14, summary: "De werkwijze die van een matig eerste antwoord een goed eindproduct maakt. Vier vaste rondes." },
        { slug: "doorvragen-dat-werkt", scene: "doorvragen-dat-werkt", version: 2, title: "Doorvragen dat werkt", kind: "read", minutes: 10, summary: "Zes zinnen die vrijwel altijd verbetering opleveren, en twee die het juist slechter maken." },
        { slug: "een-lastig-gesprek-oefenen", scene: "een-lastig-gesprek-oefenen", version: 2, title: "Een lastig gesprek oefenen", kind: "exercise", minutes: 25, summary: "Laat de assistent je lastigste klant spelen en oefen het gesprek voordat je het echt voert." },
      ],
      quiz: [
        { id: "c2m4q1", kind: "single", prompt: "Het eerste antwoord van het model is matig. Wat is de beste volgende stap?", options: [{ id: "a", text: "Opnieuw beginnen met een betere prompt" }, { id: "b", text: "Gericht doorvragen: wat moet anders, waarom, met welk voorbeeld", correct: true }, { id: "c", text: "Een ander model proberen" }], explanation: "Het eerste antwoord is een concept. Doorvragen bouwt voort op de context die er al is; opnieuw beginnen gooit die weg." },
        { id: "c2m4q2", kind: "truefalse", prompt: "Waar of niet waar: 'Maak het beter' is een effectieve vervolgvraag.", options: [{ id: "a", text: "Waar" }, { id: "b", text: "Niet waar", correct: true }], explanation: "'Beter' is geen criterium. 'Korter, en begin met de conclusie' wel. Het model kan alleen verbeteren op wat je benoemt." },
        { id: "c2m4q3", kind: "reflection", prompt: "Welk gesprek zie je tegen op en zou je willen oefenen?", explanation: "Dat gesprek gebruik je in de oefening. Rollenspel met een assistent is onderschat: het is veilig, herhaalbaar en verrassend realistisch." },
      ],
    },
    {
      slug: "projects-en-herbruikbare-assistenten",
      title: "Projecten en herbruikbare assistenten",
      promise: "Je hoeft je context nooit meer twee keer te typen.",
      lessons: [
        { slug: "van-chat-naar-systeem", scene: "drie-lagen-assistent", version: 2, title: "Van chat naar systeem", kind: "explain", minutes: 12, summary: "Projecten, custom GPT's, Claude Projects en Gems: wat ze gemeen hebben en hoe je ze inricht." },
        { slug: "we-bouwen-een-bedrijfsassistent", scene: "we-bouwen-een-bedrijfsassistent", version: 2, title: "We bouwen een bedrijfsassistent", kind: "watch-me-build", minutes: 28, summary: "Bouwles: van een leeg project naar een assistent met systeeminstructie (system prompt), bedrijfscontext, toonprofiel en kwaliteitslijst.", video: { provider: "placeholder", id: "c2-build-assistant", durationSeconds: 1680 } },
        { slug: "vijf-standaardworkflows", scene: "vijf-standaardworkflows", version: 2, title: "Vijf standaardworkflows", kind: "exercise", minutes: 35, summary: "Marketing, offertes, klantmails, onderzoek en vergaderingen: schrijf per workflow de vaste opdracht uit." },
        { slug: "eindproject-mijn-bedrijfs-ai-assistent", scene: "eindproject-mijn-bedrijfs-ai-assistent", version: 2, title: "Eindproject: Mijn bedrijfs-AI-assistent", kind: "project", minutes: 45, summary: "Zet alles bij elkaar in een werkende assistent en test hem op drie echte taken van deze week." },
      ],
      quiz: [
        { id: "c2m5q1", kind: "single", prompt: "Wat hoort thuis in de systeeminstructie van een bedrijfsassistent?", options: [{ id: "a", text: "De taak van vandaag" }, { id: "b", text: "Wat altijd geldt: wie je bent, voor wie, hoe je klinkt, wat je nooit doet", correct: true }, { id: "c", text: "Alle klantgegevens" }], explanation: "De systeeminstructie (in het vak: system prompt) is het vaste deel. Taken wisselen per gesprek; klantgegevens geef je per taak mee, nooit permanent." },
        { id: "c2m5q2", kind: "scenario", prompt: "Je assistent schrijft goede teksten maar vergeet steeds jullie standaarddisclaimer. Waar los je dat op?", options: [{ id: "a", text: "In elke prompt opnieuw vragen" }, { id: "b", text: "In de kwaliteitslijst van de systeeminstructie", correct: true }, { id: "c", text: "Dat kan niet" }], explanation: "Alles wat altijd moet gelden hoort in het vaste deel. Een kwaliteitslijst ('controleer vóór je antwoordt op…') vangt dit soort fouten af." },
        { id: "c2m5q3", kind: "reflection", prompt: "Welke van de vijf workflows levert jou de meeste tijd op?", explanation: "Bouw die als eerste. Een werkende workflow die je dagelijks gebruikt is meer waard dan vijf halve." },
      ],
    },
    {
      slug: "betrouwbaarheid",
      title: "Betrouwbaarheid",
      promise: "Je weet wanneer je het antwoord kunt vertrouwen, en wanneer niet.",
      lessons: [
        { slug: "bronnen-onzekerheid-en-citaties", scene: "bronnen-onzekerheid-en-citaties", version: 2, title: "Bronnen, onzekerheid en citaties", kind: "read", minutes: 14, summary: "Hoe je bronnen afdwingt, onzekerheid laat benoemen en citaten controleert." },
        { slug: "gevoelige-gegevens", scene: "gevoelige-gegevens", version: 2, title: "Gevoelige gegevens", kind: "read", minutes: 14, summary: "Persoonsgegevens, bedrijfsgeheimen en klantdata: wat nooit in een consumentenaccount hoort, ook niet in een betaald, en wat het alternatief is." },
        { slug: "menselijke-controle-inbouwen", scene: "controle-drie-plekken", version: 2, title: "Menselijke controle inbouwen", kind: "explain", minutes: 12, summary: "Waar in je workflow de controlestap zit (human-in-the-loop), en hoe je voorkomt dat die door automation bias een stempel wordt." },
      ],
      quiz: [
        { id: "c2m6q1", kind: "scenario", prompt: "Je wilt een klantdossier laten samenvatten in een consumentenaccount, gratis of betaald. Wat doe je?", options: [{ id: "a", text: "Gewoon doen, het is maar een samenvatting" }, { id: "b", text: "Niet doen: gebruik een zakelijke omgeving met verwerkersovereenkomst of anonimiseer eerst", correct: true }, { id: "c", text: "Alleen de naam weghalen" }], explanation: "Een dossier bevat persoonsgegevens. Consumentenaccounts, ook betaalde zoals ChatGPT Plus, bieden geen verwerkersovereenkomst en kunnen je input gebruiken om modellen te trainen, tenzij je dat uitzet. Dit is een AVG-kwestie, geen handigheidskwestie." },
        { id: "c2m6q2", kind: "single", prompt: "Het model geeft een citaat van een bekende ondernemer. Hoe controleer je dat?", options: [{ id: "a", text: "Vragen of het model het zeker weet" }, { id: "b", text: "Zelf de bron opzoeken; een citaat zonder vindbare bron gebruik je niet", correct: true }, { id: "c", text: "Het citaat tussen aanhalingstekens zetten" }], explanation: "Citaten zijn een klassieke hallucinatie: een verzonnen uitspraak die echt klinkt. De toon klopt, de uitspraak bestaat niet. 'Weet je het zeker?' levert geen bewijs op." },
        { id: "c2m6q3", kind: "reflection", prompt: "Waar in jouw workflow zit op dit moment géén controlestap, terwijl die er wel zou moeten zitten?", explanation: "Het antwoord op deze vraag is vaak de belangrijkste verbetering van de hele cursus." },
      ],
    },
  ],
  resources: [
    { title: "Briefingsjabloon (zes onderdelen)", kind: "template", description: "Invulsjabloon voor een complete opdracht aan een assistent.", file: "briefingsjabloon.md" },
    { title: "Tien promptpatronen met voorbeelden", kind: "prompt-set", description: "Alle patronen uitgeschreven, met een zwakke en sterke versie.", file: "promptpatronen.md" },
    { title: "Systeeminstructie bedrijfsassistent", kind: "template", description: "Het skelet voor je eigen assistent: identiteit, context, toon, kwaliteitslijst.", file: "systeeminstructie-bedrijfsassistent.md" },
    { title: "Checklist gevoelige gegevens", kind: "checklist", description: "Wat wel, wat niet, en wat na anonimiseren.", file: "checklist-gevoelige-gegevens.md" },
  ],
  finalProject: {
    title: "Mijn bedrijfs-AI-assistent",
    description: "Een werkende, herbruikbare assistent die jouw bedrijf begrijpt, getest op drie echte taken.",
    deliverables: ["Systeeminstructie", "Bedrijfscontext", "Toonprofiel", "Kwaliteitslijst", "Vijf standaardworkflows"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
