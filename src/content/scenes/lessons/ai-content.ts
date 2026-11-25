import { buildScene } from "../patterns";

/**
 * Scènes voor de lessen van cursus 05 · AI Content Engine die nog geen scène hadden (visual-first, golf 4).
 * Elke export eindigt op `Scene` en is gebouwd met `buildScene`; het register leest alle exports.
 * Alle tekst komt uit de les; het bedrijfsvoorbeeld staat in de `sub`-labels en een callout.
 */

/** Module 1 · Contentpijlers kiezen (oefening). */
export const contentpijlersKiezenScene = buildScene({
  id: "contentpijlers-kiezen",
  title: "Contentpijlers kiezen",
  objective: "Twintig echte klantvragen worden drie tot vijf pijlers: clusteren, toetsen op drie vragen, uitschrijven in vier regels.",
  outcomes: [
    "Een pijler zit in de overlap van wat klanten vragen, wat jij verkoopt en waar jij eigen materiaal over hebt.",
    "Drie tot vijf pijlers, elk met een naam in de woorden van de klant, drie letterlijke vragen en één zin waarom jij geloofwaardig bent.",
    "Het pijlerdocument als bovenste laag van je contentsysteem, elk kwartaal herzien.",
  ],
  objects: [
    { id: "inbox", kind: "email", label: "Inbox en offertes", sub: "hoe, wat kost, kunnen jullie" },
    { id: "vragen", kind: "chunks", label: "Twintig klantvragen", sub: "zoals de klant ze stelde" },
    { id: "clusters", kind: "folder", label: "Clusters", sub: "zes tot acht werknamen" },
    { id: "toets", kind: "eval", label: "Drie toetsen", sub: "vraag, verkoop, eigen materiaal" },
    { id: "geschrapt", kind: "archive-box", label: "Geparkeerd", sub: "Studio Noord: kleurtrends" },
    { id: "pijlers", kind: "document", label: "Pijlerdocument", sub: "vier regels per pijler" },
    { id: "assistent", kind: "assistant", label: "Assistent", sub: "vult aan, jij herkent" },
  ],
  perRow: 4,
  steps: [
    {
      id: "overlap",
      title: "Waar een pijler vandaan komt",
      badge: "idee",
      body: [
        "Een pijler is een onderwerp waar je over wílt gaan en waar klanten je al over bevragen. Drie tot vijf, meer niet. Alles wat je maakt valt onder een pijler; wat er niet onder valt, maak je niet.",
        "Een pijler zit in de overlap van wat klanten vragen, wat jij verkoopt en waar jij iets over weet. Deze oefening levert die pijlers op in 25 minuten, uit materiaal dat je al hebt: je inbox, je gesprekken, je offertes.",
      ],
      callout: { title: "Helpdesk of advertentie", body: "Een onderwerp dat klanten vragen maar niets met je aanbod te maken heeft, is een gratis helpdesk. Een onderwerp dat jij wilt verkopen maar niemand vraagt, is een advertentie." },
      show: ["inbox", "vragen", "pijlers"],
    },
    {
      id: "verzamel",
      title: "Stap 1: twintig echte klantvragen",
      badge: "techniek",
      body: [
        "Zoek in je mail op \"hoe\", \"wat kost\", \"kunnen jullie\", \"is het verstandig\". Loop je laatste tien offertes door en noteer wat de klant vooraf wilde weten. Schrijf elke vraag op zoals de klant hem stelde. Niet \"warmtepompen\" maar \"past een warmtepomp bij een huis uit 1975\". Nog niet ordenen.",
        "Kom je niet aan twintig? Plak de vragen die je wél hebt in je assistent en vraag welke er logisch aan voorafgaan en welke erop volgen. Neem alleen de voorstellen over die je herkent uit je eigen praktijk.",
      ],
      flow: [["inbox", "vragen", "data"], { from: "vragen", to: "assistent", kind: "exchange", tone: "request" }],
      state: { vragen: "ok", assistent: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "8 minuten" }],
    },
    {
      id: "cluster",
      title: "Stap 2: cluster tot thema's",
      badge: "techniek",
      body: ["Zet vragen die over hetzelfde gaan bij elkaar en geef elk cluster een werknaam. Meestal kom je uit op zes tot acht clusters. Dat is te veel; dat los je in de volgende stap op. Een cluster met één vraag is geen pijler. Een cluster met acht vragen is misschien twee pijlers."],
      flow: [["vragen", "clusters", "data"]],
      state: { clusters: "warn", assistent: "idle" },
      metrics: [{ id: "tijd", label: "Tijd", value: "5 minuten" }],
    },
    {
      id: "toets",
      title: "Stap 3: toets elk cluster op drie vragen",
      badge: "techniek",
      body: [
        "Vragen klanten dit vóór ze kopen? Leidt dit naar iets dat jij verkoopt? Heb je hier eigen materiaal over: projecten, cijfers, fouten, een mening? Zonder eigen materiaal kun je er alleen algemene AI-tekst over maken.",
        "Drie keer ja: pijler. Twee keer ja: parkeren. Minder: schrappen. Houd drie tot vijf over.",
      ],
      callout: { title: "De pijn zit in wat je weghaalt", body: "Het onderwerp waar jij het meest enthousiast over bent, haalt vaak toets 1 niet. Dat betekent niet dat je er nooit over mag schrijven. Het betekent dat het geen pijler is en dus niet elke maand terugkomt." },
      flow: [["clusters", "toets", "data"], ["toets", "pijlers", "ok"], ["toets", "geschrapt", "error"]],
      state: { clusters: "idle", toets: "ok", pijlers: "ok", geschrapt: "warn" },
      metrics: [{ id: "tijd", label: "Tijd", value: "6 minuten" }],
    },
    {
      id: "uitschrijven",
      title: "Stap 4: schrijf de pijlers uit",
      badge: "techniek",
      body: ["Per pijler vier regels. Een naam in de woorden van de klant: niet \"Duurzaamheid\" maar \"Wat een lagere energierekening je echt kost\". Drie vragen die eronder vallen, letterlijk uit stap 1. Waarom jij: één zin over je eigen materiaal of ervaring. Waar het naartoe leidt: welke dienst of welk gesprek de logische volgende stap is. Vier regels per pijler, vijf pijlers, één A4."],
      flow: [{ from: "vragen", to: "pijlers", kind: "dependency", tone: "data" }],
      state: { pijlers: "ok" },
      highlight: ["pijlers"],
      metrics: [{ id: "tijd", label: "Tijd", value: "6 minuten" }],
    },
    {
      id: "studio-noord",
      title: "Studio Noord: vier pijlers, één cluster eruit",
      badge: "voorbeeld",
      body: ["Studio Noord kwam uit op vier pijlers. Een vijfde cluster, over kleurtrends, ging eruit: veel vragen, maar van mensen die nooit iets lieten ontwerpen. Dat werd een incidenteel onderwerp, geen pijler."],
      callout: { title: "De vier pijlers van Studio Noord", body: "\"Hoeveel ruimte heb je nodig na hybride werken\", \"Wat een herinrichting echt kost en oplevert\", \"Bestaand meubilair hergebruiken zonder dat het er zo uitziet\" en \"Hoe je medewerkers meeneemt in een verbouwing\"." },
      flow: [["toets", "pijlers", "ok"], ["toets", "geschrapt", "error"]],
      state: { pijlers: "ok", geschrapt: "warn" },
      highlight: ["geschrapt"],
      metrics: [
        { id: "pijlers", label: "Pijlers", value: "4" },
        { id: "geschrapt", label: "Geparkeerd", value: "kleurtrends" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Het onderwerp waar je het meest enthousiast over bent, wordt alleen gevraagd door klanten die al klant zijn. Wordt het een pijler?"],
      choice: {
        prompt: "Toets 1 haalt het niet. Wat doe je ermee?",
        options: [
          { id: "parkeren", label: "Geen pijler: het is servicecontent of een incidenteel onderwerp", correct: true, note: "Als alleen bestaande klanten het vragen, is het servicecontent. Nuttig, geen pijler. Je mag er best over schrijven, maar het komt niet elke maand terug.", flow: [["toets", "geschrapt", "error"]], state: { geschrapt: "ok" }, highlight: ["toets"] },
          { id: "pijler", label: "Wel een pijler: je enthousiasme en je eigen materiaal wegen zwaarder", correct: false, note: "Een pijler gaat over wat klanten vóór ze kopen vragen. Twee keer ja is parkeren, en de pijn zit juist in wat je weghaalt.", state: { pijlers: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een pijler zit in de overlap van wat klanten vragen, wat jij verkoopt en waar jij eigen materiaal over hebt. Drie tot vijf pijlers; alles buiten de pijlers is afleiding. Formuleer pijlers in de woorden van de klant, niet in jouw vakjargon. Het pijlerdocument is de bovenste laag van je contentsysteem en wordt elk kwartaal herzien."],
      flow: "all",
      state: { inbox: "ok", vragen: "ok", clusters: "ok", toets: "ok", pijlers: "ok", geschrapt: "idle", assistent: "idle" },
      metrics: [{ id: "tijd", label: "Tijd", value: "25 minuten" }],
    },
  ],
});

/** Module 2 · Menselijke redactie en factcheck (lezen). */
export const menselijkeRedactieEnFactcheckScene = buildScene({
  id: "menselijke-redactie-en-factcheck",
  title: "Menselijke redactie en factcheck",
  objective: "Wat jij aan een AI-concept toevoegt (ervaring, voorbeelden, mening, controle) en hoe een redactiepas in drie rondes het verzonnen cijfer vangt.",
  outcomes: [
    "De vier dingen die een concept van jou maken en die geen model kan toevoegen.",
    "Hoe een redactiepas eruitziet die minder dan een kwartier kost.",
    "Waarom factcheck bij AI-content geen extra stap is maar de stap.",
  ],
  objects: [
    { id: "concept", kind: "output", label: "AI-concept", sub: "netjes, en het gemiddelde" },
    { id: "jij", kind: "owner", label: "Jij", sub: "ervaring, voorbeeld, mening" },
    { id: "stuk", kind: "article", label: "Jouw stuk", sub: "jouw naam erboven" },
    { id: "controle", kind: "eval", label: "Controle", sub: "bronnen, cijfers, citaten" },
    { id: "bron", kind: "document", label: "Bron", sub: "zelf geopend" },
    { id: "stemprofiel", kind: "document", label: "Stemprofiel", sub: "terugkerende correcties" },
    { id: "verzonnen", kind: "warning", label: "Verzonnen cijfer", sub: "Mira: '60% van de managers'" },
  ],
  perRow: 4,
  steps: [
    {
      id: "gemiddelde",
      title: "Een concept dat niets fout doet",
      badge: "probleem",
      body: [
        "Een AI-concept is zelden slecht. Het is correct gespeld, logisch opgebouwd en in redelijk Nederlands. Daarom is de verleiding groot om het na een snelle blik te publiceren.",
        "Maar een concept dat niets fout doet, doet ook niets goed. Het heeft geen voorbeeld dat alleen jij kent, geen oordeel waar iemand het mee oneens kan zijn, en het bevat met enige regelmaat een detail dat niet bestaat. Zonder redactie publiceer je het gemiddelde met jouw naam erboven.",
      ],
      show: ["concept", "stuk"],
      state: { concept: "ok", stuk: "warn" },
    },
    {
      id: "toevoegen",
      title: "Ervaring, voorbeelden, mening",
      badge: "techniek",
      body: [
        "Je voegt vier dingen toe, in deze volgorde: de eerste drie maken het stuk beter, de vierde voorkomt dat het je schaadt.",
        "Ervaring: overal waar het concept iets algemeens zegt, vraag je jezelf wat jij hier hebt zien gebeuren. Voorbeelden: vervang een bedacht voorbeeld door één echte situatie, geanonimiseerd. Mening: een model schrijft \"het hangt ervan af\"; jij mag zeggen waar het van afhangt en wat jij zou doen.",
      ],
      flow: [["concept", "jij", "response"], ["jij", "stuk", "request"]],
      state: { jij: "ok", stuk: "busy" },
      highlight: ["jij"],
    },
    {
      id: "controle",
      title: "Controle: alles buiten je materiaal is verdacht",
      badge: "probleem",
      body: [
        "Alles wat het model heeft toegevoegd dat niet uit je materiaal kwam, is verdacht. Er zijn vijf plekken waar een model voorspelbaar verzint: bronnen, precieze cijfers, wetsartikelen, citaten en lokale details. Loop ze één voor één na.",
        "Geen vindbare bron: eruit. Ook als het goed klinkt. Vooral als het goed klinkt.",
      ],
      callout: { title: "De overtuigende statistiek", body: "Het concept bevat een cijfer over jouw branche dat precies past bij je betoog. Dat is het gevaarlijkste moment van de redactie. Zoek de bron. Vind je hem niet binnen twee minuten, dan gaat het cijfer eruit." },
      flow: [{ from: "concept", to: "verzonnen", kind: "dependency", tone: "error" }, ["stuk", "controle", "data"], { from: "controle", to: "bron", kind: "exchange", tone: "request" }],
      state: { verzonnen: "error", controle: "busy" },
    },
    {
      id: "rondes",
      title: "Een redactiepas in drie rondes",
      badge: "techniek",
      body: [
        "Lees het concept drie keer, elke keer met één vraag. Ronde 1, de lezer: staat de kern in de eerste alinea? Ronde 2, jij: waar staat iets algemeens dat jij concreet kunt maken? Ronde 3, de controle: elk cijfer, elke naam, elke bron. Opzoeken of schrappen.",
        "Noteer tijdens ronde 2 wat je steeds opnieuw aanpast. Komt dezelfde correctie twee keer voor, dan hoort hij niet in de tekst maar in je stemprofiel.",
      ],
      flow: [["concept", "jij", "response"], ["jij", "stuk", "request"], ["stuk", "controle", "data"], ["jij", "stemprofiel", "data"]],
      state: { controle: "ok", stemprofiel: "ok", stuk: "ok" },
    },
    {
      id: "mira",
      title: "Mira: drie rondes op één concept",
      badge: "voorbeeld",
      body: [
        "Mira laat een concept maken over waarom een eerste leidinggevende rol zwaarder voelt dan hij is. Ronde 1: de kern staat pas in alinea vier; ze zet hem bovenaan. Ronde 2: ze vervangt de inleiding door de situatie van een cliënt die na drie maanden dacht dat ze ongeschikt was.",
        "Ronde 3: het cijfer. Ze zoekt vijf minuten en vindt geen onderzoek dat dit zegt. Het cijfer gaat eruit; de zin wordt \"bijna iedereen die ik begeleid herkent dit\". Dat is waar, controleerbaar en van haar.",
      ],
      flow: [{ from: "controle", to: "bron", kind: "exchange", tone: "request" }],
      state: { bron: "error", stuk: "ok", jij: "ok" },
      dim: ["verzonnen"],
      highlight: ["stuk"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Het concept bevat een treffend cijfer zonder bron. Wat zijn je opties?"],
      choice: {
        prompt: "Een cijfer zonder bron. Wat doe je?",
        options: [
          { id: "bron", label: "De bron zoeken en vermelden, of het cijfer schrappen", correct: true, note: "Vind je de bron niet binnen twee minuten, dan gaat het cijfer eruit. Ook als het goed klinkt. Vooral als het goed klinkt.", flow: [{ from: "controle", to: "bron", kind: "exchange", tone: "request" }], state: { controle: "ok", bron: "ok" }, highlight: ["controle"] },
          { id: "ongeveer", label: "\"Ongeveer\" ervoor zetten, dan klopt het altijd", correct: false, note: "\"Ongeveer\" ervoor zetten maakt een verzonnen cijfer niet minder verzonnen. Jouw naam staat erboven.", state: { stuk: "error", verzonnen: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Jij voegt vier dingen toe die geen model heeft: ervaring, voorbeelden, mening en controle. Lees in drie rondes met één vraag per ronde: de lezer, jij, de controle. Alles wat het model heeft toegevoegd buiten je materiaal is verdacht; loop de vijf plekken na en schrap wat je niet kunt vinden. Terugkerende correcties horen in het stemprofiel, niet in de tekst."],
      flow: "all",
      state: { concept: "idle", jij: "ok", stuk: "ok", controle: "ok", bron: "ok", stemprofiel: "ok" },
      dim: ["verzonnen"],
    },
  ],
});

/** Module 2 · Schrijf een artikel in vijf rondes (oefening). */
export const schrijfEenArtikelInVijfRondesScene = buildScene({
  id: "schrijf-een-artikel-in-vijf-rondes",
  title: "Een artikel in vijf rondes",
  objective: "Van briefing tot publicatieklaar artikel in veertig minuten, met na elke ronde één controlevraag voor je doorgaat.",
  outcomes: [
    "De vijf rondes: briefing, outline, concept, redactie en factcheck, publicatieklaar, elk met één controlevraag.",
    "Waarom je bij een concept dat de verkeerde kant op gaat teruggaat naar de outline, niet naar de tekst.",
    "Een correctiedocument dat de eerste input voor je stemprofiel wordt.",
  ],
  objects: [
    { id: "briefing", kind: "prompt", label: "Briefing", sub: "zes regels en een dictaat" },
    { id: "outline", kind: "chunks", label: "Outline", sub: "elke kop met materiaal" },
    { id: "concept", kind: "output", label: "Concept", sub: "meldt wat ontbreekt" },
    { id: "redactie", kind: "eval", label: "Redactie", sub: "lezer, jij, controle" },
    { id: "artikel", kind: "article", label: "Artikel", sub: "kop, intro, volgende stap" },
    { id: "verspreiding", kind: "calendar", label: "Verspreiding", sub: "twee afgeleiden deze week" },
    { id: "correcties", kind: "doc-stack", label: "Correcties", sub: "elke aanpassing in één woord" },
  ],
  perRow: 4,
  steps: [
    {
      id: "vijf",
      title: "Vijf rondes, veertig minuten",
      badge: "idee",
      body: [
        "Je doet het één keer helemaal, met de klok erbij. Veertig minuten, vijf rondes, aan het eind een artikel van 800 tot 1.200 woorden dat je kunt publiceren. Niet een oefenstuk: kies een onderwerp waar je deze maand echt iets over wilt plaatsen.",
        "Elke ronde eindigt met één controlevraag. Pas als die met ja beantwoord is, ga je door.",
      ],
      show: ["briefing", "outline", "concept", "redactie", "artikel"],
      metrics: [{ id: "tijd", label: "Tijd", value: "40 minuten" }],
    },
    {
      id: "briefing",
      title: "Ronde 1: briefing",
      badge: "techniek",
      body: [
        "Kies een pijler en een van de drie klantvragen eronder. Beantwoord de zes vragen in zes regels. Dicteer daarna vijf minuten je materiaal: wat je weet, een situatie die je te binnen schiet, waar klanten zich in vergissen, wat je ervan vindt. Rommelig is goed.",
        "Controle: staat er in je dictaat minstens één concrete situatie en één mening? Zo niet, praat nog twee minuten door.",
      ],
      state: { briefing: "ok" },
      highlight: ["briefing"],
      metrics: [{ id: "tijd", label: "Tijd", value: "7 minuten" }],
    },
    {
      id: "outline",
      title: "Ronde 2: outline",
      badge: "techniek",
      body: [
        "Vijf tot zeven koppen, per kop één zin en een verwijzing naar het materiaal. Lees de outline als de lezer. Schrap elke kop met [GEEN MATERIAAL], of voeg in twee zinnen materiaal toe. Verander de volgorde als dat nodig is; dat kost hier tien seconden.",
        "Controle: kun je bij elke kop zeggen welk stuk van je eigen materiaal erin komt? Pas dan akkoord.",
      ],
      flow: [["briefing", "outline", "data"]],
      state: { outline: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "6 minuten" }],
    },
    {
      id: "concept",
      title: "Ronde 3: concept",
      badge: "techniek",
      body: [
        "Vraag om het concept op basis van de goedgekeurde outline, met je stemprofiel of twee eigen teksten als voorbeeld van je toon. En de harde regel: alleen uit het meegegeven materiaal, en melden wat ontbreekt in plaats van invullen. Terwijl het model schrijft, open je een leeg document met de titel \"Correcties\".",
        "Controle: heeft het model gemeld wat het miste? Zo niet, vraag er expliciet naar voordat je verder leest.",
      ],
      callout: { title: "Lees eerst of het de vraag beantwoordt", body: "Als het antwoord nee is, ga je terug naar de outline, niet naar de tekst. Een concept repareren dat de verkeerde kant op gaat, kost meer dan het opnieuw laten schrijven vanuit een betere outline." },
      flow: [["outline", "concept", "response"]],
      show: ["correcties"],
      state: { concept: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "5 minuten" }],
    },
    {
      id: "redactie",
      title: "Ronde 4: redactie en factcheck",
      badge: "techniek",
      body: [
        "De drie rondes uit de vorige les, achter elkaar. De lezer: kern naar boven. Jij: vervang elk bedacht voorbeeld door een echt, voeg je oordeel toe, en schrijf elke aanpassing met één woord in je correctiedocument: \"opening\", \"te lang\", \"bijvoeglijk\". De controle: elk cijfer, elke bron, elke naam. Opzoeken of schrappen.",
        "Controle: staat er minstens één ding in dat alleen jij had kunnen schrijven, en is alles wat je niet kon vinden eruit?",
      ],
      callout: { title: "Veertig minuten is strak", body: "De eerste keer loop je waarschijnlijk uit, vooral in ronde 4. Dat is de ronde waar de tijd goed besteed is. Na drie artikelen zit je op schema, omdat je correctiedocument dan een stemprofiel is geworden." },
      flow: [["concept", "redactie", "response"], ["redactie", "correcties", "data"]],
      state: { redactie: "ok", correcties: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "15 minuten" }],
    },
    {
      id: "publicatieklaar",
      title: "Ronde 5: publicatieklaar",
      badge: "techniek",
      body: [
        "Kop: de vraag van de lezer, of het antwoord erop. Intro: de eerste twee zinnen laten de lezer weten dat dit over zijn situatie gaat. Volgende stap: één stap, één link, als laatste alinea. Verspreiding: waar en wanneer, en welke twee afgeleiden je er deze week van maakt. Noteer het in je agenda.",
        "Controle: zou jij, als lezer in de doelgroep, na de eerste twee zinnen doorlezen?",
      ],
      flow: [["redactie", "artikel", "request"], { from: "artikel", to: "verspreiding", kind: "dependency", tone: "event" }],
      state: { artikel: "ok", verspreiding: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "7 minuten" }],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je leest het concept voor het eerst en het beantwoordt de vraag van de lezer niet. Waar ga je naartoe?"],
      choice: {
        prompt: "Het concept gaat de verkeerde kant op. Wat nu?",
        options: [
          { id: "outline", label: "Terug naar de outline, en opnieuw laten schrijven", correct: true, note: "Een concept repareren dat de verkeerde kant op gaat, kost meer dan het opnieuw laten schrijven vanuit een betere outline. In de outline kost een andere volgorde tien seconden.", state: { outline: "busy", concept: "waiting" }, highlight: ["outline"] },
          { id: "repareren", label: "Door naar ronde 4 en de tekst repareren", correct: false, note: "Lees het concept de eerste keer niet om het te verbeteren, maar om te zien of het de vraag beantwoordt. Repareren in de tekst kost meer dan teruggaan.", state: { redactie: "error", concept: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vijf rondes: briefing, outline, concept, redactie en factcheck, publicatieklaar. Elke ronde eindigt met één controlevraag. Gaat het concept de verkeerde kant op, dan ga je terug naar de outline, niet naar de tekst. Ronde 4 kost de meeste tijd en is de ronde waar het stuk van jou wordt. Noteer elke correctie met één woord. Dat document wordt je stemprofiel."],
      flow: "all",
      state: { briefing: "ok", outline: "ok", concept: "ok", redactie: "ok", artikel: "ok", verspreiding: "ok", correcties: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "40 minuten" }],
    },
  ],
});

/** Module 3 · Het profiel testen en bijstellen (oefening). */
export const hetProfielTestenEnBijstellenScene = buildScene({
  id: "het-profiel-testen-en-bijstellen",
  title: "Het profiel testen en bijstellen",
  objective: "Drie teksten met profiel v1, markeren zonder te verbeteren, en elke herhaalde markering wordt een regel in v2.",
  outcomes: [
    "Het profiel testen met drie opdrachten in drie vormen, zonder bij te sturen.",
    "Markeren in vier categorieën (woord, ritme, structuur, toon) en niets aan de tekst verbeteren.",
    "Wat twee keer voorkomt wordt een regel die iets uitsluit; de rest gaat in het logboek.",
  ],
  objects: [
    { id: "profiel", kind: "document", label: "Stemprofiel", sub: "v1 is een hypothese" },
    { id: "opdrachten", kind: "chunks", label: "Drie opdrachten", sub: "post, klantmail, intro" },
    { id: "assistent", kind: "assistant", label: "Assistent", sub: "schrijft, zonder bijsturen" },
    { id: "teksten", kind: "output", label: "Drie teksten", sub: "onder elkaar in één document" },
    { id: "markeringen", kind: "eval", label: "Markeringen", sub: "woord, ritme, structuur, toon" },
    { id: "logboek", kind: "archive", label: "Logboek", sub: "wat één keer voorkwam" },
  ],
  perRow: 4,
  steps: [
    {
      id: "hypothese",
      title: "Een profiel is een hypothese",
      badge: "idee",
      body: ["Een stemprofiel v1 is een hypothese over hoe jij klinkt. Deze oefening test die hypothese: je laat drie teksten schrijven, markeert alles wat niet klopt, en vertaalt elke markering naar een regel. De tekst zelf verbeter je niet. Dat voelt tegennatuurlijk en het is de hele les."],
      show: ["profiel", "opdrachten", "assistent"],
      state: { profiel: "warn" },
    },
    {
      id: "opdrachten",
      title: "Stap 1: drie opdrachten in drie vormen",
      badge: "techniek",
      body: ["Kies drie korte opdrachten die je echt zou geven, in drie verschillende vormen. Bijvoorbeeld een LinkedIn-post van 120 woorden, een mail aan een klant die twijfelt over een offerte, en de inleiding van een artikel onder een van je pijlers. Per opdracht twee of drie regels eigen materiaal. Een profiel dat werkt voor posts en faalt bij mails, is half af."],
      state: { opdrachten: "ok" },
      highlight: ["opdrachten"],
    },
    {
      id: "schrijven",
      title: "Stap 2: laten schrijven, zonder bijsturen",
      badge: "techniek",
      body: ["Geef de drie opdrachten in het project waar je profiel in staat, één per keer. Verander niets aan de instructie, voeg geen extra aanwijzingen toe. Je test het profiel, niet je vaardigheid om bij te sturen. Zet de drie teksten onder elkaar in een document."],
      flow: [{ from: "profiel", to: "assistent", kind: "dependency", tone: "data" }, { from: "opdrachten", to: "assistent", tone: "request", count: 3 }, { from: "assistent", to: "teksten", tone: "response", count: 3 }],
      state: { assistent: "ok" },
    },
    {
      id: "markeren",
      title: "Stap 3: markeren, niet verbeteren",
      badge: "probleem",
      body: [
        "Markeer elke plek waar je denkt \"dit zou ik niet zo zeggen\" en schrijf er één woord achter: woord, ritme, structuur of toon. Verbeter niets. Als je een zin herschrijft, verlies je de informatie over wat er mis was.",
        "Verwacht tien tot twintig markeringen over drie teksten; minder betekent meestal dat je te snel leest.",
      ],
      callout: { title: "De verleiding om even snel te herschrijven", body: "Elke zin die je herschrijft, moet je volgende maand opnieuw herschrijven. Elke markering die een regel wordt, hoef je nooit meer te maken. Dat is het hele verschil tussen content maken en een systeem bouwen." },
      flow: [["teksten", "markeringen", "data"]],
      state: { teksten: "warn", markeringen: "busy", assistent: "idle" },
    },
    {
      id: "regels",
      title: "Stap 4: markeringen worden regels",
      badge: "techniek",
      body: [
        "Groepeer de markeringen per categorie. Alles wat twee keer of vaker voorkomt, wordt een regel. Een regel moet iets uitsluiten en, waar het kan, een voorbeeld hebben van goed en fout.",
        "Markeringen die één keer voorkomen, laat je staan in het logboek. Komt dezelfde markering bij het volgende concept terug, dan is het alsnog een regel. Werk de regels in het profiel en verhoog het versienummer.",
      ],
      callout: { title: "Van markering naar regel", body: "Drie keer \"toon: te enthousiast\" wordt: geen uitroeptekens, geen zinnen over hoe wij ons voelen over een project. Fout: 'We zijn enorm trots op het resultaat.' Goed: 'De vergaderzaal wordt nu vier dagen per week gebruikt.'" },
      flow: [["markeringen", "profiel", "data"], ["markeringen", "logboek", "data"]],
      state: { markeringen: "ok", profiel: "ok", logboek: "ok" },
    },
    {
      id: "van-dijk",
      title: "Stap 5: opnieuw, en tellen",
      badge: "voorbeeld",
      body: [
        "Geef dezelfde drie opdrachten opnieuw, met v2, en tel de markeringen. Minder dan de helft van de eerste ronde is een goed resultaat. Nog steeds veel? \"Schrijf menselijker\" doet niets, \"geen drie bijvoeglijke naamwoorden in één zin\" wel.",
        "De kantoormedewerker van Van Dijk testte v1 met een offertemail, een post en een FAQ-antwoord. Achttien markeringen, waarvan twaalf in de categorie woord. V2 kreeg vijftien verboden woorden en één positieve regel: zeg wat de klant op zijn energierekening ziet. Tweede ronde: vijf markeringen.",
      ],
      flow: [{ from: "opdrachten", to: "assistent", tone: "request", count: 3 }, { from: "assistent", to: "teksten", tone: "response", count: 3 }, ["teksten", "markeringen", "data"]],
      state: { teksten: "ok", markeringen: "ok", assistent: "idle" },
      metrics: [
        { id: "ronde1", label: "Ronde 1 (v1)", value: "18 markeringen" },
        { id: "ronde2", label: "Ronde 2 (v2)", value: "5 markeringen" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["In twee van de drie teksten staat een zin die veel te enthousiast is. Je weet precies hoe het beter moet. Wat doe je?"],
      choice: {
        prompt: "Twee keer dezelfde fout. Wat doe je?",
        options: [
          { id: "regel", label: "Markeren met \"toon\" en er een regel van maken die iets uitsluit", correct: true, note: "Alles wat twee keer voorkomt, wordt een regel. Elke markering die een regel wordt, hoef je nooit meer te maken.", flow: [["markeringen", "profiel", "data"]], state: { profiel: "ok" }, highlight: ["profiel"] },
          { id: "herschrijven", label: "De twee zinnen zelf even goed herschrijven", correct: false, note: "Als je een zin herschrijft, verlies je de informatie over wat er mis was. Elke zin die je herschrijft, moet je volgende maand opnieuw herschrijven.", state: { profiel: "warn", teksten: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Test het profiel met drie opdrachten in drie vormen, zonder bij te sturen. Markeer in vier categorieën en verbeter niets aan de tekst. Alles wat twee keer voorkomt wordt een regel die iets uitsluit, liefst met een fout-en-goed-voorbeeld. Houd een logboek bij; het profiel groeit, het redactiewerk krimpt."],
      flow: "all",
      state: { profiel: "ok", opdrachten: "ok", assistent: "idle", teksten: "ok", markeringen: "ok", logboek: "ok" },
    },
  ],
});

/** Module 4 · Merkconsistentie in beeld (oefening). */
export const merkconsistentieInBeeldScene = buildScene({
  id: "merkconsistentie-in-beeld",
  title: "Merkconsistentie in beeld",
  objective: "Vijf beeldregels uit je eigen referenties, een vaste briefingkop, drie beelden voor drie doelen en een lijntest die zegt of ze bij elkaar horen.",
  outcomes: [
    "Een beeldstijlgids van vijf regels (kleur, licht, compositie, onderwerp, nooit), elk één zin die iets uitsluit.",
    "Een vaste briefingkop waarin per beeld alleen onderwerp en compositie wisselen.",
    "De lijntest: een buitenstaander mag de gegenereerde beelden niet zomaar kunnen aanwijzen.",
  ],
  objects: [
    { id: "referenties", kind: "image", label: "Referenties", sub: "tien goede, vijf foute" },
    { id: "regels", kind: "palette", label: "Beeldstijlgids", sub: "Van Dijk: gedempt, koel" },
    { id: "kop", kind: "prompt", label: "Vaste briefingkop", sub: "alleen het beeld wisselt" },
    { id: "generator", kind: "ai-model", label: "Beeldgenerator", sub: "maximaal drie rondes" },
    { id: "beelden", kind: "canvas", label: "Drie beelden", sub: "kopbeeld, quote, nieuwsbrief" },
    { id: "lijntest", kind: "eval", label: "Lijntest", sub: "wie wijst ze aan?" },
  ],
  perRow: 4,
  steps: [
    {
      id: "moodboard",
      title: "Tien beelden die bij elkaar horen",
      badge: "probleem",
      body: ["Eén goed beeld is geen probleem. Tien beelden die bij elkaar horen wel. Zonder vaste regels krijgt elk beeld een ander licht, een andere kleur en een andere sfeer, en ziet je feed eruit als een moodboard van tien verschillende bedrijven."],
      show: ["generator", "beelden"],
      flow: [["generator", "beelden", "response"]],
      state: { beelden: "warn" },
    },
    {
      id: "verzamel",
      title: "Stap 1: verzamel wat je al hebt",
      badge: "techniek",
      body: [
        "Zoek tien beelden die nu al bij je merk horen en die je goed vindt, en zet ze in één raster. Zoek ook vijf die je hebt gebruikt maar eigenlijk niet bij je vindt passen.",
        "Wat hebben de tien goede gemeen? Daglicht of kunstlicht, veel of weinig kleur, mensen of geen mensen, dichtbij of overzicht. En wat maakt dat de vijf foute niet passen? Meestal is dat de snelste weg naar je \"nooit\"-regel.",
      ],
      show: ["referenties"],
      state: { referenties: "ok", beelden: "idle" },
      highlight: ["referenties"],
    },
    {
      id: "regels",
      title: "Stap 2: vijf regels die iets uitsluiten",
      badge: "techniek",
      body: [
        "Eén regel per onderdeel, elk één zin: kleur, licht, compositie, onderwerp en nooit. Bijvoorbeeld: \"Daglicht, bij voorkeur bewolkt of vroege ochtend. Geen gouden avondgloed, geen flits.\"",
        "Test elke regel tegen je tien goede beelden. Als drie van de tien de regel breken, is de regel niet van jou; pas hem aan of kies andere referentiebeelden.",
      ],
      callout: { title: "\"Warm en professioneel\" is geen regel", body: "Elke regel moet iets uitsluiten dat je anders wél zou krijgen. Een goede test: kun je van een willekeurig beeld in tien seconden zeggen of het de regel haalt? Zo niet, dan is de regel te vaag." },
      flow: [{ from: "referenties", to: "regels", kind: "exchange", tone: "data" }],
      state: { regels: "ok" },
    },
    {
      id: "kop-en-beelden",
      title: "Stap 3 en 4: vaste kop, drie doelen",
      badge: "techniek",
      body: [
        "De vijf regels worden de vaste tekst die je bovenaan elke beeldbriefing plakt. Daaronder komt per beeld alleen nog wat wisselt: onderwerp en compositie voor dit specifieke beeld.",
        "Kies drie toepassingen: een kopbeeld bij een artikel, een achtergrond voor een quote-post en een beeld voor de nieuwsbrief. Drie doelen, één stijl. Per beeld twee tot drie varianten, dan één onderdeel aanpassen, maximaal drie rondes. Vergelijk met je vorige goedgekeurde beeld; dat is strenger.",
      ],
      flow: [["regels", "kop", "data"], ["kop", "generator", "request"], { from: "generator", to: "beelden", tone: "response", count: 3 }],
      state: { kop: "ok", beelden: "ok" },
    },
    {
      id: "lijntest",
      title: "Stap 5: de lijntest",
      badge: "techniek",
      body: ["Zet de drie gegenereerde beelden in het raster tussen je tien echte beelden. Laat iemand die je merk niet kent aanwijzen welke drie gegenereerd zijn. Lukt dat meteen, dan breken ze een regel die je nog niet hebt opgeschreven. Zoek die regel, voeg hem toe. Vijf regels mogen er zes worden; zeven is te veel om te onthouden."],
      flow: [["beelden", "lijntest", "data"], ["referenties", "lijntest", "data"], ["lijntest", "regels", "data"]],
      state: { lijntest: "ok" },
      highlight: ["lijntest"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: geen glanzend product meer",
      badge: "voorbeeld",
      body: [
        "Van Dijk gebruikte beeld uit de catalogus van de fabrikant: glanzende warmtepompen tegen een witte muur. De stijlgids werd: kleur gedempt en koel, licht bewolkt daglicht of een werklamp, dichtbij op handen en materiaal, een installatie halverwege het werk, nooit een glanzend product op een witte achtergrond en nooit een gegenereerd gezicht.",
        "Drie gegenereerde beelden voor artikelkoppen passen nu naast de eigen telefoonfoto's van de monteurs. De echte foto's blijven het bewijs.",
      ],
      callout: { title: "Echte foto's volgen dezelfde regels", body: "Geef de stijlgids aan wie bij jullie foto's maakt met de telefoon: dezelfde vijf regels, dezelfde lijntest. Dan hoort alles bij elkaar, en zie je het verschil tussen echt en gegenereerd alleen nog aan wat erop staat." },
      flow: [["referenties", "lijntest", "data"], ["beelden", "lijntest", "data"]],
      state: { regels: "ok", beelden: "ok", lijntest: "ok" },
      highlight: ["regels"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een buitenstaander wijst de drie gegenereerde beelden meteen aan in het raster. Wat doe je?"],
      choice: {
        prompt: "De lijntest faalt. Wat nu?",
        options: [
          { id: "regel", label: "De regel zoeken die ze breken en hem toevoegen aan de stijlgids", correct: true, note: "Lukt het aanwijzen meteen, dan breken ze een regel die je nog niet hebt opgeschreven. Vijf regels mogen er zes worden; zeven is te veel om te onthouden.", flow: [["lijntest", "regels", "data"]], state: { regels: "ok" }, highlight: ["regels"] },
          { id: "varianten", label: "Meer varianten genereren tot er een niet meer opvalt", correct: false, note: "Lukt het aanwijzen meteen, dan breken ze een regel die je nog niet hebt opgeschreven. Meer varianten vinden die regel niet; per beeld maximaal drie rondes.", state: { lijntest: "error", beelden: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Consistentie komt uit vijf regels die iets uitsluiten: kleur, licht, compositie, onderwerp, nooit. Leid de regels af uit beelden die je al goed vindt, en test ze ertegen. De regels worden een vaste briefingkop; per beeld wisselt alleen onderwerp en compositie. De lijntest: een buitenstaander mag de gegenereerde beelden niet zomaar kunnen aanwijzen."],
      flow: "all",
      state: { referenties: "ok", regels: "ok", kop: "ok", generator: "idle", beelden: "ok", lijntest: "ok" },
    },
  ],
});

/** Module 5 · Short-form hergebruik en ondertitels (lezen). */
export const shortFormHergebruikEnOndertitelsScene = buildScene({
  id: "short-form-hergebruik-en-ondertitels",
  title: "Van één opname naar tien clips",
  objective: "Eén lang gesprek wordt tien korte clips: transcript, momenten die het model vindt en jij kiest, knippen, ondertitels controleren en als reeks plaatsen.",
  outcomes: [
    "Waarom één lange opname de beste bron is voor tien korte video's.",
    "De zes stappen van opname naar geplaatste clip, en welke AI voor je doet.",
    "Waarom ondertitels standaard zijn en wat je er altijd zelf in controleert.",
  ],
  objects: [
    { id: "opname", kind: "video", label: "Lange opname", sub: "twintig minuten gesprek" },
    { id: "transcript", kind: "voice", label: "Transcript", sub: "met tijdstempels" },
    { id: "assistent", kind: "assistant", label: "Assistent", sub: "vijftien kandidaten" },
    { id: "momenten", kind: "reranker", label: "Momenten", sub: "jij kiest er tien" },
    { id: "clip", kind: "video", label: "Clip", sub: "begint midden in de kern" },
    { id: "ondertitels", kind: "eval", label: "Ondertitels", sub: "namen, cijfers, vaktermen" },
    { id: "reeks", kind: "calendar", label: "Plaatsen", sub: "één per keer, als reeks" },
  ],
  perRow: 4,
  steps: [
    {
      id: "een-opname",
      title: "Eén opname, tien clips",
      badge: "idee",
      body: [
        "Tien korte video's opnemen kost tien keer voorbereiding, tien keer camera klaarzetten, tien keer \"nog één take\". Eén gesprek van twintig minuten opnemen kost één middag en levert, als je weet waar je moet knippen, diezelfde tien clips op. Met als bonus dat ze beter zijn.",
        "De lange opname is het kernstuk; de clips zijn de afgeleiden.",
      ],
      show: ["opname", "clip"],
    },
    {
      id: "opname",
      title: "Een gesprek, geen monoloog",
      badge: "techniek",
      body: [
        "Laat iemand je vragen stellen: een collega, een klant die het goedvindt, of desnoods je assistent die je een vragenlijst voorleest. Antwoorden op vragen zijn spontaner en korter dan uitleg die je zelf begint.",
        "Het transcript maak je automatisch, met tijdstempels, zodat je straks op de seconde kunt knippen.",
      ],
      flow: [["opname", "transcript", "data"]],
      state: { opname: "ok", transcript: "ok" },
    },
    {
      id: "momenten",
      title: "Momenten: het model vindt, jij kiest",
      badge: "techniek",
      body: [
        "Een moment is een plek waar je in dertig tot negentig seconden één ding zegt dat op zichzelf staat. Vraag het model om vijftien kandidaten met tijdstempel, begin- en eindzin, en in één regel waarom dit moment werkt.",
        "Jij kiest er tien. Het model is goed in het vinden van afgeronde stukjes; het weet niet welke stukjes voor jouw klanten belangrijk zijn.",
      ],
      callout: { title: "Van Dijk: vijftien kandidaten, tien clips", body: "Vijf kandidaten gaan eruit: te lang, of te afhankelijk van wat ervoor werd gezegd. Eén die blijft: de eigenaar die uitlegt waarom hij een warmtepomp soms afraadt, 48 seconden. Dat is een clip die geen concurrent zou maken." },
      flow: [["transcript", "assistent", "data"], { from: "assistent", to: "momenten", tone: "response", count: 3 }],
      state: { assistent: "ok", momenten: "busy" },
      metrics: [{ id: "momenten", label: "Momenten", value: "15 kandidaten, 10 gekozen" }],
    },
    {
      id: "knippen",
      title: "Knippen: begin midden in de kern",
      badge: "techniek",
      body: [
        "Knip zo dat de clip begint midden in de kern. Niet bij de vraag, niet bij \"nou, dat is een goede vraag\", maar bij de zin die het antwoord is. De eerste twee seconden bepalen of iemand blijft.",
        "Elke clip moet op zichzelf staan: wie hem ziet, heeft de rest van de opname niet gezien en gaat hem ook niet zoeken.",
      ],
      flow: [["momenten", "clip", "request"]],
      state: { momenten: "ok", clip: "ok" },
      highlight: ["clip"],
    },
    {
      id: "ondertitels",
      title: "Ondertitels: standaard, en altijd gecontroleerd",
      badge: "probleem",
      body: [
        "Ondertitels staan op elke clip. Veel mensen kijken zonder geluid, en voor wie slecht hoort zijn ze de enige toegang. Automatische ondertiteling is goed genoeg als basis en nooit goed genoeg zonder controle.",
        "Ze gaan voorspelbaar mis op dezelfde plekken: namen, cijfers en bedragen, vaktermen en merknamen, en alles wat je half uitspreekt. Een verkeerd bedrag in een ondertitel staat er in jouw naam.",
      ],
      callout: { title: "Van Dijk: twee fouten in één clip", body: "De automatische ondertitels hadden \"COP-waarde\" veranderd in \"kopwaarde\" en een bedrag van 1.800 euro in 1.300. Twee minuten controle per clip; beide gevonden." },
      flow: [["clip", "ondertitels", "data"]],
      state: { ondertitels: "warn" },
    },
    {
      id: "plaatsen",
      title: "Plaatsen: een reeks, geen stortvloed",
      badge: "techniek",
      body: ["Plaatsen doe je één clip per keer, met per clip de zes vragen uit module 1: doel, doelgroep, vraag, vorm, verspreiding, volgende stap. Tien clips in één week plaatsen is ruis; tien clips over vijf weken is een reeks."],
      flow: [["ondertitels", "reeks", "ok"]],
      state: { ondertitels: "ok", reeks: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Het model heeft vijftien momenten uit het transcript gehaald. Wie doet wat bij het kiezen?"],
      choice: {
        prompt: "Wat doet het model, en wat doe jij?",
        options: [
          { id: "jij-kiest", label: "Het model vindt afgeronde stukjes van de juiste lengte; jij kiest welke voor je klanten tellen", correct: true, note: "Het model is goed in het vinden van afgeronde stukjes. Het weet niet welke stukjes voor jouw klanten belangrijk zijn. Dat verschil tussen de vijftien en de tien is wat jij toevoegt.", flow: [["momenten", "clip", "request"]], state: { momenten: "ok" }, highlight: ["momenten"] },
          { id: "model-kiest", label: "Het model kiest de tien beste; jij knipt alleen", correct: false, note: "Dan publiceer je wat het model afgerond vindt, niet wat jouw klanten belangrijk vinden. Stap 3 is waar de kwaliteit zit, en die stap is van jou.", state: { assistent: "error", clip: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Eén lange opname (een gesprek) is het kernstuk; tien clips zijn de afgeleiden. Transcript met tijdstempels, vijftien kandidaten van het model, tien keuzes van jou. Begin elke clip midden in de kern en laat hem op zichzelf staan. Ondertitels op elke clip, automatisch gemaakt en altijd gecontroleerd op namen, cijfers en vaktermen."],
      flow: "all",
      state: { opname: "ok", transcript: "ok", assistent: "idle", momenten: "ok", clip: "ok", ondertitels: "ok", reeks: "ok" },
    },
  ],
});

/** Module 7 · Eindproject: 30-Day Content Engine (project). */
export const eindproject30DayContentEngineScene = buildScene({
  id: "eindproject-30-day-content-engine",
  title: "De 30-Day Content Engine",
  objective: "Vijf onderdelen op één plek, met de kalender als middelpunt, getest door de engine een week te laten draaien.",
  outcomes: [
    "De vijf onderdelen op één plek: pijlers, stemprofiel met stijlgids, kalender, workflow, sjablonen.",
    "Een kalender van twaalf tot vijftien rijen, met wat er gebeurt als een stap wordt overgeslagen.",
    "Het systeem testen door het te laten draaien, en per maand één stap aanpassen.",
  ],
  objects: [
    { id: "pijlers", kind: "document", label: "Pijlers", sub: "één kernidee per pijler" },
    { id: "kalender", kind: "calendar", label: "Kalender" },
    { id: "stem", kind: "document", label: "Stemprofiel en stijlgids", sub: "v2, vijf beeldregels" },
    { id: "workflow", kind: "workflow", label: "Workflow", sub: "wie, plafond, controle" },
    { id: "testweek", kind: "eval", label: "Testweek", sub: "welke stap schuurt?" },
    { id: "sjablonen", kind: "doc-stack", label: "Sjablonen", sub: "vaste delen ingevuld" },
  ],
  perRow: 3,
  steps: [
    {
      id: "vijf",
      title: "Vijf onderdelen, één plek, start deze maand",
      badge: "idee",
      body: [
        "Je hebt in deze cursus alle onderdelen één keer gemaakt. Het eindproject zet ze bij elkaar in één systeem, met één eis: het start deze maand. Een contentsysteem is nooit klaar en wordt pas beter als het draait.",
        "Alles in één map of één project in je assistent, met een versienummer en een datum. Als iemand anders in je bedrijf er morgen mee moet kunnen werken, is dit de map die je hem geeft.",
      ],
      show: ["pijlers", "kalender", "stem", "workflow", "sjablonen"],
    },
    {
      id: "pijlers-stem",
      title: "Stap 1 en 2: pijlers en stem vastzetten",
      badge: "techniek",
      body: [
        "Klopt de pijlerlijst nog? Haal een pijler weg waar je in zes weken geen eigen materiaal voor hebt gevonden. Zet bij elke pijler één kernidee voor deze maand: een letterlijke klantvraag. Drie pijlers met elk één kernidee is een volle maand.",
        "Het stemprofiel staat op v2 of hoger; alles in het logboek dat twee keer voorkomt, wordt nu een regel. Zet de beeldstijlgids ernaast. Samen zijn ze het antwoord op \"hoe klinken en hoe zien wij eruit\".",
      ],
      flow: [{ from: "pijlers", to: "kalender", kind: "dependency", tone: "data" }, { from: "stem", to: "kalender", kind: "dependency", tone: "data" }],
      state: { pijlers: "ok", stem: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "13 minuten" }],
    },
    {
      id: "kalender",
      title: "Stap 3: de kalender is het middelpunt",
      badge: "techniek",
      body: [
        "Per rij: datum, pijler, kernidee, vorm, kanaal, volgende stap, status. Vul hem volgens de piramide: per kernidee één kernstuk, drie tot vijf afgeleiden, een handvol fragmenten. Kernstukken in week één en twee; week vier lichter, daar zit het meetmoment.",
        "Elke rij verwijst naar een pijler, gebruikt het stemprofiel, loopt door de workflow en wordt gemaakt met een sjabloon. Kun je een rij niet invullen, dan gaat hij eruit.",
      ],
      callout: { title: "De verleiding van een volle kalender", body: "Dertig rijen voelt als een plan. Maar elke rij kost in de workflow minimaal een half uur van iemand, en een kalender die niet gehaald wordt, is in maand twee een kalender die niemand meer opent. Begin met twaalf tot vijftien rijen." },
      state: { kalender: "ok" },
      highlight: ["kalender"],
      metrics: [{ id: "tijd", label: "Tijd", value: "15 minuten" }],
    },
    {
      id: "workflow-sjablonen",
      title: "Stap 4 en 5: workflow en sjablonen",
      badge: "techniek",
      body: [
        "De zeven stappen op één pagina, met per stap naam of tijdslot, tijdplafond en controlevraag. Plus één regel: wat er gebeurt als een stap niet gehaald wordt. \"Review niet gedaan: stuk wordt niet gepubliceerd, schuift een week.\" Dat voorkomt dat de controle vervalt zodra het druk wordt.",
        "Zet de sjablonen als kopieerbare blokken bij elkaar: briefing, outline-prompt, redactiechecklist, beeldbriefing, videoscript en hergebruikmatrix. Vul de vaste delen in, zodat per stuk alleen het wisselende overblijft.",
      ],
      flow: [{ from: "workflow", to: "kalender", kind: "dependency", tone: "data" }, { from: "sjablonen", to: "kalender", kind: "dependency", tone: "data" }],
      state: { workflow: "ok", sjablonen: "ok" },
      metrics: [{ id: "tijd", label: "Tijd", value: "22 minuten" }],
    },
    {
      id: "testweek",
      title: "Testen door het te laten draaien",
      badge: "techniek",
      body: [
        "Een systeem test je door het te laten draaien, niet door het na te lezen. Dag 1: brief en concept binnen het tijdplafond. Dag 3: de review, met de tijd erbij. Dag 4 of 5: publiceren volgens de kalender en de eerste twee afgeleiden.",
        "Einde week 1: welke stap voelde als wrijving? Dat is wat je in de engine aanpast. Niet de hele engine, die ene stap.",
      ],
      flow: [["kalender", "testweek", "event"]],
      state: { testweek: "ok", workflow: "warn" },
      highlight: ["workflow"],
    },
    {
      id: "studio-noord",
      title: "Studio Noord: maand één",
      badge: "voorbeeld",
      body: [
        "Vier pijlers, drie kernideeën, veertien rijen in de kalender. Sam schrijft de briefs en doet de review; een collega stuurt de concepten aan en publiceert, zodat de review nooit bij de briefschrijver ligt.",
        "Eén kernstuk haalde zijn datum niet omdat het interview werd verzet; het schoof een week en de afgeleiden schoven mee. Dat was de regel voor overslaan in werking, en het systeem bleef overeind. Maand twee kreeg vijftien rijen.",
      ],
      flow: [["kalender", "testweek", "event"]],
      state: { workflow: "ok", kalender: "ok" },
      highlight: ["workflow"],
      metrics: [
        { id: "rijen", label: "Rijen", value: "14, dan 15" },
        { id: "pijlers", label: "Pijlers", value: "4" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Na de testweek blijkt de review elke keer ruim over zijn tijdplafond te gaan. Wat pas je aan?"],
      choice: {
        prompt: "Eén stap schuurt. Wat doe je?",
        options: [
          { id: "een-stap", label: "Alleen die stap: kijk naar de brief en het profiel", correct: true, note: "Meer dan het plafond? Kijk naar de brief en het profiel. Test het systeem door het te laten draaien en pas per maand één stap aan, niet het geheel.", state: { stem: "busy", sjablonen: "busy", workflow: "ok" }, highlight: ["stem", "sjablonen"] },
          { id: "alles", label: "De hele engine opnieuw opzetten voor maand twee", correct: false, note: "Niet de hele engine, die ene stap. Na elke maand komt er één nieuwe versie, een paar regels rijker; na een half jaar zie je in het verschil wat je hebt geleerd.", state: { kalender: "warn", testweek: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["De 30-Day Content Engine is vijf onderdelen op één plek: pijlers, stemprofiel met stijlgids, kalender, workflow, sjablonen. Begin met twaalf tot vijftien rijen in de kalender; een kalender die gehaald wordt, wordt in maand twee groter. Leg vast wat er gebeurt als een stap wordt overgeslagen, want druk wordt het. Test het systeem door het te laten draaien en pas per maand één stap aan, niet het geheel."],
      flow: "all",
      state: { pijlers: "ok", kalender: "ok", stem: "ok", workflow: "ok", sjablonen: "ok", testweek: "ok" },
    },
  ],
});
