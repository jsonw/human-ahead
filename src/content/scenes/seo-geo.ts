import { buildScene } from "./patterns";

/** Scènes voor cursus 03 · SEO + GEO: gevonden worden in Google én AI. Eén per module. */

export const drieSoortenAiZoekenScene = buildScene({
  id: "drie-soorten-ai-zoeken",
  title: "Weten of ophalen: hoe een AI-antwoord aan zijn bronnen komt",
  outcomes: ["De drie soorten AI-zoeken die je klanten gebruiken.", "Parametrische kennis versus retrieval, en waarom dat voor het MKB alles bepaalt.", "Waarom \"in ChatGPT staan\" geen doel is: herhaal, vergelijk, noteer."],
  objects: [
    { id: "vraag", kind: "caller", label: "Vraag", sub: "\"installateur warmtepomp Amersfoort\"", about: "De vraag die je klant aan een AI-assistent stelt, met een dienst en een plaats erin." },
    { id: "model", kind: "ai-model", label: "Taalmodel", sub: "weet of zoekt", about: "Het taalmodel dat antwoordt uit wat het ooit las, of eerst gaat zoeken." },
    { id: "training", kind: "archive", label: "Trainingsdata", sub: "wat het ooit las", about: "Alles wat het model tijdens de training las; daar komt een klein bedrijf zelden in voor." },
    { id: "index", kind: "database", label: "Webindex", sub: "wat het nu ophaalt", about: "De verzameling webpagina's waaruit het systeem ophaalt op het moment van de vraag." },
    { id: "site", kind: "browser", label: "Jouw pagina", sub: "crawlbaar, duidelijk", about: "Jouw pagina, die alleen bron kan worden als hij op te halen en te begrijpen is." },
    { id: "antwoord", kind: "output", label: "Antwoord", sub: "met of zonder bron", about: "Wat de klant te zien krijgt, met of zonder bron erbij." },
  ],
  perRow: 3,
  steps: [
    { id: "twee", title: "Elk AI-antwoord komt uit twee plekken", badge: "idee", example: { kind: "table", title: "Twee plekken waar een antwoord vandaan komt", at: "model", head: ["Bron", "Wat het is", "Bron te noemen?"], rows: [["Weten (parametrische kennis)", "wat het model in de training las", "nee"], ["Ophalen (retrieval)", "pagina's die het nu opzoekt en leest", "ja"]], takeaway: "Waar het antwoord vandaan komt, bepaalt of jouw pagina erin kan staan." }, body: ["Uit wat het model tijdens de training las (parametrische kennis), of uit pagina's die het op het moment van de vraag ophaalt (retrieval). Dat onderscheid is belangrijker dan het logo boven het antwoord."], show: ["vraag", "model", "training", "index"], flow: [["vraag", "model"]] },
    { id: "weten", title: "Weten: geen bron om te noemen", badge: "probleem", example: { kind: "chat", title: "Een antwoord uit het geheugen van het model", at: "antwoord", messages: [{ who: "Klant", role: "user", text: "Welke installateur in Amersfoort kan een warmtepomp plaatsen?" }, { who: "AI", role: "ai", text: "Je kunt kijken bij bekende landelijke installatiebedrijven. Vraag altijd een paar offertes aan.", mark: "warn", note: "Geen bron en geen lokaal bedrijf." }], takeaway: "Het model noemt wat het vaak las. Een lokaal bedrijf zit daar zelden tussen." }, body: ["Een bekend merk komt vaak genoeg voor in de trainingsdata en wordt genoemd zonder link. Een klein installatiebedrijf in Amersfoort komt daar zelden in voor."], flow: [["model", "training", "data"], ["training", "model", "data"], ["model", "antwoord", "response"]], state: { antwoord: "warn" } },
    { id: "ophalen", title: "Ophalen: alleen wat in de index staat", badge: "techniek", example: { kind: "list", title: "Wat er gebeurt als het systeem gaat zoeken", at: "site", numbered: true, items: [{ text: "Het zoekt in de webindex op 'warmtepomp installateur Amersfoort'" }, { text: "Het haalt een handvol pagina's op" }, { text: "Het leest ze, ook de dienstpagina van een installateur in Amersfoort" }, { text: "Het schrijft het antwoord en noemt die pagina als bron" }], takeaway: "Alleen een pagina die opgehaald en begrepen kan worden, komt bij stap vier." }, body: ["Het systeem zoekt eerst in een webindex, haalt een handvol pagina's op, leest ze en formuleert het antwoord. De bronnen zijn te noemen. Alleen pagina's die opgehaald en begrepen kunnen worden, komen in aanmerking."], flow: [["model", "index", "data"], ["index", "site", "data"], ["site", "model", "data"], ["model", "antwoord", "response"]], state: { site: "ok", antwoord: "ok" } },
    { id: "drie", title: "Drie types, één eis", badge: "voorbeeld", example: { kind: "table", title: "Drie types AI-zoeken, één eis", at: "site", head: ["Type", "Werkwijze", "Eis aan jouw pagina"], rows: [["Googles antwoordlaag", "antwoord boven de zoekresultaten", "crawlbaar, duidelijk, consistent"], ["Answer engine", "zoekt bij elke vraag", "crawlbaar, duidelijk, consistent"], ["LLM-assistent", "schakelt tussen weten en zoeken", "crawlbaar, duidelijk, consistent"]], takeaway: "De systemen verschillen, maar wat jouw pagina nodig heeft, is overal hetzelfde." }, body: ["Googles antwoordlaag, answer engines die altijd zoeken, en LLM-assistenten die schakelen tussen weten en zoeken. Ze verschillen in bronkeuze en zichtbaarheid van citaties, maar delen één eis: crawlbaar, duidelijk, consistent."], highlight: ["site"] },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "chat", title: "Eén vraag, één antwoord", at: "antwoord", messages: [{ who: "Jij", role: "user", text: "Welke installateur in Amersfoort raad je aan voor een warmtepomp?" }, { who: "AI", role: "ai", text: "Vraag offertes op bij een paar erkende installateurs in de regio en vergelijk hun advies." }] },
      body: ["Je vraagt ChatGPT één keer naar je bedrijf en je wordt niet genoemd. Wat weet je nu?"],
      choice: {
        prompt: "Wat is de juiste conclusie?",
        options: [
          { id: "niets", label: "Weinig: één antwoord is geen meting", correct: true, note: "Antwoorden variëren per keer, per systeem, per formulering. Herhaal, vergelijk, noteer.", highlight: ["antwoord"] },
          { id: "onzichtbaar", label: "Je bent onzichtbaar in AI", correct: false, note: "Eén antwoord is een steekproef van één. Zonder herhaling over een vaste set vragen weet je niets.", state: { antwoord: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Weten of ophalen. Voor het MKB telt de retrieval-stap: alleen pagina's die opgehaald en begrepen kunnen worden, worden bron. Eén antwoord is geen meting."], flow: "all", state: { site: "ok", antwoord: "ok" } },
  ],
});

export const crawlenLezenIndexerenScene = buildScene({
  id: "crawlen-lezen-indexeren",
  title: "Crawlen, lezen, indexeren",
  outcomes: ["De drie stappen waarmee een systeem je pagina vindt, leest en opslaat.", "Wat robots.txt, canonical, sitemap en noindex doen, en wat niet.", "Waarom interne links de goedkoopste verbetering zijn."],
  objects: [
    { id: "crawler", kind: "retrieval", label: "Crawler", about: "Het programma dat pagina's ophaalt voor een zoekmachine of AI-systeem." },
    { id: "sitemap", kind: "document", label: "Sitemap", sub: "een lijst", about: "Een lijst met de URL's van je site, zodat de crawler weet dat ze bestaan." },
    { id: "robots", kind: "guardrail", label: "robots.txt", sub: "mag ophalen?", about: "Het bestand dat zegt welke delen van je site een crawler mag ophalen." },
    { id: "pagina", kind: "browser", label: "Pagina", sub: "tekst in HTML", about: "Je pagina zoals de server hem stuurt; de kerntekst moet in die HTML staan." },
    { id: "index", kind: "database", label: "Index", sub: "canonical, noindex", about: "Waar opgehaalde pagina's worden opgeslagen en aan onderwerpen worden gekoppeld." },
    { id: "link", kind: "article", label: "Interne link", sub: "beschrijvende tekst", about: "Een link vanaf een pagina die al gevonden wordt, met tekst die zegt waar hij heen gaat." },
  ],
  perRow: 3,
  steps: [
    { id: "crawlen", title: "Stap 1: crawlen", badge: "techniek", example: { kind: "doc", title: "Mag de crawler erin, en weet hij wat er is?", at: "robots", name: "robots.txt", lines: ["User-agent: *", "Disallow: /beheer/", "Sitemap: https://www.voorbeeld.nl/sitemap.xml"], highlight: [2], takeaway: "robots.txt zegt waar de crawler niet mag komen en wijst naar de lijst met URL's die bestaan." }, body: ["De crawler moet weten dat de URL bestaat (via een link of je sitemap) en hem mogen ophalen (robots.txt). Een pagina zonder inkomende links en buiten de sitemap wordt zelden gevonden."], flow: [["sitemap", "crawler", "data"], ["crawler", "robots"], { from: "robots", to: "pagina", tone: "ok", kind: "dependency" }], state: { robots: "ok" } },
    { id: "lezen", title: "Stap 2: renderen en lezen", badge: "techniek", example: { kind: "compare", title: "Dezelfde pagina, twee keer opgehaald", at: "pagina", a: { label: "Tekst pas na JavaScript", tone: "weak", lines: ["<div id=\"app\"></div>", "(de tekst verschijnt pas als JavaScript draait)"] }, b: { label: "Tekst in de HTML", tone: "strong", lines: ["<h1>Warmtepomp in een jaren-80-woning</h1>", "<p>Dit moet je weten voordat je een offerte aanvraagt.</p>"] }, takeaway: "Een crawler die geen JavaScript uitvoert, leest links niets en rechts alles." }, body: ["De crawler haalt HTML op en leest de tekst. Googlebot kan JavaScript uitvoeren, met vertraging; veel AI-crawlers doen dat beperkt of niet. Staat je kerntekst alleen in content die pas na JavaScript verschijnt, dan lezen ze een lege pagina."], flow: [["pagina", "crawler", "data"]], state: { pagina: "ok" } },
    { id: "indexeren", title: "Stap 3: indexeren", badge: "techniek", example: { kind: "table", title: "Vier instrumenten, geen rankingknop", at: "index", head: ["Instrument", "Wat het doet"], rows: [["Sitemap", "een lijst met URL's die bestaan"], ["robots.txt", "zegt wat de crawler mag ophalen"], ["Canonical", "kiest de voorkeurs-URL als dezelfde pagina op meer adressen staat"], ["Noindex", "houdt de pagina uit de index"]], takeaway: "Elk instrument regelt vinden, ophalen of opslaan. Geen van de vier zet je hoger." }, body: ["De pagina wordt opgeslagen en gekoppeld aan onderwerpen en aan jouw bedrijf als entiteit. Canonical kiest de voorkeurs-URL, noindex houdt hem uit de index. Geen van de vier instrumenten is een rankingknop."], flow: [["crawler", "index", "data"]], state: { index: "ok" } },
    { id: "links", title: "Interne links: de goedkoopste verbetering", badge: "voorbeeld", example: { kind: "compare", title: "Dezelfde link, twee linkteksten", at: "link", a: { label: "Zegt niets", tone: "weak", lines: ["Meer weten? Klik hier."] }, b: { label: "Beschrijvend", tone: "strong", lines: ["Lees over onze warmtepompen voor jaren-80-woningen."] }, takeaway: "De beschrijvende tekst vertelt crawler en lezer waar de volgende pagina over gaat." }, body: ["Een link met beschrijvende tekst vanaf een pagina die al gevonden wordt, brengt de crawler bij de volgende. Niet \"klik hier\", maar \"onze warmtepompen voor jaren-80-woningen\"."], flow: [{ from: "link", to: "pagina", tone: "data", kind: "arrow" }], state: { link: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "list", title: "De pagina die je controleert", at: "pagina", items: [{ text: "Staat in de sitemap" }, { text: "robots.txt staat ophalen toe" }, { text: "De kerntekst wordt pas na JavaScript geladen" }] },
      body: ["Een pagina staat in de sitemap, maar de kerntekst laadt pas na JavaScript. Wat ziet een AI-crawler?"],
      choice: {
        prompt: "Wat gebeurt er?",
        options: [
          { id: "leeg", label: "Vaak een lege pagina", correct: true, note: "Gevonden wel, gelezen niet. De tekst die ertoe doet hoort in de HTML die de server stuurt.", state: { pagina: "error" } },
          { id: "prima", label: "Niets aan de hand: de sitemap regelt het", correct: false, note: "De sitemap is een lijst; hij helpt bij vinden, niet bij lezen.", state: { sitemap: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Crawlen, lezen, indexeren; pas daarna speelt kwaliteit. Kerntekst in HTML, en interne links met beschrijvende tekst."], flow: "all", state: { pagina: "ok", index: "ok" } },
  ],
});

export const entiteitScene = buildScene({
  id: "entiteit-vijf-plekken",
  title: "Eén entiteit, vijf plekken, één vaste kern",
  outcomes: ["Wat een entiteit is in de ogen van een zoeksysteem.", "De vijf plekken waar je bedrijfsbeschrijving hetzelfde moet zijn.", "Antwoordbaarheid: elke belangrijke pagina beantwoordt één vraag in de eerste twee zinnen."],
  objects: [
    { id: "systeem", kind: "ai-model", label: "Zoeksysteem", sub: "zoekt één afgebakend ding", about: "De zoekmachine of AI die je bedrijf als één afgebakend ding probeert te herkennen." },
    { id: "site", kind: "browser", label: "Website", about: "Je eigen website, meestal de grootste bron over je bedrijf." },
    { id: "gbp", kind: "crm", label: "Bedrijfsprofiel", about: "Je bedrijfsprofiel bij de zoekmachine, met adres, openingstijden en diensten." },
    { id: "linkedin", kind: "article", label: "LinkedIn", about: "Je bedrijfspagina op LinkedIn, waar nog een oude naam kan staan." },
    { id: "reviews", kind: "csat", label: "Reviews", about: "Het reviewplatform waar klanten je bedrijf bij naam beoordelen." },
    { id: "gids", kind: "folder", label: "Branchegids", about: "Een branchegids die je bedrijf vermeldt met naam, plaats en diensten." },
    { id: "entiteit", kind: "org", label: "Jouw bedrijf", sub: "naam · zin · diensten · locaties · mensen", about: "Jouw bedrijf zoals het systeem het ziet: één naam met vaste eigenschappen en relaties." },
  ],
  perRow: 4,
  steps: [
    { id: "wat", title: "Een systeem zoekt een entiteit", badge: "idee", example: { kind: "doc", title: "De Vries Duurzaam als één entiteit", at: "entiteit", name: "Vaste kern", lines: ["Naam: De Vries Duurzaam", "Zin: installateur van warmtepompen voor bestaande woningen in Amersfoort en omgeving", "Diensten: warmtepomp, zonnepanelen, isolatieadvies", "Locaties: Amersfoort, Leusden, Soest", "Mensen: Jeroen de Vries, eigenaar"], takeaway: "Naam, eigenschappen en relaties: zo herkent een systeem één afgebakend bedrijf." }, body: ["Eén ding dat het als afgebakend herkent: een bedrijf met een naam, eigenschappen (wat, waar, voor wie) en relaties. Jouw bedrijf moet er één zijn, niet vier halve."], show: ["systeem", "entiteit"] },
    { id: "vijf", title: "Vijf plekken, één vaste kern", badge: "techniek", example: { kind: "table", title: "Vijf plekken, letterlijk dezelfde kern", at: "systeem", head: ["Plek", "Naam", "Zin"], rows: [["Website", "De Vries Duurzaam", "warmtepompen voor bestaande woningen, Amersfoort"], ["Bedrijfsprofiel", "De Vries Duurzaam", "warmtepompen voor bestaande woningen, Amersfoort"], ["LinkedIn", "De Vries Duurzaam", "warmtepompen voor bestaande woningen, Amersfoort"], ["Reviewplatform", "De Vries Duurzaam", "warmtepompen voor bestaande woningen, Amersfoort"], ["Branchegids", "De Vries Duurzaam", "warmtepompen voor bestaande woningen, Amersfoort"]], takeaway: "Vijf bronnen zeggen precies hetzelfde. Daardoor weet het systeem zeker wie je bent." }, body: ["Naam, één zin, diensten, locaties, mensen. Letterlijk gelijk op je website, bedrijfsprofiel, LinkedIn, reviewplatform en branchegids. Hoe meer bronnen hetzelfde zeggen, hoe zekerder het systeem."], flow: [["site", "systeem", "data"], ["gbp", "systeem", "data"], ["linkedin", "systeem", "data"], ["reviews", "systeem", "data"], ["gids", "systeem", "data"]], state: { entiteit: "ok" } },
    { id: "afwijking", title: "Eén afwijking maakt het beeld vaag", badge: "probleem", example: { kind: "compare", title: "Eén bedrijf, of twee?", at: "linkedin", a: { label: "LinkedIn", tone: "weak", lines: ["Installatietechniek De Vries", "Cv-ketels en sanitair, Amersfoort"] }, b: { label: "Website", tone: "neutral", lines: ["De Vries Duurzaam", "Warmtepompen voor bestaande woningen, Amersfoort"] }, takeaway: "Andere naam, andere diensten. Voor het systeem kunnen dit twee bedrijven zijn." }, body: ["Op LinkedIn heet je nog \"Installatietechniek De Vries\", op de site \"De Vries Duurzaam\". Voor het systeem zijn dat misschien twee bedrijven. Een vaag beeld wordt niet geciteerd."], flow: [["linkedin", "systeem", "error"]], state: { linkedin: "error", entiteit: "warn" } },
    { id: "antwoordbaar", title: "Antwoordbaarheid per pagina", badge: "techniek", example: { kind: "doc", title: "De eerste-alineatest op een dienstpagina", at: "site", name: "Dienstpagina, bovenaan", lines: ["Kan een warmtepomp in een jaren-30-woning?", "Ja, als dak en vloer eerst goed geïsoleerd zijn.", "Hieronder lees je wat dat kost, hoe lang het duurt en wat we eerst controleren."], highlight: [1], takeaway: "Wie alleen de eerste alinea leest, weet het antwoord al." }, body: ["Elke belangrijke pagina beantwoordt één vraag, in de eerste twee zinnen. Test: lees alleen de eerste alinea. Weet je dan wat het antwoord is? Zo niet, dan weet het systeem het ook niet."], flow: [["systeem", "site", "data"]], state: { site: "ok", linkedin: "idle", entiteit: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "chat", title: "AI ordent je dienstenlijst", messages: [{ who: "Jij", role: "user", text: "Hier staan mijn diensten zoals ze op drie plekken staan. Orden ze en laat zien waar ze verschillen." }, { who: "AI", role: "ai", text: "Op de site staan vier diensten, op LinkedIn drie: isolatieadvies ontbreekt. Zal ik ook een nieuwe naam en bedrijfszin voorstellen?" }] },
      body: ["AI mag je dienstenlijst ordenen en vergelijken. Wat mag AI níet bepalen?"],
      choice: {
        prompt: "Wat blijft van jou?",
        options: [
          { id: "wat", label: "Wat je bedrijf is: naam, zin, diensten", correct: true, note: "De vaste kern komt van jou. AI ordent; het verzint niet wat je bent.", highlight: ["entiteit"] },
          { id: "niets", label: "Niets, AI mag alles herschrijven", correct: false, note: "Een model dat je kern herschrijft, maakt per kanaal een variant. Dat is precies de afwijking die je wilt voorkomen.", state: { entiteit: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Eén entiteit: naam, één zin, diensten, locaties, mensen, letterlijk gelijk op vijf plekken. Elke belangrijke pagina beantwoordt één vraag in de eerste twee zinnen."], flow: "all", state: { entiteit: "ok", site: "ok" } },
  ],
});

export const antwoordblokScene = buildScene({
  id: "direct-antwoordblok",
  title: "Het antwoord in de eerste twee zinnen",
  outcomes: ["Wat een direct antwoordblok is en waarom het bovenaan hoort.", "Drie lezers die dezelfde structuur belonen: mensen, zoekmachines, antwoordmachines.", "Wanneer een definitie helpt en wanneer niet."],
  objects: [
    { id: "pagina", kind: "article", label: "Pagina", sub: "kop, eerste alinea, uitleg", about: "Een pagina op je site, opgebouwd uit kop, eerste alinea en uitleg." },
    { id: "mens", kind: "customer", label: "Lezer", about: "De bezoeker die scant en binnen een paar seconden wil weten of hij goed zit." },
    { id: "google", kind: "retrieval", label: "Zoekmachine", about: "De zoekmachine die je pagina indexeert en het belangrijkste bovenaan het best gebruikt." },
    { id: "ai", kind: "ai-model", label: "Antwoordmachine", about: "Het systeem dat een zin zoekt die het kan overnemen in een antwoord." },
    { id: "blok", kind: "prompt", label: "Antwoordblok", sub: "oordeel · voorwaarde · wat volgt", about: "Twee tot vier zinnen direct onder de kop: oordeel, voorwaarde en wat volgt." },
  ],
  perRow: 5,
  steps: [
    { id: "drie", title: "Drie lezers, één structuur", badge: "idee", example: { kind: "table", title: "Drie lezers van dezelfde pagina", at: "pagina", head: ["Lezer", "Wat hij doet", "Wat hij zoekt"], rows: [["Bezoeker", "scant", "of hij op de goede pagina is"], ["Zoekmachine", "indexeert", "waar de pagina over gaat"], ["Antwoordmachine", "zoekt een zin om over te nemen", "het antwoord zelf"]], takeaway: "Alle drie hebben het meest aan wat bovenaan staat." }, body: ["Een mens scant, een zoekmachine indexeert, een antwoordmachine zoekt de zin die het kan overnemen. Alle drie belonen hetzelfde: het belangrijkste eerst. De omgekeerde piramide, maar nu voor drie systemen tegelijk."], show: ["pagina", "mens", "google", "ai"] },
    { id: "uitstel", title: "De valkuil: het antwoord uitstellen", badge: "probleem", example: { kind: "doc", title: "Het antwoord pas onderaan", at: "pagina", name: "Pagina: warmtepomp in een oud huis", lines: ["Duurzaamheid is belangrijker dan ooit.", "Steeds meer huiseigenaren denken na over hun energierekening.", "De Vries Duurzaam is al jaren actief in Amersfoort.", "Wij geloven in persoonlijk advies.", "Er spelen veel factoren mee.", "Kan het in uw huis? Meestal wel, als de isolatie op orde is."], highlight: [5], note: "Het antwoord staat in de zesde alinea.", takeaway: "Vijf alinea's inleiding voor het antwoord komt. Wie scant, is dan al weg." }, body: ["Eerst een inleiding over hoe belangrijk het onderwerp is, dan een alinea over je bedrijf, en in alinea zes het antwoord. Niemand wacht; een concurrent maakt het makkelijker."], flow: [["mens", "pagina", "request"], ["google", "pagina", "request"], ["ai", "pagina", "request"]], state: { pagina: "warn", mens: "error" } },
    { id: "blok", title: "Het antwoordblok: twee tot vier zinnen", badge: "techniek", example: { kind: "list", title: "Het antwoordblok in drie zinnen", at: "blok", numbered: true, items: [{ text: "Ja, een warmtepomp kan in een huis uit 1970.", note: "oordeel" }, { text: "Voorwaarde: dak, vloer en spouwmuur zijn eerst geïsoleerd.", note: "voorwaarde" }, { text: "Hieronder lees je hoe je dat controleert, wat het kost en hoe lang het duurt.", note: "wat volgt" }], takeaway: "Wie alleen deze drie zinnen leest, heeft het antwoord en weet wat er nog komt." }, body: ["Direct onder de hoofdkop: het oordeel, de belangrijkste voorwaarde, en wat de lezer hieronder verder krijgt. Alles daarna is uitleg, bewijs en nuance."], flow: [{ from: "blok", to: "pagina", tone: "data", kind: "dependency" }], state: { pagina: "ok", mens: "ok", blok: "ok" } },
    { id: "definitie", title: "Definities: wanneer wel", badge: "techniek", example: { kind: "table", title: "Een wat-is-vraag en een hoe-doe-ik-vraag", at: "ai", head: ["Vraag", "Begin met", "Eerste zin"], rows: [["Wat is een hybride warmtepomp?", "een definitie", "Een hybride warmtepomp is een warmtepomp die samenwerkt met je cv-ketel."], ["Hoe vraag ik een berekening aan?", "de eerste stap", "Vul het formulier in met je bouwjaar en je gasverbruik van vorig jaar."]], takeaway: "De definitie past bij de eerste vraag. Bij de tweede wil de lezer meteen de stap." }, body: ["Een definitie is een antwoordblok voor een wat-is-vraag: term, categorie, onderscheid. Overal gelijk. Bij een hoe-doe-ik-vraag begin je niet met een definitie, maar met de stap."], flow: [["pagina", "ai", "response"], ["pagina", "google", "response"]], state: { ai: "ok", google: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "Jouw kernpunten en wat AI ervan maakte", at: "blok", name: "Antwoordblok, herschreven", lines: ["Jouw kernpunten: kan meestal, eerst isoleren, kosten en duur staan hieronder", "Herschreven: Ja, dat kan meestal. Isoleer eerst dak en vloer.", "Herschreven: Wij installeren binnen een week. Kosten en duur lees je hieronder."] },
      body: ["AI mag het antwoordblok herschrijven uit jouw kernpunten. Wat mag het niet?"],
      choice: {
        prompt: "Wat is de grens?",
        options: [
          { id: "toevoegen", label: "Iets toevoegen wat jij niet hebt gezegd", correct: true, note: "Het blok is jouw oordeel en jouw voorwaarde. AI maakt het scherper, niet anders.", highlight: ["blok"] },
          { id: "korter", label: "Het korter maken", correct: false, note: "Korter maken is precies wat AI goed doet. De grens zit bij inhoud die van jou moet komen.", highlight: ["ai"] },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Oordeel, voorwaarde, wat volgt: in de eerste twee tot vier zinnen. Daarna mag je uitleggen. Een definitie is een antwoordblok voor een wat-is-vraag."], flow: "all", state: { pagina: "ok" } },
  ],
});

export const gestructureerdeDataScene = buildScene({
  id: "gestructureerde-data",
  title: "Een leesbare laag voor machines",
  outcomes: ["Wat gestructureerde data is: schema.org als woordenschat, JSON-LD als formaat.", "Wat het wel doet (begrijpelijkheid, rijke weergaven) en wat niet (ranking).", "De harde regel: alleen markeren wat zichtbaar en waar is."],
  objects: [
    { id: "pagina", kind: "article", label: "Pagina", sub: "wat bezoekers zien", about: "De pagina zoals bezoekers hem zien; de markup mag alleen beschrijven wat hier staat." },
    { id: "jsonld", kind: "chunks", label: "JSON-LD", sub: "blokje code, onzichtbaar", about: "Een onzichtbaar blokje code in de pagina dat de inhoud in vaste velden beschrijft." },
    { id: "schema", kind: "knowledge-base", label: "schema.org", sub: "de woordenschat", about: "De gedeelde woordenschat van types en eigenschappen, zoals Organization en address." },
    { id: "google", kind: "retrieval", label: "Zoekmachine", about: "De zoekmachine die de markup leest en daardoor zeker weet wat de pagina is." },
    { id: "rich", kind: "output", label: "Rijke weergave", sub: "sterren, broodkruimels, auteur", about: "Een uitgebreidere weergave in de zoekresultaten, die de zoekmachine soms toont." },
    { id: "validator", kind: "eval", label: "Validator", sub: "klopt het?", about: "De test die controleert of je markup klopt en past bij wat er op de pagina staat." },
  ],
  perRow: 3,
  steps: [
    { id: "laag", title: "Een laag over wie je bent en wat een pagina is", badge: "idee", example: { kind: "doc", title: "Een blokje JSON-LD voor De Vries Duurzaam", at: "jsonld", name: "JSON-LD in de pagina", lines: ["{", "\"@context\": \"https://schema.org\",", "\"@type\": \"Organization\",", "\"name\": \"De Vries Duurzaam\",", "\"address\": \"Amersfoort\"", "}"], highlight: [2, 3], takeaway: "schema.org levert de woorden, zoals Organization en name. JSON-LD is de vorm." }, body: ["Een gestandaardiseerde beschrijving van de inhoud, in een vorm die machines zonder interpretatie lezen. Drie begrippen: schema.org is de woordenschat, JSON-LD het formaat, rich results de uitgebreide weergaven die Google soms toont."], show: ["pagina", "jsonld", "schema"], flow: [{ from: "schema", to: "jsonld", tone: "data", kind: "dependency" }, { from: "jsonld", to: "pagina", tone: "data", kind: "dependency" }] },
    { id: "lezen", title: "De machine leest de laag", badge: "techniek", example: { kind: "table", title: "Types en eigenschappen die de machine leest", at: "google", head: ["Type", "Eigenschappen"], rows: [["Organization", "name, address, telephone"], ["Article", "headline, author, datePublished"], ["Person", "name, jobTitle"], ["Product", "name, offers met price"]], takeaway: "Niets om te interpreteren: elk veld zegt precies wat het is." }, body: ["Organization, Article, Person, Product: types met eigenschappen als name, address, author, price. De zoekmachine weet nu zeker wat het is, zonder te raden."], flow: [["google", "pagina", "request"], ["pagina", "google", "data"]], state: { google: "ok" } },
    { id: "rich", title: "Wat het wel doet", badge: "voorbeeld", example: { kind: "compare", title: "Hetzelfde zoekresultaat, met en zonder rijke weergave", at: "rich", a: { label: "Gewoon resultaat", tone: "neutral", lines: ["Warmtepomp in een oud huis: dit moet je weten", "voorbeeld.nl › blog › warmtepomp-oud-huis"] }, b: { label: "Rijke weergave", tone: "strong", lines: ["Warmtepomp in een oud huis: dit moet je weten", "Home › Blog › Warmtepompen", "Door Jeroen de Vries, installateur"] }, takeaway: "Broodkruimels en auteur maken het duidelijker. Hoger in de lijst komt het daardoor niet." }, body: ["Begrijpelijkheid, en soms een rijkere weergave: sterren, broodkruimels, een auteur. Wat het niet doet: ranken. Het dwingt niets af."], flow: [["google", "rich", "response"]], state: { rich: "ok" } },
    { id: "regel", title: "De harde regel", badge: "probleem", example: { kind: "list", title: "Mag dit in de markup?", at: "validator", items: [{ text: "Adres en telefoonnummer, ook zichtbaar in de footer", state: "ok" }, { text: "Auteur Jeroen de Vries, met zijn naam onder het artikel", state: "ok" }, { text: "Een auteur 'Redactie Expertteam' die niet bestaat", state: "error" }, { text: "Een prijs die al een jaar niet meer klopt", state: "error" }], takeaway: "Alleen wat zichtbaar en waar is. De validator kijkt naar de vorm; of het waar is, controleer jij." }, body: ["Alleen markeren wat zichtbaar en waar is. Sterren zonder reviews, een auteur die niet bestaat: dat is een overtreding, geen slimmigheid. Controleer met de validator en de Rich Results Test; vertrouw nooit blind op een plugin."], flow: [["jsonld", "validator", "data"]], state: { validator: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "Wat de plugin aan elke pagina toevoegt", at: "jsonld", name: "Markup van de plugin", lines: ["\"@type\": \"AggregateRating\",", "\"ratingValue\": \"4.8\",", "\"reviewCount\": \"37\"", "Op de pagina zelf: geen reviews"] },
      body: ["Je plugin zet automatisch 4,8 sterren bij elke pagina. Er zijn geen reviews. Wat doe je?"],
      choice: {
        prompt: "Wat is juist?",
        options: [
          { id: "uit", label: "Uitzetten: alleen wat zichtbaar en waar is", correct: true, note: "Markup die niet overeenkomt met de pagina is misleidend en kan je rijke weergaven kosten.", state: { validator: "ok" } },
          { id: "laten", label: "Laten staan, het helpt de ranking", correct: false, note: "Gestructureerde data rankt niet op zichzelf; onware markup is een risico zonder opbrengst.", state: { rich: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Schema.org als woordenschat, JSON-LD als formaat. Het verduidelijkt en kan rijke weergaven mogelijk maken; het rankt niet. Alleen wat zichtbaar en waar is, en altijd valideren."], flow: "all", state: { rich: "ok", validator: "ok" } },
  ],
});

export const aiVerkeerRoutesScene = buildScene({
  id: "ai-verkeer-vier-routes",
  title: "Vier routes van AI-antwoord naar je site",
  outcomes: ["Langs welke vier routes een bezoeker vanuit een AI-assistent op je site komt.", "Welke daarvan je in analytics terugziet.", "Waarom AI-verkeer in je rapport altijd een ondergrens is."],
  objects: [
    { id: "ai", kind: "assistant", label: "AI-assistent", sub: "chatgpt.com, perplexity.ai", about: "De AI-assistent waarin iemand een antwoord met jouw naam of link leest." },
    { id: "klik", kind: "browser", label: "Klik met referrer", sub: "zichtbaar als referral", about: "Het bezoek via een link in het antwoord, waarbij de browser de bron meestuurt." },
    { id: "direct", kind: "browser", label: "Zonder referrer", sub: "telt als direct", about: "Een bezoek uit een AI-antwoord dat zonder bron binnenkomt en als direct telt." },
    { id: "zoek", kind: "retrieval", label: "Later googelen", sub: "telt als organisch", about: "Iemand die je naam uit het antwoord later googelt; dat telt als organisch." },
    { id: "typen", kind: "phone", label: "Naam onthouden", sub: "later intypen", about: "Iemand die je naam onthoudt en je adres later zelf intypt." },
    { id: "analytics", kind: "monitor", label: "Analytics", sub: "ziet één route goed", about: "Je statistieken, die alleen bezoek met een herkenbare bron als AI-verkeer tonen." },
  ],
  perRow: 3,
  steps: [
    { id: "verwijzer", title: "Een assistent is een verwijzer", badge: "idee", example: { kind: "doc", title: "Waar AI-verkeer in je rapport opduikt", at: "analytics", name: "Analytics: bron / medium", lines: ["google / organic", "(direct) / (none)", "chatgpt.com / referral", "perplexity.ai / referral", "nieuwsbrief / email"], highlight: [2, 3], takeaway: "Alleen bezoek met een meegestuurde verwijzer staat herkenbaar als AI-bron in de lijst." }, body: ["Klikt iemand in een antwoord op een link, dan stuurt de browser meestal het verwijzingsadres mee. Je analytics ziet dan chatgpt.com als bron. Dat is de ene route die je goed ziet."], show: ["ai", "klik", "analytics"], flow: [["ai", "klik", "request"], ["klik", "analytics", "data"]], state: { klik: "ok" } },
    { id: "verstopt", title: "Drie routes zitten verstopt", badge: "probleem", example: { kind: "table", title: "Vier routes vanuit hetzelfde antwoord", at: "zoek", head: ["Route", "Wat de bezoeker doet", "Telt in analytics als"], rows: [["1", "klikt op de link in het antwoord", "referral: chatgpt.com"], ["2", "klikt, maar zonder verwijzer", "direct"], ["3", "googelt later je naam", "organisch"], ["4", "typt later je adres in", "direct"]], takeaway: "Drie van de vier routes komen binnen onder een ander kanaal." }, body: ["Zonder referrer telt het bezoek als direct. Wie de naam onthoudt en later googelt, telt als organisch. Wie het later intypt, ook als direct. Drie van de vier routes zie je niet als AI-verkeer."], flow: [["ai", "direct", "request"], ["ai", "zoek", "request"], ["ai", "typen", "request"]], state: { direct: "warn", zoek: "warn", typen: "warn" } },
    { id: "ondergrens", title: "AI-verkeer is altijd een ondergrens", badge: "techniek", example: { kind: "doc", title: "Een meetdefinitie, vastgelegd voordat je meet", at: "analytics", name: "Meetdefinitie AI-verkeer", lines: ["Telt mee: sessies met verwijzer chatgpt.com of perplexity.ai", "Telt mee: links met utm_source=chatgpt.com", "Vastgelegd op: 1 december 2026", "Rapporteren als: minstens dit aantal"], highlight: [3], takeaway: "Met domeinen, parameter en datum op papier kun je volgend kwartaal eerlijk vergelijken." }, body: ["Wat je meet, is het deel met een herkenbare referrer. Rapporteer het ook zo: \"minstens\". Leg je definitie (domeinen, parameters, datum) vast vóór je gaat meten."], flow: [["direct", "analytics", "data"], ["zoek", "analytics", "data"]], state: { analytics: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "chat", title: "De vraag in de directievergadering", at: "analytics", messages: [{ who: "Compagnon", role: "team", text: "Hoeveel van ons verkeer komt nu eigenlijk uit AI?" }, { who: "Jij", role: "user", text: "In analytics heeft 2% van de sessies een AI-assistent als verwijzer." }] },
      body: ["Je AI-referral-verkeer is 2% van je bezoek. Wat zeg je in de directievergadering?"],
      choice: {
        prompt: "Wat is de eerlijke zin?",
        options: [
          { id: "minstens", label: "\"Minstens 2% komt herkenbaar uit AI-assistenten\"", correct: true, note: "Een ondergrens, zo benoemd. De andere drie routes zitten in direct en organisch.", state: { analytics: "ok" } },
          { id: "precies", label: "\"2% van ons verkeer komt uit AI\"", correct: false, note: "Dat is het zichtbare deel. Zonder \"minstens\" onderschat iedereen in de kamer het echte aandeel.", state: { analytics: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vier routes, één goed zichtbaar. AI-referral-verkeer is een ondergrens; rapporteer het zo en leg je definitie vast vóór je meet."], flow: "all", state: { analytics: "ok" } },
  ],
});

export const vijfBegrippenScene = buildScene({
  id: "vermelding-citatie-zichtbaarheid",
  title: "Vermelding, citatie, zichtbaarheid, verkeer, conversie",
  outcomes: ["Vijf begrippen die door elkaar worden gebruikt, scherp uit elkaar.", "Waarom verkeer en zichtbaarheid twee werelden zijn die je nooit optelt.", "Antwoord op \"hoe doen we het in AI?\" met twee getallen."],
  objects: [
    { id: "vraag", kind: "caller", label: "Vraag aan AI", about: "Een vraag uit je monitorset, zoals een klant die aan een AI-assistent stelt." },
    { id: "antwoord", kind: "output", label: "Antwoord", about: "Het antwoord van het AI-systeem, waarin je wel of niet voorkomt." },
    { id: "vermelding", kind: "article", label: "Vermelding", sub: "je naam staat erin", about: "Je bedrijfsnaam staat in het antwoord, met of zonder link." },
    { id: "citatie", kind: "document", label: "Citatie", sub: "je pagina is bron", about: "Je pagina is als bron aangewezen: je content is gebruikt voor het antwoord." },
    { id: "zichtbaarheid", kind: "report", label: "Zichtbaarheid", sub: "aandeel over de monitorset", about: "In hoeveel antwoorden over de vaste set vragen je voorkomt." },
    { id: "verkeer", kind: "browser", label: "Verkeer", sub: "in analytics", about: "De mensen die vanuit een antwoord doorklikken naar je site, zichtbaar in analytics." },
    { id: "conversie", kind: "approval", label: "Conversie", sub: "iemand doet iets", about: "Van die bezoekers: wie iets doet, zoals een berekening aanvragen." },
  ],
  perRow: 4,
  steps: [
    { id: "antwoord", title: "Het begint in het antwoord", badge: "idee", example: { kind: "compare", title: "Genoemd worden of bron zijn", at: "citatie", a: { label: "Vermelding", tone: "neutral", lines: ["Installateurs in Amersfoort zijn onder meer De Vries Duurzaam."] }, b: { label: "Citatie", tone: "strong", lines: ["Volgens De Vries Duurzaam kan het in een jaren-30-woning als dak en vloer geïsoleerd zijn. [1]", "[1] voorbeeld.nl/warmtepomp-jaren-30"] }, takeaway: "Bij een citatie is jouw pagina gebruikt en aangewezen. Dat is sterker dan alleen je naam." }, body: ["Een systeem noemt je (vermelding) of wijst je pagina aan als bron (citatie). Citatie is sterker: je content is gebruikt."], show: ["vraag", "antwoord"], flow: [["vraag", "antwoord", "request"], ["antwoord", "vermelding", "response"], ["antwoord", "citatie", "response"]], state: { citatie: "ok" } },
    { id: "zichtbaarheid", title: "Zichtbaarheid: een aandeel, geen gevoel", badge: "techniek", example: { kind: "table", title: "Zichtbaarheid: tellen over een vaste set vragen", at: "zichtbaarheid", head: ["Vraag uit de monitorset", "Komt De Vries Duurzaam voor?"], rows: [["Installateur warmtepomp Amersfoort", "ja, met citatie"], ["Warmtepomp in een oud huis", "ja, vermelding"], ["Hybride of volledig elektrisch?", "nee"], ["Kosten warmtepomp jaren-30-woning", "ja, met citatie"], ["Installateur warmtepomp Leusden", "nee"]], takeaway: "Drie van de vijf antwoorden: dat aandeel is je zichtbaarheid, geen gevoel." }, body: ["Over een vaste set vragen (de monitorset): in hoeveel antwoorden kom je voor? Dat aandeel is je zichtbaarheid. Het meet het antwoord, niet je site."], flow: [["vermelding", "zichtbaarheid", "data"], ["citatie", "zichtbaarheid", "data"]], state: { zichtbaarheid: "ok" } },
    { id: "verkeer", title: "Verkeer en conversie: de andere wereld", badge: "techniek", example: { kind: "table", title: "Twee werelden, twee plekken om te meten", at: "verkeer", head: ["Wereld", "Wat je meet", "Waar"], rows: [["Het antwoord", "vermelding, citatie, zichtbaarheid", "je monitorset"], ["Je site", "verkeer en conversie", "analytics"]], takeaway: "Ze meten verschillende momenten. Daarom tel je ze nooit bij elkaar op." }, body: ["Een deel van de mensen klikt door (verkeer, in analytics) en een deel daarvan doet iets (conversie). Verkeer en zichtbaarheid meten verschillende momenten en kunnen los van elkaar bewegen. Optellen vernietigt de informatie."], flow: [["citatie", "verkeer", "request"], ["verkeer", "conversie", "ok"]], state: { verkeer: "ok", conversie: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "chat", title: "De vraag van je compagnon", messages: [{ who: "Compagnon", role: "team", text: "Hoe doen we het eigenlijk in AI? Ik wil één getal voor het kwartaaloverleg." }] },
      body: ["\"Hoe doen we het in AI?\" vraagt je compagnon. Wat antwoord je?"],
      choice: {
        prompt: "Welk antwoord klopt?",
        options: [
          { id: "twee", label: "Twee getallen: zichtbaarheid én verkeer", correct: true, note: "Eén getal verbergt altijd de helft. Zichtbaarheid zegt wat AI doet; verkeer zegt wat mensen doen.", highlight: ["zichtbaarheid", "verkeer"] },
          { id: "een", label: "Eén totaalcijfer", correct: false, note: "Een totaal telt twee werelden op die los van elkaar bewegen. Je weet dan niet meer welke kant omhoog ging.", state: { zichtbaarheid: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vermelding en citatie in het antwoord, zichtbaarheid als aandeel over de monitorset, verkeer en conversie in analytics. Twee werelden; altijd twee getallen."], flow: "all" },
  ],
});

export const kanalenScene = buildScene({
  id: "kanalen-ai-ready",
  title: "AI leert niet alleen van je website",
  outcomes: ["Waar systemen over je bedrijf lezen behalve op je website.", "Het verschil tussen wat ooit geleerd is en wat live wordt opgezocht.", "Waarom een verouderd kanaal meer schade doet dan een kanaal dat je niet hebt."],
  objects: [
    { id: "systeem", kind: "ai-model", label: "AI-systeem", sub: "zoekt één entiteit", about: "Het AI-systeem dat uit alle bronnen samen één beeld van je bedrijf vormt." },
    { id: "training", kind: "archive", label: "Training", sub: "ooit geleerd, niet te wijzigen", about: "Wat het model ooit over je las; dat verandert niet door een aanpassing van vandaag." },
    { id: "site", kind: "browser", label: "Website", about: "Je website: vaak de grootste bron, zelden de enige." },
    { id: "profiel", kind: "crm", label: "Bedrijfsprofiel", about: "Je bedrijfsprofiel met adres, openingstijden en diensten, live op te zoeken." },
    { id: "linkedin", kind: "article", label: "LinkedIn", about: "Je bedrijfspagina op LinkedIn, die hetzelfde moet zeggen als je site." },
    { id: "reviews", kind: "csat", label: "Reviews", about: "Wat klanten over je schrijven, met jouw bedrijfsnaam erbij." },
    { id: "gids", kind: "folder", label: "Directory", sub: "verouderd adres", about: "Een directory die je niet bijhoudt en waar nog je oude adres staat." },
  ],
  perRow: 4,
  steps: [
    { id: "beeld", title: "Een beeld uit alles wat het kan lezen", badge: "idee", example: { kind: "table", title: "Vijf bronnen over één bedrijf", at: "systeem", head: ["Bron", "Adres", "Diensten"], rows: [["Website", "Kernweg 12, Amersfoort", "warmtepomp, zonnepanelen"], ["Bedrijfsprofiel", "Kernweg 12, Amersfoort", "warmtepomp, zonnepanelen"], ["LinkedIn", "Amersfoort", "warmtepomp, zonnepanelen"], ["Reviews", "Amersfoort", "warmtepomp"], ["Directory", "Stationsstraat 3, Leusden", "cv-ketels"]], takeaway: "Vier bronnen zeggen hetzelfde, één wijkt af. Die ene maakt het beeld vager." }, body: ["Je website is één bron, vaak de grootste, zelden de enige. Hoe meer bronnen hetzelfde zeggen, hoe zekerder het systeem; hoe meer ze afwijken, hoe vager, en een vaag beeld wordt niet geciteerd."], show: ["systeem", "site", "profiel", "linkedin", "reviews", "gids"] },
    { id: "lagen", title: "Ooit geleerd versus live opgezocht", badge: "techniek", example: { kind: "compare", title: "Waar je wel invloed op hebt", at: "training", a: { label: "Ooit geleerd", tone: "neutral", lines: ["Wat het model in de training las", "Niet te wijzigen, vaak verouderd"] }, b: { label: "Live opgezocht", tone: "strong", lines: ["Je site, profiel, LinkedIn en reviews", "Vandaag aangepast, gebruikt zodra het opnieuw wordt opgehaald"] }, takeaway: "Aan de linkerkant kun je niets doen. Aan de rechterkant alles." }, body: ["Wat in de training zat, verandert niet door een aanpassing van vandaag; voor het MKB is dat weinig en vaak verouderd. Wat live wordt opgezocht, kun je wél aanpassen. Werk aan het tweede."], flow: [["training", "systeem", "data"], ["site", "systeem", "data"], ["profiel", "systeem", "data"], ["linkedin", "systeem", "data"], ["reviews", "systeem", "data"]], state: { training: "waiting" } },
    { id: "verouderd", title: "Verouderd is erger dan ontbrekend", badge: "probleem", example: { kind: "chat", title: "Twee bronnen spreken elkaar tegen", at: "gids", messages: [{ who: "Klant", role: "user", text: "Waar zit De Vries Duurzaam, en doen ze ook cv-ketels?" }, { who: "AI", role: "ai", text: "De Vries Duurzaam zit in Amersfoort, al noemt een bron een adres in Leusden. Mogelijk doen ze ook cv-ketels.", mark: "warn" }], takeaway: "Het systeem weet niet wie gelijk heeft en geeft een vaag antwoord." }, body: ["Een directory met je oude adres en een dienst die je niet meer doet, spreekt je website tegen. Het systeem weet niet wie gelijk heeft. Minder kanalen, allemaal consistent."], flow: [["gids", "systeem", "error"]], state: { gids: "error", systeem: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "De directory die je niet bijhoudt", at: "gids", name: "Directoryvermelding", lines: ["De Vries Installatietechniek", "Stationsstraat 3, Leusden", "Diensten: cv-ketels, sanitair", "Laatst bijgewerkt: 2019"] },
      body: ["Je hebt geen tijd voor alle kanalen. Wat doe je met de directory die je niet bijhoudt?"],
      choice: {
        prompt: "Wat kies je?",
        options: [
          { id: "weg", label: "Opschonen of verwijderen", correct: true, note: "Een kanaal dat niet klopt, doet meer schade dan een kanaal dat er niet is.", state: { gids: "idle", systeem: "ok" } },
          { id: "laten", label: "Laten staan: elke vermelding helpt", correct: false, note: "Een tegenstrijdige vermelding maakt je entiteit vager, niet sterker.", state: { gids: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vijf kanalen tellen voor het MKB: bedrijfsprofiel, LinkedIn, reviews, directories, bronnen van derden. Wat live wordt opgezocht kun je aanpassen. Verouderd is erger dan ontbrekend."], flow: [["site", "systeem", "data"], ["profiel", "systeem", "data"], ["linkedin", "systeem", "data"], ["reviews", "systeem", "data"]], state: { systeem: "ok", gids: "idle" } },
  ],
});

export const bronwaardigScene = buildScene({
  id: "bronwaardig-vier-eigenschappen",
  title: "Directheid, bewijs, expertise, originele bijdrage",
  outcomes: ["De vier eigenschappen die content bronwaardig maken.", "Hoe je een bestaande pagina in vier vragen toetst.", "Waarom samenvatten wat anderen schreven nooit een reden tot citeren is."],
  objects: [
    { id: "pagina", kind: "article", label: "Jouw pagina", about: "De pagina die je toetst op de vier eigenschappen." },
    { id: "direct", kind: "prompt", label: "Directheid", sub: "antwoord in zin één en twee", about: "Of het antwoord in de eerste twee zinnen staat, zodat het over te nemen is." },
    { id: "bewijs", kind: "report", label: "Bewijs", sub: "eigen cijfer, project, bron", about: "Waar een bewering aan hangt: een eigen cijfer, een project of een bron." },
    { id: "expert", kind: "coach", label: "Expertise", sub: "wie zegt dit, en waarom", about: "Wie de tekst schreef, en waarom die persoon het kan weten." },
    { id: "origineel", kind: "canvas", label: "Originele bijdrage", sub: "de zin die alleen jij kon schrijven", about: "Wat alleen jij kon schrijven uit je eigen praktijk; dit weegt het zwaarst." },
    { id: "ai", kind: "ai-model", label: "Antwoordmachine", sub: "kiest wat het kan overnemen", about: "Het systeem dat de pagina kiest die het makkelijkst te gebruiken is en iets toevoegt." },
  ],
  perRow: 3,
  steps: [
    { id: "vier", title: "Vier eigenschappen", badge: "idee", example: { kind: "list", title: "Vier vragen voor elke pagina", at: "pagina", numbered: true, items: [{ text: "Staat het antwoord in de eerste twee zinnen?" }, { text: "Hangt elke bewering ergens aan?" }, { text: "Staat erbij wie dit schrijft en waarom die het weet?" }, { text: "Staat er een zin die alleen jij kon schrijven?", note: "Deze weegt het zwaarst." }], takeaway: "Vier vragen die je op elke bestaande pagina kunt loslaten." }, body: ["Een antwoordmachine zoekt de pagina die het makkelijkst te gebruiken is én iets toevoegt. Vier eigenschappen bepalen dat; de laatste weegt het zwaarst."], show: ["pagina", "direct", "bewijs", "expert", "origineel"] },
    { id: "direct", title: "Directheid en bewijs", badge: "techniek", example: { kind: "compare", title: "Dezelfde bewering, met en zonder bewijs", at: "bewijs", a: { label: "Mening", tone: "weak", lines: ["Een warmtepomp is meestal rendabel."] }, b: { label: "Bewijs", tone: "strong", lines: ["In 31 van onze 40 projecten in woningen uit 1975 tot 1990 lag het verbruik onder de berekening."] }, takeaway: "De tweede zin kun je navragen. De eerste kan iedereen opschrijven." }, body: ["Het antwoord staat in de eerste twee zinnen. En elke bewering hangt ergens aan: \"in 31 van onze 40 projecten in woningen uit 1975–1990 lag het verbruik onder de berekening\" is bewijs; \"meestal rendabel\" is een mening."], flow: [{ from: "direct", to: "pagina", tone: "data", kind: "dependency" }, { from: "bewijs", to: "pagina", tone: "data", kind: "dependency" }], state: { direct: "ok", bewijs: "ok" } },
    { id: "expert", title: "Expertise en originele bijdrage", badge: "techniek", example: { kind: "doc", title: "Wie zegt dit, en wat zag hij zelf?", at: "origineel", name: "Artikel, onder de kop", lines: ["Door Jeroen de Vries, installateur en eigenaar van De Vries Duurzaam", "Wat we bij opnames steeds zien: klanten vragen naar het rendement, maar twijfelen eigenlijk over het geluid.", "Daarom laten we bij elke opname een buitenunit horen die al draait."], highlight: [1], takeaway: "De naam laat zien wie het weet. De tweede regel kon alleen iemand uit de praktijk schrijven." }, body: ["Wie zegt dit, en waarom kan die het weten? En: de zin die alleen jij kon schrijven, uit je eigen praktijk. Samenvatten wat anderen al schreven is geen bijdrage."], flow: [{ from: "expert", to: "pagina", tone: "data", kind: "dependency" }, { from: "origineel", to: "pagina", tone: "data", kind: "dependency" }], state: { expert: "ok", origineel: "ok" } },
    { id: "citeren", title: "Wat geciteerd wordt", badge: "voorbeeld", example: { kind: "chat", title: "Wat de antwoordmachine overneemt", at: "ai", messages: [{ who: "Klant", role: "user", text: "Is een warmtepomp rendabel in een huis uit 1980?" }, { who: "AI", role: "ai", text: "Dat hangt af van de isolatie. Een installateur in Amersfoort meldt dat in 31 van 40 projecten in woningen uit 1975 tot 1990 het verbruik onder de berekening lag. [1]", mark: "ok", note: "Bron: De Vries Duurzaam, Jeroen de Vries" }], takeaway: "Het systeem nam de zin met het eigen cijfer en de naam over, niet de algemene uitleg." }, body: ["De machine haalt je pagina op en vindt bovenaan een overneembare zin met een cijfer uit jouw projecten en een naam erbij. Dat is wat het kiest."], flow: [["ai", "pagina", "request"], ["pagina", "ai", "response"]], state: { ai: "ok", pagina: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "De pagina die AI schreef", at: "pagina", name: "Concept door AI", lines: ["Warmtepompen: alles wat je moet weten", "Een warmtepomp haalt warmte uit de buitenlucht en gebruikt daarvoor stroom.", "Of het rendabel is, hangt af van je woning en je verbruik.", "Laat je goed adviseren door een erkende installateur."] },
      body: ["AI schrijft een keurige pagina over warmtepompen uit algemene kennis. Bronwaardig?"],
      choice: {
        prompt: "Wat ontbreekt?",
        options: [
          { id: "bewijs", label: "Bewijs en originele bijdrage: die komen uit jouw projecten", correct: true, note: "AI mag beoordelen en structureren; bewijs komt uit jouw administratie, nooit uit een model.", highlight: ["bewijs", "origineel"] },
          { id: "niets", label: "Niets, het leest goed", correct: false, note: "Leesbaar is niet bronwaardig. Zonder eigen cijfer en eigen praktijk is het een samenvatting van wat er al was.", state: { pagina: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Toets in vier vragen: eerste twee zinnen, onderstreepte beweringen, auteur, de zin die alleen jij kon schrijven. Je eigen praktijk staat bij de meeste bedrijven nog niet online."], flow: "all", state: { pagina: "ok", ai: "ok" } },
  ],
});

export const concurrentScene = buildScene({
  id: "waarom-concurrent-wel",
  title: "Waarom verschijnt concurrent X wél?",
  outcomes: ["De zeven zichtbare factoren waarmee je verklaart waarom een concurrent wordt genoemd.", "Van een vermoeden (\"ze zijn groter\") naar een waarneming die je kunt nabouwen.", "Welke factor in welke les wordt gerepareerd."],
  objects: [
    { id: "machine", kind: "ai-model", label: "Antwoordmachine", sub: "ziet drie plekken", about: "Het AI-systeem dat je bedrijf ziet op drie plekken: je site, daarbuiten en in antwoorden." },
    { id: "eigen", kind: "browser", label: "Eigen site", sub: "dekking · structuur · bewijs", about: "Je eigen site, waar dekking, structuur en bewijs te zien zijn." },
    { id: "buiten", kind: "org", label: "Buiten de site", sub: "autoriteit · vermeldingen", about: "Alles buiten je site: wie naar je linkt en waar je wordt vermeld." },
    { id: "antwoorden", kind: "output", label: "In de antwoorden", sub: "entiteit · citaties", about: "De antwoorden die het systeem al geeft, met je entiteit en je citaties." },
    { id: "jij", kind: "owner", label: "Jij", sub: "wordt niet genoemd", about: "Jouw bedrijf, dat bij de vragen uit je monitorset niet wordt genoemd." },
    { id: "x", kind: "employee", label: "Concurrent X", sub: "wordt wel genoemd", about: "De concurrent die wel wordt genoemd, en die je factor voor factor naast jezelf legt." },
  ],
  perRow: 3,
  steps: [
    { id: "drie", title: "Drie plekken waar een machine je ziet", badge: "idee", example: { kind: "table", title: "Zeven factoren op drie plekken", at: "machine", head: ["Plek", "Factoren"], rows: [["Eigen site", "dekking, structuur, bewijs"], ["Buiten de site", "autoriteit, vermeldingen elders"], ["In de antwoorden", "entiteit, citaties"]], takeaway: "Voor elke factor weet je waar je moet kijken." }, body: ["Op de eigen site, buiten de eigen site, en in de antwoorden die het systeem al geeft. Het analyseraster volgt die drie plekken, met zeven factoren."], show: ["machine", "eigen", "buiten", "antwoorden"] },
    { id: "x", title: "Wat X anders doet", badge: "voorbeeld", example: { kind: "list", title: "Wat je bij concurrent X waarneemt", at: "x", items: [{ text: "Acht pagina's over warmtepompen die naar elkaar linken", note: "dekking" }, { text: "Twee branchemedia linken naar hun gids", note: "autoriteit" }, { text: "Bedrijfsprofiel deze maand nog bijgewerkt", note: "vermeldingen" }, { text: "Koppen als vragen, prijzen in een echte tabel", note: "structuur" }], takeaway: "Elke regel is iets wat je op hun site of daarbuiten zelf kunt zien." }, body: ["Meer pagina's over het onderwerp die samenhangen (dekking), branchemedia die naar ze linken (autoriteit), een actueel bedrijfsprofiel (vermeldingen), koppen als vragen en echte tabellen (structuur)."], flow: [["x", "eigen", "data"], ["x", "buiten", "data"], ["eigen", "machine", "data"], ["buiten", "machine", "data"]], state: { x: "ok" } },
    { id: "jij", title: "Waarneming in plaats van vermoeden", badge: "techniek", example: { kind: "table", title: "Van 'ze zijn groter' naar een waarneming", at: "jij", head: ["Factor", "Concurrent X", "Jij"], rows: [["Dekking", "acht samenhangende pagina's", "één dienstpagina"], ["Autoriteit", "twee links uit branchemedia", "geen"], ["Structuur", "koppen als vragen, tabellen", "lange alinea's"], ["Bewijs", "eigen projectcijfers", "geen cijfers"]], takeaway: "Elke rij is een bevinding die je kunt repareren. Met 'ze zijn groter' kon dat niet." }, body: ["\"Ze zijn groter\" is geen factor. Per factor noteer je wat je waarneemt bij X en bij jezelf. Elke bevinding heeft een les in deze cursus waar hij wordt gerepareerd."], flow: [["jij", "eigen", "data"], ["eigen", "machine", "data"]], state: { jij: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "table", title: "De namen op drie kanalen", head: ["Kanaal", "Concurrent X", "Jij"], rows: [["Website", "Warmte Oost", "De Vries Duurzaam"], ["Bedrijfsprofiel", "Warmte Oost", "De Vries Duurzaam BV"], ["LinkedIn", "Warmte Oost", "Installatietechniek De Vries"]] },
      body: ["X heeft één naam op alle kanalen; jij hebt drie varianten. Welke factor is dit, en waar repareer je hem?"],
      choice: {
        prompt: "Welke factor?",
        options: [
          { id: "entiteit", label: "Entiteit → module 3, entiteitshelderheid", correct: true, note: "Eén naam, één beschrijving, dezelfde diensten en plaatsen op elke plek.", highlight: ["antwoorden"] },
          { id: "autoriteit", label: "Autoriteit → module 2", correct: false, note: "Autoriteit gaat over wie naar je linkt en je noemt. Naamvarianten zijn een entiteitsprobleem.", highlight: ["buiten"] },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Zeven factoren op drie plekken: dekking, autoriteit, vermeldingen elders, structuur, entiteit, bewijs, citaties. Waarnemen, niet vermoeden; en elke bevinding heeft een les."], flow: "all", state: { jij: "ok" } },
  ],
});

export const geoAuditScene = buildScene({
  id: "geo-audit-zeven-dimensies",
  title: "De GEO-audit: zeven dimensies, één score",
  outcomes: ["De zeven dimensies en welke controles per dimensie waarneembaar zijn.", "Hoe de score tot stand komt, en wat 73 van 100 wel en niet betekent.", "Automatische controles plus eigen beoordeling, te beginnen met drie pagina's."],
  objects: [
    { id: "url", kind: "browser", label: "Pagina", sub: "één URL", about: "De ene pagina die je auditeert, bijvoorbeeld je belangrijkste dienstpagina." },
    { id: "auto", kind: "eval", label: "Automatische audit", sub: "wat een machine ziet", about: "De controles die een machine kan doen: status, koppen, schema, lengte van de eerste alinea." },
    { id: "zelf", kind: "owner", label: "Zelfbeoordeling", sub: "wat een machine niet ziet", about: "Wat jij beoordeelt omdat een machine het niet ziet, zoals of de alinea de vraag echt beantwoordt." },
    { id: "score", kind: "report", label: "Score 0–100", sub: "interne meetlat", about: "Een getal van 0 tot 100 als interne meetlat, geen rankingfactor." },
    { id: "plan", kind: "workflow", label: "Actieplan", sub: "per dimensie een les", about: "De volgende stappen, per zwakke dimensie gekoppeld aan een les." },
  ],
  perRow: 5,
  steps: [
    { id: "dimensies", title: "Zeven dimensies", badge: "idee", example: { kind: "doc", title: "Zeven dimensies, één score", at: "score", name: "Audit: dienstpagina warmtepomp", lines: ["Vindbaarheid: 90", "Entiteitshelderheid: 70", "Antwoordbaarheid: 80", "Bewijs: 40", "Structuur: 92", "Onderwerpdekking: 75", "Conversie: 65", "Totaal: 73 van 100"], highlight: [7], takeaway: "Elke dimensie is een lijst controles, zodat een tweede beoordelaar ongeveer hetzelfde vindt." }, body: ["Vindbaarheid, entiteitshelderheid, antwoordbaarheid, bewijs, structuur, onderwerpdekking, conversie. Een transparante checklist, zodat twee beoordelaars tot ongeveer dezelfde score komen. Geen rankingfactor."], show: ["url", "score"] },
    { id: "auto", title: "Wat automatisch wordt gecontroleerd", badge: "techniek", example: { kind: "list", title: "Automatische controles op één pagina", at: "auto", items: [{ text: "HTTP-status 200, geen noindex", state: "ok" }, { text: "Precies één H1", state: "ok" }, { text: "Kop als vraag", state: "ok" }, { text: "Eerste alinea: 512 tekens", state: "warn", note: "Langer dan 400." }, { text: "Geen auteur of datum gevonden", state: "error" }], takeaway: "Dit ziet een machine zonder te begrijpen wat er staat." }, body: ["HTTP-status, noindex, sitemap, canonical, tekst zonder JavaScript; schema en contactgegevens; precies één H1, kop als vraag, eerste alinea van 60 tot 400 tekens; auteur, datum, cijfers, externe bronnen."], flow: [["url", "auto", "data"], ["auto", "score", "data"]], state: { auto: "ok" } },
    { id: "zelf", title: "Wat jij beoordeelt", badge: "techniek", example: { kind: "doc", title: "Eigen bevindingen, één per regel", at: "zelf", name: "Zelfbeoordeling", lines: ["De eerste alinea beschrijft ons bedrijf, niet het antwoord.", "Het cijfer over verbruik komt van de fabrikant, niet uit onze projecten.", "Het bedrijfsprofiel noemt nog cv-ketels als dienst, de site niet."], takeaway: "Een machine telt tekens. Of de alinea de vraag beantwoordt, zie alleen jij." }, body: ["Beantwoordt die eerste alinea de vraag echt, of beschrijft hij jou? Zijn de cijfers van jou? Is de beschrijving identiek aan je andere kanalen? Bevindingen, één per regel."], flow: [["url", "zelf", "data"], ["zelf", "score", "data"]], state: { zelf: "ok", score: "ok" } },
    { id: "plan", title: "Van score naar actieplan", badge: "voorbeeld", example: { kind: "table", title: "Van 73 naar een actieplan", at: "plan", head: ["Dimensie", "Score", "Volgende stap"], rows: [["Bewijs", "40", "eigen projectcijfers toevoegen"], ["Conversie", "65", "één duidelijke vervolgstap onderaan"], ["Entiteitshelderheid", "70", "profiel en site gelijktrekken"]], takeaway: "De score zegt niet goed of slecht. Hij zegt waar je begint." }, body: ["73 van 100 betekent niet \"goed\"; het zegt welke dimensie het laagst scoort. Die dimensie heeft een les in deze cursus. Begin met drie pagina's: de homepage, je belangrijkste dienst, je best gelezen artikel."], flow: [{ from: "score", to: "plan", tone: "response", kind: "arrow" }], state: { plan: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "table", title: "Twee dimensies uit jouw audit", at: "score", head: ["Dimensie", "Score"], rows: [["Structuur", "92"], ["Bewijs", "40"]] },
      body: ["Je scoort 92 op structuur en 40 op bewijs. Waar begin je?"],
      choice: {
        prompt: "Wat doe je eerst?",
        options: [
          { id: "bewijs", label: "Bewijs: eigen cijfers en projecten toevoegen", correct: true, note: "De laagste dimensie is de grootste kans; structuur verder polijsten levert weinig op.", highlight: ["plan"] },
          { id: "structuur", label: "Structuur naar 100 brengen", correct: false, note: "De audit is een meetlat om te prioriteren, geen wedstrijd per dimensie.", state: { score: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Zeven dimensies, automatisch plus eigen beoordeling, één score als meetlat. De laagste dimensie bepaalt de volgende stap; begin met drie pagina's."], flow: "all", state: { score: "ok", plan: "ok" } },
  ],
});
