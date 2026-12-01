import type { Course } from "@/content/types";

export const aiMarketing: Course = {
  number: 4,
  slug: "ai-marketing",
  title: "Marketing met AI",
  subtitle: "Van onderzoek tot campagne: sneller, maar niet generieker.",
  category: "marketing",
  level: "intermediate",
  hours: "6–7 uur",
  outcome: "Na deze cursus heb je een complete, AI-ondersteunde campagne van klantinzicht tot meting.",
  builds: "Groeicampagne van 30 dagen",
  description:
    "AI maakt marketing sneller. Het maakt marketing ook gemakkelijk generiek. Deze cursus leert je het eerste zonder het tweede: klantonderzoek met AI zonder de valkuilen, positionering en boodschap die van jou zijn, campagneontwikkeling over kanalen heen, verstandige personalisatie binnen de AVG, en meten wat je kunt meten, eerlijk over wat je niet kunt.",
  forWho: ["Je doet je marketing zelf", "Je hebt weinig tijd voor marketing en wilt die goed besteden", "Je wilt AI gebruiken zonder dat je marketing generiek wordt"],
  youLearn: [
    "Een marketingstrategie opbouwen: markt, doelgroep, probleem, aanbod, positionering, kanaal",
    "Klantonderzoek met AI (reviews, interviews, concurrenten, zoekvragen) en de bias die erin sluipt",
    "Positionering en boodschaphiërarchie die niet klinken als iedereen",
    "Een campagne uitwerken: idee, kanaalplan, landingspagina, e-mail, sociale media, advertenties",
    "Personalisatie die gepast is, met de privacy-implicaties erbij",
    "Doel, nulmeting, conversie, CAC, attributiegrenzen en experimenten",
  ],
  prerequisites: ["Cursus 1 en 2", "Een product of dienst om een campagne voor te bouwen"],
  topics: ["Strategie", "Klantonderzoek", "Positionering", "Campagnes", "Personalisatie", "Meting"],
  modules: [
    {
      slug: "ai-marketingstrategie",
      title: "AI-marketingstrategie",
      promise: "Je hebt een strategie op één pagina voordat je iets maakt.",
      lessons: [
        { slug: "markt-doelgroep-probleem-aanbod", scene: "markt-doelgroep-probleem-aanbod", version: 2, title: "Markt, doelgroep, probleem, aanbod", kind: "explain", minutes: 16, free: true, summary: "De vier vragen die vóór elke campagne beantwoord moeten zijn, en hoe AI je helpt ze scherper te krijgen." },
        { slug: "positionering-en-kanaal", scene: "positionering-en-kanaal", version: 2, sources: [{ title: "Google Bedrijfsprofiel Help, Tips to improve your local ranking on Google", url: "https://support.google.com/business/answer/7091?hl=en", accessed: "2026-11-30", note: "lokale resultaten (local pack) vooral op relevantie, afstand en bekendheid; meer reviews en positieve beoordelingen kunnen helpen" }], title: "Positionering en kanaal", kind: "read", minutes: 12, summary: "Waarom je anders bent, en waar je klant dat moet horen." },
        { slug: "je-strategie-op-een-pagina", scene: "je-strategie-op-een-pagina", version: 2, title: "Je strategie op één pagina", kind: "exercise", minutes: 25, summary: "Vul het strategiecanvas in met AI als sparringpartner, niet als auteur." },
      ],
      quiz: [
        { id: "c4m1q1", kind: "single", prompt: "Wat is de juiste rol van AI bij het bepalen van je positionering?", options: [{ id: "a", text: "AI bepaalt de positionering" }, { id: "b", text: "AI stelt vragen, biedt opties en bekritiseert. Jij kiest.", correct: true }, { id: "c", text: "Geen rol" }], explanation: "Positionering is een keuze die voortkomt uit wat jij weet van je klanten en je bedrijf. AI is een goede sparringpartner en een slechte beslisser." },
        { id: "c4m1q2", kind: "reflection", prompt: "Welk probleem lost jouw aanbod op, in één zin die een klant zou kunnen zeggen?", explanation: "Als je dit niet in klanttaal kunt formuleren, kan geen campagne het voor je doen." },
      ],
    },
    {
      slug: "klantonderzoek",
      title: "Klantonderzoek",
      promise: "Je weet wat klanten zeggen, en hoe vertekend dat beeld is.",
      lessons: [
        { slug: "review-mining-en-interviewsynthese", scene: "review-mining", version: 2, sources: [{ title: "Hu, Pavlou en Zhang, On Self-Selection Biases in Online Product Reviews, MIS Quarterly 41(2), 2017", url: "https://aisel.aisnet.org/misq/vol41/iss2/8", accessed: "2026-11-30", note: "reviews komen vooral van uitgesproken tevreden en ontevreden klanten; een samenvatting of gemiddelde geeft daardoor een vertekend beeld" }], title: "Review mining en interviews samenvatten", kind: "explain", minutes: 16, summary: "Met review mining honderden reviews en tien interviews terugbrengen tot thema's, pijnpunten en de letterlijke woorden van klanten (voice of customer)." },
        { slug: "concurrentie-en-zoekvragen", scene: "concurrentie-en-zoekvragen", version: 2, sources: [{ title: "Google Zoeken Help, How Google autocomplete predictions work", url: "https://support.google.com/websearch/answer/7368877?hl=en", accessed: "2026-11-30", note: "zoeksuggesties weerspiegelen echte zoekopdrachten, aangepast op taal, locatie en trends; geen maat voor zoekvolume" }], title: "Concurrentie en zoekvragen", kind: "read", minutes: 12, summary: "Wat concurrenten beloven, wat klanten zoeken, en waar het gat zit." },
        { slug: "steekproefbias-en-grenzen", scene: "steekproefbias-en-grenzen", version: 2, sources: [{ title: "Hu, Pavlou en Zhang, On Self-Selection Biases in Online Product Reviews, MIS Quarterly 41(2), 2017", url: "https://aisel.aisnet.org/misq/vol41/iss2/8", accessed: "2026-11-30", note: "kopersbias en onderrapportage: vooral extreme oordelen worden geschreven, wat een J-vormige verdeling geeft" }, { title: "Hu, Zhang en Pavlou, Overcoming the J-shaped distribution of product reviews, Communications of the ACM 52(10), 2009", url: "https://doi.org/10.1145/1562764.1562800", accessed: "2026-11-30", note: "het gemiddelde reviewcijfer is door zelfselectie een misleidende maat voor tevredenheid" }], title: "Selectiebias en grenzen", kind: "read", minutes: 10, summary: "Reviews schrijven de boze en de blije. Waarom AI-synthese dat versterkt en hoe je corrigeert." },
        { slug: "onderzoek-je-eigen-klanten", scene: "onderzoek-je-eigen-klanten", version: 2, sources: [{ title: "Autoriteit Persoonsgegevens, Caution: use of AI chatbot may lead to data breaches (6 augustus 2024)", url: "https://www.autoriteitpersoonsgegevens.nl/en/current/caution-use-of-ai-chatbot-may-lead-to-data-breaches", accessed: "2026-11-30", note: "persoonsgegevens invoeren in AI-chatbots leidde tot datalekken; reden om eerst te anonimiseren" }], title: "Onderzoek je eigen klanten", kind: "exercise", minutes: 35, summary: "Verzamel echte klantuitingen en clusters ze tot vijf pijnpunten in de taal van de klant." },
      ],
      quiz: [
        { id: "c4m2q1", kind: "scenario", prompt: "AI vat 300 reviews samen als 'klanten zijn overwegend tevreden'. Wat ontbreekt?", options: [{ id: "a", text: "Niets" }, { id: "b", text: "De kleine groep met het grootste probleem, en de letterlijke woorden van klanten", correct: true }, { id: "c", text: "Een cijfer" }], explanation: "Samenvatten middelt uit. Marketing leeft van de specifieke klacht en de letterlijke klantzin. Eerst classificeren (thema en sentiment per review), dan tellen en per thema lezen." },
        { id: "c4m2q2", kind: "single", prompt: "Welke klanten schrijven reviews?", options: [{ id: "a", text: "Een representatieve steekproef" }, { id: "b", text: "Vooral de zeer tevreden en de zeer ontevreden", correct: true }, { id: "c", text: "Alleen ontevreden klanten" }], explanation: "De stille middengroep ontbreekt. Reviews zijn waardevol voor taal en pijnpunten, niet voor het meten van tevredenheid." },
      ],
    },
    {
      slug: "positionering-en-messaging",
      title: "Positionering en boodschap",
      promise: "Je hebt een boodschap die van jou is, met bewijs erbij.",
      lessons: [
        { slug: "waardepropositie-en-boodschaphierarchie", scene: "boodschaphierarchie", version: 2, title: "Waardepropositie en boodschaphiërarchie", kind: "explain", minutes: 16, summary: "Eén hoofdbelofte, drie onderbouwingen (reasons to believe), bewijs per onderbouwing. Hoe AI je helpt varianten te maken en de beste te kiezen." },
        { slug: "bezwaren-en-bewijs", scene: "bezwaren-en-bewijs", version: 2, title: "Bezwaren en bewijs", kind: "read", minutes: 12, summary: "Laat AI je klant spelen en alle bezwaren opnoemen. Dan zoek je per bezwaar het bewijs." },
        { slug: "je-stem-vastleggen", scene: "je-stem-vastleggen", version: 2, title: "Je stem vastleggen", kind: "exercise", minutes: 25, summary: "Een stemprofiel dat AI kan volgen: je tone of voice op één pagina, gebouwd uit je eigen beste teksten." },
      ],
      quiz: [
        { id: "c4m3q1", kind: "single", prompt: "Je laat AI twintig waardeproposities genereren. Wat is de volgende stap?", options: [{ id: "a", text: "De mooiste kiezen" }, { id: "b", text: "Elke variant toetsen aan je klantonderzoek: welke gebruikt de taal en het pijnpunt van de klant?", correct: true }, { id: "c", text: "Ze allemaal gebruiken" }], explanation: "Genereren is makkelijk. Kiezen op basis van onderzoek is het werk. Zonder die toets kies je op smaak en klink je als iedereen." },
        { id: "c4m3q2", kind: "reflection", prompt: "Wat is het grootste bezwaar dat klanten tegen jouw aanbod hebben, en welk bewijs heb je daarvoor?", explanation: "Als het bewijs ontbreekt, is dát je eerste marketingtaak, niet een campagne." },
      ],
    },
    {
      slug: "campagneontwikkeling",
      title: "Campagneontwikkeling",
      promise: "Je hebt een campagne over alle kanalen, vanuit één idee.",
      lessons: [
        { slug: "het-grote-idee-en-het-kanaalplan", scene: "grote-idee-kanaalplan", version: 2, title: "Het grote idee en het kanaalplan", kind: "explain", minutes: 14, summary: "Eén big idea dat op elk kanaal werkt, en per kanaal welke rol het heeft." },
        { slug: "we-bouwen-een-campagne-van-idee-tot-landingspagina", scene: "we-bouwen-een-campagne-van-idee-tot-landingspagina", version: 2, title: "We bouwen een campagne: van idee tot landingspagina", kind: "watch-me-build", minutes: 30, summary: "Bouwles: landingspagina-concept, e-mailreeks, posts voor sociale media en advertentievarianten, allemaal uit dezelfde briefing.", video: { provider: "placeholder", id: "c4-campaign-build", durationSeconds: 1800 } },
        { slug: "varianten-maken-zonder-te-verwateren", scene: "varianten-maken-zonder-te-verwateren", version: 2, sources: [{ title: "Meta Business Help Centre, About A/B testing for Meta ads", url: "https://en-gb.facebook.com/business/help/1738164643098669", accessed: "2026-11-30", note: "elke versie gaat naar een eigen deel van het publiek; niemand ziet beide, de groepen zijn vergelijkbaar" }], title: "Varianten maken zonder te verwateren", kind: "exercise", minutes: 30, summary: "Maak per kanaal drie varianten en kies met een vast criterium, niet op gevoel." },
      ],
      quiz: [
        { id: "c4m4q1", kind: "scenario", prompt: "Je laat AI losse posts schrijven voor LinkedIn, e-mail en advertenties, elk met een eigen prompt. Wat is het risico?", options: [{ id: "a", text: "Geen" }, { id: "b", text: "Drie verschillende boodschappen in plaats van één campagne", correct: true }, { id: "c", text: "Te veel content" }], explanation: "Een campagne is één idee in meerdere vormen. Werk vanuit één briefing en één boodschaphiërarchie, en laat AI alleen de vorm aanpassen." },
        { id: "c4m4q2", kind: "reflection", prompt: "Wat is het ene idee waar jouw campagne op rust?", explanation: "Als je het niet in een zin kunt zeggen, is het nog geen idee." },
      ],
    },
    {
      slug: "personalisatie",
      title: "Personalisatie",
      promise: "Je personaliseert waar het helpt en laat het waar het eng wordt.",
      lessons: [
        { slug: "gepaste-personalisatie", scene: "gepaste-personalisatie", version: 2, sources: [{ title: "EUR-Lex, Verordening (EU) 2022/2065 (Digital Services Act)", url: "https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX:32022R2065", accessed: "2026-11-30", note: "art. 26 lid 3: onlineplatforms tonen geen reclame op basis van profilering met bijzondere persoonsgegevens; art. 28 lid 2: niet aan minderjarigen" }, { title: "Autoriteit Persoonsgegevens, Handreiking scraping door particulieren en private organisaties (april 2025)", url: "https://www.autoriteitpersoonsgegevens.nl/system/files?file=2025-04%2FHandreiking+scraping_april+2025.pdf", accessed: "2026-11-30", note: "ook voor openbaar toegankelijke informatie is een grondslag nodig; voor bedrijven vaak lastig of onmogelijk" }], title: "Gepaste personalisatie", kind: "explain", minutes: 14, summary: "Segmenteren op gedrag en context (first-party data) in plaats van op persoonskenmerken. Waar de grens ligt." },
        { slug: "avg-en-personalisatie", scene: "avg-en-personalisatie", version: 2, sources: [{ title: "Autoriteit Persoonsgegevens, Grondslagen AVG uitgelegd", url: "https://autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/grondslagen-avg-uitgelegd", accessed: "2026-11-30", note: "zes grondslagen, waaronder toestemming en gerechtvaardigd belang; doel vooraf specifiek omschreven; niet meer gegevens dan nodig" }, { title: "Telecommunicatiewet, artikel 11.7 (wetten.overheid.nl)", url: "https://wetten.overheid.nl/BWBR0009950/", accessed: "2026-11-30", note: "reclamemail alleen met toestemming; uitzondering voor gegevens verkregen bij een verkoop, eigen vergelijkbare producten, afmelden in elk bericht. OPTA/ACM (Companeo, 2012): een offerte opvragen is onvoldoende" }, { title: "Autoriteit Persoonsgegevens, Verantwoordelijke en verwerker", url: "https://autoriteitpersoonsgegevens.nl/nl/onderwerpen/algemene-informatie-avg/verwerkers", accessed: "2026-11-30", note: "wie verwerking uitbesteedt, blijft verantwoordelijk en sluit een verwerkersovereenkomst; wie gegevens voor eigen doelen gebruikt, is zelf verantwoordelijke" }], title: "AVG en personalisatie", kind: "read", minutes: 14, summary: "Grondslag, doelbinding, dataminimalisatie. Wat je mag met wat je hebt, in gewone taal (geen juridisch advies)." },
      ],
      quiz: [
        { id: "c4m5q1", kind: "scenario", prompt: "Je wilt e-mails personaliseren op basis van de gezinssituatie die je uit sociale media hebt afgeleid. Wat is het probleem?", options: [{ id: "a", text: "Geen, het is openbaar" }, { id: "b", text: "Geen grondslag, geen doelbinding en de klant voelt zich bespied", correct: true }, { id: "c", text: "Alleen als het fout is" }], explanation: "Openbaar betekent niet vrij te gebruiken. Personaliseer op wat de klant jou heeft gegeven en op gedrag binnen jouw kanalen." },
        { id: "c4m5q2", kind: "reflection", prompt: "Welke personalisatie zou jij zelf als klant waarderen, en welke niet?", explanation: "Die grens is meestal een goede eerste vuistregel. Daarna toets je hem aan de AVG." },
      ],
    },
    {
      slug: "meting",
      title: "Meting",
      promise: "Je weet wat werkt, wat je niet kunt weten, en wat je volgende experiment is.",
      lessons: [
        { slug: "doel-nulmeting-en-conversie", scene: "doel-nulmeting-conversie", version: 2, title: "Doel, nulmeting en conversie", kind: "explain", minutes: 14, summary: "Zonder nulmeting is elke stijging een gevoel. Hoe je vóór de campagne meet, en waarom likes vanity metrics zijn." },
        { slug: "cac-attributiegrenzen-en-experimenten", scene: "cac-attributiegrenzen-en-experimenten", version: 2, sources: [{ title: "Google Analytics Help, Get started with attribution", url: "https://support.google.com/analytics/answer/10596866?hl=en", accessed: "2026-11-30", note: "GA4 kent data-driven en last click; first click, lineair, time decay en positiegebaseerd zijn sinds november 2023 verdwenen" }, { title: "Google Ads Help, About Conversion Lift", url: "https://support.google.com/google-ads/answer/12003020?hl=en", accessed: "2026-11-30", note: "de lift is het verschil in conversies tussen wie advertenties zag en een controlegroep die ze niet zag; niet voor elk account beschikbaar" }], title: "CAC, attributiegrenzen en experimenten", kind: "read", minutes: 14, summary: "Wat een nieuwe klant je kost (CAC), waarom geen attributiemodel precies zegt welk kanaal hem opleverde, en hoe je met experimenten toch leert." },
        { slug: "eindproject-30-day-growth-campaign", scene: "eindproject-30-day-growth-campaign", version: 2, title: "Eindproject: Groeicampagne van 30 dagen", kind: "project", minutes: 60, summary: "Strategie, onderzoek, boodschap, campagne, personalisatieregels en meetplan in één document, klaar om morgen te starten." },
      ],
      quiz: [
        { id: "c4m6q1", kind: "single", prompt: "Je campagne start en de omzet stijgt 20%. Wat kun je concluderen?", options: [{ id: "a", text: "De campagne werkte" }, { id: "b", text: "Pas na vergelijking met de nulmeting en uitsluiting van andere oorzaken kun je iets zeggen", correct: true }, { id: "c", text: "Niets" }], explanation: "Het kan ook komen door het seizoen, een concurrent die wegvalt of een eerder gestarte actie. Correlatie is geen bewijs. Daarom meet je vooraf en vergelijk je waar mogelijk met een controlegroep." },
        { id: "c4m6q2", kind: "reflection", prompt: "Wat is de ene conversie waar je deze campagne op beoordeelt?", explanation: "Eén primaire conversie. Likes, bereik en kliks zijn context: vanity metrics en micro-conversies, geen bewijs dat het werkte." },
      ],
    },
  ],
  resources: [
    { title: "Strategiecanvas (één pagina)", kind: "canvas", description: "Markt, doelgroep, probleem, aanbod, positionering, kanaal.", purpose: "Leg op één pagina vast voor wie je aanbod is, welk probleem het oplost en waarom iemand bij jou koopt.", file: "strategiecanvas.md" },
    { title: "Prompts voor klantonderzoek", kind: "prompt-set", description: "Review mining, interviews samenvatten, bezwaren analyseren.", purpose: "Haal uit reviews en interviews de letterlijke woorden en bezwaren van klanten, zonder dat AI ze gladstrijkt.", file: "prompts-klantonderzoek.md" },
    { title: "Campagnebriefing", kind: "template", description: "Eén briefing waaruit alle kanaalvarianten voortkomen.", purpose: "Maak één briefing waaruit al je campagne-uitingen komen, zodat elk kanaal hetzelfde verhaal vertelt.", file: "campagnebriefing.md" },
    { title: "Meetplan", kind: "template", description: "Doel, nulmeting, primaire conversie, attributie-aannames.", purpose: "Leg vóór de start vast wat je meet en waarmee je vergelijkt, zodat je op dag 30 weet of het werkte.", file: "meetplan.md" },
    { title: "Personalisatieregels", kind: "template", description: "Signalen, segmenten op gedrag, uitlegtest, AVG-toets, niet-lijst en controle. Met een spreadsheet voor de tabellen per regel.", purpose: "Leg per segment vast welke gegevens je wel en niet gebruikt, zodat je personalisatie uitlegbaar blijft en binnen de regels valt.", file: "personalisatieregels.md", sheet: true },
  ],
  finalProject: {
    title: "Groeicampagne van 30 dagen",
    description: "Een complete, AI-ondersteunde campagne van klantinzicht tot meetplan, klaar om te starten.",
    deliverables: ["Strategie op één pagina", "Vijf pijnpunten in klanttaal", "Boodschaphiërarchie met bewijs", "Kanaalplan met varianten", "Personalisatieregels", "Meetplan met nulmeting"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
