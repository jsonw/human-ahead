import { buildScene } from "./patterns";

/** Scènes voor cursus 05 · AI Content Engine. Eén per module. */

export const zesVragenVoorGeneratieScene = buildScene({
  id: "zes-vragen-voor-generatie",
  title: "Zes vragen vóór elk stuk",
  outcomes: ["De zes vragen die elk contentstuk moet kunnen beantwoorden.", "Waarom meer content zonder deze zes vooral meer ruis is.", "Hoe de zes antwoorden tegelijk je briefing aan de assistent zijn."],
  objects: [
    { id: "assistent", kind: "assistant", label: "AI-assistent" },
    { id: "fabriek", kind: "warning", label: "Contentfabriek", sub: "ruis op schaal" },
    { id: "vragen", kind: "document", label: "Zes vragen", sub: "zes regels per stuk" },
    { id: "lezer", kind: "customer", label: "Lezer", sub: "een persoon in een situatie" },
    { id: "stuk", kind: "article", label: "Contentstuk" },
    { id: "kanaal", kind: "email", label: "Verspreiding", sub: "LinkedIn, nieuwsbrief, zoekmachine" },
    { id: "stap", kind: "approval", label: "Volgende stap", sub: "pagina, gesprek, inschrijving" },
  ],
  perRow: 4,
  steps: [
    { id: "fabriek", title: "Meer content is precies het probleem", badge: "probleem", body: ["Met AI maak je in een middag een maand aan content. Tien posts per week zonder doel kosten je lezer aandacht en leveren niets op. Het model schrijft prima; wat ontbreekt is een reden om te bestaan."], show: ["fabriek"], flow: [{ from: "assistent", to: "stuk", tone: "response", count: 3 }, ["stuk", "lezer", "data"]], state: { fabriek: "error", lezer: "warn" } },
    { id: "vragen", title: "Zes vragen, per stuk", badge: "idee", body: ["Doel, doelgroep, onderwerp, vorm, verspreiding, conversie. Zes regels, in twee minuten. Kun je er één niet beantwoorden, dan maak je het stuk niet."], highlight: ["vragen"], state: { fabriek: "idle" } },
    { id: "lezer", title: "Doelgroep en onderwerp: de lezer", badge: "techniek", body: ["Niet \"ondernemers\" maar de eigenaar van een webshop die twijfelt of hij zijn klantenservice moet uitbesteden. En het onderwerp is de vraag die hij letterlijk zou stellen. Lukt vraag drie niet, dan is het onderwerp nog niet scherp."], flow: [{ from: "vragen", to: "lezer", tone: "data", kind: "dependency" }], state: { lezer: "ok" } },
    { id: "verspreiding", title: "Verspreiding en conversie", badge: "techniek", body: ["Hoe komt het stuk bij de lezer: zoekmachine, nieuwsbrief, LinkedIn, een link in een offerte? En wat is de volgende stap die je aanbiedt? Zonder volgende stap is het stuk een doodlopende straat. Lukt vraag zes niet, dan is er geen reden om het te maken."], flow: [["stuk", "kanaal", "data"], ["kanaal", "lezer", "data"], ["lezer", "stap", "ok"]], state: { stap: "ok" } },
    { id: "briefing", title: "De zes regels zijn je briefing", badge: "voorbeeld", body: ["Pas als alle zes staan, open je de assistent en geef je de zes regels mee. Het accountantskantoor met vijftien belastingposts en nul aanvragen schreef één post met zes antwoorden: drie aanvragen in een week. Niet omdat het model beter schreef, maar omdat er eindelijk iets te schrijven was."], flow: [["vragen", "assistent", "data"], ["assistent", "stuk", "response"]], state: { stuk: "ok", assistent: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Vijftien posts, veel likes van collega's, nul aanvragen. Welke twee vragen lieten zien dat deze stukken niet gemaakt hadden moeten worden?"],
      choice: {
        prompt: "Welke twee vragen?",
        options: [
          { id: "drie-zes", label: "Onderwerp en conversie: geen letterlijke klantvraag, geen volgende stap", correct: true, note: "Die twee laten het vaakst zien dat een stuk niet gemaakt moet worden. Zonder vraag en zonder volgende stap is er geen reden.", highlight: ["vragen", "stap"] },
          { id: "vorm", label: "Vorm en verspreiding: het hadden video's moeten zijn", correct: false, note: "De vorm volgt uit waar de lezer leest. Het probleem zat eerder: er was geen vraag van een lezer en geen volgende stap.", state: { kanaal: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Zes vragen per stuk: doel, doelgroep, onderwerp, vorm, verspreiding, conversie. Kun je er één niet beantwoorden, maak het stuk niet. De zes antwoorden zijn tegelijk je briefing aan de assistent."], flow: "all", state: { stuk: "ok", lezer: "ok", fabriek: "idle" } },
  ],
});

export const briefingOutlineConceptScene = buildScene({
  id: "briefing-outline-concept",
  title: "Briefing, outline, concept",
  outcomes: ["Waarom \"schrijf een artikel over X\" de duurste opdracht is die je kunt geven.", "De drie stappen vóór er tekst is, met per stap één akkoordmoment.", "Hoe zes vragen, pijler en dictaat samen de briefing vormen."],
  objects: [
    { id: "jij", kind: "owner", label: "Jij", sub: "akkoord per stap" },
    { id: "model", kind: "ai-model", label: "Model" },
    { id: "vragen", kind: "document", label: "Zes vragen" },
    { id: "dictaat", kind: "voice", label: "Dictaat", sub: "jouw eigen materiaal" },
    { id: "briefing", kind: "prompt", label: "Briefing", sub: "vragen + pijler + materiaal" },
    { id: "outline", kind: "chunks", label: "Outline", sub: "koppen, één zin per kop" },
    { id: "concept", kind: "output", label: "Concept", sub: "alleen uit het materiaal" },
  ],
  perRow: 4,
  steps: [
    { id: "direct", title: "\"Schrijf een artikel over X\"", badge: "probleem", body: ["Je krijgt een artikel. Nette opbouw, drie tussenkoppen, een afsluiting. Het leest soepel en het zegt niets: het model vulde de structuur met het gemiddelde van alles wat het over het onderwerp zag, omdat jij niets anders meegaf. Herschrijven kost twintig minuten en levert een matig stuk op."], flow: [["jij", "model"], ["model", "concept", "response"]], state: { concept: "warn" } },
    { id: "briefing", title: "Stap 1: de briefing", badge: "techniek", body: ["Drie dingen die je al hebt: de zes vragen uit module 1, de pijler waar het stuk onder valt, en je materiaal. Dat laatste praat je in. Vijf minuten dicteren levert meer eigen materiaal op dan een uur typen. Rommelig mag."], flow: [["vragen", "briefing", "data"], ["dictaat", "briefing", "data"]], state: { briefing: "ok", concept: "idle" } },
    { id: "outline", title: "Stap 2: de outline, geen tekst", badge: "techniek", body: ["Vijf tot zeven koppen, onder elke kop één zin en een verwijzing naar het materiaal. Hier controleer je in twee minuten of het stuk de vraag van de lezer beantwoordt. Een kop zonder eigen materiaal wordt gegarandeerd algemene tekst: schrap hem of zoek materiaal. Dit is het goedkoopste moment om in te grijpen."], flow: [["briefing", "model", "data"], ["model", "outline", "response"], ["outline", "jij", "response"]], state: { outline: "ok" } },
    { id: "concept", title: "Stap 3: pas nu het concept", badge: "techniek", body: ["Met je stemprofiel, met de goedgekeurde outline, en met één harde regel: alleen uit het meegegeven materiaal. Geen aanvullingen uit algemene kennis. Als het model iets mist, moet het dat zeggen, niet invullen."], flow: [["jij", "model"], ["model", "concept", "response"]], state: { concept: "ok" } },
    { id: "vragen", title: "Laat het model eerst vragen stellen", badge: "voorbeeld", body: ["Sluit je briefing af met: schrijf nog niets, stel eerst drie vragen over wat je mist. Een model dat vraagt, heeft minder ruimte om te verzinnen. Van Dijk schrapte zo de kop over de COP-waarde: geen eigen materiaal, en de lezer vroeg er niet om."], flow: [["model", "jij", "request"]], highlight: ["briefing"] },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["In de outline staat een kop waar je geen eigen materiaal onder hebt. Wat doe je?"],
      choice: {
        prompt: "Wat doe je met die kop?",
        options: [
          { id: "schrappen", label: "Schrappen of materiaal zoeken, nu, in de outline", correct: true, note: "Laat je hem staan, dan wordt het gegarandeerd algemene tekst. In de outline kost ingrijpen één regel; in het concept zit de fout in elke alinea.", highlight: ["outline"] },
          { id: "laten", label: "Laten staan, het model vult het wel in", correct: false, note: "Dat invullen is precies het gemiddelde dat je wilde vermijden. Een kop zonder materiaal is een verzoek om algemene tekst.", state: { concept: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Nooit direct om tekst vragen. Eerst briefing (zes vragen, pijler, dictaat), dan outline, dan concept, met een akkoord tussen elke stap. Een kop zonder materiaal schrap je in de outline. Het concept put alleen uit het materiaal."], flow: "all", state: { concept: "ok", outline: "ok", briefing: "ok" } },
  ],
});

export const artdirectieVierElementenScene = buildScene({
  id: "artdirectie-vier-elementen",
  title: "Een beeldbriefing in vier onderdelen",
  outcomes: ["Waarom een beeldgenerator dezelfde briefing nodig heeft als een fotograaf.", "De vier onderdelen van een beeldbriefing en hoe je er één per ronde verandert.", "Wanneer je géén gegenereerd beeld gebruikt, ook als het makkelijk kan."],
  objects: [
    { id: "onderwerp", kind: "document", label: "Onderwerp", sub: "wat er letterlijk op staat" },
    { id: "compositie", kind: "wireframe", label: "Compositie", sub: "afstand, hoek, kader" },
    { id: "licht", kind: "palette", label: "Licht en stijl", sub: "lichtbron, kleur, sfeer" },
    { id: "referentie", kind: "knowledge-base", label: "Referentie", sub: "je eigen stijlgids" },
    { id: "generator", kind: "ai-model", label: "Beeldgenerator" },
    { id: "beeld", kind: "image", label: "Gegenereerd beeld", sub: "legt uit of zet sfeer" },
    { id: "foto", kind: "phone", label: "Eigen foto", sub: "bewijst" },
  ],
  perRow: 4,
  steps: [
    { id: "gemiddelde", title: "\"Modern kantoor\"", badge: "probleem", body: ["Veel glas, een plant, warm zonlicht van links, niemand aan het werk. Het gemiddelde van alle moderne kantoren, herkenbaar als AI binnen een seconde. De meeste mensen vullen alleen het onderwerp in en laten het model artdirecteur zijn."], flow: [["onderwerp", "generator", "data"], ["generator", "beeld", "response"]], state: { beeld: "warn" } },
    { id: "compositie", title: "Compositie en licht", badge: "techniek", body: ["Wat een artdirecteur aan een fotograaf vertelt en bijna niemand aan een model: ooghoogte, drie kwart aanzicht, de tafel vult twee derde, ruimte boven voor tekst. En het licht: bewolkt daglicht van links, gedempte kleuren, lichte korrel, fotografisch. Het derde onderdeel maakt het verschil tussen een beeld en een beeld van jullie."], flow: [["compositie", "generator", "data"], ["licht", "generator", "data"]], state: { beeld: "ok", licht: "ok" } },
    { id: "referentie", title: "Referentie: je eigen stijlgids, geen fotograaf", badge: "techniek", body: ["\"In de stijl van\" een bekende fotograaf of merk werkt verrassend goed, en dat is het probleem: een herkenbare kopie is een reputatierisico en mogelijk een juridisch probleem, ook al is het gegenereerd. Beschrijf wat je aantrekt in eigen woorden. Dat wordt de basis van je stijlgids."], flow: [["referentie", "generator", "data"]], state: { referentie: "ok" } },
    { id: "itereren", title: "Eén onderdeel per ronde, stop na drie", badge: "techniek", body: ["Genereer twee tot vier varianten van dezelfde briefing. Wat in alle vier klopt, zit goed in de briefing; wat in geen van de vier klopt, ontbreekt. Verander daarna één onderdeel, bijvoorbeeld alleen het licht. Zo leer je wat welk woord doet. Bewaar de briefing bij het beeld."], flow: [{ from: "generator", to: "beeld", tone: "response", count: 3 }], highlight: ["licht"], state: { beeld: "ok" } },
    { id: "bewijs", title: "Wat bewijst, is echt", badge: "voorbeeld", body: ["Een opgeleverd kantoor, een geplaatste warmtepomp, Mira in gesprek: eigen foto, met de telefoon of een fotograaf. Alles wat iets uitlegt of een sfeer zet, mag gegenereerd. Een gegenereerd team op je over-ons-pagina is het eerste wat een klant doorziet."], highlight: ["foto"], state: { foto: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je over-ons-pagina heeft een foto van het team nodig. Mag die gegenereerd worden?"],
      choice: {
        prompt: "Gegenereerd of echt?",
        options: [
          { id: "echt", label: "Nee: wat bewijst dat jullie iets zijn, is echt", correct: true, note: "Een gegenereerd team ondermijnt precies het vertrouwen waar al je andere content voor werkt.", highlight: ["foto"] },
          { id: "gegenereerd", label: "Ja, met een goede briefing in vier onderdelen", correct: false, note: "De briefing maakt het beeld beter, niet waar. Gegenereerd beeld is voor uitleg en sfeer, nooit voor bewijs.", state: { beeld: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Onderwerp, compositie, licht en stijl, referentie: dezelfde briefing als voor een fotograaf. Itereer met één onderdeel per ronde en stop na drie. Referentie is je eigen stijlgids, nooit een naam. Wat bewijst is echt; wat uitlegt mag gegenereerd."], flow: "all", state: { beeld: "ok", foto: "ok" } },
  ],
});

export const scriptStoryboardStemScene = buildScene({
  id: "script-storyboard-stem",
  title: "Script, storyboard, stem",
  outcomes: ["De drie lagen van een korte video en in welke volgorde je ze maakt.", "Waar AI de meeste tijd scheelt en waar jij zelf voor de camera moet.", "Hoe een kernstuk een script wordt dat klinkt als spreken, niet als voorlezen."],
  objects: [
    { id: "kernstuk", kind: "article", label: "Kernstuk", sub: "artikel of lange opname" },
    { id: "model", kind: "assistant", label: "AI-assistent" },
    { id: "script", kind: "document", label: "Script", sub: "spreektaal, één inzicht" },
    { id: "storyboard", kind: "canvas", label: "Storyboard", sub: "wat je ziet, per zin" },
    { id: "jij", kind: "owner", label: "Jij", sub: "voor de camera" },
    { id: "opname", kind: "video", label: "Opname", sub: "telefoon, daglicht, drie takes" },
    { id: "avatar", kind: "warning", label: "Gegenereerde jij" },
  ],
  perRow: 4,
  steps: [
    { id: "lagen", title: "Drie lagen, in deze volgorde", badge: "idee", body: ["Script is wat je zegt, storyboard is wat je ziet, stem is wie het zegt. De reden dat ondernemers wachten met video is zelden de camera; het is het lege scherm ervoor. Dat deel kan AI, mits je het de juiste bron geeft: één inzicht uit je kernstuk."], show: ["kernstuk", "model", "script", "storyboard"], flow: [["kernstuk", "model", "data"]] },
    { id: "script", title: "Script: één inzicht, conclusie vooraan", badge: "techniek", body: ["Geen artikel dat je voorleest, maar wat je zou zeggen als een klant het aan de keukentafel vroeg. Maximaal 200 woorden voor anderhalve minuut, korte zinnen, geen inleiding. Een artikel van 1.000 woorden wordt geen video van zeven minuten, maar drie video's van anderhalve minuut. Lees het hardop en streep wat je nooit zo zou zeggen."], flow: [["model", "script", "response"], ["script", "jij", "response"]], state: { script: "ok" } },
    { id: "storyboard", title: "Storyboard: per zin wat de kijker ziet", badge: "techniek", body: ["Jouw gezicht, een foto van het project, een getal op het scherm, je handen bij een installatie. Alleen wat je echt hebt. Het storyboard voorkomt zes minuten pratend hoofd en is je boodschappenlijst voor de opname."], flow: [["script", "model", "data"], ["model", "storyboard", "response"]], state: { storyboard: "ok" } },
    { id: "opname", title: "Stem en opname: van jou", badge: "techniek", body: ["Bij een klein bedrijf is vertrouwen bijna altijd het punt, en vertrouwen komt van een echt gezicht en een echte stem. Telefoon, daglicht, script naast de lens, drie takes, kies de beste. Perfectie is hier een nadeel. Een synthetische stem alleen als het je eigen stem is, met toestemming vastgelegd en vermeld."], flow: [["storyboard", "jij", "data"], ["jij", "opname", "data"]], state: { opname: "ok", jij: "ok" } },
    { id: "avatar", title: "Geen gegenereerde versie van jou", badge: "probleem", body: ["Een avatar of volledig gegenereerde video is technisch mogelijk en haalt precies weg wat de kijker zoekt: of hij jou vertrouwt. Gebruik AI voor script, storyboard, ondertitels en knippen. Een iets onhandige echte opname wint het van een gladde gegenereerde."], flow: [["model", "avatar", "error"]], state: { avatar: "error" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je hebt een artikel van 1.000 woorden met drie inzichten. Wat wordt het?"],
      choice: {
        prompt: "Hoeveel video's?",
        options: [
          { id: "drie", label: "Drie video's van anderhalve minuut, elk over één inzicht", correct: true, note: "Eén idee per video, conclusie in de eerste zin. Een artikel bevat er meerdere en wordt dus meerdere korte video's.", highlight: ["script"] },
          { id: "een", label: "Eén video van zeven minuten met het hele artikel", correct: false, note: "Dat klinkt als een nieuwslezer die je tekst voorleest; kijkers haken af bij de tweede zin.", state: { script: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Script, storyboard, stem, in die volgorde. Eén inzicht per video, conclusie vooraan, hardop lezen als redactieronde. AI doet script, storyboard, knippen en ondertitels. Jij doet de opname."], flow: "all", dim: ["avatar"], state: { opname: "ok" } },
  ],
});

export const interviewNaarTienStukkenScene = buildScene({
  id: "interview-naar-tien-stukken",
  title: "Van één interview naar tien stukken",
  outcomes: ["Hoe één interview van twintig minuten tien contentstukken wordt.", "Waarom de inzichtenlijst waardevoller is dan de tien stukken zelf.", "Waar het origineel bewaakt wordt, zodat er niet tien keer niets uitkomt."],
  objects: [
    { id: "opname", kind: "voice", label: "Opname + transcript", sub: "het origineel" },
    { id: "model", kind: "assistant", label: "AI-assistent" },
    { id: "inzichten", kind: "chunks", label: "Inzichtenlijst", sub: "letterlijk, met tijdstempel" },
    { id: "artikel", kind: "article", label: "Kernstuk", sub: "stuk één" },
    { id: "afgeleiden", kind: "doc-stack", label: "Afgeleiden", sub: "post, nieuwsbrief, FAQ, onepager" },
    { id: "clips", kind: "video", label: "Fragmenten", sub: "drie clips, twee quotes" },
    { id: "spreker", kind: "coach", label: "De spreker", sub: "leest mee" },
  ],
  perRow: 4,
  steps: [
    { id: "bron", title: "Hergebruik vermenigvuldigt wat erin zit", badge: "idee", body: ["Stop er een echt gesprek in met eigen kennis, eigen cijfers en eigen fouten, dan komen er tien stukken uit die niemand anders had kunnen maken. Stop er een gegenereerd artikel in, dan krijg je tien keer het gemiddelde. Alles stroomt van het transcript naar beneden."], show: ["opname", "model"], highlight: ["opname"] },
    { id: "inzichten", title: "Stap 1: de inzichtenlijst", badge: "techniek", body: ["De eerste opdracht is niet \"schrijf een artikel\" maar: haal eruit wat er echt gezegd is. Inzichten, concrete cijfers en situaties, gestelde vragen en citeerbare zinnen, alles met tijdstempel, niets uit algemene kennis. Lees de lijst met het transcript ernaast: elke samenvatting in andere woorden dan de spreker zet je terug."], flow: [["opname", "model", "data"], ["model", "inzichten", "response"]], state: { inzichten: "ok" } },
    { id: "artikel", title: "Stap 2: het kernstuk", badge: "techniek", body: ["De werkwijze uit module 2 met de inzichtenlijst als materiaal: zes vragen, outline, één kop geschrapt zonder eigen materiaal, concept in het stemprofiel. In de redactie gaan twee bedachte overgangszinnen eruit en komt een afgezwakt standpunt terug. De drie cijfers worden gecontroleerd tegen het transcript."], flow: [["inzichten", "model", "data"], ["model", "artikel", "response"]], state: { artikel: "ok" } },
    { id: "afgeleiden", title: "Stap 3 tot 6: afgeleiden en fragmenten", badge: "techniek", body: ["Elke afgeleide krijgt één aangewezen invalshoek en eigen zes vragen: de post alleen over inzicht vier, de nieuwsbrief over waarom dit nu speelt. De FAQ beantwoordt alleen wat in het transcript staat. Drie clips gekozen op wat klanten raakt, niet op wat het meest afgerond klinkt. Twee quotes, letterlijk."], flow: [["inzichten", "afgeleiden", "data"], ["inzichten", "clips", "data"]], state: { afgeleiden: "ok", clips: "ok" } },
    { id: "spreker", title: "De spreker leest mee", badge: "voorbeeld", body: ["Alles wat als citaat of in de naam van de eigenaar naar buiten gaat, leest hij vooraf. Een interview is spreektaal en een citaat wordt geschreven tekst. Vijf minuten, en niemand herkent zich niet in zijn eigen woorden. Als een citaat herschreven moet worden om te werken, is het geen citaat."], flow: [["clips", "spreker", "response"], ["spreker", "clips", "ok"]], state: { spreker: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Het model schrijft: \"de eigenaar benadrukt het belang van goede isolatie\". Hij zei: \"Zonder isolatie verkoop ik je een dure kachel.\" Wat doe je?"],
      choice: {
        prompt: "Wat komt in de inzichtenlijst?",
        options: [
          { id: "letterlijk", label: "De letterlijke zin terugzetten", correct: true, note: "De letterlijke zin is het origineel; de samenvatting is het gemiddelde. Alles wat daarna komt, erft wat hier staat.", highlight: ["inzichten"] },
          { id: "laten", label: "Laten staan, het betekent hetzelfde", correct: false, note: "Het betekent niet hetzelfde. De samenvatting had elke concurrent kunnen schrijven; de zin kon alleen hij zeggen.", state: { inzichten: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Een echt gesprek levert tien originele stukken, een gegenereerd artikel tien keer niets. De inzichtenlijst met letterlijke zinnen is de bron voor alles en het waardevolste document van de sessie. Elke afgeleide één invalshoek, citaten letterlijk, de spreker leest mee."], flow: "all", state: { inzichten: "ok", artikel: "ok" } },
  ],
});

export const contentworkflowZevenStappenScene = buildScene({
  id: "contentworkflow-zeven-stappen",
  title: "De contentworkflow in zeven stappen",
  outcomes: ["De zeven stappen en wat er bij elke stap gecontroleerd wordt.", "Waarom review en meten de stappen zijn waardoor content beter wordt.", "Per stap wie, hoe lang en één controlevraag, ook als wie alleen jij bent."],
  objects: [
    { id: "idee", kind: "trigger", label: "1. Idee", sub: "uit een pijler" },
    { id: "brief", kind: "prompt", label: "2. Brief", sub: "zes vragen + materiaal" },
    { id: "concept", kind: "assistant", label: "3. Concept", sub: "outline, dan tekst" },
    { id: "review", kind: "employee", label: "4. Review", sub: "iemand anders, of een dag later" },
    { id: "publiceren", kind: "browser", label: "5. Publiceren" },
    { id: "hergebruiken", kind: "doc-stack", label: "6. Hergebruiken" },
    { id: "meten", kind: "report", label: "7. Meten", sub: "drie signalen, geen bereik" },
  ],
  perRow: 4,
  steps: [
    { id: "zeven", title: "Zeven stappen, per stap wie, hoe lang, één controle", badge: "idee", body: ["Alles uit de vorige modules werkt, één keer. Of het volgende maand ook gebeurt, hangt af van of de stappen vastliggen: per stap een eigenaar, een tijdplafond en één controlevraag die met ja beantwoord moet zijn. Een workflow draait ook als je er geen zin in hebt."], show: ["idee", "brief", "concept", "review", "publiceren", "hergebruiken", "meten"] },
    { id: "jouw", title: "Idee, brief, concept", badge: "techniek", body: ["Idee: twintig minuten per maand, valt het onder een pijler en is het een letterlijke klantvraag? Brief: vijftien minuten per stuk, zes vragen beantwoord en materiaal gedicteerd. Concept: tien minuten, outline goedgekeurd vóór tekst, alleen uit het materiaal."], flow: [["idee", "brief", "event"], ["brief", "concept", "data"]], state: { idee: "ok", brief: "ok" } },
    { id: "review", title: "Review: waar het stuk van jou wordt", badge: "techniek", body: ["Iemand anders dan de briefschrijver, of jij een dag later. Je leest je eigen concept anders na een nacht slapen. Correcties gaan naar het logboek dat je stemprofiel voedt. Een review die structureel een uur kost, wijst op een brief die te dun was."], flow: [["concept", "review", "response"]], state: { review: "ok" } },
    { id: "publiceren", title: "Publiceren en hergebruiken", badge: "techniek", body: ["Publiceren is logistiek: kop, intro, volgende stap, juiste datum uit de kalender. Hergebruiken is dertig minuten per kernstuk met de hergebruikmatrix: één invalshoek per afgeleide, eigen zes vragen."], flow: [["review", "publiceren", "ok"], ["publiceren", "hergebruiken", "data"]], state: { publiceren: "ok", hergebruiken: "ok" } },
    { id: "meten", title: "De twee stappen die iedereen overslaat", badge: "probleem", body: ["Vraag tien ondernemers en negen zeggen review of meten. Beide leveren niet direct iets op dat je kunt plaatsen, en beide zijn de reden dat content na een jaar nog even goed is als in maand één. Meten: één vast moment per maand, drie signalen (reacties met inhoud, klikken naar het kernstuk, gesprekken), geen bereik. De uitkomst is één zin die stap 1 van volgende maand bepaalt."], flow: [["publiceren", "meten", "data"], ["meten", "idee", "event"]], highlight: ["review", "meten"], state: { meten: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je review kost elke keer een uur in plaats van een half uur. Wat zegt dat?"],
      choice: {
        prompt: "Wat is het signaal?",
        options: [
          { id: "eerder", label: "Een eerdere stap is te dun: de brief of het stemprofiel", correct: true, note: "Een tijdplafond dat structureel wordt overschreden, wijst stroomopwaarts. De workflow verbetert bij de stap ervoor.", highlight: ["brief"] },
          { id: "meer", label: "Je moet meer tijd voor review inplannen", correct: false, note: "Dan verplaats je het probleem. Een lange review is het gevolg van een dunne brief of een profiel met te weinig regels.", state: { review: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Idee, brief, concept, review, publiceren, hergebruiken, meten. Per stap wie, hoe lang en één controlevraag. Een overschreden plafond wijst op een eerdere stap. Review en meten worden het vaakst overgeslagen en maken content beter; de uitkomst van meten bepaalt het idee van volgende maand."], flow: "all", state: { meten: "ok", review: "ok" } },
  ],
});
