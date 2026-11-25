import { buildScene } from "./patterns";

/**
 * Visual-first-standaard: vier representatieve tekstlessen die als scène
 * openen. De tekst van de les blijft als "Verdieping" onder de laatste stap.
 *
 * Elke scène volgt dezelfde opbouw: wat je gaat zien, de objecten komen
 * binnen, twee of drie techniekstappen met één idee elk, het proces met
 * stromen die hun betekenis dragen (stroom, richting, uitwisseling, hoort
 * bij), één check met twee keuzes, samenvatting met alle stromen tegelijk.
 * Elke zin in `body` komt uit de les; het bedrijfsvoorbeeld zit in de
 * `sub`-labels en de callouts.
 */

/** Cursus 01 · Waarom AI geen database of zoekmachine is. */
export const opzoekenVersusVoorspellenScene = buildScene({
  id: "opzoeken-versus-voorspellen",
  title: "Opzoeken versus voorspellen",
  objective: "Drie gereedschappen voor één vraag: wat een database, een zoekmachine en een taalmodel teruggeven, en waarom het model nooit zwijgt.",
  outcomes: ["Het verschil tussen opzoeken (database, zoekmachine) en voorspellen (taalmodel).", "Waarom een model bijna nooit 'dat weet ik niet' zegt.", "Hoe je dat verschil gebruikt om te bepalen welke tool je voor welke vraag pakt."],
  objects: [
    { id: "ondernemer", kind: "owner", label: "Ondernemer", sub: "vraagt het nummer van Jansen" },
    { id: "database", kind: "database", label: "Database", sub: "bewaart: exact, of niets" },
    { id: "zoekmachine", kind: "retrieval", label: "Zoekmachine", sub: "vindt, wijst naar bronnen" },
    { id: "model", kind: "ai-model", label: "Taalmodel", sub: "voorspelt het vervolg" },
    { id: "bron", kind: "document", label: "Bron", sub: "de lijst van de toezichthouder" },
    { id: "antwoord", kind: "output", label: "Antwoord", sub: "klinkt altijd even zeker" },
    { id: "verzonnen", kind: "warning", label: "Verzonnen", sub: "past, maar bestaat niet" },
  ],
  perRow: 4,
  steps: [
    {
      id: "drie",
      title: "Drie dingen die op elkaar lijken",
      badge: "idee",
      body: ["Drie dingen die op elkaar lijken en totaal verschillend werken. Een database bewaart, een zoekmachine vindt, een taalmodel voorspelt. Je stelt alle drie dezelfde vraag en kijkt wat er terugkomt."],
      show: ["ondernemer", "database", "zoekmachine", "model"],
    },
    {
      id: "database",
      title: "Een database bewaart",
      badge: "techniek",
      body: ["Een database bewaart. Je vraagt het telefoonnummer van klant Jansen, en je krijgt het nummer dat iemand ooit heeft ingevoerd. Staat het er niet, dan krijg je niets. Een database verzint nooit, maar weet ook alleen wat erin is gezet."],
      flow: [["ondernemer", "database", "request"], ["database", "ondernemer", "data"]],
      state: { database: "ok" },
    },
    {
      id: "zoekmachine",
      title: "Een zoekmachine vindt",
      badge: "techniek",
      body: ["Een zoekmachine vindt. Je typt 'loodgieter Amersfoort' en krijgt pagina's die iemand anders heeft geschreven, gerangschikt op relevantie. De zoekmachine beweert niets zelf; hij wijst naar bronnen."],
      flow: [["ondernemer", "zoekmachine", "request"], { from: "zoekmachine", to: "bron", kind: "arrow", tone: "response" }],
      state: { zoekmachine: "ok", bron: "ok" },
    },
    {
      id: "model",
      title: "Een taalmodel voorspelt",
      badge: "probleem",
      body: [
        "Een taalmodel voorspelt. Je vraagt het telefoonnummer van Jansen Techniek, en je krijgt een reeks cijfers die eruitziet als een Nederlands telefoonnummer. Het model heeft dat nummer nooit gezien. Het weet alleen hoe telefoonnummers eruitzien en produceert er een die past.",
        "Het laatste is geen storing. Het model kan niet anders. Voor elke vraag bestaat er een waarschijnlijkst vervolg, ook als er geen juist antwoord bestaat. 'Dat weet ik niet' is zelden het waarschijnlijkste vervolg, dus komt het zelden.",
      ],
      callout: { title: "Waarom het zo overtuigend klinkt", body: "De toon van een antwoord wordt ook voorspeld. Op een stellige vraag past een stellig antwoord. Het model klinkt dus even zeker bij een verzonnen nummer als bij een juiste hoofdstad. Zelfvertrouwen in de tekst zegt niets over juistheid." },
      flow: [["ondernemer", "model", "request"], ["model", "antwoord", "response"], { from: "antwoord", to: "verzonnen", kind: "dependency", tone: "error" }],
      state: { antwoord: "warn", verzonnen: "error" },
      dim: ["database", "zoekmachine"],
    },
    {
      id: "zoeken",
      title: "Een model dat een zoekmachine gebruikt",
      badge: "techniek",
      body: [
        "Bestaat het antwoord ergens als vastgelegd feit? Een nummer, een bedrag, een datum, een naam, een wetsartikel. Database of zoekmachine, of een model met die bron erbij. Gaat het om vorm, toon, structuur of variatie? Herschrijven, samenvatten, indelen, bedenken. Taalmodel.",
        "Moderne assistenten kunnen zoeken. ChatGPT Search, Perplexity en Copilot halen eerst webpagina's op en antwoorden dan op basis daarvan. Dat is een model dat een zoekmachine gebruikt: beter dan een model alleen, maar nog steeds een samenvatting van bronnen. Lees de bron als het ertoe doet.",
      ],
      flow: [["model", "zoekmachine", "request"], ["bron", "model", "data"], ["model", "antwoord", "response"]],
      state: { zoekmachine: "ok", bron: "ok", antwoord: "ok" },
      dim: ["verzonnen"],
    },
    {
      id: "voorbeeld",
      title: "Een feitvraag met een officiële bron",
      badge: "voorbeeld",
      body: [
        "Een webshop in sportvoeding wil weten of een nieuw ingrediënt in Nederland is toegestaan. De eigenaar vraagt het aan een assistent zonder zoekfunctie. Antwoord: 'Ja, dit ingrediënt is toegestaan onder de Europese Novel Food-verordening sinds 2019.' Klinkt goed. Is verzonnen: de verordening bestaat, het jaartal en de goedkeuring niet.",
        "Ze vraagt het opnieuw aan een assistent met zoekfunctie. Antwoord: samenvatting van drie webpagina's, met links. Beter, maar één van de drie bronnen is een blog van een leverancier. Ze pakt uiteindelijk de bron zelf: de openbare lijst van de toezichthouder. Vijf minuten. Zekerheid.",
      ],
      flow: [["ondernemer", "model", "request"], ["model", "antwoord", "response"], ["ondernemer", "bron", "request"], ["bron", "ondernemer", "data"]],
      state: { antwoord: "warn", bron: "ok", ondernemer: "ok" },
      highlight: ["bron"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je vraagt een model naar het btw-tarief op een specifiek product. Welk gereedschap had je moeten pakken?"],
      choice: {
        prompt: "Een feitvraag over een tarief. Waar begin je?",
        options: [
          { id: "bron", label: "Bij de bron (de Belastingdienst), of een assistent met die bron erbij", correct: true, note: "Het is een feitvraag met een officiële bron, en daar begin je. De assistent had wel kunnen helpen om die bron te vinden, of om de tekst daarna in gewone taal uit te leggen.", flow: [["ondernemer", "bron", "request"], ["bron", "ondernemer", "data"]], state: { bron: "ok" }, highlight: ["bron"] },
          { id: "model", label: "Bij het model alleen; het antwoord klinkt stellig genoeg", correct: false, note: "Voor elke vraag bestaat er een waarschijnlijkst vervolg, ook als er geen juist antwoord bestaat. Zelfvertrouwen in de tekst zegt niets over juistheid.", flow: [["ondernemer", "model", "request"], ["model", "antwoord", "response"]], state: { antwoord: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een database bewaart, een zoekmachine vindt, een taalmodel voorspelt. Een model verzint geen onzin uit kwade wil; het produceert het waarschijnlijkste vervolg, ook als er geen juist antwoord is. Feitvragen: begin bij de bron. Vormvragen: begin bij het model. Assistenten met zoekfunctie zijn beter, maar blijven samenvattingen. Lees de bron als het ertoe doet."],
      flow: "all",
      state: { database: "ok", zoekmachine: "ok", bron: "ok", model: "idle", antwoord: "ok" },
      dim: ["verzonnen"],
    },
  ],
  version: 2,
});

/** Cursus 03 · Organization, Article, Course en BreadcrumbList. */
export const schemaTypesInDePraktijkScene = buildScene({
  id: "schema-types-in-de-praktijk",
  title: "Vier schema-types, één entiteit",
  objective: "Welk type op welke pagina hoort, hoe ze via één @id naar elkaar verwijzen, en wat een crawler daardoor zeker weet.",
  outcomes: ["De vier schema-types die bijna elk bedrijf nodig heeft, en op welke pagina's ze horen.", "Per type: de velden die ertoe doen, en de velden die je weglaat als je ze niet zeker weet.", "Hoe de vier samenhangen, zodat ze samen één entiteit beschrijven in plaats van vier losse blokjes."],
  objects: [
    { id: "org", kind: "org", label: "Organization", sub: "Van Dijk Installatie, vast @id" },
    { id: "article", kind: "article", label: "Article", sub: "headline, datum, author, publisher" },
    { id: "course", kind: "document", label: "Course", sub: "name, description, provider" },
    { id: "pad", kind: "workflow", label: "BreadcrumbList", sub: "Home, Warmtepompen, Oudere woningen" },
    { id: "auteur", kind: "employee", label: "Auteur", sub: "de monteur, met eigen pagina" },
    { id: "pagina", kind: "browser", label: "Pagina", sub: "wat de bezoeker ziet" },
    { id: "crawler", kind: "retrieval", label: "Crawler", sub: "leest de machinelaag" },
  ],
  perRow: 4,
  steps: [
    {
      id: "vier",
      title: "Vier types, vier vragen",
      badge: "idee",
      body: ["Organization: wie is dit? Article: wat is dit stuk, wie schreef het, wanneer? Course: wat is dit leeraanbod, van wie? BreadcrumbList: waar staat deze pagina in de site? Organization is de basis waar de andere drie naar verwijzen. Een principe dat voor alle vier geldt: verwijs naar elkaar met één identiteit."],
      show: ["org", "article", "course", "pad"],
    },
    {
      id: "organization",
      title: "Organization: op elke pagina, één @id",
      badge: "techniek",
      body: ["Hoort op elke pagina, meestal in de template zodat hij overal gelijk is. Dit is de machineversie van je entiteitskaart. Geef je organisatie een vast @id (een URL op je eigen domein, bijvoorbeeld je homepage met #organization erachter) en gebruik dat @id overal waar de organisatie als uitgever of aanbieder voorkomt. Zo worden vier blokken één samenhangende beschrijving."],
      callout: { title: "Wat je weglaat", body: "aggregateRating met je eigen reviews (Google ziet zelfbeoordelingen van een organisatie als zelfpromotie), foundingDate als je het niet zeker weet, en elke eigenschap die niet zichtbaar op de pagina staat." },
      flow: [{ from: "org", to: "pagina", kind: "dependency", tone: "data" }],
      state: { org: "ok" },
      highlight: ["org"],
    },
    {
      id: "article",
      title: "Article: een echte auteur, publisher via het @id",
      badge: "techniek",
      body: [
        "Hoort op elke pagina die een artikel, blogpost of kennisstuk is. Niet op dienstenpagina's: die zijn geen artikelen, en ze als zodanig markeren is onjuist. Velden die ertoe doen: headline, datePublished en dateModified, author (een Person met naam, en liefst een URL naar een auteurspagina), publisher (verwijzing naar je Organization via het @id), en image.",
        "De auteur is de belangrijkste regel voor deze cursus. Een artikel met een herkenbare, echte auteur die ook zichtbaar op de pagina staat, koppelt het bewijs (wie schrijft dit en waarom weet die het) aan de machinelaag. 'Redactie' als auteur zegt niets.",
      ],
      callout: { title: "Over de datum", body: "dateModified is de datum waarop de inhoud echt is gewijzigd. Een CMS dat deze datum bij elke opslag vernieuwt, maakt het veld waardeloos. Als het niet te sturen is, is een correcte datePublished zonder dateModified eerlijker dan een dateModified die niets betekent." },
      flow: [{ from: "auteur", to: "article", kind: "dependency", tone: "data" }, { from: "article", to: "org", kind: "arrow", tone: "data" }, { from: "article", to: "pagina", kind: "dependency", tone: "data" }],
      state: { article: "ok", auteur: "ok" },
    },
    {
      id: "course-pad",
      title: "Course en BreadcrumbList: alleen wat er echt is",
      badge: "techniek",
      body: [
        "Course: alleen als je echt een cursus, training of opleiding aanbiedt, met een eigen pagina per cursus. Een workshop van een middag telt; een adviesgesprek niet. Velden die ertoe doen: name, description, en provider (je Organization via het @id).",
        "BreadcrumbList hoort op elke pagina die een pad heeft in je site: Home, Diensten, Warmtepompen, Oudere woningen. Het beschrijft het pad dat de bezoeker ook zichtbaar ziet in de broodkruimels op de pagina. Het laatste item is de huidige pagina en heeft geen item-URL nodig. De namen zijn de zichtbare namen uit je navigatie, niet verzonnen zoekwoorden.",
      ],
      callout: { title: "Mira Coaching", body: "Mira biedt naast individuele coaching één groepstraject aan met een eigen pagina, vaste duur en vaste prijs. Dat is een Course. Haar losse coachingsgesprekken zijn dat niet; die blijven zonder Course-markup. Eén juist gemarkeerde cursus is meer waard dan vijf twijfelgevallen." },
      flow: [{ from: "course", to: "org", kind: "arrow", tone: "data" }, { from: "pad", to: "pagina", kind: "dependency", tone: "data" }],
      state: { course: "ok", pad: "ok", pagina: "ok" },
    },
    {
      id: "crawler",
      title: "Zo leest een crawler het",
      badge: "techniek",
      body: ["Samen vertellen ze een systeem wat het anders moet raden. De crawler leest de blokken op de pagina en volgt het @id: zo weet een systeem dat het artikel, de cursus en het pad bij hetzelfde bedrijf horen, in plaats van vier losse beschrijvingen die net van elkaar verschillen. Google toont dit pad vaak in de zoekresultaten in plaats van de URL, en het bevestigt de hiërarchie voor elk systeem dat je site in kaart brengt."],
      flow: [["crawler", "pagina", "request"], ["pagina", "crawler", "data"], { from: "crawler", to: "org", kind: "arrow", tone: "ok" }],
      state: { crawler: "ok", org: "ok" },
      highlight: ["org"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Van Dijk wil de dienstenpagina over warmtepompen als Article markeren, omdat er veel tekst op staat en het misschien een rijke weergave oplevert. Mag dat?"],
      choice: {
        prompt: "Een dienstenpagina als Article?",
        options: [
          { id: "nee", label: "Nee: een dienstenpagina is geen artikel", correct: true, note: "Markup moet beschrijven wat iets werkelijk is. Alles wat in het schema staat, staat ook zichtbaar op de pagina en is waar. Organization hoort er wel op; Article niet.", highlight: ["pagina"], state: { pagina: "ok" } },
          { id: "ja", label: "Ja: meer markup is meer kans op een rijke weergave", correct: false, note: "Het resultaat zou een machinelaag zijn die iets anders zegt dan het aanbod. Eén juist gemarkeerd type is meer waard dan vijf twijfelgevallen.", state: { article: "error", crawler: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vier types voor bijna elk bedrijf: Organization op elke pagina, Article op artikelen, Course alleen bij echt leeraanbod, BreadcrumbList op alles met een pad. Eén vast @id voor de organisatie, waar publisher en provider naar verwijzen. De auteur is echt, zichtbaar en gekoppeld aan een auteurspagina. Alles wat in het schema staat, staat ook zichtbaar op de pagina en is waar."],
      flow: "all",
      state: { org: "ok", article: "ok", course: "ok", pad: "ok", pagina: "ok", crawler: "ok" },
    },
  ],
  version: 2,
});

/** Cursus 01 · Multimodale AI. */
export const multimodaalVierIngangenScene = buildScene({
  id: "multimodaal-vier-ingangen",
  title: "Multimodaal: van wat naar wat?",
  objective: "Eén model met vier ingangen; de richting van de vertaling bepaalt het risico en wat je zelf controleert.",
  outcomes: ["Wat 'multimodaal' betekent en waarom het meer is dan plaatjes genereren.", "De vraag die elke multimodale toepassing samenvat: van wat naar wat?", "Waar beeld en geluid lezen in een klein bedrijf direct tijd oplevert, en waar je extra controleert."],
  objects: [
    { id: "tekst", kind: "prompt", label: "Tekst", sub: "de prompt die je typt" },
    { id: "beeld", kind: "image", label: "Beeld", sub: "foto van de installatie" },
    { id: "audio", kind: "voice", label: "Audio", sub: "dertig seconden ingesproken" },
    { id: "video", kind: "video", label: "Video", sub: "opname, instructie" },
    { id: "model", kind: "ai-model", label: "Eén model", sub: "leest de foto zelf" },
    { id: "resultaat", kind: "output", label: "Resultaat", sub: "conceptwerkbon in vast format" },
    { id: "monteur", kind: "employee", label: "Monteur", sub: "controleert het typenummer" },
  ],
  perRow: 4,
  steps: [
    {
      id: "een-model",
      title: "Eén model, meerdere soorten informatie",
      badge: "idee",
      body: ["Multimodaal betekent dat één model met meerdere soorten informatie werkt: tekst, beeld, audio, video en documenten met opmaak. Het hoeft niet eerst alles naar tekst te vertalen via een los programma; het leest de foto zelf."],
      show: ["tekst", "beeld", "audio", "video", "model"],
    },
    {
      id: "vertaling",
      title: "Van wat naar wat?",
      badge: "idee",
      body: ["De meest bruikbare manier om erover na te denken is de vraag: van wat naar wat? Elke toepassing is een vertaling van de ene vorm naar de andere. Benoem de vertaling: 'van foto van de installatie naar conceptwerkbon', 'van whiteboard-foto naar actielijst', 'van ingesproken bericht naar klantmail'."],
      flow: [["tekst", "model", "request"], ["beeld", "model", "data"], ["audio", "model", "data"], ["video", "model", "data"], ["model", "resultaat", "response"]],
      state: { model: "busy", resultaat: "ok" },
    },
    {
      id: "lezen",
      title: "Lezen: beeld en audio in",
      badge: "techniek",
      body: [
        "Beeld naar tekst: beschrijven wat er te zien is, handschrift en whiteboards uitwerken, tabellen uit screenshots halen. Kleine cijfers en serienummers worden soms verkeerd gelezen; onzekerheid wordt zelden gemeld. De grootste praktische winst voor bedrijven die op locatie werken.",
        "Audio naar tekst: inspreken in plaats van typen, gesprekken samenvatten, snel notities op locatie. Namen en vaktermen gaan mis; toestemming nodig bij opnemen van anderen. Sterk voor eigen notities; voorzichtig met gesprekken van anderen.",
      ],
      callout: { title: "Lezen is niet hetzelfde als meten", body: "Een model dat een foto van een meterstand 'leest', voorspelt welke cijfers er waarschijnlijk staan. Meestal klopt dat. Bij een vlekkerige foto, een ongewoon lettertype of een serienummer met veel tekens niet altijd. Alles wat exact moet zijn (standen, nummers, bedragen op een bon) controleer je tegen het origineel voordat het een administratie in gaat." },
      flow: [["beeld", "model", "data"], ["audio", "model", "data"], ["model", "resultaat", "response"]],
      state: { beeld: "ok", audio: "ok", resultaat: "warn" },
      dim: ["tekst", "video"],
    },
    {
      id: "maken",
      title: "Maken: tekst naar beeld",
      badge: "probleem",
      body: [
        "De richting bepaalt het risico. Beeld en audio lezen is een patroontaak op materiaal dat je zelf aanlevert. Dat is de veilige kant: het model hoeft niets te weten, alleen te verwerken wat het ziet. Beeld maken is iets nieuws produceren, en daar gelden andere vragen: klopt het met je merk, mag je het gebruiken, herkent een klant het als gegenereerd?",
        "Tekst naar beeld: snel een visueel idee, varianten om over te praten. Tekst in beeld gaat vaak fout, merkconsistentie is lastig, rechten en herkenbaarheid controleren. Voor conceptwerk; zelden voor het eindproduct.",
      ],
      flow: [["tekst", "model", "request"], { from: "model", to: "beeld", kind: "arrow", tone: "response" }],
      state: { tekst: "ok", beeld: "warn", audio: "idle", video: "idle" },
    },
    {
      id: "voorbeeld",
      title: "Foto plus spraak naar werkbon",
      badge: "voorbeeld",
      body: [
        "Een monteur van Van Dijk Installatie rondt een klus af en moet een werkbon invullen: wat is er gedaan, welke materialen, bijzonderheden. Nieuwe werkwijze: de monteur maakt twee foto's van de installatie en spreekt dertig seconden in. De assistent maakt daar een conceptwerkbon van in het vaste format van Van Dijk. De monteur leest hem na, corrigeert het typenummer van de ketel (dat las het model verkeerd van de foto) en verstuurt.",
        "Van wat naar wat: foto plus spraak naar gestructureerde werkbon. Richting: lezen. Exact onderdeel: het typenummer. Wie staat erop: niemand, de foto's tonen alleen de installatie.",
      ],
      flow: [["monteur", "beeld", "data"], ["monteur", "audio", "data"], ["beeld", "model", "data"], ["audio", "model", "data"], ["model", "resultaat", "response"], ["resultaat", "monteur", "response"]],
      state: { monteur: "ok", beeld: "ok", audio: "ok", resultaat: "ok" },
      highlight: ["monteur"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een monteur laat een foto van een meterstand uitlezen. Wat is de verplichte controlestap?"],
      choice: {
        prompt: "Het model heeft de stand gelezen. Wat nu?",
        options: [
          { id: "vergelijken", label: "De stand zelf vergelijken met de foto of het origineel", correct: true, note: "Het model voorspelt cijfers, het meet ze niet. Alles wat exact moet zijn (standen, nummers, bedragen) controleer je zelf voordat het een administratie in gaat.", highlight: ["monteur"], state: { monteur: "ok" } },
          { id: "niets", label: "Niets: lezen is laag risico, dus de stand klopt", correct: false, note: "Lezen is laag risico, maar niet hetzelfde als meten. Bij een vlekkerige foto, een ongewoon lettertype of een serienummer met veel tekens klopt het niet altijd.", state: { resultaat: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Multimodaal: één model dat tekst, beeld, audio en documenten leest en soms maakt. Elke toepassing is een vertaling: van wat naar wat? Lezen is laag risico, maken vraagt om merk- en rechtenvragen. Alles wat exact moet zijn (standen, nummers, bedragen) controleer je zelf. Foto's en opnames met mensen erop zijn persoonsgegevens; ga daar net zo mee om als met een klantdossier."],
      flow: "all",
      state: { tekst: "ok", beeld: "ok", audio: "ok", video: "ok", model: "idle", resultaat: "ok", monteur: "ok" },
    },
  ],
  version: 2,
});

/** Cursus 03 · Een nulmeting doen en vastleggen. */
export const nulmetingInVierStappenScene = buildScene({
  id: "nulmeting-in-vier-stappen",
  title: "Nulmeting in vier stappen",
  objective: "Zestig metingen onder vaste omstandigheden, elk vastgelegd met bewijs, zodat het getal over een jaar nog vergelijkbaar is.",
  outcomes: ["De meetopstelling die je een jaar lang gelijk houdt: twee assistenten, niet ingelogd, nieuw gesprek, geen locatie.", "Per meting vier dingen noteren: genoemd, geciteerd, concurrenten, notitie. Plus een schermafbeelding als bewijs.", "Waarom je drie keer per vraag meet en pas daarna kijkt wat het betekent."],
  objects: [
    { id: "protocol", kind: "document", label: "Meetprotocol", sub: "niet ingelogd, nieuw gesprek, geen locatie" },
    { id: "vragen", kind: "chunks", label: "Vragenset", sub: "tien vragen, letterlijk" },
    { id: "assistenten", kind: "assistant", label: "Twee assistenten", sub: "met zoekfunctie, een jaar dezelfde" },
    { id: "antwoord", kind: "output", label: "Antwoord", sub: "genoemd? geciteerd? wie nog meer?" },
    { id: "tool", kind: "spreadsheet", label: "AI Visibility", sub: "meting toevoegen per vraag" },
    { id: "bewijs", kind: "folder", label: "Schermafbeeldingen", sub: "datum in de bestandsnaam" },
    { id: "agenda", kind: "calendar", label: "Agenda", sub: "twee blokken van dertig minuten" },
  ],
  perRow: 4,
  steps: [
    {
      id: "zestig",
      title: "Zestig metingen",
      badge: "idee",
      body: ["Zestig metingen: tien vragen, elk drie keer gesteld in twee AI-assistenten met zoekfunctie, onder vaste omstandigheden. Per meting vastgelegd in AI Visibility: genoemd, geciteerd, welke concurrenten, en een notitie. Plus een map met schermafbeeldingen met datum, zodat een tweede persoon kan controleren wat je zag."],
      show: ["vragen", "assistenten", "tool", "bewijs"],
    },
    {
      id: "opstelling",
      title: "Stap 1: bepaal de meetopstelling",
      badge: "techniek",
      body: ["Kies twee assistenten met zoekfunctie. Welke twee maakt minder uit dan dat je ze een jaar lang dezelfde houdt; kies de twee die je klanten het vaakst noemen. Schrijf op: welke twee assistenten, en of je de zoekfunctie expliciet aanzet. Dat je niet ingelogd meet, of in een schoon account zonder geschiedenis, en dat elke vraag in een nieuw gesprek gaat. Dat je geen locatie deelt met de browser. De datum en het dagdeel. Dit is je meetprotocol."],
      flow: [{ from: "protocol", to: "assistenten", kind: "dependency", tone: "data" }],
      state: { protocol: "ok" },
      highlight: ["protocol"],
    },
    {
      id: "per-vraag",
      title: "Stap 2: het protocol per vraag",
      badge: "techniek",
      body: ["Per vraag, per assistent, drie keer: open een nieuw gesprek, plak de vraag letterlijk zoals hij in AI Visibility staat, wacht op het volledige antwoord. Lees het antwoord en noteer: genoemd (komt je bedrijfsnaam voor in het antwoord?), geciteerd (wordt je domein of een pagina als bron genoemd of gelinkt?), concurrenten (welke andere bedrijven worden genoemd, in volgorde), notitie (wat zegt het antwoord over jou, en klopt dat?)."],
      callout: { title: "Lees tot het einde", body: "Bronnen staan soms onderaan, soms als nummers in de tekst, soms alleen zichtbaar als je op een knop klikt. Een citatie die je over het hoofd ziet, is een meting die te laag uitvalt. Tel een vermelding alleen als het antwoord jou noemt op een vraag zonder je naam erin." },
      flow: [{ from: "vragen", to: "assistenten", tone: "request", count: 3 }, { from: "assistenten", to: "antwoord", tone: "response", count: 3 }],
      state: { assistenten: "busy", antwoord: "ok" },
    },
    {
      id: "vastleggen",
      title: "Stap 3: vastleggen, met bewijs",
      badge: "techniek",
      body: ["Leg elke meting direct vast in AI Visibility bij de bijbehorende vraag: meting toevoegen, genoemd aan of uit, geciteerd aan of uit, concurrenten gescheiden door komma's, notitie. Maak van elk antwoord een schermafbeelding met de datum in de bestandsnaam. Dat is je bewijs. Niet tussendoor nadenken over wat het betekent. Eerst meten, dan kijken. Wie tijdens het meten gaat interpreteren, gaat onbewust anders lezen bij de volgende meting."],
      callout: { title: "Geen scrapen, geen trucs", body: "Meet met de hand of via de officiële toegang van een dienst, binnen de voorwaarden. Geautomatiseerd antwoorden ophalen buiten die voorwaarden om is niet toegestaan en levert bovendien een andere meting op dan wat een klant ziet. Zestig handmatige metingen per maand is te doen; dat is het punt." },
      flow: [["antwoord", "tool", "data"], ["antwoord", "bewijs", "data"]],
      state: { assistenten: "idle", tool: "ok", bewijs: "ok" },
    },
    {
      id: "plannen",
      title: "Stap 4: plan de rest, dan een eerste blik",
      badge: "techniek",
      body: [
        "Zet twee blokken van dertig minuten in je agenda deze week, onder dezelfde omstandigheden als vandaag: zelfde assistenten, niet ingelogd, nieuw gesprek, geen locatie. Zeven vragen, 42 metingen. Doe ze niet over drie weken verspreid; een nulmeting hoort binnen één week te vallen.",
        "Kijk na de achttien metingen van vandaag naar drie dingen, en schrijf ze op zonder er iets aan te verbinden: welke concurrent komt in de meeste antwoorden voor? Wordt er iets over jou gezegd dat niet klopt? Welke pagina van jou is geciteerd, als er een is?",
      ],
      flow: [{ from: "protocol", to: "agenda", kind: "dependency", tone: "data" }, { from: "agenda", to: "vragen", kind: "arrow", tone: "event" }],
      state: { agenda: "ok" },
      highlight: ["tool"],
    },
    {
      id: "voorbeeld",
      title: "Van Dijk: zes metingen op één vraag",
      badge: "voorbeeld",
      body: ["Van Dijk mat de vraag 'welke installateur in Amersfoort plaatst warmtepompen in een jaren-80-woning?' zes keer. Genoemd: vier van zes. Geciteerd: twee van zes, beide keren de warmtepomppagina met de tabel. In de twee antwoorden zonder vermelding stonden drie regionale concurrenten, waarvan één die niet op de verwachtingslijst stond. Eén antwoord beschreef Van Dijk als 'cv-specialist', zonder warmtepompen te noemen. Dat ene zinnetje werd de eerste taak in module 8."],
      flow: [{ from: "vragen", to: "assistenten", tone: "request", count: 2 }, { from: "assistenten", to: "antwoord", tone: "response", count: 2 }, { from: "antwoord", to: "tool", tone: "data", count: 2 }],
      state: { antwoord: "warn", tool: "ok" },
      metrics: [
        { id: "genoemd", label: "Genoemd", value: "4 van 6" },
        { id: "geciteerd", label: "Geciteerd", value: "2 van 6" },
        { id: "concurrenten", label: "Concurrenten", value: "3, waarvan 1 onverwacht" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Bij de eerste herhaling word je genoemd, bij de tweede niet, en er staat een concurrent bij die er net niet stond. Wat noteer je?"],
      choice: {
        prompt: "Twee antwoorden die elkaar tegenspreken. Wat nu?",
        options: [
          { id: "beide", label: "Beide metingen zoals ze zijn; het aandeel over alle metingen is het getal", correct: true, note: "Dat is geen fout in je meting; dat is waarom je drie keer meet. Noteer elke keer wat je ziet, ook als het tegenstrijdig lijkt. Het aandeel over alle metingen is het getal, niet één van de drie.", flow: [["antwoord", "tool", "data"]], state: { tool: "ok" }, highlight: ["tool"] },
          { id: "gunstig", label: "Alleen de eerste; die was gunstig en de tweede lijkt een uitschieter", correct: false, note: "Wie tijdens het meten gaat interpreteren, gaat onbewust anders lezen bij de volgende meting. Eerst meten, dan kijken.", state: { tool: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vaste opstelling: twee assistenten, niet ingelogd, nieuw gesprek, geen locatie, zelfde week. Per meting vier dingen: genoemd, geciteerd, concurrenten, notitie. Plus een schermafbeelding. Drie keer per vraag, omdat antwoorden variëren. Het aandeel is het getal. Eerst meten, dan pas kijken. Onjuiste beweringen over jou zijn bevindingen, geen ergernissen."],
      flow: "all",
      state: { protocol: "ok", vragen: "ok", assistenten: "idle", antwoord: "ok", tool: "ok", bewijs: "ok", agenda: "ok" },
    },
  ],
  version: 2,
});
