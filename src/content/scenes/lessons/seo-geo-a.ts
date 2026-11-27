import { buildScene, type ObjSpec } from "../patterns";

/**
 * Scènes voor de lessen van deze cursus die nog geen scène hadden (visual-first, golf 1–5).
 * Elke export eindigt op `Scene` en is gebouwd met `buildScene`; het register leest alle exports.
 *
 * Cursus 03 · SEO + GEO, eerste helft (modules 1–6). Elke zin in `body` komt uit de les;
 * het bedrijfsvoorbeeld zit in de `sub`-labels en de callouts.
 */

/**
 * Slangraster zoals in `buildScene`, maar met meer ruimte tussen de rijen: de labels van de
 * bovenste rij (met ondertitel) blijven zo onder hun eigen object staan. Kolom 2,45 en rij
 * 4,3 zijn de standaard van de bouwer; `rowStep` en `colStep` mogen alleen groter.
 */
function spaced(objects: ObjSpec[], perRow: number, colStep = 4.2, rowStep = 6.8): ObjSpec[] {
  const rows = Math.ceil(objects.length / perRow);
  return objects.map((o, i) => {
    const row = Math.floor(i / perRow);
    const inRow = Math.min(perRow, objects.length - row * perRow);
    let col = i % perRow;
    if (row % 2 === 1) col = inRow - 1 - col;
    const t = (col - (inRow - 1) / 2) * colStep;
    const d = (row - (rows - 1) / 2) * rowStep;
    const r = (n: number) => Math.round(n * 100) / 100;
    return { ...o, at: [r(t + d), r(-t + d)] as [number, number] };
  });
}

/**
 * Vrije plaatsing op hetzelfde raster: kolom loopt langs de schermhorizontaal, rij naar beneden.
 * Voor scènes waarin een stroom anders over een tussenliggend object zou lopen.
 */
function cell(col: number, row: number, colStep = 4.2, rowStep = 6.8): [number, number] {
  const r = (n: number) => Math.round(n * 100) / 100;
  return [r(col * colStep + row * rowStep), r(-col * colStep + row * rowStep)];
}

/**
 * Module 1 · Wat is GEO en wat verandert er werkelijk? (gratis les, referentieles)
 *
 * Herzien na de kwaliteitsaudit van 27 november 2026 (docs/human-ahead/seo-geo-audit-implementation.md).
 * Het diagram is een vereenvoudigd model in drie lagen: de klant en zijn vraag (links), een
 * AI-zoekfunctie die een index raadpleegt en relevante passages als context gebruikt (midden),
 * en mogelijke uitkomsten (onder). Elke lijn heeft één betekenis:
 *   stroom (pakketje reist)  vraag, zoekopdracht, opgehaalde passage, context, antwoord
 *   hoort bij (stippel)      een pagina is gecrawld en geïndexeerd: voorwaarde, er reist niets
 *   mogelijk (stippel + pijl) kan gebeuren, hoeft niet: doorklikken naar je site
 * De voorbeelden zelf (vraag, bronnen, antwoord, vergelijking, oefening) staan als podiumkaart
 * onder het model; het paneel houdt het leerdoel, het inzicht en de nuance.
 */
export const watIsGeoEnWatVerandertErWerkelijkScene = buildScene({
  id: "wat-is-geo-en-wat-verandert-er-werkelijk",
  title: "Van klantvraag naar mogelijk AI-antwoord",
  model: "Vereenvoudigd model",
  ending: "inline",
  presentation: "canvas",
  version: 3,
  reviewedAt: "2026-11-27",
  objective: "Begrijpen hoe informatie van je website wel of niet in een AI-antwoord terechtkomt, en wat je eraan kunt doen.",
  outcomes: [
    "Je legt GEO uit in gewone taal, en hoe het samenhangt met SEO.",
    "Je weet dat informatie op je site niet vanzelf in een AI-antwoord komt: ze moet bereikbaar, geïndexeerd en relevant zijn.",
    "Je ziet het verschil tussen vage claims en concrete, controleerbare bedrijfsinformatie.",
    "Je noemt drie verbeteringen voor je eigen bedrijfspagina.",
    "Je weet waarom een vermelding of aanbeveling nooit gegarandeerd is.",
    "Je meet zichtbaarheid, vermeldingen, bezoek en aanvragen als aparte uitkomsten.",
  ],
  // Twee rijen, links naar rechts: boven de vraag en het zoekpad, onder het antwoord en de passages.
  grid: {
    ai: [2, 0], index: [3, 0], "site-a": [4, 0],
    bezoek: [0, 1], klant: [1, 1], antwoord: [2, 1], passages: [3, 1], "site-b": [4, 1],
  },
  objects: [
    { id: "klant", kind: "caller", label: "Klant", sub: "stelt een vraag" },
    { id: "ai", kind: "assistant", label: "AI-zoekfunctie", sub: "zoekt en schrijft" },
    { id: "index", kind: "database", label: "Zoekindex", sub: "gecrawlde pagina's" },
    { id: "site-a", kind: "browser", label: "Website A", sub: "algemene claims" },
    { id: "site-b", kind: "browser", label: "Website B", sub: "concrete feiten" },
    { id: "passages", kind: "chunks", label: "Passages", sub: "relevant voor deze vraag" },
    { id: "antwoord", kind: "output", label: "AI-antwoord", sub: "soms met bronvermelding" },
    { id: "bezoek", kind: "browser", label: "Bezoek aan je site", sub: "alleen als iemand doorklikt" },
  ],
  steps: [
    {
      id: "vraag",
      short: "Klantvraag",
      title: "Een klant stelt een vraag",
      badge: "probleem",
      goal: "Herkennen waarom het ertoe doet of je bedrijf in een AI-antwoord voorkomt.",
      guide: ["De klant stelt een vraag.", "De AI-zoekfunctie krijgt de vraag binnen.", "In de kaart het antwoord. Staat Van Dijk Installatie erin, en hoe?"],
      marks: ["klant", "ai", ""],
      anchor: "ai",
      predict: { prompt: "Een klant vraagt een AI-zoekfunctie om een installateur. Wat krijgt hij te zien?", options: [{ id: "lijst", label: "Een lijst met tien links, zoals vroeger" }, { id: "antwoord", label: "Een kort antwoord met een paar bedrijfsnamen, soms met bron" }, { id: "een", label: "Precies één bedrijf: het beste" }], answer: "antwoord", explain: "Meestal een samengevat antwoord dat een paar bedrijven noemt, niet altijd met een link naar de bron." },
      body: [
        "Steeds meer mensen stellen hun vraag aan een AI-zoekfunctie, zoals AI Overviews in Google, ChatGPT-zoeken of Copilot. Het antwoord noemt een paar bedrijven, soms met een link.",
        "Voor jou als ondernemer is de vraag: kom ik daarin voor, en zo ja, als naam, als bron of met een link?",
      ],
      exhibit: "geo-vraag",
      show: ["klant", "ai"],
      flow: [{ from: "klant", to: "ai", tone: "request", label: "vraag" }],
      focus: ["klant", "ai"],
    },
    {
      id: "definitie",
      short: "Wat is GEO",
      title: "Wat is GEO?",
      badge: "idee",
      goal: "GEO uitleggen in gewone taal, inclusief wat het niet kan.",
      guide: ["De AI-zoekfunctie schrijft een antwoord.", "Het antwoord gaat terug naar de klant, soms met een bron.", "In de kaart: gewone zoekresultaten naast een AI-antwoord."],
      marks: ["ai", "klant", ""],
      anchor: "antwoord",
      body: [
        "GEO, Generative Engine Optimization, gaat over hoe je informatie gevonden, begrepen en gebruikt kan worden door AI-zoekfuncties, en of je bedrijf daarin genoemd kan worden.",
        "GEO kan een systeem niet dwingen jou te kiezen of te noemen. Het vergroot de kans dat jouw informatie bruikbaar is.",
      ],
      more: {
        title: "Waar komt de term vandaan?",
        body: [
          "De term komt uit onderzoek van Aggarwal en anderen (2024). Zij testten in een nagebootste AI-zoekmachine welke aanpassingen aan teksten de zichtbaarheid in antwoorden veranderden.",
          "Bronvermeldingen, citaten en concrete cijfers hielpen in hun opzet; zoekwoorden herhalen hielp niet. Het is onderzoek in een testomgeving, geen recept dat bij elk systeem werkt.",
        ],
      },
      exhibit: "geo-definitie",
      show: ["antwoord"],
      flow: [
        { from: "ai", to: "antwoord", tone: "response", label: "schrijft" },
        { from: "antwoord", to: "klant", tone: "response", label: "antwoord" },
      ],
      focus: ["klant", "ai", "antwoord"],
    },
    {
      id: "samen",
      short: "SEO en GEO",
      title: "SEO en GEO werken samen",
      badge: "techniek",
      goal: "De overlap tussen SEO en GEO beschrijven.",
      guide: ["De AI-zoekfunctie zoekt in een zoekindex.", "Dat is hetzelfde fundament als bij gewone zoekresultaten.", "In de kaart: wat SEO en GEO delen. Klik op een onderdeel."],
      marks: ["ai", "index", ""],
      anchor: "index",
      body: [
        "SEO is meer dan bovenaan staan. Het gaat om pagina's die zoekmachines kunnen vinden, crawlen, indexeren en begrijpen, met nuttige inhoud en een goede ervaring voor bezoekers.",
        "AI-zoekfuncties bouwen daar vaak op: AI Overviews in Google gebruikt dezelfde index. Goede SEO is daarom de basis voor GEO, geen alternatief.",
      ],
      more: {
        title: "Wat Google er zelf over zegt",
        body: [
          "Volgens Google Search Central zijn er geen extra eisen om in AI Overviews of AI Mode te verschijnen. Een pagina moet geïndexeerd zijn en een fragment mogen tonen. Speciale opmaak of aparte AI-bestanden zijn niet nodig.",
          "Bing heeft GEO in februari 2026 in zijn richtlijnen opgenomen, en noemt trucs die AI-antwoorden proberen te sturen uitdrukkelijk spam.",
        ],
      },
      exhibit: "geo-overlap",
      show: ["index"],
      flow: [{ from: "ai", to: "index", tone: "request", label: "zoekt" }],
      focus: ["klant", "ai", "index", "antwoord"],
      choice: {
        prompt: "Wat klopt er over SEO en GEO?",
        options: [
          { id: "overlap", label: "Ze overlappen. Wat zoekmachines niet kunnen vinden of begrijpen, kan een AI-zoekfunctie ook moeilijk gebruiken.", correct: true, note: "Precies. Vindbaar en begrijpelijk zijn is voor allebei de basis. GEO voegt de vraag toe of je informatie bruikbaar is als bron voor een antwoord.", state: { index: "ok" } },
          { id: "vervangt", label: "GEO vervangt SEO: zoekresultaten doen er niet meer toe.", correct: false, note: "Nee. Zoekresultaten bestaan nog, en AI-antwoorden staan er vaak naast. Bovendien gebruiken veel AI-zoekfuncties een zoekindex. Zonder goede SEO wordt GEO moeilijk." },
          { id: "ranking", label: "SEO gaat alleen over op plek één staan.", correct: false, note: "Te smal. SEO gaat ook over vindbaarheid, indexering, duidelijke inhoud en hoe je resultaat eruitziet. Een hoge positie is één mogelijke uitkomst." },
        ],
      },
    },
    {
      id: "bronnen",
      short: "Waar komt het vandaan",
      title: "Waar komt de informatie vandaan?",
      badge: "techniek",
      goal: "Onderscheiden: informatie die bestaat, die bereikbaar is, die geïndexeerd is en die echt wordt opgehaald.",
      guide: ["Website A en B zijn gecrawld en geïndexeerd. Een voorwaarde: er reist niets.", "Alleen wat in de index staat, kan worden opgehaald.", "In de kaart: per fase vallen pagina's af. Klik door de fases."],
      marks: ["site-a", "index", ""],
      anchor: "site-a",
      predict: { prompt: "Een site heeft twaalf pagina's. Hoeveel daarvan komen in een antwoord op één vraag terecht?", options: [{ id: "alle", label: "Alle twaalf: de AI kent de hele site" }, { id: "helft", label: "Ongeveer de helft" }, { id: "paar", label: "Een of twee, als het al gebeurt" }], answer: "paar", explain: "Een pagina moet bereikbaar en geïndexeerd zijn, en relevant voor deze vraag. Meestal blijven er maar een of twee passages over." },
      body: [
        "Een AI-zoekfunctie kent niet vanzelf je hele website. Een pagina moet bereikbaar zijn, gecrawld en geïndexeerd. Pas dan kan een systeem er bij een vraag iets uit ophalen.",
        "Wat het ophaalt, hangt af van de vraag. Meestal zijn dat een paar passages, niet je hele site.",
      ],
      more: {
        title: "Wat bepaalt of een pagina meedoet?",
        body: [
          "Een pagina achter een inlog, geblokkeerd in robots.txt of met noindex kan niet in de zoekresultaten komen. Met nosnippet of data-nosnippet beperk je welke tekst getoond mag worden, ook in AI-functies van Google.",
          "Andere systemen hebben eigen crawlers. ChatGPT-zoeken gebruikt bijvoorbeeld OAI-SearchBot. Het model hier is vereenvoudigd: niet elk systeem werkt precies zo.",
        ],
      },
      exhibit: "geo-trechter",
      show: ["site-a", "site-b"],
      flow: [
        { from: "site-a", to: "index", kind: "dependency", label: "geïndexeerd" },
        { from: "site-b", to: "index", kind: "dependency" },
      ],
      focus: ["ai", "index", "site-a", "site-b"],
    },
    {
      id: "passage",
      short: "Van bron naar antwoord",
      title: "Van bron naar antwoord",
      badge: "techniek",
      goal: "Uitleggen hoe een opgehaalde passage als context in een antwoord kan belanden.",
      guide: ["Uit de index komen een paar passages.", "Die gaan als context naar het antwoord.", "In de kaart: welke zin van website B in het antwoord terugkomt."],
      marks: ["passages", "antwoord", ""],
      anchor: "passages",
      predict: { prompt: "Welk deel van website B komt in het antwoord terecht?", options: [{ id: "intro", label: "\"Wij zijn een installatiebedrijf met acht monteurs.\"" }, { id: "antwoord", label: "De zin die de vraag over een woning uit de jaren 80 beantwoordt" }, { id: "alles", label: "De hele pagina" }], answer: "antwoord", explain: "Een systeem haalt de passage op die bij de vraag past. Een zin die los gelezen een antwoord geeft, is het bruikbaarst." },
      body: [
        "In dit vereenvoudigde model zoekt de AI-zoekfunctie bij de vraag in de index, haalt een paar relevante passages op en schrijft daarmee een antwoord. Soms staat de bron erbij, met een link.",
        "Het antwoord is een samenvatting door een taalmodel. Het kan fouten bevatten, dus controleer wat over jou wordt gezegd.",
      ],
      more: {
        title: "Zoekt een systeem maar één keer?",
        body: ["Niet altijd. Google beschrijft dat AI Overviews en AI Mode meerdere verwante zoekopdrachten kunnen doen over deelonderwerpen (query fan-out). Zo komen er bronnen in beeld die bij de oorspronkelijke vraag niet bovenaan stonden."],
      },
      exhibit: "geo-passage",
      show: ["passages"],
      flow: [
        { from: "index", to: "passages", tone: "data", label: "haalt op" },
        { from: "passages", to: "antwoord", tone: "data", label: "context" },
        { from: "antwoord", to: "klant", tone: "response" },
      ],
      state: { passages: "ok", antwoord: "ok" },
      highlight: ["passages"],
      focus: ["ai", "index", "passages", "antwoord"],
    },
    {
      id: "vergelijk",
      short: "Twee bedrijven",
      title: "Twee installateurs vergeleken",
      badge: "voorbeeld",
      goal: "Het verschil zien tussen vage claims en concrete, controleerbare informatie.",
      guide: ["Website A: drie claims, niets te controleren.", "Website B: feiten die de vraag beantwoorden.", "In de kaart: zet de markeringen aan en klik op een stuk tekst."],
      marks: ["site-a", "site-b", ""],
      anchor: "site-b",
      body: [
        "Website A en B bieden dezelfde dienst. A vertelt vooral over zichzelf. B beantwoordt de vraag van de klant, met feiten die je kunt nagaan.",
        "Dit is een gesimuleerd voorbeeld. Concrete informatie maakt een pagina bruikbaarder als bron, maar garandeert niet dat een systeem haar kiest.",
      ],
      exhibit: "geo-vergelijk",
      state: { "site-a": "warn", "site-b": "ok" },
      highlight: ["site-a", "site-b"],
      focus: ["index", "site-a", "site-b", "passages"],
      choice: {
        prompt: "De klant vraagt: \"Is een warmtepomp zinvol voor mijn woning uit 1985?\" Welke pagina helpt het meest bij een antwoord?",
        options: [
          { id: "b", label: "Website B: die noemt bouwjaar, isolatie en wat ze in eigen projecten zagen.", correct: true, note: "Klopt. B beantwoordt de vraag met controleerbare feiten. Dat maakt de pagina bruikbaarder, voor mensen en mogelijk voor AI-zoekfuncties. Een garantie dat B genoemd wordt, is het niet.", flow: [{ from: "site-b", to: "index", kind: "dependency" }, { from: "index", to: "passages", tone: "data" }], highlight: ["site-b"] },
          { id: "a", label: "Website A: die heeft de meeste ervaring.", correct: false, note: "\"Jarenlange ervaring\" is een claim die niemand kan controleren, en die beantwoordt de vraag over de woning niet.", state: { "site-a": "warn" } },
          { id: "toeval", label: "Maakt niet uit: een AI-zoekfunctie kiest toch willekeurig.", correct: false, note: "Niet willekeurig, wel onvoorspelbaar. Relevantie en duidelijke inhoud tellen mee, maar hoe zwaar precies is niet openbaar en verschilt per systeem." },
        ],
      },
    },
    {
      id: "verbeteren",
      short: "Wat kun je doen",
      title: "Wat kun je verbeteren?",
      badge: "techniek",
      goal: "Concrete verbeteringen aan een bedrijfspagina kunnen aanwijzen.",
      guide: ["Website A krijgt de informatie die ontbrak.", "Nu kan ook A een bruikbare passage leveren.", "In de kaart: zet de verbeteringen een voor een aan."],
      marks: ["site-a", "index", ""],
      anchor: "site-a",
      body: [
        "De meeste winst zit in gewone dingen. Zeg wat je doet, voor wie en waar. Onderbouw wat je belooft, houd je bedrijfsgegevens overal gelijk en zorg dat de pagina bereikbaar en actueel is.",
        "Dat helpt eerst je klanten. Een pagina die mensen beter begrijpen, is meestal ook beter te gebruiken voor zoek- en AI-systemen.",
      ],
      more: {
        title: "En structured data, llms.txt of AI-bestanden?",
        body: ["Google zegt dat speciale opmaak of aparte AI-bestanden niet nodig zijn voor de AI-functies in Search. Structured data kan helpen, maar moet kloppen met wat op de pagina staat. Wees voorzichtig met wie je een vast trucje verkoopt."],
      },
      exhibit: "geo-verbeter",
      state: { "site-a": "ok" },
      highlight: ["site-a"],
      focus: ["index", "site-a", "site-b"],
    },
    {
      id: "onzeker",
      short: "Geen garantie",
      title: "Wat je niet kunt garanderen",
      badge: "techniek",
      goal: "Begrijpen waarom een vermelding, aanbeveling of klik niet gegarandeerd is.",
      guide: ["Het antwoord krijgt een waarschuwing: controle nodig.", "Dezelfde vraag kan een ander antwoord geven.", "In de kaart: stel de vraag op drie manieren."],
      marks: ["antwoord", "ai", ""],
      anchor: "antwoord",
      predict: { prompt: "Je stelt dezelfde vraag morgen opnieuw, of aan een ander systeem. Wat gebeurt er?", options: [{ id: "zelfde", label: "Je krijgt precies hetzelfde antwoord" }, { id: "anders", label: "Het antwoord kan andere bedrijven en bronnen noemen" }, { id: "niets", label: "Er komt geen antwoord meer" }], answer: "anders", explain: "Antwoorden verschillen per formulering, per systeem en per moment. Daarom meet je, in plaats van één keer te kijken." },
      body: [
        "Er is geen openbaar, universeel GEO-algoritme. Elk systeem kiest bronnen op zijn eigen manier, en het antwoord kan per formulering en per moment verschillen.",
        "Wie je een plek in ChatGPT of AI Overviews belooft, belooft iets wat niemand in de hand heeft.",
      ],
      exhibit: "geo-onzeker",
      state: { antwoord: "warn" },
      focus: ["klant", "ai", "antwoord"],
      choice: {
        prompt: "Een bureau belooft: \"Binnen 30 dagen word je aanbevolen in ChatGPT.\" Wat is je reactie?",
        options: [
          { id: "vraag", label: "Vragen wat ze concreet doen, en hoe ze meten wat het oplevert.", correct: true, note: "Goed. Een eerlijk bureau belooft geen plek, maar verbeteringen aan je informatie en een meetplan voor vermeldingen, bezoek en aanvragen." },
          { id: "tekenen", label: "Tekenen: dertig dagen klinkt redelijk.", correct: false, note: "Niemand kan een aanbeveling garanderen. Google, Bing en OpenAI zeggen dat zelf ook." },
          { id: "nooit", label: "AI-zoeken negeren: je hebt er toch geen invloed op.", correct: false, note: "Geen garantie betekent niet geen invloed. Duidelijke, controleerbare en bereikbare informatie vergroot de kans dat je bruikbaar bent." },
        ],
      },
    },
    {
      id: "meten",
      short: "Meten",
      title: "Hoe meet je resultaat?",
      badge: "techniek",
      goal: "Zichtbaarheid, vermeldingen, bezoek, aanvragen en opdrachten als aparte uitkomsten meten.",
      guide: ["Alleen als de klant doorklikt, komt er bezoek.", "Een vermelding zonder klik meet je op een andere manier.", "In de kaart: vijf uitkomsten, elk met een eigen meting."],
      marks: ["bezoek", "antwoord", ""],
      anchor: "antwoord",
      body: [
        "Zichtbaar zijn, genoemd worden, bezoek krijgen en een aanvraag krijgen zijn verschillende dingen. Een vermelding zonder klik kan waarde hebben, maar dat meet je op een andere manier dan bezoek.",
        "Meet ze daarom apart, en kijk uiteindelijk naar aanvragen en opdrachten.",
      ],
      more: {
        title: "Waar vind je de cijfers?",
        body: [
          "Google Search Console telt verkeer uit AI-functies mee onder het zoektype Web; er is geen apart AI-rapport. Bing Webmaster Tools heeft een AI Performance-rapport (proefversie) dat vermeldingen toont, geen klikken.",
          "Bezoek uit ChatGPT of Perplexity zie je in je statistieken alleen als de verwijzing herkenbaar is. Niet alles is te meten.",
        ],
      },
      exhibit: "geo-meten",
      show: ["bezoek"],
      flow: [{ from: "klant", to: "bezoek", kind: "possible", label: "klikt soms door" }],
      state: { antwoord: "ok" },
      focus: ["bezoek", "klant", "antwoord"],
    },
    {
      id: "lab",
      short: "Probeer het zelf",
      title: "Probeer het zelf: verbeter een bedrijfstekst",
      badge: "check",
      goal: "Zelf een vage bedrijfstekst concreet en controleerbaar maken.",
      guide: ["Dit is de pagina van website A.", "In de kaart: markeer wat vaag is en kies verbeteringen.", "Controleer je keuze en lees de feedback."],
      marks: ["site-a", "", ""],
      anchor: "site-a",
      body: [
        "Nu jij. Hieronder staat de tekst van een installatiebedrijf. Maak hem duidelijker voor een klant die wil weten of dit bedrijf hem kan helpen.",
        "Je krijgt uitleg bij elke keuze. Er komt geen score voor zichtbaarheid uit, want die is niet te voorspellen.",
      ],
      exhibit: "geo-lab",
      state: { "site-a": "busy" },
      highlight: ["site-a"],
      focus: ["site-a", "index"],
    },
    {
      id: "afsluiting",
      short: "Afsluiting",
      title: "Wat je meeneemt",
      badge: "samenvatting",
      guide: ["Het model speelt de route nog één keer.", "In de kaart: de drie inzichten en een checklist.", "In het paneel: je volgende stap."],
      marks: ["klant", "", ""],
      anchor: "antwoord",
      body: ["Drie dingen om te onthouden: informatie moet vindbaar en bereikbaar zijn, concreet en controleerbaar helpt mensen en systemen, en een vermelding is nooit gegarandeerd. Meet daarom wat het oplevert."],
      exhibit: "geo-recap",
      flow: [
        { from: "klant", to: "ai", tone: "request" },
        { from: "ai", to: "index", tone: "request" },
        { from: "index", to: "passages", tone: "data" },
        { from: "passages", to: "antwoord", tone: "data" },
        { from: "antwoord", to: "klant", tone: "response" },
      ],
      state: { klant: "ok", "site-a": "ok", "site-b": "ok", passages: "ok", antwoord: "ok", ai: "idle", index: "idle" },
      focus: ["klant", "ai", "index", "passages", "antwoord"],
    },
  ],
});

