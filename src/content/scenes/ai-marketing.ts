import { buildScene } from "./patterns";

/** Scènes voor cursus 04 · AI Marketing. Eén per module. */

export const vierVragenScene = buildScene({
  id: "markt-doelgroep-probleem-aanbod",
  title: "Markt, doelgroep, probleem, aanbod",
  outcomes: ["De vier vragen die vóór elke campagne beantwoord moeten zijn, in vaste volgorde.", "Hoe AI je helpt ze scherper te krijgen: als sparringpartner, niet als auteur.", "Waarom een campagne zonder deze vier klinkt als iedereen."],
  objects: [
    { id: "markt", kind: "org", label: "Markt", sub: "kleine aannemers in de Randstad", about: "Het afgebakende deel van de bouw waarin je werkt, smal genoeg om te kennen." },
    { id: "doelgroep", kind: "customer", label: "Doelgroep", sub: "de eigenaar die zelf offertes schrijft", about: "Wie binnen die markt het probleem voelt en zelf beslist." },
    { id: "probleem", kind: "caller", label: "Probleem", sub: "\"ik typ elke avond offertes\"", about: "De pijn van de doelgroep, opgeschreven in de woorden die klanten zelf gebruiken." },
    { id: "aanbod", kind: "output", label: "Aanbod", sub: "offertes in 20 minuten", about: "Wat je verkoopt als antwoord op dat probleem, zo concreet dat je het kunt beloven." },
    { id: "ai", kind: "assistant", label: "AI", sub: "vragen, varianten, rollenspel", about: "De sparringpartner die doorvraagt, varianten maakt en de klant speelt." },
    { id: "campagne", kind: "canvas", label: "Campagne", about: "Wat je naar buiten brengt; zo scherp als de vier antwoorden eronder." },
  ],
  perRow: 3,
  steps: [
    { id: "volgorde", title: "Vier vragen, in deze volgorde", badge: "idee", example: { kind: "table", title: "De vier vragen, vaag en scherp beantwoord", at: "markt", head: ["Vraag", "Vaag", "Scherp"], rows: [["Markt", "de bouw", "kleine aannemers in de Randstad"], ["Doelgroep", "aannemers", "de eigenaar die zelf offertes schrijft"], ["Probleem", "weinig tijd", "elke avond offertes typen, klussen kwijt door te laat te zijn"], ["Aanbod", "offertesoftware", "offertes in 20 minuten"]], takeaway: "Elk scherp antwoord maakt het volgende makkelijker in te vullen." }, body: ["Markt, doelgroep, probleem, aanbod. Elk antwoord bepaalt het volgende. Niet \"de bouw\" maar \"kleine aannemers in de Randstad die moeite hebben personeel te vinden\"."], show: ["markt", "doelgroep", "probleem", "aanbod"], flow: [{ from: "markt", to: "doelgroep", tone: "data", kind: "arrow" }, { from: "doelgroep", to: "probleem", tone: "data", kind: "arrow" }, { from: "probleem", to: "aanbod", tone: "data", kind: "arrow" }] },
    { id: "woorden", title: "Het probleem in de woorden van de klant", badge: "techniek", example: { kind: "compare", title: "Hetzelfde probleem, twee manieren om het op te schrijven", at: "probleem", a: { label: "In jouw woorden", tone: "weak", lines: ["Inefficiënt offerteproces", "Behoefte aan digitalisering"] }, b: { label: "In de woorden van de klant", tone: "strong", lines: ["Ik ben elke avond offertes aan het typen.", "Ik verlies klussen omdat ik te laat ben."] }, takeaway: "De klant herkent zichzelf in de rechterkant, niet in de linker." }, body: ["Niet jouw oplossing, hun pijn: \"ik ben elke avond offertes aan het typen en verlies klussen omdat ik te laat ben.\" Gebruik de letterlijke woorden van klanten."], highlight: ["probleem"], state: { probleem: "ok" } },
    { id: "ai", title: "AI als sparringpartner, niet als auteur", badge: "techniek", example: { kind: "chat", title: "AI vraagt door, jij antwoordt", at: "ai", messages: [{ who: "Jij", role: "user", text: "Mijn doelgroep is aannemers. Vraag door tot het scherp is." }, { who: "AI", role: "ai", text: "Hoeveel mensen hebben ze in dienst? En wie schrijft daar de offertes?" }, { who: "Jij", role: "user", text: "Twee tot tien man. De eigenaar doet het zelf, 's avonds." }, { who: "AI", role: "ai", text: "Dan is je doelgroep: de eigenaar van een klein aannemersbedrijf die zelf offertes schrijft. Klopt dat?" }], takeaway: "Elk antwoord in dit gesprek komt van jou. AI stelt alleen de vragen." }, body: ["Laat AI doorvragen op elke vaag antwoord, tien varianten maken van de doelgroepomschrijving, de klant spelen in een rollenspel. De antwoorden blijven van jou."], flow: [{ from: "doelgroep", to: "ai", tone: "data", kind: "exchange" }, { from: "ai", to: "doelgroep", tone: "response", kind: "exchange" }], state: { ai: "ok" } },
    { id: "vaag", title: "Vaag in, vaag uit", badge: "probleem", example: { kind: "doc", title: "Een advertentie zonder scherpe vier", at: "campagne", name: "Advertentietekst", lines: ["Slimmer werken met onze software", "Bespaar tijd en laat je bedrijf groeien", "Probeer het nu gratis"], note: "Elke offertetool zou deze tekst kunnen gebruiken.", takeaway: "Niets in deze tekst komt uit de vier antwoorden. Daarom klinkt het als iedereen." }, body: ["Een campagne zonder scherpe vier klinkt als iedereen. Dat ligt niet aan het model, maar aan de vragen die niet beantwoord waren."], flow: [["aanbod", "campagne", "response"]], state: { campagne: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "De zin die je beoordeelt", at: "campagne", name: "Homepage, bovenaan", lines: ["Wij helpen ondernemers met AI.", "Neem vandaag nog contact op."] },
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
    { id: "reviews", kind: "doc-stack", label: "Reviews", sub: "honderden, kort en eenzijdig", about: "Honderden korte, vaak eenzijdige uitingen van klanten op reviewsites." },
    { id: "interviews", kind: "voice", label: "Interviews", sub: "tien, lang en genuanceerd", about: "Tien lange gesprekken met klanten, met nuance en tegenspraak erin." },
    { id: "classificeer", kind: "classifier", label: "Classificeren", sub: "thema + lading per uiting", about: "De stap die elke uiting een thema en een lading geeft, zonder iets glad te strijken." },
    { id: "tellen", kind: "report", label: "Tellen", sub: "welk thema hoe vaak", about: "Het overzicht van hoe vaak elk thema voorkomt, zodat je ziet wat speelt." },
    { id: "lezen", kind: "owner", label: "Lezen per thema", sub: "met de letterlijke zinnen", about: "Jij leest per thema de letterlijke zinnen en vindt daar de taal van de klant." },
    { id: "citaat", kind: "prompt", label: "Klantzin", sub: "gecontroleerd tegen de bron", about: "De klantzin die je in je marketing gebruikt, nagekeken tegen de oorspronkelijke review." },
  ],
  perRow: 3,
  steps: [
    { id: "middelen", title: "Samenvatten middelt uit", badge: "probleem", example: { kind: "compare", title: "Wat 'vat samen' overhoudt van 300 reviews", at: "reviews", a: { label: "De samenvatting", tone: "weak", lines: ["Klanten zijn over het algemeen tevreden over de service en de kwaliteit."] }, b: { label: "Wat er ook in stond", tone: "strong", lines: ["'Na de installatie hoorde ik niemand meer.'", "'Ze kwamen drie keer terug voor hetzelfde geluid.'"] }, takeaway: "De samenvatting klopt, maar de klacht die steeds terugkomt is verdwenen." }, body: ["Marketing leeft van het specifieke: de ene klacht die twintig mensen in bijna dezelfde woorden noemen. \"Vat samen\" veegt dat glad. Daarom draai je de volgorde om."], show: ["reviews", "interviews"] },
    { id: "classificeer", title: "Eerst classificeren", badge: "techniek", example: { kind: "table", title: "Elke uiting een thema en een lading", at: "classificeer", head: ["Uiting", "Thema", "Lading"], rows: [["'Monteur was keurig op tijd'", "planning", "positief"], ["'Piept 's nachts, niemand belt terug'", "nazorg", "negatief"], ["'Prijs viel mee, uitleg was helder'", "prijs", "positief"], ["'Derde keer terug voor hetzelfde geluid'", "nazorg", "negatief"]], takeaway: "Niets wordt samengevoegd. Elke zin houdt zijn eigen label." }, body: ["Elke uiting krijgt een thema en een lading. Bij interviews eerst per gesprek de uitspraken eruit halen; een klant zegt in een half uur drie dingen die elkaar tegenspreken."], flow: [["reviews", "classificeer", "data"], ["interviews", "classificeer", "data"]], state: { classificeer: "busy" } },
    { id: "tellen", title: "Dan tellen", badge: "techniek", example: { kind: "table", title: "Hoe vaak komt elk thema voor?", at: "tellen", head: ["Thema", "Positief", "Negatief"], rows: [["Planning", "41", "6"], ["Prijs", "28", "9"], ["Nazorg", "3", "22"]], takeaway: "Nazorg is klein maar fel: bijna alleen negatief. Daar zit het pijnpunt." }, body: ["Welke thema's komen hoe vaak voor? Kleine, felle thema's zijn vaak de pijnpunten waar je campagne op rust."], flow: [["classificeer", "tellen", "data"]], state: { classificeer: "ok", tellen: "ok" } },
    { id: "lezen", title: "Dan pas lezen, per thema", badge: "techniek", example: { kind: "doc", title: "Het thema nazorg, letterlijk gelezen", at: "citaat", name: "Thema nazorg", lines: ["'Na de installatie hoorde ik niemand meer.'", "'Piept 's nachts, niemand belt terug.'", "'Ik wist niet wie ik moest bellen toen hij uitviel.'", "'Ze kwamen drie keer terug voor hetzelfde geluid.'"], highlight: [2], note: "Nagekeken tegen de oorspronkelijke review.", takeaway: "'Ik wist niet wie ik moest bellen' is een zin waar je zelf nooit op was gekomen." }, body: ["Met de letterlijke zinnen erbij. De zin die een klant gebruikte waar jij nooit op zou komen, is het product. Controleer citaten tegen de bron."], flow: [["tellen", "lezen", "response"], ["lezen", "citaat", "ok"]], state: { citaat: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "Wat je in de assistent plakt", at: "reviews", name: "reviews-export.csv", lines: ["300 reviews, van 2024 tot nu", "'Monteur was keurig op tijd.' (5 sterren)", "'Piept 's nachts, niemand belt terug.' (2 sterren)", "'Prijs viel mee.' (4 sterren)"] },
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
    { id: "pijn", kind: "caller", label: "Grootste pijnpunt", sub: "uit je onderzoek", about: "Het pijnpunt dat in je klantonderzoek het vaakst en het felst terugkwam." },
    { id: "belofte", kind: "prompt", label: "Hoofdbelofte", sub: "één zin, zonder \"en\"", about: "Wat de klant na afloop heeft, in één zin en in zijn eigen woorden." },
    { id: "o1", kind: "document", label: "Onderbouwing 1", about: "De eerste reden om de belofte te geloven: we kijken eerst hoe je nu werkt." },
    { id: "o2", kind: "document", label: "Onderbouwing 2", about: "De tweede reden: een vaste prijs per fase, tegen de angst voor meerkosten." },
    { id: "o3", kind: "document", label: "Onderbouwing 3", about: "De derde reden, die nog geen bewijs heeft en daardoor een bewering is." },
    { id: "bewijs", kind: "report", label: "Bewijs", sub: "controleerbaar · eigen cijfer", about: "Wat een onderbouwing geloofwaardig maakt: iets wat de klant kan nagaan, of een eigen cijfer." },
    { id: "ai", kind: "assistant", label: "AI", sub: "twintig varianten", about: "Maakt twintig formuleringen van de belofte; jij kiest met je onderzoek ernaast." },
  ],
  perRow: 4,
  steps: [
    { id: "belofte", title: "De hoofdbelofte komt uit het pijnpunt", badge: "idee", example: { kind: "compare", title: "Van wat je doet naar wat de klant daarna heeft", at: "belofte", a: { label: "Wat je doet", tone: "weak", lines: ["Wij ontwerpen kantoren."] }, b: { label: "Wat de klant daarna heeft", tone: "strong", lines: ["Een kantoor dat past bij hoe je nu werkt, zonder verrassingen op de factuur."] }, takeaway: "De rechterkant is het pijnpunt uit het onderzoek, omgedraaid tot een belofte." }, body: ["Niet wat je doet (\"wij ontwerpen kantoren\") maar wat de klant daarna heeft (\"een kantoor dat past bij hoe je nu werkt, zonder verrassingen op de factuur\"). Eén zin. Staat er een \"en\" in, dan zijn het twee beloftes."], flow: [["pijn", "belofte", "data"]], state: { belofte: "ok" } },
    { id: "drie", title: "Drie onderbouwingen", badge: "techniek", example: { kind: "list", title: "Drie onderbouwingen onder de belofte", at: "o1", numbered: true, items: [{ text: "We kijken eerst twee weken mee hoe jullie nu werken", note: "Haakt aan bij: 'het past niet bij ons'." }, { text: "Vaste prijs per fase, vooraf op papier", note: "Haakt aan bij: 'verrassingen op de factuur'." }, { text: "Eén aanspreekpunt van schets tot oplevering", note: "Haakt aan bij: 'niemand weet hoe het zit'." }], takeaway: "Elke onderbouwing hoort bij een ander pijnpunt, zodat ze elkaar niet herhalen." }, body: ["De redenen waarom de klant de belofte kan geloven, elk liefst aan een ander pijnpunt gehaakt. Drie is het maximum dat iemand onthoudt; twee mag ook."], flow: [{ from: "belofte", to: "o1", tone: "data", kind: "dependency" }, { from: "belofte", to: "o2", tone: "data", kind: "dependency" }, { from: "belofte", to: "o3", tone: "data", kind: "dependency" }] },
    { id: "bewijs", title: "Bewijs: het schaarse onderdeel", badge: "probleem", example: { kind: "table", title: "Bewijs per onderbouwing", at: "bewijs", head: ["Onderbouwing", "Bewijs", "Soort"], rows: [["Twee weken meekijken", "het meekijkverslag dat elke klant krijgt", "te controleren"], ["Vaste prijs per fase", "eindfactuur naast offerte, per project uit de administratie", "eigen cijfer"], ["Eén aanspreekpunt", "nog niets", "ontbreekt"]], takeaway: "De derde regel is een bewering. Zonder bewijs kan je concurrent hem ook opschrijven." }, body: ["Een onderbouwing zonder bewijs is een bewering, en die doet je concurrent ook. Van sterk naar zwak: iets dat de klant kan controleren, een cijfer uit je administratie, een klantcitaat, een voorbeeldproject."], flow: [{ from: "bewijs", to: "o1", tone: "ok", kind: "dependency" }, { from: "bewijs", to: "o2", tone: "ok", kind: "dependency" }], state: { o1: "ok", o2: "ok", o3: "error" } },
    { id: "ai", title: "AI maakt twintig varianten; jij kiest", badge: "techniek", example: { kind: "chat", title: "Twintig varianten, één keuze met de citaten ernaast", at: "ai", messages: [{ who: "Jij", role: "user", text: "Maak twintig formuleringen van deze belofte. Gebruik waar het kan de woorden uit deze klantcitaten." }, { who: "AI", role: "ai", text: "1. Een kantoor dat werkt zoals jullie werken. 2. Geen verrassingen, wel een kantoor dat past. 3. Eerst kijken, dan tekenen..." }, { who: "Jij", role: "user", text: "Nummer 1. Drie klanten zeiden letterlijk 'zoals wij werken'." }], takeaway: "Je kiest de variant die klanten zelf al zeiden, niet de variant die jij het mooist vindt." }, body: ["Laat het model twintig formuleringen van de belofte maken. Kies met de klantcitaten ernaast, niet met je smaak."], flow: [["belofte", "ai", "data"], ["ai", "belofte", "response"]], state: { ai: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "De boodschaphiërarchie van het ontwerpbureau", at: "o3", name: "Boodschaphiërarchie", lines: ["Belofte: een kantoor dat past bij hoe je nu werkt, zonder verrassingen op de factuur", "1. Twee weken meekijken. Bewijs: het meekijkverslag", "2. Vaste prijs per fase. Bewijs: eindfactuur naast offerte", "3. Eén aanspreekpunt van schets tot oplevering. Bewijs: (leeg)"], highlight: [3] },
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
    { id: "bezwaar", kind: "caller", label: "Grootste bezwaar", sub: "\"wordt het wel warm genoeg?\"", about: "De twijfel die klanten het vaakst noemen, en waar het idee antwoord op geeft." },
    { id: "idee", kind: "canvas", label: "Het idee", sub: "\"wat de thermostaat aangaf in februari\"", about: "De hoek van de campagne: echte thermostaatstanden bij klanten in de koudste maand." },
    { id: "landing", kind: "browser", label: "Landingspagina", sub: "rol: overtuigen", about: "De pagina die overtuigt, met de standen van echte huizen en een berekening." },
    { id: "mail", kind: "email", label: "Nieuwsbrief", sub: "rol: herinneren", about: "De nieuwsbrief die herinnert, met elke keer een ander huis uit februari." },
    { id: "social", kind: "image", label: "Advertentie", sub: "rol: aandacht", about: "De advertentie die aandacht trekt met één thermostaat en één datum." },
    { id: "briefing", kind: "prompt", label: "Eén briefing", sub: "de enige input", about: "Het ene document met idee, boodschap, kanaalplan en stem, waaruit elke uiting komt." },
  ],
  perRow: 3,
  steps: [
    { id: "hoek", title: "Een idee is een hoek, geen onderwerp", badge: "idee", example: { kind: "table", title: "Onderwerp, doel of idee?", at: "idee", head: ["Soort", "Voorbeeld", "Kun je het laten zien?"], rows: [["Onderwerp", "warmtepompen", "nee"], ["Doel", "meer aanvragen", "nee"], ["Idee", "wat de thermostaat aangaf in februari", "ja, een foto van de thermostaat"]], takeaway: "Alleen het idee beantwoordt het bezwaar en geeft je iets om te laten zien." }, body: ["\"Warmtepompen\" is een onderwerp, \"meer aanvragen\" is een doel. \"Wat de thermostaat aangaf in februari\" is een idee: het beantwoordt het grootste bezwaar en je kunt het laten zien."], flow: [["bezwaar", "idee", "data"]], state: { idee: "ok" } },
    { id: "toets", title: "Drie toetsen", badge: "techniek", example: { kind: "list", title: "Het thermostaatidee door de drie toetsen", at: "idee", items: [{ text: "Hangt het aan je onderzoek?", state: "ok", note: "'Wordt het wel warm genoeg?' is het grootste bezwaar." }, { text: "Kun je het laten zien?", state: "ok", note: "Een foto van de thermostaat, met datum." }, { text: "Kun je het dertig dagen herhalen?", state: "ok", note: "Elke dag een ander huis, een andere stand." }], takeaway: "Een idee dat alle drie de toetsen haalt, vult een maand zonder dat het gaat vervelen." }, body: ["Hangt het aan je onderzoek? Kun je het laten zien? Kun je het dertig dagen herhalen? Laat AI tien ideeën maken en kies er met je onderzoek één."], highlight: ["idee"] },
    { id: "kanaal", title: "Het kanaalplan: elk kanaal een rol", badge: "techniek", example: { kind: "table", title: "Eén idee, drie kanalen, drie rollen", at: "landing", head: ["Kanaal", "Rol", "Deel van de boodschap", "Actie"], rows: [["Advertentie", "aandacht", "één thermostaat: 21 graden op 7 februari", "doorklikken"], ["Landingspagina", "overtuigen", "tien huizen, met bouwjaar en stand", "berekening aanvragen"], ["Nieuwsbrief", "herinneren", "elke keer één huis uit februari", "gesprek plannen"]], takeaway: "Geen kanaal doet alles. Samen brengen ze iemand van eerste blik tot aanvraag." }, body: ["Niet elk kanaal doet alles. De advertentie trekt aandacht, de landingspagina overtuigt, de nieuwsbrief herinnert. Samen één campagne, geen vijf losse acties."], flow: [["idee", "social", "response"], ["idee", "landing", "response"], ["idee", "mail", "response"]] },
    { id: "briefing", title: "Eén briefing voor alle uitingen", badge: "voorbeeld", example: { kind: "doc", title: "Eén briefing als enige input", at: "briefing", name: "Campagnebriefing", lines: ["Idee: wat de thermostaat aangaf in februari", "Belofte: een warm huis, ook in de koudste week", "Onderbouwing: echte standen bij klanten, met bouwjaar", "Kanalen: advertentie trekt aandacht, landingspagina overtuigt, nieuwsbrief herinnert", "Stem: nuchter, getallen in plaats van bijvoeglijke naamwoorden"], highlight: [0], takeaway: "Elke uiting die hieruit komt, deelt hetzelfde idee en klinkt hetzelfde." }, body: ["Het idee, de boodschaphiërarchie, het kanaalplan en het stemprofiel in één briefing. Elke uiting die daaruit komt, is familie van de andere."], flow: [["briefing", "idee", "data"]], state: { briefing: "ok", landing: "ok", mail: "ok", social: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "Het campagneplan dat je beoordeelt", at: "idee", name: "Campagneplan voorjaar", lines: ["Wij gaan onze warmtepompen promoten.", "Kanalen: advertentie, landingspagina, nieuwsbrief"] },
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
    { id: "klant", kind: "customer", label: "Klant", about: "Een bestaande of mogelijke klant die met je bedrijf in contact is." },
    { id: "gedrag", kind: "report", label: "Gedrag en context", sub: "wat hij bij jou deed", about: "Wat de klant bij jou deed: pagina's bekijken, een berekening aanvragen, klant worden." },
    { id: "kenmerk", kind: "vault", label: "Persoonskenmerken", sub: "wie hij lijkt te zijn", about: "Wat je over iemand kunt afleiden maar hij jou niet gaf, zoals leeftijd of inkomen." },
    { id: "regel", kind: "decision", label: "Regel per segment", sub: "uitlegbaar in één zin", about: "Per segment één regel die bepaalt welk bericht wanneer volgt." },
    { id: "bericht", kind: "email", label: "Bericht", about: "De mail die de klant krijgt, gebaseerd op wat hij zelf deed." },
    { id: "niet", kind: "guardrail", label: "Niet-lijst", sub: "wat je bewust niet gebruikt", about: "De lijst met gegevens die je bewust niet gebruikt, als vast onderdeel van je regels." },
  ],
  perRow: 3,
  steps: [
    { id: "twee", title: "Twee soorten, twee gevoelens", badge: "idee", example: { kind: "doc", title: "Een mail op basis van wat de klant deed", at: "gedrag", name: "Mail", lines: ["Onderwerp: uw berekening voor een huis uit 1965", "Beste mevrouw Kok,", "U bekeek onze pagina over warmtepompen in oudere huizen en vroeg een berekening aan.", "Hierbij de berekening, met wat we als eerste zouden isoleren."], highlight: [2], takeaway: "Elk detail in deze mail gaf de klant je zelf, door iets te doen." }, body: ["Op gedrag en context: hij bekeek de pagina over oude huizen, vroeg een berekening aan, is al klant. Dat gaf hij je door iets te doen; personalisatie daarop voelt als aandacht."], show: ["klant", "gedrag", "kenmerk"], flow: [["klant", "gedrag", "data"]], state: { gedrag: "ok" } },
    { id: "kenmerk", title: "Persoonskenmerken voelen als observatie", badge: "probleem", example: { kind: "compare", title: "Dezelfde klant, twee openingszinnen", at: "kenmerk", a: { label: "Op gedrag", tone: "strong", lines: ["U vroeg vorige week een berekening aan voor uw huis uit 1965."] }, b: { label: "Op persoonskenmerken", tone: "weak", lines: ["Nu de kinderen het huis uit zijn, is dit het moment.", "Als gepensioneerde heeft u vast tijd voor een verbouwing."] }, takeaway: "De rechterkant kan kloppen en voelt toch als bekeken worden. Juist als hij klopt." }, body: ["Leeftijd, gezinssituatie, inkomen, wat hij deelt. Informatie die hij niet voor jou bedoelde. Ook als je het goed raadt. Juist als je het goed raadt."], flow: [["klant", "kenmerk", "error"]], state: { kenmerk: "error" } },
    { id: "regel", title: "Segmenten en regels", badge: "techniek", example: { kind: "table", title: "Drie segmenten, elk één regel", at: "regel", head: ["Segment", "Regel"], rows: [["Bekeek de pagina over oude huizen", "na drie dagen het artikel over eerst isoleren"], ["Vroeg een berekening aan, reageerde niet", "na een week het verhaal van een vergelijkbare klant"], ["Is al klant", "na de eerste winter een korte vraag hoe het bevalt"]], takeaway: "Elke regel kun je in één zin uitleggen aan de klant zelf." }, body: ["Drie tot vijf segmenten op gedrag en fase, één regel per segment: \"wie een berekening aanvroeg en niet reageerde, krijgt na een week het verhaal van een vergelijkbare klant.\" AI helpt segmenten en regels bedenken, zonder over klanten te speculeren."], flow: [["gedrag", "regel", "data"], ["regel", "bericht", "response"]], state: { regel: "ok", bericht: "ok" } },
    { id: "grens", title: "De griezeltoets gaat vóór de juridische check", badge: "techniek", example: { kind: "list", title: "Wat er op de niet-lijst staat", at: "niet", items: [{ text: "Leeftijd, ook als je die kunt afleiden", state: "error" }, { text: "Gezinssituatie uit social media", state: "error" }, { text: "Gezondheid of zorgsituatie", state: "error" }, { text: "Wat iemand deelt buiten jouw website", state: "error" }], takeaway: "Je schrijft op wat je bewust laat liggen, zodat niemand het later toch gebruikt." }, body: ["Zou de klant het ongemakkelijk vinden als hij wist waarop je dit baseerde? Dan niet. Leg vast wat je bewust niet gebruikt; die lijst hoort bij je regels."], flow: [{ from: "kenmerk", to: "niet", tone: "data", kind: "dependency" }], state: { niet: "ok", kenmerk: "waiting" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "Een idee uit het marketingoverleg", at: "kenmerk", name: "Notitie marketingoverleg", lines: ["We koppelen postcodes aan het gemiddelde inkomen in de wijk.", "Hogere inkomens krijgen het duurste model als eerste voorstel.", "Lagere inkomens zien alleen de basisversie."] },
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
    { id: "doel", kind: "prompt", label: "Doel", sub: "\"twaalf aanvragen in dertig dagen\"", about: "Een telbare uitkomst met een termijn, waaraan je na afloop de campagne afmeet." },
    { id: "nul", kind: "report", label: "Nulmeting", sub: "hoe staat het nú", about: "Hoeveel aanvragen er per maand binnenkwamen vóór de campagne, en uit welke bron." },
    { id: "campagne", kind: "canvas", label: "Campagne", about: "De actie die je meet; zonder nulmeting weet je niet wat die toevoegde." },
    { id: "signaal", kind: "csat", label: "Signalen", sub: "likes, bereik, opens", about: "Tekens onderweg die makkelijk een verkeerd beeld geven." },
    { id: "conversie", kind: "approval", label: "Primaire conversie", sub: "de ene handeling die telt", about: "De ene handeling die telt als 'het werkte', hier een aanvraag voor een berekening." },
    { id: "oordeel", kind: "decision", label: "Oordeel", sub: "werkte het?", about: "Je conclusie na dertig dagen: werkte het, vergeleken met de nulmeting?" },
  ],
  perRow: 3,
  steps: [
    { id: "doel", title: "Een doel is een telbare uitkomst", badge: "idee", example: { kind: "compare", title: "Van wens naar telbaar doel", at: "doel", a: { label: "Geen doel", tone: "weak", lines: ["Meer bekendheid in de regio", "Actiever op social media"] }, b: { label: "Telbaar doel", tone: "strong", lines: ["Twaalf aanvragen voor een berekening in dertig dagen"] }, takeaway: "Na dertig dagen kun je het rechterdoel tellen. Het linker niet." }, body: ["Niet \"meer bekendheid\" maar \"twaalf aanvragen voor een berekening\". Een uitkomst in de echte wereld: een aanvraag, een gesprek, een bestelling. Likes, bereik en opens zijn signalen onderweg, en ze liegen makkelijk."], show: ["doel", "signaal", "conversie"], state: { doel: "ok" } },
    { id: "nul", title: "Nulmeting: saai, een uur werk, onmisbaar", badge: "techniek", example: { kind: "table", title: "De nulmeting: drie maanden terugkijken", at: "nul", head: ["Maand", "Aanvragen", "Waarvan via de website"], rows: [["Augustus", "5", "3"], ["September", "7", "4"], ["Oktober", "6", "4"]], takeaway: "Zonder campagne ongeveer zes per maand. Pas daartegen zie je wat twaalf betekent." }, body: ["Hoeveel aanvragen kwamen er de afgelopen drie maanden per maand, uit welke bron? Zonder dat kun je achteraf niet zeggen wat de campagne toevoegde."], flow: [["nul", "oordeel", "data"]], state: { nul: "ok" } },
    { id: "conversie", title: "Eén primaire conversie", badge: "techniek", example: { kind: "list", title: "Van eerste blik tot aanvraag: wat telt?", at: "conversie", numbered: true, items: [{ text: "Iemand ziet de advertentie", note: "signaal" }, { text: "Klikt door naar de landingspagina", note: "tussenstap" }, { text: "Vult het formulier voor een berekening in", state: "ok", note: "primaire conversie" }, { text: "Tekent de offerte", note: "volg je ook, maar komt te laat om op te sturen" }], takeaway: "Alleen de derde regel telt als 'het werkte'. De rest is context." }, body: ["De ene handeling die je telt als \"het werkte\": het formulier, de aanvraag, de afspraak. Alles ervoor (klik, bezoek, open) is tussenstap; alles erna (omzet) volg je ook, maar komt te laat om op te sturen."], flow: [["campagne", "signaal", "event"], ["campagne", "conversie", "ok"], ["conversie", "oordeel", "data"]], state: { conversie: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "table", title: "Twee posts uit dezelfde week", at: "signaal", head: ["Post", "Likes", "Aanvragen"], rows: [["A", "400", "0"], ["B", "12", "3"]] },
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
