import type { Course } from "@/content/types";

export const aiContent: Course = {
  number: 5,
  slug: "ai-content",
  title: "Content maken met AI",
  subtitle: "Maak meer content zonder te klinken alsof AI hem schreef.",
  category: "content",
  level: "intermediate",
  hours: "6–8 uur",
  outcome: "Na deze cursus heb je een herhaalbaar contentsysteem dat elke maand draait, in jouw stem.",
  builds: "Contentplan van 30 dagen",
  description:
    "Meer content maken is met AI niet het probleem. Content maken die van jou is, dat is het werk. Deze cursus begint bij strategie, bouwt een stemprofiel dat AI kan volgen, behandelt tekst, beeld, video en audio, en eindigt bij een werkend productieproces: van idee tot publicatie tot hergebruik tot meting.",
  forWho: ["Je maakt je posts, nieuwsbrieven of artikelen zelf", "Je wilt vaker publiceren, maar hebt er weinig tijd voor", "Je wilt je kennis delen zonder er elke avond aan te zitten"],
  youLearn: [
    "Contentstrategie vóór generatie: doel, doelgroep, onderwerp, vorm, verspreiding, conversie",
    "Schrijven met AI: briefing, opzet, concept, menselijke redactie, factcheck, merkstem",
    "Een herbruikbaar stemprofiel bouwen",
    "Beeld, video en audio met AI: artdirectie en consistentie",
    "Eén expertinterview omzetten in tien contentstukken",
    "Een contentworkflow ontwerpen die blijft draaien",
  ],
  prerequisites: ["Cursus 2", "Minstens vijf eigen teksten die je goed vindt"],
  topics: ["Contentstrategie", "Merkstem", "Beeld", "Video", "Hergebruik", "Workflow"],
  modules: [
    {
      slug: "strategie-voor-generatie",
      title: "Strategie vóór generatie",
      promise: "Je weet waarom je iets maakt voordat je het maakt.",
      lessons: [
        { slug: "doel-doelgroep-onderwerp-vorm-verspreiding-conversie", scene: "zes-vragen-voor-generatie", version: 2, title: "Doel, doelgroep, onderwerp, vorm, verspreiding, conversie", kind: "explain", minutes: 16, free: true, summary: "Zes vragen die elk contentstuk moet kunnen beantwoorden. Anders is het ruis." },
        { slug: "contentpijlers-kiezen", scene: "contentpijlers-kiezen", version: 2, title: "Contentpijlers kiezen", kind: "exercise", minutes: 25, summary: "Drie tot vijf onderwerpen waar je over wílt gaan, afgeleid van wat klanten vragen." },
      ],
      quiz: [
        { id: "c5m1q1", kind: "single", prompt: "Wat is het meest voorkomende probleem met AI-gegenereerde content?", options: [{ id: "a", text: "Spelfouten" }, { id: "b", text: "Het heeft geen doel en klinkt als iedereen", correct: true }, { id: "c", text: "Te kort" }], explanation: "De tekst is meestal prima. Het ontbreekt aan een reden om te bestaan en een eigen stem. Beide los je op vóór je genereert." },
        { id: "c5m1q2", kind: "reflection", prompt: "Welke drie onderwerpen wil je dat mensen met jouw bedrijf associëren?", explanation: "Dat zijn je pijlers. Alles buiten die pijlers is afleiding." },
      ],
    },
    {
      slug: "schrijven-met-ai",
      title: "Schrijven met AI",
      promise: "Je werkt in een vaste volgorde die kwaliteit afdwingt.",
      lessons: [
        { slug: "briefing-outline-concept", scene: "briefing-outline-concept", version: 2, title: "Briefing, outline, concept", kind: "explain", minutes: 14, summary: "Nooit direct 'schrijf een artikel'. Eerst de briefing, dan de outline, dan pas tekst." },
        { slug: "menselijke-redactie-en-factcheck", scene: "menselijke-redactie-en-factcheck", version: 2, title: "Menselijke redactie en factcheck", kind: "read", minutes: 14, summary: "Wat jij toevoegt dat het model niet kan: ervaring, voorbeelden, mening, controle." },
        { slug: "schrijf-een-artikel-in-vijf-rondes", scene: "schrijf-een-artikel-in-vijf-rondes", version: 2, title: "Schrijf een artikel in vijf rondes", kind: "exercise", minutes: 40, summary: "Van briefing tot gepubliceerd stuk, met in elke ronde een vaste controle." },
      ],
      quiz: [
        { id: "c5m2q1", kind: "scenario", prompt: "Het AI-concept bevat een overtuigende statistiek over jouw branche. Wat doe je?", options: [{ id: "a", text: "Gebruiken, het klinkt goed" }, { id: "b", text: "De bron zoeken; zonder vindbare bron gaat het eruit", correct: true }, { id: "c", text: "'Ongeveer' ervoor zetten" }], explanation: "Een verzonnen statistiek is een hallucinatie: het model voorspelt wat waarschijnlijk klinkt, niet wat waar is. Zulke cijfers zijn een van de schadelijkste fouten in AI-content. Jouw naam staat eronder." },
        { id: "c5m2q2", kind: "reflection", prompt: "Welk eigen voorbeeld uit je praktijk kan in je volgende artikel dat geen AI had kunnen bedenken?", explanation: "Dat voorbeeld is wat het stuk van jou maakt. Zonder zo'n element is het verwisselbaar." },
      ],
    },
    {
      slug: "merkstemsysteem",
      title: "Merkstemsysteem",
      promise: "Je hebt een stemprofiel dat AI kan volgen en jij kan bewaken.",
      lessons: [
        { slug: "een-stemprofiel-bouwen-uit-je-eigen-teksten", scene: "stemprofiel-bouwen", title: "Een stemprofiel bouwen uit je eigen teksten", kind: "watch-me-build", minutes: 24, summary: "Bouwles: van vijf eigen teksten naar een profiel met do's, don'ts, zinslengte, woordkeuze, persoonlijkheid en voorbeelden.", video: { provider: "placeholder", id: "c5-voice-profile", durationSeconds: 1440 } },
        { slug: "het-profiel-testen-en-bijstellen", scene: "het-profiel-testen-en-bijstellen", version: 2, title: "Het profiel testen en bijstellen", kind: "exercise", minutes: 30, summary: "Laat AI drie teksten schrijven met het profiel. Markeer wat niet klopt en verbeter het profiel, niet de tekst." },
      ],
      quiz: [
        { id: "c5m3q1", kind: "single", prompt: "Wat AI schrijft, klinkt nog steeds niet als jij, ook met je stemprofiel. Wat verbeter je?", options: [{ id: "a", text: "De tekst, elke keer" }, { id: "b", text: "Het profiel: voeg voorbeelden toe van wat wel en niet klopt", correct: true }, { id: "c", text: "Het model" }], explanation: "Een stemprofiel is een systeem. Elke correctie die je aan de tekst doet in plaats van aan het profiel, moet je volgende keer opnieuw doen. Voorbeelden van goed en fout helpen: een model volgt voorbeelden in de prompt vaak beter dan omschrijvingen. Voorbeelden meegeven heet few-shot prompting." },
        { id: "c5m3q2", kind: "reflection", prompt: "Noem drie woorden die jij nooit zou gebruiken, en drie die typisch jou zijn.", explanation: "Dit zijn de eerste regels van je lijst met do's en don'ts." },
      ],
    },
    {
      slug: "beeld",
      title: "Beeld",
      promise: "Je maakt beeld dat bij je merk past, niet bij het model.",
      lessons: [
        { slug: "artdirectie-compositie-referentie-en-stijl", scene: "artdirectie-vier-elementen", version: 2, title: "Artdirectie, compositie, referentie en stijl", kind: "explain", minutes: 16, summary: "Beeldgeneratie werkt als een briefing aan een fotograaf. Wat je meegeeft en hoe je itereert." },
        { slug: "merkconsistentie-in-beeld", scene: "merkconsistentie-in-beeld", version: 2, title: "Merkconsistentie in beeld", kind: "exercise", minutes: 30, summary: "Maak een beeldstijlgids van vijf regels en genereer drie beelden die eraan voldoen." },
      ],
      quiz: [
        { id: "c5m4q1", kind: "scenario", prompt: "Je genereert een beeld dat sterk lijkt op het werk van een bekende fotograaf. Gebruik je het?", options: [{ id: "a", text: "Ja, het is gegenereerd" }, { id: "b", text: "Nee: herkenbare stijlkopieën zijn een reputatie- en juridisch risico", correct: true }, { id: "c", text: "Alleen op sociale media" }], explanation: "Gegenereerd betekent niet vrij van rechten of van reputatieschade. Werk vanuit je eigen stijlgids, niet vanuit de stijl van een ander." },
        { id: "c5m4q2", kind: "reflection", prompt: "Welke vijf regels beschrijven jouw beeldstijl?", explanation: "Kleur, licht, compositie, onderwerp, wat nooit. Dat is genoeg voor consistentie." },
      ],
    },
    {
      slug: "video-en-audio",
      title: "Video en audio",
      promise: "Je maakt korte video en audio zonder studio.",
      lessons: [
        { slug: "scripts-storyboards-en-stem", scene: "script-storyboard-stem", version: 2, title: "Scripts, storyboards en stem", kind: "explain", minutes: 14, summary: "Van tekst naar script naar beeldvolgorde. Waar AI helpt en waar je zelf voor de camera moet." },
        { slug: "short-form-hergebruik-en-ondertitels", scene: "short-form-hergebruik-en-ondertitels", version: 2, title: "Korte video's, hergebruik en ondertitels", kind: "read", minutes: 12, summary: "Eén lange opname wordt tien korte clips (short-form video). Ondertitels als standaard, niet als extra." },
      ],
      quiz: [
        { id: "c5m5q1", kind: "single", prompt: "Wat is de beste bron voor korte video's voor een klein bedrijf?", options: [{ id: "a", text: "Volledig gegenereerde video" }, { id: "b", text: "Een echte, langere opname van jezelf, opgeknipt en ondertiteld", correct: true }, { id: "c", text: "Stockvideo" }], explanation: "Vertrouwen komt van een echt gezicht. AI helpt bij script, knippen en ondertitelen, niet bij het vervangen van jou." },
      ],
    },
    {
      slug: "repurposing",
      title: "Repurposing",
      promise: "Eén interview wordt tien contentstukken.",
      lessons: [
        { slug: "van-een-expertinterview-naar-tien-stukken", scene: "interview-naar-tien-stukken", version: 2, title: "Van één expertinterview naar tien stukken", kind: "build-with-me", minutes: 35, summary: "Bouw mee: artikel, LinkedIn-post, nieuwsbrief, FAQ, drie videoclips, een verkoopblad en twee citaten, allemaal uit één opname.", video: { provider: "placeholder", id: "c5-repurpose", durationSeconds: 2100 } },
      ],
      quiz: [
        { id: "c5m6q1", kind: "single", prompt: "Wat is de beste bron voor repurposing?", options: [{ id: "a", text: "Een al gegenereerd artikel" }, { id: "b", text: "Een echt gesprek of interview met eigen kennis en voorbeelden", correct: true }, { id: "c", text: "Een persbericht" }], explanation: "Repurposing, één bron omzetten in veel vormen, vermenigvuldigt wat erin zit. Steek er iets origineels in, dan komen er tien originele stukken uit. Steek er AI-tekst in, dan krijg je tien keer niets." },
      ],
    },
    {
      slug: "contentworkflow",
      title: "Contentworkflow",
      promise: "Je hebt een proces dat volgende maand ook nog draait.",
      lessons: [
        { slug: "idee-brief-concept-review-publiceren-hergebruiken-meten", scene: "contentworkflow-zeven-stappen", version: 2, title: "Idee → briefing → concept → review → publiceren → hergebruiken → meten", kind: "explain", minutes: 16, summary: "Zeven stappen, met per stap wie het doet, hoe lang het duurt en wat de controle is." },
        { slug: "eindproject-30-day-content-engine", scene: "eindproject-30-day-content-engine", version: 2, title: "Eindproject: Contentplan van 30 dagen", kind: "project", minutes: 60, summary: "Pijlers, kalender, workflow, stemprofiel en sjablonen in één systeem dat je deze maand start." },
      ],
      quiz: [
        { id: "c5m7q1", kind: "reflection", prompt: "Welke stap in je contentworkflow sla je nu meestal over, en wat kost dat?", explanation: "Bij de meeste mensen: review of meten. Beide zijn de reden dat content niet beter wordt." },
      ],
    },
  ],
  resources: [
    { title: "Stemprofiel-sjabloon", kind: "template", description: "Do's, don'ts, zinslengte, woordkeuze, persoonlijkheid, voorbeelden.", file: "stemprofiel.md" },
    { title: "Contentbriefing", kind: "template", description: "De zes vragen vóór elk stuk.", file: "contentbriefing.md" },
    { title: "Hergebruikmatrix", kind: "canvas", description: "Van één bron naar tien vormen.", file: "hergebruikmatrix.md" },
    { title: "Contentkalender (30 dagen)", kind: "workbook", description: "Kalender met pijlers, vormen en kanalen.", file: "contentkalender.md" },
  ],
  finalProject: {
    title: "Contentplan van 30 dagen",
    description: "Een herhaalbaar contentsysteem in jouw stem: pijlers, kalender, workflow, stemprofiel en sjablonen.",
    deliverables: ["Drie tot vijf contentpijlers", "Stemprofiel", "30-dagenkalender", "Workflow met rollen en controles", "Sjablonen per vorm"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
