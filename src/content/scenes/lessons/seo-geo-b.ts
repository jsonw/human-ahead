import { buildScene, type ObjSpec } from "../patterns";

/**
 * Scènes voor de lessen van deze cursus die nog geen scène hadden (visual-first, golf 1–5).
 * Elke export eindigt op `Scene` en is gebouwd met `buildScene`; het register leest alle exports.
 *
 * Cursus 03 · SEO + GEO, tweede helft (modules 7–11). Elke zin in `body` komt uit de les;
 * het bedrijfsvoorbeeld zit in de `sub`-labels en de callouts.
 */

/**
 * Slangraster zoals in `buildScene`, met meer ruimte: kolommen 3,2 en rijen 7,5 in plaats van
 * 2,45 en 4,3. Zo blijft elk label (met ondertitel) onder zijn eigen object staan in plaats van
 * met een aanwijslijn uit te wijken naar de buren.
 */
function grid(objects: ObjSpec[], perRow: number, colStep = 3.2, rowStep = 7.5): ObjSpec[] {
  const rows = Math.ceil(objects.length / perRow);
  const r = (n: number) => Math.round(n * 100) / 100;
  return objects.map((o, i) => {
    const row = Math.floor(i / perRow);
    const inRow = Math.min(perRow, objects.length - row * perRow);
    let col = i % perRow;
    if (row % 2 === 1) col = inRow - 1 - col;
    const t = (col - (inRow - 1) / 2) * colStep;
    const d = (row - (rows - 1) / 2) * rowStep;
    return { ...o, at: [r(t + d), r(-t + d)] as [number, number] };
  });
}

