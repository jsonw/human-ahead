import { buildScene } from "../patterns";

/**
 * Scènes voor de lessen van deze cursus die nog geen scène hadden (visual-first, golf 1–5).
 * Elke export eindigt op `Scene` en is gebouwd met `buildScene`; het register leest alle exports.
 * Elke zin in `body` komt uit de les; het bedrijfsvoorbeeld zit in de `sub`-labels en de callouts.
 */

/** Module 1 · Het proces uittekenen (oefening): de bouwstappen van de procestekening. */
export const hetProcesUittekenenScene = buildScene({
  id: "het-proces-uittekenen",
  title: "Het proces uittekenen",
  objective: "Van vier stappen naar twintig handelingen: zie waar de tijd weglekt, welke stap een beslissing is en wat je als eerste automatiseert.",
  outcomes: [
    "Een procestekening van één echt proces, tot op de klik, met per handeling wie, hoe lang, welk systeem en wat er misgaat.",
    "Drie soorten handelingen: overdracht (automatiseer), beslissing (regel of AI-stap met controle), mens-moment (laat staan).",
    "De drie overdrachten die de meeste tijd kosten, als kandidaat voor je eerste automatisering.",
  ],
  objects: [
    { id: "uitvoerder", kind: "employee", label: "Uitvoerder", sub: "kantoormedewerker Van Dijk", at: [-7, 7] },
    { id: "handelingen", kind: "chunks", label: "Handelingen", sub: "23 regels, tot op de klik", at: [-2.5, 2.5] },
    { id: "overdracht", kind: "package", label: "O: overdracht", sub: "16 regels, ruim zes minuten", at: [-2.3, -6.3] },
    { id: "blokken", kind: "workflow", label: "Zes blokken", sub: "drie O-kandidaten", at: [4.8, -9.2] },
    { id: "beslissing", kind: "decision", label: "B: beslissing", sub: "welke monteur, hoe urgent", at: [2, -2] },
    { id: "mensmoment", kind: "user", label: "M: mens-moment", sub: "klant bellen bij een lekkage", at: [6.3, 2.3] },
    { id: "uitzondering", kind: "warning", label: "Uitzonderingen", sub: "klant stuurt geen adres", at: [1.8, 6.8] },
  ],
  steps: [
    {
      id: "dieper",
      title: "Een laag dieper dan zes blokken",
      badge: "idee",
      body: [
        "De zes blokken uit de vorige les zijn de architectuur. Deze oefening gaat een laag dieper: naar de losse handelingen die een mens nu uitvoert. Pas op dat niveau zie je waar de tijd weglekt, welke stap eigenlijk een beslissing is, en of automatiseren überhaupt het antwoord is.",
        "Kies een proces dat minstens wekelijks terugkomt, meer dan tien minuten handwerk per keer kost, en iemand die het nu doet. Is dat meer dan één persoon, kies er één.",
      ],
      show: ["uitvoerder", "handelingen"],
    },
    {
      id: "noteren",
      title: "Doe het één keer en noteer elke handeling",
      badge: "techniek",
      body: [
        "Een handeling is iets dat je in één systeem doet zonder te wisselen: 'open de mail', 'kopieer het e-mailadres', 'open het CRM'. 'Zet de lead in het CRM' is geen handeling; dat zijn er zes. Tel je de echte handelingen, dan zijn het er vaak twintig tot dertig.",
        "Noteer per handeling drie dingen: het systeem (mail, CRM, spreadsheet, agenda, hoofd), de geschatte tijd in seconden, en of het een beslissing is of een overdracht.",
      ],
      callout: { title: "Handelingen die in het hoofd gebeuren", body: "Regels waar het systeem 'hoofd' is, zijn je logica-blokken. Schrijf erbij op grond van welke informatie die beoordeling wordt gemaakt. Kan de uitvoerder het niet uitleggen, dan kun jij het niet automatiseren." },
      flow: [["uitvoerder", "handelingen", "data"]],
      state: { handelingen: "ok" },
    },
    {
      id: "letters",
      title: "Markeer O, B en M",
      badge: "techniek",
      body: [
        "O voor overdracht: kopiëren, plakken, overtypen, doorsturen. Hier levert automatisering het meest op, met het minste risico. B voor beslissing: beoordelen, kiezen, inschatten. Hier komt eventueel een AI-stap of een vaste regel, met de controle die erbij hoort. M voor mens-moment: iets wat je bewust bij een mens wilt houden.",
        "Tel de seconden per letter op. In de meeste processen zit zestig tot tachtig procent van de tijd in de O-regels. Dat is je businesscase.",
      ],
      flow: [["handelingen", "overdracht", "data"], ["handelingen", "beslissing", "data"], ["handelingen", "mensmoment", "data"]],
      state: { overdracht: "ok", beslissing: "ok", mensmoment: "ok" },
      metrics: [{ id: "tijd-o", label: "Tijd in O-regels", value: "meestal 60 tot 80 procent" }],
    },
    {
      id: "uitzonderingen",
      title: "Teken de uitzonderingen erbij",
      badge: "probleem",
      body: [
        "Vraag per handeling: wat gebeurt er als dit niet lukt of niet klopt? Het e-mailadres ontbreekt. De klant staat al in het CRM. De aanvraag is eigenlijk spam. Zet elke uitzondering als zijtak naast de handeling waar hij ontstaat.",
        "Vaak is het antwoord 'dan laat ik het liggen tot morgen'. Dat zijn precies de plekken waar een automatisering stilletjes stukgaat. Minder dan vijf uitzonderingen? Dan heb je niet goed genoeg gekeken.",
      ],
      flow: [{ from: "uitzondering", to: "handelingen", kind: "dependency" }],
      state: { uitzondering: "warn" },
    },
    {
      id: "blokken",
      title: "Zes blokken en drie kandidaten",
      badge: "techniek",
      body: [
        "Vul de zes blokken nu vanuit de losse handelingen. De trigger is de eerste regel. De logica zijn de B-regels. De acties zijn de O-regels, gebundeld per systeem. De uitzonderingen zijn je zijtakken.",
        "Kies tot slot de drie handelingen met de letter O die samen de meeste seconden kosten. Niet het hele proces: deze drie.",
      ],
      flow: [{ from: "overdracht", to: "blokken", kind: "dependency" }, { from: "beslissing", to: "blokken", kind: "dependency" }],
      state: { blokken: "ok", uitzondering: "ok" },
      highlight: ["overdracht"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: storingsmelding verwerken",
      badge: "voorbeeld",
      body: [
        "Op het oog vier stappen. Op de klik: 23 handelingen, waarvan 16 overdrachten, 4 beslissingen en 3 mens-momenten. Zeven uitzonderingen, waarvan 'klant stuurt geen adres' en 'klant mailt twee keer' het vaakst.",
        "De 16 overdrachten kostten samen ruim zes minuten per melding, bij vijftien meldingen per week. Dat werd de eerste automatisering. De beslissingen en de belmomenten bleven bij haar.",
      ],
      callout: { title: "Wat je bewaart", body: "De tekening is je nulmeting: zoveel handelingen, zoveel seconden, zo vaak per week. Bewaar hem met de datum en de naam van de uitvoerder." },
      state: { overdracht: "ok", uitvoerder: "ok", beslissing: "idle", mensmoment: "idle" },
      highlight: ["overdracht"],
      metrics: [
        { id: "handelingen", label: "Handelingen", value: "23 (16 O, 4 B, 3 M)" },
        { id: "tijd-o", label: "Overdrachten", value: "ruim 6 minuten per melding" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je tekening is af. Wat kies je als eerste automatisering?"],
      choice: {
        prompt: "Waar begin je met automatiseren?",
        options: [
          { id: "drie-o", label: "De drie O-handelingen die samen de meeste seconden kosten", correct: true, note: "Overdrachten leveren het meest op met het minste risico. Begin met die drie, niet met het hele proces.", highlight: ["overdracht"], state: { overdracht: "ok" } },
          { id: "alles", label: "Het hele proces in één keer", correct: false, note: "Begin met de drie overdrachten die de meeste tijd kosten, niet met het hele proces. Beslissingen en mens-momenten vragen een regel, een controle of een mens.", state: { blokken: "warn" } },
          { id: "beslissing", label: "De B-regels, daar zit het denkwerk", correct: false, note: "Bij een beslissing hoort een regel of een AI-stap met controle. De tijd en het laagste risico zitten in de overdrachten.", state: { beslissing: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een proces van 'vier stappen' bestaat op de klik uit twintig tot dertig handelingen. Drie soorten: overdracht (automatiseer), beslissing (regel of AI-stap met controle), mens-moment (laat staan). Uitzonderingen teken je erbij op de plek waar ze ontstaan. Begin met de drie overdrachten die de meeste tijd kosten."],
      flow: "all",
      state: { uitvoerder: "ok", handelingen: "ok", overdracht: "ok", beslissing: "idle", mensmoment: "idle", uitzondering: "ok", blokken: "ok" },
    },
  ],
});

/** Module 1 · Wanneer je juist niet automatiseert: drie stopsignalen en wat je dan doet. */
export const wanneerJeJuistNietAutomatiseertScene = buildScene({
  id: "wanneer-je-juist-niet-automatiseert",
  title: "Drie stopsignalen",
  objective: "Drie vragen die een proces moet passeren voordat het een workflow verdient, en wat je doet als het er één niet haalt.",
  outcomes: [
    "De drie stopsignalen die zeggen dat je dit proces niet moet automatiseren.",
    "Wat je in plaats daarvan doet: checklist, afspraak, of een mens.",
    "Hoe je een nee opschrijft zodat je er over een half jaar nog iets aan hebt.",
  ],
  objects: [
    { id: "proces", kind: "workflow", label: "Proces", sub: "offertes van Studio Noord" },
    { id: "volume", kind: "calendar", label: "Volume", sub: "twee tot drie per maand" },
    { id: "variatie", kind: "decision", label: "Uitzonderingen", sub: "elke offerte anders opgebouwd" },
    { id: "foutkosten", kind: "warning", label: "Foutkosten", sub: "een prijsfout ligt bij de klant" },
    { id: "alternatief", kind: "eval", label: "Sjabloon of checklist", sub: "offertesjabloon met vaste blokken" },
    { id: "mens", kind: "approval", label: "Mens vóór de stap", sub: "Sam prijst zelf" },
    { id: "oordeel", kind: "document", label: "Oordeel", sub: "met datum en reden" },
  ],
  perRow: 4,
  steps: [
    {
      id: "drie",
      title: "Herhaling, voorspelbaarheid, goedkope fout",
      badge: "idee",
      body: [
        "Automatisering loont bij herhaling en voorspelbaarheid, en bij een fout die goedkoop is. Valt een van de drie weg, dan is de bouwtijd, het onderhoud en het risico meestal meer dan de winst. Dat zijn de drie stopsignalen.",
        "Een goede automatiseerder zegt vaker nee dan ja. Eén signaal is genoeg om te stoppen of eerst iets anders te doen.",
      ],
      show: ["proces", "volume", "variatie", "foutkosten"],
    },
    {
      id: "volume",
      title: "Signaal 1: te weinig volume",
      badge: "techniek",
      body: [
        "Reken het uit met je procestekening: handelingen × seconden × keren per week. Een proces dat twintig minuten per maand kost en een dag bouwen plus een uur onderhoud per kwartaal vraagt, heeft een terugverdientijd van jaren.",
        "Vuistregel: automatiseer pas wat je minstens wekelijks doet, of wat per keer een uur of meer kost.",
      ],
      flow: [{ from: "volume", to: "proces", kind: "dependency" }],
      state: { volume: "warn" },
      highlight: ["volume"],
    },
    {
      id: "variatie",
      title: "Signaal 2: te veel uitzonderingen",
      badge: "techniek",
      body: [
        "Vond je bij het uittekenen meer uitzonderingen dan handelingen, dan is het geen proces maar een reeks losse gevallen die op elkaar lijken. Een workflow die voor elk geval een zijtak nodig heeft, wordt onhoudbaar: elke nieuwe situatie is een wijziging in de bouw.",
        "Het signaal: de uitvoerder zegt 'dat hangt ervan af' bij meer dan de helft van de stappen.",
      ],
      flow: [{ from: "variatie", to: "proces", kind: "dependency" }],
      state: { variatie: "warn" },
      highlight: ["variatie"],
    },
    {
      id: "foutkosten",
      title: "Signaal 3: te hoge foutkosten",
      badge: "probleem",
      body: [
        "Wat gebeurt er als de automatisering één keer verkeerd gaat, en wie merkt het als eerste? Is het antwoord 'de klant', 'de boekhouding' of 'de belastingdienst', dan is de winst het risico niet waard, tenzij er een mens vóór de onomkeerbare stap zit.",
        "Dat is geen nee, maar een nee tegen het volledig automatiseren. Verzenden, betalen, publiceren, verwijderen: altijd met een mens ervoor.",
      ],
      callout: { title: "Een vierde signaal dat vaak meespeelt", body: "Een proces dat je nu slecht doet, wordt door automatisering sneller slecht. Automatiseren bevriest een proces. Bevries alleen wat goed is." },
      flow: [{ from: "foutkosten", to: "proces", kind: "dependency" }, { from: "foutkosten", to: "mens", kind: "arrow" }],
      state: { foutkosten: "error", mens: "ok" },
    },
    {
      id: "anders",
      title: "Een nee is een ja tegen iets anders",
      badge: "techniek",
      body: [
        "Checklist: voor weinig volume of veel variatie, een kwartier werk en geen onderhoud. Sjabloon: als de tijd vooral in schrijven zit. Afspraak: als informatie op de verkeerde plek binnenkomt. Deelautomatisering: alleen de overdrachten, de beslissingen en het verzenden bij een mens.",
        "Later: schrijf op waarom het nu niet kan en wanneer je opnieuw kijkt. Over een half jaar is het antwoord soms anders.",
      ],
      flow: [{ from: "volume", to: "alternatief", kind: "arrow" }, { from: "variatie", to: "alternatief", kind: "arrow" }, { from: "alternatief", to: "oordeel", kind: "arrow" }, { from: "mens", to: "oordeel", kind: "arrow" }],
      state: { alternatief: "ok", oordeel: "ok" },
    },
    {
      id: "studio-noord",
      title: "Studio Noord: drie signalen tegelijk",
      badge: "voorbeeld",
      body: [
        "Sam wilde het opstellen van offertes automatiseren. Studio Noord maakt twee tot drie offertes per maand, elke offerte is anders opgebouwd en een fout in een prijs ligt direct bij de klant. Drie signalen tegelijk.",
        "Het antwoord werd een offertesjabloon met vaste blokken en een AI-assistent die uit de intakenotities een conceptopsomming van ruimtes en wensen maakt. Sam zet die zelf in het sjabloon en prijst zelf. Geen workflow, geen risico.",
      ],
      callout: { title: "Het patroon", body: "De tijd zat niet in het proces, maar in één handeling erbinnen: notities omzetten in een gestructureerde lijst. Die handeling is wél geschikt voor een AI-stap. De rest niet." },
      state: { volume: "warn", variatie: "warn", foutkosten: "error", alternatief: "ok", mens: "ok" },
      highlight: ["alternatief"],
      metrics: [{ id: "winst", label: "Winst", value: "dertig minuten korter per offerte" }],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een proces heeft hoog volume en weinig uitzonderingen, maar een fout bereikt direct de klant. Automatiseren?"],
      choice: {
        prompt: "Hoog volume, voorspelbaar, dure fout. Wat doe je?",
        options: [
          { id: "deels", label: "Ja, als deelautomatisering: een mens vóór de stap die de klant raakt", correct: true, note: "Hoge foutkosten betekenen zelden een volledig nee. De overdrachten automatisch, met een menselijke goedkeuring vóór de stap die de klant raakt.", highlight: ["mens"], state: { mens: "ok" } },
          { id: "nee", label: "Nee, helemaal niet automatiseren", correct: false, note: "Volume en voorspelbaarheid zijn er. Hoge foutkosten zijn een nee tegen het volledig automatiseren, niet tegen de overdrachten.", state: { volume: "ok", variatie: "ok" } },
          { id: "volledig", label: "Ja, volledig: het volume is hoog genoeg", correct: false, note: "Als de klant de fout als eerste merkt, is de winst het risico niet waard zonder een mens vóór de onomkeerbare stap.", state: { foutkosten: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie stopsignalen: te weinig volume, te veel uitzonderingen, te hoge foutkosten. Eén is genoeg om te stoppen of anders te kiezen. Hoge foutkosten betekenen een mens vóór de onomkeerbare stap. Een nee tegen automatiseren is een ja tegen een checklist, sjabloon, afspraak of deelautomatisering. Schrijf elk oordeel op met datum en reden."],
      flow: "all",
      state: { proces: "ok", volume: "idle", variatie: "idle", foutkosten: "idle", alternatief: "ok", mens: "ok", oordeel: "ok" },
    },
  ],
});

/** Module 2 · Je eerste workflow in tien minuten (quick-win): formulier naar chatbericht. */
export const jeEersteWorkflowInTienMinutenScene = buildScene({
  id: "je-eerste-workflow-in-tien-minuten",
  title: "Formulier naar chatbericht",
  objective: "Iets gebeurt in systeem A, systeem B doet daarop iets: één trigger, één actie, en de velden die ertussen stromen.",
  outcomes: [
    "Een werkende workflow: een formulierinzending wordt binnen een paar seconden een bericht in een chatkanaal.",
    "Gegevens uit de trigger zijn velden die je in de actie gebruikt; veldnamen zijn de meest voorkomende fout.",
    "Testen in een testkanaal, met een account met beperkte rechten, en wisselen naar het productieadres.",
  ],
  objects: [
    { id: "jij", kind: "user", label: "Jij", sub: "vult in met 'test 1'" },
    { id: "formulier", kind: "trigger", label: "Formulier", sub: "trigger met een eigen adres" },
    { id: "velden", kind: "package", label: "Input", sub: "naam, e-mail, bericht" },
    { id: "chat", kind: "chat", label: "Testkanaal", sub: "automatisering-test" },
    { id: "account", kind: "api-key", label: "Beperkt account", sub: "mag alleen berichten plaatsen" },
  ],
  steps: [
    {
      id: "a-naar-b",
      title: "Iets gebeurt in A, B doet iets",
      badge: "idee",
      body: ["Alles wat je hierna in deze cursus bouwt, is een variant op wat je nu in tien minuten doet: iets gebeurt in systeem A, en systeem B doet daarop iets. Vandaag: een formulier wordt ingevuld, en er verschijnt een bericht in je teamchat. Geen AI, geen logica. Eén trigger, één actie."],
      show: ["formulier", "chat"],
    },
    {
      id: "trigger",
      title: "Stap 1: de trigger is een formulier",
      badge: "techniek",
      body: [
        "Maak een lege workflow en voeg als eerste blok de ingebouwde formulier-trigger toe, met drie velden: naam, e-mail, bericht. Open het testadres en vul het in met herkenbare testgegevens.",
        "Terug in de editor zie je de inzending binnenkomen als een set velden. Dit is je input. Kijk goed hoe de veldnamen heten; die gebruik je zo.",
      ],
      flow: [["jij", "formulier", "request"], ["formulier", "velden", "data"]],
      state: { formulier: "ok", velden: "ok" },
    },
    {
      id: "actie",
      title: "Stap 2: de actie is een chatbericht",
      badge: "techniek",
      body: [
        "Maak een testkanaal; nooit direct in een kanaal waar collega's werken. Geef toestemming met een account dat alleen berichten mag plaatsen, niet je beheerdersaccount.",
        "Schrijf de berichttekst en kies daarin de velden uit de trigger. Dat is het hele idee: gegevens uit blok één stromen naar blok twee.",
      ],
      flow: [{ from: "account", to: "chat", kind: "dependency" }, ["velden", "chat", "data"]],
      state: { account: "ok", chat: "ok" },
    },
    {
      id: "live",
      title: "Stap 3: test, zet aan, test opnieuw",
      badge: "techniek",
      body: [
        "Voer de workflow één keer uit in testmodus. Staat het bericht er, met de juiste velden op de juiste plek? Zo niet: negen van de tien keer is een veldnaam net anders.",
        "Zet de workflow aan en gebruik vanaf nu het productieadres van het formulier. Vul het nog één keer in. Het bericht moet verschijnen zonder dat jij in de editor iets doet.",
      ],
      flow: [["jij", "formulier", "request"], ["formulier", "velden", "data"], ["velden", "chat", "data"]],
      state: { chat: "ok", jij: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Het bericht komt binnen in het testkanaal, maar de naam staat er niet in. Waar kijk je eerst?"],
      choice: {
        prompt: "Naam ontbreekt in het bericht. Waar zoek je?",
        options: [
          { id: "veldnaam", label: "Bij de veldverwijzingen in de berichttekst", correct: true, note: "Negen van de tien keer is een veldnaam net anders. Kies de velden uit de echte inzending in de editor.", highlight: ["velden"], state: { velden: "ok" } },
          { id: "rechten", label: "Bij het account: geef het meer rechten", correct: false, note: "Het bericht kwam binnen, dus de koppeling werkt. Het account hoort alleen berichten te mogen plaatsen, niet meer.", state: { account: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Elke automatisering is een variant hierop: iets gebeurt in A, B doet iets. Gegevens uit de trigger zijn velden die je in de actie gebruikt. Test in een testkanaal, met een account met beperkte rechten, en wissel naar het productieadres als je activeert."],
      callout: { title: "Wat je net hebt geleerd zonder het te merken", body: "Een trigger die een webadres oplevert waar iets naartoe gestuurd kan worden: dat is een webhook. Een actie die met toestemming een bericht plaatst in een ander systeem: dat is een API-aanroep. In module 3 krijgen die twee een naam." },
      flow: "all",
      state: { jij: "ok", formulier: "ok", velden: "ok", chat: "ok", account: "ok" },
    },
  ],
});

/** Module 3 · API's: het loket. Endpoint, verzoek, antwoord, sleutel. */
export const apisHetLoketScene = buildScene({
  id: "apis-het-loket",
  title: "API: het loket",
  objective: "Een vraag in een afgesproken vorm, aan een afgesproken adres, met een bewijs dat je het mag: endpoint, verzoek, antwoord en sleutel.",
  outcomes: [
    "Wat een API is, met de vier woorden die in elke uitleg terugkomen: endpoint, verzoek, antwoord, sleutel.",
    "Hoe je een API-aanroep in je browser probeert, zonder code.",
    "Hoe je een API-koppeling in een workflow bouwt als er geen kant-en-klaar blokje is.",
  ],
  objects: [
    { id: "systeem", kind: "server", label: "Systeem", sub: "planningssoftware van Van Dijk", at: [-11.48, 7.42] },
    { id: "endpoint", kind: "api", label: "Endpoint", sub: "de balie voor één soort vraag", at: [-6.08, 2.02] },
    { id: "node", kind: "workflow", label: "HTTP-node", sub: "jouw workflow stelt de vraag", at: [0.0, -4.06] },
    { id: "kluis", kind: "vault", label: "Credential-opslag", sub: "versleuteld, apart", at: [6.75, -10.81] },
    { id: "sleutel", kind: "api-key", label: "Sleutel", sub: "alleen leesrechten", at: [12.83, -4.73] },
    { id: "antwoord", kind: "package", label: "Antwoord", sub: "JSON plus statuscode", at: [0.0, 8.1] },
    { id: "uitzondering", kind: "warning", label: "Niet 200", sub: "401 stop, 429 of 500 wacht", at: [-5.4, 13.5] },
  ],
  steps: [
    {
      id: "loket",
      title: "Het loket van een systeem",
      badge: "idee",
      body: [
        "Een API is het loket van een systeem voor andere systemen. Je stelt een vraag in een afgesproken vorm, aan een afgesproken adres, met een bewijs dat je dat mag. Het systeem geeft een antwoord in een afgesproken vorm terug.",
        "Mensen gebruiken het scherm; software gebruikt het loket. Wie het loket begrijpt, is niet meer afhankelijk van wat de platformleverancier toevallig heeft gebouwd.",
      ],
      show: ["node", "endpoint", "systeem"],
    },
    {
      id: "endpoint",
      title: "Endpoint: het adres van de balie",
      badge: "techniek",
      body: ["Een webadres dat één soort vraag beantwoordt, bijvoorbeeld 'geef mij de klant met dit e-mailadres' of 'maak een nieuwe taak aan'. Een systeem heeft meestal tientallen endpoints, één per soort vraag."],
      flow: [{ from: "endpoint", to: "systeem", kind: "dependency" }],
      state: { endpoint: "ok" },
      highlight: ["endpoint"],
    },
    {
      id: "verzoek",
      title: "Verzoek en antwoord",
      badge: "techniek",
      body: [
        "Het verzoek heeft een type (meestal GET om iets op te halen, POST om iets aan te maken), eventueel parameters en bij het aanmaken een inhoud. Je krijgt gestructureerde tekst (JSON) met velden terug, plus een statuscode.",
        "200 betekent gelukt, 401 dat je bewijs niet klopt, 404 dat het gevraagde niet bestaat, 429 dat je te vaak hebt gevraagd, en alles vanaf 500 dat het systeem zelf een probleem heeft.",
      ],
      callout: { title: "Probeer het in je browser", body: "Een browser doet niets anders dan GET-verzoeken sturen. Plak het adres van de open weer-API uit de les in je adresbalk: je krijgt geen webpagina maar een blok tekst met velden. Het deel tot het vraagteken is het endpoint, alles erna zijn de parameters." },
      flow: [{ from: "node", to: "endpoint", kind: "exchange", tone: "request" }, ["endpoint", "antwoord", "data"]],
      state: { antwoord: "ok" },
    },
    {
      id: "sleutel",
      title: "Sleutel: je bewijs",
      badge: "techniek",
      body: [
        "Een API-sleutel of token dat je in het systeem aanmaakt en bij elk verzoek meestuurt. De sleutel bepaalt wat je mag: alleen lezen, ook schrijven, ook verwijderen. Maak een sleutel die alleen mag wat de workflow nodig heeft.",
        "Bewaar hem in de credential-opslag van je platform en verwijs ernaar vanuit de HTTP-node. Nooit de sleutel als platte tekst in een veld plakken.",
      ],
      flow: [{ from: "sleutel", to: "kluis", kind: "dependency" }, { from: "node", to: "kluis", kind: "arrow" }],
      state: { sleutel: "ok", kluis: "ok" },
    },
    {
      id: "niet-200",
      title: "Ontwerp elk antwoord dat geen 200 is",
      badge: "probleem",
      body: ["Bij 401: stop en meld, de sleutel is verlopen of klopt niet. Bij 429 of 500: wacht en probeer opnieuw, een beperkt aantal keren. Dit is je uitzonderingsblok."],
      callout: { title: "Limieten", body: "Bijna elke API heeft een limiet op het aantal verzoeken per minuut of per dag. Een workflow die per lead drie keer het CRM bevraagt en 300 leads per uur verwerkt, krijgt 429 terug. Bouw hem zo dat hij netjes wacht in plaats van blijft hameren." },
      flow: [{ from: "antwoord", to: "uitzondering", kind: "arrow" }],
      state: { antwoord: "warn", uitzondering: "warn" },
    },
    {
      id: "van-dijk",
      title: "Van Dijk: eerst alleen lezen",
      badge: "voorbeeld",
      body: [
        "De planningssoftware van Van Dijk had geen koppeling in hun platform, wel een API. In de documentatie vond de kantoormedewerker twee endpoints: 'beschikbaarheid monteurs opvragen' (GET) en 'afspraak aanmaken' (POST).",
        "Ze maakte een sleutel met alleen leesrechten en bouwde eerst het ophalen. Het aanmaken van de afspraak liet ze bewust bij zichzelf. De sleutel krijgt pas schrijfrechten als een kwartaal lezen zonder verrassingen is verlopen.",
      ],
      flow: [{ from: "node", to: "endpoint", kind: "exchange", tone: "request" }, ["endpoint", "antwoord", "data"]],
      state: { systeem: "ok", antwoord: "ok", uitzondering: "idle", sleutel: "ok" },
      highlight: ["sleutel"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je workflow krijgt statuscode 401 terug. Wat is er aan de hand en wat doe je?"],
      choice: {
        prompt: "Statuscode 401. Wat nu?",
        options: [
          { id: "stop", label: "Stoppen en melden: de sleutel klopt niet of is verlopen", correct: true, note: "401 betekent dat je bewijs niet klopt. Opnieuw proberen helpt niet; stop de workflow en meld het.", highlight: ["sleutel"], state: { uitzondering: "ok" } },
          { id: "opnieuw", label: "Even wachten en opnieuw proberen", correct: false, note: "Wachten en opnieuw proberen is voor 429 en 500. Bij 401 verandert er niets aan je sleutel door te wachten.", state: { node: "error" } },
          { id: "beheerder", label: "De sleutel van je beheerdersaccount gebruiken, die mag alles", correct: false, note: "Een aparte sleutel per workflow, met alleen de rechten die die workflow nodig heeft. Lekt hij, dan is de schade beperkt.", state: { sleutel: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een API is het loket van een systeem voor software: endpoint (de balie), verzoek (je vraag), antwoord (JSON plus statuscode), sleutel (je bewijs). Sleutels met minimale rechten, in de credential-opslag, één per workflow. Ontwerp wat je doet bij elk ander antwoord dan 200, en respecteer de limieten."],
      flow: "all",
      state: { node: "ok", endpoint: "ok", systeem: "ok", antwoord: "ok", sleutel: "ok", kluis: "ok", uitzondering: "idle" },
    },
  ],
});

/** Module 4 · Een AI-stap inbouwen (oefening): classificatie met vaste vorm, controle en testset. */
export const eenAiStapInbouwenScene = buildScene({
  id: "een-ai-stap-inbouwen",
  title: "Een AI-stap inbouwen",
  objective: "Een afgebakende vraag aan het model, een antwoord in vaste vorm, een controle erachter, en twintig echte berichten als toets.",
  outcomes: [
    "Een AI-stap die elk bericht indeelt in een vaste lijst categorieën, met ONZEKER als uitweg.",
    "Een controlestap die alles wat niet in de lijst staat omzet naar ONZEKER, en een routering per categorie.",
    "Een testlog van twintig echte berichten: hoe vaak goed, fout en onzeker.",
  ],
  objects: [
    { id: "testset", kind: "spreadsheet", label: "Twintig berichten", sub: "jouw label als antwoordsleutel", at: [-4.86, 11.34] },
    { id: "formulier", kind: "trigger", label: "Formulier", sub: "de workflow uit module 2", at: [-11.07, 5.13] },
    { id: "ainode", kind: "classifier", label: "AI-node", sub: "precies één woord, lage temperatuur", at: [-5.0, -0.94] },
    { id: "controle", kind: "guardrail", label: "Controle-node", sub: "niet in de lijst? ONZEKER", at: [1.08, -7.02] },
    { id: "route", kind: "gateway", label: "Routering", sub: "per categorie een route", at: [7.15, -13.09] },
    { id: "chat", kind: "chat", label: "Chatkanaal", sub: "label vooraan in het bericht", at: [13.36, -6.88] },
    { id: "score", kind: "report", label: "Score", sub: "goed, fout, onzeker", at: [7.29, -0.81] },
  ],
  steps: [
    {
      id: "verschil",
      title: "Het verschil leren zien",
      badge: "idee",
      body: ["Je formulier-naar-chat-workflow behandelt elk bericht hetzelfde. Vandaag leer je hem het verschil zien tussen een offerteaanvraag, een vraag en spam, en test je of dat klopt op twintig echte berichten. Niet op drie zelfgemaakte voorbeelden; op twintig echte."],
      show: ["formulier", "ainode", "controle", "route", "chat"],
    },
    {
      id: "testset",
      title: "Stap 1: twintig echte berichten, zelf gelabeld",
      badge: "techniek",
      body: [
        "Zet de laatste twintig berichten in een spreadsheet: kolom A de tekst, kolom B jouw eigen label. Dit is je antwoordsleutel.",
        "Bepaal nu pas je categorieën, drie tot vijf plus altijd ONZEKER. Bijvoorbeeld OFFERTE, VRAAG, LEVERANCIER, OVERIG, ONZEKER. Twijfel je zelf bij een bericht, dan is dat je eerste bevinding: dat bericht gaat het model ook niet goed doen.",
      ],
      show: ["testset"],
      state: { testset: "ok" },
      highlight: ["testset"],
    },
    {
      id: "ainode",
      title: "Stap 2: een vaste antwoordvorm",
      badge: "techniek",
      body: [
        "Voeg na de trigger een AI-node toe, met de sleutel uit de credential-opslag en de temperatuur zo laag mogelijk. De kern van de instructie: antwoord met precies één categorienaam uit de lijst, in hoofdletters, zonder uitleg. Bij twijfel: ONZEKER.",
        "Alles wat je daarna bouwt, leunt op die vorm.",
      ],
      flow: [["formulier", "ainode", "request"]],
      state: { ainode: "busy" },
    },
    {
      id: "controle",
      title: "Stap 3: controleer vóór je het gebruikt",
      badge: "techniek",
      body: [
        "Een logica-node verwijdert witruimte en controleert: staat het antwoord letterlijk in je lijst? Ja: ga door met dat label. Nee: zet het op ONZEKER. Zo is het label altijd één van je eigen woorden, wat het model ook teruggaf.",
        "Dit ene blokje voorkomt de meest voorkomende storing in AI-workflows: een antwoord als 'Dit lijkt een OFFERTE-aanvraag' dat nergens op past.",
      ],
      callout: { title: "Kijk naar de ruwe tekst", body: "Staat er in de eerste testrun regelmatig meer dan één woord vóór je controle, dan is je instructie niet strak genoeg. Een controlestap is een vangnet, geen excuus voor een slordige instructie." },
      flow: [["ainode", "controle", "response"]],
      state: { ainode: "idle", controle: "ok" },
    },
    {
      id: "route",
      title: "Stap 4: routeer per categorie",
      badge: "techniek",
      body: [
        "OFFERTE en VRAAG gaan naar je chatkanaal, met het label vooraan. LEVERANCIER gaat nergens heen, of naar een apart kanaal. ONZEKER gaat naar het chatkanaal met 'niet ingedeeld, lees zelf'.",
        "Let op wat hier níet gebeurt: geen antwoord naar de inzender, niets wat een klant raakt. Vandaag doet het model alleen iets wat jij ziet.",
      ],
      flow: [["controle", "route", "data"], ["route", "chat", "data"]],
      state: { route: "ok", chat: "ok" },
    },
    {
      id: "tellen",
      title: "Stap 5: draai de twintig en tel",
      badge: "techniek",
      body: [
        "Stuur de twintig berichten door de workflow en noteer per bericht het label dat hij gaf. Tel drie getallen: goed, fout, ONZEKER. Bekijk elke fout: was het bericht dubbelzinnig, of is je omschrijving onduidelijk? Pas de omschrijvingen aan, niet het model.",
        "Een goede eerste score voor vijf categorieën: zestien of meer goed. Is ONZEKER meer dan een kwart, dan zijn je categorieën te fijn of overlappen ze.",
      ],
      callout: { title: "Het model is nooit de laatste stap", body: "Er staat een controle achter die het antwoord in een vaste vorm dwingt, en een mens aan het eind die het bericht alsnog leest. Eerst meten." },
      flow: [{ from: "testset", to: "formulier", tone: "data", count: 3 }, ["route", "score", "data"], { from: "testset", to: "score", kind: "dependency" }],
      state: { score: "ok" },
      metrics: [
        { id: "score", label: "Goede eerste score", value: "16 of meer van 20" },
        { id: "onzeker", label: "ONZEKER", value: "hooguit een kwart" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Vier van de twintig berichten krijgen het verkeerde label, en het zijn geen twijfelgevallen. Wat pas je aan?"],
      choice: {
        prompt: "Vier fouten op twintig. Wat verander je?",
        options: [
          { id: "omschrijving", label: "De categorieomschrijving, en dan dezelfde twintig opnieuw", correct: true, note: "Fouten los je op in de categorieomschrijving, niet door een ander model te proberen. Met dezelfde testset zie je of de aanpassing iets verbeterde.", highlight: ["testset"], state: { score: "ok" } },
          { id: "model", label: "Een ander model proberen", correct: false, note: "Zonder scherpere omschrijving weet je niet of een ander model iets verbetert of alleen iets anders maakt.", state: { ainode: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een AI-stap in een workflow is een afgebakende vraag met een antwoord in een vaste vorm, gevolgd door een controle. Test op twintig echte berichten, met je eigen label als antwoordsleutel. Fouten los je op in de categorieomschrijving. Het model doet vandaag alleen iets dat jij ziet."],
      flow: "all",
      state: { testset: "ok", formulier: "ok", ainode: "idle", controle: "ok", route: "ok", chat: "ok", score: "ok" },
    },
  ],
});

/** Module 5 · Wanneer wel, en wanneer niet, een agent: beslisboom in vijf vragen. */
export const wanneerWelEnWanneerNietEenAgentScene = buildScene({
  id: "wanneer-wel-en-wanneer-niet-een-agent",
  title: "Agent: vijf vragen",
  objective: "Vijf vragen in vaste volgorde maken van 'misschien een agent' een onderbouwd antwoord: workflow, agent-stap of nog niet.",
  outcomes: [
    "Vijf vragen die bepalen of een agent in een proces zinvol is.",
    "Waarom 'nog niet' het meest voorkomende goede antwoord is.",
    "Hoe je een agent klein begint als het antwoord wél ja is.",
  ],
  objects: [
    { id: "taak", kind: "document", label: "Taak", sub: "intake voorbereiden (Mira)", at: [-8.1, 8.1] },
    { id: "workflow", kind: "workflow", label: "Workflow", sub: "vraag 1: regels op te schrijven", at: [-10.13, -3.37] },
    { id: "agent", kind: "agent", label: "Agent-stap", sub: "binnen een gewone workflow", at: [1.35, -1.35] },
    { id: "mens", kind: "employee", label: "Mens leest", sub: "vraag 2 en 3: vóór de actie", at: [7.43, -7.43] },
    { id: "leestools", kind: "retrieval", label: "Alleen leestools", sub: "vraag 4: zoeken, lezen", at: [-2.36, -11.14] },
    { id: "log", kind: "monitor", label: "Log + plafond", sub: "vraag 5: tien stappen per run", at: [10.53, 1.07] },
    { id: "nognie", kind: "calendar", label: "Nog niet", sub: "huiswerk voor module 6", at: [15.0, -3.4] },
  ],
  steps: [
    {
      id: "kern",
      title: "Vier voorwaarden en een vraag over jou",
      badge: "idee",
      body: [
        "Een agent is zinvol bij open, variabele taken met lage foutkosten, waar een mens het resultaat leest voordat er iets mee gebeurt. Elk van die vier voorwaarden is een vraag. De vijfde gaat over of je er klaar voor bent.",
        "Elke vraag kan de boom afsluiten. Alleen wie alle vijf passeert, bouwt een agent-stap.",
      ],
      show: ["taak", "agent"],
    },
    {
      id: "regels",
      title: "Vraag 1: vaste regels?",
      badge: "techniek",
      body: ["Lead naar collega A of B op drie criteria. Factuur klaarzetten. Retour verwerken. Als jij de stappen kunt opschrijven, kan een workflow ze uitvoeren, en die is goedkoper en voorspelbaarder. 'Het hangt ervan af' is pas een argument voor een agent als je ook na een uur nadenken de regels niet kunt opschrijven."],
      flow: [{ from: "taak", to: "workflow", kind: "arrow" }],
      state: { workflow: "ok" },
      highlight: ["workflow"],
    },
    {
      id: "mens",
      title: "Vraag 2 en 3: foutkosten, en wie leest het",
      badge: "techniek",
      body: [
        "Bereikt een fout een klant, de boekhouding of iets dat niet terug te draaien is? Dan hoort er een mens vóór die actie. De agent mag onderzoeken en voorstellen; een mens verstuurt, boekt of verwijdert.",
        "Leest een mens het resultaat voordat er iets mee gebeurt? Een voorbereiding, een eerste concept, een analyse. Zet het resultaat direct een vervolgactie in gang zonder dat iemand kijkt, dan zit je bij vraag 2.",
      ],
      flow: [["agent", "mens", "response"]],
      state: { mens: "ok" },
    },
    {
      id: "lezen",
      title: "Vraag 4: alleen leestools?",
      badge: "techniek",
      body: [
        "Zoeken, lezen, samenvatten. Kan de agent zijn werk daarmee doen, begin daar en blijf daar tot maanden aan logs laten zien dat het goed gaat. Moet hij ook kunnen aanmaken, bouw dan eerst de leesversie en voeg schrijven toe als voorstel met bevestiging.",
        "Zinvolle agent-stappen: onderzoek vóór een beslissing, een eerste concept waarvan je de vorm niet kent, verkenning van een probleem.",
      ],
      flow: [{ from: "leestools", to: "agent", kind: "dependency" }],
      state: { leestools: "ok" },
    },
    {
      id: "klaar",
      title: "Vraag 5: logging en een plafond",
      badge: "probleem",
      body: ["Elke tool-aanroep en elke keuze zichtbaar, en een maximum aan stappen en kosten per run. Zonder die twee is het antwoord 'nog niet', ongeacht hoe geschikt de taak is."],
      callout: { title: "Nog niet is een volwaardig antwoord", body: "De meeste processen in een klein bedrijf eindigen bij vraag 1 (workflow) of vraag 5 (nog niet). Dat is geen gebrek aan ambitie. Je weet wat je bouwt, en je bewaart de agent voor de plek waar hij echt iets toevoegt." },
      flow: [{ from: "log", to: "agent", kind: "dependency" }, { from: "log", to: "nognie", kind: "arrow" }],
      focus: ["agent", "log", "nognie"],
      state: { log: "warn", nognie: "warn" },
    },
    {
      id: "voorbeeld",
      title: "Mira zegt ja, Van Dijk zegt workflow",
      badge: "voorbeeld",
      body: [
        "Mira's intakevoorbereiding: de stappen variëren per cliënt, een fout is een scheve voorbereiding die zij leest, alleen zoeken en lezen, en haar platform logt elke tool-aanroep met een plafond van tien stappen per run. Ja, als agent-stap met alleen leestools. De bevestigingsmail stuurt ze zelf.",
        "Van Dijk wilde een agent die storingsmeldingen volledig afhandelt. De regels voor monteurkeuze zijn opschrijfbaar en inplannen en mailen raken de klant. Antwoord: workflow met een AI-stap, en de kantoormedewerker bevestigt de afspraak.",
      ],
      flow: [["taak", "agent", "request"], ["agent", "mens", "response"]],
      state: { log: "ok", nognie: "idle", agent: "ok", workflow: "ok" },
      highlight: ["agent"],
      metrics: [
        { id: "mira", label: "Mira", value: "agent-stap, alleen lezen" },
        { id: "van-dijk", label: "Van Dijk", value: "workflow met AI-stap" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een taak is heel variabel, maar een fout kost een klant. Agent?"],
      choice: {
        prompt: "Variabel, maar een fout raakt de klant. Wat bouw je?",
        options: [
          { id: "voorstel", label: "Een agent-stap die onderzoekt of voorstelt, met een mens vóór de actie", correct: true, note: "Dat is geen nee tegen de agent, maar een nee tegen de agent als laatste stap. Een mens verstuurt, boekt of verwijdert.", highlight: ["mens"], state: { mens: "ok" } },
          { id: "laatste", label: "Een agent die het afhandelt; de taak is variabel genoeg", correct: false, note: "Variabel is niet genoeg. Bereikt een fout de klant, dan hoort er een mens vóór die actie, en is de agent nooit de laatste stap.", state: { agent: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vijf vragen in vaste volgorde: vaste regels, foutkosten, leest een mens het, alleen leestools, logging en plafond. De meeste processen eindigen bij vraag 1 (workflow) of 5 (nog niet). Zinvolle agent-stappen zitten altijd binnen een workflow, met een mens die leest. Begin met lezen. Schrijven als voorstel. Verwijderen niet."],
      flow: "all",
      state: { taak: "ok", workflow: "ok", agent: "ok", mens: "ok", leestools: "ok", log: "ok", nognie: "idle" },
    },
  ],
});

/** Module 5 · Wat er misgaat in deze automation (teardown): de storingsagent en de ombouw. */
export const watErMisgaatInDezeAutomationScene = buildScene({
  id: "wat-er-misgaat-in-deze-automation",
  title: "De storingsagent ontleed",
  objective: "Een agent-opzet die in de demo overtuigt, vier incidenten in de eerste week, en de ombouw naar een workflow met een mens op de juiste plek.",
  outcomes: [
    "Hoe een agent-opzet die in de demo overtuigt, in productie op vier plekken misgaat.",
    "Welke van de vijf vragen uit de vorige les zijn overgeslagen, en waar dat zichtbaar wordt.",
    "Hoe de ombouw naar een workflow eruitziet, en wat er van de agent overblijft.",
  ],
  objects: [
    { id: "inbox", kind: "email", label: "Storingen-inbox", sub: "klant mailt, soms twee keer" },
    { id: "agent", kind: "agent", label: "Agent", sub: "eerst vijf tools, daarna alleen lezen" },
    { id: "planning", kind: "calendar", label: "Planning", sub: "beschikbaarheid en afspraken" },
    { id: "mail", kind: "output", label: "Mail aan klant", sub: "bevestiging of concept" },
    { id: "kantoor", kind: "employee", label: "Kantoormedewerker", sub: "bevestigt met één klik" },
    { id: "regels", kind: "workflow", label: "Regels + AI-stap", sub: "type, urgentie, monteur op regio" },
    { id: "grens", kind: "guardrail", label: "Logica vooraf", sub: "open zaak? plafond, 2x retry" },
  ],
  perRow: 4,
  steps: [
    {
      id: "opzet",
      title: "De opzet zoals gebouwd",
      badge: "idee",
      body: [
        "Een leverancier bouwt voor Van Dijk een 'storingsagent'. Elke mail in de storingen-inbox gaat naar een agent met het doel: handel deze melding af. Vijf tools: lees mail, zoek klant, bekijk beschikbaarheid, maak afspraak aan, verstuur mail naar klant. In de demo met drie nette testmails werkt het vlekkeloos.",
        "Wat opvalt: geen logica-blok, geen mens, geen uitzondering. Alles zit in één AI-stap die zelf kiest. En de laatste twee tools zijn onomkeerbaar.",
      ],
      flow: [["inbox", "agent", "request"], { from: "agent", to: "planning", kind: "exchange", tone: "response" }, ["agent", "mail", "response"]],
      state: { agent: "ok", planning: "ok", mail: "ok" },
    },
    {
      id: "dinsdag",
      title: "Dinsdag: de dubbele afspraak",
      badge: "probleem",
      body: ["Een klant mailt over een lekkende cv-ketel, krijgt geen antwoord binnen een uur en mailt opnieuw met 'zie onder'. Twee mails, twee agent-runs, twee afspraken bij twee verschillende monteurs. Geen ontdubbeling op klant plus klacht, en geen stap die vraagt 'is hier al een afspraak voor?'."],
      flow: [{ from: "inbox", to: "agent", tone: "request", count: 2 }, { from: "agent", to: "planning", kind: "exchange", tone: "response", count: 2 }],
      state: { planning: "error", agent: "warn" },
    },
    {
      id: "woensdag",
      title: "Woensdag: de belofte",
      badge: "probleem",
      body: ["Een klant vraagt 'wat gaat dit kosten?' De agent beantwoordt het in de bevestigingsmail met een bedrag uit een oude mail in de inbox. Het bedrag klopte voor een ander toestel. De klant houdt Van Dijk aan de prijs. Een fout bereikt de klant én geld, en er zat niemand voor de verzending."],
      flow: [["agent", "mail", "response"]],
      state: { mail: "error", planning: "idle" },
    },
    {
      id: "donderdag",
      title: "Donderdag en vrijdag: de lus en de stilte",
      badge: "probleem",
      body: [
        "De planning is twintig minuten in onderhoud. De agent probeert het opnieuw, en opnieuw: veertig keer, elk met een nieuwe aanroep van het model. De kosten van die ene run waren hoger dan die van de hele week ervoor. Geen plafond, geen timeout.",
        "Vrijdag wacht een klant een ochtend op een monteur die vrij had. De beschikbaarheidstool gaf de verkeerde week terug. Niemand had het gezien, omdat niemand de afspraken las.",
      ],
      flow: [{ from: "agent", to: "planning", kind: "exchange", tone: "error", count: 6 }],
      state: { agent: "error", planning: "error", mail: "idle" },
      metrics: [{ id: "incidenten", label: "Incidenten", value: "vier in de eerste week" }],
    },
    {
      id: "regels",
      title: "Ombouw: alles wat een regel kan zijn, wordt een regel",
      badge: "techniek",
      body: [
        "Van Dijk zette de agent niet weg; ze zetten hem op de juiste plek. Logica vooraf: is er voor dit adres een open melding van de afgelopen 48 uur? Dan toevoegen, niets nieuws aanmaken. Een AI-stap classificeert type en urgentie. Vaste regels kiezen de monteur op regio en specialisme.",
        "Om de agent heen: een plafond van tien stappen per run. Bij een fout van een systeem twee keer opnieuw met wachttijd, daarna stoppen en een mens waarschuwen.",
      ],
      flow: [["inbox", "grens", "request"], ["grens", "regels", "data"], ["regels", "agent", "data"]],
      state: { grens: "ok", regels: "ok", agent: "idle", planning: "idle" },
    },
    {
      id: "mens",
      title: "Een mens vóór alles wat de klant raakt",
      badge: "techniek",
      body: [
        "Wat van de agent overbleef, is het deel dat echt variabel is: een goed tijdstip voorstellen en een passend concept schrijven. Alleen lezen. Prijzen staan nooit in een concept.",
        "De kantoormedewerker bevestigt afspraak en mail met één klik. Dertig seconden per melding, en de fout van vrijdag was in die dertig seconden opgevallen.",
      ],
      flow: [{ from: "agent", to: "planning", kind: "exchange", tone: "response" }, ["agent", "kantoor", "response"], ["kantoor", "planning", "request"], ["kantoor", "mail", "request"]],
      state: { agent: "ok", kantoor: "ok", planning: "ok", mail: "ok" },
      highlight: ["kantoor"],
      metrics: [
        { id: "incidenten", label: "Incidenten", value: "van vier per week naar nul" },
        { id: "handwerk", label: "Handwerk", value: "dertig seconden per melding" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Waar hoort het plafond van tien stappen per run: in de instructie van de agent, of in de workflow om de agent heen?"],
      choice: {
        prompt: "Waar zet je het plafond?",
        options: [
          { id: "workflow", label: "In de workflow om de agent heen", correct: true, note: "Een plafond in de workflow is een harde grens die altijd geldt. Dat hoort om de agent heen, niet in zijn instructie.", highlight: ["grens"], state: { grens: "ok" } },
          { id: "instructie", label: "In de instructie van de agent", correct: false, note: "Een instructie is een verzoek aan het model en kan worden genegeerd of verkeerd gelezen. Donderdag liet zien wat er dan gebeurt.", flow: [{ from: "agent", to: "planning", kind: "exchange", tone: "error", count: 4 }], state: { agent: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een opzet zonder logica-blok, mens en uitzondering is een demo, geen productie. De vier klassieke fouten: geen ontdubbeling, onomkeerbare tools bij de agent, geen plafond of timeout, niemand die het resultaat leest. De ombouw maakt van alles wat een regel kan zijn een regel, en zet een mens vóór elke actie die de klant raakt. Wat overblijft is een agent-stap met leestools."],
      callout: { title: "Wat je hieruit overneemt", body: "Teken bij elke opzet die je krijgt aangeboden de workflow-kaart. Vraag: wat gebeurt er bij een dubbele mail, bij een systeem dat niet antwoordt, en wie leest wat er naar de klant gaat." },
      flow: "all",
      state: { inbox: "idle", agent: "idle", planning: "idle", mail: "idle", grens: "ok", regels: "ok", kantoor: "ok" },
    },
  ],
});

/** Module 6 · Menselijke goedkeuring, fallback en kosten. */
export const menselijkeGoedkeuringFallbackEnKostenScene = buildScene({
  id: "menselijke-goedkeuring-fallback-en-kosten",
  title: "Goedkeuring, fallback, kosten",
  objective: "Drie dingen die je op papier ontwerpt: waar de mens zit, wat er gebeurt als een dienst een dag weg is, en hoe je de rekening begrenst.",
  outcomes: [
    "Waar de menselijke goedkeuringsstap zit, en hoe je hem bouwt zodat hij niet vervelend wordt.",
    "Wat een fallback is en wat je workflow doet als een dienst langer uitvalt dan drie retries.",
    "Hoe je kosten per verwerking berekent en begrenst, vóór de factuur komt.",
  ],
  objects: [
    { id: "lead", kind: "trigger", label: "Lead binnen", sub: "aanmelding bij Mira" },
    { id: "ai", kind: "classifier", label: "Classificeer + concept", sub: "input afgeknipt op 3.000 tekens" },
    { id: "crm", kind: "crm", label: "CRM", sub: "rij aanmaken: omkeerbaar" },
    { id: "goedkeuring", kind: "approval", label: "Goedkeuring", sub: "Mira's concepten-map" },
    { id: "verstuur", kind: "email", label: "Verstuur", sub: "onomkeerbaar" },
    { id: "wachtrij", kind: "queue", label: "Wachtrij", sub: "elk uur opnieuw geprobeerd" },
    { id: "plafond", kind: "guardrail", label: "Plafond", sub: "vijftig runs per dag" },
  ],
  perRow: 4,
  steps: [
    {
      id: "ontwerp",
      title: "Drie dingen die je ontwerpt",
      badge: "idee",
      body: [
        "Een actie die een klant raakt zonder dat iemand keek, een dienst die een dag uitvalt terwijl de workflow doordraait, en een AI-stap die bij een lange bijlage ineens tien keer zoveel kost. Alle drie zijn op papier te ontwerpen, en alle drie worden meestal pas ontworpen nadat het één keer misging.",
      ],
      flow: [["lead", "ai", "request"], ["ai", "crm", "data"]],
      show: ["goedkeuring", "verstuur"],
      state: { crm: "ok" },
    },
    {
      id: "goedkeuring",
      title: "Goedkeuring: op precies één plek",
      badge: "techniek",
      body: [
        "Een mens vóór elke onomkeerbare actie: verzenden, betalen, publiceren, verwijderen, en in de praktijk ook een afspraak met een klant. Vlak vóór die actie, niet eerder. De mens ziet het eindresultaat: klantnaam, concept, label en een link naar de bron. Twee knoppen, hooguit drie.",
        "Hij verloopt: na een werkdag een herinnering, na twee dagen een uitzondering. Een goedkeuring die oneindig open blijft, is een inzending die kwijt is.",
      ],
      callout: { title: "Wanneer de goedkeuring eraf mag", body: "Pas als je log weken laat zien dat een specifieke categorie altijd zonder aanpassing wordt goedgekeurd. Eén categorie tegelijk, met een steekproef die blijft. Nooit op gevoel." },
      flow: [["crm", "goedkeuring", "data"], ["goedkeuring", "verstuur", "request"]],
      state: { goedkeuring: "ok", verstuur: "ok" },
      highlight: ["goedkeuring"],
    },
    {
      id: "fallback",
      title: "Fallback: als de dienst een dag weg is",
      badge: "techniek",
      body: [
        "Retries vangen een storing van minuten op. Een fallback regelt wat er gebeurt als het langer duurt. Wachtrij: de inzending wordt bewaard en een aparte workflow probeert elk uur opnieuw. Naar een mens: als de klant niet kan wachten. Zonder de stap doorgaan: alleen als de stap echt optioneel is.",
        "Wat nooit het antwoord is: stil doorgaan alsof de stap wel lukte.",
      ],
      flow: [["crm", "wachtrij", "data"]],
      state: { crm: "error", wachtrij: "ok" },
    },
    {
      id: "kosten",
      title: "Kosten: reken per verwerking",
      badge: "probleem",
      body: [
        "Wat varieert zijn de verwerkingen en de AI-stappen, die per hoeveelheid tekst worden afgerekend. Voor de leadflow komt dat bij kleine modellen per lead op een fractie van een cent tot een paar cent. Dat is het normale scenario.",
        "Het dure scenario zit in lange input, herhaling (een retry die ook de AI-stap herhaalt, een agent in een lus) en volume. Elk daarvan kan de kosten met een factor tien of meer vergroten. Controleer de actuele tarieven; prijzen veranderen vaak.",
      ],
      flow: [["lead", "ai", "request"]],
      state: { ai: "warn", crm: "idle" },
      metrics: [{ id: "kosten", label: "Normaal scenario", value: "per lead een fractie van een cent tot een paar cent" }],
    },
    {
      id: "begrenzen",
      title: "Begrens in de workflow",
      badge: "techniek",
      body: ["Knip de input af: de eerste 3.000 tekens zijn genoeg om te classificeren. Herhaal AI-stappen niet bij een retry, alleen de externe actie die faalde. Zet een plafond per run en per dag; daarboven gaat alles in de wachtrij. Zet een budgetmelding bij de AI-leverancier op het dubbele van je normale scenario."],
      flow: [{ from: "plafond", to: "ai", kind: "dependency" }, { from: "plafond", to: "wachtrij", kind: "arrow" }],
      state: { plafond: "ok", ai: "ok", wachtrij: "ok" },
    },
    {
      id: "mira",
      title: "Mira: concepten-map, label, plafond",
      badge: "voorbeeld",
      body: [
        "Mira's goedkeuringsstap is haar eigen concepten-map: elk conceptantwoord staat daar klaar, zij leest en verstuurt. Fallback bij een storing van de AI-dienst: de aanmelding komt zonder concept in haar inbox met het label 'zelf schrijven'.",
        "Ze rekende drie scenario's door en kwam op enkele euro's per maand. Toch zette ze een plafond van vijftig runs per dag; alles daarboven komt in de wachtrij. Het geld was het kleinste argument: ze kan simpelweg geen vijftig concepten op een dag lezen.",
      ],
      flow: [["lead", "ai", "request"], ["ai", "crm", "data"], ["crm", "goedkeuring", "data"], ["goedkeuring", "verstuur", "request"]],
      state: { goedkeuring: "ok", verstuur: "ok", plafond: "ok", crm: "ok" },
      highlight: ["goedkeuring"],
      metrics: [
        { id: "kosten", label: "Kosten Mira", value: "enkele euro's per maand" },
        { id: "plafond", label: "Plafond", value: "vijftig runs per dag" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De AI-dienst heeft een storing van drie uur. Je workflow classificeert. Wat is de juiste fallback voor die classificatie?"],
      choice: {
        prompt: "Geen classificatie mogelijk. Wat doet de workflow?",
        options: [
          { id: "mens", label: "Alles naar 'onzeker' en naar een mens", correct: true, note: "Zonder label kan de workflow niet routeren, dus de classificatie is niet optioneel. Alles naar 'onzeker' en naar een mens.", state: { ai: "error", goedkeuring: "ok" }, highlight: ["goedkeuring"] },
          { id: "overslaan", label: "Doorgaan zonder de stap, zoals bij een concept", correct: false, note: "Zonder de stap doorgaan kan alleen als de stap echt optioneel is, zoals het concept. Classificeren is dat niet.", state: { ai: "error", crm: "warn" } },
          { id: "stil", label: "Doorgaan alsof de stap lukte", correct: false, note: "Stil doorgaan alsof de stap wel lukte, is nooit het antwoord.", state: { ai: "error", verstuur: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een mens vóór elke onomkeerbare actie, op één plek, met alleen wat nodig is om te beslissen, en met een verlooptijd. Fallback is wat er gebeurt na de retries: wachtrij, mens of optioneel. Nooit stil doorgaan. Reken kosten per verwerking in drie scenario's: normaal, lange input, piek. Begrens in de workflow met afknippen, geen dubbele AI-stappen en een plafond."],
      flow: "all",
      state: { lead: "ok", ai: "ok", crm: "ok", goedkeuring: "ok", verstuur: "ok", wachtrij: "ok", plafond: "ok" },
    },
  ],
});

/** Module 6 · Monitoring en noodstop (oefening): vier dingen aan je bestaande workflow. */
export const monitoringEnNoodstopScene = buildScene({
  id: "monitoring-en-noodstop",
  title: "Monitoring en noodstop",
  objective: "Merken dat het misgaat vóór je klant het merkt, en het stoppen met één handeling die ook een collega kan doen.",
  outcomes: [
    "Een noodstop die iedereen in je bedrijf kan bedienen, als eerste stap in de workflow.",
    "Een foutmelding die zegt wat er faalde en wat de ontvanger kan doen, in een apart kanaal.",
    "Een dagelijkse samenvatting van vijf regels en een stilte-alarm voor nul runs.",
  ],
  objects: [
    { id: "trigger", kind: "trigger", label: "Trigger", sub: "inzending van het formulier" },
    { id: "noodstop", kind: "spreadsheet", label: "Noodstop", sub: "cel 'Leadflow actief': AAN of UIT" },
    { id: "workflow", kind: "workflow", label: "Workflow", sub: "ontdubbeling, AI-stap, acties" },
    { id: "log", kind: "database", label: "Log", sub: "ook 'gestopt door noodstop'" },
    { id: "storing", kind: "chat", label: "Storingskanaal", sub: "apart, minstens twee mensen" },
    { id: "samenvatting", kind: "report", label: "Dagsamenvatting", sub: "vijf regels om 08:30" },
    { id: "collega", kind: "employee", label: "Collega", sub: "merkt het als eerste" },
  ],
  perRow: 4,
  steps: [
    {
      id: "waarom",
      title: "Een automatisering die niemand bekijkt",
      badge: "idee",
      body: [
        "Een automatisering die niemand bekijkt, is binnen drie maanden stuk zonder dat iemand het weet. En een automatisering die op hol slaat, moet je kunnen stoppen zonder eerst de editor te openen.",
        "Deze oefening bouwt beide: je merkt het vóór je klant, en je stopt het met één handeling.",
      ],
      flow: [["trigger", "workflow", "event"], ["workflow", "log", "data"]],
      state: { workflow: "ok", log: "ok" },
    },
    {
      id: "noodstop",
      title: "Stap 1: de noodstop",
      badge: "techniek",
      body: [
        "Eén schakelaar op een plek die iedereen kan bereiken: een cel in een gedeelde spreadsheet met AAN of UIT. Zet er in gewone taal naast wat hij doet en wie hem mag omzetten. Direct na de trigger, vóór de ontdubbeling, haalt de workflow die waarde op. UIT: log 'gestopt door noodstop' en stop de run.",
        "Waarom niet de workflow uitzetten in het platform? Dat kan alleen wie inlogrechten heeft en weet welke workflow het is. De noodstop is voor de persoon die het als eerste merkt, en dat ben jij meestal niet.",
      ],
      flow: [["collega", "noodstop", "request"], ["noodstop", "workflow", "data"]],
      state: { noodstop: "ok", collega: "ok" },
      highlight: ["noodstop"],
    },
    {
      id: "melding",
      title: "Stap 2: een bruikbare foutmelding",
      badge: "techniek",
      body: [
        "'Workflow mislukt' is waardeloos om drie uur 's nachts. Een bruikbare melding bevat: de naam van de workflow, het unieke kenmerk van de inzending, welke node faalde, de letterlijke foutmelding, het tijdstip en een link naar de log.",
        "Voeg één regel toe: wat de ontvanger kan doen. Die regel is het verschil tussen een melding die paniek geeft en een melding die werk oplevert.",
      ],
      callout: { title: "Het meldingskanaal", body: "Stuur storingsmeldingen niet naar het kanaal waar de gewone resultaten komen; ze verdrinken daar. Een apart kanaal, dat minstens twee mensen volgen. Een melding die alleen jij ontvangt, is tijdens jouw vakantie geen melding." },
      flow: [["workflow", "storing", "error"]],
      state: { storing: "warn" },
    },
    {
      id: "samenvatting",
      title: "Stap 3: de dagelijkse samenvatting",
      badge: "techniek",
      body: [
        "Een tweede, kleine workflow met een tijd-trigger leest elke werkdag de log van de afgelopen 24 uur en telt: runs, per label, onzeker, uitzonderingen, wachtrij, dubbel. Vijf regels naar het gewone kanaal.",
        "Na een week weet de lezer wat normaal is en valt elke afwijking op. Vijftig runs op een dinsdag: campagne, of een lus?",
      ],
      flow: [["log", "samenvatting", "data"], ["samenvatting", "collega", "data"]],
      state: { samenvatting: "ok", storing: "idle" },
      metrics: [{ id: "normaal", label: "Normaal na een week", value: "vijftien runs, twee onzeker, nul uitzonderingen" }],
    },
    {
      id: "stilte",
      title: "Stap 4: het stilte-alarm",
      badge: "probleem",
      body: [
        "De gevaarlijkste storing is de stille: de webhook is losgekoppeld, de sleutel is verlopen. Er komt niets binnen, er is geen fout, en de samenvatting zegt braaf 'nul runs'. Niemand reageert op nul.",
        "Nul runs op een werkdag terwijl het gemiddelde van de afgelopen twee weken hoger ligt dan drie: aparte melding naar het storingskanaal. Stilte wordt een melding in plaats van een leeg vakje.",
      ],
      flow: [["samenvatting", "storing", "event"]],
      dim: ["trigger"],
      state: { samenvatting: "warn", storing: "warn" },
    },
    {
      id: "testen",
      title: "Stap 5: test alle vier, en een tweede persoon",
      badge: "techniek",
      body: [
        "Zet de noodstop op UIT en stuur een inzending: hij verschijnt in de log als 'gestopt door noodstop'. Maak de sleutel van het CRM tijdelijk ongeldig: de foutmelding komt binnen. Draai de samenvatting handmatig. Zet de drempel van het stilte-alarm tijdelijk hoog.",
        "Loop daarna naar een collega. Laat zien waar de noodstop staat en wat UIT doet. Vraag of die persoon het zonder jou zou durven.",
      ],
      callout: { title: "Wat de noodstop niet doet", body: "De noodstop stopt nieuwe runs. Hij draait niets terug. Daarom hoort hij bij een mens vóór elke onomkeerbare actie, niet in plaats daarvan." },
      flow: [["collega", "noodstop", "request"], ["noodstop", "workflow", "data"], ["workflow", "log", "data"]],
      state: { trigger: "ok", samenvatting: "ok", storing: "idle", collega: "ok" },
      highlight: ["collega"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Om acht uur 's ochtends belt de eerste klant over een dubbele mail. Jij bent er niet. Wat moet er dan al staan?"],
      choice: {
        prompt: "Wie kan het stoppen, en waar?",
        options: [
          { id: "schakelaar", label: "Een schakelaar zonder platformtoegang, als eerste stap na de trigger", correct: true, note: "Een cel in een spreadsheet kan de kantoormedewerker om acht uur omzetten. De noodstop is voor de persoon die het als eerste merkt.", highlight: ["noodstop"], flow: [["collega", "noodstop", "request"]], state: { noodstop: "ok" } },
          { id: "platform", label: "De workflow uitzetten in het platform", correct: false, note: "Dat kan alleen wie inlogrechten op het platform heeft en weet welke workflow het is. Dat ben jij, en jij bent er niet.", state: { collega: "warn", workflow: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een noodstop is een schakelaar voor de persoon die het als eerste merkt: op een plek zonder platformtoegang, als eerste stap in de workflow. Een foutmelding is pas bruikbaar als hij zegt wat er faalde en wat de ontvanger kan doen. Vijf regels per ochtend maken afwijkingen zichtbaar; een stilte-alarm maakt nul runs een melding. De noodstop draait niets terug."],
      flow: "all",
      state: { trigger: "ok", noodstop: "ok", workflow: "ok", log: "ok", storing: "ok", samenvatting: "ok", collega: "ok" },
    },
  ],
});

/** Module 7 · Bouw je eigen versie (build-with-me): de architectuur die je meebouwt. */
export const bouwJeEigenVersieScene = buildScene({
  id: "bouw-je-eigen-versie",
  title: "Jouw leadflow, blok voor blok",
  objective: "Dezelfde blokken als de leadflow van Studio Noord, met jouw formulier, categorieën, CRM en verzender, en per stap een test die de uitzondering veroorzaakt.",
  outcomes: [
    "Hoe je de leadflow uit de vorige les vertaalt naar je eigen formulier, CRM en categorieën.",
    "Waar je afwijkt van het voorbeeld en waar je dat beter niet doet.",
    "Hoe je stap voor stap test, zodat je aan het eind weet dat het werkt en niet hoopt dat het werkt.",
  ],
  objects: [
    { id: "formulier", kind: "trigger", label: "Jouw formulier", sub: "webhook of trigger-node", at: [-10.67, 4.73] },
    { id: "poort", kind: "guardrail", label: "Noodstop + ontdubbeling", sub: "direct na de trigger", at: [-5.72, -0.22] },
    { id: "kwalificatie", kind: "classifier", label: "Kwalificatie", sub: "jouw categorieën plus ONZEKER", at: [-0.77, -5.17] },
    { id: "crm", kind: "crm", label: "Jouw CRM", sub: "of voorlopig een spreadsheet", at: [4.18, -10.12] },
    { id: "concept", kind: "output", label: "Concept", sub: "jouw toon, geen prijzen", at: [10.39, -3.91] },
    { id: "verzender", kind: "employee", label: "Verzender", sub: "jij of een collega", at: [5.44, 1.04] },
    { id: "uitzondering", kind: "queue", label: "Uitzonderingen", sub: "onvolledig, dubbel, systeem weg", at: [-6.71, -11.11] },
  ],
  steps: [
    {
      id: "vertalen",
      title: "Dezelfde blokken, jouw systemen",
      badge: "idee",
      body: [
        "Je bouwt dezelfde flow als in de vorige les, met jouw systemen en jouw aanvragen. Je bouwt verder op de workflow uit module 2, 4 en 6; je begint niet opnieuw. Leg de procestekening en je testset van twintig berichten naast je.",
        "Vul eerst op papier in: welk formulier, welke categorieën, waar de lead landt, wie het concept verstuurt. Een spreadsheet als CRM is voor je eerste versie prima; het systeem waar de lead landt, wissel je later zonder de rest te raken.",
      ],
      show: ["formulier", "poort", "kwalificatie", "crm", "concept", "verzender"],
    },
    {
      id: "poort",
      title: "Trigger, noodstop en ontdubbeling",
      badge: "techniek",
      body: [
        "Vervang de ingebouwde formulier-trigger door de trigger van je echte formulier. Zet de noodstop-controle en de ontdubbeling direct daarachter, in die volgorde. Uniek kenmerk: het inzending-id, of anders e-mail plus tijdstip op het uur plus de eerste vijftig tekens.",
        "Test: twee inzendingen binnen een paar seconden. De tweede moet stoppen met 'dubbel'.",
      ],
      callout: { title: "Veldnamen uit je formuliertool", body: "Een veld dat in je formulier 'E-mailadres' heet, komt in de webhook soms binnen als 'email', 'fields.email' of een nummer. Kopieer de veldverwijzingen uit de echte testinzending; typ ze niet over." },
      flow: [["formulier", "poort", "request"], { from: "poort", to: "uitzondering", tone: "error" }],
      state: { poort: "ok", uitzondering: "warn" },
    },
    {
      id: "kwalificatie",
      title: "Kwalificatie met jouw categorieën",
      badge: "techniek",
      body: [
        "Vervang in de kwalificatie-instructie de bedrijfscontext, de categorieën en de velden die je wilt extraheren. Laat de antwoordregels staan: vaste volgorde, leeg als onbekend, verzin niets. Knip het bericht af op 3.000 tekens vóór de node, en bouw de controle-node erachter.",
        "Test met je twintig berichten. Minder dan zestien goed: pas de omschrijvingen aan en draai opnieuw. Dit is de stap waar je de meeste tijd kwijt bent, en terecht.",
      ],
      flow: [["poort", "kwalificatie", "data"]],
      state: { kwalificatie: "ok", uitzondering: "idle" },
      metrics: [{ id: "score", label: "Score op je testset", value: "16 of meer van 20" }],
    },
    {
      id: "crm",
      title: "Routering, CRM en onvolledige leads",
      badge: "techniek",
      body: [
        "Alleen categorieën die een echte aanvraag zijn, gaan door. Vóór de CRM-stap: is het e-mailadres geldig? Zo niet: melding 'onvolledige lead' en stop. Dan zoeken op e-mail: bestaat het contact, notitie toevoegen, anders aanmaken. Timeout 20 seconden, drie retries; faalt het, dan naar de wachtrij en een melding.",
        "Test: een nep-e-mailadres, een bestaand contact, en een tijdelijk ongeldige CRM-sleutel.",
      ],
      flow: [["kwalificatie", "crm", "data"], { from: "crm", to: "uitzondering", tone: "error" }],
      state: { crm: "ok", uitzondering: "warn" },
    },
    {
      id: "concept",
      title: "Concept, melding en taak",
      badge: "techniek",
      body: [
        "Vervang in de concept-instructie het stemprofiel door het jouwe. De verboden blijven: geen prijzen, geen termijnen, geen beloftes. Het concept gaat naar de concepten-map van degene die verstuurt. Nooit naar de lead. Daarna de interne melding en de opvolgtaak.",
        "Test met drie echte aanvragen: zou je de concepten met één aanpassing versturen? Zo niet, dan is het meestal het stemprofiel.",
      ],
      callout: { title: "Het concept dat te goed is", body: "Is een concept zo compleet dat je het blind zou versturen, dan is dat een reden voor extra aandacht. Een model beweert iets over jouw bedrijf met evenveel overtuiging als wanneer het klopt. Lees elke zin met een belofte erin." },
      flow: [["crm", "concept", "data"], ["concept", "verzender", "response"]],
      state: { concept: "ok", verzender: "ok", uitzondering: "idle" },
      highlight: ["verzender"],
    },
    {
      id: "live",
      title: "Samenvatting, stilte-alarm en live",
      badge: "techniek",
      body: [
        "Kopieer de samenvatting-workflow uit module 6 en richt hem op deze log. Zet de workflow aan en wissel naar het productieadres. Stuur één echte testinzending via de live website en volg hem door de log.",
        "Laat hem een week draaien met de goedkeuring erin en kijk elke ochtend naar de vijf regels.",
      ],
      flow: [["formulier", "poort", "request"], ["poort", "kwalificatie", "data"], ["kwalificatie", "crm", "data"], ["crm", "concept", "data"], ["concept", "verzender", "response"]],
      state: { formulier: "ok", poort: "ok", kwalificatie: "ok", crm: "ok", concept: "ok", verzender: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Na een paar dagen zijn de concepten zo goed dat je ze bijna blind verstuurt. Wat doe je met de goedkeuring?"],
      choice: {
        prompt: "De concepten zijn goed. En nu?",
        options: [
          { id: "lezen", label: "Blijven lezen: elke zin met een belofte erin extra goed", correct: true, note: "Een compleet concept is een reden voor extra aandacht, geen reden om de goedkeuring te schrappen. De verzender blijft vóór de lead staan.", highlight: ["verzender"], state: { verzender: "ok" } },
          { id: "direct", label: "Het concept voortaan direct naar de lead sturen", correct: false, note: "Het concept gaat nooit naar de lead. Een model dat iets beweert over wat jouw bedrijf kan of wanneer, doet dat met evenveel overtuiging als wanneer het klopt.", state: { concept: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Dezelfde blokken, jouw systemen. Een spreadsheet als CRM is voor de eerste versie prima. Veldnamen kopieer je uit een echte inzending. Test elke stap door de uitzondering te veroorzaken: dubbel, UIT, ongeldig adres, bestaand contact, ongeldige sleutel. Een week draaien met goedkeuring en dagelijks vijf regels lezen, vóór je het eindproject afrondt."],
      flow: "all",
      state: { formulier: "ok", poort: "ok", kwalificatie: "ok", crm: "ok", concept: "ok", verzender: "ok", uitzondering: "ok" },
    },
  ],
});

/** Module 7 · Eindproject: My First AI Automation. De vijf deliverables en hoe ze samenhangen. */
export const eindprojectMyFirstAiAutomationScene = buildScene({
  id: "eindproject-my-first-ai-automation",
  title: "Van werkend naar overdraagbaar",
  objective: "Vijf deliverables die bij elkaar horen: een collega kan de flow uitleggen, bewaken en stopzetten zonder jou te bellen.",
  outcomes: [
    "Een architectuurcanvas en een werkende workflow, met de uitzonderingen aantoonbaar getest.",
    "Een betrouwbaarheidschecklist waarin elk punt één regel bewijs heeft.",
    "Documentatie op één pagina en een noodstop die een tweede persoon zelf heeft bediend.",
  ],
  objects: [
    // De workflow in het midden, de vier stukken bewijs eromheen, de collega eronder.
    { id: "workflow", kind: "workflow", label: "Werkende workflow", sub: "minstens een week in productie", at: [0, 0] },
    { id: "canvas", kind: "canvas", label: "Architectuurcanvas", sub: "zes blokken, echte veldnamen", at: [-8.8, 0.2] },
    { id: "bewijs", kind: "folder", label: "Zes schermafbeeldingen", sub: "je regressietest", at: [-4.3, -4.3] },
    { id: "checklist", kind: "eval", label: "Betrouwbaarheid", sub: "acht punten, elk met bewijs", at: [0.2, -8.8] },
    { id: "doc", kind: "document", label: "Documentatie", sub: "één pagina voor een collega", at: [0.7, 9.7] },
    { id: "collega", kind: "employee", label: "Tweede persoon", sub: "heeft de noodstop geoefend", at: [6.4, 6.4] },
    { id: "noodstop", kind: "guardrail", label: "Noodstop", sub: "zonder platformtoegang", at: [9.7, 0.7] },
  ],
  steps: [
    {
      id: "overdraagbaar",
      title: "Hobbyproject of productie",
      badge: "idee",
      body: ["Een workflow die werkt op jouw laptop, in jouw hoofd, met jouw kennis van waar alles staat, is een hobbyproject. Een workflow die een collega kan uitleggen, stopzetten en herstarten zonder jou te bellen, is in productie. Het eindproject is die stap: vijf dingen, en ze horen bij elkaar."],
      show: ["workflow", "collega"],
      state: { workflow: "ok" },
    },
    {
      id: "canvas",
      title: "Het architectuurcanvas",
      badge: "techniek",
      body: [
        "Vul het canvas in vanuit je werkende flow, niet vanuit je plan van module 1. De trigger precies, de velden met hun echte veldnamen, de beslissingen en categorieën, de acties in volgorde, de output, en alle uitzonderingspaden die je hebt gebouwd.",
        "Leg het naast je tekening uit module 1. De verschillen zijn de dingen die je tijdens het bouwen hebt ontdekt.",
      ],
      flow: [{ from: "canvas", to: "workflow", kind: "dependency" }],
      state: { canvas: "ok" },
    },
    {
      id: "bewijs",
      title: "Bewijs van het uitzonderingspad",
      badge: "techniek",
      body: [
        "Veroorzaak de uitzonderingen één voor één en maak van elk een schermafbeelding van de logregel: dubbele inzending, noodstop UIT, ongeldig e-mailadres, ONZEKER, CRM onbereikbaar, AI-stap onbereikbaar.",
        "Dit is geen bureaucratie. Wie over een half jaar iets wijzigt, kan deze zes opnieuw veroorzaken en zien of alles nog werkt.",
      ],
      flow: [{ from: "bewijs", to: "workflow", kind: "dependency" }],
      state: { bewijs: "ok" },
      metrics: [{ id: "uitzonderingen", label: "Uitzonderingen veroorzaakt", value: "zes, elk met een logregel" }],
    },
    {
      id: "checklist",
      title: "De checklist, elk punt met bewijs",
      badge: "techniek",
      body: [
        "Retries, logging, timeouts, ontdubbeling, goedkeuring, fallback, kosten, noodstop. Zet bij elk punt één regel bewijs: waar het zit en hoe je het hebt getest. Bijvoorbeeld: 'Retries: CRM-node, 3x, getest met ongeldige sleutel op 3 oktober.'",
        "Een punt dat je niet kunt onderbouwen, is niet afgevinkt. Dat is geen falen; het is je takenlijst voor volgende week.",
      ],
      flow: [{ from: "checklist", to: "workflow", kind: "dependency" }, { from: "bewijs", to: "checklist", kind: "dependency" }],
      state: { checklist: "ok" },
    },
    {
      id: "documentatie",
      title: "Documentatie voor een collega",
      badge: "techniek",
      body: [
        "Eén pagina, voor iemand die de cursus niet heeft gedaan: wat doet het in drie zinnen, waar staat alles, de normale dag, wat te doen bij elke soort melding, de noodstop, en wat je nooit doet.",
        "Laat de pagina lezen door de collega die hem moet kunnen gebruiken. Elke vraag die diegene stelt, is een zin die ontbreekt.",
      ],
      flow: [{ from: "canvas", to: "doc", kind: "arrow" }, ["doc", "collega", "data"]],
      state: { doc: "ok" },
    },
    {
      id: "noodstop",
      title: "De noodstop overdragen",
      badge: "techniek",
      body: [
        "Loop met een collega naar de plek waar de noodstop staat. Laat diegene de schakelaar zelf op UIT zetten, een testinzending sturen, de logregel 'gestopt' zien, en hem terugzetten.",
        "Noteer onder de documentatie de naam van de tweede persoon en de datum waarop die het heeft geoefend.",
      ],
      flow: [{ from: "noodstop", to: "workflow", kind: "dependency" }, ["collega", "noodstop", "request"]],
      state: { noodstop: "ok", collega: "ok" },
      highlight: ["collega"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Morgenochtend belt een klant dat hij twee mails kreeg, en jij bent niet bereikbaar. Wat moet je collega dan doen?"],
      choice: {
        prompt: "Twee mails bij een klant, jij bent weg. Wat doet je collega?",
        options: [
          { id: "noodstop", label: "Noodstop om, melding in het storingskanaal, en wachten", correct: true, note: "Dat is het antwoord dat het moet zijn. Bij dubbele berichten naar klanten gebruik je de noodstop zonder eerst te overleggen.", flow: [["collega", "noodstop", "request"]], state: { noodstop: "ok", collega: "ok" }, highlight: ["noodstop"] },
          { id: "twijfel", label: "Jou blijven proberen te bereiken voordat er iets gebeurt", correct: false, note: "Als er twijfel is, is de documentatie nog niet af of staat de schakelaar op de verkeerde plek. De flow moet stoppen zonder jou.", state: { collega: "warn", doc: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Van werkend naar overdraagbaar: canvas, bewijs van de uitzonderingen, checklist met bewijs, documentatie op één pagina, een noodstop die iemand anders heeft geoefend. Kijk na een week terug in de log met vier vragen: juiste labels, concepten zonder aanpassing, onvoorziene uitzonderingen, tijd per lead tegenover je nulmeting. Daarna elke maand een half uur."],
      flow: "all",
      state: { workflow: "ok", canvas: "ok", bewijs: "ok", checklist: "ok", doc: "ok", noodstop: "ok", collega: "ok" },
    },
  ],
});
