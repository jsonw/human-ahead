import { buildScene } from "./patterns";

/** Scènes voor cursus 04 · AI Marketing. Eén per module. */

export const vierVragenScene = buildScene({
  id: "markt-doelgroep-probleem-aanbod",
  title: "Markt, doelgroep, probleem, aanbod",
  outcomes: ["De vier vragen die vóór elke campagne beantwoord moeten zijn, in vaste volgorde.", "Hoe AI je helpt ze scherper te krijgen: als sparringpartner, niet als auteur.", "Waarom een campagne zonder deze vier klinkt als iedereen."],
  objects: [
    { id: "markt", kind: "org", label: "Markt", sub: "kleine aannemers in de Randstad" },
    { id: "doelgroep", kind: "customer", label: "Doelgroep", sub: "de eigenaar die zelf offertes schrijft" },
    { id: "probleem", kind: "caller", label: "Probleem", sub: "\"ik typ elke avond offertes\"" },
    { id: "aanbod", kind: "output", label: "Aanbod", sub: "offertes in 20 minuten" },
    { id: "ai", kind: "assistant", label: "AI", sub: "vragen, varianten, rollenspel" },
    { id: "campagne", kind: "canvas", label: "Campagne" },
  ],
  perRow: 3,
  steps: [
    { id: "volgorde", title: "Vier vragen, in deze volgorde", badge: "idee", body: ["Markt, doelgroep, probleem, aanbod. Elk antwoord bepaalt het volgende. Niet \"de bouw\" maar \"kleine aannemers in de Randstad die moeite hebben personeel te vinden\"."], show: ["markt", "doelgroep", "probleem", "aanbod"], flow: [{ from: "markt", to: "doelgroep", tone: "data", kind: "arrow" }, { from: "doelgroep", to: "probleem", tone: "data", kind: "arrow" }, { from: "probleem", to: "aanbod", tone: "data", kind: "arrow" }] },
    { id: "woorden", title: "Het probleem in de woorden van de klant", badge: "techniek", body: ["Niet jouw oplossing, hun pijn: \"ik ben elke avond offertes aan het typen en verlies klussen omdat ik te laat ben.\" Gebruik de letterlijke woorden van klanten."], highlight: ["probleem"], state: { probleem: "ok" } },
    { id: "ai", title: "AI als sparringpartner, niet als auteur", badge: "techniek", body: ["Laat AI doorvragen op elke vaag antwoord, tien varianten maken van de doelgroepomschrijving, de klant spelen in een rollenspel. De antwoorden blijven van jou."], flow: [{ from: "doelgroep", to: "ai", tone: "data", kind: "exchange" }, { from: "ai", to: "doelgroep", tone: "response", kind: "exchange" }], state: { ai: "ok" } },
    { id: "vaag", title: "Vaag in, vaag uit", badge: "probleem", body: ["Een campagne zonder scherpe vier klinkt als iedereen. Dat ligt niet aan het model, maar aan de vragen die niet beantwoord waren."], flow: [["aanbod", "campagne", "response"]], state: { campagne: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["\"Wij helpen ondernemers met AI.\" Welke vraag is hier niet beantwoord?"],
      choice: {
        prompt: "Wat ontbreekt?",
        options: [
          { id: "alle", label: "Doelgroep, probleem én aanbod zijn vaag", correct: true, note: "\"Ondernemers\" is geen doelgroep, \"helpen\" is geen probleem, \"met AI\" is geen aanbod.", state: { campagne: "error" } },
          { id: "markt", label: "Alleen de markt", correct: false, note: "De markt is ook vaag, maar de zin faalt op drie van de vier vragen tegelijk.", highlight: ["markt"] },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Markt, doelgroep, probleem, aanbod, in die volgorde en in klanttaal. AI stelt vragen en maakt varianten; de antwoorden zijn van jou."], flow: "all", state: { campagne: "ok" } },
  ],
});

export const reviewMiningScene = buildScene({
  id: "review-mining",
  title: "Review mining: classificeren, tellen, lezen",
  outcomes: ["Honderden reviews en een handvol interviews terugbrengen tot thema's, pijnpunten en letterlijke taal.", "Waarom \"vat samen\" de verkeerde eerste opdracht is en \"classificeer\" de juiste.", "De letterlijke klantzin is het product."],
  objects: [
    { id: "reviews", kind: "doc-stack", label: "Reviews", sub: "honderden, kort en eenzijdig" },
    { id: "interviews", kind: "voice", label: "Interviews", sub: "tien, lang en genuanceerd" },
    { id: "classificeer", kind: "classifier", label: "Classificeren", sub: "thema + lading per uiting" },
    { id: "tellen", kind: "report", label: "Tellen", sub: "welk thema hoe vaak" },
    { id: "lezen", kind: "owner", label: "Lezen per thema", sub: "met de letterlijke zinnen" },
    { id: "citaat", kind: "prompt", label: "Klantzin", sub: "gecontroleerd tegen de bron" },
  ],
  perRow: 3,
  steps: [
    { id: "middelen", title: "Samenvatten middelt uit", badge: "probleem", body: ["Marketing leeft van het specifieke: de ene klacht die twintig mensen in bijna dezelfde woorden noemen. \"Vat samen\" veegt dat glad. Daarom draai je de volgorde om."], show: ["reviews", "interviews"] },
    { id: "classificeer", title: "Eerst classificeren", badge: "techniek", body: ["Elke uiting krijgt een thema en een lading. Bij interviews eerst per gesprek de uitspraken eruit halen; een klant zegt in een half uur drie dingen die elkaar tegenspreken."], flow: [["reviews", "classificeer", "data"], ["interviews", "classificeer", "data"]], state: { classificeer: "busy" } },
    { id: "tellen", title: "Dan tellen", badge: "techniek", body: ["Welke thema's komen hoe vaak voor? Kleine, felle thema's zijn vaak de pijnpunten waar je campagne op rust."], flow: [["classificeer", "tellen", "data"]], state: { classificeer: "ok", tellen: "ok" } },
    { id: "lezen", title: "Dan pas lezen, per thema", badge: "techniek", body: ["Met de letterlijke zinnen erbij. De zin die een klant gebruikte waar jij nooit op zou komen, is het product. Controleer citaten tegen de bron."], flow: [["tellen", "lezen", "response"], ["lezen", "citaat", "ok"]], state: { citaat: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je plakt 300 reviews in de assistent. Wat is de eerste opdracht?"],
      choice: {
        prompt: "Wat vraag je eerst?",
        options: [
          { id: "classificeer", label: "\"Geef elke review een thema en een lading\"", correct: true, note: "Classificeren bewaart het specifieke; daarna kun je tellen en gericht lezen.", highlight: ["classificeer"] },
          { id: "samenvat", label: "\"Vat samen wat klanten vinden\"", correct: false, note: "Dat levert een gemiddelde op. Het gemiddelde is precies wat je concurrent ook heeft.", state: { classificeer: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Classificeren, tellen, per thema lezen, dan pas samenvatten. Je beste marketingmateriaal is wat klanten al over je zeggen."], flow: "all", state: { citaat: "ok" } },
  ],
});

export const boodschaphierarchieScene = buildScene({
  id: "boodschaphierarchie",
  title: "Eén belofte, drie onderbouwingen, bewijs",
  outcomes: ["Wat een boodschaphiërarchie is.", "Hoe AI twintig varianten maakt en jij er met je onderzoek één kiest.", "Geen bewijs is geen onderbouwing."],
  objects: [
    { id: "pijn", kind: "caller", label: "Grootste pijnpunt", sub: "uit je onderzoek" },
    { id: "belofte", kind: "prompt", label: "Hoofdbelofte", sub: "één zin, zonder \"en\"" },
    { id: "o1", kind: "document", label: "Onderbouwing 1" },
    { id: "o2", kind: "document", label: "Onderbouwing 2" },
    { id: "o3", kind: "document", label: "Onderbouwing 3" },
    { id: "bewijs", kind: "report", label: "Bewijs", sub: "controleerbaar · eigen cijfer" },
    { id: "ai", kind: "assistant", label: "AI", sub: "twintig varianten" },
  ],
  perRow: 4,
  steps: [
    { id: "belofte", title: "De hoofdbelofte komt uit het pijnpunt", badge: "idee", body: ["Niet wat je doet (\"wij ontwerpen kantoren\") maar wat de klant daarna heeft (\"een kantoor dat past bij hoe je nu werkt, zonder verrassingen op de factuur\"). Eén zin. Staat er een \"en\" in, dan zijn het twee beloftes."], flow: [["pijn", "belofte", "data"]], state: { belofte: "ok" } },
    { id: "drie", title: "Drie onderbouwingen", badge: "techniek", body: ["De redenen waarom de klant de belofte kan geloven, elk liefst aan een ander pijnpunt gehaakt. Drie is het maximum dat iemand onthoudt; twee mag ook."], flow: [{ from: "belofte", to: "o1", tone: "data", kind: "dependency" }, { from: "belofte", to: "o2", tone: "data", kind: "dependency" }, { from: "belofte", to: "o3", tone: "data", kind: "dependency" }] },
    { id: "bewijs", title: "Bewijs: het schaarse onderdeel", badge: "probleem", body: ["Een onderbouwing zonder bewijs is een bewering, en die doet je concurrent ook. Van sterk naar zwak: iets dat de klant kan controleren, een cijfer uit je administratie, een klantcitaat, een voorbeeldproject."], flow: [{ from: "bewijs", to: "o1", tone: "ok", kind: "dependency" }, { from: "bewijs", to: "o2", tone: "ok", kind: "dependency" }], state: { o1: "ok", o2: "ok", o3: "error" } },
    { id: "ai", title: "AI maakt twintig varianten; jij kiest", badge: "techniek", body: ["Laat het model twintig formuleringen van de belofte maken. Kies met de klantcitaten ernaast, niet met je smaak."], flow: [["belofte", "ai", "data"], ["ai", "belofte", "response"]], state: { ai: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Onderbouwing drie heeft geen bewijs. Wat doe je?"],
      choice: {
        prompt: "Wat is de regel?",
        options: [
          { id: "maak", label: "Maak het bewijs, of schrap de regel", correct: true, note: "Zonder bewijs is het een bewering. Meet het cijfer, vraag het citaat, of laat de onderbouwing weg.", state: { o3: "warn" } },
          { id: "laat", label: "Laten staan, het klinkt goed", correct: false, note: "Klinkt goed is wat elke concurrent ook heeft. Bewijs is het verschil.", state: { o3: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Eén hoofdbelofte in klanttaal, drie onderbouwingen, bewijs per onderbouwing. Alles wat je maakt, komt hieruit."], flow: "all", state: { o3: "ok" } },
  ],
});

export const groteIdeeScene = buildScene({
  id: "grote-idee-kanaalplan",
  title: "Eén idee, meerdere vormen",
  outcomes: ["Wat een campagne-idee is, en waarom \"warmtepompen promoten\" er geen is.", "Tien ideeën uit AI, één gekozen met je onderzoek.", "Per kanaal een rol, een deel van de boodschap en een actie."],
  objects: [
    { id: "bezwaar", kind: "caller", label: "Grootste bezwaar", sub: "\"wordt het wel warm genoeg?\"" },
    { id: "idee", kind: "canvas", label: "Het idee", sub: "\"wat de thermostaat aangaf in februari\"" },
    { id: "landing", kind: "browser", label: "Landingspagina", sub: "rol: overtuigen" },
    { id: "mail", kind: "email", label: "Nieuwsbrief", sub: "rol: herinneren" },
    { id: "social", kind: "image", label: "Advertentie", sub: "rol: aandacht" },
    { id: "briefing", kind: "prompt", label: "Eén briefing", sub: "de enige input" },
  ],
  perRow: 3,
  steps: [
    { id: "hoek", title: "Een idee is een hoek, geen onderwerp", badge: "idee", body: ["\"Warmtepompen\" is een onderwerp, \"meer aanvragen\" is een doel. \"Wat de thermostaat aangaf in februari\" is een idee: het beantwoordt het grootste bezwaar en je kunt het laten zien."], flow: [["bezwaar", "idee", "data"]], state: { idee: "ok" } },
    { id: "toets", title: "Drie toetsen", badge: "techniek", body: ["Hangt het aan je onderzoek? Kun je het laten zien? Kun je het dertig dagen herhalen? Laat AI tien ideeën maken en kies er met je onderzoek één."], highlight: ["idee"] },
    { id: "kanaal", title: "Het kanaalplan: elk kanaal een rol", badge: "techniek", body: ["Niet elk kanaal doet alles. De advertentie trekt aandacht, de landingspagina overtuigt, de nieuwsbrief herinnert. Samen één campagne, geen vijf losse acties."], flow: [["idee", "social", "response"], ["idee", "landing", "response"], ["idee", "mail", "response"]] },
    { id: "briefing", title: "Eén briefing voor alle uitingen", badge: "voorbeeld", body: ["Het idee, de boodschaphiërarchie, het kanaalplan en het stemprofiel in één briefing. Elke uiting die daaruit komt, is familie van de andere."], flow: [["briefing", "idee", "data"]], state: { briefing: "ok", landing: "ok", mail: "ok", social: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["\"Wij gaan onze warmtepompen promoten.\" Is dit een idee?"],
      choice: {
        prompt: "Idee of niet?",
        options: [
          { id: "nee", label: "Nee: een onderwerp zonder hoek", correct: true, note: "Je kunt er geen landingspagina, mail en advertentie uit maken die duidelijk familie zijn.", state: { idee: "warn" } },
          { id: "ja", label: "Ja, het zegt wat we doen", correct: false, note: "Wat je doet is geen idee. Een idee komt uit het grootste pijnpunt of bezwaar en is te laten zien.", state: { idee: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Eén idee uit je grootste pijnpunt of bezwaar, getoetst op onderzoek, zichtbaarheid en herhaalbaarheid. Elk kanaal een rol; één briefing als input."], flow: "all", state: { idee: "ok" } },
  ],
});

export const personalisatieScene = buildScene({
  id: "gepaste-personalisatie",
  title: "Personaliseren op gedrag, niet op wie iemand is",
  outcomes: ["Het verschil tussen gedrag en context versus persoonskenmerken.", "Waar de grens ligt tussen behulpzaam en opdringerig.", "Drie tot vijf segmenten, één regel per segment, uitlegbaar in één zin."],
  objects: [
    { id: "klant", kind: "customer", label: "Klant" },
    { id: "gedrag", kind: "report", label: "Gedrag en context", sub: "wat hij bij jou deed" },
    { id: "kenmerk", kind: "vault", label: "Persoonskenmerken", sub: "wie hij lijkt te zijn" },
    { id: "regel", kind: "decision", label: "Regel per segment", sub: "uitlegbaar in één zin" },
    { id: "bericht", kind: "email", label: "Bericht" },
    { id: "niet", kind: "guardrail", label: "Niet-lijst", sub: "wat je bewust niet gebruikt" },
  ],
  perRow: 3,
  steps: [
    { id: "twee", title: "Twee soorten, twee gevoelens", badge: "idee", body: ["Op gedrag en context: hij bekeek de pagina over oude huizen, vroeg een berekening aan, is al klant. Dat gaf hij je door iets te doen; personalisatie daarop voelt als aandacht."], show: ["klant", "gedrag", "kenmerk"], flow: [["klant", "gedrag", "data"]], state: { gedrag: "ok" } },
    { id: "kenmerk", title: "Persoonskenmerken voelen als observatie", badge: "probleem", body: ["Leeftijd, gezinssituatie, inkomen, wat hij deelt. Informatie die hij niet voor jou bedoelde. Ook als je het goed raadt. Juist als je het goed raadt."], flow: [["klant", "kenmerk", "error"]], state: { kenmerk: "error" } },
    { id: "regel", title: "Segmenten en regels", badge: "techniek", body: ["Drie tot vijf segmenten op gedrag en fase, één regel per segment: \"wie een berekening aanvroeg en niet reageerde, krijgt na een week het verhaal van een vergelijkbare klant.\" AI helpt segmenten en regels bedenken, zonder over klanten te speculeren."], flow: [["gedrag", "regel", "data"], ["regel", "bericht", "response"]], state: { regel: "ok", bericht: "ok" } },
    { id: "grens", title: "De griezeltoets gaat vóór de juridische check", badge: "techniek", body: ["Zou de klant het ongemakkelijk vinden als hij wist waarop je dit baseerde? Dan niet. Leg vast wat je bewust niet gebruikt; die lijst hoort bij je regels."], flow: [{ from: "kenmerk", to: "niet", tone: "data", kind: "dependency" }], state: { niet: "ok", kenmerk: "waiting" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je kunt uit de woonwijk afleiden wat iemand verdient en je aanbod daarop aanpassen. Doen?"],
      choice: {
        prompt: "Wat kies je?",
        options: [
          { id: "nee", label: "Nee: afgeleid persoonskenmerk, op de niet-lijst", correct: true, note: "Niet iets wat de klant jou gaf. Het voelt als observatie, en dat is een geldige toets.", highlight: ["niet"] },
          { id: "ja", label: "Ja, als het juridisch mag", correct: false, note: "Juridisch is de tweede check. De eerste is: zou de klant dit prettig vinden als hij het wist?", state: { bericht: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Personaliseer op wat de klant bij jou deed. Drie tot vijf segmenten, één regel per segment, uitlegbaar in één zin. Het griezelgevoel is een geldige toets."], flow: [["klant", "gedrag", "data"], ["gedrag", "regel", "data"], ["regel", "bericht", "ok"]], state: { bericht: "ok" } },
  ],
});

export const nulmetingScene = buildScene({
  id: "doel-nulmeting-conversie",
  title: "Doel, nulmeting, primaire conversie",
  outcomes: ["Waarom een campagne zonder nulmeting niet te beoordelen is.", "Eén primaire conversie; al het andere is context.", "Een meetplan van één pagina dat je vóór de start invult."],
  objects: [
    { id: "doel", kind: "prompt", label: "Doel", sub: "\"twaalf aanvragen in dertig dagen\"" },
    { id: "nul", kind: "report", label: "Nulmeting", sub: "hoe staat het nú" },
    { id: "campagne", kind: "canvas", label: "Campagne" },
    { id: "signaal", kind: "csat", label: "Signalen", sub: "likes, bereik, opens" },
    { id: "conversie", kind: "approval", label: "Primaire conversie", sub: "de ene handeling die telt" },
    { id: "oordeel", kind: "decision", label: "Oordeel", sub: "werkte het?" },
  ],
  perRow: 3,
  steps: [
    { id: "doel", title: "Een doel is een telbare uitkomst", badge: "idee", body: ["Niet \"meer bekendheid\" maar \"twaalf aanvragen voor een berekening\". Een uitkomst in de echte wereld: een aanvraag, een gesprek, een bestelling. Likes, bereik en opens zijn signalen onderweg, en ze liegen makkelijk."], show: ["doel", "signaal", "conversie"], state: { doel: "ok" } },
    { id: "nul", title: "Nulmeting: saai, een uur werk, onmisbaar", badge: "techniek", body: ["Hoeveel aanvragen kwamen er de afgelopen drie maanden per maand, uit welke bron? Zonder dat kun je achteraf niet zeggen wat de campagne toevoegde."], flow: [["nul", "oordeel", "data"]], state: { nul: "ok" } },
    { id: "conversie", title: "Eén primaire conversie", badge: "techniek", body: ["De ene handeling die je telt als \"het werkte\": het formulier, de aanvraag, de afspraak. Alles ervoor (klik, bezoek, open) is tussenstap; alles erna (omzet) volg je ook, maar komt te laat om op te sturen."], flow: [["campagne", "signaal", "event"], ["campagne", "conversie", "ok"], ["conversie", "oordeel", "data"]], state: { conversie: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Post A: vierhonderd likes, nul aanvragen. Post B: twaalf likes, drie aanvragen. Welke is geslaagd?"],
      choice: {
        prompt: "Welke post werkte?",
        options: [
          { id: "b", label: "Post B", correct: true, note: "Drie aanvragen is de primaire conversie. Likes zijn een signaal dat makkelijk liegt.", state: { conversie: "ok", signaal: "waiting" } },
          { id: "a", label: "Post A", correct: false, note: "Als je dat niet vooraf vastlegt, kies je achteraf het cijfer dat er het beste uitziet. Dat is troosten, niet leren.", state: { signaal: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Doel als telbare uitkomst over dertig dagen, nulmeting vóór je iets doet, één primaire conversie. Leg het vast op één pagina vóór de start."], flow: "all", state: { oordeel: "ok" } },
  ],
});
