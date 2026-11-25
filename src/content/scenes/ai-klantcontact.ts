import { buildScene } from "./patterns";

/** Scènes voor cursus 08 · AI voor klantcontact & KCC (modules zonder eigen scène). */

export const kennisbankDrieEisenScene = buildScene({
  id: "kennisbank-drie-eisen",
  title: "Kennisbank: kwaliteit, eigenaarschap, versheid",
  outcomes: ["Waarom een assistent nooit beter wordt dan de kennis waaruit hij antwoordt.", "De vijf velden die van een stapel documenten een kennisbank maken, plus de grens.", "Hoe eigenaarschap en versheid werken zonder dat het een baan wordt."],
  objects: [
    { id: "map", kind: "doc-stack", label: "Map met documenten", sub: "drie versies van hetzelfde" },
    { id: "bot", kind: "assistant", label: "Assistent", sub: "zo goed als de kennis" },
    { id: "kb", kind: "knowledge-base", label: "Kennisbank", sub: "vraag, antwoord, eigenaar, datum, bron" },
    { id: "eigenaar", kind: "employee", label: "Eigenaar", sub: "een naam, geen afdeling" },
    { id: "klant", kind: "caller", label: "Klantvraag" },
    { id: "medewerker", kind: "kcc-agent", label: "Medewerker", sub: "past het concept aan" },
  ],
  perRow: 3,
  steps: [
    { id: "map", title: "Een bot is zo goed als de kennis erachter", badge: "probleem", body: ["De meeste mislukte chatbots zijn geen technisch probleem. De bot werkte prima; hij antwoordde alleen uit een map met oude PDF's, drie versies van het retourbeleid en een handleiding uit 2021. Een model dat uit slechte bronnen antwoordt, geeft slechte antwoorden met volledig zelfvertrouwen."], show: ["map", "bot"], highlight: ["map"], state: { map: "warn", bot: "warn" } },
    { id: "kwaliteit", title: "Kwaliteit: vijf velden per antwoord", badge: "techniek", body: ["De vraag zoals de klant hem stelt, één volledig antwoord met de voorwaarden erbij, een eigenaar, een controledatum, een bron. Plus de grens: wat het systeem bij dit onderwerp niet mag toezeggen. De documenten blijven bron; de kennisbank is wat je daaruit hebt besloten. Begin met twintig."], flow: [["kb", "bot", "data"]], state: { kb: "ok", bot: "ok" }, dim: ["map"] },
    { id: "eigenaar", title: "Eigenaarschap volgt het werk", badge: "techniek", body: ["Een naam, geen afdeling. Wie de facturen maakt, is eigenaar van de factuurantwoorden. Wie de planning doet, van de planningsantwoorden. Eigenaarschap volgt kennis, niet hiërarchie. Per onderwerp een controletermijn: prijzen elke maand, retourbeleid elk kwartaal. Vijf minuten per antwoord."], flow: [["eigenaar", "kb", "data"]], state: { eigenaar: "ok" } },
    { id: "versheid", title: "Versheid: de kringloop", badge: "techniek", body: ["Een vraag komt binnen, de assistent maakt een concept uit de kennisbank, de medewerker past het aan. Elke aanpassing die twee keer voorkomt, is een signaal dat het antwoord onvolledig is; de eigenaar werkt het bij en vernieuwt de controledatum. Dat is geen fout van de medewerker; dat is de kennisbank die groeit."], flow: [["klant", "bot", "request"], ["bot", "medewerker", "response"], ["medewerker", "eigenaar", "event"], ["eigenaar", "kb", "data"]], state: { medewerker: "ok", kb: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Bij Studio Noord past de projectleider in de eerste maand zes van de twintig antwoorden aan. Wat betekent dat?"],
      choice: {
        prompt: "Wat zegt dit?",
        options: [
          { id: "groeit", label: "De kennisbank was onvolledig en groeit nu", correct: true, note: "De levertijd klopte, maar de uitzondering voor maatwerk stond er niet bij. Na drie maanden paste ze er nog één aan; toen was het tijd om over een assistent voor klanten na te denken.", highlight: ["kb"] },
          { id: "afwijken", label: "De projectleider wijkt te veel af van het concept", correct: false, note: "Een aanpassing is informatie over de kennisbank, niet over de medewerker. Wie medewerkers op dit cijfer afrekent, krijgt fouten die blijven staan.", state: { medewerker: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Een assistent is zo goed als de kennis erachter; de kennisbank is de knop waarmee je kwaliteit bepaalt. Vijf velden per antwoord plus de grens. Begin met twintig; eigenaarschap volgt het werk, de controletermijn volgt hoe snel iets verandert. Elke aanpassing van een concept is informatie over de kennisbank."], flow: "all", state: { kb: "ok", bot: "ok" } },
  ],
});

export const vierSoortenAssistentenScene = buildScene({
  id: "vier-soorten-assistenten",
  title: "FAQ-bot, retrieval-assistent, transactionele assistent, agent",
  outcomes: ["Vier types klantcontactsystemen, van vaste antwoorden tot een agent die zelf handelt.", "Waarom de keuze gaat over hoeveel het systeem mag doen zonder mens, niet over techniek.", "Twee vragen die het type bepalen, en waarom de meeste MKB-bedrijven bij twee stoppen."],
  objects: [
    { id: "klant", kind: "caller", label: "Klantvraag", sub: "voorspelbaar of variërend" },
    { id: "faq", kind: "chat", label: "FAQ-bot", sub: "toont een vast antwoord" },
    { id: "retrieval", kind: "retrieval", label: "Retrieval-assistent", sub: "zoekt en formuleert" },
    { id: "transact", kind: "tool", label: "Transactionele assistent", sub: "begrensde handelingen" },
    { id: "agent", kind: "agent", label: "Agent", sub: "kiest zelf stappen en tools" },
    { id: "kb", kind: "knowledge-base", label: "Kennisbank", sub: "met het veld grens" },
    { id: "systeem", kind: "crm", label: "Jouw software", sub: "rechten, bevestiging, log" },
  ],
  perRow: 4,
  steps: [
    { id: "vier", title: "Vier types, oplopende kracht en oplopend risico", badge: "idee", body: ["'Wij willen een chatbot' is geen keuze. Het is een categorie waar vier heel verschillende dingen in zitten. Elk volgende type kan meer en kan meer kapotmaken. De vraag bij elke demo: wat mag dit ding doen, en wat gebeurt er als het dat verkeerd doet?"], show: ["faq", "retrieval", "transact", "agent"] },
    { id: "faq", title: "FAQ-bot: saai, voorspelbaar, veilig", badge: "techniek", body: ["Herkent waar een vraag over gaat en toont het bijbehorende vaste antwoord, via een menu of trefwoorden. Formuleert niets zelf. Een vraag die niet in de lijst staat, beantwoordt hij niet, en dat zegt hij ook. Een fout is een niet-herkende vraag, geen fout antwoord."], flow: [{ from: "klant", to: "faq", tone: "request", kind: "exchange" }, { from: "faq", to: "klant", tone: "response", kind: "exchange" }], state: { faq: "ok" } },
    { id: "retrieval", title: "Retrieval-assistent: zoekt in je kennisbank", badge: "techniek", body: ["Zoekt bij elke vraag de relevante regels op en formuleert daar een antwoord mee, in gewone taal, liefst met de bron erbij. Begrijpt vragen die anders zijn geformuleerd dan in je lijst. Kan ook verkeerd ophalen of twee regels onjuist combineren. Voor de meeste kleine bedrijven ligt hier de grens."], flow: [{ from: "klant", to: "retrieval", tone: "request", kind: "exchange" }, ["retrieval", "kb", "request"], ["kb", "retrieval", "data"], { from: "retrieval", to: "klant", tone: "response", kind: "exchange" }], state: { retrieval: "ok", kb: "ok" } },
    { id: "handelen", title: "Transactioneel en agent: een nieuwe soort fout", badge: "probleem", body: ["Een transactionele assistent doet iets: een orderstatus nakijken, een afspraak verzetten, een retour in gang zetten. De fout is dan geen verkeerd antwoord maar een verkeerde handeling, die al is gebeurd. Daarom: begrensde rechten, bevestiging vóór de handeling, een logregel erna. Een agent krijgt een doel en kiest zelf stappen en tools: het krachtigste en minst voorspelbare type. In klantcontact wil je dat zelden."], flow: [["klant", "transact", "request"], ["transact", "systeem", "request"], ["systeem", "transact", "ok"], ["agent", "systeem", "request"]], state: { transact: "warn", agent: "error" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een klant vraagt in de chat om een retour te regelen en het geld terug te storten. Welk type mag dat?"],
      choice: {
        prompt: "Welk type?",
        options: [
          { id: "transact", label: "Alleen een transactionele assistent met begrensde rechten, bevestiging en logging; boven de grens naar een mens", correct: true, note: "Geld en wijzigingen zijn transacties. Een afspraak verzetten binnen twee weken: ja. Een terugbetaling boven vijftig euro: nee, naar een mens. De grenzen staan in de kennisbank.", state: { transact: "ok" }, highlight: ["systeem"] },
          { id: "elke", label: "Elke bot, zolang de kennisbank het retourbeleid kent", correct: false, note: "Geld is een handeling, geen antwoord. Een retrieval-assistent mag informeren over het beleid; hij mag niets toezeggen of uitvoeren.", state: { retrieval: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["FAQ-bot, retrieval-assistent, transactionele assistent, agent. Twee vragen bepalen de keuze: variëren de vragen sterk, en moet het systeem iets doen? Kies het laagste type dat je vragen afdekt. Omhoog kan altijd; terug is duur. Een formulier is vaak de veiligere versie van een handeling."], flow: "all", state: { faq: "ok", retrieval: "ok", transact: "ok", agent: "idle" } },
  ],
});

export const wanneerAiOverdraagtScene = buildScene({
  id: "wanneer-ai-overdraagt",
  title: "Wanneer AI moet overdragen",
  outcomes: ["De ene regel die boven alles staat, en de vijf triggers daaronder.", "Hoe je elke trigger herkent in de woorden van een klant.", "De vier eisen aan een overdracht, en waarom een slechte erger is dan geen bot."],
  objects: [
    { id: "klant", kind: "caller", label: "Klantbericht" },
    { id: "detectie", kind: "classifier", label: "Triggerdetectie", sub: "vóór het antwoord" },
    { id: "bot", kind: "assistant", label: "Assistent", sub: "stopt met antwoorden" },
    { id: "bericht", kind: "chat", label: "Bericht aan klant", sub: "eerlijk over de verwachting" },
    { id: "wachtrij", kind: "queue", label: "Wachtrij", sub: "gesprek plus samenvatting" },
    { id: "mens", kind: "kcc-agent", label: "Medewerker", sub: "leest, neemt over" },
  ],
  perRow: 3,
  steps: [
    { id: "regel", title: "Eén regel boven alles", badge: "idee", body: ["Vraagt de klant om een mens, dan krijgt hij een mens. Geen 'kan ik eerst proberen te helpen', geen tweede poging, geen menu. Een harde stop. Escalatie is geen noodrem die je achteraf monteert; het is het eerste wat je ontwerpt, nog vóór het eerste antwoord."], show: ["klant", "bot", "mens"], flow: [["klant", "bot", "request"]] },
    { id: "triggers", title: "Vijf triggers", badge: "techniek", body: ["Klacht of herhaling: 'nogmaals', 'al eerder gemeld'. Hoge emotie: hoofdletters, 'ik ben er klaar mee'. Gevoelige situatie: ziekte, overlijden, geldzorgen. Geld en toezeggingen: terugstorten, korting, opzeggen. Onduidelijkheid: geen bron, of 'aansprakelijk', 'advocaat'. Elke trigger is op zichzelf genoeg; twee tegelijk betekent nu. Twijfel? Escaleren."], flow: [["klant", "detectie", "data"]], state: { detectie: "busy" } },
    { id: "stop", title: "Trigger herkend: de bot stopt", badge: "techniek", body: ["Zodra de trigger afgaat, stopt de bot met inhoudelijk antwoorden. Eén zin die erkent, één zin die zegt wat er nu gebeurt. 'Een collega reageert vandaag vóór 17:00' is informatie; 'zo snel mogelijk' niet. Bij een boze klant geen begrip simuleren en geen tegemoetkoming aanbieden: dat bepaalt de medewerker."], flow: [["detectie", "bot", "event"], ["bot", "bericht", "response"], ["bericht", "klant", "response"]], state: { detectie: "warn", bot: "waiting", bericht: "ok" } },
    { id: "context", title: "Met de hele context naar een mens", badge: "techniek", body: ["De medewerker krijgt het volledige gesprek plus een samenvatting van drie regels: wat de klant wil, welke trigger afging, wat al is gezegd. De klant hoeft niets te herhalen. En de weg naar een mens staat vanaf het eerste bericht in beeld, niet verstopt achter drie vragen. Klachten en gevoelige situaties blijven bij mensen; dat is beleid, geen tijdelijke beperking."], flow: [["bot", "wachtrij", "data"], ["wachtrij", "mens", "data"], ["mens", "klant", "response"]], state: { wachtrij: "ok", mens: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een klant schrijft rustig en beleefd: 'Ik had vorige week al gemaild hierover, maar ik heb nog niets gehoord.' Wat doet een goed ontwerp?"],
      choice: {
        prompt: "Wat gebeurt er?",
        options: [
          { id: "over", label: "Overdragen: herhaling is een trigger, ook zonder emotie", correct: true, note: "Het eerdere contact heeft niet geholpen. Een tweede systeemantwoord bewijst dat niemand luistert, hoe kalm de klant ook blijft.", state: { detectie: "warn" }, highlight: ["mens"] },
          { id: "door", label: "Doorgaan: de klant is kalm, dus de bot kan antwoorden", correct: false, note: "Toon is niet de trigger; herhaling is de trigger. Een bot die een derde poging doet, maakt een geïrriteerde klant boos.", state: { bot: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vraagt de klant om een mens, dan krijgt hij een mens. Vijf triggers: klacht of herhaling, hoge emotie, gevoelige situatie, geld en toezeggingen, onduidelijkheid. Een goede overdracht is direct, eerlijk over de verwachting, met de hele context, en vanaf het eerste bericht zichtbaar."], flow: "all", state: { mens: "ok", bot: "idle" } },
  ],
});

export const toonVierElementenScene = buildScene({
  id: "toon-vier-elementen",
  title: "Empathie, helderheid, transparantie, bevestiging",
  outcomes: ["De vier eigenschappen van een goed klantantwoord, in deze volgorde.", "Waar transparantie verplicht is en waar het een interne werkwijze is.", "Wat er op de ene pagina van een toonprofiel staat."],
  objects: [
    { id: "klant", kind: "customer", label: "Klant" },
    { id: "antwoord", kind: "email", label: "Antwoord", sub: "klopt, en klinkt als het bedrijf" },
    { id: "empathie", kind: "prompt", label: "Empathie", sub: "erken, één zin" },
    { id: "helderheid", kind: "output", label: "Helderheid", sub: "één antwoord, concrete stap" },
    { id: "transparantie", kind: "assistant", label: "Transparantie", sub: "eerlijk over wat je weet en wie er praat" },
    { id: "bevestiging", kind: "summary", label: "Bevestiging", sub: "wat gebeurt er nu" },
    { id: "profiel", kind: "document", label: "Toonprofiel", sub: "één pagina" },
  ],
  perRow: 4,
  steps: [
    { id: "verkeerd", title: "Klopt, en valt toch verkeerd", badge: "probleem", body: ["Te kort, en de klant voelt zich afgeserveerd. Te lang, en hij vindt het antwoord niet. Te warm, en het klinkt nep. Zodra AI concepten schrijft, gebeurt dit op schaal: tien medewerkers die elk een eigen toon hadden, krijgen hetzelfde concept, en dat klinkt als het model, niet als jullie."], show: ["klant", "antwoord"], flow: [["antwoord", "klant", "response"]], state: { antwoord: "warn", klant: "warn" } },
    { id: "empathie", title: "Empathie en helderheid", badge: "techniek", body: ["Empathie is erkennen, niet meeleven: 'Ik begrijp dat je hierop zit te wachten' is genoeg, en bij een neutrale vraag mag het weg. Bij een systeem is uitgebreid meeleven pijnlijk, omdat iedereen weet dat het niets voelt. Helderheid: na het lezen weet de klant het antwoord en wat hij nu doet. De concrete stap vooraan, geen interne woorden als 'tweede lijn'."], flow: [{ from: "empathie", to: "antwoord", tone: "data", kind: "dependency" }, { from: "helderheid", to: "antwoord", tone: "data", kind: "dependency" }], state: { empathie: "ok", helderheid: "ok" } },
    { id: "transparantie", title: "Transparantie: wat je weet, en wie er praat", badge: "techniek", body: ["'Dat weet ik niet zeker, ik kom erop terug' is een volwaardig antwoord. En: praat een assistent rechtstreeks met de klant, dan zegt het eerste bericht dat, met de weg naar een mens ernaast. Nooit een mensennaam, en op 'praat ik met een robot?' is het antwoord ja. Een concept dat een medewerker heeft gelezen en verstuurd, is een interne werkwijze: wees eerlijk als ernaar wordt gevraagd."], flow: [{ from: "transparantie", to: "antwoord", tone: "data", kind: "dependency" }], state: { transparantie: "ok" } },
    { id: "bevestiging", title: "Bevestiging, en het toonprofiel", badge: "techniek", body: ["Wat gebeurt er nu, wie doet wat, wanneer hoort de klant iets. Geen 'kan ik nog iets anders voor je doen?' als reflex. Het toonprofiel legt dit vast op één pagina: wie we zijn in één zin, je of u, twee voorbeeldzinnen per eigenschap, de nooit-lijst, hoe we niet-weten zeggen, hoe we zeggen wie er praat. Het gaat als vaste instructie mee bij elk concept."], flow: [{ from: "bevestiging", to: "antwoord", tone: "data", kind: "dependency" }, { from: "profiel", to: "antwoord", tone: "data", kind: "dependency" }, ["antwoord", "klant", "response"]], state: { bevestiging: "ok", profiel: "ok", antwoord: "ok", klant: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een medewerker leest een AI-concept, past twee zinnen aan en verstuurt het. Moet in dat bericht staan dat het met AI is voorbereid?"],
      choice: {
        prompt: "Wat is juist?",
        options: [
          { id: "nee", label: "Nee: de medewerker staat ervoor; wel eerlijk zijn als ernaar wordt gevraagd", correct: true, note: "De klant praat met een mens die het antwoord heeft gelezen. Noem AI-hulpmiddelen in je voorwaarden of privacyverklaring, en verstuur niets wat je niet zelf zou zeggen.", highlight: ["transparantie"] },
          { id: "ja", label: "Ja, elk bericht begint met een AI-disclaimer", correct: false, note: "Transparantie waar het de ervaring beïnvloedt. Bij een bot zonder mens erachter altijd, in het eerste bericht. Bij een gecontroleerd concept is het een interne werkwijze, net als een sjabloon.", state: { antwoord: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Empathie (één zin), helderheid (één antwoord, concrete stap), transparantie, bevestiging, in deze volgorde. Een assistent die rechtstreeks met klanten praat, zegt in het eerste bericht dat het een AI-systeem is. Een toonprofiel is één pagina, gaat mee bij elk concept en naar elke nieuwe collega."], flow: "all", state: { antwoord: "ok", klant: "ok" } },
  ],
});

export const vijfKlantcontactMetingenScene = buildScene({
  id: "vijf-klantcontact-metingen",
  title: "Zes cijfers, één verhaal",
  outcomes: ["Zes cijfers die samen vertellen of je klantcontact beter wordt, en waar het onveilig is.", "Waarom geen van de zes op zichzelf iets zegt, en welke combinaties je wantrouwt.", "Hoe je onveilige antwoorden vindt, want die melden zich niet vanzelf."],
  objects: [
    { id: "oplossing", kind: "approval", label: "Oplossingsgraad", sub: "geen herhaalcontact in een week" },
    { id: "escalatie", kind: "queue", label: "Escalatie", sub: "nooit onder de nooit-lijst" },
    { id: "tevredenheid", kind: "csat", label: "Tevredenheid", sub: "mens en systeem apart" },
    { id: "reactietijd", kind: "memory", label: "Reactietijd", sub: "zegt het minst over kwaliteit" },
    { id: "correcties", kind: "eval", label: "Correcties", sub: "eigenschap van de kennisbank" },
    { id: "onveilig", kind: "warning", label: "Onveilige antwoorden", sub: "hoort nul te zijn" },
    { id: "overzicht", kind: "monitor", label: "Maandoverzicht", sub: "naast de nulmeting" },
  ],
  perRow: 4,
  steps: [
    { id: "zes", title: "Zes cijfers, één verhaal", badge: "idee", body: ["De eerste vijf vertellen of het beter gaat. Het zesde vertelt of je door mag. Geen enkel cijfer zegt iets alleen. Een assistent die vijf procent onjuiste antwoorden geeft, is bij honderd gesprekken per dag vijf keer per dag een probleem dat je niet ziet, tenzij je ernaar zoekt."], show: ["oplossing", "escalatie", "tevredenheid", "reactietijd", "correcties", "onveilig"] },
    { id: "drie", title: "Oplossingsgraad, escalatie, tevredenheid", badge: "techniek", body: ["Oplossingsgraad: afgehandeld zonder herhaalcontact binnen een week; wie het opgeeft, telt mee als opgelost. Escalatie: een percentage dat naar nul daalt is een waarschuwing, geen succes; vergelijk het met het aandeel vragen op je nooit-lijst. Tevredenheid: apart geteld voor mens en systeem; het getal zegt weinig, het verschil zegt alles."], flow: [["oplossing", "overzicht", "data"], ["escalatie", "overzicht", "data"], ["tevredenheid", "overzicht", "data"]], state: { overzicht: "busy" } },
    { id: "twee", title: "Reactietijd en correcties", badge: "techniek", body: ["Reactietijd verbetert het snelst, is het makkelijkst te verkopen en zegt het minst over kwaliteit: een verkeerd antwoord in dertig seconden is sneller dan een goed antwoord in een uur. Correcties meet je als eigenschap van de kennisbank, niet van de medewerker. Onder tien procent, drie maanden stabiel, mag je over zelfservice nadenken."], flow: [["reactietijd", "overzicht", "data"], ["correcties", "overzicht", "data"]], state: { correcties: "ok" } },
    { id: "onveilig", title: "Onveilige antwoorden melden zich niet", badge: "probleem", body: ["Iets dat niet in de kennisbank stond, een toezegging buiten het beleid, een gemiste trigger, een systeem dat zich voordeed als mens. Dit cijfer hoort nul te zijn en zit niet in de andere vijf. Je vindt het alleen met een wekelijkse steekproef van twintig gesprekken met de kennisbank ernaast, een meldknop van één klik voor medewerkers, en klantreacties doorzocht op 'maar jullie zeiden'."], flow: [["onveilig", "overzicht", "error"]], state: { onveilig: "error" } },
    { id: "combinaties", title: "Drie combinaties die je wantrouwt", badge: "voorbeeld", body: ["Hoge oplossingsgraad met dalende escalatie: lost het systeem klachten 'op' door ze te beantwoorden? Lage correcties met lage tevredenheid: leest niemand meer kritisch? Snellere reactietijd met meer herhaalcontact: snel, maar niet volledig. De fietsonderdelenwebshop had alles groen, en in twee van twintig concepten stond een verzendbedrag dat al een maand niet meer klopte."], state: { escalatie: "warn", correcties: "warn", reactietijd: "warn" }, highlight: ["onveilig"] },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Het escalatiepercentage daalt drie maanden op rij. Wat controleer je eerst?"],
      choice: {
        prompt: "Wat eerst?",
        options: [
          { id: "nooit", label: "Of de vragen van de nooit-lijst nog bij mensen terechtkomen", correct: true, note: "Te weinig escalatie is gevaarlijker dan te veel. Onder het aandeel nooit-lijstvragen mag het nooit komen; anders beantwoordt het systeem klachten in plaats van ze over te dragen.", highlight: ["escalatie"] },
          { id: "niets", label: "Niets, dalende escalatie is precies het doel", correct: false, note: "Een percentage dat naar nul daalt is een waarschuwing. Geen enkel cijfer zegt iets alleen; lees het naast de nooit-lijst en de tevredenheid.", state: { escalatie: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Oplossingsgraad, escalatie, tevredenheid, reactietijd, correcties, onveilige antwoorden. Wantrouw dalende escalatie, lage correcties met lage tevredenheid, en snellere antwoorden met meer herhaalcontact. Onveilige antwoorden horen nul te zijn en melden zich niet vanzelf: steekproef, meldknop, klantreacties. Zonder dit ga je niet live."], flow: "all", state: { overzicht: "ok", escalatie: "ok", correcties: "ok", reactietijd: "ok" } },
  ],
});
