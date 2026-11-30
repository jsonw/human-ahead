import type { Course } from "@/content/types";

export const aiAutomatiseren: Course = {
  number: 6,
  slug: "ai-automatiseren",
  title: "Automatiseren met AI, n8n & Make",
  subtitle: "Laat systemen werk overnemen dat mensen niet steeds opnieuw hoeven te doen.",
  category: "automatisering",
  level: "intermediate",
  hours: "7–9 uur",
  outcome: "Na deze cursus heb je één betrouwbare bedrijfsautomatisering die in productie draait.",
  builds: "Werkende automatisering",
  description:
    "Van losse AI-gesprekken naar processen die vanzelf lopen. Je leert denken in workflows, kiest tussen no-code platforms zonder verkooppraatjes, begrijpt webhooks en API's visueel, voegt AI toe waar het helpt, weet wanneer een agent géén goed idee is, en bouwt met betrouwbaarheid als uitgangspunt: retries, logging, ontdubbeling, human-in-the-loop en een noodstop.",
  forWho: ["Je doet elke week hetzelfde werk met de hand", "Je bent degene die altijd al de Excel-formules bouwde", "Je hebt geen ontwikkelaar in dienst"],
  youLearn: [
    "Een proces uittekenen als trigger, input, logica, actie, output en uitzondering",
    "n8n, Make en vergelijkbare platforms begrijpen en kiezen",
    "Webhooks en API's uitleggen aan een collega",
    "AI toevoegen voor classificatie, samenvatting, routering, extractie en concepten",
    "Deterministische workflows onderscheiden van agentische, en bewust kiezen",
    "Betrouwbaarheid inbouwen: retries, logging, time-outs, ontdubbeling, goedkeuring, fallback, kosten",
  ],
  prerequisites: ["Cursus 1 en 2", "Beheerrechten op minstens één systeem dat je wilt koppelen"],
  topics: ["Workflows", "n8n", "Make", "Webhooks", "API's", "Agents", "Betrouwbaarheid"],
  modules: [
    {
      slug: "denk-in-workflows",
      title: "Denk in workflows, niet in tools",
      promise: "Je kunt elk proces uittekenen voordat je het automatiseert.",
      lessons: [
        { slug: "denk-in-workflows-niet-in-tools", scene: "workflow-zes-blokken", title: "Denk in workflows, niet in tools", kind: "read", minutes: 12, free: true, summary: "Trigger, input, logica, actie, output, uitzondering. Zes blokken waar elke automatisering uit bestaat, en waarom je ze opschrijft voordat je een tool opent." },
        { slug: "het-proces-uittekenen", scene: "het-proces-uittekenen", version: 2, title: "Het proces uittekenen", kind: "exercise", minutes: 30, summary: "Breng een echt proces in kaart tot op de losse handeling. Pas dan zie je waar de tijd weglekt." },
        { slug: "wanneer-je-juist-niet-automatiseert", scene: "wanneer-je-juist-niet-automatiseert", version: 2, title: "Wanneer je juist niet automatiseert", kind: "read", minutes: 10, summary: "Te weinig volume, te veel uitzonderingen, te hoge kosten bij een fout. Drie stopsignalen." },
      ],
      quiz: [
        { id: "c6m1q1", kind: "scenario", prompt: "Een proces komt vier keer per jaar voor en heeft elke keer andere uitzonderingen. Automatiseren?", options: [{ id: "a", text: "Ja, alles kan" }, { id: "b", text: "Nee: te weinig volume en te veel variatie. Een checklist is beter", correct: true }, { id: "c", text: "Alleen met AI" }], explanation: "Automatisering loont bij herhaling en voorspelbaarheid. Dit is een geval voor een goede checklist, niet voor een workflow." },
        { id: "c6m1q2", kind: "single", prompt: "Wat is de 'uitzondering' in een workflow?", options: [{ id: "a", text: "Een fout in de code" }, { id: "b", text: "Wat er moet gebeuren als de input niet is wat je verwachtte", correct: true }, { id: "c", text: "Een handmatige stap" }], explanation: "Zonder uitzonderingspad (in tools: error handling) loopt een workflow vast of gaat hij stil door met een half record. Dan merkt niemand dat er iets mis is, tot een klant belt." },
      ],
    },
    {
      slug: "no-code-automatisering",
      title: "No-code automatisering",
      promise: "Je kent de platforms en kiest zonder verkooppraatje.",
      lessons: [
        { slug: "n8n-make-en-zapier-achtige-platforms", scene: "trigger-stappen-acties", version: 2, title: "n8n, Make en Zapier-achtige platforms", kind: "explain", minutes: 16, summary: "Wat ze gemeen hebben, waar ze verschillen (hosting, prijsmodel, flexibiliteit) en hoe je kiest." },
        { slug: "je-eerste-workflow-in-tien-minuten", scene: "je-eerste-workflow-in-tien-minuten", version: 2, title: "Je eerste workflow in tien minuten", kind: "quick-win", minutes: 6, summary: "Een quick win: formulierinzending → bericht in je chat. Eén trigger, één actie, en je ziet hoe velden van stap naar stap gaan.", video: { provider: "placeholder", id: "c6-quickwin-first", durationSeconds: 360 } },
      ],
      quiz: [
        { id: "c6m2q1", kind: "single", prompt: "Je wilt een platform zelf hosten vanwege gevoelige gegevens. Welke eigenschap zoek je?", options: [{ id: "a", text: "De laagste prijs" }, { id: "b", text: "Een versie die je op je eigen server mag draaien, met een licentie die dat toestaat", correct: true }, { id: "c", text: "De meeste integraties" }], explanation: "Sommige platforms kun je zelf hosten, andere niet. Zelf hosten is niet hetzelfde als open source: n8n kun je zelf hosten onder een eigen licentie (de Sustainable Use License). De AVG eist geen zelf hosten; een clouddienst met verwerkersovereenkomst kan ook voldoen. Wie zelf host, doet zelf de updates en de beveiliging." },
      ],
    },
    {
      slug: "webhooks-en-apis",
      title: "Webhooks en API's",
      promise: "Je kunt aan een collega uitleggen hoe systemen met elkaar praten.",
      lessons: [
        { slug: "webhooks-de-deurbel", scene: "webhook-de-deurbel", version: 2, title: "Webhooks: de deurbel", kind: "explain", minutes: 12, summary: "Een systeem belt aan bij een ander zodra er iets gebeurt. Visueel uitgelegd, zonder code." },
        { slug: "apis-het-loket", scene: "apis-het-loket", version: 2, title: "API's: het loket", kind: "explain", minutes: 14, summary: "Een vraag stellen aan een systeem en een antwoord krijgen. Endpoint, verzoek, antwoord en sleutel, met een voorbeeld dat je zelf kunt proberen." },
      ],
      quiz: [
        { id: "c6m3q1", kind: "single", prompt: "Wat is het verschil tussen een webhook en een API-aanroep?", options: [{ id: "a", text: "Geen" }, { id: "b", text: "Een webhook duwt informatie naar jou zodra iets gebeurt; bij een API vraag jij zelf om informatie", correct: true }, { id: "c", text: "Webhooks zijn veiliger" }], explanation: "Duwen versus halen. Dat onderscheid bepaalt hoe je een workflow begint: op een gebeurtenis (webhook) of op een schema (API-aanroep)." },
      ],
    },
    {
      slug: "ai-toevoegen",
      title: "AI toevoegen",
      promise: "Je weet waar AI in een workflow hoort, en waar niet.",
      lessons: [
        { slug: "classificeren-samenvatten-routeren-extraheren-concepten", scene: "vijf-ai-stappen-in-een-flow", version: 2, title: "Classificeren, samenvatten, routeren, extraheren, concepten", kind: "explain", minutes: 16, summary: "Vijf plekken waar een model een workflow slimmer maakt, met per plek de controle die erbij hoort." },
        { slug: "een-ai-stap-inbouwen", scene: "een-ai-stap-inbouwen", version: 2, title: "Een AI-stap inbouwen", kind: "exercise", minutes: 35, summary: "Voeg classificatie toe aan je eerste workflow en test op twintig echte berichten." },
      ],
      quiz: [
        { id: "c6m4q1", kind: "scenario", prompt: "Je laat AI het factuurbedrag uit e-mails halen en direct in je boekhouding zetten. Wat ontbreekt?", options: [{ id: "a", text: "Niets" }, { id: "b", text: "Een controlestap: geëxtraheerde bedragen moeten worden bevestigd voordat ze geboekt worden", correct: true }, { id: "c", text: "Een sneller model" }], explanation: "Extractie is nuttig, maar een model voorspelt. Bij geld en cijfers hoort altijd een bevestiging door een mens of een harde controle." },
      ],
    },
    {
      slug: "agents-versus-workflows",
      title: "Agents versus workflows",
      promise: "Je weet wanneer je géén agent moet gebruiken.",
      lessons: [
        { slug: "deterministisch-versus-agentisch", scene: "deterministisch-versus-agentisch", version: 2, title: "Deterministisch versus agentisch", kind: "explain", minutes: 14, summary: "Een workflow doet elke keer hetzelfde. Een agent beslist zelf de stappen. Wat dat betekent voor voorspelbaarheid en kosten." },
        { slug: "wanneer-wel-en-wanneer-niet-een-agent", scene: "wanneer-wel-en-wanneer-niet-een-agent", version: 2, title: "Wanneer wel, en wanneer niet, een agent", kind: "read", minutes: 12, summary: "Agents voor open, variabele taken met lage foutkosten. Workflows voor alles wat voorspelbaar moet zijn." },
        { slug: "wat-er-misgaat-in-deze-automation", scene: "wat-er-misgaat-in-deze-automation", version: 2, title: "Wat er misgaat in deze automatisering", kind: "teardown", minutes: 14, summary: "We ontleden een agent-opzet die er slim uitziet en in productie misgaat. Daarna bouwen we hem om naar een workflow.", video: { provider: "placeholder", id: "c6-teardown-agent", durationSeconds: 840 } },
      ],
      quiz: [
        { id: "c6m5q1", kind: "scenario", prompt: "Je wilt elke binnenkomende lead naar de juiste collega sturen op basis van drie vaste criteria. Agent of workflow?", options: [{ id: "a", text: "Agent, dat is moderner" }, { id: "b", text: "Workflow: de regels zijn vast, dus je wilt voorspelbaar gedrag", correct: true }, { id: "c", text: "Beide" }], explanation: "Vaste regels vragen om een deterministische workflow. Een agent voegt hier alleen onvoorspelbaarheid en kosten toe." },
        { id: "c6m5q2", kind: "reflection", prompt: "Welke taak in je bedrijf is zó variabel dat een agent wél zinvol zou zijn? En wat kost het als die een fout maakt?", explanation: "Als de foutkosten hoog zijn, is het antwoord 'nog niet', ongeacht hoe variabel de taak is." },
      ],
    },
    {
      slug: "betrouwbaarheid",
      title: "Betrouwbaarheid",
      promise: "Het blijft werken als jij op vakantie bent.",
      lessons: [
        { slug: "retries-logging-timeouts-en-ontdubbeling", scene: "retries-logging-timeouts-ontdubbeling", version: 2, title: "Retries, logging, time-outs en ontdubbeling", kind: "explain", minutes: 16, summary: "De vier dingen die je toevoegt voordat iets in productie gaat: een nieuwe poging bij tijdelijke fouten, een log per run, een grens aan wachten en een controle op dubbele berichten." },
        { slug: "menselijke-goedkeuring-fallback-en-kosten", scene: "menselijke-goedkeuring-fallback-en-kosten", version: 2, title: "Menselijke goedkeuring, fallback en kosten", kind: "explain", minutes: 14, summary: "Waar de human-in-the-loop-stap zit, welke fallback je kiest als een dienst langer uitvalt dan je retries opvangen, en hoe je kosten per run begrenst." },
        { slug: "monitoring-en-noodstop", scene: "monitoring-en-noodstop", version: 2, title: "Monitoring en noodstop", kind: "exercise", minutes: 25, summary: "Hoe je merkt dat het misgaat vóór je klant het merkt, en hoe je het stopt met één knop." },
      ],
      quiz: [
        { id: "c6m6q1", kind: "scenario", prompt: "Je workflow stuurt per lead een e-mail. Door een storing wordt de trigger drie keer afgevuurd. Wat had dit voorkomen?", options: [{ id: "a", text: "Een sneller platform" }, { id: "b", text: "Ontdubbeling op een uniek kenmerk van de lead", correct: true }, { id: "c", text: "Een agent" }], explanation: "Dubbele triggers zijn normaal: een bronsysteem stuurt een bericht opnieuw als de bevestiging te laat komt. Een workflow die niet ontdubbelt, stuurt dan dubbele mails. Controleer het kenmerk vóór de actie, niet erna." },
        { id: "c6m6q2", kind: "single", prompt: "Waar hoort een menselijke goedkeuringsstap?", options: [{ id: "a", text: "Overal" }, { id: "b", text: "Vóór de actie die niet terug te draaien is of die een klant raakt", correct: true }, { id: "c", text: "Nergens, dat is het punt van automatiseren" }], explanation: "Human-in-the-loop hoort niet bij elke stap, wel bij elke onomkeerbare: verzenden, betalen, publiceren, verwijderen. Zet hem op de laatste plek vóór die actie, zodat de mens het eindresultaat ziet." },
      ],
    },
    {
      slug: "bouwen",
      title: "Bouwen",
      promise: "Je hebt aan het eind iets dat echt draait.",
      lessons: [
        { slug: "van-formulier-naar-automatische-leadflow", scene: "formulier-naar-leadflow", version: 2, title: "Van formulier naar automatische leadopvolging", kind: "watch-me-build", minutes: 32, summary: "Bouwles: websitelead → kwalificatie → CRM → persoonlijk conceptbericht → interne melding → opvolgtaak. Compleet, met uitzonderingspad, retries en een log per run.", video: { provider: "placeholder", id: "c6-leadflow", durationSeconds: 1920 } },
        { slug: "bouw-je-eigen-versie", scene: "bouw-je-eigen-versie", version: 2, title: "Bouw je eigen versie", kind: "build-with-me", minutes: 60, summary: "Bouw mee, met je eigen formulier en je eigen CRM. Pauzeer tussen stappen; de checklist loopt mee." },
        { slug: "eindproject-my-first-ai-automation", scene: "eindproject-my-first-ai-automation", version: 2, title: "Eindproject: Mijn eerste AI-automatisering", kind: "project", minutes: 45, summary: "Architectuurcanvas, werkende workflow, documentatie en een noodstop die iedereen kan bedienen." },
      ],
      quiz: [
        { id: "c6m7q1", kind: "reflection", prompt: "Wie in je bedrijf kan jouw automatisering stopzetten als jij er niet bent, en weet die persoon dat?", explanation: "Als het antwoord 'niemand' is, is je automatisering nog niet klaar voor productie." },
      ],
    },
  ],
  resources: [
    { title: "Architectuurcanvas workflow", kind: "canvas", description: "Trigger, input, logica, actie, output, uitzondering: invulbaar.", file: "architectuurcanvas-workflow.md" },
    { title: "Betrouwbaarheidschecklist", kind: "checklist", description: "Retries, logging, time-outs, ontdubbeling, goedkeuring, fallback, kosten, noodstop.", file: "betrouwbaarheidschecklist.md" },
    { title: "Beslisboom agent of workflow", kind: "checklist", description: "Vijf vragen die bepalen of een agent zinvol is.", file: "beslisboom-agent-workflow.md" },
    { title: "Kostenrekenblad per verwerking", kind: "template", description: "Reken per run, niet per maand.", file: "kosten-per-verwerking.md" },
  ],
  finalProject: {
    title: "Mijn eerste AI-automatisering",
    description: "Eén werkende automatisering in productie, met architectuurcanvas, documentatie en noodstop.",
    deliverables: ["Architectuurcanvas", "Werkende workflow met uitzonderingspad", "Betrouwbaarheidschecklist afgevinkt", "Documentatie voor een collega", "Noodstop"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