/** Module 7 · Tien commerciële vragen formuleren (oefening). */
export const tienCommercieleVragenFormulerenScene = buildScene({
  id: "tien-commerciele-vragen-formuleren",
  title: "Tien commerciële vragen formuleren",
  objective: "Van twintig tot dertig ruwe klantvragen naar een monitorset van tien: streng gefilterd, gelabeld en een jaar bevroren.",
  outcomes: [
    "Tien vragen die klanten echt stellen vóór ze kiezen: commercieel, vast en zonder bedrijfsnaam. Vijf lokaal, vijf generiek.",
    "Breed verzamelen (gesprekken, inbox, formulier, brainstorm) en streng filteren.",
    "Per vraag onderwerp, intentie en locatie, en de concurrenten die je verwacht.",
    "De set vastleggen in AI Visibility en in het sjabloon, en een jaar niet aanraken.",
  ],
  objects: grid([
    { id: "klant", kind: "customer", label: "Klantvragen", sub: "gesprekken, inbox, formulier" },
    { id: "brainstorm", kind: "assistant", label: "Brainstorm", sub: "25 vragen; jij filtert" },
    { id: "ruw", kind: "chunks", label: "Ruwe vragen", sub: "twintig tot dertig, als zin" },
    { id: "regels", kind: "guardrail", label: "Drie regels", sub: "commercieel, vast, geen naam" },
    { id: "set", kind: "doc-stack", label: "Monitorset", sub: "Mira: zeven onderwerpen" },
    { id: "concurrenten", kind: "crowd", label: "Verwacht", sub: "twee of drie per vraag" },
    { id: "tool", kind: "spreadsheet", label: "AI Visibility", sub: "plus het sjabloon, met datum" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "waarom",
      title: "De vragen bepalen de meting",
      badge: "probleem",
      body: ["Alles wat je over zichtbaarheid gaat meten, hangt af van de vragen die je stelt. Verkeerde vragen geven een nulmeting die niets zegt en een trend die je verkeerd bijstuurt. Deze oefening levert tien vragen op die klanten echt stellen vóór ze kiezen."],
      show: ["klant", "ruw", "set", "tool"],
    },
    {
      id: "verzamelen",
      title: "Stap 1: verzamel ruwe vragen",
      badge: "techniek",
      body: [
        "Voeg toe uit vier bronnen: de laatste tien offerte- of kennismakingsgesprekken, je inbox, de formulierantwoorden van wie 'AI-assistent' aankruiste, en een brainstorm met een assistent. De assistent kent je klanten niet; jij wel.",
        "Streef naar twintig tot dertig ruwe vragen, als volledige zin met vraagteken. Niet 'warmtepomp Amersfoort' maar 'welke installateur in Amersfoort plaatst warmtepompen in een jaren-80-woning?'",
      ],
      flow: [{ from: "klant", to: "ruw", tone: "request", count: 3 }, ["brainstorm", "ruw", "response"]],
      state: { ruw: "ok" },
    },
    {
      id: "filteren",
      title: "Stap 2: filter op de drie regels",
      badge: "techniek",
      body: [
        "Commercieel: de vraag wordt gesteld door iemand die gaat kiezen. Vast: je kunt deze vraag over een jaar nog precies zo stellen. Niet gestuurd: geen bedrijfsnaam, ook niet van een concurrent.",
        "Houd er twaalf tot vijftien over. Kies daaruit de tien die het dichtst bij een opdracht liggen. Een vraag over kosten weegt zwaarder dan een vraag over een detail.",
      ],
      callout: { title: "Niet gestuurd", body: "'Is Studio Noord goed?' meet herkenning, niet vindbaarheid. 'Wat is een warmtepomp?' valt ook af; 'welke installateur kies ik voor een warmtepomp in een oudere woning?' blijft." },
      flow: [["ruw", "regels", "data"], ["regels", "set", "data"]],
      state: { regels: "ok", set: "ok" },
    },
    {
      id: "labelen",
      title: "Stap 3 en 4: verdeel, label, voorspel",
      badge: "techniek",
      body: [
        "Vijf met plaatsnaam of regio, vijf zonder. Elke vraag krijgt drie labels: onderwerp, intentie (kiezen, vergelijken, kosten, geschiktheid of aanpak) en locatie. Minimaal zes verschillende onderwerpen: tien vragen over hetzelfde onderwerp meten één pagina, geen bedrijf.",
        "Schrijf per vraag op wie je verwacht dat genoemd wordt: de twee of drie bedrijven die je in offertes tegenkomt. Dit is een voorspelling, geen meting.",
      ],
      flow: [{ from: "concurrenten", to: "set", kind: "dependency", tone: "data" }],
      state: { concurrenten: "ok" },
      highlight: ["set"],
    },
    {
      id: "vastleggen",
      title: "Stap 5: leg vast en bevries",
      badge: "techniek",
      body: ["Voeg elke vraag toe bij Gemonitorde vragen in AI Visibility: de vraag letterlijk, het onderwerp, de locatie en de verwachte concurrenten. Zet dezelfde tien ook in het sjabloon, met de datum van vandaag. De set is daarna een jaar bevroren; anders is de trend onleesbaar."],
      flow: [["set", "tool", "data"]],
      state: { tool: "ok" },
    },
    {
      id: "mira",
      title: "Mira's set",
      badge: "voorbeeld",
      body: ["Vier van Mira's tien: 'Welke loopbaancoach in Utrecht helpt bij een eerste leidinggevende functie?' (kiezen, Utrecht), 'Wat kost een coachingstraject van zes gesprekken voor een startende manager?' (kosten, landelijk), een vergelijkingsvraag en een vraag over online coaching (beide landelijk)."],
      callout: { title: "Mira Coaching", body: "Zeven onderwerpen over de hele set. Geen vraag met haar naam. Twee vragen die ze zeker verliest van grote coachingsplatforms, bewust erin gelaten." },
      highlight: ["set"],
      metrics: [
        { id: "onderwerpen", label: "Onderwerpen", value: "7" },
        { id: "verlies", label: "Bewust verloren vragen", value: "2" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Bij het kiezen van de laatste tien zie je drie vragen waarvan je denkt dat je ze nu al wint. Neem je ze op?"],
      choice: {
        prompt: "Welke tien kies je?",
        options: [
          { id: "opdracht", label: "De tien die het dichtst bij een opdracht liggen, ook als ik ze nu verlies", correct: true, note: "De set is een meetinstrument, geen rapportcijfer. Een vraag die je nu verliest en over een jaar wint, is precies het bewijs dat je zoekt.", state: { set: "ok" }, highlight: ["set"] },
          { id: "winnen", label: "Vooral vragen die ik al win, zodat de nulmeting er goed uitziet", correct: false, note: "Dan meet je je zelfbeeld. De verleiding is groot, maar een set die je nu al wint laat over een jaar geen beweging zien.", state: { set: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Tien vragen: commercieel, vast, zonder bedrijfsnaam. Vijf lokaal, vijf generiek. Verzamel breed (gesprekken, inbox, formulier, brainstorm), filter streng. Kies geen vragen die je nu al wint; de set is een instrument, geen rapportcijfer. Vastleggen in AI Visibility en in het sjabloon, en een jaar niet aanraken."],
      flow: "all",
      state: { ruw: "ok", regels: "ok", set: "ok", concurrenten: "ok", tool: "ok" },
    },
  ],
});

/** Module 7 · Mijn AI Visibility Baseline (project). */
export const mijnAiVisibilityBaselineScene = buildScene({
  id: "mijn-ai-visibility-baseline",
  title: "Mijn AI Visibility Baseline",
  objective: "Zestig metingen worden één document van zes onderdelen dat een ander kan lezen, herhalen en over een jaar naast nieuwe cijfers kan leggen.",
  outcomes: [
    "Zes onderdelen: methode, set, aandelen, concurrenten, bevindingen, volgende datum.",
    "Elk percentage met steekproef. Geen oordeel bij een nulmeting.",
    "Bevindingen krijgen een module, zodat ze taken worden in plaats van zorgen.",
    "Eén ronde is geen trend. Het document is pas af als de volgende datum erin staat.",
  ],
  objects: grid([
    { id: "metingen", kind: "spreadsheet", label: "Zestig metingen", sub: "uit AI Visibility" },
    { id: "methode", kind: "document", label: "Methode", sub: "herhaalbaar door een ander" },
    { id: "set", kind: "chunks", label: "Monitorset", sub: "tien vragen, bevroren" },
    { id: "aandeel", kind: "report", label: "Aandelen", sub: "Studio Noord: 12 van 60 (20%)" },
    { id: "concurrenten", kind: "crowd", label: "Concurrenten", sub: "top vijf, met hun vragen" },
    { id: "bevindingen", kind: "warning", label: "Bevindingen", sub: "hooguit vijf, met module" },
    { id: "datum", kind: "calendar", label: "Volgende meting", sub: "zelfde dag van de maand" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "document",
      title: "Van zestig metingen naar één document",
      badge: "idee",
      body: ["Je hebt zestig metingen. Dit project maakt er een baseline van: één document van ongeveer twee pagina's dat iemand anders kan lezen, herhalen en over een jaar naast de nieuwe cijfers kan leggen. AI Visibility houdt de cijfers bij; dit document is de uitleg eromheen."],
      show: ["metingen", "methode", "set", "aandeel"],
    },
    {
      id: "methode",
      title: "Stap 1 en 2: methode en monitorset",
      badge: "techniek",
      body: [
        "Schrijf bovenaan het meetprotocol, precies zoals je het hebt uitgevoerd: welke twee assistenten, niet ingelogd, nieuw gesprek per vraag, geen locatie, de week, en het aantal metingen. Plus één zin over wat je niet hebt gedaan: geen vragen met je eigen naam, geen geautomatiseerde bevraging.",
        "Neem de tien vragen letterlijk over, met labels en de zin 'Deze set is bevroren tot [datum over een jaar]'. Daaronder een lege regel. Als die over een jaar nog leeg is, heb je het goed gedaan.",
      ],
      flow: [{ from: "methode", to: "aandeel", kind: "dependency", tone: "data" }, { from: "set", to: "aandeel", kind: "dependency", tone: "data" }],
      state: { methode: "ok", set: "ok" },
    },
    {
      id: "aandeel",
      title: "Stap 3: resultaten als aandeel",
      badge: "techniek",
      body: [
        "Twee getallen voor de hele set: vermelding en citatie, elk als 'x van 60 (y%)'. Daarna een tabel per vraag. Geen kleuren, geen stoplichten, geen 'goed' of 'slecht'. Een nulmeting heeft geen oordeel; hij heeft een getal.",
        "Schrijf nooit alleen '38%'. Schrijf '23 van 60 (38%)'. 38% over zestig metingen is een baseline; 38% over acht metingen is een anekdote.",
      ],
      flow: [["metingen", "aandeel", "data"]],
      state: { aandeel: "ok" },
      highlight: ["aandeel"],
    },
    {
      id: "concurrenten",
      title: "Stap 4 en 5: concurrenten en bevindingen",
      badge: "techniek",
      body: [
        "Tel per concurrent in hoeveel van de zestig metingen hij genoemd werd. Zet de top vijf in een lijst en vergelijk met je verwachtingslijst. Wie vaker genoemd wordt op vragen die jij wilt winnen, is een benchmarkkandidaat voor module 10.",
        "Hooguit vijf bevindingen, elk met één woord erachter: naar welke module het hoort. Onjuiste bewering: module 8. Ontbrekende citatie op je belangrijkste pagina: module 9. Concurrent die overal wint: module 10.",
      ],
      flow: [["metingen", "concurrenten", "data"], { from: "aandeel", to: "bevindingen", kind: "arrow", tone: "data" }],
      state: { concurrenten: "ok", bevindingen: "warn" },
    },
    {
      id: "datum",
      title: "Stap 6: de volgende meetdatum",
      badge: "techniek",
      body: ["Zet de datum van de volgende ronde erin, rond dezelfde dag van de maand, en zet erbij wat je tussen nu en dan aan je site en kanalen verandert. En schrijf de regel op die je over een maand gaat overtreden als je niet oppast: 'Eén ronde is geen trend. Conclusies pas na drie rondes.'"],
      flow: [{ from: "datum", to: "methode", kind: "dependency", tone: "event" }],
      state: { datum: "ok" },
    },
    {
      id: "studio-noord",
      title: "De baseline van Studio Noord",
      badge: "voorbeeld",
      body: ["Vermelding 12 van 60 (20%), citatie 5 van 60 (9%), alle vijf citaties naar de kostenpagina voor kleine kantoren. Twee grote landelijke inrichters in 41 van 60 antwoorden. Op de twee vragen over hergebruik van bestaand meubilair werd Studio Noord nergens genoemd, terwijl dat hun onderscheidende dienst is. Bevinding gelabeld 'module 9'."],
      callout: { title: "Studio Noord, drie maanden later", body: "Met dezelfde set: 38% en 24%. Het eerste getal was alleen leesbaar omdat het tweede op dezelfde manier was gemeten." },
      state: { bevindingen: "warn", aandeel: "ok" },
      highlight: ["bevindingen"],
      metrics: [
        { id: "vermelding", label: "Vermelding", value: "12 van 60 (20%)" },
        { id: "citatie", label: "Citatie", value: "5 van 60 (9%)" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Zo test je het: je geeft het document aan iemand die de cursus niet volgt. Hij moet in dertig seconden de twee kerngetallen kunnen aanwijzen, met steekproef, en zonder uitleg begrijpen waarom er geen 'goed' of 'slecht' bij staat. Welke regel slaagt?"],
      choice: {
        prompt: "Welke regel zet je bij de resultaten?",
        options: [
          { id: "steekproef", label: "Vermelding: 23 van 60 (38%)", correct: true, note: "De steekproef hoort bij het getal, en een nulmeting heeft geen oordeel. Zo ziet de lezer in één blik dat dit een baseline is en geen anekdote.", state: { aandeel: "ok" }, highlight: ["aandeel"] },
          { id: "oordeel", label: "Vermelding: 38%, goed", correct: false, note: "Zonder steekproef kan de lezer een baseline niet van een anekdote onderscheiden, en het oordeel hoort niet bij een nulmeting. Geen kleuren, geen stoplichten.", state: { aandeel: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Zes onderdelen: methode, set, aandelen, concurrenten, bevindingen, volgende datum. Elk percentage met steekproef. Geen oordeel bij een nulmeting. Bevindingen krijgen een module, zodat ze taken worden in plaats van zorgen. Eén ronde is geen trend. Het document is pas af als de volgende datum erin staat."],
      flow: "all",
      state: { metingen: "ok", methode: "ok", set: "ok", aandeel: "ok", concurrenten: "ok", bevindingen: "ok", datum: "ok" },
    },
  ],
});

/** Module 8 · Per kanaal: wat consistent moet zijn. */
export const perKanaalWatConsistentMoetZijnScene = buildScene({
  id: "per-kanaal-wat-consistent-moet-zijn",
  title: "Per kanaal: wat consistent moet zijn",
  objective: "Eén bron van waarheid voedt elk kanaal met dezelfde vijf elementen, zodat een systeem overal hetzelfde bedrijf leest.",
  outcomes: [
    "De vijf elementen die op elk kanaal hetzelfde moeten zijn, en wat per kanaal juist mag verschillen.",
    "Hoe een bron-van-waarheid-document eruitziet dat je in tien minuten schrijft en jaren gebruikt.",
    "Per kanaal de drie dingen die je controleert.",
  ],
  objects: grid([
    { id: "bron", kind: "document", label: "Bron van waarheid", sub: "Van Dijk: acht regels" },
    { id: "website", kind: "browser", label: "Website", sub: "footer, 'Over ons', contact" },
    { id: "profiel", kind: "tool", label: "Bedrijfsprofiel", sub: "categorie, diensten, gebied" },
    { id: "linkedin", kind: "team", label: "LinkedIn", sub: "bedrijfspagina en profielen" },
    { id: "reviews", kind: "csat", label: "Reviews", sub: "naam, adres, reacties" },
    { id: "markup", kind: "chunks", label: "Markup", sub: "Organization, zelfde naam" },
    { id: "systeem", kind: "retrieval", label: "AI-systeem", sub: "leest alle kanalen" },
  ], 3),
  perRow: 3,
  steps: [
    {
      id: "probleem",
      title: "Vier kanalen, vier beschrijvingen",
      badge: "probleem",
      body: ["Consistentie klinkt als een detail. Het is de basis van entiteitshelderheid, het criterium dat in de GEO-audit het zwaarst weegt. Een systeem dat op vier kanalen vier beschrijvingen vindt, kiest geen gemiddelde; het kiest een ander bedrijf als bron."],
      flow: [["website", "systeem", "data"], ["profiel", "systeem", "data"], ["linkedin", "systeem", "data"]],
      state: { systeem: "warn" },
    },
    {
      id: "vijf",
      title: "Vijf elementen, overal hetzelfde",
      badge: "idee",
      body: ["Naam, beschrijving, diensten, locaties, bewijs. Die vijf moeten op elk kanaal letterlijk overeenkomen. Alles daarbuiten mag per kanaal verschillen in toon en lengte. Ze staan in één document: de bron van waarheid, waaruit je altijd knipt."],
      show: ["bron"],
      state: { bron: "ok", systeem: "idle" },
      highlight: ["bron"],
    },
    {
      id: "knippen",
      title: "Naam, kernzin, diensten, locaties",
      badge: "techniek",
      body: [
        "Eén schrijfwijze van de naam, ook in de footer en de gestructureerde data. Eén kernzin die zegt wat je doet en voor wie: de zin die een systeem letterlijk zou kunnen overnemen. Eén dienstenlijst, met dezelfde woorden. Eén formulering voor vestigingsadres en werkgebied.",
        "Als je site 'warmtepompen' zegt, zegt je bedrijfsprofiel niet 'duurzame verwarming'. Dat is voor een mens hetzelfde en voor een systeem twee dingen.",
      ],
      flow: [["bron", "website", "data"], ["bron", "profiel", "data"], ["bron", "linkedin", "data"]],
      state: { website: "ok", profiel: "ok", linkedin: "ok" },
    },
    {
      id: "bewijs",
      title: "Bewijs, en wat wél mag verschillen",
      badge: "techniek",
      body: [
        "Bewijs (reviews, cases, mensen met naam en rol) hoeft niet overal hetzelfde te zijn, maar moet overal naar hetzelfde verwijzen: dezelfde projecten, dezelfde mensen, geen cijfers die elkaar tegenspreken.",
        "Wat wél mag verschillen: toon, lengte, welk voorbeeld je kiest, welke foto. LinkedIn mag zakelijker klinken dan je site. Je bedrijfsprofiel mag korter zijn. De feiten blijven gelijk.",
      ],
      flow: [["bron", "reviews", "data"]],
      state: { reviews: "ok" },
    },
    {
      id: "markup",
      title: "De gestructureerde data is ook een kanaal",
      badge: "techniek",
      body: ["De Organization-markup uit module 5 is voor een systeem een directe bron over je entiteit. Hij moet dezelfde naam, beschrijving en locatie bevatten als de rest."],
      callout: { title: "Studio Noord", body: "Een site waar de footer 'Studio Noord' zegt en de markup 'Studio Noord Interieurarchitecten B.V.' heeft al op de eigen pagina een inconsistentie." },
      flow: [{ from: "markup", to: "website", kind: "dependency", tone: "data" }, ["bron", "markup", "data"], ["markup", "systeem", "data"]],
      state: { markup: "warn" },
      focus: ["bron", "website", "markup", "systeem"],
      highlight: ["markup"],
    },
    {
      id: "van-dijk",
      title: "De bron van waarheid van Van Dijk",
      badge: "voorbeeld",
      body: ["Kernzin: 'Van Dijk Installatie plaatst en onderhoudt warmtepompen, cv-installaties en elektra voor woningen en kleine bedrijven in Amersfoort en omgeving.' Dienstenlijst, werkgebied met vijf plaatsen, twee monteurs met naam en certificering, en drie vaste stukken bewijs."],
      callout: { title: "Van Dijk Installatie", body: "Acht regels. Het bedrijfsprofiel en LinkedIn zijn daarna in twintig minuten aangepast." },
      flow: [["bron", "profiel", "data"], ["bron", "linkedin", "data"]],
      state: { bron: "ok", markup: "ok", profiel: "ok", linkedin: "ok" },
      highlight: ["bron"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je site zegt 'warmtepompen', je bedrijfsprofiel zegt 'duurzame verwarmingsoplossingen'. Is dat een probleem?"],
      choice: {
        prompt: "Twee woorden voor dezelfde dienst?",
        options: [
          { id: "ja", label: "Ja: overal dezelfde woorden uit de dienstenlijst", correct: true, note: "Voor een mens hetzelfde, voor een systeem twee verschillende diensten. Synoniemen zijn voor systemen verschillende dingen; knip de woorden uit de bron van waarheid.", flow: [["bron", "profiel", "data"]], state: { profiel: "ok", systeem: "ok" } },
          { id: "nee", label: "Nee: het betekent hetzelfde, alleen de toon verschilt", correct: false, note: "Toon en lengte mogen verschillen; de dienstenlijst moet letterlijk gelijk zijn. Anders vindt het systeem twee beschrijvingen van wat je doet.", state: { profiel: "error", systeem: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vijf elementen overal gelijk: naam, kernzin, dienstenlijst, locaties, bewijs. Toon en lengte mogen verschillen. Dezelfde woorden voor dezelfde diensten; synoniemen zijn voor systemen verschillende dingen. Eén bron-van-waarheid-document van acht regels, waaruit je altijd knipt. De gestructureerde data op je eigen site is ook een kanaal dat moet kloppen."],
      flow: "all",
      state: { bron: "ok", website: "ok", profiel: "ok", linkedin: "ok", reviews: "ok", markup: "ok", systeem: "ok" },
    },
  ],
});

/** Module 8 · AI Presence Audit (oefening). */
export const aiPresenceAuditScene = buildScene({
  id: "ai-presence-audit",
  title: "AI Presence Audit",
  objective: "Elk kanaal gescoord tegen de bron van waarheid, de afwijkingen gesorteerd op ernst, de drie ergste vandaag gerepareerd.",
  outcomes: [
    "Drie scores per kanaal: consistentie, volledigheid, geloofwaardigheid. Je eigen site telt mee, op vier plekken.",
    "Afwijkingen eerst allemaal noteren, dan sorteren op ernst, dan pas repareren.",
    "Verouderd gaat voor tegenstrijdig, tegenstrijdig voor afwijkend, afwijkend voor onvolledig.",
    "Niet impulsief verwijderen; bijwerken naar het minimum of bewust weghalen en noteren.",
  ],
  objects: grid([
    { id: "kanalen", kind: "doc-stack", label: "Kanalenlijst", sub: "Studio Noord: elf kanalen" },
    { id: "bron", kind: "document", label: "Bron van waarheid", sub: "de meetlat, niet wijzigen" },
    { id: "checklist", kind: "spreadsheet", label: "Kanaalchecklist", sub: "drie scores, 0 tot 2" },
    { id: "afwijkingen", kind: "warning", label: "Afwijkingen", sub: "staat versus moet staan" },
    { id: "ernst", kind: "queue", label: "Ernst", sub: "verouderd gaat voor alles" },
    { id: "reparatie", kind: "approval", label: "Top drie", sub: "vandaag, geknipt uit de bron" },
    { id: "plan", kind: "calendar", label: "90-dagenplan", sub: "de rest, met datum" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "opelkaar",
      title: "Leg ze op elkaar",
      badge: "idee",
      body: ["Je hebt een bron van waarheid en een lijst met kanalen. Nu leg je ze op elkaar. Veertig minuten voor een gemiddeld MKB-bedrijf, en het levert een lijst afwijkingen op die je op ernst hebt gesorteerd. De drie ergste repareer je vandaag nog; de rest krijgt een datum."],
      show: ["kanalen", "bron", "checklist"],
    },
    {
      id: "lijst",
      title: "Stap 1 en 2: lijst compleet, meetlat ernaast",
      badge: "techniek",
      body: [
        "Zoek je bedrijfsnaam nog een keer, nu met je plaatsnaam erachter, en met een oude naam of een oud adres. Je eigen site telt mee als kanaal, met footer, 'Over ons' en gestructureerde data als aparte regels.",
        "Leg de bron van waarheid ernaast. Vanaf nu is dit de meetlat; wijzig hem niet tijdens de audit. Klopt hij zelf niet, noteer dat als eerste bevinding en werk door.",
      ],
      flow: [["kanalen", "checklist", "data"], { from: "bron", to: "checklist", kind: "dependency", tone: "data" }],
      state: { bron: "ok", kanalen: "ok" },
    },
    {
      id: "scoren",
      title: "Stap 3: drie scores per kanaal",
      badge: "techniek",
      body: [
        "Consistentie: 2 is letterlijk gelijk, 1 herkenbaar maar met andere woorden, 0 afwijkend of tegenstrijdig. Volledigheid: 2 compleet, 1 half, 0 een kaal profiel. Geloofwaardigheid: 2 bewijs aanwezig en actueel, 1 aanwezig maar oud, 0 afwezig.",
        "Noteer elke afwijking als één regel: kanaal, wat er staat, wat er zou moeten staan. Niet oplossen tijdens het nalopen; eerst de hele lijst.",
      ],
      callout: { title: "Je eigen website", body: "De meeste bedrijven scoren hun site automatisch een 2 op consistentie. Controleer het echt: footer, 'Over ons', de contactpagina en de Organization-markup. Vier plekken, en bij veel sites zeggen ze niet alle vier hetzelfde." },
      flow: [{ from: "checklist", to: "afwijkingen", tone: "data", count: 3 }],
      state: { checklist: "busy", afwijkingen: "warn" },
    },
    {
      id: "ernst",
      title: "Stap 4: sorteer op ernst",
      badge: "techniek",
      body: ["Eén: verouderd of onjuist op een kanaal dat klanten of systemen gebruiken. Twee: tegenstrijdig tussen kanalen. Drie: afwijkende formulering, zelfde betekenis met andere woorden. Vier: onvolledig. Sorteer. De bovenste drie regels zijn je taak voor vandaag."],
      flow: [["afwijkingen", "ernst", "data"]],
      state: { checklist: "ok", ernst: "ok" },
      highlight: ["ernst"],
    },
    {
      id: "repareren",
      title: "Stap 5: repareer drie, plan de rest",
      badge: "techniek",
      body: ["Werk de drie ernstigste afwijkingen nu bij, letterlijk geknipt uit de bron van waarheid. Voor kanalen van derden: stuur een korte correctiemail met de kernzin erin. Zet de overige afwijkingen met een datum in je 90-dagenplan en plan de audit over drie maanden opnieuw; de scores van vandaag zijn je nulmeting."],
      callout: { title: "Niet impulsief verwijderen", body: "Staan er reviews op, verwijzen er sites naar, komen er klanten via? Zo ja: bijwerken naar het minimum uit de bron van waarheid. Zo nee: verwijderen is prima, maar doe het bewust en noteer het." },
      flow: [["ernst", "reparatie", "data"], ["bron", "reparatie", "data"], ["ernst", "plan", "data"]],
      state: { reparatie: "ok", plan: "ok" },
    },
    {
      id: "studio-noord",
      title: "Studio Noord: elf kanalen",
      badge: "voorbeeld",
      body: ["Drie vergeten kanalen: een interieurplatform met een oud adres, een ledenpagina die de studio als 'architectenbureau' omschreef, en een Pinterest-account zonder bedrijfsinformatie. Ernst 1: het oude adres en 'architectenbureau'. Ernst 2: LinkedIn zei 'Rotterdam en Den Haag', de site 'Rotterdam en omgeving'. Ernst 3: 'interieurontwerp' tegenover 'kantoorinrichting'."],
      callout: { title: "Studio Noord", body: "In veertig minuten gescoord; de drie ergste in een half uur opgelost. Pinterest ging op het minimum: naam, kernzin, link." },
      state: { afwijkingen: "warn", reparatie: "ok" },
      highlight: ["reparatie"],
      metrics: [{ id: "kanalen", label: "Kanalen", value: "11, waarvan 3 vergeten" }],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Twee afwijkingen bij Studio Noord: een oud adres op een interieurplatform, en 'interieurontwerp' op het bedrijfsprofiel waar de site 'kantoorinrichting' zegt. Welke repareer je eerst?"],
      choice: {
        prompt: "Welke afwijking gaat voor?",
        options: [
          { id: "adres", label: "Het oude adres: verouderd gaat voor afwijkend", correct: true, note: "Verouderd of onjuist op een kanaal dat klanten of systemen gebruiken gaat voor alles. Een afwijkende formulering is ernst 3.", flow: [["ernst", "reparatie", "data"]], state: { reparatie: "ok" }, highlight: ["reparatie"] },
          { id: "dienst", label: "De dienstomschrijving: die gaat over wat je doet", correct: false, note: "Zelfde betekenis, andere woorden: dat is ernst 3. Een oud adres is onjuist, en verouderd gaat voor tegenstrijdig, tegenstrijdig voor afwijkend.", state: { reparatie: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie scores per kanaal: consistentie, volledigheid, geloofwaardigheid. Je eigen site telt mee, op vier plekken. Afwijkingen eerst allemaal noteren, dan sorteren op ernst, dan pas repareren. Verouderd gaat voor tegenstrijdig, tegenstrijdig voor afwijkend, afwijkend voor onvolledig. Niet impulsief verwijderen; bijwerken naar het minimum of bewust weghalen en noteren."],
      flow: "all",
      state: { kanalen: "ok", bron: "ok", checklist: "ok", afwijkingen: "ok", ernst: "ok", reparatie: "ok", plan: "ok" },
    },
  ],
});

/** Module 9 · Waarom deze pagina wél bronwaardig is (teardown). */
export const waaromDezePaginaWelBronwaardigIsScene = buildScene({
  id: "waarom-deze-pagina-wel-bronwaardig-is",
  title: "Waarom deze pagina wél bronwaardig is",
  objective: "De oude en de huidige warmtepomppagina van Van Dijk naast elkaar: zelfde bedrijf, zelfde kennis, andere volgorde, en wat er nog zwak is.",
  outcomes: [
    "Hoe een pagina die in AI-antwoorden wordt geciteerd van boven naar beneden is opgebouwd, en waarom elk onderdeel er staat.",
    "Welke van de vier eigenschappen (directheid, bewijs, expertise, originele bijdrage) elk onderdeel bedient.",
    "Wat er aan deze pagina nog zwak is, zodat je niet denkt dat 'goed' hetzelfde is als 'af'.",
  ],
  objects: grid([
    { id: "oud", kind: "browser", label: "Oude pagina", sub: "'Warmtepompen', vakmanschap" },
    { id: "antwoord", kind: "document", label: "Kop en antwoord", sub: "vraag, dan twee zinnen" },
    { id: "nieuw", kind: "article", label: "Huidige pagina", sub: "Van Dijk, warmtepompen" },
    { id: "systeem", kind: "retrieval", label: "AI-systeem", sub: "citeert de eerste alinea" },
    { id: "tabel", kind: "spreadsheet", label: "Tabel", sub: "veertig eigen projecten" },
    { id: "auteur", kind: "employee", label: "Auteur", sub: "Kees Brouwer, 140 warmtepompen" },
    { id: "datum", kind: "calendar", label: "Datum en stap", sub: "gecontroleerd, één knop" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "pagina",
      title: "Een gewone pagina die geciteerd wordt",
      badge: "idee",
      body: ["We nemen de warmtepomppagina van Van Dijk Installatie uit elkaar. Die pagina trekt twee derde van alle AI-verkeer van het bedrijf, en in de nulmeting was het de enige pagina die geciteerd werd. Het is een gewone pagina van een gewoon installatiebedrijf; dat is precies waarom hij geschikt is."],
      callout: { title: "Van Dijk Installatie", body: "De pagina heet 'Is een warmtepomp zinvol voor mijn woning uit de jaren 80?' en is herschreven vanuit een pagina die 'Warmtepompen' heette. Het bedrijf had de cijfers al; ze stonden in een spreadsheet van de monteur." },
      flow: [["nieuw", "systeem", "data"]],
      state: { systeem: "ok" },
    },
    {
      id: "oud",
      title: "De oude pagina",
      badge: "probleem",
      body: ["Kop: 'Warmtepompen'. Eerste alinea over 25 jaar ervaring en vakmanschap. Opsomming van merken. Contactformulier. Geen auteur, geen cijfers, geen datum."],
      flow: [["oud", "systeem", "data"]],
      state: { oud: "warn", systeem: "warn" },
      dim: ["nieuw"],
      metrics: [{ id: "verschil", label: "Verschil", value: "zelfde kennis, andere volgorde" }],
    },
    {
      id: "kop",
      title: "Kop en eerste alinea: directheid",
      badge: "techniek",
      body: [
        "De kop is letterlijk een vraag uit de monitorset, in de woorden van de klant. Geen banner, geen slogan, geen 'welkom bij' erboven. Een systeem dat een vraag matcht op een pagina, herkent de vraag.",
        "Daarna twee zinnen antwoord: stellig, met een voorbehoud dat klopt, en met een belofte van wat volgt. Dit is de alinea die in de nulmeting letterlijk werd geciteerd.",
      ],
      flow: [{ from: "oud", to: "nieuw", kind: "arrow", tone: "data" }, { from: "antwoord", to: "nieuw", kind: "dependency", tone: "data" }],
      state: { nieuw: "idle", oud: "idle", antwoord: "ok", systeem: "idle" },
    },
    {
      id: "tabel",
      title: "De tabel: bewijs en originele bijdrage",
      badge: "techniek",
      body: [
        "Veertig projecten, per rij bouwjaar, isolatieniveau, verbruik vooraf berekend en verbruik na een jaar. Geanonimiseerd, maar echt. Deze tabel staat nergens anders op internet. Dit is de reden dat deze pagina de bron is en niet de pagina van de fabrikant.",
        "Boven de tabel staat één zin methode: eigen opleveringen van 2022 tot en met 2024, verbruikscijfers van de klant na twaalf maanden. Dat maakt de tabel controleerbaar.",
      ],
      flow: [{ from: "tabel", to: "nieuw", kind: "dependency", tone: "data" }],
      state: { tabel: "ok" },
      highlight: ["tabel"],
    },
    {
      id: "rest",
      title: "Nuance, auteur, vragen, datum",
      badge: "techniek",
      body: [
        "Drie kopjes nuance per woningtype, drie tot vier zinnen elk. Eén regel auteur: naam, rol, reden. Drie veelgestelde vragen die aan de telefoon gesteld worden, geen twaalf.",
        "Een zichtbare datum 'laatst gecontroleerd', ook als dateModified in de markup. En één knop: 'Plan een beoordeling aan huis'. Een AI-bezoeker komt controleren en wil dan handelen.",
      ],
      flow: [{ from: "auteur", to: "nieuw", kind: "dependency", tone: "data" }, { from: "datum", to: "nieuw", kind: "dependency", tone: "data" }, ["nieuw", "systeem", "data"]],
      state: { auteur: "ok", datum: "ok", nieuw: "ok", systeem: "ok" },
    },
    {
      id: "zwak",
      title: "Wat er nog zwak is",
      badge: "probleem",
      body: [
        "De tabel staat als afbeelding op de pagina, omdat dat er netter uitzag. Voor een systeem is dat een plaatje zonder inhoud; zet hem als echte HTML-tabel neer. De pagina verwijst nergens naar een bron van buiten. En hij noemt 'Amersfoort en omgeving', maar niet de plaatsnamen uit het werkgebied.",
        "'Goed' is niet 'af'. Elke bronpagina heeft zulke punten.",
      ],
      state: { tabel: "warn", nieuw: "warn" },
      highlight: ["tabel"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Van alle onderdelen: welk onderdeel maakt deze pagina tot bron, en niet de pagina van de fabrikant?"],
      choice: {
        prompt: "Wat maakt het verschil?",
        options: [
          { id: "tabel", label: "De tabel uit veertig eigen projecten", correct: true, note: "Die tabel staat nergens anders, omdat alleen Van Dijk deze veertig woningen heeft gedaan. Alles eromheen maakt de pagina vindbaar en geloofwaardig.", state: { tabel: "ok", systeem: "ok" }, highlight: ["tabel"] },
          { id: "vragen", label: "De drie veelgestelde vragen onderaan", correct: false, note: "Die bedienen directheid voor de vervolgvragen. Ze helpen, maar zulke vragen kan elke installateur schrijven. De eigen cijfers niet.", state: { systeem: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een bronwaardige pagina is een gewone pagina met de juiste volgorde: vraag, antwoord, bewijs, nuance, auteur, vervolgvragen, datum, stap. De tabel uit eigen projecten maakt deze pagina tot bron; alles eromheen maakt hem vindbaar en geloofwaardig. 'Goed' is niet 'af'. Neem de structuur over, niet de tekst."],
      flow: "all",
      state: { oud: "idle", nieuw: "ok", antwoord: "ok", tabel: "ok", auteur: "ok", datum: "ok", systeem: "ok" },
    },
  ],
});

/** Module 9 · Onderhoud en citaties naar anderen. */
export const onderhoudEnCitatiesNaarAnderenScene = buildScene({
  id: "onderhoud-en-citaties-naar-anderen",
  title: "Onderhoud en citaties naar anderen",
  objective: "Twee aparte signalen maken een pagina tot geloofwaardige bron: zichtbaar onderhoud en verwijzingen naar bronnen die je noemt.",
  outcomes: [
    "Waarom zichtbaar onderhoud een signaal is voor systemen én mensen, en hoe je het in een kwartier per kwartaal bijhoudt.",
    "Waarom verwijzen naar betrouwbare bronnen je positie versterkt in plaats van verzwakt.",
    "Hoe je citeert zonder je pagina in een literatuurlijst te veranderen.",
  ],
  objects: grid([
    { id: "pagina", kind: "article", label: "Bronpagina", sub: "Mira: artikel over feedback" },
    { id: "datum", kind: "calendar", label: "Controledatum", sub: "plus wat er veranderde" },
    { id: "markup", kind: "chunks", label: "dateModified", sub: "gelijk aan de zichtbare datum" },
    { id: "eigen", kind: "spreadsheet", label: "Eigen cijfers", sub: "van 48 naar 60 trajecten" },
    { id: "extern", kind: "document", label: "Externe bron", sub: "naam, jaar en link" },
    { id: "ronde", kind: "workflow", label: "Kwartaalronde", sub: "een kwartier per bronpagina" },
    { id: "systeem", kind: "retrieval", label: "AI-systeem", sub: "ziet het verschil" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "probleem",
      title: "Zonder datum, zonder bron",
      badge: "probleem",
      body: ["Een pagina zonder datum kan drie jaar oud zijn; een systeem weet dat niet en een klant ook niet. Een pagina die beweert zonder te verwijzen, vraagt om vertrouwen zonder het te verdienen. Beide zijn in een uur te repareren, en beide worden door bijna elk MKB-bedrijf overgeslagen."],
      flow: [["pagina", "systeem", "data"]],
      state: { systeem: "warn" },
    },
    {
      id: "twee",
      title: "Twee signalen",
      badge: "idee",
      body: ["Een bron is pas een bron als hij actueel is en op iets rust. Dat zijn twee aparte signalen: versheid (zichtbaar bijgewerkt, met datum) en verwijzingen (rust op bronnen die je noemt)."],
      show: ["datum", "extern"],
      state: { systeem: "idle" },
    },
    {
      id: "versheid",
      title: "Versheid: datum, markup, wijzigingsregel",
      badge: "techniek",
      body: [
        "Versheid is niet 'elke week iets nieuws publiceren'. Het is laten zien dat wat er staat nog klopt. Een zichtbare controledatum, niet alleen de publicatiedatum. Dezelfde datum als dateModified in de markup. En één regel wat er veranderd is, zodat de datum niet automatisch opgehoogd lijkt.",
      ],
      callout: { title: "Niet de datum aanpassen zonder iets te veranderen", body: "Een script dat elke maand de datum ophoogt terwijl de inhoud gelijk blijft, is precies het soort truc dat systemen leren herkennen. Als er niets veranderde, is 'gecontroleerd, nog actueel' ook een eerlijke regel." },
      flow: [{ from: "datum", to: "pagina", kind: "dependency", tone: "data" }, { from: "markup", to: "datum", kind: "dependency", tone: "data" }],
      state: { datum: "ok", markup: "ok" },
    },
    {
      id: "verwijzen",
      title: "Verwijzen naar anderen",
      badge: "techniek",
      body: [
        "Een bewering met een bron is controleerbaar; een bewering zonder bron is een mening. Citeer publieke instanties, onderzoeksinstellingen, branchenormen, de fabrikant voor specificaties. Niet: pagina's van concurrenten, blogs zonder auteur, of 'onderzoek toont aan' zonder te zeggen welk.",
        "Citeer in de tekst, met naam en jaar, en waar mogelijk een link naar de precieze pagina.",
      ],
      callout: { title: "Mira: eigen cijfer naast een externe bron", body: "'In mijn praktijk kwam 34 van de 60 startende leidinggevenden met feedback geven als eerste vraag.' Daarnaast een rapport met naam en jaar, en eerlijk over het verschil. Eigen bewijs, externe bron, en de grens ertussen." },
      flow: [["eigen", "pagina", "data"], { from: "pagina", to: "extern", kind: "arrow", tone: "data" }],
      state: { eigen: "ok", extern: "ok" },
    },
    {
      id: "bijhouden",
      title: "Een kwartier per kwartaal",
      badge: "techniek",
      body: ["Per bronpagina, bij de meeste bedrijven drie tot vijf: lees hem als een klant, controleer elke externe link, voeg nieuwe eigen cijfers toe, pas de zichtbare datum en dateModified aan met de wijzigingsregel, en noteer de datum in je maandafspraak. Van Dijk voegt elk kwartaal de nieuwe opleveringen aan de tabel toe."],
      flow: [{ from: "ronde", to: "pagina", kind: "arrow", tone: "event" }],
      state: { ronde: "ok", pagina: "ok" },
      highlight: ["ronde"],
    },
    {
      id: "mira",
      title: "Mira's artikel",
      badge: "voorbeeld",
      body: ["Mira's artikel over feedback geven stond anderhalf jaar online zonder datum en zonder verwijzing. Ze schreef eronder: 'Laatst gecontroleerd: maart 2026. Cijfers bijgewerkt van 48 naar 60 trajecten.' In de tekst voegde ze één verwijzing toe naar een publiek rapport, met jaar en link. Een half uur werk."],
      callout: { title: "Mira Coaching", body: "In de meetronde twee maanden later werd het artikel voor het eerst geciteerd; of dat hierdoor kwam, kan ze niet bewijzen. Dat het niet eerder gebeurde, weet ze wel." },
      flow: [["pagina", "systeem", "data"]],
      state: { pagina: "ok", systeem: "ok" },
      highlight: ["pagina"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een pagina toont 'Gepubliceerd: 2021'. Wat zegt dat over actualiteit?"],
      choice: {
        prompt: "Wat doe je met die pagina?",
        options: [
          { id: "controle", label: "Niets: voeg een controledatum met wijzigingsregel toe en houd dateModified gelijk", correct: true, note: "De pagina kan daarna tien keer gecontroleerd zijn, of nooit. De controledatum zegt het, de wijzigingsregel bewijst het, en de markup zegt hetzelfde.", flow: [{ from: "datum", to: "pagina", kind: "dependency", tone: "data" }], state: { datum: "ok", markup: "ok" } },
          { id: "ophogen", label: "Dat hij oud is: zet er de datum van vandaag op", correct: false, note: "De datum aanpassen zonder te controleren is precies het soort truc dat systemen leren herkennen en dat lezers verliest. Pas hem aan als je echt hebt gecontroleerd.", state: { datum: "error", systeem: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Versheid is zichtbaar onderhoud: controledatum, dateModified gelijk, één regel wat er veranderde. Nooit de datum ophogen zonder controle. Verwijzen naar betrouwbare bronnen maakt je beweringen controleerbaar en versterkt je positie. Citeer met naam, jaar en link, in de tekst. Een kwartier per kwartaal per bronpagina, genoteerd in je maandafspraak."],
      flow: "all",
      state: { pagina: "ok", datum: "ok", markup: "ok", eigen: "ok", extern: "ok", ronde: "ok", systeem: "ok" },
    },
  ],
});

/** Module 10 · Een benchmark uitvoeren (oefening). */
export const eenBenchmarkUitvoerenScene = buildScene({
  id: "een-benchmark-uitvoeren",
  title: "Een benchmark uitvoeren",
  objective: "Drie concurrenten en jezelf door hetzelfde raster van zeven factoren: 28 cellen, elk een waarneming en een score, en één patroon.",
  outcomes: [
    "Drie concurrenten, gekozen op wat de antwoorden zeiden. Per concurrent één pagina.",
    "Zeven factoren, 28 cellen, elk een waarneming en een score. Dezelfde strengheid voor jezelf.",
    "Het patroon zit in de factor waarop je tegen twee of drie verliest, niet in één concurrent.",
    "Onverklaard is een geldige uitkomst. Niet opvullen met een gok.",
  ],
  objects: grid([
    { id: "baseline", kind: "report", label: "Concurrentiebeeld", sub: "uit je AI Visibility Baseline" },
    { id: "concurrenten", kind: "crowd", label: "Drie concurrenten", sub: "regionaal, landelijk, onverwacht" },
    { id: "paginas", kind: "browser", label: "Eén pagina elk", sub: "de geciteerde URL, met datum" },
    { id: "raster", kind: "spreadsheet", label: "Benchmarkraster", sub: "vier kolommen, zeven factoren" },
    { id: "buiten", kind: "retrieval", label: "Zoeken op naam", sub: "autoriteit, vermeldingen" },
    { id: "citaties", kind: "chunks", label: "Citaties", sub: "x van 60, uit je nulmeting" },
    { id: "patroon", kind: "eval", label: "Patroon", sub: "Van Dijk: onderwerpdekking" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "patroon",
      title: "Eén hypothese is toeval, drie is een patroon",
      badge: "idee",
      body: ["Een hypothese over één concurrent kan toeval zijn; dezelfde factor die bij drie concurrenten terugkomt, is een patroon. Deze oefening vult het raster voor drie bedrijven naast jezelf. Veertig minuten, in één zitting: wie het over dagen verspreidt, gaat tussendoor anders kijken."],
      show: ["baseline", "concurrenten", "raster"],
    },
    {
      id: "kiezen",
      title: "Stap 1 en 2: drie concurrenten, één pagina elk",
      badge: "techniek",
      body: [
        "Kies drie uit je concurrentiebeeld: één die wint op de vraag die jij het liefst zou winnen, één die in de meeste antwoorden voorkomt, en één die je niet verwachtte. Niet op omzet of wie je op beurzen tegenkomt; op wat de antwoorden zeiden.",
        "Per concurrent de pagina die als bron stond, met URL en datum. Voor jezelf de pagina die diezelfde vraag zou moeten beantwoorden, ook als die slecht is. Vooral als die slecht is.",
      ],
      flow: [["baseline", "concurrenten", "data"], { from: "concurrenten", to: "paginas", kind: "dependency", tone: "data" }],
      state: { concurrenten: "ok", paginas: "ok" },
    },
    {
      id: "op-de-site",
      title: "Stap 3: vier factoren op hun site",
      badge: "techniek",
      body: ["Per pagina, per factor, één zin en een score. Onderwerpdekking: hoeveel pagina's over dit onderwerp, en linken ze naar elkaar? Structuur: koppen als vragen, echte tabellen, veelgestelde vragen, gestructureerde data. Entiteit: wie, wat, voor wie en waar. Bewijs: eigen cijfers, een auteur met reden, een datum, verwijzingen. 0 ontbreekt, 1 aanwezig, 2 sterk."],
      callout: { title: "Je eigen kolom", body: "Je weet dat je veertig projecten hebt gedaan; de pagina noemt er nul. Dan is bewijs een 0. Een systeem leest je pagina, niet je hoofd." },
      flow: [["paginas", "raster", "data"]],
      state: { raster: "busy" },
    },
    {
      id: "buiten",
      title: "Stap 4 en 5: buiten hun site, en de citaties",
      badge: "techniek",
      body: [
        "Autoriteit: wordt hij genoemd of gelinkt door branchemedia, leveranciers, instanties, lokale pers? Vermeldingen elders: bedrijfsprofiel, reviews, directories, LinkedIn, en zegt elk kanaal hetzelfde? Zoeken op bedrijfsnaam volstaat.",
        "De zevende factor komt uit je zestig metingen: per concurrent in hoeveel metingen zijn domein als bron stond, als 'x van 60'. Deze rij is het resultaat van alles erboven.",
      ],
      flow: [["buiten", "raster", "data"], ["citaties", "raster", "data"]],
      state: { raster: "ok", buiten: "ok", citaties: "ok" },
    },
    {
      id: "lezen",
      title: "Stap 6: lees het raster",
      badge: "techniek",
      body: ["Schrijf onder het raster per concurrent het grootste verschil met jou, als hypothese. En de factor waarop je tegen twee of drie van de drie verliest: dat is geen hypothese meer, dat is het patroon. Scoort een concurrent overal gelijk of lager en wordt hij toch vaker geciteerd, schrijf dan 'onverklaard'."],
      flow: [{ from: "raster", to: "patroon", kind: "arrow", tone: "data" }],
      state: { patroon: "ok" },
      highlight: ["patroon"],
    },
    {
      id: "van-dijk",
      title: "Het raster van Van Dijk",
      badge: "voorbeeld",
      body: ["De landelijke keten scoorde 2 op onderwerpdekking (veertien pagina's over warmtepompen) en op autoriteit. De regionale installateur 2 op vermeldingen elders (ruim honderd reviews). Het eenmansbedrijf 2 op bewijs. Van Dijk zelf: 2 op bewijs, 1 op structuur, 0 op entiteit, 1 op onderwerpdekking."],
      callout: { title: "Van Dijk Installatie", body: "De factor waarop het tegen alle drie verloor: onderwerpdekking. Eén sterke pagina tegenover een cluster. Dat werd de hoofdlijn van het 90-dagenplan." },
      state: { patroon: "warn" },
      highlight: ["patroon"],
      metrics: [
        { id: "cellen", label: "Cellen", value: "28" },
        { id: "patroon", label: "Verliest op", value: "onderwerpdekking" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je scoort je eigen kolom. Je weet dat je veertig projecten hebt gedaan, maar je pagina noemt er nul. Wat scoor je op bewijs?"],
      choice: {
        prompt: "Bewijs in je eigen kolom?",
        options: [
          { id: "nul", label: "0: wat er op de pagina staat telt", correct: true, note: "Dezelfde strengheid voor alle vier kolommen, anders meet het raster je zelfbeeld. Een systeem leest je pagina, niet je hoofd.", state: { raster: "ok" }, highlight: ["raster"] },
          { id: "twee", label: "2: het bewijs bestaat, het staat alleen niet online", correct: false, note: "Dan scoor je wat je weet in plaats van wat er staat. Het raster vergelijkt pagina's, en jouw pagina noemt nul projecten.", state: { raster: "error", patroon: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie concurrenten, gekozen op wat de antwoorden zeiden. Per concurrent één pagina. Zeven factoren, 28 cellen, elk een waarneming en een score. Dezelfde strengheid voor jezelf. Het patroon zit in de factor waarop je tegen twee of drie verliest, niet in één concurrent. Onverklaard is een geldige uitkomst. Niet opvullen met een gok."],
      flow: "all",
      state: { baseline: "ok", concurrenten: "ok", paginas: "ok", raster: "ok", buiten: "ok", citaties: "ok", patroon: "ok" },
    },
  ],
});

/** Module 10 · Wat je niet kunt weten. */
export const watJeNietKuntWetenScene = buildScene({
  id: "wat-je-niet-kunt-weten",
  title: "Wat je niet kunt weten",
  objective: "Elke GEO-bewering krijgt een zekerheidsniveau: weten en aannemelijk gaan in je plan, gissen niet, ook niet als iemand het als weten verkoopt.",
  outcomes: [
    "Welke vier dingen over antwoordmachines je van buiten niet kunt zien, en waarom dat geen reden is om te raden.",
    "Drie zekerheidsniveaus voor elke GEO-bewering: weten, aannemelijk, gissen.",
    "Hoe je een onverklaard verschil in je benchmark laat staan zonder het op te vullen met een verhaal.",
  ],
  objects: grid([
    { id: "jij", kind: "owner", label: "Jij", sub: "Mira: 'onverklaard, oktober'" },
    { id: "assistent", kind: "assistant", label: "Assistent", sub: "weging is niet openbaar" },
    { id: "weten", kind: "eval", label: "Weten", sub: "waarneembaar en controleerbaar" },
    { id: "aannemelijk", kind: "report", label: "Aannemelijk", sub: "niet bevestigd" },
    { id: "gissen", kind: "warning", label: "Gissen", sub: "niet controleerbaar" },
    { id: "plan", kind: "calendar", label: "90-dagenplan", sub: "alleen weten en aannemelijk" },
    { id: "bureau", kind: "user", label: "Bureau", sub: "verklaring met garantie" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "onverklaard",
      title: "Een cel met 'onverklaard'",
      badge: "probleem",
      body: ["Na de benchmark heb je misschien een concurrent die op alle zeven factoren gelijk of lager scoort en toch vaker als bron wordt gekozen. Dat voelt als een gat dat gevuld moet worden, en er is een hele markt die het graag voor je vult. Wie zegt het algoritme te kennen, raadt."],
      flow: [{ from: "jij", to: "assistent", kind: "exchange", tone: "request" }],
      state: { assistent: "busy" },
    },
    {
      id: "buiten-zicht",
      title: "Vier dingen buiten je zicht",
      badge: "idee",
      body: [
        "De weging: welke factor hoeveel telt, per systeem en per type vraag. De trainingsdata: wat een model al over je branche wist voor het ging zoeken. De context van de vraagsteller: locatie, eerdere gesprekken, instellingen. De verandering: systemen passen hun bronkeuze aan zonder het te melden.",
        "Dat is geen tekortkoming van jouw methode. Het is een eigenschap van het systeem waar je naar kijkt.",
      ],
      state: { assistent: "warn" },
      highlight: ["assistent"],
    },
    {
      id: "niveaus",
      title: "Drie zekerheidsniveaus",
      badge: "techniek",
      body: ["Weten: waarneembaar en controleerbaar, zoals of een pagina crawlbaar is, of je beschrijving overal gelijk is, welke pagina in jouw metingen is geciteerd. Aannemelijk: komt bij alle systemen terug, niet bevestigd, zoals gestructureerde data of eigen cijfers. Gissen: hoe een assistent vandaag bronnen weegt, lijstjes met 'de twaalf AI-rankingfactoren', elke garantie op vermelding."],
      show: ["weten", "aannemelijk", "gissen"],
      state: { weten: "ok", gissen: "warn", assistent: "idle" },
    },
    {
      id: "plan",
      title: "Wat in je plan hoort",
      badge: "techniek",
      body: ["Het raster en de audit zitten in de eerste kolom. Bijna alle adviezen in deze cursus zitten in de eerste twee. Aannemelijk doe je omdat het ook voor mensen en Google goed is, maar je verkoopt het niet als garantie. Wat in de derde kolom valt, hoort niet in je 90-dagenplan, hoe overtuigend het ook klinkt."],
      flow: [{ from: "weten", to: "plan", kind: "dependency", tone: "data" }, { from: "aannemelijk", to: "plan", kind: "dependency", tone: "data" }],
      state: { plan: "ok", aannemelijk: "ok" },
      dim: ["gissen"],
    },
    {
      id: "verkocht",
      title: "Gissen, verkocht als weten",
      badge: "probleem",
      body: ["Drie signalen. Een garantie op vermelding of positie: niemand kan die geven, omdat niemand de weging kent en antwoorden per keer variëren. Eén geheime factor die alles verklaart: zichtbaarheid komt uit zeven factoren tegelijk. En een methode zonder meetprotocol: wie je niet laat meten, wil niet dat je meet."],
      callout: { title: "Wat Human Ahead belooft", body: "Nooit rankings of vermeldingen. Wel een meetlat en een plan." },
      flow: [["bureau", "jij", "request"], { from: "bureau", to: "gissen", kind: "dependency", tone: "error" }],
      state: { bureau: "warn", gissen: "error" },
    },
    {
      id: "mira",
      title: "Mira laat de cel staan",
      badge: "voorbeeld",
      body: ["In Mira's benchmark stond een coach die op zes van zeven factoren lager scoorde en toch in acht van de zestig antwoorden werd geciteerd, Mira in vijf. Een bureau bood een verklaring aan, met garantie. Mira schreef 'onverklaard, oktober' in de cel en veranderde niets aan haar plan. Twee rondes later stond de concurrent in twee van de zestig antwoorden; niets aan die pagina was veranderd."],
      callout: { title: "Mira Coaching", body: "In dezelfde periode werd haar eigen artikel met de cijfers uit zestig trajecten voor het eerst geciteerd. Eén ronde is geen trend, en het werk in de eerste kolom wordt uiteindelijk zichtbaar." },
      state: { jij: "ok", bureau: "idle", plan: "ok" },
      highlight: ["jij"],
      metrics: [
        { id: "concurrent", label: "Concurrent", value: "8 van 60, twee rondes later 2" },
        { id: "mira", label: "Mira", value: "5 van 60" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een concurrent scoort lager op alle zeven factoren en wordt toch vaker geciteerd. Wat schrijf je op, en wat doe je?"],
      choice: {
        prompt: "Een onverklaard verschil in je raster.",
        options: [
          { id: "laten", label: "'Onverklaard' met datum, en volgende ronde opnieuw meten", correct: true, note: "Vaak is het verschil over twee rondes verdwenen: een systeem dat anders koos. Blijft het, zoek dan naar waarneembare oorzaken buiten de pagina, zoals oudere beschrijvingen.", state: { jij: "ok", plan: "ok" }, highlight: ["jij"] },
          { id: "verklaren", label: "Een aannemelijke verklaring kiezen en je plan daarop aanpassen", correct: false, note: "Dan bouw je op gissen. Wat je niet doet: een verhaal verzinnen en daarop bouwen. Gissen hoort niet in je plan.", flow: [{ from: "gissen", to: "plan", kind: "dependency", tone: "error" }], state: { plan: "error", gissen: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["De weging, de trainingsdata, de context van de vraagsteller en de veranderingen bij systemen blijven buiten zicht. Dat is een eigenschap van het systeem, geen fout in je methode. Elke GEO-bewering krijgt een niveau: weten, aannemelijk, gissen. De eerste twee gaan in je plan; de derde niet. Een onverklaard verschil laat je staan, met datum. Garanties op vermelding zijn gissen, verkocht als weten."],
      flow: "all",
      state: { jij: "ok", assistent: "idle", weten: "ok", aannemelijk: "ok", gissen: "warn", plan: "ok", bureau: "idle" },
    },
  ],
});

/** Module 11 · Van audit naar actieplan (oefening). */
export const vanAuditNaarActieplanScene = buildScene({
  id: "van-audit-naar-actieplan",
  title: "Van audit naar actieplan",
  objective: "Bevindingen uit vier bronnen worden controleerbare taken, gerangschikt op impact, met een les, een eigenaar en een datum.",
  outcomes: [
    "Vier bronnen, één lijst. Bevindingen worden taken met een controleerbaar resultaat.",
    "Impact gaat vóór inspanning: entiteit en vindbaarheid eerst, ook als het meer werk is.",
    "Elke taak een les, een eigenaar en een datum of blok. Schrappen tot het past.",
    "Snel en klein in de gaten, niet bovenaan.",
  ],
  objects: grid([
    { id: "bronnen", kind: "doc-stack", label: "Vier bronnen", sub: "audit, benchmark, baselines" },
    { id: "lijst", kind: "chunks", label: "Bevindingen", sub: "Studio Noord: 22 regels" },
    { id: "taken", kind: "ticket", label: "Taken", sub: "controleerbaar resultaat" },
    { id: "lessen", kind: "knowledge-base", label: "Lessen", sub: "waar de uitleg staat" },
    { id: "matrix", kind: "eval", label: "Impact en inspanning", sub: "impact eerst" },
    { id: "plan", kind: "calendar", label: "90-dagenplan", sub: "top drie binnen twee weken" },
    { id: "later", kind: "archive-box", label: "Na dag 90", sub: "zonder schuldgevoel" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "verzamelen",
      title: "Stap 1: alle bevindingen op één lijst",
      badge: "probleem",
      body: ["Bevindingen uit vier bronnen: het Actieplan-blok van de GEO-audit, de factor waarop je in de benchmark verliest, de bevindingen uit je visibility baseline en de afwijkingen uit je AI Presence Audit. Samen al snel twintig of meer. Eén regel per bevinding, nog niets wegstrepen, het aantal bovenaan. Bevindingen zijn geen taken."],
      flow: [{ from: "bronnen", to: "lijst", tone: "data", count: 4 }],
      state: { lijst: "warn" },
    },
    {
      id: "herschrijven",
      title: "Stap 2: herschrijf elke bevinding als taak",
      badge: "techniek",
      body: [
        "Een bevinding zegt wat er mis is; een taak zegt wat er straks staat en hoe je dat controleert. 'Organization-schema ontbreekt' wordt: Organization-schema op alle pagina's met naam, adres, telefoon en sameAs-links, gecontroleerd in een testtool voor gestructureerde data.",
        "De regel: een taak is af als iemand anders kan controleren dat hij af is. Als je dat niet kunt opschrijven, is het nog een bevinding.",
      ],
      flow: [["lijst", "taken", "data"]],
      state: { lijst: "idle", taken: "ok" },
    },
    {
      id: "impact",
      title: "Stap 3: impact en inspanning",
      badge: "techniek",
      body: ["Hoog: raakt je entiteit of vindbaarheid, of de pagina voor de vraag die je het liefst wilt winnen. Medium: verbetert één dimensie op één belangrijke pagina. Laag: netjes, maar verandert niets aan wat een systeem over je begrijpt. Inspanning in drie stappen: een uur, een dag, een week of meer."],
      callout: { title: "Snel en klein in de gaten", body: "'Entiteit eenduidig maken' kost een dag en gaat vóór 'breadcrumbs toevoegen' dat een uur kost: het eerste bepaalt of een systeem je herkent, het tweede niet." },
      flow: [["taken", "matrix", "data"]],
      state: { matrix: "busy" },
    },
    {
      id: "lessen",
      title: "Stap 4: koppel elke taak aan een les",
      badge: "techniek",
      body: ["Entiteit en kanalen naar module 3 en 8, antwoordbaarheid naar module 4, bewijs naar module 3 en 9, schema naar module 5, clusters naar module 3, conversie naar module 6. Dit lijkt administratie. Het is wat het plan uitvoerbaar maakt voor iemand die de cursus niet heeft gevolgd, of voor jezelf over twee maanden."],
      flow: [{ from: "lessen", to: "taken", kind: "dependency", tone: "data" }],
      state: { lessen: "ok", matrix: "ok" },
    },
    {
      id: "rangschikken",
      title: "Stap 5: rangschik, dateer, schrap",
      badge: "techniek",
      body: [
        "Sorteer op impact, binnen impact op inspanning. Geef de bovenste drie een datum binnen twee weken en een eigenaar. Geef de rest een blok: dag 1 tot 30, 31 tot 60, 61 tot 90.",
        "Dan schrappen. Wat niet past, gaat naar 'na dag 90'. Een plan met veertig taken is een lijst; een plan met tien gedateerde taken is een systeem.",
      ],
      flow: [["matrix", "plan", "data"], ["matrix", "later", "data"]],
      state: { plan: "ok" },
      dim: ["later"],
    },
    {
      id: "studio-noord",
      title: "Studio Noord: van 22 naar 12",
      badge: "voorbeeld",
      body: ["Studio Noord telde 22 bevindingen en maakte er 17 taken van. De top drie, allemaal hoog: de bedrijfsbeschrijving identiek op zes kanalen (een dag, module 8, Sam, dag 5); Organization-schema met sameAs (een uur, module 5, de webbouwer, dag 7); en het cluster hergebruik met de besparingscijfers uit veertig projecten (weken, module 3 en 9, blok 2)."],
      callout: { title: "Studio Noord", body: "Breadcrumbs: laag, een uur, blok 3, in een gat. Vijf taken gingen naar 'na dag 90', waaronder de Engelstalige versie. Twaalf taken, drie blokken, elke taak een les en een datum." },
      highlight: ["plan"],
      metrics: [
        { id: "bevindingen", label: "Bevindingen", value: "22" },
        { id: "taken", label: "Taken in het plan", value: "12 van 17" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Twee verbeteringen: 'organisatie-entiteit eenduidig maken' (een dag) en 'BreadcrumbList toevoegen' (een uur). Welke zet je bovenaan?"],
      choice: {
        prompt: "Welke taak eerst?",
        options: [
          { id: "entiteit", label: "Entiteit: hoge impact gaat vóór lage impact, ook als het meer werk is", correct: true, note: "Een actieplan rangschikt op impact. Entiteit bepaalt of een systeem je herkent; breadcrumbs niet. Snel-maar-klein hoort erbij, maar niet bovenaan.", flow: [["matrix", "plan", "data"]], state: { plan: "ok" }, highlight: ["plan"] },
          { id: "breadcrumbs", label: "Breadcrumbs: dat is sneller af", correct: false, note: "De verleiding is om de snelle taken bovenaan te zetten, omdat ze zo lekker afgestreept worden. Snel en klein hoort in de gaten tussen de grote taken, niet erboven.", state: { plan: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vier bronnen, één lijst. Bevindingen worden taken met een controleerbaar resultaat. Impact gaat vóór inspanning: entiteit en vindbaarheid eerst, ook als het meer werk is. Elke taak een les, een eigenaar en een datum of blok. Schrappen tot het past. Snel en klein in de gaten, niet bovenaan."],
      flow: "all",
      state: { bronnen: "ok", lijst: "ok", taken: "ok", lessen: "ok", matrix: "ok", plan: "ok", later: "idle" },
    },
  ],
});

/** Module 11 · Meet vandaag je eerste AI referral traffic (quick-win). */
export const meetVandaagJeEersteAiReferralTrafficScene = buildScene({
  id: "meet-vandaag-je-eerste-ai-referral-traffic",
  title: "Meet vandaag je eerste AI referral traffic",
  objective: "Eén rapport, één zoekvak, vijf bronnen: in zes minuten van 'weet ik niet' naar één regel met datum en het woord 'minstens'.",
  outcomes: [
    "Eén standaardrapport, Sessiebron als dimensie, 90 dagen, vijf zoekopdrachten.",
    "Nul is ook een meting. Schrijf 'minstens' voor elk getal.",
    "Het getal mist alles zonder klik, zonder verwijzing of via AI Overviews. Daarom meet je zichtbaarheid apart.",
  ],
  objects: grid([
    { id: "assistenten", kind: "assistant", label: "AI-assistenten", sub: "noemen je in een antwoord" },
    { id: "bezoeker", kind: "customer", label: "Bezoeker", sub: "klikt door naar je site" },
    { id: "rapport", kind: "report", label: "Verkeersrapport", sub: "Sessiebron, 90 dagen" },
    { id: "zoekvak", kind: "retrieval", label: "Zoekvak", sub: "vijf bronnen, vijf keer" },
    { id: "regel", kind: "document", label: "Eén regel", sub: "Mira: 'Minstens 14'" },
    { id: "mist", kind: "warning", label: "Wat het mist", sub: "zonder klik of verwijzing" },
  ], 3),
  perRow: 3,
  steps: [
    {
      id: "probleem",
      title: "Komt er nu al iets binnen?",
      badge: "probleem",
      body: ["Misschien heb je in module 6 een segment, een verkenning en een dashboard gebouwd. Misschien ook niet; die module is de zwaarste van de cursus. Dit is de versie van vijf minuten. Aan het einde weet je of er nu al iets binnenkomt, en heb je het eerste getal voor je AI-referral-baseline."],
      flow: [["assistenten", "bezoeker", "response"], ["bezoeker", "rapport", "event"]],
    },
    {
      id: "rapport",
      title: "Stap 1: verkeersrapport, Sessiebron, 90 dagen",
      badge: "techniek",
      body: ["In Google Analytics 4: Rapporten, Acquisitie, Verkeersacquisitie. Klik op de dimensienaam boven de eerste kolom en kies Sessiebron. Zet het datumbereik op de afgelopen 90 dagen; een maand is te kort, AI-verkeer is bij de meeste MKB-sites nog klein. In Plausible, Matomo of Fathom heet het Bronnen of Referrers."],
      state: { rapport: "ok" },
      highlight: ["rapport"],
    },
    {
      id: "zoeken",
      title: "Stap 2: zoek vijf keer",
      badge: "techniek",
      body: ["Typ in het zoekvak boven de tabel achter elkaar chatgpt, perplexity, copilot, gemini en claude, en noteer per keer het aantal sessies. Nul treffers is ook een meting. Zie je een bron met 'ai' of 'chat' in de naam die je niet kent, noteer hem apart; AI Visibility herkent er nog meer."],
      flow: [{ from: "rapport", to: "zoekvak", tone: "data", count: 5 }],
      state: { zoekvak: "busy" },
    },
    {
      id: "noteren",
      title: "Stap 3: noteer één regel, met 'minstens'",
      badge: "techniek",
      body: ["Datum van vandaag, periode, per bron het aantal, het totaal, en het woord 'minstens' ervoor. Dus: 'Minstens 41 sessies uit herkenbare AI-bronnen in de 90 dagen tot vandaag: ChatGPT 28, Perplexity 9, Copilot 4, Gemini 0, Claude 0.' Over een maand komt de tweede regel."],
      callout: { title: "Wat dit getal mist", body: "Assistenten die geen verwijzing meesturen (die bezoeken staan onder direct). Een klant die je naam leest en later je adres intypt. Een vermelding zonder klik. En klikken uit AI Overviews, die binnenkomen als gewoon Google-verkeer." },
      flow: [["zoekvak", "regel", "data"], { from: "mist", to: "regel", kind: "dependency", tone: "error" }],
      state: { zoekvak: "ok", regel: "ok", mist: "warn" },
    },
    {
      id: "mira",
      title: "Mira, in zes minuten",
      badge: "voorbeeld",
      body: ["Mira had module 6 overgeslagen. Verkeersacquisitie, Sessiebron, 90 dagen, vijf zoekopdrachten. Resultaat: chatgpt 11, perplexity 3, de rest 0. Veertien sessies op ruim achthonderd. Ze schreef: 'Minstens 14, derde kwartaal.'"],
      callout: { title: "Mira Coaching", body: "Twee weken later vulde ze het aan met de drie cliënten die in het kennismakingsgesprek een AI-assistent noemden. Veertien sessies naast drie cliënten zei: tweede kanaal, en het rapport ziet het grootste deel niet." },
      highlight: ["regel"],
      metrics: [
        { id: "sessies", label: "AI-sessies", value: "minstens 14" },
        { id: "clienten", label: "Noemden een assistent", value: "3 cliënten" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je hebt je regel genoteerd. Waarom staat er 'minstens' voor het getal?"],
      choice: {
        prompt: "Waarom 'minstens'?",
        options: [
          { id: "mist", label: "Omdat bezoek zonder verwijzing, zonder klik of via AI Overviews er niet in zit", correct: true, note: "Alle vier zijn groot. Daarom staat er 'minstens' voor het getal, en daarom meet je in module 7 ook zichtbaarheid in de antwoorden zelf.", state: { mist: "warn", regel: "ok" }, highlight: ["mist"] },
          { id: "bronnen", label: "Omdat je maar vijf bronnen zocht; met alle bronnen erbij is het compleet", correct: false, note: "Meer bronnen tellen helpt, maar wat zonder verwijzing of zonder klik binnenkomt, of via AI Overviews, zie je in verkeersdata nooit.", state: { regel: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Eén standaardrapport, Sessiebron als dimensie, 90 dagen, vijf zoekopdrachten. Zes minuten. Nul is ook een meting. Schrijf 'minstens' voor elk getal. Het getal mist alles zonder klik, zonder verwijzing of via AI Overviews; daarom meet je zichtbaarheid apart. Dit is de eerste regel van je AI-referral-baseline. De tweede komt over een maand."],
      flow: "all",
      state: { rapport: "ok", zoekvak: "ok", regel: "ok", mist: "warn" },
    },
  ],
});

/** Module 11 · Eindproject: AI Search Growth System (project). */
export const eindprojectAiSearchGrowthSystemScene = buildScene({
  id: "eindproject-ai-search-growth-system",
  title: "Eindproject: AI Search Growth System",
  objective: "Zeven onderdelen in één document en één dashboard: vijf dimensies los van elkaar, een plan in drie blokken, en drie tests voor het af is.",
  outcomes: [
    "Zeven onderdelen, één document, één dashboard. Geen nieuw werk; alles op één plek in herhaalbare vorm.",
    "Vijf dimensies los van elkaar, elk met steekproef, 'minstens' of datum. Nooit één samengesteld getal.",
    "Het plan heeft drie blokken met een verwachte beweging per blok, opgeschreven vóór je begint.",
    "Drie tests: overdracht, maand, bewijs. Her-audit op dag 91.",
  ],
  objects: grid([
    { id: "seo", kind: "report", label: "SEO-baseline", sub: "Studio Noord: ruim 1.500" },
    { id: "referral", kind: "browser", label: "AI-referral", sub: "minstens 312" },
    { id: "visibility", kind: "spreadsheet", label: "AI-visibility", sub: "genoemd 12 van 60" },
    { id: "benchmark", kind: "crowd", label: "Benchmark", sub: "verliest op onderwerpdekking" },
    { id: "audit", kind: "eval", label: "GEO-audit", sub: "68, 54 en 71" },
    { id: "plan", kind: "calendar", label: "90-dagenplan", sub: "drie blokken, dag 91" },
    { id: "dashboard", kind: "monitor", label: "Meetdashboard", sub: "één rij per maand" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "een-document",
      title: "Zeven onderdelen, één document",
      badge: "idee",
      body: ["Het AI Search Growth System is geen nieuw werk; het is alles wat je al hebt gemaakt, op één plek, in een vorm die iemand anders kan lezen en jij over negentig dagen kunt herhalen. Bovenaan: de datum, de methode in één zin per meting, en 'Alle cijfers zijn ondergrenzen of interne meetlatten; dit document voorspelt geen rankings.'"],
      show: ["seo", "referral", "visibility", "benchmark", "audit"],
    },
    {
      id: "baselines",
      title: "Stap 1 tot 3: drie baselines",
      badge: "techniek",
      body: [
        "SEO-baseline: klikken en vertoningen per maand, de tien sterkste pagina's en zoekopdrachten, en de technische status in vier regels. Het referentiepunt waar de rest tegen afsteekt.",
        "AI-referral-baseline: sessies in 90 dagen, per bron, met 'minstens' voor elk aantal. AI-visibility-baseline: het document uit module 7, ongewijzigd, met vermelding en citatie als 'x van 60 (y%)'.",
      ],
      state: { seo: "ok", referral: "ok", visibility: "ok" },
    },
    {
      id: "benchmark-audit",
      title: "Stap 4 en 5: benchmark en audit",
      badge: "techniek",
      body: [
        "Het raster uit module 10, met de cellen 'onverklaard' erin, plus één alinea die het verbindt met de visibility baseline: wie wint op de vraag die jij het liefst wint, en wat heeft zijn geciteerde pagina dat de jouwe niet heeft?",
        "De GEO-audit voor je drie pagina's, met datum en één interpretatiezin per pagina: 'Op onze checklist van zichtbare factoren slaagt x%.' Geen vergelijking met concurrenten; daar is het raster voor.",
      ],
      flow: [{ from: "benchmark", to: "visibility", kind: "dependency", tone: "data" }],
      state: { benchmark: "ok", audit: "ok" },
    },
    {
      id: "plan",
      title: "Stap 6: het plan in drie blokken",
      badge: "techniek",
      body: ["Verdeel de actielijst over drie blokken van dertig dagen, per blok met de meting die zou moeten bewegen. Blok 1 meestal entiteit en vindbaarheid: minder onjuiste beweringen. Blok 2 de pagina voor je waardevolste vraag: citatie op die vraag. Blok 3 het cluster en de kanalen: vermelding over de hele set. Schrijf de verwachting op vóór je begint."],
      flow: [{ from: "audit", to: "plan", kind: "dependency", tone: "data" }, { from: "benchmark", to: "plan", kind: "dependency", tone: "data" }],
      state: { plan: "ok" },
      highlight: ["plan"],
    },
    {
      id: "dashboard",
      title: "Stap 7: het meetdashboard",
      badge: "techniek",
      body: ["Eén rij per maand, vijf kolommen: organisch zoekverkeer, AI-referral (minstens), vermelding (x van 60), citatie (x van 60), auditscore per pagina. Vul de eerste rij met de baselines en hang het aan de maandafspraak. Bovenaan: 'Conclusies na drie rijen, niet na één.'"],
      callout: { title: "Vijf losse getallen", body: "Niet optellen, niet middelen, geen 'AI-score van 61'. Verkeer en zichtbaarheid zijn verschillende dingen, en de auditscore is een meetlat voor je pagina's, geen uitkomst." },
      flow: [["seo", "dashboard", "data"], ["referral", "dashboard", "data"], ["visibility", "dashboard", "data"], ["audit", "dashboard", "data"], { from: "plan", to: "dashboard", kind: "dependency", tone: "event" }],
      state: { dashboard: "ok" },
    },
    {
      id: "studio-noord",
      title: "Het systeem van Studio Noord",
      badge: "voorbeeld",
      body: ["Eerste rij: organisch ruim 1.500 sessies per maand, AI-referral minstens 312, vermelding 12 van 60, citatie 5 van 60, audit 68, 54 en 71. Plan: blok 1 bedrijfsbeschrijving en schema, blok 2 drie clusterpagina's met de besparingscijfers, blok 3 reviews en branchevermeldingen. Her-audit dag 91."],
      callout: { title: "Studio Noord, drie maanden later", body: "Vermelding 38%, citatie 24%, de clusterpagina's twee keer geciteerd. Niet elke verwachting klopte; de reviews leverden in de metingen niets zichtbaars op. Dat stond ook in het document, en daarom was het bruikbaar." },
      highlight: ["dashboard"],
      metrics: [
        { id: "vermelding", label: "Vermelding", value: "12 van 60, later 38%" },
        { id: "citatie", label: "Citatie", value: "5 van 60, later 24%" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De overdrachtstest: je geeft het document aan je webbouwer. Hij kan taak 1 van blok 1 niet uitvoeren zonder jou iets te vragen. Wat betekent dat?"],
      choice: {
        prompt: "De overdrachtstest slaagt niet.",
        options: [
          { id: "taak", label: "De taak mist een controleerbaar resultaat of een les", correct: true, note: "Het document is pas af als alle drie de tests slagen: overdracht, maand en bewijs. Maak de taak controleerbaar en zet de les erachter.", state: { plan: "ok" }, highlight: ["plan"] },
          { id: "lezer", label: "De webbouwer moet eerst de cursus volgen", correct: false, note: "Het document is bedoeld voor iemand die de cursus niet heeft gevolgd. Als hij het niet kan uitvoeren, ligt het aan de taak, niet aan de lezer.", state: { plan: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Zeven onderdelen, één document, één dashboard. Geen nieuw werk; alles op één plek in herhaalbare vorm. Vijf dimensies los van elkaar, elk met steekproef, 'minstens' of datum. Nooit één samengesteld getal. Het plan heeft drie blokken met een verwachte beweging per blok, opgeschreven vóór je begint. Drie tests: overdracht, maand, bewijs. Her-audit op dag 91."],
      flow: "all",
      state: { seo: "ok", referral: "ok", visibility: "ok", benchmark: "ok", audit: "ok", plan: "ok", dashboard: "ok" },
    },
  ],
});
