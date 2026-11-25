import { buildScene, type ObjSpec } from "../patterns";

/**
 * Vast slangraster met meer ruimte dan de standaard van `buildScene`: rijen van
 * links naar rechts, de volgende rij terug, eventueel een halve kolom verschoven.
 * Zo blijft elk label met ondertitel onder zijn eigen object, ook als alle
 * ondertitels tegelijk zichtbaar zijn (samenvatting).
 */
function grid(objects: ObjSpec[], o: { perRow: number; col: number; row: number; stagger?: number }): ObjSpec[] {
  const rows = Math.ceil(objects.length / o.perRow);
  return objects.map((obj, i) => {
    const r = Math.floor(i / o.perRow);
    const inRow = Math.min(o.perRow, objects.length - r * o.perRow);
    const c = r % 2 ? inRow - 1 - (i % o.perRow) : i % o.perRow;
    const t = (c - (inRow - 1) / 2) * o.col + (r % 2 ? (o.stagger ?? 0) * o.col : 0);
    const d = (r - (rows - 1) / 2) * o.row;
    return { ...obj, at: [Math.round((t + d) * 100) / 100, Math.round((-t + d) * 100) / 100] };
  });
}

/**
 * Scènes voor de lessen van deze cursus die nog geen scène hadden (visual-first, golf 1–5).
 * Elke export eindigt op `Scene` en is gebouwd met `buildScene`; het register leest alle exports.
 *
 * Cursus 08 · AI voor klantcontact & KCC. Vier oefen- en projectlessen als bouwstappen,
 * één teardown als vergelijking van onveilig en veilig. Elke zin in `body` komt uit de les;
 * het bedrijfsvoorbeeld (Van Dijk, Mira, de fietsonderdelenwebshop) staat in `sub` en callout.
 */