/** Module 1 · Zero-click en citatiegedrag. */
export const zeroClickEnCitatiegedragScene = buildScene({
  id: "zero-click-en-citatiegedrag",
  title: "Zero-click: genoemd zonder bezoek",
  objective: "Hetzelfde AI-antwoord heeft twee uitkomsten, een klik of een onthouden naam; daarom meet je verkeer en zichtbaarheid apart.",
  outcomes: ["Wat zero-click precies betekent en waarom het al bestond vóór AI.", "Hoe antwoordmachines bronnen noemen, en waarom dat gedrag per systeem verschilt.", "Waarom je verkeer en zichtbaarheid vanaf nu als twee aparte cijfers behandelt."],
  objects: spaced([
    { id: "klant", kind: "caller", label: "Klant", sub: "kiest een installateur" },
    { id: "assistent", kind: "assistant", label: "AI-assistent", sub: "noemt drie namen" },
    { id: "website", kind: "browser", label: "Jouw website" },
    { id: "analytics", kind: "monitor", label: "Analytics", sub: "AI-verkeer, een ondergrens" },
    { id: "meting", kind: "spreadsheet", label: "Zichtbaarheid", sub: "vermelding en citatie" },
    { id: "telefoon", kind: "phone", label: "Telefoon", sub: "'ik vroeg het aan ChatGPT'" },
  ], 3, 4.2, 8),
  perRow: 3,
  steps: [
    {
      id: "onzichtbaar",
      title: "Een klant die in je analytics niet bestaat",
      badge: "probleem",
      body: ["Een klant die jouw naam leest in een AI-antwoord, de naam onthoudt en twee dagen later belt, heeft je website misschien nooit bezocht. In je analytics bestaat die klant niet, of hij staat er als \"direct\" zonder herkomst. Wie alleen op verkeer stuurt, concludeert dan dat AI niets oplevert. Dat kan kloppen. Het kan ook precies verkeerd zijn."],
      show: ["klant", "assistent", "website", "telefoon"],
      flow: [["klant", "assistent", "request"], ["assistent", "klant", "response"], ["klant", "telefoon", "request"]],
      state: { telefoon: "ok" },
      dim: ["website"],
    },
    {
      id: "zero-click",
      title: "Zero-click: het antwoord zonder bezoek",
      badge: "idee",
      body: [
        "Zero-click is een zoekopdracht waarbij de zoeker het antwoord krijgt in de zoekomgeving zelf en niet doorklikt naar een website. Dit is niet nieuw: weerberichten, openingstijden en kennisblokken staan al jaren direct in de resultaten. AI-antwoorden maken dat deel groter, omdat ze ook complexe vragen afhandelen die vroeger wél een klik vereisten.",
        "Het verschil zit in het soort vraag. \"Hoe laat sluit het gemeentehuis\" zonder klik kost niemand omzet. \"Welke installateur in Amersfoort is goed in warmtepompen voor oudere woningen\" zonder klik is iets anders: hier wordt een keuze voorbereid, en jouw naam staat er wel of niet in.",
      ],
      flow: [["klant", "assistent", "request"], ["assistent", "klant", "response"]],
      state: { assistent: "ok", website: "idle" },
      highlight: ["klant"],
    },
    {
      id: "bronnen",
      title: "Hoe systemen bronnen noemen",
      badge: "techniek",
      body: [
        "Nummers in de tekst: answer engines zoals Perplexity zetten achter zinnen een bronnummer dat naar een pagina linkt. Een bronnenlijst: AI Overviews tonen gebruikte pagina's als kaarten, soms ingeklapt. Namen zonder link: een LLM-assistent noemt \"Van Dijk Installatie in Amersfoort\" in een zin, zonder link en zonder bronvermelding.",
        "Vermelding: je naam komt voor in het antwoord. Citatie: je domein of een pagina wordt expliciet als bron aangewezen. Citatie is het sterkste signaal dat je content daadwerkelijk is gebruikt.",
      ],
      flow: [["website", "assistent", "data"], ["assistent", "klant", "response"]],
      state: { website: "ok", assistent: "ok" },
      focus: ["klant", "assistent", "website"],
    },
    {
      id: "verkeer",
      title: "Cijfer 1: AI-verkeer",
      badge: "techniek",
      body: ["AI-verkeer: bezoeken met een herkenbare AI-dienst als verwijzer. Technisch meetbaar in je analytics, maar altijd een ondergrens. Alles zonder klik en alles wat als direct bezoek binnenkomt, ontbreekt."],
      flow: [["klant", "website", "request"], ["website", "analytics", "event"]],
      state: { analytics: "ok" },
      focus: ["klant", "website", "analytics"],
    },
    {
      id: "zichtbaarheid",
      title: "Cijfer 2: AI-zichtbaarheid",
      badge: "techniek",
      body: [
        "AI-zichtbaarheid: hoe vaak je wordt genoemd en geciteerd bij vragen die klanten stellen. Alleen te meten door die vragen zelf te stellen en vast te leggen. Niet in analytics te vinden.",
        "Wie ze optelt, of het ene als vervanging van het andere ziet, meet niets. Een pagina kan veel AI-verkeer trekken en nooit geciteerd worden bij de vragen die commercieel tellen.",
      ],
      callout: { title: "De verleiding van één getal", body: "Een \"AI-zichtbaarheidsscore van 64\" zonder uitleg verbergt precies het onderscheid dat ertoe doet. Vraag altijd: is dit verkeer, vermelding of citatie? Bij hoeveel vragen, hoe vaak gemeten, in welke systemen?" },
      flow: [{ from: "meting", to: "assistent", kind: "exchange", tone: "request" }],
      state: { meting: "ok" },
      focus: ["assistent", "meting", "analytics"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: achttien bezoeken, zes bellers",
      badge: "voorbeeld",
      body: [
        "In de analytics van Van Dijk: achttien bezoeken in twee maanden met Perplexity of ChatGPT als verwijzer, bijna allemaal op één artikel over de isolatie-eisen voor een warmtepomp. Weinig, zou je zeggen.",
        "De kantoormedewerker houdt bij hoe bellers het bedrijf hebben gevonden. Zes bellers in diezelfde maand zeggen iets als \"ik had het gevraagd aan ChatGPT\". Geen van die zes staat in de analytics als AI-verwijzing; vijf kwamen binnen als direct bezoek, één via een Google-zoekopdracht op de bedrijfsnaam.",
      ],
      callout: { title: "Het serieuzere meetinstrument", body: "De vraag \"hoe heb je ons gevonden\" aan de telefoon is op dit moment een serieuzer meetinstrument dan het verwijzingsrapport." },
      flow: [["website", "analytics", "event"], ["klant", "telefoon", "request"]],
      state: { analytics: "warn", telefoon: "ok" },
      highlight: ["telefoon"],
      metrics: [
        { id: "verkeer", label: "AI-verwijzingen", value: "18" },
        { id: "bellers", label: "Bellers via AI", value: "6" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Waarom mag je AI-verkeer en AI-zichtbaarheid niet bij elkaar optellen?"],
      choice: {
        prompt: "Twee cijfers: optellen of apart houden?",
        options: [
          { id: "apart", label: "Apart: ze meten verschillende dingen met verschillende methoden", correct: true, note: "Verkeer is een ondergrens uit analytics, zichtbaarheid is een aandeel uit herhaalde metingen. Opgeteld verbergen ze wat je moet weten.", highlight: ["analytics", "meting"], state: { analytics: "ok", meting: "ok" } },
          { id: "optellen", label: "Optellen: samen geven ze het totale effect van AI", correct: false, note: "Een pagina kan veel AI-verkeer trekken en nooit geciteerd worden; een bedrijf kan vaak genoemd worden en nauwelijks klikken krijgen. Beide situaties vragen om verschillende acties.", state: { analytics: "error", meting: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Zero-click bestond al; AI-antwoorden breiden het uit naar vragen waarbij een keuze wordt voorbereid. Systemen citeren verschillend: bronnummers, bronkaarten of alleen een naam zonder link. Vermelding en citatie zijn twee signalen; citatie bewijst dat je content is gebruikt. Verkeer en zichtbaarheid meet je apart."],
      flow: "all",
      state: { klant: "ok", assistent: "ok", website: "ok", analytics: "ok", meting: "ok", telefoon: "ok" },
    },
  ],
});

/** Module 2 · Zoekintentie en informatiearchitectuur. */
export const zoekintentieEnInformatiearchitectuurScene = buildScene({
  id: "zoekintentie-en-informatiearchitectuur",
  title: "Van zoekterm naar één plek",
  objective: "Achter één zoekterm zitten vier intenties; elke vraag krijgt één pagina, en de site wordt ingedeeld naar vragen in plaats van afdelingen.",
  outcomes: ["Hoe je de vraag achter een zoekterm herkent, en waarom die vraag je pagina bepaalt.", "De vier intentietypes en wat elk vraagt van een pagina.", "Hoe je je site indeelt zodat elke vraag één duidelijke plek heeft."],
  objects: spaced([
    { id: "zoekterm", kind: "prompt", label: "Zoekterm" },
    { id: "intentie", kind: "decision", label: "Intentie", sub: "begrijpen, vergelijken, regelen" },
    { id: "systeem", kind: "assistant", label: "Antwoordmachine", sub: "zoekt het beste antwoord" },
    { id: "uitleg", kind: "article", label: "Uitlegpagina", sub: "informationeel" },
    { id: "vergelijking", kind: "spreadsheet", label: "Vergelijking", sub: "vergelijkend" },
    { id: "dienst", kind: "browser", label: "Dienstpagina", sub: "transactioneel" },
    { id: "overzicht", kind: "layers", label: "Overzicht" },
  ], 3),
  perRow: 3,
  steps: [
    {
      id: "diensten",
      title: "Een pagina die \"Diensten\" heet",
      badge: "probleem",
      body: ["De meeste MKB-websites zijn ingedeeld naar hoe het bedrijf over zichzelf denkt: Home, Over ons, Diensten, Projecten, Contact. Klanten zoeken niet zo. Voor antwoordmachines is dat een uitsluiting: een systeem dat zoekt naar het beste antwoord op een specifieke vraag, slaat een pagina die \"Diensten\" heet over."],
      show: ["zoekterm", "systeem", "overzicht"],
      flow: [["zoekterm", "systeem", "request"]],
      state: { overzicht: "warn" },
    },
    {
      id: "intentie",
      title: "Zoekintentie: het doel achter de woorden",
      badge: "idee",
      body: ["Zoekintentie is het doel dat iemand heeft wanneer hij zoekt of een vraag stelt: iets begrijpen, iets vergelijken, iets kopen of iemand vinden. \"Warmtepomp\" kan zijn: wat is het, wat kost het, welke past bij mij, wie installeert hem bij mij in de buurt. Vier vragen, vier verschillende antwoorden, en dus vier verschillende pagina's."],
      flow: [{ from: "zoekterm", to: "intentie", kind: "arrow", tone: "request" }],
      state: { intentie: "busy", overzicht: "idle" },
      focus: ["zoekterm", "intentie", "systeem"],
    },
    {
      id: "typen",
      title: "Elke intentie vraagt een andere pagina",
      badge: "techniek",
      body: [
        "Informationeel: \"Hoe werkt een hybride warmtepomp?\" Vraagt om uitleg, zonder verkooppraat. Vergelijkend: \"Hybride of volledig elektrisch bij een woning uit 1985?\" Vraagt om criteria, voorbeelden, een eerlijk oordeel. Transactioneel: \"Warmtepomp laten installeren Amersfoort offerte.\" Vraagt om prijsindicatie, werkwijze en een duidelijke volgende stap.",
        "Navigationeel: \"Van Dijk Installatie openingstijden.\" Vraagt om een vindbare, correcte bedrijfspagina. Eén pagina die alles een beetje doet, beantwoordt geen van de vier goed.",
      ],
      flow: [{ from: "intentie", to: "uitleg", kind: "arrow", tone: "request" }, { from: "intentie", to: "vergelijking", kind: "arrow", tone: "request" }, { from: "intentie", to: "dienst", kind: "arrow", tone: "request" }],
      state: { intentie: "ok", uitleg: "ok", vergelijking: "ok", dienst: "ok" },
    },
    {
      id: "matchen",
      title: "Antwoordmachines matchen ook",
      badge: "techniek",
      body: ["Antwoordmachines maken dit onderscheid ook, impliciet. Een informatieve vraag krijgt een uitleg met bronnen die uitleggen. Een vraag naar een aanbieder krijgt namen van aanbieders. Een pagina die de intentie niet matcht, komt in geen van beide antwoorden terecht."],
      flow: [["zoekterm", "systeem", "request"], ["uitleg", "systeem", "data"]],
      state: { systeem: "ok" },
      highlight: ["uitleg"],
      dim: ["vergelijking", "dienst"],
    },
    {
      id: "architectuur",
      title: "Elke vraag één plek",
      badge: "techniek",
      body: [
        "Eén onderwerp per pagina, één pagina per onderwerp. Als twee pagina's dezelfde vraag beantwoorden, concurreren ze met elkaar en wint er meestal geen.",
        "Structuur volgt vragen, niet afdelingen. Je mag een overzichtspagina hebben, maar de pagina's eronder heten naar wat klanten zoeken. De hiërarchie is zichtbaar in URL's, broodkruimels en interne links.",
      ],
      flow: [{ from: "overzicht", to: "uitleg", kind: "dependency", tone: "data" }, { from: "overzicht", to: "vergelijking", kind: "dependency", tone: "data" }, { from: "overzicht", to: "dienst", kind: "dependency", tone: "data" }],
      state: { overzicht: "ok", vergelijking: "ok", dienst: "ok" },
      focus: ["overzicht", "uitleg", "vergelijking", "dienst"],
    },
    {
      id: "mira",
      title: "Mira: drie vragen, drie pagina's",
      badge: "voorbeeld",
      body: [
        "Mira's pagina Coaching beschreef haar aanpak in zes alinea's. Nette tekst, maar welke vraag beantwoordde hij? Geen enkele specifiek. Ze schreef op welke vragen haar klanten stellen vóór ze bellen.",
        "Drie vragen, drie pagina's, elk met de vraag als uitgangspunt. De pagina Coaching bleef bestaan als overzicht met links naar de drie. Geen nieuwe dienst, geen nieuwe tekst over haarzelf.",
      ],
      callout: { title: "De drie vragen van Mira", body: "\"Ik ben net leidinggevende en loop vast, is coaching dan zinvol?\" (informationeel). \"Wat is het verschil tussen loopbaancoaching en een leiderschapstraining?\" (vergelijkend). \"Wat kost een coachingstraject en hoe lang duurt het?\" (transactioneel)." },
      flow: [{ from: "intentie", to: "uitleg", kind: "arrow", tone: "request" }, { from: "intentie", to: "vergelijking", kind: "arrow", tone: "request" }, { from: "intentie", to: "dienst", kind: "arrow", tone: "request" }],
      state: { uitleg: "ok", vergelijking: "ok", dienst: "ok", overzicht: "ok" },
      highlight: ["overzicht"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Twee pagina's op je site beantwoorden dezelfde vraag. Wat is het probleem?"],
      choice: {
        prompt: "Twee pagina's, één vraag. Wat gebeurt er?",
        options: [
          { id: "concurreren", label: "Ze concurreren met elkaar en geen van beide beantwoordt de vraag volledig", correct: true, note: "Crawlers en systemen weten niet welke de bron moet zijn. Samenvoegen of kiezen: één onderwerp per pagina, één pagina per onderwerp.", state: { uitleg: "ok" }, highlight: ["uitleg"] },
          { id: "dubbel", label: "Niets: twee pagina's geven dubbel zoveel kans om gekozen te worden", correct: false, note: "Als twee pagina's dezelfde vraag beantwoorden, wint er meestal geen. Het systeem weet niet welke de bron moet zijn.", state: { uitleg: "error", vergelijking: "error", systeem: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Zoekintentie is het doel achter de woorden: begrijpen, vergelijken, regelen of vinden. Elke intentie vraagt om een ander soort pagina; één pagina voor alles beantwoordt niets goed. Deel je site in naar vragen van klanten, niet naar afdelingen van het bedrijf. Eén onderwerp per pagina, één pagina per onderwerp, en een zichtbare hiërarchie."],
      flow: "all",
      state: { zoekterm: "ok", intentie: "ok", systeem: "ok", uitleg: "ok", vergelijking: "ok", dienst: "ok", overzicht: "ok" },
    },
  ],
});

/** Module 2 · Autoriteit en prestaties. */
export const autoriteitEnPrestatiesScene = buildScene({
  id: "autoriteit-en-prestaties",
  title: "Autoriteit komt van buiten",
  objective: "Links, vermeldingen en een echte auteur geven een systeem reden om jouw pagina te kiezen; snelheid is een drempel, geen wedstrijd.",
  outcomes: ["Wat autoriteit in zoeken concreet betekent: links, vermeldingen en aantoonbare expertise.", "Waarom die signalen ook meewegen bij antwoordmachines, en waar dat een hypothese blijft.", "Wat Core Web Vitals meten, en hoeveel aandacht snelheid verdient."],
  objects: spaced([
    { id: "links", kind: "browser", label: "Andere sites", sub: "vier inkomende links" },
    { id: "pagina", kind: "article", label: "Jouw pagina", sub: "Studio Noord" },
    { id: "systeem", kind: "retrieval", label: "Zoeksysteem", sub: "kiest, niet willekeurig" },
    { id: "vermeldingen", kind: "doc-stack", label: "Vermeldingen", sub: "vakblad, zonder link" },
    { id: "snelheid", kind: "monitor", label: "Core Web Vitals", sub: "LCP, INP, CLS" },
    { id: "auteur", kind: "coach", label: "Auteur", sub: "naam en functie erbij" },
    { id: "gekocht", kind: "warning", label: "Gekochte links", sub: "werken tegen je" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "kiezen",
      title: "Twee pagina's, even goed. Welke wordt gekozen?",
      badge: "probleem",
      body: ["Twee pagina's beantwoorden dezelfde vraag even goed. Daar komt autoriteit in beeld: de redenen die een systeem heeft om de ene bron meer te vertrouwen dan de andere. Dat was al zo bij Google en het is logischerwijs ook zo bij systemen die uit meerdere bronnen één antwoord bouwen. Ze moeten kiezen, en ze kiezen niet willekeurig."],
      show: ["pagina", "systeem"],
      flow: [["pagina", "systeem", "data"]],
      state: { systeem: "busy" },
    },
    {
      id: "links",
      title: "Links: een stem, niet alle stemmen gelijk",
      badge: "idee",
      body: ["Autoriteit is geen score die je kunt opzoeken. Het is een verzameling signalen van buiten je eigen site. Een verwijzing van een andere site is nog steeds een stem. Een link van een brancheorganisatie, een gemeente, een vakblad of een leverancier zegt meer dan honderd links uit een gekochte directory."],
      callout: { title: "Wat je niet koopt", body: "Linkpakketten, \"autoriteitsboost\" en gastblogs op sites die alleen bestaan om links te verkopen. Autoriteit die werkt, komt uit dingen die je ook zonder zoekmachines zou willen: vakpublicaties, samenwerkingen, pers, tevreden klanten die het opschrijven." },
      flow: [{ from: "links", to: "pagina", kind: "arrow", tone: "data" }, { from: "gekocht", to: "pagina", kind: "arrow", tone: "error" }],
      state: { links: "ok", gekocht: "error", systeem: "idle" },
    },
    {
      id: "vermeldingen",
      title: "Vermeldingen en aantoonbare expertise",
      badge: "techniek",
      body: [
        "Vermeldingen: je bedrijfsnaam in een krantenartikel, een review, een KvK-vermelding of een ledenlijst, ook zonder link. Voor systemen die entiteiten herkennen, bevestigt elke consistente vermelding dat jij bestaat, wat je doet en waar.",
        "Aantoonbare expertise: Google beschrijft in zijn richtlijnen voor beoordelaars E-E-A-T (ervaring, expertise, autoriteit en betrouwbaarheid). Geen rankingfactor die je aanzet, maar wat beoordelaars moeten herkennen: een herkenbare auteur met een echte achtergrond, eigen ervaring, bronnen bij beweringen, kloppende bedrijfsinformatie.",
      ],
      flow: [["vermeldingen", "systeem", "data"], { from: "auteur", to: "pagina", kind: "dependency", tone: "data" }],
      state: { vermeldingen: "ok", auteur: "ok" },
      dim: ["gekocht"],
    },
    {
      id: "antwoordmachines",
      title: "Bekend, plausibel, hypothese",
      badge: "techniek",
      body: [
        "Bekend: Google AI Overviews bouwen op de Google-index en de bijbehorende kwaliteitssignalen. Plausibel: systemen die bronnen ophalen, geven vaker de voorkeur aan bronnen die elders vaak genoemd en gelinkt worden, omdat die signalen al in de onderliggende webindex zitten.",
        "Hypothese: dat vermeldingen zonder link een eigen gewicht hebben in de bronkeuze van LLM-assistenten. Niemand buiten de makers kan het aantonen. Je werkt eraan omdat het ook voor klassieke vindbaarheid en voor klanten goed is.",
      ],
      flow: [{ from: "links", to: "pagina", kind: "arrow", tone: "data" }, ["pagina", "systeem", "data"], ["vermeldingen", "systeem", "data"]],
      state: { pagina: "ok", systeem: "ok", vermeldingen: "warn" },
    },
    {
      id: "snelheid",
      title: "Core Web Vitals: een drempel",
      badge: "techniek",
      body: [
        "Google meet bij echte bezoekers drie dingen per pagina, voor het trage kwart: LCP (grootste element geladen, binnen 2,5 seconden), INP (reactie op klikken of typen, binnen 200 milliseconden) en CLS (verspringen tijdens laden, lager dan 0,1).",
        "Snelheid is een bevestigde rankingfactor, maar een bescheiden: een trage pagina met het beste antwoord wint nog steeds van een snelle pagina zonder antwoord. Een trage server wordt wel minder vaak en minder diep gecrawld.",
      ],
      flow: [{ from: "snelheid", to: "pagina", kind: "dependency", tone: "data" }],
      state: { snelheid: "ok" },
      focus: ["snelheid", "pagina", "systeem"],
      metrics: [
        { id: "lcp", label: "LCP", value: "binnen 2,5 s" },
        { id: "inp", label: "INP", value: "binnen 200 ms" },
        { id: "cls", label: "CLS", value: "lager dan 0,1" },
      ],
    },
    {
      id: "studio-noord",
      title: "Studio Noord: drie kleine dingen",
      badge: "voorbeeld",
      body: [
        "Studio Noord had vier inkomende links en bleek in drie artikelen van een vakblad te zijn genoemd, telkens zonder link, en één keer onder een oude bedrijfsnaam.",
        "Sam vroeg het vakblad de oude naam te corrigeren (één mail), schreef een gastbijdrage voor de nieuwsbrief van de ondernemersvereniging met zijn naam en functie erbij, en zette bij artikelen een korte auteursvermelding met een link naar een pagina over wie Studio Noord is. Geen van de drie is spectaculair. Samen maken ze de studio beter herkenbaar als een echte, consistente, deskundige bron.",
      ],
      flow: [{ from: "links", to: "pagina", kind: "arrow", tone: "data" }, ["vermeldingen", "systeem", "data"], { from: "auteur", to: "pagina", kind: "dependency", tone: "data" }, ["pagina", "systeem", "data"]],
      state: { links: "ok", vermeldingen: "ok", auteur: "ok", pagina: "ok" },
      highlight: ["vermeldingen"],
      metrics: [
        { id: "links", label: "Inkomende links", value: "4" },
        { id: "vermeldingen", label: "Vermeldingen in vakblad", value: "3, één onder oude naam" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je Core Web Vitals zijn groen. Wat doe je met de tijd die je aan snelheid had willen besteden?"],
      choice: {
        prompt: "Groen. En nu?",
        options: [
          { id: "inhoud", label: "Besteden aan inhoud", correct: true, note: "Groen is een drempel, geen wedstrijd. Een snelle pagina zonder antwoord wint niets.", state: { pagina: "ok", snelheid: "ok" }, highlight: ["pagina"] },
          { id: "sneller", label: "Nog sneller maken, want snelheid is een rankingfactor", correct: false, note: "Snelheid is een bescheiden rankingfactor. Een lege snelle pagina scoort perfect en zegt niets zinnigs.", state: { snelheid: "warn", pagina: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Autoriteit komt van buiten: links, vermeldingen en aantoonbare expertise. Voor AI Overviews tellen Googles signalen direct; voor andere systemen is het plausibel, deels hypothese. Gekochte autoriteit werkt tegen je. Core Web Vitals zijn een drempel: haal groen, en besteed de rest van je tijd aan inhoud."],
      flow: "all",
      state: { links: "ok", pagina: "ok", systeem: "ok", vermeldingen: "ok", snelheid: "ok", auteur: "ok" },
      dim: ["gekocht"],
    },
  ],
});

/** Module 3 · Bronkwaliteit, bewijs en originele data. */
export const bronkwaliteitBewijsEnOrigineleDataScene = buildScene({
  id: "bronkwaliteit-bewijs-en-originele-data",
  title: "Van samenvatting naar bron",
  objective: "Een samenvatting is een tussenstap die een systeem kan overslaan; eigen cijfers, voorbeelden en een eigen raamwerk kunnen alleen bij jou vandaan komen.",
  outcomes: ["Waarom een samenvatting van andermans kennis geen reden is om jou te citeren.", "Drie soorten bewijs die bijna elk MKB-bedrijf al heeft en niet online zet.", "Hoe je eigen cijfers eerlijk presenteert, zonder ze groter te maken dan ze zijn."],
  objects: spaced([
    { id: "vijf", kind: "doc-stack", label: "Vijf artikelen", sub: "wat anderen al schreven" },
    { id: "samenvatting", kind: "summary", label: "Samenvatting", sub: "netjes herschreven" },
    { id: "systeem", kind: "assistant", label: "Antwoordmachine", sub: "zoekt nieuwe informatie" },
    { id: "cijfers", kind: "report", label: "Eigen cijfers", sub: "60 trajecten, 2022–2025" },
    { id: "extern", kind: "document", label: "Externe bron", sub: "rapport met vindplaats" },
    { id: "raamwerk", kind: "eval", label: "Eigen raamwerk", sub: "beslisboom, checklist" },
    { id: "voorbeeld", kind: "article", label: "Voorbeeld", sub: "rijtjeswoning uit 1972" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "hetzelfde",
      title: "Duizenden pagina's die hetzelfde zeggen",
      badge: "probleem",
      body: ["Een antwoordmachine heeft bij elke vraag duizenden pagina's die ongeveer hetzelfde zeggen. Ze zijn allemaal geschreven door iemand die eerst drie andere pagina's las. Daartussen valt een pagina met iets wat nergens anders staat op. Niet omdat het mooier is geschreven, maar omdat het nieuwe informatie bevat."],
      show: ["vijf", "samenvatting", "systeem"],
      flow: [["vijf", "samenvatting", "data"], ["samenvatting", "systeem", "data"]],
      state: { samenvatting: "warn" },
    },
    {
      id: "tussenstap",
      title: "Jij bent een tussenstap",
      badge: "idee",
      body: ["Bronkwaliteit is de mate waarin een pagina beweringen onderbouwt met iets controleerbaars. Als jouw pagina vijf andere artikelen samenvat, kan een systeem die vijf artikelen zelf lezen. Jij voegt niets toe; je bent een tussenstap. Als jouw pagina iets bevat wat uit jouw praktijk komt, is er geen andere plek om het te halen. Dan ben jij de bron."],
      flow: [["vijf", "systeem", "data"]],
      state: { systeem: "ok" },
      dim: ["samenvatting"],
    },
    {
      id: "bewijs",
      title: "Drie soorten bewijs die je al hebt",
      badge: "techniek",
      body: [
        "Cijfers uit je eigen werk: geen onderzoeken, maar tellingen. Waardevol juist omdat niemand anders ze heeft. Voorbeelden met details: niet \"veel ervaring met jaren-70-woningen\" maar de rijtjeswoning uit 1972 met enkel glas op de eerste verdieping. Het detail maakt het controleerbaar.",
        "Een eigen manier van kijken: een beslisboom, een checklist, een indeling in types die jij echt toepast. Een raamwerk met een naam wordt letterlijk geciteerd, omdat het verwijsbaar is.",
      ],
      flow: [["cijfers", "systeem", "data"], ["voorbeeld", "systeem", "data"], ["raamwerk", "systeem", "data"]],
      state: { cijfers: "ok", voorbeeld: "ok", raamwerk: "ok" },
    },
    {
      id: "extern",
      title: "Bewijs van buiten telt ook",
      badge: "techniek",
      body: ["Verwijzen naar een betrouwbare externe bron (een rapport van een kennisinstituut, cijfers van een brancheorganisatie, een wettelijke regeling met vindplaats) is geen zwakte. Het laat zien dat je beweringen controleerbaar zijn. De combinatie werkt het best: een externe bron voor de algemene stelling, je eigen cijfers voor wat het in de praktijk betekent."],
      flow: [{ from: "extern", to: "cijfers", kind: "dependency", tone: "data" }],
      state: { extern: "ok" },
      focus: ["extern", "cijfers", "systeem"],
    },
    {
      id: "eerlijk",
      title: "Eerlijk presenteren",
      badge: "techniek",
      body: ["Noem de omvang: \"in 38 van onze laatste 40 projecten\" zegt iets anders dan \"in 95% van de gevallen\". Noem de periode en de context: wanneer, waar, bij welk type klant. Noem wat het niet zegt. Een systeem dat op zoek is naar betrouwbare bronnen, herkent precies deze voorzichtigheid als een kwaliteitssignaal. Een mens ook."],
      callout: { title: "Kleiner, preciezer, geloofwaardiger", body: "Niet \"onderzoek toont aan dat 95% van de woningen geschikt is\", maar \"in 38 van onze laatste 40 projecten in de regio Amersfoort (2024–2025) was een warmtepomp rendabel; de twee uitzonderingen waren vooroorlogse woningen zonder spouwmuur\"." },
      flow: [["cijfers", "systeem", "data"]],
      highlight: ["cijfers"],
      focus: ["cijfers", "systeem", "extern"],
      metrics: [{ id: "omvang", label: "Omvang", value: "38 van 40 projecten" }],
    },
    {
      id: "mira",
      title: "Mira telt zestig trajecten",
      badge: "voorbeeld",
      body: [
        "Mira's artikel \"Waarom nieuwe leidinggevenden vastlopen\" noemde zeven oorzaken uit de managementliteratuur. Het werd gelezen, maar nooit geciteerd: alles stond ook in de boeken waaruit ze het kende.",
        "Van de laatste zestig trajecten had ze de aanleiding genoteerd. Drie oorzaken kwamen in meer dan de helft van de gevallen voor, en dat waren niet de drie die in de boeken bovenaan stonden. Ze herschreef het artikel rond die telling. Hetzelfde onderwerp, maar nu met iets wat alleen zij heeft.",
      ],
      callout: { title: "Wat de telling niet zegt", body: "Haar klanten zijn dertigers in een eerste leidinggevende rol, dus de uitkomst zegt niets over ervaren managers. Precies die zin maakt het artikel betrouwbaarder." },
      flow: [["vijf", "samenvatting", "data"], ["cijfers", "systeem", "data"]],
      state: { samenvatting: "warn", cijfers: "ok", systeem: "ok" },
      highlight: ["cijfers"],
      metrics: [{ id: "omvang", label: "Omvang", value: "60 trajecten, 2022–2025" }],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Wat is er mis met \"95% van de woningen is geschikt\" als het om 38 van 40 eigen projecten gaat?"],
      choice: {
        prompt: "38 van 40 als \"95% van de woningen\"?",
        options: [
          { id: "telling", label: "Het presenteert een telling als onderzoek en verbergt omvang en context", correct: true, note: "Daardoor klinkt het groter en minder betrouwbaar dan het eerlijke cijfer. Noem omvang, periode en context, en wat het niet zegt.", state: { cijfers: "ok" }, highlight: ["cijfers"] },
          { id: "afronding", label: "Niets: 95% is gewoon een nette afronding van 38 van 40", correct: false, note: "Het eerste is controleerbaar en bescheiden; het tweede klinkt als een onderzoek dat het niet is. Voorzichtigheid is juist het kwaliteitssignaal.", state: { cijfers: "error", systeem: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een pagina is bronwaardig als hij iets bevat dat alleen bij jou vandaan kan komen. Drie soorten bewijs liggen klaar in je dossiers: eigen cijfers, voorbeelden met details, een eigen raamwerk. Eerlijk presenteren: omvang, periode en context, en wat het niet zegt. Externe bronnen noemen versterkt je positie; samenvatten zonder eigen bijdrage verzwakt hem."],
      flow: "all",
      state: { systeem: "ok", cijfers: "ok", extern: "ok", raamwerk: "ok", voorbeeld: "ok" },
      dim: ["samenvatting"],
    },
  ],
});

/** Module 3 · Citeerbare uitspraken, merkconsistentie en versheid. */
export const citeerbareUitsprakenMerkconsistentieEnVersheidScene = buildScene({
  id: "citeerbare-uitspraken-merkconsistentie-en-versheid",
  title: "Wat een fragment moet overleven",
  objective: "Een zin wordt uit je pagina gehaald, naast je andere kanalen gezet en op datum beoordeeld; alleen wat dat overleeft, komt in het antwoord.",
  outcomes: ["Wat een zin citeerbaar maakt, en hoe je er een schrijft.", "Waarom merkconsistentie een inhoudelijk principe is, niet een huisstijlkwestie.", "Wat versheid wel en niet betekent, en hoe je het zichtbaar maakt zonder nepdatums."],
  objects: spaced([
    { id: "pagina", kind: "article", label: "Jouw pagina", sub: "warmtepomppagina" },
    { id: "zin", kind: "chunks", label: "Citeerbare zin", sub: "staat op zichzelf" },
    { id: "systeem", kind: "assistant", label: "Antwoordmachine" },
    { id: "antwoord", kind: "output", label: "Antwoord", sub: "met of zonder link" },
    { id: "linkedin", kind: "chat", label: "LinkedIn", sub: "zelfde woorden" },
    { id: "kaart", kind: "folder", label: "Entiteitskaart", sub: "drie kernuitspraken" },
    { id: "datum", kind: "calendar", label: "Bijgewerkt", sub: "en wat er veranderde" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "fragmenten",
      title: "Systemen nemen fragmenten over",
      badge: "probleem",
      body: ["Een antwoordmachine neemt geen pagina's over. Hij neemt fragmenten over: een zin, een definitie, een cijfer met context. Als je pagina geen enkele zin bevat die op zichzelf staat, is er niets om te pakken. Dan kan het systeem je wel begrijpen en zelfs geloven, maar niet citeren."],
      show: ["pagina", "systeem", "antwoord"],
      state: { pagina: "warn" },
    },
    {
      id: "citeerbaar",
      title: "Vier eigenschappen van een citeerbare zin",
      badge: "idee",
      body: ["Hij staat op zichzelf: geen \"zoals hierboven uitgelegd\", geen \"dit\" dat naar een vorige zin verwijst. Hij is stellig: een oordeel of een feit; voorzichtigheid hoort in de zin zelf, als afbakening, niet als vaagheid. Hij is onderbouwd of onderbouwbaar: een cijfer, een voorwaarde, een reden. Hij is kort genoeg om over te nemen: één gedachte."],
      callout: { title: "Citeerbaar", body: "\"Een warmtepomp is in een woning met een energielabel C of beter meestal rendabel zonder extra isolatie. Bij label E of slechter is eerst isoleren bijna altijd goedkoper dan een grotere pomp.\"" },
      flow: [["pagina", "zin", "data"]],
      state: { pagina: "idle", zin: "ok" },
    },
    {
      id: "waar",
      title: "Drie tot vijf per pagina, op de juiste plekken",
      badge: "techniek",
      body: ["Waar deze zinnen horen: bovenaan de pagina (het directe antwoord), als eerste zin van elke sectie, en in een definitieblok als je een begrip uitlegt. Niet elke zin hoeft citeerbaar te zijn. De citeerbare versie kan een systeem overnemen zonder iets uit te leggen."],
      flow: [["zin", "systeem", "data"], ["systeem", "antwoord", "response"]],
      state: { systeem: "ok", antwoord: "ok" },
      focus: ["pagina", "zin", "systeem", "antwoord"],
    },
    {
      id: "consistent",
      title: "Merkconsistentie: overal hetzelfde verhaal",
      badge: "techniek",
      body: [
        "Zegt je bedrijf overal hetzelfde over wat het vindt en hoe het werkt? Als je iets een \"warmteverliesberekening\" noemt op je site, noem het dan niet \"een scan\" op LinkedIn en \"de opname\" in je offertes. Een systeem dat uit meerdere bronnen één beeld opbouwt, krijgt anders een onscherp beeld. Een klant ook.",
      ],
      callout: { title: "Eén document, drie zinnen", body: "Breid je entiteitskaart uit met drie kernuitspraken: wat je gelooft over je vak, hoe je werkt, en wat je anders doet. Elke tekst die naar buiten gaat, bevat minstens één van de drie, letterlijk of bijna letterlijk." },
      flow: [{ from: "kaart", to: "pagina", kind: "dependency", tone: "data" }, { from: "kaart", to: "linkedin", kind: "dependency", tone: "data" }, ["linkedin", "systeem", "data"]],
      state: { kaart: "ok", linkedin: "ok" },
    },
    {
      id: "versheid",
      title: "Versheid: zichtbaar onderhoud",
      badge: "techniek",
      body: [
        "Versheid betekent niet dat je elke week moet publiceren, en zeker niet dat je de datum op oude pagina's aanpast. Het betekent: zichtbaar dat de pagina onderhouden wordt. Een datum van laatste bewerking die klopt, cijfers met een jaartal erbij, een regel over wat er echt veranderde.",
        "Een praktische routine: één keer per kwartaal je tien belangrijkste pagina's doorlopen. Wat verandert, pas je aan en dateer je. Wat niet verandert, laat je staan.",
      ],
      callout: { title: "Geen nepdatums", body: "Systemen vergelijken versies; een nieuwe datum op identieke tekst is precies het soort signaal dat wantrouwen oproept. Ook bij mensen." },
      flow: [{ from: "datum", to: "pagina", kind: "dependency", tone: "data" }],
      state: { datum: "ok" },
      focus: ["datum", "pagina", "zin"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: zelfde woorden, drie kanalen",
      badge: "voorbeeld",
      body: [
        "De warmtepomppagina van Van Dijk had het antwoord bovenaan en de cijfers uit veertig projecten, maar geen enkele zin die een systeem letterlijk kon overnemen: alles stond in alinea's die naar elkaar verwezen. De monteur formuleerde vier uitspraken opnieuw, los van hun alinea.",
        "Eén ervan werd de eerste zin van de sectie over oudere woningen, de tekst van een LinkedIn-post en een regel in de offerte-toelichting. Onderaan de pagina kwam één regel: \"Cijfers bijgewerkt na afronding van de projecten tot en met het tweede kwartaal van 2026.\"",
      ],
      callout: { title: "De zin", body: "\"Bij een tussenwoning uit de jaren zeventig met dubbel glas en dakisolatie is een hybride warmtepomp bijna altijd rendabel; volledig elektrisch pas na het vervangen van de radiatoren.\"" },
      flow: [["pagina", "zin", "data"], { from: "kaart", to: "linkedin", kind: "dependency", tone: "data" }, ["zin", "systeem", "data"], ["linkedin", "systeem", "data"], ["systeem", "antwoord", "response"]],
      state: { zin: "ok", linkedin: "ok", datum: "ok", antwoord: "ok" },
      highlight: ["zin"],
      metrics: [{ id: "uitspraken", label: "Herschreven uitspraken", value: "4" }],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Wat is het verschil tussen versheid tonen en datums manipuleren?"],
      choice: {
        prompt: "Je wilt dat je pagina's actueel ogen. Wat doe je?",
        options: [
          { id: "echt", label: "De datum alleen aanpassen bij een echte wijziging, en noteren wat veranderde", correct: true, note: "Dat is versheid tonen: zichtbaar onderhoud. Voor onderwerpen waar de werkelijkheid verandert, is dat een signaal van betrouwbaarheid.", state: { datum: "ok", pagina: "ok" }, highlight: ["datum"] },
          { id: "vandaag", label: "Elk kwartaal alle publicatiedatums automatisch op vandaag zetten", correct: false, note: "Dat is manipuleren. Systemen kunnen versies vergelijken en lezen een nieuwe datum op ongewijzigde tekst als wantrouwenssignaal.", state: { datum: "error", systeem: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Systemen citeren fragmenten, geen pagina's. Drie tot vijf zinnen per pagina moeten los kunnen staan. Citeerbaar: op zichzelf, stellig, onderbouwd, één gedachte. Merkconsistentie: dezelfde kernboodschappen en termen op elk kanaal, vastgelegd in drie zinnen. Versheid is zichtbaar onderhoud, niet een nieuwe datum op oude tekst."],
      flow: "all",
      state: { pagina: "ok", zin: "ok", systeem: "ok", antwoord: "ok", linkedin: "ok", kaart: "ok", datum: "ok" },
    },
  ],
});

/** Module 3 · Topic authority opbouwen. */
export const topicAuthorityOpbouwenScene = buildScene({
  id: "topic-authority-opbouwen",
  title: "Eén kernpagina, een handvol deelvragen",
  objective: "Een cluster rond één onderwerp: de kernpagina met oordeel, deelpagina's die elk één klantvraag beantwoorden, en links in beide richtingen.",
  outcomes: ["Wat topic authority is en waarom het iets anders is dan veel content hebben.", "Hoe je een onderwerpcluster opbouwt: één kernpagina, een handvol deelvragen, en de links ertussen.", "Hoe je kiest welk onderwerp je als eerste claimt, en welke je bewust laat liggen."],
  objects: [
    { id: "kern", kind: "article", label: "Kernpagina", sub: "hoofdvraag, met oordeel", at: [0, 0] },
    { id: "isolatie", kind: "document", label: "Isolatie", sub: "wat is minimaal nodig?", at: [-5, 0] },
    { id: "hybride", kind: "document", label: "Hybride?", sub: "of volledig elektrisch?", at: [0, -5] },
    { id: "kosten", kind: "document", label: "Kosten", sub: "met en zonder subsidie", at: [5, 0] },
    { id: "geluid", kind: "document", label: "Geluid", sub: "van de buitenunit", at: [0, 5] },
    { id: "systeem", kind: "assistant", label: "Antwoordmachine", sub: "splitst in deelvragen", at: [6.5, -6.5] },
    { id: "blog", kind: "doc-stack", label: "Losse artikelen", sub: "breed, zonder samenhang", at: [-6.5, 6.5] },
  ],
  steps: [
    {
      id: "zes-kanten",
      title: "Eén pagina, of zes kanten?",
      badge: "probleem",
      body: ["Een systeem dat een vraag over warmtepompen in oudere woningen moet beantwoorden, kiest tussen een site met daar één pagina over en een site die het onderwerp van zes kanten belicht: rendement, isolatie-eisen, kosten, subsidie, geluid, voorbeelden. De tweede site heeft niet per se betere tekst, wel meer bewijs dat hij het onderwerp beheerst. Het is een oproep om samenhangender te schrijven, over minder."],
      show: ["kern", "systeem", "blog"],
      flow: [["kern", "systeem", "data"]],
      state: { systeem: "busy", blog: "warn" },
    },
    {
      id: "cluster",
      title: "Topic authority: een cluster",
      badge: "idee",
      body: ["Topic authority is de mate waarin een site een afgebakend onderwerp volledig en samenhangend behandelt. De bouwsteen is een cluster: één kernpagina die de hoofdvraag beantwoordt, met daaromheen een handvol pagina's die elk één deelvraag beantwoorden. Alle deelpagina's linken naar de kernpagina; de kernpagina linkt naar alle deelpagina's."],
      flow: [{ from: "kern", to: "isolatie", kind: "dependency", tone: "data" }, { from: "kern", to: "hybride", kind: "dependency", tone: "data" }, { from: "kern", to: "kosten", kind: "dependency", tone: "data" }, { from: "kern", to: "geluid", kind: "dependency", tone: "data" }],
      state: { kern: "ok", systeem: "idle" },
      dim: ["blog"],
    },
    {
      id: "drie-lezers",
      title: "Waarom het werkt, voor drie lezers",
      badge: "techniek",
      body: [
        "Mensen vinden de deelvraag die ze hebben, en zien dat de rest er ook is. Zoekmachines zien aan de interne links dat de site het onderwerp serieus neemt. AI Overviews splitsen vragen op in deelvragen; een cluster heeft voor elke deelvraag een antwoord klaar.",
        "Antwoordmachines vinden bij een specifieke vraag een specifieke pagina, en bij het controleren van de bron een site die er meer over weet. Dat laatste is plausibel een signaal, geen bewezen factor.",
      ],
      flow: [["hybride", "systeem", "data"], ["kosten", "systeem", "data"]],
      state: { hybride: "ok", kosten: "ok", systeem: "ok" },
      focus: ["kern", "hybride", "kosten", "systeem"],
    },
    {
      id: "kiezen",
      title: "Kies, verzamel, controleer",
      badge: "techniek",
      body: [
        "Kies één onderwerp: het onderwerp dat commercieel het meest telt en waar je echt iets over weet. Van Dijk kiest warmtepompen in oudere woningen, niet \"duurzame installaties\". Verzamel vijf tot acht echte deelvragen uit je inbox, offertegesprekken en telefoon.",
        "Controleer wat je al hebt: pagina's die een deelvraag half beantwoorden, worden deelpagina's na herschrijven. Twee pagina's over dezelfde deelvraag voeg je samen.",
      ],
      callout: { title: "Welk onderwerp eerst", body: "Veel kennis en veel commerciële waarde: je eerste cluster. Veel commerciële waarde, weinig kennis: later, of met een partner. Veel kennis, weinig commerciële waarde: hooguit één pagina. Geen van beide: laten liggen." },
      highlight: ["kern"],
      state: { isolatie: "ok", geluid: "ok" },
    },
    {
      id: "linken",
      title: "Kernpagina, links, en dan stoppen",
      badge: "techniek",
      body: [
        "De kernpagina beantwoordt de hoofdvraag direct en vat elke deelvraag in twee of drie zinnen samen, met een link. Hij is geen inhoudsopgave; hij geeft een oordeel. Elke deelpagina linkt in de eerste alinea naar de kernpagina, met beschrijvende tekst. Deelpagina's linken naar elkaar waar een lezer logisch verder wil.",
        "Als de vijf tot acht deelvragen beantwoord zijn, is het cluster klaar. Nieuwe pagina's komen er alleen bij als klanten een nieuwe vraag gaan stellen.",
      ],
      flow: [{ from: "isolatie", to: "hybride", kind: "arrow", tone: "data" }, { from: "hybride", to: "kosten", kind: "arrow", tone: "data" }],
      state: { kern: "ok", isolatie: "ok", hybride: "ok", kosten: "ok", geluid: "ok" },
      focus: ["kern", "isolatie", "hybride", "kosten", "geluid"],
    },
    {
      id: "mira",
      title: "Mira: van 48 losse artikelen naar één cluster",
      badge: "voorbeeld",
      body: [
        "Mira's blog telde na drie jaar 48 artikelen over twintig onderwerpen. Geen enkel onderwerp had meer dan twee artikelen. Niets linkte naar iets anders. Ze koos één onderwerp: de overgang van vakspecialist naar eerste leidinggevende rol.",
        "Uit de 48 pasten er negen bij dat onderwerp. Zes herschreef ze tot deelpagina's, met één nieuwe kernpagina bovenop. De overige 39 liet ze staan zonder ze te promoten; drie met veel bezoek kregen een link naar de kernpagina. Haar site is nu smaller, maar ergens goed in.",
      ],
      flow: [{ from: "blog", to: "kern", kind: "arrow", tone: "data" }],
      state: { blog: "warn", kern: "ok" },
      highlight: ["kern"],
      metrics: [
        { id: "artikelen", label: "Artikelen vooraf", value: "48" },
        { id: "deelpaginas", label: "Deelpagina's in het cluster", value: "6" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je hebt veel kennis over een onderwerp dat nauwelijks klanten oplevert. Bouw je er een cluster over?"],
      choice: {
        prompt: "Veel kennis, weinig commerciële waarde. Cluster of niet?",
        options: [
          { id: "een-pagina", label: "Nee: hooguit één goede pagina", correct: true, note: "Een cluster kost onderhoud en hoort bij een onderwerp dat zowel kennis als commerciële waarde heeft.", highlight: ["kern"], state: { kern: "ok" } },
          { id: "cluster", label: "Ja: hoe meer pagina's, hoe meer topic authority", correct: false, note: "Topic authority is diepte en samenhang op één onderwerp, geen groot aantal pagina's. Breedte zonder diepte leert systemen dat je over alles een beetje schrijft.", state: { blog: "error", systeem: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Topic authority is aantoonbare diepte op één onderwerp, niet een groot aantal pagina's. Bouwsteen: een cluster met één kernpagina, vijf tot acht deelpagina's en links in beide richtingen. Deelvragen komen uit echte klantgesprekken; het cluster is klaar als die beantwoord zijn. Kies het onderwerp waar kennis en commerciële waarde samenkomen."],
      flow: "all",
      state: { kern: "ok", isolatie: "ok", hybride: "ok", kosten: "ok", geluid: "ok", systeem: "ok" },
      dim: ["blog"],
    },
  ],
});

/** Module 4 · Vergelijkingstabellen, FAQ's en semantische structuur. */
export const vergelijkingstabellenFaqsEnSemantischeStructuurScene = buildScene({
  id: "vergelijkingstabellen-faqs-en-semantische-structuur",
  title: "Tabel, FAQ en koppen: structuur, geen opmaak",
  objective: "Drie structuurvormen op één pagina, elk voor een eigen soort vraag; een crawler leest wat iets is, niet hoe het eruitziet.",
  outcomes: ["Wanneer een vergelijkingstabel een vraag beantwoordt die tekst niet goed kan beantwoorden.", "Het ene criterium dat bepaalt of een FAQ waarde toevoegt of je pagina verdunt.", "Hoe koppen en opsommingen een systeem vertellen hoe je pagina is opgebouwd, en wat het \"semantisch\" aan HTML is."],
  objects: spaced([
    { id: "inbox", kind: "email", label: "Inbox", sub: "aanvraagmails" },
    { id: "faq", kind: "chat", label: "FAQ", sub: "echt gestelde vragen" },
    { id: "pagina", kind: "browser", label: "Pagina", sub: "warmtepomppagina" },
    { id: "crawler", kind: "retrieval", label: "Crawler", sub: "leest structuur" },
    { id: "tabel", kind: "spreadsheet", label: "Vergelijkingstabel", sub: "hybride of elektrisch" },
    { id: "koppen", kind: "layers", label: "Koppen", sub: "h1, h2 als deelvragen" },
    { id: "verzonnen", kind: "warning", label: "Verzonnen vragen", sub: "voor zoekwoorden" },
  ], 4),
  perRow: 4,
  steps: [
    {
      id: "misbruik",
      title: "Gereedschap dat veel misbruikt wordt",
      badge: "probleem",
      body: ["Nadat het antwoord bovenaan staat, moet de rest van de pagina de onderbouwing leveren, en die zo ordenen dat een mens én een machine er doorheen kunnen navigeren. Tabellen, FAQ's en koppen zijn daar het gereedschap voor. Ze worden ook veel misbruikt: tabellen voor dingen die geen vergelijking zijn, FAQ's met twaalf vragen die niemand stelt, koppen die als opmaak worden gebruikt in plaats van als structuur."],
      show: ["pagina", "crawler"],
      flow: [["pagina", "crawler", "data"]],
      state: { crawler: "busy" },
    },
    {
      id: "structuur",
      title: "Structuur zegt wat iets is",
      badge: "idee",
      body: ["Opmaak zegt hoe iets eruitziet; structuur zegt wat iets is. Een kop is de aankondiging van een nieuw onderdeel. Een tabel is een stel dingen vergeleken op dezelfde kenmerken. Een FAQ is een reeks vragen die echt gesteld worden. Systemen lezen structuur, geen opmaak: een kop die technisch een h2 of h3 is, vertelt een crawler dat hier een nieuw onderdeel begint. Dikgedrukte grote tekst vertelt niets."],
      flow: [{ from: "koppen", to: "pagina", kind: "dependency", tone: "data" }, ["pagina", "crawler", "data"]],
      state: { koppen: "ok", crawler: "ok" },
    },
    {
      id: "tabel",
      title: "Een tabel vergelijkt opties op dezelfde kenmerken",
      badge: "techniek",
      body: [
        "Een tabel is op zijn plek als de lezer meerdere opties wil afzetten tegen dezelfde kenmerken: hybride versus volledig elektrisch op kosten, isolatie-eis, geluid en subsidie. Hij laat zich letterlijk overnemen door systemen die vergelijkingsvragen beantwoorden. Is er niets te vergelijken, dan is het een opsomming in een kader.",
        "Drie regels: de eerste rij zijn de kenmerken, de eerste kolom de opties. Elke cel is kort en concreet. Onder de tabel staat het oordeel.",
      ],
      callout: { title: "De oordeelzin onder de tabel", body: "\"Voor een gemiddeld geïsoleerde woning van vóór 1990 is hybride in de meeste gevallen de realistische eerste stap.\"" },
      flow: [{ from: "tabel", to: "pagina", kind: "dependency", tone: "data" }],
      state: { tabel: "ok" },
      focus: ["tabel", "pagina", "crawler"],
    },
    {
      id: "faq",
      title: "FAQ: één criterium",
      badge: "techniek",
      body: [
        "Een FAQ voegt waarde toe als de vragen echt gesteld worden. Dat is het hele criterium. Kun je de vraag letterlijk uit je inbox, je telefoongesprekken of je offertetrajecten halen, dan hoort hij erin. Verzonnen om een zoekwoord te dekken: niet.",
        "Twaalf verzonnen vragen maken de pagina langer zonder beter, verdunnen wat de pagina echt beantwoordt, en leren systemen dat deze site over alles een beetje schrijft. Drie tot zes vragen, elk met een antwoord van twee tot vier zinnen dat op zichzelf staat.",
      ],
      callout: { title: "Over FAQ-markup en rijke resultaten", body: "In 2023 beperkte Google de uitklapbare FAQ-weergave tot een kleine groep sites. Sinds mei 2026 toont Google deze weergave helemaal niet meer. Een FAQ zetten omdat klanten die vragen stellen, is nog steeds goed." },
      flow: [["inbox", "faq", "request"], { from: "faq", to: "pagina", kind: "dependency", tone: "data" }, { from: "verzonnen", to: "faq", kind: "arrow", tone: "error" }],
      state: { faq: "ok", verzonnen: "error" },
    },
    {
      id: "koppen",
      title: "Koppen en lijsten: vier regels",
      badge: "techniek",
      body: ["Eén hoofdkop (h1) per pagina, met de vraag of het onderwerp, niet de bedrijfsnaam. Tussenkoppen (h2) volgen de deelvragen, in de volgorde waarin een lezer ze stelt. Geen niveaus overslaan: systemen leiden de hiërarchie af uit de niveaus. Opsommingen voor opsommingen, tekst voor redeneringen."],
      flow: [{ from: "koppen", to: "pagina", kind: "dependency", tone: "data" }, ["pagina", "crawler", "data"]],
      state: { koppen: "ok", crawler: "ok" },
      highlight: ["koppen"],
      dim: ["verzonnen"],
      focus: ["koppen", "pagina", "crawler"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: korter, en meer antwoorden",
      badge: "voorbeeld",
      body: [
        "Onder het antwoordblok van de warmtepomppagina stond één lange tekst met vetgedrukte regels als \"koppen\". De monteur zette ze om in echte tussenkoppen, geformuleerd als de vragen die ze beantwoordden. De vergelijking hybride-elektrisch stond in drie alinea's; die werd een tabel met de oordeelzin eronder.",
        "De FAQ kreeg vier vragen, letterlijk uit de aanvraagmails van de laatste maanden. Elf vragen die een bureau eerder had toegevoegd om zoekwoorden te dekken, gingen eruit. De pagina werd korter en beantwoordde meer.",
      ],
      flow: [["inbox", "faq", "request"], { from: "tabel", to: "pagina", kind: "dependency", tone: "data" }, ["pagina", "crawler", "data"]],
      state: { inbox: "ok", faq: "ok", tabel: "ok", koppen: "ok", pagina: "ok" },
      dim: ["verzonnen"],
      metrics: [
        { id: "faq", label: "FAQ-vragen uit de inbox", value: "4" },
        { id: "eruit", label: "Zoekwoordvragen eruit", value: "11" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Wat is het ene criterium voor een vraag in een FAQ?"],
      choice: {
        prompt: "Wanneer hoort een vraag in de FAQ?",
        options: [
          { id: "gesteld", label: "Als klanten hem echt stellen", correct: true, note: "Dat is het hele criterium. Haal de vragen uit je inbox, telefoon en offertetrajecten; varianten van dezelfde vraag zijn één vraag.", flow: [["inbox", "faq", "request"]], state: { faq: "ok" }, highlight: ["faq"] },
          { id: "zoekwoord", label: "Als hij een zoekwoord dekt dat je wilt scoren", correct: false, note: "Verzonnen vragen verdunnen de pagina en leren systemen dat je over alles een beetje schrijft.", state: { verzonnen: "error", faq: "warn" } },
          { id: "rijk", label: "Als hij een uitklapbaar rijk resultaat in Google oplevert", correct: false, note: "Sinds mei 2026 toont Google deze weergave helemaal niet meer. Een FAQ om die reden is achterhaald.", state: { faq: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Structuur zegt wat iets is; opmaak zegt hoe het eruitziet. Systemen lezen alleen het eerste. Een tabel vergelijkt opties op dezelfde kenmerken, met een oordeelzin eronder. Een FAQ bevat alleen vragen die echt gesteld worden: drie tot zes, elk zelfstandig beantwoord. Eén h1 met de vraag, h2's die de deelvragen volgen, geen niveaus overslaan, lijsten alleen voor opsommingen."],
      flow: "all",
      state: { inbox: "ok", faq: "ok", pagina: "ok", crawler: "ok", tabel: "ok", koppen: "ok" },
      dim: ["verzonnen"],
    },
  ],
});

/** Module 4 · Van gemiddelde dienstenpagina naar sterke bronpagina (build with me). */
export const vanGemiddeldeDienstenpaginaNaarSterkeBronpaginaScene = buildScene({
  id: "van-gemiddelde-dienstenpagina-naar-sterke-bronpagina",
  title: "Een dienstenpagina herschrijven tot bronpagina",
  objective: "Wat er gebouwd wordt: de klantvraag als hoofdkop, een antwoordblok uit eigen kernpunten, eigen bewijs, en een mens die elke bewering controleert.",
  outcomes: ["Een herschreven dienstenpagina: vraag als hoofdkop, direct antwoordblok, koppen als deelvragen, eigen bewijs, citeerbare zinnen, auteur en één volgende stap.", "Hoe je het model alleen uit je eigen kernpunten laat schrijven, en alles weghaalt wat het toevoegt.", "Een controlelijst die je bij elke volgende pagina opnieuw gebruikt."],
  objects: [
    { id: "kernpunten", kind: "document", label: "Kernpunten", sub: "Sams eigen feiten", at: cell(-1.5, -1) },
    { id: "model", kind: "ai-model", label: "Taalmodel", sub: "schrijft uit de kernpunten", at: cell(-0.5, -1) },
    { id: "antwoordblok", kind: "output", label: "Antwoordblok", at: cell(0.5, -1) },
    { id: "sam", kind: "owner", label: "Sam", sub: "controleert beweringen", at: cell(-0.5, 0) },
    { id: "pagina", kind: "browser", label: "Dienstenpagina", sub: "Studio Noord", at: cell(0.5, 0) },
    { id: "vraag", kind: "caller", label: "Klantvraag", sub: "kosten, hergebruik?", at: cell(1.5, 0) },
    { id: "bewijs", kind: "report", label: "Eigen cijfer", sub: "14 van 18 projecten", at: cell(1.5, 1) },
  ],
  steps: [
    {
      id: "uitgang",
      title: "Een nette pagina die niets beantwoordt",
      badge: "probleem",
      body: ["De uitgangspagina van Studio Noord heet \"Kantoorinrichting\". Hoofdkop: \"Kantoorinrichting door Studio Noord\". Eerste alinea: de visie van de studio. Daarna een opsomming van diensten, een alinea over duurzaamheid, zes foto's en een contactformulier. Geen vraag, geen cijfer, geen auteur, geen prijsindicatie."],
      show: ["pagina", "sam"],
      state: { pagina: "warn" },
    },
    {
      id: "vraag",
      title: "Stap 1: de vraag vaststellen en doormeten",
      badge: "techniek",
      body: [
        "Niet beginnen met schrijven maar met de diagnose. Sam schrijft de vraag op die klanten stellen vóór ze bellen: \"Wat kost het om een klein kantoor opnieuw in te richten, en kan ik mijn bestaande meubilair hergebruiken?\" In de woorden van de klant, uit de aanvraagmails. De hoofdkop wordt straks letterlijk deze vraag.",
        "Dan de tweeminutentest op de bestaande pagina: welke vraag beantwoordt hij, wat staat er in de eerste twee zinnen, klopt de hoofdkop los van de site? Drie keer nee. Dit is de voor-meting.",
      ],
      flow: [{ from: "vraag", to: "pagina", kind: "arrow", tone: "request" }],
      state: { vraag: "ok", pagina: "error" },
      metrics: [{ id: "test", label: "Tweeminutentest", value: "3 keer nee" }],
    },
    {
      id: "antwoordblok",
      title: "Stap 2: het antwoordblok uit eigen kernpunten",
      badge: "techniek",
      body: [
        "Sam heeft zijn kernpunten: een prijsindicatie per werkplek voor advies, een bandbreedte voor volledige herinrichting, en het cijfer dat in de meeste projecten ongeveer de helft van het meubilair blijft. Die gaan in de prompt. Het model schrijft drie tot vier zinnen: het directe antwoord, wanneer het anders ligt, wat de lezer hieronder krijgt.",
        "Sam controleert elke bewering tegen zijn eigen lijst. Elke bewering die je niet hebt aangeleverd, gaat eruit, hoe plausibel ook.",
      ],
      callout: { title: "Wat Sam weghaalt", body: "De eerste versie van het model bevat \"al meer dan tien jaar ervaring\". Dat stond niet in de kernpunten. Sam haalt het weg en corrigeert zelf." },
      flow: [["sam", "kernpunten", "request"], ["kernpunten", "model", "data"], ["model", "antwoordblok", "response"], ["antwoordblok", "sam", "response"]],
      state: { model: "busy", antwoordblok: "warn", sam: "busy", pagina: "idle" },
      highlight: ["sam"],
      focus: ["kernpunten", "model", "antwoordblok", "sam"],
    },
    {
      id: "bewijs",
      title: "Stap 3 en 4: koppen als deelvragen, eigen bewijs",
      badge: "techniek",
      body: [
        "Eerst alleen de koppen: \"Waar het bedrag van afhangt\", \"Wat hergebruik in de praktijk betekent\", \"Drie recente projecten\", \"Hoe een traject bij ons verloopt\", \"Veelgestelde vragen\". Klopt het verhaal? Dan pas verhuist de bestaande tekst; de visie-alinea gaat naar de Over-pagina.",
        "Het cijfer schrijft Sam zelf, zonder model: \"In 14 van onze laatste 18 kantoorprojecten (2024–2026) kon minstens de helft van het bestaande meubilair blijven. De vier uitzonderingen waren kantoren met meubilair ouder dan vijftien jaar.\"",
      ],
      callout: { title: "De uitzonderingen noemen", body: "Sam twijfelt of hij de vier uitzonderingen moet noemen. Hij noemt ze. Daar wordt de pagina geloofwaardiger dan die van concurrenten die alleen successen tonen." },
      flow: [["antwoordblok", "sam", "response"], ["sam", "pagina", "request"], { from: "bewijs", to: "pagina", kind: "dependency", tone: "data" }],
      state: { model: "idle", antwoordblok: "ok", sam: "ok", bewijs: "ok" },
      focus: ["sam", "pagina", "bewijs"],
      metrics: [{ id: "hergebruik", label: "Hergebruik", value: "14 van 18 projecten" }],
    },
    {
      id: "afronden",
      title: "Stap 5 en 6: citeerbaar, FAQ, auteur, volgende stap",
      badge: "techniek",
      body: [
        "Drie zinnen moeten los kunnen staan: de eerste zin van het antwoordblok, de eerste zin onder \"Waar het bedrag van afhangt\" en de cijferzin. De FAQ krijgt vier vragen uit de aanvraagmails; zeven zoekwoordvragen gaan eruit.",
        "Onderaan komt de auteur: Sam de Vries, eigenaar, op basis van 18 kantoorprojecten. De volgende stap is één actie: een gesprek van een half uur aanvragen, met wat de klant daarvoor meeneemt. Dan de checklist en de tweeminutentest opnieuw. Drie keer ja.",
      ],
      flow: [{ from: "vraag", to: "pagina", kind: "arrow", tone: "request" }, ["sam", "pagina", "request"]],
      state: { pagina: "ok", vraag: "ok" },
      metrics: [{ id: "test", label: "Tweeminutentest", value: "3 keer ja" }],
    },
    {
      id: "voor-na",
      title: "Voor en na",
      badge: "voorbeeld",
      body: ["Voor: visie-alinea, opsomming van diensten, alinea over duurzaamheid, zes foto's, contactformulier. Na: de vraag als hoofdkop, een antwoordblok met prijsindicatie en hergebruikcijfer, vijf tussenkoppen als deelvragen, een eigen telling met de uitzonderingen erbij, drie projectbeschrijvingen, een FAQ met vier echte vragen, een auteur met reden en één volgende stap. De pagina is korter geworden en beantwoordt meer. Dat is de normale uitkomst, geen toeval."],
      callout: { title: "Wat je hierna meet", body: "Of deze pagina vaker als bron wordt gekozen, weet je pas na de nulmeting in module 7 en drie maanden herhaling. Direct meetbaar: of de pagina geïndexeerd is, of bezoekers vaker de volgende stap zetten, en of klanten aan de telefoon de pagina noemen." },
      highlight: ["pagina"],
      state: { pagina: "ok", bewijs: "ok", antwoordblok: "ok" },
      metrics: [{ id: "vragen", label: "Vragen beantwoord", value: "zes in plaats van nul" }],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De eerste versie van het antwoordblok bevat een plausibele zin die niet in je kernpunten stond. Wat doe je?"],
      choice: {
        prompt: "Het model voegt \"al meer dan tien jaar ervaring\" toe.",
        options: [
          { id: "weg", label: "Weghalen: alles wat het model toevoegt, gaat eruit", correct: true, note: "Het model schrijft uit jouw kernpunten. Elke bewering die je niet hebt aangeleverd, gaat eruit, hoe plausibel ook. Sam corrigeert zelf.", flow: [["antwoordblok", "sam", "response"]], state: { sam: "ok", antwoordblok: "ok" }, highlight: ["sam"] },
          { id: "laten", label: "Laten staan: het klinkt goed en is waarschijnlijk waar", correct: false, note: "Een bewering die je niet hebt aangeleverd, kun je niet onderbouwen. Het antwoordblok hoort alleen informatie uit je kernpunten te bevatten, en geen zin over het bedrijf of zijn ervaring.", state: { antwoordblok: "error", pagina: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een dienstenpagina herschrijven begint met de vraag en de diagnose, niet met tekst. Het model schrijft uit jouw kernpunten; alles wat het toevoegt, gaat eruit. Bewijs met uitzonderingen erbij is geloofwaardiger dan alleen successen. De pagina wordt korter en beantwoordt meer."],
      flow: "all",
      state: { kernpunten: "ok", model: "idle", antwoordblok: "ok", sam: "ok", pagina: "ok", vraag: "ok", bewijs: "ok" },
    },
  ],
});

/** Module 5 · Person, Product en wanneer je het laat. */
export const personProductEnWanneerJeHetLaatScene = buildScene({
  id: "person-product-en-wanneer-je-het-laat",
  title: "Markeren of laten",
  objective: "Elk voorstel voor markup gaat door drie vragen: staat het zichtbaar op de pagina, is het waar, en is dit echt wat het type beschrijft?",
  outcomes: ["Wanneer een Person-beschrijving zinvol is, en hoe die het bewijs van expertise ondersteunt.", "Waarom de meeste diensten geen Product zijn, en wat er gebeurt als je ze toch zo markeert.", "Drie situaties waarin niet markeren de juiste keuze is."],
  objects: [
    { id: "voorstel", kind: "doc-stack", label: "Voorstel", sub: "\"het maximale eruit halen\"", at: cell(-1.7, -0.6) },
    { id: "vragen", kind: "decision", label: "Drie vragen", sub: "zichtbaar, waar, type", at: cell(-0.5, 0) },
    { id: "person", kind: "employee", label: "Person", sub: "Sam, functie, LinkedIn", at: cell(0.5, -1) },
    { id: "org", kind: "org", label: "Organization", sub: "via het @id", at: cell(1.5, -1) },
    { id: "service", kind: "document", label: "Service", sub: "dienst, zonder prijs", at: cell(0.5, 0) },
    { id: "product", kind: "package", label: "Product", sub: "alleen bij vaste prijs", at: cell(0.5, 1) },
    { id: "laten", kind: "guardrail", label: "Laten", sub: "FAQ, eigen reviews, twijfel", at: cell(-1.6, 0.9) },
  ],
  steps: [
    {
      id: "verleiding",
      title: "Er is zoveel meer te markeren",
      badge: "probleem",
      body: ["Na de vier basistypes komt de verleiding: reviews, prijzen, veelgestelde vragen, instructies, evenementen, personen. Voor de meeste geldt dat ze óf niet van toepassing zijn op wat je doet, óf dat Google er geen rijke weergave meer voor toont, óf dat je ze alleen kunt invullen door iets te beweren dat niet zichtbaar op de pagina staat."],
      show: ["voorstel", "vragen"],
      flow: [["voorstel", "vragen", "data"]],
      state: { vragen: "busy" },
    },
    {
      id: "drie-vragen",
      title: "Drie vragen, in deze volgorde",
      badge: "idee",
      body: ["Staat het zichtbaar op de pagina? Is het waar en controleerbaar? Is dit echt wat het type beschrijft? Als een van de drie nee is, laat je het. Dat is geen gemiste kans; het is de reden dat je overige markup geloofwaardig blijft. Wat overblijft, markeer je en controleer je met de validator."],
      state: { vragen: "ok" },
      highlight: ["vragen"],
    },
    {
      id: "person",
      title: "Person: een echte, zichtbare auteur",
      badge: "techniek",
      body: [
        "Een Person-beschrijving zegt wie iemand is: naam, functie, bij welke organisatie, en waar dezelfde persoon elders op het web te vinden is. Met jobTitle, worksFor (verwijzing naar je Organization via het @id) en sameAs naar een LinkedIn-profiel maakt hij de koppeling tussen tekst, schrijver en bedrijf expliciet voor machines.",
        "Wanneer je het laat: als de persoon niet zichtbaar op de site staat, als iemand niet wil dat zijn naam gekoppeld wordt, of als \"de auteur\" in werkelijkheid een bureau of een model is.",
      ],
      callout: { title: "Persoonsgegevens", body: "Bespreek het met de persoon zelf en zet er niets in wat niet ook zichtbaar op de pagina staat. Geen privé-e-mailadres, geen geboortedatum, geen woonadres." },
      flow: [{ from: "vragen", to: "person", kind: "arrow", tone: "ok" }, { from: "person", to: "org", kind: "arrow", tone: "data" }],
      state: { person: "ok", org: "ok" },
      focus: ["vragen", "person", "org"],
    },
    {
      id: "product",
      title: "De meeste diensten zijn geen Product",
      badge: "techniek",
      body: [
        "Product beschrijft iets dat je verkoopt met een prijs, een beschikbaarheid en eventueel beoordelingen. Een warmtepompinstallatie op maat, een interieurontwerp, een coachingstraject hebben geen vaste prijs op de pagina en geen voorraad. Wie ze toch als Product markeert, moet velden invullen die niet kloppen. Dat is misleidende markup, met gevolgen tot een handmatige maatregel.",
        "Product klopt bij een vaste, zichtbare prijs: een workshopkaart, een pakket, een fysiek product. Voor diensten zonder vaste prijs bestaat Service: wat je aanbiedt en voor wie, zonder prijs- of voorraadvelden.",
      ],
      flow: [{ from: "vragen", to: "service", kind: "arrow", tone: "ok" }, { from: "vragen", to: "product", kind: "arrow", tone: "data" }],
      state: { service: "ok", product: "warn" },
      focus: ["vragen", "service", "product"],
    },
    {
      id: "laten",
      title: "Drie keer laten",
      badge: "techniek",
      body: [
        "FAQ-markup voor een gewone bedrijfssite: Google beperkte de rijke FAQ-weergave in 2023 en toont hem sinds mei 2026 helemaal niet meer; hetzelfde geldt voor HowTo. Beoordelingen van jezelf: aggregateRating met je eigen reviews toont Google niet; link zichtbaar naar het platform waar ze zijn gegeven.",
        "Alles waarvan je niet zeker weet of het waar is. Een onvolledig maar correct schema is beter dan een volledig schema met één fout, want die ene fout maakt de rest verdacht.",
      ],
      flow: [{ from: "vragen", to: "laten", kind: "arrow", tone: "error" }],
      state: { laten: "ok" },
      focus: ["vragen", "laten", "product"],
    },
    {
      id: "studio-noord",
      title: "Studio Noord: minder markup, alles klopt",
      badge: "voorbeeld",
      body: [
        "Een bureau stelde Sam voor: Product op elke dienst met vanafprijzen, FAQPage op elke pagina, aggregateRating met de Google-reviews en HowTo op het stappenplan. Sam liep de drie vragen af. De vanafprijzen stonden niet op de pagina's: laten. FAQ en HowTo: laten, de FAQ zelf blijft zichtbaar staan. De bedrijfsreviews: laten, met een zichtbare link naar het Google-profiel.",
        "Wat overbleef: een Person-blok voor hemzelf en zijn twee ontwerpers op hun teampagina, en Service-beschrijvingen zonder prijs voor de drie diensten.",
      ],
      flow: [["voorstel", "vragen", "data"], { from: "vragen", to: "laten", kind: "arrow", tone: "error" }, { from: "vragen", to: "person", kind: "arrow", tone: "ok" }, { from: "vragen", to: "service", kind: "arrow", tone: "ok" }],
      state: { person: "ok", service: "ok", laten: "ok" },
      dim: ["product"],
      metrics: [
        { id: "person", label: "Person-blokken", value: "3, op de teampagina" },
        { id: "service", label: "Service zonder prijs", value: "3 diensten" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je coachingstraject kost \"vanaf € 1.200\" en dat staat niet op de pagina. Mag je het als Product met die prijs markeren?"],
      choice: {
        prompt: "Product met een vanafprijs die niet zichtbaar is?",
        options: [
          { id: "nee", label: "Nee: Service zonder prijs, of een vaste prijs zichtbaar neerzetten en die markeren", correct: true, note: "De markup zou iets beweren dat de pagina niet laat zien. Wat je markeert, moet overeenkomen met de zichtbare inhoud.", state: { service: "ok" }, highlight: ["service"] },
          { id: "ja", label: "Ja: dat levert sterren en een prijs op in Google", correct: false, note: "Misleidende markup. De gevolgen lopen van het negeren van je markup tot een handmatige maatregel, en een machinelaag die iets anders zegt dan de pagina is een reden om je minder te vertrouwen.", state: { product: "error", vragen: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Person koppelt een echte, zichtbare auteur aan je organisatie en zijn profiel elders. Alleen met instemming, alleen wat zichtbaar is. De meeste diensten zijn Service, geen Product; Product alleen bij een vaste, zichtbare prijs. Drie keer laten: FAQ- en HowTo-markup voor gewone bedrijfssites, beoordelingen van jezelf, alles waarvan je niet zeker bent. Drie vragen vóór elk type: zichtbaar, waar, en is dit echt wat het type beschrijft?"],
      flow: "all",
      state: { vragen: "ok", person: "ok", org: "ok", service: "ok", laten: "ok", product: "idle" },
    },
  ],
});

/** Module 6 · AI-verkeer herkennen in analytics (watch me build). */
export const aiVerkeerHerkennenInAnalyticsScene = buildScene({
  id: "ai-verkeer-herkennen-in-analytics",
  title: "Een segment voor AI-verwijzingen",
  objective: "Wat er gebouwd wordt: alle sessies door één filter op AI-domeinen, bewaard als segment, verdeeld over drie tabbladen en vastgelegd met datum.",
  outcomes: ["Hoe je in een analytics-omgeving een segment bouwt dat alleen AI-verwijzingen bevat.", "Hoe je daar een rapport van maakt met bronnen, landingspagina's en conversies.", "Waar je de meting vastlegt zodat je er volgende maand mee kunt vergelijken."],
  objects: [
    { id: "definitie", kind: "document", label: "Definitie", sub: "AI-domeinen, één patroon", at: cell(-1, -1) },
    { id: "sessies", kind: "database", label: "Alle sessies", sub: "volledige bronnenlijst", at: cell(-2, 0) },
    { id: "segment", kind: "guardrail", label: "Segment", sub: "AI-verwijzingen", at: cell(-1, 0) },
    { id: "bronnen", kind: "report", label: "Bronnen", sub: "per assistent", at: cell(0, -1) },
    { id: "landing", kind: "browser", label: "Landingspagina's", sub: "bronpagina's", at: cell(0, 0) },
    { id: "trend", kind: "monitor", label: "Trend", sub: "per week, naast organisch", at: cell(0.6, 1) },
    { id: "logboek", kind: "spreadsheet", label: "Logboek", sub: "drie getallen met datum", at: cell(1, 0) },
  ],
  steps: [
    {
      id: "wat",
      title: "Wat je bouwt",
      badge: "idee",
      body: ["We werken in Google Analytics 4, omdat de meeste MKB-sites daarop draaien. De stappen zijn in elke serieuze analytics-tool hetzelfde: filter op verwijzende bron, bewaar het filter, zet er landingspagina en conversies naast. Alleen de menu's heten anders. Je hebt nodig: toegang tot de analytics van je site en je definitie van AI-verkeer uit de vorige les."],
      show: ["definitie", "sessies", "segment"],
    },
    {
      id: "patroon",
      title: "Stap 1: je definitie als één patroon",
      badge: "techniek",
      body: ["In je definitie staan minimaal deze domeinen: chatgpt.com, chat.openai.com, perplexity.ai, copilot.microsoft.com, gemini.google.com, claude.ai. Vul aan met wat je in je eigen bronnenlijst hebt gevonden, en vertaal de lijst naar één patroon. De .* aan beide kanten zorgt dat ook subdomeinen en varianten meetellen."],
      callout: { title: "Het patroon", body: ".*(chatgpt.com|chat.openai.com|perplexity.ai|copilot.microsoft.com|gemini.google.com|claude.ai).*" },
      flow: [{ from: "definitie", to: "segment", kind: "dependency", tone: "data" }],
      state: { definitie: "ok" },
    },
    {
      id: "filter",
      title: "Stap 2 tot 4: verkenning, filter, segment",
      badge: "techniek",
      body: [
        "Maak een nieuwe verkenning in vrije vorm met als dimensies Sessiebron, Sessiebron/medium en Landingspagina, en als statistieken Sessies, Betrokken sessies en je conversies (in GA4 nu \"belangrijke gebeurtenissen\"). Filter op Sessiebron met het patroon. De tabel krimpt tot alleen AI-bronnen. Bij jou kan het nul zijn. Dat is ook een meting.",
        "Een filter geldt voor één tabblad; een segment kun je in elk rapport hergebruiken. Bewaar dezelfde voorwaarde als segment op sessieniveau, noem het AI-verwijzingen, en haal het losse filter weg.",
      ],
      callout: { title: "Let op het datumbereik", body: "Standaard staat dat op 28 dagen. Zet het op de laatste 90 dagen vóór je conclusies trekt: AI-verkeer is bij de meeste MKB-sites nog klein en een maand is te kort om iets te zien." },
      flow: [["sessies", "segment", "data"]],
      state: { segment: "ok" },
      highlight: ["segment"],
      metrics: [{ id: "regels", label: "AI-bronregels bij Van Dijk", value: "4" }],
    },
    {
      id: "tabbladen",
      title: "Stap 5: drie tabbladen",
      badge: "techniek",
      body: ["Binnen dezelfde verkenning drie tabbladen, allemaal met het segment AI-verwijzingen actief. Bronnen: Sessiebron/medium met Sessies en Betrokken sessies, je verdeling over assistenten. Landingspagina's: met Sessies en conversies, welke pagina's als bron worden gebruikt. Trend: Sessies per week over 90 dagen, met Organisch zoeken als tweede segment ernaast. Geef de verkenning een naam met een datum erin."],
      flow: [["segment", "bronnen", "data"], ["segment", "landing", "data"], ["segment", "trend", "data"]],
      state: { bronnen: "ok", landing: "ok", trend: "ok" },
      focus: ["segment", "bronnen", "landing", "trend"],
    },
    {
      id: "inzicht",
      title: "Van Dijk: de warmtepomppagina bovenaan",
      badge: "voorbeeld",
      body: ["Na het filter blijven er bij Van Dijk vier regels over: chatgpt.com twee keer, perplexity.ai en copilot.microsoft.com. In het tabblad Landingspagina's staat de warmtepomppagina bovenaan, met twee derde van alle AI-sessies. De homepage staat op plek vier. Bij Google-verkeer is dat omgekeerd. Dit verschil is het eerste echte inzicht uit het rapport."],
      callout: { title: "Twee keer chatgpt.com", body: "Eén keer onder medium referral en één keer onder een ander medium, door een parameter die de assistent aan de link toevoegt. Het patroon pakt beide, omdat je op bron filtert en niet op medium." },
      flow: [["segment", "landing", "data"]],
      highlight: ["landing"],
      metrics: [{ id: "aandeel", label: "Warmtepomppagina", value: "twee derde van de AI-sessies" }],
    },
    {
      id: "vastleggen",
      title: "Stap 6: controleer en leg vast",
      badge: "techniek",
      body: ["Open twee of drie losse sessies uit het segment en kijk of de bron klopt. Een patroon dat te breed is, zie je zo. Noteer dan drie getallen met datum: totaal AI-sessies laatste 90 dagen, aandeel van alle sessies, en de top drie landingspagina's. Zet ze in je definitie-document. In AI Visibility verschijnt het blok Traffic zodra je analytics gekoppeld is; tot die tijd is dit je handmatige logboek."],
      flow: [["landing", "logboek", "data"], ["trend", "logboek", "data"]],
      state: { logboek: "ok" },
      focus: ["landing", "trend", "logboek"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je verkenning toont over de laatste 28 dagen drie AI-sessies. Wat doe je?"],
      choice: {
        prompt: "Drie sessies in 28 dagen. Conclusie?",
        options: [
          { id: "negentig", label: "Eerst het datumbereik op 90 dagen zetten, dan pas kijken", correct: true, note: "AI-verkeer is bij de meeste MKB-sites nog klein en een maand is te kort om iets te zien. En ook nul is een meting.", state: { trend: "ok" }, highlight: ["trend"] },
          { id: "niets", label: "AI levert niets op; het segment kan weg", correct: false, note: "Een maand is te kort. Bovendien is dit verkeer een ondergrens: alles zonder klik en alles wat als direct bezoek binnenkomt, ontbreekt.", state: { segment: "error", trend: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een segment op Sessiebron met een patroon van AI-domeinen isoleert het herkenbare AI-verkeer. Drie tabbladen: bronnen, landingspagina's, trend naast organisch. Datumbereik 90 dagen; steekproefcontrole op losse sessies. Drie getallen met datum vastleggen. Dit is je AI-referral-baseline in wording."],
      flow: "all",
      state: { definitie: "ok", sessies: "ok", segment: "ok", bronnen: "ok", landing: "ok", trend: "ok", logboek: "ok" },
    },
  ],
});

/** Module 6 · Landingspagina's uit AI-assistenten. */
export const landingspaginasUitAiAssistentenScene = buildScene({
  id: "landingspaginas-uit-ai-assistenten",
  title: "De landingspagina als signaal",
  objective: "Een assistent linkt naar de pagina waar zijn antwoord stond; daarom landt AI-verkeer diep, en lees je in de landingslijst welke pagina's bronwaardig zijn.",
  outcomes: ["Welk soort pagina's AI-verkeer trekt, en waarom dat zelden je homepage is.", "Wat de lijst met landingspagina's zegt over wat systemen bij jou als bron gebruiken.", "Hoe je uit tien regels in een rapport je volgende contentkeuze haalt."],
  objects: [
    { id: "klant", kind: "caller", label: "Klant", sub: "wat kost interieuradvies?", at: cell(-1, 0) },
    { id: "assistent", kind: "assistant", label: "AI-assistent", sub: "kiest de bronpagina", at: cell(0, -1) },
    { id: "kosten", kind: "article", label: "Kostenpagina", sub: "drie prijsbandbreedtes", at: cell(1, 0) },
    { id: "homepage", kind: "browser", label: "Homepage", sub: "plek zeven", at: cell(2, -1) },
    { id: "overons", kind: "document", label: "Over ons", sub: "kwam niet voor", at: cell(2, 0) },
    { id: "rapport", kind: "report", label: "Landingsrapport", sub: "AI-segment, 90 dagen", at: cell(1, 1) },
    { id: "sam", kind: "owner", label: "Sam", sub: "leest de lijst terug", at: cell(0, 1) },
  ],
  steps: [
    {
      id: "feedback",
      title: "Feedback van de systemen zelf",
      badge: "idee",
      body: ["Het landingspagina-rapport is meer dan een lijst. Het is feedback van de systemen zelf: dit zijn de pagina's die wij bruikbaar vonden om een antwoord op te bouwen. Bij Google-verkeer landen de meeste bezoekers op je homepage of op je merknaam. Bij AI-verkeer landen ze op een specifieke pagina, omdat de assistent precies die pagina als bron noemde."],
      show: ["kosten", "homepage", "overons", "rapport", "sam"],
    },
    {
      id: "bron",
      title: "De assistent linkt naar de zin die hij gebruikte",
      badge: "techniek",
      body: ["Een assistent linkt naar de pagina waar de zin stond die hij gebruikte. Niet naar je site in het algemeen, maar naar het adres waar het antwoord vandaan kwam. Daarom landt AI-verkeer diep, en daarom zegt de landingspagina iets over je content dat Google-verkeer niet zegt."],
      flow: [["klant", "assistent", "request"], ["kosten", "assistent", "data"], ["assistent", "klant", "response"]],
      state: { assistent: "ok", kosten: "ok" },
      focus: ["klant", "assistent", "kosten"],
    },
    {
      id: "diep",
      title: "De klik landt diep, jij leest terug",
      badge: "techniek",
      body: ["De klant klikt op de link en landt op die specifieke pagina, niet op de homepage. In je rapport met het segment AI-verwijzingen zie je dat terug als landingspagina. Wie die lijst leest, weet wat hij moet beschermen en wat hij mist."],
      flow: [["klant", "kosten", "request"], ["kosten", "rapport", "event"], ["rapport", "sam", "data"]],
      state: { rapport: "ok", sam: "busy" },
      dim: ["homepage", "overons"],
    },
    {
      id: "vijf",
      title: "Vijf soorten pagina's winnen",
      badge: "techniek",
      body: [
        "Pagina's die één vraag beantwoorden. Vergelijkingen. Pagina's met eigen cijfers of tabellen. Kosten- en prijspagina's: \"Wat kost…\" is een van de meest gestelde vragen aan assistenten, en de meeste bedrijven beantwoorden hem niet. Lokale pagina's: dienst plus plaats, met werkgebied en voorbeelden uit de buurt.",
        "Wat zelden bovenaan staat: de homepage, de pagina 'Over ons', en de algemene dienstenpagina die alles een beetje noemt. Die pagina's beschrijven je bedrijf; ze beantwoorden geen vraag.",
      ],
      state: { kosten: "ok", homepage: "warn", overons: "warn", sam: "idle" },
      highlight: ["kosten"],
    },
    {
      id: "lezen",
      title: "Drie dingen die je uit de lijst leest",
      badge: "techniek",
      body: [
        "Wat er staat: je bronpagina's. Onderhoud ze, houd de cijfers actueel, breek ze niet bij een redesign. Wat er niet staat: je belangrijkste commerciële pagina die ontbreekt, is je grootste kans. Hoe mensen zich gedragen: AI-bezoekers komen met een vraag die al half beantwoord is.",
        "Een bezoeker uit een AI-antwoord heeft al drie namen gehoord en komt kijken of jij klopt. Hij leest de pagina als een controle: staat hier wat de assistent zei, en wie zegt het? Daarna wil hij bellen, een offerte aanvragen of weg.",
      ],
      flow: [["rapport", "sam", "data"]],
      state: { sam: "ok" },
      highlight: ["sam"],
      focus: ["rapport", "sam", "kosten"],
    },
    {
      id: "studio-noord",
      title: "Studio Noord: de kostenpagina bovenaan",
      badge: "voorbeeld",
      body: ["In het AI-rapport van Studio Noord stond bovenaan de pagina 'Wat kost interieuradvies voor een klein kantoor?', met een tabel met drie prijsbandbreedtes. Op twee: een artikel over het hergebruiken van bestaand kantoormeubilair, met foto's uit drie eigen projecten. De homepage stond op zeven. 'Over ons' kwam niet voor. Sam wilde al een jaar 'Over ons' herschrijven; na dit rapport verschoof die taak naar beneden en kwam er een tweede kostenpagina, voor winkels, bovenaan."],
      flow: [["kosten", "rapport", "event"], ["rapport", "sam", "data"]],
      state: { kosten: "ok", homepage: "warn", overons: "error", sam: "ok" },
      metrics: [
        { id: "top", label: "Plek 1", value: "kostenpagina klein kantoor" },
        { id: "home", label: "Homepage", value: "plek 7" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je belangrijkste dienstenpagina staat niet in de AI-landingslijst. Wat is de meest waarschijnlijke oorzaak?"],
      choice: {
        prompt: "Waarom ontbreekt hij?",
        options: [
          { id: "geen-vraag", label: "Hij beantwoordt geen herkenbare vraag en beschrijft het bedrijf", correct: true, note: "De pagina bevat weinig dat citeerbaar is. De afwezige commerciële pagina is je eerste herschrijftaak.", state: { overons: "warn", sam: "ok" }, highlight: ["sam"] },
          { id: "homepage", label: "Assistenten linken alleen naar de homepage", correct: false, note: "Juist niet: een assistent linkt naar de pagina waar de gebruikte zin stond. Daarom landt AI-verkeer diep.", state: { homepage: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["AI-verkeer landt diep, op de pagina die als bron is gebruikt. Dat maakt de landingslijst tot feedback over je content. Vijf soorten pagina's winnen: één vraag, vergelijking, eigen cijfers, kosten, lokaal. Lees drie dingen: wat er staat (beschermen), wat ontbreekt (kans), hoe bezoekers zich gedragen (conversie). De afwezige commerciële pagina is je eerste herschrijftaak."],
      flow: "all",
      state: { klant: "ok", assistent: "ok", kosten: "ok", rapport: "ok", sam: "ok" },
      dim: ["homepage", "overons"],
    },
  ],
});

/** Module 6 · Van AI-bezoek naar conversie (oefening). */
export const vanAiBezoekNaarConversieScene = buildScene({
  id: "van-ai-bezoek-naar-conversie",
  title: "Van AI-bezoek naar conversie",
  objective: "Vier conversies als geteste gebeurtenis, zichtbaar in het AI-segment, en één vraag op je formulier voor wat analytics niet ziet.",
  outcomes: ["Een conversiemeting voor AI-verkeer: de vier acties die het dichtst bij omzet liggen, gemeten als gebeurtenis.", "Conversies zichtbaar in je AI-verwijzingensegment, naast Organisch zoeken.", "De goedkoopste vorm van attributie: \"Hoe heeft u ons gevonden?\" op je formulier en aan de telefoon."],
  objects: [
    { id: "bezoeker", kind: "customer", label: "AI-bezoeker", sub: "komt controleren", at: cell(-1.5, 0) },
    { id: "pagina", kind: "browser", label: "Landingspagina", sub: "bewijs, volgende stap", at: cell(-0.5, 0) },
    { id: "conversies", kind: "trigger", label: "Vier conversies", sub: "gebeurtenis, getest", at: cell(0.5, 0) },
    { id: "analytics", kind: "monitor", label: "Tabblad Conversies", sub: "AI naast organisch", at: cell(1.5, 0) },
    { id: "telefoon", kind: "phone", label: "Telefoon", sub: "turven bij opnemen", at: cell(-1.5, 1) },
    { id: "formulier", kind: "document", label: "Formuliervraag", sub: "hoe gevonden?", at: cell(-0.5, 1) },
    { id: "logboek", kind: "folder", label: "Definitie-document", sub: "conversies en datums", at: cell(1, 1) },
  ],
  steps: [
    {
      id: "wat",
      title: "Wat je maakt",
      badge: "idee",
      body: ["Een bezoeker uit een AI-antwoord komt controleren of jij klopt, en wil dan iets doen. Als je niet meet wat hij doet, kun je over een half jaar wel zeggen dat AI je vindt, maar niet of dat iets oplevert. Deze oefening zet die meting op. Hij is bewust klein: vier conversies, één segment, één vraag op je formulier."],
      show: ["bezoeker", "pagina", "analytics"],
      flow: [["bezoeker", "pagina", "request"]],
    },
    {
      id: "kiezen",
      title: "Stap 1: kies je conversies",
      badge: "techniek",
      body: ["Schrijf de acties op die direct met omzet te maken hebben. Voor de meeste MKB-bedrijven zijn dat er vier: bellen (klik op een telefoonnummer), offerte aanvragen (formulier verzonden), contact opnemen (contactformulier of e-maillink) en inschrijven. Rangschik ze op afstand tot omzet. 'Tijd op pagina' en 'scrolldiepte' staan niet op de lijst; dat is gedrag, geen conversie."],
      show: ["conversies"],
      highlight: ["conversies"],
    },
    {
      id: "testen",
      title: "Stap 2: controleer en test",
      badge: "techniek",
      body: ["Zoek per conversie of er een gebeurtenis bestaat: een klik op een tel-link, een formulierverzending, een klik op een mailto-link. Ontbreekt er een, zet hem op of geef het als opdracht aan de websitebouwer. Markeer de vier daarna als conversie (in GA4 'belangrijke gebeurtenis'). Test elke gebeurtenis zelf. Een meting die je niet hebt getest, bestaat niet."],
      callout: { title: "Pas bij een geslaagde verzending", body: "Veel formulieren sturen een gebeurtenis bij het klikken op 'verzenden', ook als het formulier daarna een foutmelding geeft. Laat de gebeurtenis pas vuren bij een geslaagde verzending, bijvoorbeeld op de bedankpagina. Anders tel je mislukte pogingen als klanten." },
      flow: [["bezoeker", "pagina", "request"], ["pagina", "conversies", "event"]],
      state: { conversies: "ok" },
    },
    {
      id: "koppelen",
      title: "Stap 3: koppel ze aan het AI-segment",
      badge: "techniek",
      body: ["Voeg in de verkenning uit de vorige les de vier conversies toe als statistiek bij Landingspagina's. Maak een vierde tabblad, Conversies, met Sessiebron/medium in de rijen en Sessies plus de vier conversies in de waarden. Zet 'Organisch zoeken' als tweede segment ernaast: je ziet per bron hoeveel bezoekers tot een actie kwamen."],
      callout: { title: "Aantallen, geen percentages", body: "Negenentwintig AI-sessies en twee offerteaanvragen is geen conversiepercentage van 7%. Het zijn twee offerteaanvragen. Rapporteer absolute aantallen tot je ruim honderd sessies in het segment hebt." },
      flow: [["conversies", "analytics", "event"]],
      state: { analytics: "ok" },
      focus: ["pagina", "conversies", "analytics"],
    },
    {
      id: "attributie",
      title: "Stap 4 en 5: de goedkoopste attributie, en vastleggen",
      badge: "techniek",
      body: [
        "Analytics ziet niet wie je naam in een antwoord hoorde en later belde. Mensen weten dat zelf wel. Voeg aan je offerte- en contactformulier één optionele vraag toe: \"Hoe heeft u ons gevonden?\", met minimaal Google, AI-assistent, aanbeveling, anders. Aan de telefoon: één regel op het notitieblok of in het CRM, en turven.",
        "Noteer in je definitie-document de vier conversies, hoe ze gemeten worden, en de datums waarop de meting en de formuliervraag live gingen.",
      ],
      flow: [["bezoeker", "formulier", "request"], ["bezoeker", "telefoon", "request"], ["formulier", "logboek", "data"], ["analytics", "logboek", "data"]],
      state: { formulier: "ok", telefoon: "ok", logboek: "ok" },
    },
    {
      id: "van-dijk",
      title: "Van Dijk: drie bronnen, drie getallen",
      badge: "voorbeeld",
      body: ["Van Dijk koos drie conversies: klik op telefoonnummer, offerteformulier verzonden, en de knop 'plan een adviesgesprek'. Na een maand: 31 AI-sessies, 4 telefoonklikken, 1 offerteaanvraag. Op het formulier kozen 6 mensen 'AI-assistent', waarvan 3 niet in het AI-segment voorkwamen. De kantoormedewerker turfde 5 bellers die een AI-assistent noemden. Samen een eerlijk beeld: AI levert aanvragen op, en ruim de helft daarvan is in analytics onzichtbaar."],
      flow: [["pagina", "conversies", "event"], ["conversies", "analytics", "event"], ["bezoeker", "formulier", "request"], ["bezoeker", "telefoon", "request"]],
      state: { analytics: "warn", formulier: "ok", telefoon: "ok" },
      metrics: [
        { id: "sessies", label: "AI-sessies", value: "31, met 4 belkliks en 1 offerte" },
        { id: "formulier", label: "Formulier: AI-assistent", value: "6, waarvan 3 niet in het segment" },
        { id: "bellers", label: "Bellers die AI noemden", value: "5" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je segment toont 29 AI-sessies en twee offerteaanvragen. Hoe rapporteer je dat?"],
      choice: {
        prompt: "29 sessies, 2 offertes. Wat zet je in het rapport?",
        options: [
          { id: "aantal", label: "Twee offerteaanvragen, als absoluut aantal", correct: true, note: "Rapporteer absolute aantallen tot je ruim honderd sessies in het segment hebt; daaronder is elk percentage ruis.", state: { analytics: "ok" }, highlight: ["analytics"] },
          { id: "procent", label: "Een conversiepercentage van 7%", correct: false, note: "Bij 29 sessies is een percentage ruis die je als inzicht gaat behandelen. Het zijn twee offerteaanvragen.", state: { analytics: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Meet de acties die het dichtst bij omzet liggen: bellen, offerte, contact, inschrijven. Test elke gebeurtenis zelf en laat hem pas vuren bij een geslaagde actie. Rapporteer absolute aantallen tot het segment groot genoeg is voor percentages. 'Hoe heeft u ons gevonden?' is de goedkoopste attributie die er is en de enige die de onzichtbare route meet."],
      flow: "all",
      state: { bezoeker: "ok", pagina: "ok", conversies: "ok", analytics: "ok", formulier: "ok", telefoon: "ok", logboek: "ok" },
    },
  ],
});

/** Module 6 · Waarom je niet alles kunt meten. */
export const waaromJeNietAllesKuntMetenScene = buildScene({
  id: "waarom-je-niet-alles-kunt-meten",
  title: "Waar de meting lekt",
  objective: "Tussen een AI-antwoord en je rapport lekt het effect op vijf plekken weg; wat overblijft is een ondergrens, en zo rapporteer je het ook.",
  outcomes: ["De vijf redenen waarom een deel van je AI-verkeer nooit in analytics verschijnt.", "Hoe je over een onvolledige meting rapporteert zonder te overdrijven of te bagatelliseren.", "Waarom dit de reden is dat de cursus in de volgende module iets anders gaat meten."],
  objects: [
    { id: "assistent", kind: "assistant", label: "AI-assistent", sub: "noemt drie bedrijven", at: cell(-1.5, 0) },
    { id: "klant", kind: "customer", label: "Klant", sub: "leest en onthoudt", at: cell(-0.5, 0) },
    { id: "google", kind: "retrieval", label: "Google", sub: "telt als organisch", at: cell(0.5, -1) },
    { id: "analytics", kind: "monitor", label: "AI-segment", sub: "een ondergrens", at: cell(0.5, 0) },
    { id: "direct", kind: "warning", label: "Direct", sub: "zonder herkomst", at: cell(-0.5, 1) },
    { id: "formulier", kind: "document", label: "Formuliervraag", sub: "aparte bron", at: cell(0.5, 1) },
    { id: "rapport", kind: "report", label: "Rapport", sub: "minstens, als trend", at: cell(1.5, 0.5) },
  ],
  steps: [
    {
      id: "twee-conclusies",
      title: "31 bezoeken, twee verkeerde conclusies",
      badge: "probleem",
      body: ["Een rapport dat 31 AI-bezoeken toont, verleidt tot twee verkeerde conclusies: \"AI doet niks voor ons, 31 is niks\", en \"AI levert ons 31 klanten per maand\". Beide komen uit hetzelfde misverstand, namelijk dat het getal compleet is. Het is een ondergrens. Wie dat niet begrijpt, zet een budget op een cijfer dat de helft van de werkelijkheid mist."],
      show: ["analytics", "rapport"],
      flow: [["analytics", "rapport", "data"]],
      state: { rapport: "warn" },
      metrics: [{ id: "segment", label: "AI-bezoeken in het rapport", value: "31" }],
    },
    {
      id: "attributie",
      title: "Attributie lukt maar gedeeltelijk",
      badge: "idee",
      body: ["Attributie betekent: een bezoek of een klant toeschrijven aan de bron die hem bracht. Bij AI-assistenten lukt dat maar gedeeltelijk. Alleen een klik met een herkenbaar AI-domein als verwijzer komt in je segment terecht. Elke andere route haalt een stuk van het werkelijke AI-effect uit je zicht."],
      flow: [["assistent", "klant", "response"], ["klant", "analytics", "event"]],
      state: { analytics: "ok", rapport: "idle" },
      focus: ["assistent", "klant", "analytics"],
    },
    {
      id: "geen-klik",
      title: "Lek 1 en 2: geen klik, referrer weg",
      badge: "techniek",
      body: [
        "Geen klik is de grootste. Een antwoord noemt drie bedrijven; de klant leest, onthoudt en gaat verder. Als hij later komt, is het via je adres of via een zoekopdracht op je naam. Analytics ziet direct of organisch verkeer, en heeft gelijk: dat is het ook.",
        "Referrer weg: mobiele apps en browsers met strenge privacy-instellingen geven het verwijzingsadres niet door. Een klik vanuit een AI-app komt dan binnen als direct.",
      ],
      flow: [["klant", "direct", "request"]],
      state: { direct: "warn" },
      focus: ["klant", "direct", "analytics"],
    },
    {
      id: "google",
      title: "Lek 3 tot 5: Google, variatie, definitie",
      badge: "techniek",
      body: [
        "Verstopt in Google: klikken vanuit AI Overviews hebben Google als verwijzer. Je kunt ze niet van klassieke zoekresultaten scheiden, in analytics niet en in Search Console ook niet. Search Console toont sinds 2026 alleen apart hoe vaak je in die antwoorden verschijnt, zonder klikken.",
        "Antwoorden variëren: vandaag genoemd, morgen niet; een maandcijfer is deels toeval. En er is geen gedeelde definitie: jouw 31 is niet vergelijkbaar met de 31 van een ander. Daarom legde je die vast.",
      ],
      flow: [["klant", "google", "request"], ["google", "analytics", "event"]],
      state: { google: "warn", assistent: "warn", analytics: "warn" },
    },
    {
      id: "rapporteren",
      title: "Eerlijk rapporteren: drie regels",
      badge: "techniek",
      body: [
        "Zeg 'minstens': elk AI-verkeerscijfer is een ondergrens. Zet de formulierantwoorden ernaast, niet erbij: ze overlappen deels met het segment en deels niet. Rapporteer de trend, niet de maand: drie maanden dezelfde richting zegt iets.",
        "De enige meting die lek 1 en 2 dicht, is de klant zelf vragen. 'Hoe heeft u ons gevonden?' op het formulier en aan de telefoon kost niets. Behandel het als een aparte bron.",
      ],
      callout: { title: "Precies", body: "\"Minstens 31 bezoeken zijn herleidbaar naar een AI-dienst. Daarnaast noemden 6 aanvragers een AI-assistent als vindbron, waarvan 3 niet in dat segment zaten. Het werkelijke aantal ligt hoger; hoeveel weten we niet.\"" },
      flow: [["klant", "formulier", "request"], ["analytics", "rapport", "data"], ["formulier", "rapport", "data"]],
      state: { formulier: "ok", rapport: "ok", assistent: "idle", google: "idle" },
      highlight: ["rapport"],
    },
    {
      id: "mira",
      title: "Mira: 14 sessies, drie cliënten",
      badge: "voorbeeld",
      body: ["Mira zag in een kwartaal 14 sessies uit AI-diensten. Te weinig om iets mee te doen, dacht ze. In hetzelfde kwartaal zeiden drie nieuwe cliënten in het kennismakingsgesprek dat ze haar naam van een AI-assistent hadden: een kwart van haar nieuwe instroom. Geen van de drie zat in de 14 sessies: twee hadden haar naam gegoogeld, één had het adres gekregen van een vriendin. Het rapport zei 14. De werkelijkheid zei: dit is nu mijn tweede kanaal."],
      flow: [["assistent", "klant", "response"], ["klant", "google", "request"], ["klant", "direct", "request"], ["klant", "formulier", "request"]],
      state: { google: "warn", direct: "warn", formulier: "ok", analytics: "warn" },
      highlight: ["formulier"],
      metrics: [
        { id: "segment", label: "AI-sessies in het kwartaal", value: "14" },
        { id: "clienten", label: "Cliënten via een AI-assistent", value: "3, geen in het segment" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Waarom mag je de formulierantwoorden niet optellen bij het AI-segment?"],
      choice: {
        prompt: "Segment en formulier: optellen of ernaast?",
        options: [
          { id: "ernaast", label: "Ernaast: ze overlappen deels met het segment", correct: true, note: "Optellen telt dezelfde mensen dubbel en de rest niet. Zet ze naast elkaar, en zeg 'minstens'.", state: { rapport: "ok", formulier: "ok" }, highlight: ["rapport"] },
          { id: "optellen", label: "Optellen: dan heb je het totale AI-effect", correct: false, note: "Opgeteld krijg je een getal dat niets betekent. Je presenteert dan een ondergrens met dubbeltellingen als totaal.", state: { rapport: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vijf lekken: geen klik, referrer weg, verstopt in Google, variatie, geen gedeelde definitie. Elk AI-verkeerscijfer is een ondergrens. Rapporteer met 'minstens' en als trend. Formulier- en telefoonantwoorden zijn een aparte bron; zet ze ernaast, tel ze niet op. Omdat bezoek maar de helft meet, meet je in de volgende module zichtbaarheid apart."],
      flow: "all",
      state: { assistent: "idle", klant: "ok", analytics: "ok", formulier: "ok", rapport: "ok", google: "warn", direct: "warn" },
    },
  ],
});

/** Module 6 · Maak je eigen AI Traffic Dashboard (oefening). */
export const maakJeEigenAiTrafficDashboardScene = buildScene({
  id: "maak-je-eigen-ai-traffic-dashboard",
  title: "Een dashboard dat je volhoudt",
  objective: "Vijf blokken op één pagina, gevuld uit het segment en je formulierantwoorden, met een vaste maandafspraak en drie zinnen notitie.",
  outcomes: ["Een AI Traffic Dashboard met vijf blokken: bezoeken, bronnen, landingspagina's, conversies en trend.", "Waarom een handmatige spreadsheet voor de meeste bedrijven beter werkt dan een gekoppelde tool.", "Een maandritme van een kwartier, met drie zinnen notitie, zodat je over een jaar nog weet waarom een lijn bewoog."],
  objects: [
    { id: "verkenning", kind: "database", label: "Verkenning", sub: "segment, vorige maand", at: cell(-1.5, -0.55) },
    { id: "formulier", kind: "document", label: "Formulier en turven", sub: "aparte bron", at: cell(-1.5, 0.55) },
    { id: "dashboard", kind: "spreadsheet", label: "Dashboard", sub: "vijf blokken", at: cell(-0.4, 0) },
    { id: "agenda", kind: "calendar", label: "Maandafspraak", sub: "vaste dag", at: cell(-0.4, -1.1) },
    { id: "notitie", kind: "article", label: "Drie zinnen", sub: "onder elke rij", at: cell(-0.4, 1.1) },
    { id: "trend", kind: "monitor", label: "Trend", sub: "lijnen, geen taart", at: cell(0.8, -0.55) },
    { id: "visibility", kind: "tool", label: "AI Visibility", sub: "blok Traffic", at: cell(0.8, 0.55) },
  ],
  steps: [
    {
      id: "volhouden",
      title: "De versie die je over zes maanden nog opent",
      badge: "idee",
      body: ["Je hebt een segment, een rapport met tabbladen en een conversiemeting gebouwd. Dat is genoeg om te kijken, maar niet om vol te houden. Een dashboard is de versie die je over zes maanden nog opent: vijf blokken, één pagina, een kwartier per maand. Dit dashboard is later de basis voor de AI-referral-baseline en het meetdashboard van het eindproject."],
      show: ["verkenning", "dashboard"],
    },
    {
      id: "vorm",
      title: "Stap 1: kies je vorm",
      badge: "techniek",
      body: ["Gekoppeld: een rapportagetool die rechtstreeks uit je analytics leest. Altijd actueel, maar je formulierantwoorden en telefoonturven passen er niet in. Handmatig: een spreadsheet met één rij per maand, die je op een vaste dag vult. Een kwartier werk, alles op één plek. Kies handmatig, tenzij je al een rapportagetool gebruikt. Een dashboard dat je niet bijhoudt, is geen dashboard."],
      flow: [["verkenning", "dashboard", "data"], ["formulier", "dashboard", "data"]],
      state: { dashboard: "busy" },
    },
    {
      id: "blokken",
      title: "Stap 2: vijf blokken, definitie bovenaan",
      badge: "techniek",
      body: [
        "Bezoeken: AI-sessies, totaal en aandeel, met de regel 'ondergrens'. Bronnen: sessies per assistent, met een kolom 'overig'. Landingspagina's: de top vijf met hun label. Conversies: per conversie uit het segment, en daarnaast (niet erbij) de formulierantwoorden en geturfde bellers. Trend: AI-sessies en organische sessies per maand.",
        "Zet bovenaan je definitie van AI-verkeer en de datum ervan. Wie het dashboard opent, moet binnen tien seconden weten wat er geteld wordt.",
      ],
      state: { dashboard: "ok" },
      highlight: ["dashboard"],
    },
    {
      id: "trend",
      title: "Lijnen over tijd, geen taart",
      badge: "techniek",
      body: ["De trend is een grafiek van AI-sessies en organische sessies per maand, over minimaal twaalf maanden zodra je die hebt. Twee lijnen, twee assen als de schaal te veel verschilt."],
      callout: { title: "Geen taartdiagram", body: "Bij 2% van het verkeer is een taart een onleesbare sliver, en hij suggereert dat AI klein is terwijl de vraag is of het groeit. Een lijn over tijd beantwoordt die vraag; een taart niet." },
      flow: [["dashboard", "trend", "data"]],
      state: { trend: "ok" },
      focus: ["dashboard", "trend"],
    },
    {
      id: "ritme",
      title: "Stap 3 tot 5: vullen, ritme, naast AI Visibility",
      badge: "techniek",
      body: [
        "Vul de afgelopen volledige maand, en de twee maanden ervoor als je data hebt. Kies een vaste dag en zet een herhalende afspraak van dertig minuten in je agenda met de links erin. Schrijf elke maand drie zinnen onder de nieuwe rij: wat viel op, wat heb je veranderd op de site, wat verwacht je volgende maand.",
        "In AI Visibility toont het blok Traffic je AI-referral-verkeer zodra je analytics gekoppeld is. Leg beide in je maandafspraak naast elkaar; afwijkingen zijn meestal definitieverschillen.",
      ],
      flow: [{ from: "agenda", to: "dashboard", kind: "arrow", tone: "event" }, { from: "notitie", to: "dashboard", kind: "dependency", tone: "data" }, { from: "visibility", to: "dashboard", kind: "dependency", tone: "data" }],
      state: { agenda: "ok", notitie: "ok", visibility: "ok" },
    },
    {
      id: "studio-noord",
      title: "Studio Noord: drie rijen, drie zinnen",
      badge: "voorbeeld",
      body: ["Studio Noord koos de spreadsheet. Blok 1 na drie maanden: 212, 248 en 312 AI-sessies, op ruim 1.500 organische per maand. Blok 4: van de 312 sessies vulden er 9 een offerteformulier in, en 11 aanvragers kruisten 'AI-assistent' aan. Precies genoeg om over een jaar nog te begrijpen."],
      callout: { title: "De drie zinnen onder de laatste rij", body: "\"Kostenpagina winkels live sinds de 14e; Perplexity voor het eerst groter dan Copilot; volgende maand verwachten we dat de winkelpagina in de top vijf komt.\"" },
      flow: [["verkenning", "dashboard", "data"], ["formulier", "dashboard", "data"], ["dashboard", "trend", "data"]],
      state: { dashboard: "ok", trend: "ok", notitie: "ok" },
      highlight: ["notitie"],
      metrics: [
        { id: "sessies", label: "AI-sessies", value: "212, 248, 312" },
        { id: "conversies", label: "Offerteformulier uit het segment", value: "9" },
        { id: "formulier", label: "Kruisten 'AI-assistent' aan", value: "11" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["AI-verkeer is 2% van je totaal. Hoe laat je het zien in het dashboard?"],
      choice: {
        prompt: "Welke grafiek?",
        options: [
          { id: "lijn", label: "Een lijn over tijd, naast organisch", correct: true, note: "De vraag is of het groeit. Een lijn over tijd beantwoordt die vraag.", state: { trend: "ok" }, highlight: ["trend"] },
          { id: "taart", label: "Een taartdiagram van het totale verkeer", correct: false, note: "Bij 2% is dat een onleesbare sliver, en het suggereert dat AI klein is terwijl de vraag is of het groeit.", state: { trend: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vijf blokken: bezoeken, bronnen, landingspagina's, conversies, trend. Definitie bovenaan. Handmatig in een spreadsheet is voor de meeste bedrijven beter dan gekoppeld, omdat alles op één plek past. Lijnen over tijd, geen taarten. Een vaste maandafspraak met drie zinnen notitie maakt van een rapport een systeem."],
      flow: "all",
      state: { verkenning: "ok", formulier: "ok", dashboard: "ok", agenda: "ok", notitie: "ok", trend: "ok", visibility: "ok" },
    },
  ],
});
