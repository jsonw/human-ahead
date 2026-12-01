import type { Course } from "@/content/types";

export const aiOperatingSystem: Course = {
  number: 9,
  slug: "ai-operating-system",
  title: "AI organiseren in je bedrijf",
  subtitle: "Van losse experimenten naar een bedrijf dat AI bewust inzet.",
  category: "strategie",
  level: "intermediate",
  hours: "6–8 uur",
  outcome: "Na deze cursus heb je een realistische AI-roadmap voor 90 dagen, met afspraken, privacy en ROI erin.",
  builds: "AI-roadmap voor 90 dagen",
  description:
    "De slotcursus. Je hebt dingen geprobeerd; nu maak je er een manier van werken van. Eerst het probleem en dan pas de tool, een volwassenheidsmeting, afspraken die medewerkers begrijpen, privacy en beveiliging in de Europese context, mensen en AI naast elkaar, een ROI-raamwerk zonder luchtkastelen, en een Nu/Volgende/Later-roadmap.",
  forWho: ["Je wilt bewust kiezen waar AI in je bedrijf wel en niet komt", "Je medewerkers gebruiken AI al, maar ieder op een eigen manier", "Je bent klaar met losse experimenten"],
  youLearn: [
    "Eerst het probleem, dan de tool",
    "Je AI-volwassenheid meten: verkennen, adopteren, integreren, opschalen",
    "Afspraken: eigenaarschap, goedgekeurde tools, gegevensomgang, controle, risiconiveaus",
    "Privacy en beveiliging in NL/EU-context, op educatief niveau",
    "Mensen en AI: aanvulling, controle, vaardigheden, verandering",
    "ROI: tijd, omzet, vermeden kosten, kwaliteit, risico",
    "Een Nu/Volgende/Later-roadmap maken",
  ],
  prerequisites: ["Cursus 1 en minstens één praktijkcursus (2–8)"],
  topics: ["Probleem eerst", "Volwassenheid", "Afspraken", "Privacy", "Verandering", "ROI", "Roadmap"],
  modules: [
    {
      slug: "stop-met-losse-tools",
      title: "Stop met losse tools",
      promise: "Je begint bij het probleem, niet bij de tool.",
      lessons: [
        { slug: "van-tool-first-naar-probleem-first", scene: "probleem-first", version: 3, sources: [{ title: "OECD (2025), Generative AI and the SME Workforce: New Survey Evidence", url: "https://www.oecd.org/en/publications/generative-ai-and-the-sme-workforce_2d08b99d-en.html", accessed: "2026-11-30", note: "enquête 2024 onder ruim 5.000 mkb-bedrijven in zeven landen; meest genoemde reden om generatieve AI niet te gebruiken: past niet bij het werk (57% van de niet-gebruikers); 52% maakt zich zorgen over wat er met ingevoerde informatie gebeurt" }], title: "Eerst het probleem, dan de tool", kind: "read", minutes: 12, free: true, summary: "Waarom 'we hebben nu Copilot' geen strategie is, en wat wel." },
        { slug: "inventariseer-wat-er-al-gebruikt-wordt", scene: "inventariseer-wat-er-al-gebruikt-wordt", version: 2, sources: [{ title: "Autoriteit Persoonsgegevens, Verwerkers", url: "https://autoriteitpersoonsgegevens.nl/nl/onderwerpen/algemene-informatie-avg/verwerkers", accessed: "2026-11-30", note: "verantwoordelijke en verwerker sluiten samen een verwerkersovereenkomst; zonder overeenkomst zijn beide in overtreding; verwerker werkt alleen op schriftelijke instructie en schakelt geen subverwerker in zonder toestemming" }], title: "Inventariseer wat er al gebruikt wordt", kind: "exercise", minutes: 30, summary: "Inclusief shadow AI: de tools waar niemand toestemming voor heeft gevraagd. Een AI-register in een uur." },
      ],
      quiz: [
        { id: "c9m1q1", kind: "single", prompt: "Wat is de eerste vraag als je bij het probleem begint?", options: [{ id: "a", text: "Welke tool is het beste?" }, { id: "b", text: "Waar verliezen we tijd, geld of kwaliteit, en is dat herhalend?", correct: true }, { id: "c", text: "Wat doet de concurrent?" }], explanation: "Tools zijn antwoorden. Zonder vraag koop je antwoorden op problemen die je niet hebt. Dat heet tool-first werken." },
      ],
    },
    {
      slug: "ai-volwassenheid",
      title: "AI-volwassenheid",
      promise: "Je weet waar je staat en wat de volgende stap is.",
      lessons: [
        { slug: "verkennen-adopteren-integreren-opschalen", scene: "vier-fasen-volwassenheid", version: 2, title: "Verkennen, adopteren, integreren, opschalen", kind: "explain", minutes: 14, summary: "Vier fasen, met per fase wat typisch is en wat de valkuil is." },
        { slug: "doe-de-volwassenheidsmeting", scene: "doe-de-volwassenheidsmeting", version: 2, title: "Doe de volwassenheidsmeting", kind: "exercise", minutes: 25, summary: "Twintig vragen, eerlijk beantwoord. Het resultaat bepaalt je roadmap." },
      ],
      quiz: [
        { id: "c9m2q1", kind: "scenario", prompt: "Drie collega's gebruiken AI dagelijks, de rest niet, er zijn geen afspraken. Welke fase?", options: [{ id: "a", text: "Integreren" }, { id: "b", text: "Verkennen: individueel gebruik zonder structuur", correct: true }, { id: "c", text: "Opschalen" }], explanation: "Intensief gebruik door enkelen is nog geen adoptie. De stap naar adopteren is: afspraken, goedgekeurde tools en gedeelde werkwijzen." },
      ],
    },
    {
      slug: "governance",
      title: "AI-governance",
      promise: "Je hebt regels die medewerkers begrijpen en gebruiken.",
      lessons: [
        { slug: "eigenaarschap-goedgekeurde-tools-gegevensomgang-controle-risiconiveaus", scene: "governance-vijf-onderdelen", version: 2, sources: [{ title: "Europese Commissie, AI Act: regulatory framework (toepassingskalender)", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", accessed: "2026-11-30", note: "voorbeelden van hoog risico: cv-sorteersoftware, kredietscore, examens beoordelen; na de AI-omnibus (in werking 27 juli 2026) hoog risico vanaf 2 december 2027 (bijlage III) en 2 augustus 2028 (bijlage I); transparantieregels vanaf augustus 2026" }, { title: "AI Act Service Desk (Europese Commissie), artikel 26: plichten van gebruiksverantwoordelijken bij AI met hoog risico", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26", accessed: "2026-11-30", note: "gebruik volgens de instructies; menselijk toezicht door mensen met de nodige bekwaamheid, opleiding en bevoegdheid; logs minstens zes maanden bewaren; werknemers vooraf informeren; betrokkenen informeren bij besluiten over hen" }], title: "Eigenaarschap, goedgekeurde tools, gegevensomgang, controle, risiconiveaus", kind: "explain", minutes: 18, summary: "Vijf onderdelen van een AI-beleid op één A4: AI-governance voor een klein bedrijf. Geen juridisch document, een werkafspraak." },
        { slug: "schrijf-je-ai-beleid", scene: "schrijf-je-ai-beleid", version: 2, sources: [{ title: "Europese Commissie, AI Act: regulatory framework (toepassingskalender)", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", accessed: "2026-11-30", note: "voorbeelden van hoog risico: cv-sorteersoftware, kredietscore, examens beoordelen; na de AI-omnibus (in werking 27 juli 2026) hoog risico vanaf 2 december 2027 (bijlage III) en 2 augustus 2028 (bijlage I); transparantieregels vanaf augustus 2026" }], title: "Schrijf je AI-beleid", kind: "exercise", minutes: 40, summary: "Vul het sjabloon in, laat het door twee collega's lezen en pas aan tot ze het snappen." },
      ],
      quiz: [
        { id: "c9m3q1", kind: "single", prompt: "Wat is het doel van risiconiveaus in een AI-beleid?", options: [{ id: "a", text: "Alles verbieden" }, { id: "b", text: "Per soort use case (de taak waarvoor je AI inzet) bepalen hoeveel controle nodig is, zodat laag risico vrij kan en hoog risico bewaakt wordt", correct: true }, { id: "c", text: "Juridische dekking" }], explanation: "Eén regel voor alles werkt niet: te streng voor herschrijven, te los voor klantgegevens. Risiconiveaus maken beleid werkbaar." },
      ],
    },
    {
      slug: "privacy-en-beveiliging",
      title: "Privacy en beveiliging",
      promise: "Je kent de Europese context goed genoeg om de juiste vragen te stellen.",
      lessons: [
        { slug: "persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers", scene: "drie-soorten-gegevens", version: 2, sources: [{ title: "Europese Commissie, AI Act: regulatory framework (toepassingskalender)", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", accessed: "2026-11-25", note: "verboden praktijken sinds 2 februari 2025; GPAI sinds 2 augustus 2025; verordening van toepassing sinds 2 augustus 2026 met uitzonderingen; na de AI-omnibus (Verordening (EU) 2026/1744, in werking 27 juli 2026) hoog-risico vanaf 2 december 2027 (bijlage III) en 2 augustus 2028 (bijlage I); artikel 4 vraagt maatregelen voor AI-geletterdheid" }, { title: "AVG artikel 28 (verwerker) en artikel 33 (melding datalek, 72 uur), EUR-Lex 32016R0679", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", accessed: "2026-11-19", note: "verwerkersovereenkomst verplicht; melding binnen 72 uur" }, { title: "Autoriteit Persoonsgegevens, AVG-richtlijnen voor generatieve AI", url: "https://www.autoriteitpersoonsgegevens.nl/actueel/ap-helpt-ontwikkelaars-en-organisaties-met-nieuwe-avg-richtlijnen-voor-generatieve-ai", accessed: "2026-11-25", note: "handreiking en hulpmiddel van de AP voor organisaties die generatieve AI ontwikkelen of inzetten, in lijn met de AVG" }, { title: "Europese Commissie, AI literacy: questions & answers", url: "https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers", accessed: "2026-11-25", note: "na de AI-omnibus: organisaties nemen maatregelen om AI-geletterdheid te ondersteunen, passend bij rol en context; geen vereist niveau en geen verplicht certificaat" }, { title: "OpenAI, How your data is used to improve model performance", url: "https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/", accessed: "2026-11-19", note: "consumentenaccounts: training standaard aan, uit te zetten; zakelijk: standaard uit" }, { title: "Anthropic, Is my data used for model training?", url: "https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training", accessed: "2026-11-25", note: "consumentenversie: sinds de voorwaardenwijziging van augustus 2025 kiest elke gebruiker zelf of gesprekken voor training worden gebruikt; bewaartermijn vijf jaar bij toestemming, anders dertig dagen; zakelijke versies standaard niet" }, { title: "Autoriteit Persoonsgegevens, Data protection impact assessment (DPIA)", url: "https://www.autoriteitpersoonsgegevens.nl/nl/zelf-doen/data-protection-impact-assessment-dpia", accessed: "2026-11-30", note: "DPIA verplicht bij waarschijnlijk hoog privacyrisico; twee of meer van negen criteria betekent in de regel verplicht, ook bij pilots en tests; uitvoeren vóór de verwerking start" }, { title: "Autoriteit Persoonsgegevens, Verwerkers", url: "https://autoriteitpersoonsgegevens.nl/nl/onderwerpen/algemene-informatie-avg/verwerkers", accessed: "2026-11-30", note: "verantwoordelijke en verwerker sluiten samen een verwerkersovereenkomst; zonder overeenkomst zijn beide in overtreding; verwerker werkt alleen op schriftelijke instructie en schakelt geen subverwerker in zonder toestemming" }, { title: "AI Act Service Desk (Europese Commissie), artikel 50: transparantie", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50", accessed: "2026-11-30", note: "aanbieders zorgen dat mensen weten dat ze met een AI-systeem praten, tenzij dat duidelijk is; gebruiksverantwoordelijken maken deepfakes en AI-tekst over zaken van algemeen belang herkenbaar (uitzondering bij menselijke redactie); van toepassing sinds 2 augustus 2026" }], title: "Persoonsgegevens, bedrijfsvertrouwelijke data en verwerkers", kind: "explain", minutes: 18, summary: "AVG-basis en de AI-verordening (in het Engels de AI Act) op educatief niveau. Wat je zelf kunt regelen en wanneer je advies inwint. Geen juridisch advies." },
        { slug: "bewaartermijnen-en-rechten", scene: "bewaartermijnen-en-rechten", version: 2, sources: [{ title: "AVG (Verordening (EU) 2016/679), EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", accessed: "2026-11-30", note: "artikel 5 lid 1 onder e (opslagbeperking), artikelen 15 tot en met 21 (rechten van betrokkenen), artikel 33 (melding datalek binnen 72 uur na ontdekking, tenzij geen risico waarschijnlijk)" }, { title: "Autoriteit Persoonsgegevens, verkennend onderzoek naar verwerkersovereenkomsten", url: "https://www.autoriteitpersoonsgegevens.nl/uploads/imported/onderzoek_verwerkersovereenkomsten.pdf", accessed: "2026-11-30", note: "onderzoek bij 31 private organisaties: niet elke overeenkomst regelt subverwerkers; meldtermijnen voor datalekken liepen uiteen van 'onverwijld' tot 72 uur" }], title: "Bewaartermijnen en rechten", kind: "read", minutes: 12, summary: "Hoe lang gegevens in AI-tools blijven, wie erbij kan, en de twaalf vragen die je een leverancier stelt." },
      ],
      quiz: [
        { id: "c9m4q1", kind: "scenario", prompt: "Een leverancier zegt 'wij zijn AVG-compliant'. Wat vraag je?", options: [{ id: "a", text: "Niets, dat is genoeg" }, { id: "b", text: "Verwerkersovereenkomst, gegevenslocatie, gebruik voor training, bewaartermijn, subverwerkers", correct: true }, { id: "c", text: "Of ze een certificaat hebben" }], explanation: "'Compliant' is een claim. De vragen maken hem controleerbaar. Dit is geen wantrouwen maar zorgvuldigheid." },
      ],
    },
    {
      slug: "mensen-en-ai",
      title: "Mensen en AI",
      promise: "Je team werkt mét AI, niet ernaast of ertegen.",
      lessons: [
        { slug: "aanvulling-controle-vaardigheden-verandering", scene: "mensen-en-ai-vier-thema", version: 2, sources: [{ title: "AI Act Service Desk (Europese Commissie), artikel 4: AI-geletterdheid", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4", accessed: "2026-11-30", note: "tekst zoals gewijzigd door de AI-omnibus (Verordening (EU) 2026/1744): aanbieders en gebruiksverantwoordelijken nemen maatregelen om AI-geletterdheid te ondersteunen, passend bij kennis, ervaring, opleiding en context; geen plicht een bepaald niveau te garanderen; Commissie en lidstaten ondersteunen in het bijzonder het mkb" }, { title: "AI Act Service Desk (Europese Commissie), artikel 14: menselijk toezicht", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14", accessed: "2026-11-30", note: "wie toezicht houdt op AI met hoog risico, moet de grenzen van het systeem begrijpen, zich bewust blijven van automation bias, de uitkomst kunnen negeren of terugdraaien en het systeem kunnen stoppen" }], title: "Aanvulling, controle, vaardigheden, verandering", kind: "explain", minutes: 16, summary: "AI als versterking van mensen, controle als vast onderdeel van het werk (human-in-the-loop), en change management: hoe je weerstand serieus neemt." },
        { slug: "een-leerplan-voor-je-team", scene: "een-leerplan-voor-je-team", version: 2, sources: [{ title: "AI Act Service Desk (Europese Commissie), artikel 4: AI-geletterdheid", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4", accessed: "2026-11-30", note: "tekst zoals gewijzigd door de AI-omnibus (Verordening (EU) 2026/1744): aanbieders en gebruiksverantwoordelijken nemen maatregelen om AI-geletterdheid te ondersteunen, passend bij kennis, ervaring, opleiding en context; geen plicht een bepaald niveau te garanderen; Commissie en lidstaten ondersteunen in het bijzonder het mkb" }], title: "Een leerplan voor je team", kind: "exercise", minutes: 30, summary: "Per rol: wat moet iemand kunnen, welke cursus past, en wanneer." },
      ],
      quiz: [
        { id: "c9m5q1", kind: "single", prompt: "Een medewerker weigert AI te gebruiken uit angst voor zijn baan. Wat is de beste reactie?", options: [{ id: "a", text: "Verplichten" }, { id: "b", text: "Het gesprek aangaan, laten zien welk werk vervalt en welk werk belangrijker wordt, en beginnen met iets kleins", correct: true }, { id: "c", text: "Negeren" }], explanation: "Weerstand is informatie. Verplichting zonder gesprek levert sabotage of stiekem gebruik op. Change management, mensen begeleiden bij een verandering, is onderdeel van de strategie, niet een bijzaak." },
      ],
    },
    {
      slug: "roi",
      title: "ROI",
      promise: "Je kunt onderbouwen wat het oplevert, zonder luchtkastelen.",
      lessons: [
        { slug: "tijd-omzet-vermeden-kosten-kwaliteit-risico", scene: "roi-vijf-bronnen", version: 2, title: "Tijd, omzet, vermeden kosten, kwaliteit, risico", kind: "explain", minutes: 16, summary: "Vijf soorten opbrengst, hoe je elk meet, en waarom je nooit alleen op tijdwinst rekent." },
        { slug: "reken-je-eerste-use-case-door", scene: "reken-je-eerste-use-case-door", version: 2, title: "Reken je eerste use case door", kind: "exercise", minutes: 30, summary: "Je eerste use case als business case: nulmeting, kosten, opbrengst per categorie, en de aannames eerlijk erbij." },
      ],
      quiz: [
        { id: "c9m6q1", kind: "scenario", prompt: "'Het scheelt elke medewerker een uur per dag.' Wat ontbreekt aan deze ROI-claim?", options: [{ id: "a", text: "Niets" }, { id: "b", text: "Een nulmeting, een meting erna, en wat er met dat uur gebeurt", correct: true }, { id: "c", text: "Een percentage" }], explanation: "Tijdwinst is pas waarde als die ergens naartoe gaat. Zonder meting is het een gevoel, zonder bestemming is het een pauze." },
      ],
    },
    {
      slug: "ai-roadmap",
      title: "AI-roadmap",
      promise: "Je hebt een plan voor 90 dagen dat je maandag kunt starten.",
      lessons: [
        { slug: "nu-volgende-later", scene: "roadmap-nu-volgende-later", version: 2, title: "Nu, Volgende, Later", kind: "explain", minutes: 14, summary: "Drie horizonten, met per horizon wat erin hoort en wat je eruit laat." },
        { slug: "eindproject-human-ahead-ai-roadmap", scene: "eindproject-human-ahead-ai-roadmap", version: 2, title: "Eindproject: Mijn AI-roadmap", kind: "project", minutes: 60, summary: "Volwassenheid, beleid, leerplan, ROI-berekening en roadmap in één document voor je MT (managementteam) of voor jezelf." },
      ],
      quiz: [
        { id: "c9m7q1", kind: "reflection", prompt: "Wat staat er bij 'Nu' in jouw roadmap, en wie is de eigenaar?", explanation: "Eén item, één eigenaar, één datum. Meer is geen roadmap maar een wensenlijst." },
      ],
    },
  ],
  resources: [
    { title: "Toepassingenregister", kind: "template", description: "Wat wordt er gebruikt, door wie, met welke gegevens.", purpose: "Breng in kaart welke AI-tools je team echt gebruikt, waarvoor en met welke gegevens.", file: "toepassingenregister.md" },
    { title: "Volwassenheidsmeting (20 vragen)", kind: "workbook", description: "Zelftest die laat zien in welke fase je zit.", purpose: "Zie met twintig vragen in welke fase je bedrijf zit, wat je zwakste punt is en wat je eerste stap wordt.", file: "volwassenheidsmeting.md" },
    { title: "AI-beleid op één A4", kind: "template", description: "Eigenaarschap, tools, gegevens, controle, risiconiveaus.", purpose: "Maak op één A4 afspraken over tools, gegevens en controle die iedereen in je team begrijpt.", file: "ai-beleid-sjabloon.md" },
    { title: "Twaalf leveranciersvragen", kind: "checklist", description: "Wat je vraagt vóór je tekent.", purpose: "Stel deze vragen aan een AI-leverancier vóór je tekent, zodat je weet wat er met je gegevens gebeurt.", file: "leveranciersvragen.md" },
    { title: "ROI-rekenblad", kind: "template", description: "Vijf categorieën, nulmeting, aannames.", purpose: "Bereken wat één AI-toepassing echt oplevert, met alle kosten en aannames erbij.", file: "roi-rekenblad.md" },
    { title: "Roadmap Nu/Volgende/Later", kind: "canvas", description: "Het canvas voor het eindproject.", purpose: "Maak je AI-roadmap: maximaal drie dingen nu, vijf tot zeven daarna, en de rest bewust later.", file: "roadmap-canvas.md" },
    { title: "Leerplan per rol", kind: "template", description: "Per rol: gebruik en risico, niveau, vaardigheden, planning, beoordeling en registratie. Met een spreadsheet voor planning en registratie.", purpose: "Leg per rol vast wat iemand met AI moet kunnen, hoe hij het leert en hoe je beoordeelt dat hij AI verantwoord gebruikt.", file: "leerplan-per-rol.md", sheet: true },
  ],
  finalProject: {
    title: "Mijn AI-roadmap",
    description: "Een realistische roadmap voor 90 dagen, met afspraken, privacy, een leerplan en een onderbouwde ROI.",
    deliverables: ["Volwassenheidsmeting", "AI-beleid op één A4", "Leerplan per rol", "ROI-berekening voor de eerste toepassing", "Nu/Volgende/Later-roadmap"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