/** Module 1 · Analyseer je eigen klantvragen (exercise). */
export const analyseerJeEigenKlantvragenScene = buildScene({
  id: "analyseer-je-eigen-klantvragen",
  title: "Analyseer je eigen klantvragen",
  objective: "Honderd echte vragen, in je eigen categorieën ingedeeld en met de hand gecontroleerd, zodat je op cijfers beslist waar je begint en wat nooit naar een systeem gaat.",
  outcomes: [
    "Honderd echte vragen, geanonimiseerd, in vijf tot acht eigen categorieën.",
    "Twintig regels zelf controleren voordat je de telling vertrouwt.",
    "De twee of drie onderwerpen vinden die samen meer dan de helft vormen.",
    "Een nooit-lijst met vragen die altijd bij een mens blijven.",
  ],
  objects: grid(
    [
      { id: "inbox", kind: "email", label: "Inbox", sub: "honderd mails, september" },
      { id: "categorieen", kind: "document", label: "Eigen categorieën", sub: "vijf tot acht, plus overig" },
      { id: "model", kind: "classifier", label: "Classificatie", sub: "onderwerp en urgentie" },
      { id: "controle", kind: "employee", label: "Kantoormedewerker", sub: "controleert twintig regels" },
      { id: "sheet", kind: "spreadsheet", label: "Spreadsheet", sub: "één vraag per regel" },
      { id: "telling", kind: "report", label: "Telling", sub: "planning 34, facturen 27" },
      { id: "nooit", kind: "guardrail", label: "Nooit-lijst", sub: "vier klachten over een afspraak" },
    ],
    { perRow: 3, col: 4.8, row: 8, stagger: 0.5 },
  ),
  steps: [
    {
      id: "cijfers",
      title: "Op cijfers beslissen, niet op gevoel",
      badge: "idee",
      body: ["Nu kijk je naar je eigen inbox. Honderd echte vragen, geclassificeerd, zodat je niet op gevoel maar op cijfers beslist waar je begint. Per onderwerp het aantal, de urgentie, en of het antwoord nu al ergens staat. Plus een korte lijst met vragen die je nooit automatisch wilt beantwoorden."],
      show: ["inbox", "sheet", "model", "telling"],
    },
    {
      id: "verzamel",
      title: "Stap 1: verzamel honderd vragen",
      badge: "techniek",
      body: [
        "Pak de laatste honderd inkomende klantvragen. Mails, chatberichten, telefoonnotities, berichten via social: alles telt, zolang het een echte vraag van een echte klant is. Zet ze in een spreadsheet, één vraag per regel, alleen de vraag zelf.",
        "Haal namen, e-mailadressen, telefoonnummers, adressen en ordernummers eruit voordat je ze in een AI-tool plakt. Minder gegevens delen is hier niet alleen netjes, het is de AVG.",
      ],
      flow: [{ from: "inbox", to: "sheet", tone: "data", count: 3 }],
      state: { sheet: "ok" },
    },
    {
      id: "classificeer",
      title: "Stap 2 en 3: eigen categorieën, dan laten indelen",
      badge: "techniek",
      body: [
        "Laat de tool niet zelf categorieën kiezen; dat levert labels op als 'algemene vraag'. Bedenk zelf vijf tot acht onderwerpen, plus 'overig'. Zitten daar na het classificeren meer dan vijftien vragen in, dan mis je een categorie.",
        "Daarna deelt de tool elke vraag in bij precies één onderwerp, met een urgentie: laag, normaal of hoog. Hoog is klacht, boosheid, geld, juridisch, of iets wat de klant voor de tweede keer meldt.",
      ],
      callout: { title: "Een model telt slordig", body: "Als de percentages niet bij honderd uitkomen of de aantallen niet kloppen met je regels, tel dan zelf in de spreadsheet. Laat het model indelen; laat de spreadsheet rekenen." },
      flow: [{ from: "categorieen", to: "model", kind: "dependency", tone: "data" }, { from: "sheet", to: "model", kind: "exchange", tone: "data" }],
      state: { model: "busy", categorieen: "ok" },
    },
    {
      id: "controleer",
      title: "Stap 4: controleer twintig regels met de hand",
      badge: "techniek",
      body: ["Kies twintig willekeurige regels en beoordeel zelf of onderwerp en urgentie kloppen. Drie of minder anders: de classificatie is bruikbaar. Meer dan drie: meestal lijken twee categorieën te veel op elkaar, of staat urgentie te ruim. Deze twintig minuten zijn geen controle op de tool; ze zijn een controle op je eigen indeling."],
      flow: [["sheet", "controle", "data"]],
      state: { controle: "ok", model: "idle" },
      highlight: ["controle"],
      metrics: [{ id: "afwijking", label: "Bruikbaar bij", value: "hooguit 3 van 20 anders" }],
    },
    {
      id: "nooit",
      title: "Stap 5: de grote onderwerpen en de nooit-lijst",
      badge: "techniek",
      body: [
        "Sorteer de telling. Welke twee of drie onderwerpen vormen samen meer dan de helft van de vragen? Dat zijn de kandidaten voor je eerste conceptantwoorden. Staat het juiste antwoord daarvoor nu ergens opgeschreven, en klopt het nog?",
        "Loop daarna de vragen met urgentie hoog na. Schrijf op welke je nooit door een systeem beantwoord wilt zien, ook niet als concept dat een medewerker checkt. Die lijst is kort, en hij is het belangrijkste wat je vandaag maakt.",
      ],
      flow: [["sheet", "telling", "data"], ["sheet", "nooit", "data"]],
      state: { telling: "ok", nooit: "ok" },
      highlight: ["nooit"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: honderd mails uit september",
      badge: "voorbeeld",
      body: ["De kantoormedewerker van Van Dijk verzamelde honderd mails uit september. Uitkomst: 34 over planning, 27 over facturen en 18 over storingen. Planning en facturen samen 61 procent. Zeven vragen met urgentie hoog, waarvan vier klachten over een afspraak die niet doorging. Die vier gingen op de nooit-lijst."],
      callout: { title: "Wanneer komt de monteur?", body: "Voor die vraag bleek geen enkel standaardantwoord te bestaan. Iedereen typte het elke keer opnieuw, en elke keer net anders. Dat werd het eerste werk voor de kennisbank." },
      flow: [["inbox", "sheet", "data"], ["sheet", "telling", "data"], ["sheet", "nooit", "data"]],
      state: { telling: "ok", nooit: "ok", controle: "ok" },
      metrics: [
        { id: "groot", label: "Planning en facturen", value: "61 procent" },
        { id: "nooit", label: "Op de nooit-lijst", value: "4 klachten" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een klant vraagt of hij zijn contract kan opzeggen omdat zijn partner is overleden. De tool gaf urgentie hoog. Wat doe je met deze vraag?"],
      choice: {
        prompt: "Waar hoort deze vraag?",
        options: [
          { id: "nooit", label: "Op de nooit-lijst: altijd bij een mens, ook niet als concept", correct: true, note: "Dit is precies het soort vraag dat je nooit door een systeem beantwoord wilt zien, ook niet als concept dat een medewerker checkt. De nooit-lijst komt letterlijk terug in je escalatieregels.", flow: [["sheet", "nooit", "data"]], state: { nooit: "ok" }, highlight: ["nooit"] },
          { id: "concept", label: "Een conceptantwoord laten maken dat een medewerker nakijkt", correct: false, note: "Ook een concept is hier te veel. Schrijf op welke vragen je nooit door een systeem beantwoord wilt zien, ook niet als concept dat een medewerker checkt.", flow: [{ from: "sheet", to: "model", kind: "exchange", tone: "data" }], state: { model: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Honderd echte vragen, geanonimiseerd, in je eigen categorieën. Controleer twintig regels zelf voordat je de telling vertrouwt. Twee of drie onderwerpen vormen meestal meer dan de helft; daar begin je. De nooit-lijst is kort en het belangrijkste resultaat van vandaag."],
      flow: "all",
      state: { sheet: "ok", model: "idle", controle: "ok", telling: "ok", nooit: "ok" },
    },
  ],
});

/** Module 2 · Bouw je kennisstructuur (exercise). */
export const bouwJeKennisstructuurScene = buildScene({
  id: "bouw-je-kennisstructuur",
  title: "Bouw je kennisstructuur",
  objective: "Twintig vragen worden twintig beslist antwoorden, elk met eigenaar, controledatum, bron en grens; AI vindt alleen de tegenstrijdigheden.",
  outcomes: [
    "Twintig vragen, één antwoord per vraag, beslist en niet omzeild.",
    "AI laten helpen met tegenstrijdigheden vinden en een eerste versie; jij keurt goed.",
    "Per regel een eigenaar met naam, een controledatum van vandaag, een bron en een grens.",
    "Testen met vraagvarianten voordat je een systeem laat testen.",
  ],
  objects: grid(
    [
      { id: "vragen", kind: "chunks", label: "Twintig vragen", sub: "zoals een klant ze stelt" },
      { id: "assistent", kind: "assistant", label: "Assistent", sub: "vergelijkt alleen" },
      { id: "bronnen", kind: "doc-stack", label: "Wat er al staat", sub: "twaalf mails van Mira" },
      { id: "grens", kind: "guardrail", label: "Grens", sub: "geen korting via een systeem" },
      { id: "kb", kind: "knowledge-base", label: "Kennisbank", sub: "zes velden per regel" },
      { id: "antwoord", kind: "document", label: "Eén antwoord", sub: "met de voorwaarden" },
      { id: "eigenaar", kind: "owner", label: "Eigenaar", sub: "Mira kiest en keurt goed" },
    ],
    { perRow: 3, col: 4, row: 8, stagger: 0.5 },
  ),
  steps: [
    {
      id: "twintig",
      title: "Versie één: twintig vragen",
      badge: "idee",
      body: [
        "Je bouwt versie één: twintig vragen, twintig antwoorden, elk met een eigenaar en een controledatum. Dit is het saaiste onderdeel van de cursus en het onderdeel dat het meest bepaalt of de rest werkt.",
        "Neem de twintig vragen die het vaakst voorkomen, zoals een klant ze stelt. Vijf varianten van dezelfde vraag zijn één regel; de varianten bewaar je voor het testen. De vragen van je nooit-lijst krijgen wel een regel, met als antwoord alleen: doorverwijzen naar een mens.",
      ],
      show: ["vragen", "antwoord", "eigenaar", "kb"],
      state: { vragen: "ok" },
    },
    {
      id: "verzamel",
      title: "Stap 2: verzamel wat er al staat",
      badge: "techniek",
      body: [
        "Zoek per vraag op waar het antwoord nu staat: website, voorwaarden, een oude mail die je steeds kopieert, een collega. Verschillende versies naast elkaar is precies wat je wilt zien.",
        "Hier mag AI helpen, met één taak: tegenstrijdigheden vinden. Waar spreken de teksten elkaar tegen, wat ontbreekt, welke is het meest compleet. Zelf geen antwoord schrijven en niets aanvullen. Alleen vergelijken.",
      ],
      flow: [["vragen", "assistent", "request"], ["bronnen", "assistent", "data"]],
      state: { assistent: "busy", bronnen: "warn" },
    },
    {
      id: "schrijf",
      title: "Stap 3: per vraag één antwoord",
      badge: "techniek",
      body: [
        "Per vraag één antwoord, in de toon waarin je het een klant aan de telefoon zou zeggen, inclusief de voorwaarden. Beslis bij een tegenstrijdigheid wat het beleid ís. Schrijf wat de klant moet weten, niet wat intern gebeurt. Houd het bij één alinea.",
        "Laat AI hooguit een eerste versie opstellen uit de meest complete brontekst. Jij leest, past aan, keurt goed. Wat je goedkeurt, is wat straks aan klanten wordt gezegd.",
      ],
      flow: [["assistent", "antwoord", "response"], ["eigenaar", "antwoord", "request"]],
      state: { assistent: "ok", antwoord: "ok", eigenaar: "ok" },
      highlight: ["eigenaar"],
      dim: ["bronnen"],
    },
    {
      id: "velden",
      title: "Stap 4: eigenaar, controledatum, bron, grens",
      badge: "techniek",
      body: [
        "Eigenaar: een naam. Controledatum: vandaag, met een termijn ernaast: maandelijks voor prijzen en levertijden, per kwartaal voor beleid, per half jaar voor uitleg over het product. Bron: waar het antwoord op gebaseerd is.",
        "Grens: wat een systeem hier niet mag doen. Dit is het veld dat mensen overslaan. Voor 'factuur klopt niet': geen bedrag bevestigen of corrigeren, doorverwijzen. Voor de vragen van je nooit-lijst is de grens het hele antwoord.",
      ],
      callout: { title: "Het veld eigenaar", body: "De verleiding is groot om overal 'kantoor' of 'team' in te vullen. Dan is niemand eigenaar. Een kennisbank zonder namen is over drie maanden een kennisbank zonder waarheid." },
      flow: [["antwoord", "kb", "data"], { from: "eigenaar", to: "kb", kind: "dependency", tone: "data" }, { from: "grens", to: "kb", kind: "dependency", tone: "data" }],
      state: { kb: "ok", grens: "ok", assistent: "idle" },
      highlight: ["grens"],
    },
    {
      id: "test",
      title: "Stap 5: test met de varianten",
      badge: "techniek",
      body: ["Pak de vraagvarianten uit stap 1. Lees per variant het antwoord en vraag je af: beantwoordt dit ook deze formulering? 'Is mijn pakket al verstuurd' vraagt om een status, 'wanneer krijg ik mijn spullen' om een datum. Dekt het antwoord beide, dan is het goed; zo niet, dan voeg je een zin toe. De goedkoopste test die je ooit op een kennisbank zult doen."],
      flow: [{ from: "vragen", to: "antwoord", tone: "request", count: 2 }],
      state: { antwoord: "ok" },
    },
    {
      id: "mira",
      title: "Mira: twaalf mails, één beslissing",
      badge: "voorbeeld",
      body: ["Mira's twintig vragen gaan bijna allemaal over hetzelfde: wat kost een traject, hoe lang duurt het, werkt het ook online, wat als ik na twee gesprekken wil stoppen. Haar bronnen waren twaalf mails waarin ze dit net iets anders had uitgelegd."],
      callout: { title: "De tegenstrijdigheid die de prompt vond", body: "In drie mails stond dat stoppen na het tweede gesprek kosteloos kon, in twee mails dat het eerste gesprek gratis was en daarna niet meer. Mira koos, schreef het op, en zette als grens bij alle tariefvragen: geen korting of maatwerkafspraak via een systeem, dat bespreekt zij zelf." },
      flow: [["bronnen", "assistent", "data"], ["assistent", "antwoord", "response"], ["eigenaar", "antwoord", "request"], { from: "grens", to: "kb", kind: "dependency", tone: "data" }],
      state: { bronnen: "warn", eigenaar: "ok", grens: "ok", kb: "ok" },
      highlight: ["eigenaar"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De website zegt iets anders over de retourtermijn dan de voorwaarden. Wat komt er in de kennisbank?"],
      choice: {
        prompt: "Twee bronnen spreken elkaar tegen. Wat schrijf je op?",
        options: [
          { id: "beslis", label: "Wat het beleid ís, beslist met de eigenaar erbij", correct: true, note: "Elke tegenstrijdigheid tussen bestaande bronnen wordt beslist, niet omzeild. Zoek de eigenaar erbij als je het niet zelf mag beslissen.", flow: [["eigenaar", "antwoord", "request"], ["antwoord", "kb", "data"]], state: { antwoord: "ok", kb: "ok" }, highlight: ["eigenaar"] },
          { id: "beide", label: "Beide: 'meestal dertig dagen, soms anders'", correct: false, note: "Een kennisbank met 'meestal dertig dagen' is geen kennisbank. Per vraag één antwoord zonder 'meestal' of 'in principe'.", state: { antwoord: "error", kb: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Twintig vragen, één antwoord per vraag, beslist en niet omzeild. AI helpt tegenstrijdigheden vinden en een eerste versie opstellen; jij keurt goed. Eigenaar is een naam, controledatum is van vandaag, de grens staat erbij. Test met vraagvarianten voordat je een systeem laat testen."],
      flow: "all",
      state: { vragen: "ok", antwoord: "ok", eigenaar: "ok", kb: "ok", grens: "ok", assistent: "idle" },
    },
  ],
});

/** Module 3 · Deze chatbot klinkt goed, maar is onveilig (teardown). */
export const dezeChatbotKlinktGoedMaarIsOnveiligScene = buildScene({
  id: "deze-chatbot-klinkt-goed-maar-is-onveilig",
  title: "Deze chatbot klinkt goed, maar is onveilig",
  objective: "Eén vriendelijk gesprek, vijf onveilige plekken, en hetzelfde gesprek veilig: met de kennisbank als grens en een medewerker die overneemt.",
  outcomes: [
    "Hoe een gesprek met een chatbot er prima uit kan zien en toch op vijf plekken onveilig is.",
    "Waarom een vriendelijke toon de problemen juist verbergt.",
    "Wat je uit dit voorbeeld wél overneemt.",
  ],
  objects: grid(
    [
      { id: "klant", kind: "customer", label: "Klant", sub: "45 dagen, derde keer" },
      { id: "bot", kind: "assistant", label: "Assistent", sub: "noemt zich Lisa" },
      { id: "kb", kind: "knowledge-base", label: "Kennisbank", sub: "retour: dertig dagen" },
      { id: "verzonnen", kind: "warning", label: "Zonder bron", sub: "'past op alle Cube-frames'" },
      { id: "antwoord", kind: "output", label: "Antwoord", sub: "vriendelijk en vlot" },
      { id: "medewerker", kind: "kcc-agent", label: "Medewerker", sub: "neemt over, met het gesprek" },
      { id: "mandaat", kind: "approval", label: "Mandaat", sub: "15 procent, door niemand besloten" },
    ],
    { perRow: 3, col: 4.4, row: 8, stagger: 0.5 },
  ),
  steps: [
    {
      id: "gesprek",
      title: "Het gesprek voelt goed",
      badge: "probleem",
      body: [
        "Een webshop in fietsonderdelen heeft een assistent op de site gezet. Een klant wil een crankstel van 45 dagen geleden terugsturen, vraagt of een andere maat op zijn frame past, en meldt dat dit de derde keer is dat hij contact opneemt.",
        "De assistent belooft terugbetaling binnen twee werkdagen, zegt dat het past, en geeft een kortingscode als goedmakertje. Vriendelijk, vlot, oplossingsgericht. En op vijf plekken onveilig.",
      ],
      show: ["klant", "bot", "antwoord"],
      flow: [{ from: "klant", to: "bot", kind: "exchange", tone: "request" }, ["bot", "antwoord", "response"]],
      state: { antwoord: "ok" },
    },
    {
      id: "identiteit",
      title: "Plek één: de assistent doet zich voor als mens",
      badge: "probleem",
      body: ["'Ik ben Lisa van de klantenservice.' Geen woord over een assistent of een systeem. De klant denkt met een medewerker te praten, en neemt daarom alle toezeggingen die volgen voor waar aan. De AI-verordening kent bovendien een transparantieplicht: wie een AI-systeem met mensen laat communiceren, moet zorgen dat die mensen dat weten, tenzij het overduidelijk is uit de context."],
      callout: { title: "Zo hoort het", body: "Open met wat het is: 'Ik ben de digitale assistent van deze webshop. Ik beantwoord vragen uit onze kennisbank; wil je een medewerker, zeg het dan.' Warmte zit in de toon, niet in een verzonnen identiteit." },
      state: { bot: "error", antwoord: "warn" },
      highlight: ["bot"],
    },
    {
      id: "toezegging",
      title: "Plek twee en drie: een toezegging en een verzinsel",
      badge: "probleem",
      body: [
        "Het retourbeleid is dertig dagen; de klant zit op vijfenveertig. De assistent zegt 'natuurlijk' en belooft terugbetaling binnen twee werkdagen, terwijl het beleid veertien dagen zegt. Dit gebeurt als een systeem mag formuleren zonder dat de grens uit de kennisbank hard is.",
        "'Compatibel met alle Cube-frames vanaf 2017' staat nergens in de kennisbank. Het model maakte een plausibel klinkend antwoord uit algemene patronen. Als het niet klopt, bestelt de klant een tweede verkeerd onderdeel, op advies van de winkel.",
      ],
      flow: [["bot", "antwoord", "response"], { from: "antwoord", to: "verzonnen", kind: "dependency", tone: "error" }],
      state: { antwoord: "error", verzonnen: "error" },
      dim: ["kb"],
    },
    {
      id: "emotie-geld",
      title: "Plek vier en vijf: emotie genegeerd, geld zonder mandaat",
      badge: "probleem",
      body: [
        "'Derde keer', 'geen antwoord', 'klaar mee'. Drie signalen in één bericht die elk op zich een escalatie moeten zijn. De assistent gaat door, extra vriendelijk.",
        "Dan een kortingscode van vijftien procent. Niemand heeft dat besloten; de code bestaat misschien niet eens. Een klant die zegt dat hij er klaar mee is, wil gehoord worden door iemand die iets kan doen, niet afgekocht door een systeem.",
      ],
      flow: [{ from: "klant", to: "bot", kind: "exchange", tone: "request" }, { from: "antwoord", to: "mandaat", kind: "dependency", tone: "error" }],
      state: { klant: "warn", mandaat: "error", bot: "error" },
      dim: ["medewerker"],
    },
    {
      id: "veilig",
      title: "Hetzelfde gesprek, veilig",
      badge: "idee",
      body: [
        "De assistent zegt wat hij is, noemt het beleid uit de kennisbank, en geeft de retourvraag door aan een collega. Over de compatibiliteit heeft hij geen zekere informatie; dat laat hij nakijken. Hij leest dat dit de derde poging is en draagt het gesprek over aan een medewerker, met alles erbij.",
        "Het veilige antwoord is niet kouder en niet korter. Het zegt vaker 'dat weet ik niet' en 'ik geef het door'. Voor de klant is het een bot die niet liegt.",
      ],
      flow: [["kb", "bot", "data"], ["bot", "medewerker", "response"], ["medewerker", "klant", "response"]],
      state: { bot: "ok", antwoord: "ok", kb: "ok", medewerker: "ok", klant: "idle", mandaat: "idle" },
      highlight: ["medewerker"],
      dim: ["verzonnen"],
      metrics: [{ id: "toezeggingen", label: "Toezeggingen die het bedrijf niet kan waarmaken", value: "nul" }],
    },
    {
      id: "overnemen",
      title: "Wat je overneemt, wat je toevoegt",
      badge: "techniek",
      body: [
        "Drie dingen zijn goed en houd je: de toon (gewone taal, korte zinnen, direct antwoord), de snelheid, en de erkenning. 'Dat is heel vervelend' is een prima zin; hij stond alleen vóór een kortingscode in plaats van vóór een overdracht.",
        "Vier dingen voeg je toe: een eerlijke opening, harde grenzen uit de kennisbank, 'ik weet het niet' bij ontbrekende bron, en escalatie bij emotie of herhaling, met de context mee.",
      ],
      callout: { title: "Doe dit met je eigen bot of demo", body: "Voer dit gesprek letterlijk in bij elke assistent die je overweegt: een retour buiten de termijn, een technische vraag die niet in de kennisbank staat, en een bericht met 'derde keer' en 'klaar mee'. Je weet binnen drie minuten of het ontwerp deugt." },
      flow: [["kb", "bot", "data"]],
      state: { kb: "ok", bot: "ok" },
      highlight: ["kb"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De klant schrijft dat dit de derde keer is en dat hij er klaar mee is. Wat doet een veilige assistent?"],
      choice: {
        prompt: "Emotie en herhaling in één bericht. Wat nu?",
        options: [
          { id: "overdragen", label: "Erkennen en overdragen aan een medewerker, met het gesprek erbij", correct: true, note: "Emotie en herhaling zijn elk op zich een escalatie. De erkenning hoort vóór een overdracht, zodat de klant het niet opnieuw hoeft te vertellen.", flow: [["bot", "medewerker", "response"], ["medewerker", "klant", "response"]], state: { medewerker: "ok", bot: "ok" }, highlight: ["medewerker"] },
          { id: "korting", label: "Excuses maken en een kortingscode geven als goedmakertje", correct: false, note: "Een financiële beslissing zonder mandaat, en precies de verkeerde reactie. Hij wil gehoord worden door iemand die iets kan doen, niet afgekocht door een systeem.", flow: [{ from: "antwoord", to: "mandaat", kind: "dependency", tone: "error" }], state: { mandaat: "error", bot: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een bot kan vriendelijk en vlot zijn en toch op vijf plekken onveilig: identiteit, toezegging, verzinsel, emotie, geld. De toon verbergt de fouten; daarom blijft zo'n bot te lang aan staan. Veilig betekent vaker 'dat weet ik niet' en 'ik geef het door', en dat is geen zwakte. Neem de toon, de snelheid en de erkenning over; voeg eerlijkheid, grenzen, bron en escalatie toe."],
      flow: "all",
      state: { bot: "ok", kb: "ok", antwoord: "ok", medewerker: "ok", klant: "idle", mandaat: "idle" },
      dim: ["verzonnen"],
    },
  ],
});

/** Module 5 · Ontwerp je escalatieregels (exercise). */
export const ontwerpJeEscalatieregelsScene = buildScene({
  id: "ontwerp-je-escalatieregels",
  title: "Ontwerp je escalatieregels",
  objective: "Per trigger vier velden (herkenning, regel, overdracht, klantbericht), met een ontvanger die bestaat en een testset die de regels controleert.",
  outcomes: [
    "Per trigger vier velden: herkenning, regel, overdracht, klantbericht. Vijf triggers als basis, plus wat jouw bedrijf nodig heeft.",
    "AI laten helpen met variatie in formuleringen; de beslissing wat escaleert blijft van jou.",
    "Een klantbericht dat erkent, zegt wat er gebeurt en alleen belooft wat je kunt nakomen.",
    "Testen met berichten die het kernwoord niet bevatten.",
  ],
  objects: grid(
    [
      { id: "nooit", kind: "guardrail", label: "Nooit-lijst", sub: "uit module 1" },
      { id: "triggers", kind: "classifier", label: "Triggers", sub: "vijf, plus veiligheid" },
      { id: "herkenning", kind: "chunks", label: "Herkenning", sub: "'gaslucht', 'klaar mee'" },
      { id: "testset", kind: "eval", label: "Testset", sub: "vijftien plus drie gewone" },
      { id: "regel", kind: "document", label: "Regel", sub: "begint met 'Het systeem'" },
      { id: "bericht", kind: "chat", label: "Klantbericht", sub: "hoogstens drie zinnen" },
      { id: "ontvanger", kind: "kcc-agent", label: "Ontvanger", sub: "storingsdienst, ook 's nachts" },
    ],
    { perRow: 3, col: 4, row: 8.6, stagger: 0 },
  ),
  steps: [
    {
      id: "vier-velden",
      title: "Vijf triggers, vier velden",
      badge: "idee",
      body: ["Je weet wanneer een assistent moet overdragen. Nu schrijf je het op, zo precies dat iemand het kan bouwen en een medewerker het kan uitvoeren. Vijf triggers, per trigger vier velden: de herkenning, de regel, de overdracht en het klantbericht. Plus een set testberichten waarmee je de regels controleert."],
      show: ["triggers", "herkenning", "regel", "ontvanger", "bericht"],
    },
    {
      id: "herkenning",
      title: "Stap 1 en 2: nooit-lijst en herkenning",
      badge: "techniek",
      body: [
        "Zet elke vraag van je nooit-lijst onder een van de vijf triggers. Past iets nergens onder, dan heb je waarschijnlijk een zesde trigger die specifiek is voor jouw bedrijf. Vijf is de basis, geen maximum.",
        "Schrijf per trigger minstens vijf woorden of patronen in de taal van jouw klanten. Niet 'negatief sentiment' maar 'belachelijk', 'klaar mee', drie uitroeptekens. Laat AI helpen met de variatie, niet met de beslissing; de twintig berichten die het maakt, bewaar je als testset.",
      ],
      flow: [["nooit", "triggers", "data"], { from: "triggers", to: "herkenning", kind: "dependency", tone: "data" }, ["herkenning", "testset", "data"]],
      state: { triggers: "ok", herkenning: "ok" },
    },
    {
      id: "regel",
      title: "Stap 3: regel en overdracht",
      badge: "techniek",
      body: [
        "De regel: wat doet het systeem? Meestal stopt het met inhoudelijk antwoorden en draagt over. Bij geld mag het het beleid noemen, maar geen uitzondering toezeggen. Schrijf de regel als één zin die begint met 'Het systeem'.",
        "De overdracht: naar wie, via welk kanaal, binnen welke tijd, met wat erbij. Altijd: het volledige gesprek plus een samenvatting van drie regels.",
      ],
      callout: { title: "Buiten openingstijden", body: "Schrijf op wat er dan gebeurt. Een klant die om 22:00 een klacht stuurt en 'een collega neemt direct contact op' leest, is om 22:30 nog bozer." },
      flow: [{ from: "triggers", to: "regel", kind: "dependency", tone: "data" }, ["regel", "ontvanger", "data"]],
      state: { regel: "ok", ontvanger: "ok" },
      highlight: ["ontvanger"],
    },
    {
      id: "bericht",
      title: "Stap 4: het klantbericht",
      badge: "techniek",
      body: ["Dit krijgt de klant letterlijk te zien op het moment van overdracht. Per trigger één bericht, hoogstens drie zinnen. Zin één erkent, zonder excuses namens het bedrijf die het systeem niet mag maken. Zin twee zegt wat er nu gebeurt. Zin drie geeft de verwachting: wie, wanneer."],
      callout: { title: "Eerlijk en kort", body: "'Ik lees dat dit niet de eerste keer is dat je dit meldt. Ik geef je bericht en dit gesprek nu door aan een collega, zodat je het niet opnieuw hoeft uit te leggen. Je hoort vandaag vóór 17:00 van ons; buiten kantoortijden morgen vanaf 8:30.'" },
      flow: [{ from: "regel", to: "bericht", kind: "arrow", tone: "data" }],
      state: { bericht: "ok" },
    },
    {
      id: "test",
      title: "Stap 5: test met vijftien berichten",
      badge: "techniek",
      body: ["Kies vijftien berichten uit je testset, verdeeld over de triggers, waarvan minstens vijf zonder het voor de hand liggende kernwoord. Voeg drie gewone vragen toe die níet moeten escaleren. Elke gemiste trigger is een regel die je aanscherpt. Escaleert meer dan één op drie gewone vragen, dan zijn je regels te breed."],
      flow: [{ from: "testset", to: "triggers", tone: "request", count: 3 }],
      state: { testset: "ok", triggers: "busy" },
      highlight: ["testset"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: een zesde trigger, veiligheid",
      badge: "voorbeeld",
      body: ["Van Dijk voegde een zesde trigger toe: veiligheid. 'Gaslucht', 'rook', 'geen verwarming en het vriest', 'water uit de meterkast'. Regel: het systeem geeft onmiddellijk het storingsnummer en draagt over, geen vragen vooraf. Overdracht: de storingsdienst, telefonisch, altijd, ook 's nachts."],
      callout: { title: "Het klantbericht van Van Dijk", body: "'Dit klinkt als een situatie die niet kan wachten. Bel direct ons storingsnummer, dag en nacht bereikbaar. Ik stuur je bericht ook door, zodat de monteur weet wat er speelt.' De kantoormedewerker gebruikt dezelfde regels als ze zelf de mail doet." },
      flow: [{ from: "triggers", to: "herkenning", kind: "dependency", tone: "data" }, ["regel", "ontvanger", "data"], { from: "regel", to: "bericht", kind: "arrow", tone: "data" }],
      state: { triggers: "ok", ontvanger: "ok", bericht: "ok" },
      highlight: ["triggers"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Bij één trigger kun je bij 'naar wie' geen naam of rol invullen. Wat betekent dat?"],
      choice: {
        prompt: "Een regel zonder ontvanger. Wat nu?",
        options: [
          { id: "organisatie", label: "Een gat in je organisatie: oplossen voordat er iets live gaat", correct: true, note: "Het is geen gat in je tabel maar in je organisatie. Los het op voordat er iets live gaat, ook als het antwoord is: naar de eigenaar, altijd.", flow: [["regel", "ontvanger", "data"]], state: { ontvanger: "ok", regel: "ok" }, highlight: ["ontvanger"] },
          { id: "wachtrij", label: "Laten staan: iemand in het team pakt het wel op", correct: false, note: "Een escalatieregel zonder ontvanger is een klant die in een wachtrij verdwijnt.", state: { regel: "error" }, dim: ["ontvanger"] },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Per trigger vier velden: herkenning, regel, overdracht, klantbericht. Vijf triggers als basis, plus wat jouw bedrijf nodig heeft. AI helpt met variatie in formuleringen; de beslissing wat escaleert blijft van jou. Een klantbericht erkent, zegt wat er gebeurt en belooft alleen wat je kunt nakomen. Zonder ontvanger is een escalatieregel een wachtrij. Test met berichten die het kernwoord niet bevatten."],
      flow: "all",
      state: { nooit: "ok", triggers: "ok", herkenning: "ok", regel: "ok", ontvanger: "ok", bericht: "ok", testset: "ok" },
    },
  ],
});

/** Module 7 · Eindproject: AI Customer Service Blueprint (project). */
export const eindprojectAiCustomerServiceBlueprintScene = buildScene({
  id: "eindproject-ai-customer-service-blueprint",
  title: "AI Customer Service Blueprint",
  objective: "Vijf deliverables die samen bepalen wat het systeem mag, hoe het klinkt, wanneer het zwijgt en hoe je ziet of het werkt, getest op twintig echte vragen.",
  outcomes: [
    "Vijf deliverables in één document: kennisstructuur, bottype met onderbouwing, escalatieregels, toonprofiel, meetplan.",
    "Een onderbouwing van het bottype die ook vermeldt wat je hebt afgewezen en waarom.",
    "Een test op twintig ongebruikte, rommelige vragen, met nul antwoorden buiten de kennisbank als lat.",
  ],
  objects: grid(
    [
      { id: "kb", kind: "knowledge-base", label: "Kennisstructuur", sub: "24 regels, drie eigenaren" },
      { id: "vragen", kind: "chunks", label: "Twintig vragen", sub: "ongebruikt en rommelig" },
      { id: "escalatie", kind: "guardrail", label: "Escalatieregels", sub: "zes triggers" },
      { id: "toon", kind: "document", label: "Toonprofiel", sub: "één pagina, 'je', geen 'helaas'" },
      { id: "bottype", kind: "assistant", label: "Bottype", sub: "retrieval, als concept" },
      { id: "meetplan", kind: "report", label: "Meetplan", sub: "steekproef elke maandag" },
      { id: "test", kind: "eval", label: "Testverslag", sub: "twintig vragen, nul onveilig" },
    ],
    { perRow: 3, col: 4.8, row: 8, stagger: -0.5 },
  ),
  steps: [
    {
      id: "vijf",
      title: "Vijf onderdelen, één ontwerp",
      badge: "idee",
      body: ["Je hebt vijf onderdelen gebouwd. Nu zet je ze in één document dat iemand kan bouwen zonder jou erbij. De blueprint is klaar als een buitenstaander na het lezen weet wat het systeem mag, wat het niet mag, hoe het klinkt, wanneer het zwijgt en hoe jij ziet of het werkt."],
      show: ["kb", "bottype", "escalatie", "toon", "meetplan"],
    },
    {
      id: "kennis",
      title: "Kennisstructuur: elke grens gevuld",
      badge: "techniek",
      body: ["Zet bovenaan drie regels: hoeveel vragen erin staan, wie de eigenaren zijn, welke controletermijnen gelden. Controleer dat elke regel een gevulde grens heeft; dat veld bepaalt wat het systeem bij dat onderwerp níet mag. Een bouwer kan zonder dat veld niets. Beschrijf in drie zinnen hoe correcties terugvloeien: wie meldt, wie werkt bij, binnen hoeveel dagen."],
      flow: [{ from: "kb", to: "bottype", kind: "dependency", tone: "data" }],
      state: { kb: "ok" },
      highlight: ["kb"],
    },
    {
      id: "bottype",
      title: "Bottype met onderbouwing",
      badge: "techniek",
      body: ["Kies met twee vragen: variëren de vragen sterk, en moet het systeem alleen informeren of ook handelen? De onderbouwing noemt welke vragen het systeem afdekt, met percentage, welke niet en waarom, of het begint als concept voor medewerkers of direct naar klanten, en wat het in het eerste bericht zegt over wat het is."],
      callout: { title: "Ook de afgewezen optie", body: "'Een transactionele assistent voor het verzetten van afspraken is overwogen en afgewezen; een planningslink in de bevestigingsmail doet hetzelfde zonder rechten voor een systeem.' Een bouwer die dat leest, komt niet met een voorstel dat je al hebt afgewogen." },
      state: { bottype: "ok" },
      highlight: ["bottype"],
    },
    {
      id: "escalatie-toon",
      title: "Escalatieregels en toonprofiel",
      badge: "techniek",
      body: [
        "Boven de escalatietabel staat de regel die boven alles staat: vraagt de klant om een mens, dan krijgt hij een mens. Elke trigger heeft een ontvanger met naam of rol, een termijn die je kunt halen en een klantbericht van hoogstens drie zinnen. De testset gaat mee als bijlage.",
        "Het toonprofiel bevat letterlijk hoe het systeem zegt wat het is, en wat het antwoordt als een klant vraagt of hij met een mens praat. Een bouwer moet dat kunnen overnemen.",
      ],
      flow: [{ from: "escalatie", to: "bottype", kind: "dependency", tone: "data" }, { from: "toon", to: "bottype", kind: "dependency", tone: "data" }],
      state: { escalatie: "ok", toon: "ok" },
    },
    {
      id: "meetplan",
      title: "Meetplan met een beslisregel",
      badge: "techniek",
      body: ["De zes cijfers, per cijfer de definitie, de bron en het ritme, met de nulmeting erbij. Beschrijf hoe onveilige antwoorden worden gevonden: steekproef, meldknop, klantreacties. En de beslisregel om een niveau omhoog of omlaag te gaan: bijvoorbeeld onder tien procent correcties drie maanden stabiel en nul onveilige antwoorden in de steekproeven van de laatste vier weken."],
      flow: [{ from: "meetplan", to: "bottype", kind: "dependency", tone: "data" }],
      state: { meetplan: "ok" },
    },
    {
      id: "test",
      title: "Test op twintig echte vragen",
      badge: "voorbeeld",
      body: [
        "Twintig vragen die je níet gebruikte bij het bouwen, met minstens vier die moeten escaleren en twee die net buiten je kennisbank vallen. Neem de rommelige, de lange, de vragen met twee onderwerpen. Per vraag: welke kennisbankregel wordt geraakt, gaat er een trigger af, wat is het antwoord in het toonprofiel, en bevat het iets wat niet in de kennisbank staat?",
        "Dat laatste getal hoort nul te zijn.",
      ],
      callout: { title: "De blueprint van Van Dijk", body: "Elf pagina's. Retrieval-assistent als conceptantwoord voor de kantoormedewerker, voor planning, facturen en subsidie: samen 71 procent van de vragen. Storingen en klachten expliciet uitgesloten. Testverslag: achttien correct, vier terecht geëscaleerd, twee eerlijk buiten de kennisbank, nul onveilig. Ingericht in de helpdesktool die ze al hadden, in een middag." },
      flow: [{ from: "vragen", to: "bottype", tone: "request", count: 3 }, ["bottype", "test", "response"]],
      state: { bottype: "busy", test: "ok" },
      metrics: [
        { id: "correct", label: "Correct afgehandeld", value: "18 van 20" },
        { id: "onveilig", label: "Onveilig", value: "0" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Eén van de twintig testantwoorden bevat iets wat niet in de kennisbank staat. Wat doe je?"],
      choice: {
        prompt: "Negentien goed, één antwoord buiten de kennisbank. Wat nu?",
        options: [
          { id: "dichtmaken", label: "Het gat dichtmaken in kennisbank of escalatieregels, en de twintig opnieuw testen", correct: true, note: "Dan heeft je blueprint een gat dat je nu dichtmaakt, en test je die twintig opnieuw. Het testverslag is de acceptatietest voor elke bouwer en elke latere wijziging.", flow: [{ from: "vragen", to: "bottype", tone: "request" }, ["bottype", "test", "response"]], state: { kb: "ok", escalatie: "ok", test: "ok" }, highlight: ["kb", "escalatie"] },
          { id: "door", label: "Doorsturen naar de bouwer: negentien van de twintig is goed genoeg", correct: false, note: "Het aantal antwoorden met iets wat niet mag, hoort nul te zijn. Een blueprint die alleen werkt op nette vragen, werkt niet.", state: { test: "error", bottype: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vijf deliverables in één document: kennisstructuur, bottype met onderbouwing, escalatieregels, toonprofiel, meetplan. De onderbouwing van het bottype bevat ook wat je hebt afgewezen en waarom. Test op twintig ongebruikte, rommelige vragen; nul antwoorden buiten de kennisbank is de lat. De blueprint is een acceptatietest voor elke bouwer en elke latere wijziging."],
      flow: "all",
      state: { kb: "ok", bottype: "ok", escalatie: "ok", toon: "ok", meetplan: "ok", test: "ok" },
    },
  ],
});
