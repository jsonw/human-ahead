import { buildScene } from "../patterns";

/**
 * Scènes voor de lessen van cursus 01 · AI voor ondernemers die nog geen
 * scène hadden (visual-first, golf 1–5).
 * Elke export eindigt op `Scene` en is gebouwd met `buildScene`; het register leest alle exports.
 * Elke zin in `body` komt uit de les; het bedrijfsvoorbeeld zit in de `sub`-labels en de callouts.
 */

/**
 * Vaste plaatsing op een ruimer raster dan het slangraster: kolom (links naar
 * rechts op het scherm) en rij (naar voren). Zo past elk label met
 * ondertitel tussen de rijen, ook in de samenvatting waar alles actief is.
 */
const COL = 3.0;
const ROW = 5.6;
const g = (col: number, row: number): [number, number] => {
  const t = col * COL;
  const d = row * ROW;
  return [Math.round((t + d) * 100) / 100, Math.round((-t + d) * 100) / 100];
};

/** Module 2 · Chatbots en AI-assistenten (read). Stapsgewijze uitleg: drie generaties. */
export const chatbotsEnAiAssistantsScene = buildScene({
  id: "chatbots-en-ai-assistants",
  title: "Chatbots en AI-assistenten",
  objective: "Drie generaties gespreksvensters naast elkaar: het verschil zit niet in het model, maar in wat het model te lezen krijgt.",
  outcomes: [
    "Het verschil tussen de FAQ-bot van tien jaar geleden en een assistent die jouw documenten meeleest.",
    "De drie vragen die bepalen wat een assistent voor je kan: wat leest hij mee, wat onthoudt hij, wat mag hij doen?",
    "Waarom de kwaliteit van een assistent vooral afhangt van wat jij hem geeft.",
  ],
  objects: [
    { id: "klant", kind: "caller", label: "Klantvraag", sub: "warmtepomp in jaren-30-woning?", at: g(-1.3, 1.25) },
    { id: "faq", kind: "workflow", label: "FAQ-bot", sub: "beslisboom, vaste antwoorden", at: g(-1.95, 0) },
    { id: "chat", kind: "ai-model", label: "Chat-assistent", sub: "weet niets van jouw bedrijf", at: g(-0.65, 0) },
    { id: "assistent", kind: "assistant", label: "Assistent met context", sub: "leest jouw materiaal mee", at: g(0.65, 0) },
    { id: "map", kind: "folder", label: "Projectmap", sub: "prijslijst, vragen, offertes", at: g(1.3, 1.25) },
    { id: "concept", kind: "output", label: "Conceptantwoord", sub: "op een klantmail", at: g(0.0, 1.25) },
    { id: "geheugen", kind: "memory", label: "Geheugen", sub: "wat bewaart hij over je?", at: g(1.95, 0) },
  ],
  steps: [
    {
      id: "drie",
      title: "Drie generaties, naast elkaar",
      badge: "idee",
      body: ["'Chatbot' en 'AI-assistent' worden door elkaar gebruikt, maar het zijn verschillende generaties technologie met totaal verschillende mogelijkheden. Er zijn drie generaties, en ze bestaan alle drie nog naast elkaar. Wie ze verwart, verwacht óf te veel van de klikbot op een website, óf te weinig van de assistent die hij al in zijn abonnement heeft zitten."],
      show: ["faq", "chat", "assistent"],
      flow: [{ from: "faq", to: "chat", kind: "arrow" }, { from: "chat", to: "assistent", kind: "arrow" }],
    },
    {
      id: "faq",
      title: "Generatie één: de FAQ-bot",
      badge: "probleem",
      body: ["Een beslisboom met een gesprekslaagje erover. Hij herkent trefwoorden en geeft het antwoord dat iemand ervoor heeft ingetypt. Hij verzint niets, maar hij begrijpt ook niets. Stel een vraag die niet in de boom zit en je krijgt 'Dat heb ik niet begrepen.'"],
      callout: { title: "Van Dijk Installatie", body: "Klanten vragen de websitechatbot: 'doen jullie ook warmtepompen in een jaren-30-woning?' en krijgen 'Ik heb u niet begrepen. Kies een onderwerp.' Generatie één. De eigenaar vindt het gênant en wil 'een betere AI-chatbot'." },
      flow: [["klant", "faq", "request"]],
      state: { faq: "warn" },
    },
    {
      id: "chat",
      title: "Generatie twee: de chat-assistent",
      badge: "techniek",
      body: ["Een taalmodel achter een gesprekvenster. Het antwoordt op vrijwel elke vraag in vloeiende taal, over elk onderwerp. Maar het model kent alleen wat het tijdens de training heeft gezien, plus wat jij in het gesprek typt. Over jouw bedrijf weet het niets."],
      flow: [["chat", "concept", "response"]],
      state: { concept: "warn" },
      dim: ["faq"],
    },
    {
      id: "context",
      title: "Generatie drie: de assistent met context",
      badge: "techniek",
      body: ["Hetzelfde taalmodel, maar nu met toegang tot materiaal: documenten die je uploadt, een projectmap met je huisstijl en prijslijst, een zoekfunctie voor actuele informatie. Het verschil met generatie twee is niet het model. Het verschil is wat het model te lezen krijgt."],
      flow: [["map", "assistent", "data"], ["assistent", "concept", "response"]],
      state: { assistent: "ok", concept: "ok" },
      dim: ["chat"],
    },
    {
      id: "vragen",
      title: "Drie vragen bij elk gesprekvenster",
      badge: "techniek",
      body: [
        "Wat leest hij mee? Alleen je vraag: generatie twee, algemene antwoorden. Je documenten, je website, actuele zoekresultaten: generatie drie, specifieke antwoorden.",
        "Wat onthoudt hij? Niets na dit gesprek, een projectmap die je zelf vult, of een geheugen dat zelf bijhoudt wat je vertelt. Dat laatste bepaalt ook wat er over je bedrijf wordt opgeslagen: controleer de instellingen. Wat mag hij doen? Zodra het antwoord 'doen' is, ben je bij agents.",
      ],
      flow: [{ from: "assistent", to: "geheugen", tone: "data", kind: "exchange" }],
      state: { geheugen: "warn" },
      highlight: ["map"],
    },
    {
      id: "voorbeeld",
      title: "Van Dijk vult een projectmap",
      badge: "voorbeeld",
      body: [
        "Voordat de eigenaar een nieuwe chatbot koopt, stelt hij de drie vragen aan wat hij al heeft: het betaalde account van de kantoormedewerker. Wat leest het mee? Alles wat ze erin zet. Ze maakt een projectmap met de prijslijst, de twintig meest gestelde klantvragen en de drie standaardoffertes.",
        "Vanaf dat moment schrijft de assistent conceptantwoorden op klantmails die klinken als Van Dijk en kloppen met de prijslijst. De website-chatbot vervangen ze pas later.",
      ],
      callout: { title: "De praktische conclusie", body: "Een assistent zonder jouw materiaal is een goede generalist. Een assistent mét jouw materiaal is een collega die de dossiers heeft gelezen. Het verschil zit in tien minuten werk van jou." },
      flow: [["klant", "assistent", "request"], ["map", "assistent", "data"], ["assistent", "concept", "response"]],
      state: { map: "ok", concept: "ok" },
      highlight: ["assistent"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je assistent geeft een algemeen antwoord over jouw branche. Wat is de eerste verbetering die je probeert?"],
      choice: {
        prompt: "Een algemeen antwoord. Wat probeer je eerst?",
        options: [
          { id: "materiaal", label: "Materiaal meegeven: documenten, voorbeelden, een projectmap", correct: true, note: "Het model is niet het probleem, de context is het probleem. Geef eerst het materiaal en stel daarna dezelfde vraag. Nu beoordeel je generatie drie in plaats van generatie twee.", flow: [["map", "assistent", "data"], ["assistent", "concept", "response"]], state: { concept: "ok" }, highlight: ["map"] },
          { id: "model", label: "Een betere AI-chatbot of een zwaarder model kopen", correct: false, note: "Het verschil met generatie twee is niet het model. Het verschil is wat het model te lezen krijgt. Een assistent zonder jouw materiaal blijft een generalist.", flow: [["chat", "concept", "response"]], state: { concept: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie generaties bestaan naast elkaar: FAQ-bot (regels), chat-assistent (generatief, algemeen) en assistent met context (leest jouw materiaal). Stel bij elk venster drie vragen: wat leest hij mee, wat onthoudt hij, wat mag hij doen? De kwaliteit van een assistent hangt meer af van het meegegeven materiaal dan van het model. Controleer de geheugen- en gegevensinstellingen van je eigen assistent."],
      flow: "all",
      state: { faq: "idle", chat: "idle", assistent: "ok", map: "ok", concept: "ok", geheugen: "idle" },
    },
  ],
});

/** Module 2 · Reasoning-modellen (read). Vergelijking: direct antwoorden of eerst nadenken. */
export const reasoningModellenScene = buildScene({
  id: "reasoning-modellen",
  title: "Reasoning-modellen",
  objective: "Dezelfde opgave naar twee modellen: wanneer tussenstappen het antwoord beter maken, en wanneer ze alleen tijd kosten.",
  outcomes: [
    "Wat een reasoning-model anders doet dan een standaardmodel, en wat het níet anders doet.",
    "Drie kenmerken van een taak die bepalen of nadenken loont.",
    "Waarom 'altijd het sterkste model' een dure gewoonte is.",
  ],
  objects: [
    { id: "regels", kind: "guardrail", label: "Randvoorwaarden", sub: "geen donderdag, zwaar verspreid", at: g(-2.4, 0.5) },
    { id: "taak", kind: "prompt", label: "Opgave", sub: "Mira: traject van zes weken", at: g(-1, 0.5) },
    { id: "standaard", kind: "ai-model", label: "Standaardmodel", sub: "antwoordt direct", at: g(0.4, 0) },
    { id: "antwoord", kind: "output", label: "Programma", sub: "voldoet, of voldoet niet", at: g(1.8, 0.5) },
    { id: "reasoning", kind: "decision", label: "Reasoning-model", sub: "denkt eerst, antwoordt dan", at: g(0.4, 1) },
    { id: "stappen", kind: "summary", label: "Tussenstappen", sub: "ook voorspelde tekst", at: g(0.4, 2) },
  ],
  steps: [
    {
      id: "keuze",
      title: "Snel, of eerst nadenken",
      badge: "idee",
      body: ["De meeste assistenten bieden tegenwoordig een keuze: een snel standaardmodel of een model dat 'nadenkt' voordat het antwoordt. Veel mensen kiezen uit voorzichtigheid altijd het zwaarste. Andersom komt ook voor: iemand laat een standaardmodel een lastige planning maken en krijgt tegenstrijdigheden. In beide gevallen is niet het model het probleem, maar de keuze ervoor."],
      show: ["taak", "standaard", "reasoning"],
    },
    {
      id: "standaard",
      title: "Een standaardmodel antwoordt direct",
      badge: "techniek",
      body: ["Een standaardmodel voorspelt direct het antwoord, woord voor woord. Snel, goedkoper, uitstekend in toon, stijl, herschrijven en samenvatten. Maar het verliest de draad bij veel voorwaarden tegelijk, en het checkt zichzelf niet."],
      flow: [["taak", "standaard", "request"], ["standaard", "antwoord", "response"]],
      state: { standaard: "ok" },
    },
    {
      id: "reasoning",
      title: "Een reasoning-model denkt eerst",
      badge: "techniek",
      body: ["Een reasoning-model doet iets ertussen: het produceert eerst een reeks tussenstappen (het probleem uiteenleggen, opties afwegen, zichzelf corrigeren) en schrijft pas daarna het antwoord. Soms krijg je die tussenstappen te zien, soms alleen een samenvatting ervan."],
      flow: [["taak", "reasoning", "request"], { from: "reasoning", to: "stappen", tone: "response", kind: "exchange" }, ["reasoning", "antwoord", "response"]],
      state: { reasoning: "busy" },
      dim: ["standaard"],
    },
    {
      id: "kennis",
      title: "Nadenken is geen nieuwe kennis",
      badge: "probleem",
      body: [
        "Die tussenstappen zijn óók voorspelde tekst. Het model gaat niet ineens iets weten wat het eerder niet wist. Het geeft zichzelf meer ruimte om een probleem in delen op te lossen, en dat helpt bij problemen die uit delen bestaan.",
        "Bij een feit dat het model niet heeft, helpt nadenken niets. Dan verzint het alleen uitgebreider.",
      ],
      state: { reasoning: "idle", stappen: "warn" },
      highlight: ["stappen"],
    },
    {
      id: "kenmerken",
      title: "Drie kenmerken: twee of meer, dan nadenken",
      badge: "techniek",
      body: [
        "Meerdere stappen die van elkaar afhangen. Randvoorwaarden die tegelijk moeten gelden. Een controleerbaar antwoord. Heeft je taak er twee of meer, kies dan het reasoning-model.",
        "En de omgekeerde regel: bij stijl, toon, varianten, samenvatten en herschrijven kies je het standaardmodel. Daar is niets om over na te denken; het is een patroon.",
      ],
      callout: { title: "De collega-test", body: "Zou je deze taak aan een collega geven met de woorden 'typ dat even uit' of met 'denk daar eens rustig over na'? Het eerste is een standaardmodel. Het tweede een reasoning-model." },
      flow: [{ from: "regels", to: "taak", kind: "dependency" }],
      state: { regels: "ok", stappen: "idle" },
      highlight: ["regels"],
    },
    {
      id: "voorbeeld",
      title: "Mira plant een groepstraject",
      badge: "voorbeeld",
      body: [
        "Mira ontwerpt een groepstraject van zes weken voor nieuwe teamleiders. Zes sessies die op elkaar bouwen, twee deelnemers kunnen niet op donderdag, de zwaarste thema's niet in week één en niet achter elkaar, elke week een huiswerkopdracht van maximaal een half uur.",
        "Met een standaardmodel staan de zware thema's toch in week vier en vijf en komt de donderdag drie keer voor. Met een reasoning-model haalt het programma alle voorwaarden, met een toelichting waarom week drie een lichter thema heeft gekregen.",
      ],
      callout: { title: "Diezelfde week", body: "Mira laat haar nieuwsbrief herschrijven in een warmere toon. Standaardmodel, twintig seconden, klaar." },
      flow: [["taak", "standaard", "request"], ["standaard", "antwoord", "response"], ["taak", "reasoning", "request"], { from: "reasoning", to: "stappen", tone: "response", kind: "exchange" }, ["reasoning", "antwoord", "response"]],
      state: { standaard: "warn", reasoning: "ok", antwoord: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je wilt het uurtarief van een concurrent weten. Helpt een reasoning-model hier?"],
      choice: {
        prompt: "Een feit dat het model niet heeft. Helpt nadenken?",
        options: [
          { id: "nee", label: "Nee: zoeken of vragen helpt, nadenken niet", correct: true, note: "Het is een feit dat het model niet heeft; nadenken verandert daar niets aan, zoeken of vragen wel.", highlight: ["taak"], dim: ["reasoning", "stappen"] },
          { id: "ja", label: "Ja: meer tussenstappen geven een beter antwoord", correct: false, note: "De tussenstappen zijn ook voorspelde tekst. Bij een feit dat het model niet heeft, verzint het alleen uitgebreider.", flow: [["taak", "reasoning", "request"], { from: "reasoning", to: "stappen", tone: "response", kind: "exchange" }, ["reasoning", "antwoord", "response"]], state: { stappen: "warn", antwoord: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een reasoning-model redeneert in tussenstappen voordat het antwoordt; die stappen zijn ook voorspelde tekst, geen nieuwe kennis. Kies het bij twee of meer van: afhankelijke stappen, gelijktijdige randvoorwaarden, controleerbaar resultaat. Stijl, toon, herschrijven en samenvatten: standaardmodel. Sneller, goedkoper, even goed. De collega-test: 'typ dat even uit' of 'denk daar eens over na'."],
      flow: "all",
      state: { regels: "ok", standaard: "ok", reasoning: "ok", stappen: "idle", antwoord: "ok" },
    },
  ],
});

/** Module 2 · AI, AGI en superintelligentie (read). Beslisboom: drie bakjes voor elke bewering. */
export const aiAgiEnSuperintelligenceScene = buildScene({
  id: "ai-agi-en-superintelligence",
  title: "AI, AGI en superintelligentie",
  objective: "Drie beweringen, drie bakjes: wat je zelf kunt testen, wat je volgt, en wat buiten je planning blijft.",
  outcomes: [
    "Wat AI, AGI en superintelligentie betekenen, en waarom alleen de eerste term iets beschrijft dat je kunt kopen.",
    "Een manier om elke krantenkop of verkooppitch in drie bakjes te sorteren: aangetoond, in ontwikkeling, speculatie.",
    "Wat je als ondernemer wél kunt doen met onzekerheid over de toekomst.",
  ],
  objects: [
    { id: "collega", kind: "employee", label: "Collega", sub: "eisen in een kwartier", at: g(-1.95, 0) },
    { id: "test", kind: "eval", label: "Eigen test", sub: "Studio Noord: een uur", at: g(-0.65, 0) },
    { id: "demo", kind: "video", label: "Demo", sub: "interieur uit een plattegrond", at: g(0.65, 0) },
    { id: "podcast", kind: "voice", label: "Podcast", sub: "'binnen vijf jaar overbodig'", at: g(1.95, 0) },
    { id: "speculatie", kind: "warning", label: "Speculatie", sub: "meningen over de toekomst", at: g(1.3, 1.25) },
    { id: "ontwikkeling", kind: "monitor", label: "In ontwikkeling", sub: "demo's, onderzoek, omstreden", at: g(0.0, 1.25) },
    { id: "aangetoond", kind: "approval", label: "Aangetoond", sub: "werkt nu, zelf te testen", at: g(-1.3, 1.25) },
  ],
  steps: [
    {
      id: "termen",
      title: "Drie termen, één om te kopen",
      badge: "idee",
      body: [
        "AI is de verzamelnaam. Wat er vandaag bestaat is zonder uitzondering smalle AI: heel goed in een afgebakend soort taken, zonder algemeen begrip van de wereld. Dit is wat je koopt, test en inzet.",
        "AGI is een hypothetisch systeem dat vrijwel elke intellectuele taak minstens zo goed kan als een mens. Er is geen algemeen aanvaarde definitie; het is een doelstelling, geen product. Superintelligentie is speculatie over wat er na AGI zou kunnen komen. Er is niets om te kopen, te testen of in te plannen.",
      ],
      show: ["aangetoond", "speculatie"],
      state: { aangetoond: "ok", speculatie: "warn" },
    },
    {
      id: "bakjes",
      title: "Beweringen springen van bakje naar bakje",
      badge: "probleem",
      body: ["Deze termen lopen in gesprekken door elkaar. Een nieuw model dat beter scoort op een test wordt 'een stap naar AGI' genoemd. Een gebrekkige chatbot wordt gebruikt als bewijs dat 'AI overschat is'. Beide redeneringen springen van bakje naar bakje. Daarom sorteer je elke bewering in drie bakjes: aangetoond, in ontwikkeling, speculatie."],
      callout: { title: "Studio Noord", body: "Sam krijgt in één week drie dingen te zien: een aangekondigde functie die complete interieurs genereert, een podcast waarin iemand stelt dat interieurontwerpers binnen vijf jaar overbodig zijn, en een collega die met een assistent in een kwartier een programma van eisen uit een rommelig klantgesprek haalt." },
      show: ["collega", "demo", "podcast", "ontwikkeling"],
      state: { aangetoond: "idle", speculatie: "idle" },
    },
    {
      id: "aangetoond",
      title: "Kun je het vandaag zelf uitproberen?",
      badge: "techniek",
      body: [
        "Kun je het vandaag zelf uitproberen op een eigen taak? Dan is het aangetoond, en is de enige relevante vraag of het voor jóuw taak werkt. Testen kost een uur.",
        "Het programma van eisen uit het klantgesprek is aangetoond: Sam probeert het dezelfde dag en het werkt.",
      ],
      flow: [["collega", "test", "request"], ["test", "aangetoond", "ok"]],
      state: { test: "ok", aangetoond: "ok" },
    },
    {
      id: "ontwikkeling",
      title: "Een demo is nog geen gereedschap",
      badge: "techniek",
      body: [
        "Bestaat het als demo, onderzoeksresultaat of aankondiging, maar nog niet als iets wat jij kunt gebruiken? In ontwikkeling. Interessant om te volgen, niet om op te plannen. Demo's laten het beste geval zien.",
        "De aangekondigde functie is in ontwikkeling: de voorbeelden zijn demo's. Sam vraagt een proefperiode aan en oordeelt op haar eigen plattegronden.",
      ],
      flow: [{ from: "demo", to: "ontwikkeling", kind: "dependency" }, ["demo", "test", "data"]],
      state: { demo: "warn", test: "busy" },
    },
    {
      id: "speculatie",
      title: "'Binnen een paar jaar' is speculatie",
      badge: "techniek",
      body: [
        "Gaat het over wat AI 'binnen een paar jaar' zal kunnen, of over wat het voor de wereld betekent? Speculatie, ook als het van een bekende naam komt. Experts verschillen hier sterk van mening, en dat is een signaal: er is geen feit om te kennen.",
        "Twee woorden die bijna altijd op bakje drie wijzen: 'onvermijdelijk' en 'nooit'. De podcast krijgt geen plek in de planning, wel in een goed gesprek met het team over wat hun vak onderscheidt.",
      ],
      flow: [{ from: "podcast", to: "speculatie", kind: "dependency" }],
      state: { podcast: "warn", speculatie: "warn" },
    },
    {
      id: "beslissen",
      title: "Beslis op bakje één",
      badge: "idee",
      body: [
        "Je beslist op bakje één. Je volgt bakje twee. Bakje drie is interessant, maar geen basis voor een investering. Je hoeft niet te weten waar AI over tien jaar staat om te weten wat je er volgende maand mee doet.",
        "Kies op criteria, niet op namen. Vermijd lock-in waar het kan. Herbeoordeel op een vaste datum: elk half jaar een uur. Bouw je oordeel op eigen tests: een uur zelf proberen zegt meer dan tien artikelen.",
      ],
      callout: { title: "Wat wél een feit is", body: "Dat modellen de afgelopen jaren snel beter zijn geworden, is aangetoond. Dat die ontwikkeling in hetzelfde tempo doorgaat, is een verwachting. Dat ze ergens uitkomt wat we AGI zouden noemen, is speculatie." },
      state: { aangetoond: "ok", test: "ok" },
      highlight: ["aangetoond"],
      dim: ["podcast", "speculatie"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een aanbieder zegt dat zijn product 'AGI-niveau' presteert op klantenservice. In welk bakje hoort die claim, en wat vraag je?"],
      choice: {
        prompt: "Een claim van 'AGI-niveau'. Welk bakje?",
        options: [
          { id: "speculatie", label: "Speculatie; je vraagt een proef op je eigen klantvragen", correct: true, note: "De term AGI heeft geen aanvaarde definitie, dus de claim zelf is speculatie. Je vraagt om een proef op je eigen klantvragen, want alleen bakje één telt.", state: { test: "ok" }, highlight: ["test"] },
          { id: "aangetoond", label: "Aangetoond; het is een product dat je kunt kopen", correct: false, note: "Aangetoond is wat je vandaag zelf kunt uitproberen op een eigen taak. Een claim over 'AGI-niveau' heeft geen aanvaarde definitie; alleen een proef op je eigen klantvragen zegt iets.", state: { aangetoond: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["AI bestaat en is smal; AGI is een hypothetisch doel zonder aanvaarde definitie; superintelligentie is speculatie over wat daarna zou komen. Sorteer elke bewering in drie bakjes: aangetoond (zelf te testen), in ontwikkeling (demo's), speculatie (meningen). Beslis op bakje één, volg bakje twee, laat bakje drie buiten je planning. Omgaan met onzekerheid: criteria boven namen, geen lock-in, vaste herbeoordelingsdatum, eigen tests."],
      flow: "all",
      state: { collega: "idle", demo: "idle", podcast: "idle", test: "ok", aangetoond: "ok", ontwikkeling: "idle", speculatie: "idle" },
    },
  ],
});

/** Module 3 · Het speelveld: OpenAI, Anthropic, Google en open modellen (read). Architectuur: model, product, kanaal. */
export const hetSpeelveldOpenaiAnthropicGoogleEnOpenModellenScene = buildScene({
  id: "het-speelveld-openai-anthropic-google-en-open-modellen",
  title: "Het speelveld: OpenAI, Anthropic, Google en open modellen",
  objective: "Vier makers, drie lagen: waarom je dagelijkse keuze meestal op product en kanaal valt, niet op het model.",
  outcomes: [
    "Wie de belangrijkste modellen maakt en waar elke aanbieder zich op richt.",
    "Het verschil tussen een model, een product en een distributiekanaal, en waarom je dat uit elkaar moet houden.",
    "Waarom 'welk model is het beste?' geen antwoord heeft, en welke vraag wel.",
  ],
  objects: [
    { id: "openai", kind: "ai-model", label: "OpenAI", sub: "ChatGPT: breedste allrounder", at: g(-1.5, 0) },
    { id: "anthropic", kind: "ai-model", label: "Anthropic", sub: "Claude: tekst en documenten", at: g(-0.5, 0) },
    { id: "google", kind: "ai-model", label: "Google", sub: "Gemini: verweven met Workspace", at: g(0.5, 0) },
    { id: "open", kind: "server", label: "Open modellen", sub: "via een leverancier", at: g(1.5, 0) },
    { id: "kanaal", kind: "tool", label: "Kanaal", sub: "Gemini in Gmail, Copilot", at: g(1, 1) },
    { id: "team", kind: "team", label: "Team", sub: "Studio Noord: Workspace", at: g(0, 2) },
    { id: "product", kind: "chat", label: "Product", sub: "de app eromheen", at: g(-1, 1) },
  ],
  steps: [
    {
      id: "vier",
      title: "Vier groepen, een momentopname",
      badge: "idee",
      body: [
        "Op het moment van schrijven zijn er vier groepen die ertoe doen voor een klein bedrijf. OpenAI: de breedste allrounder en het makkelijkste om mee te beginnen. Anthropic: sterk voor wie veel met tekst en documenten werkt. Google: de logische keuze als je bedrijf in Google Workspace leeft. Open modellen: interessant zodra privacy of volume de doorslag geeft, meestal via een leverancier.",
        "Lees dit als een momentopname; de details verschuiven, de indeling blijft.",
      ],
      show: ["openai", "anthropic", "google", "open"],
    },
    {
      id: "product",
      title: "Model en product",
      badge: "techniek",
      body: [
        "Het model is de motor: hoe goed het redeneert, schrijft, leest. Het product is de app eromheen: projecten, geheugen, bijlagen, zoekfunctie, delen met collega's. Hetzelfde model kan in meerdere producten en kanalen zitten. Jij kiest meestal op de middelste laag.",
        "'Open' betekent niet altijd vrij te gebruiken: lees de licentie.",
      ],
      flow: [["openai", "product", "response"], ["anthropic", "product", "response"], ["google", "product", "response"], ["open", "product", "response"]],
      state: { product: "ok" },
    },
    {
      id: "kanaal",
      title: "Kanaal: waar het verschijnt",
      badge: "techniek",
      body: ["Het kanaal is waar het in je dagelijkse software opduikt. Microsoft Copilot is geen eigen modelmaker in deze zin, maar het kanaal waarmee modellen van OpenAI (en andere) in Word, Outlook, Teams en Windows terechtkomen. Voor veel kantoren is dat de plek waar ze AI voor het eerst tegenkomen, zonder er bewust voor te kiezen."],
      flow: [["openai", "kanaal", "response"], ["google", "kanaal", "response"]],
      state: { kanaal: "ok" },
    },
    {
      id: "gebruik",
      title: "Een beter model in een app die niemand opent",
      badge: "probleem",
      body: ["Een 'beter model' in een slechter product levert je minder op dan andersom. En een prima model in een kanaal dat je team al gebruikt, wint het vaak van een beter model in een losse app die niemand opent."],
      callout: { title: "Over ranglijsten en benchmarks", body: "Benchmarks meten prestaties op gestandaardiseerde tests, niet jouw offertes, jouw klantmails of jouw privacy-eisen. Een paar procent verschil op een test merk je in de praktijk niet. Het verschil tussen een product dat je team wél en níet gebruikt, merk je elke dag." },
      flow: [{ from: "kanaal", to: "team", tone: "response", kind: "exchange" }, { from: "product", to: "team", tone: "response", kind: "exchange" }],
      state: { team: "ok", product: "warn" },
    },
    {
      id: "kaart",
      title: "Een bericht op de kaart zetten",
      badge: "techniek",
      body: [
        "Over welke laag gaat het? Een nieuw model, een nieuwe functie of een nieuwe plek waar het verschijnt? Modelnieuws is het minst relevant voor je dagelijkse keuze. Welke groep? Dat zegt meteen iets over wat je mag verwachten.",
        "Wat verandert er voor mijn drie belangrijkste taken? Niets? Dan is het nieuws, geen reden om te wisselen. En schrijf de datum erbij: alles wat je over het speelveld opschrijft is een momentopname.",
      ],
      state: { product: "idle" },
      highlight: ["product", "kanaal"],
    },
    {
      id: "voorbeeld",
      title: "Studio Noord blijft in Workspace",
      badge: "voorbeeld",
      body: ["Studio Noord werkt volledig in Google Workspace. Een ontwerper leest dat een ander model 'beter schrijft' en wil overstappen. Sam legt het op de kaart: het nieuws gaat over de modellaag. Twee van hun drie belangrijkste taken gebeuren in Google-software. Een beter model in een losse app betekent kopiëren en plakken, elke dag."],
      callout: { title: "Besluit, met de datum erbij", body: "Gemini in Workspace blijft de standaard voor het team. Voor de langere ontwerpvoorstellen test één ontwerper een maand het andere product. Als het verschil groot genoeg is om het kopiëren waard te maken, horen ze het dan." },
      flow: [["google", "kanaal", "response"], { from: "kanaal", to: "team", tone: "response", kind: "exchange" }],
      state: { google: "ok", kanaal: "ok", team: "ok" },
      dim: ["openai", "open"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een ander model scoort hoger op een benchmark. Is dat een reden om te wisselen?"],
      choice: {
        prompt: "Een hogere benchmarkscore. Wissel je?",
        options: [
          { id: "nee", label: "Meestal niet: een benchmark meet niet jouw taken", correct: true, note: "Een benchmark meet niet jouw taken, privacy-eisen of integraties. Een klein verschil op een test weegt niet op tegen het gemak van een product dat je team al gebruikt.", state: { team: "ok" }, highlight: ["kanaal"] },
          { id: "ja", label: "Ja: een hogere score is een beter resultaat", correct: false, note: "Een paar procent verschil op een test merk je in de praktijk niet. Een beter model in een losse app die niemand opent, levert je minder op.", state: { product: "warn", team: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vier groepen: OpenAI (breedste allrounder), Anthropic (tekst en documenten), Google (Workspace-ecosysteem), open modellen (controle en volume, via een leverancier). Copilot is het kanaal waarmee veel kantoren AI tegenkomen. Kies op drie lagen: model (motor), product (app), kanaal (waar het verschijnt). Je dagelijkse keuze zit meestal op product en kanaal. Benchmarks meten tests, niet jouw taken. Zet een datum bij elke kaart die je tekent."],
      flow: "all",
      state: { openai: "idle", anthropic: "idle", google: "idle", open: "idle", product: "ok", kanaal: "ok", team: "ok" },
    },
  ],
});

/** Module 3 · Search-first AI-producten (read). Geanimeerd proces: vraag, zoeken, bronnen, antwoord, klik. */
export const searchFirstAiProductenScene = buildScene({
  id: "search-first-ai-producten",
  title: "Search-first AI-producten",
  objective: "Een vraag die eerst zoekt en dan antwoordt: de gekozen bronnen bepalen het antwoord, en de officiële bron lees je zelf.",
  outcomes: [
    "Hoe een search-first product werkt: eerst zoeken, dan antwoorden, met bronnen.",
    "Wanneer je als gebruiker voor zo'n product kiest en wat je er altijd bij doet.",
    "Wat het voor je vindbaarheid betekent dat klanten een antwoord krijgen in plaats van tien links.",
  ],
  objects: [
    { id: "ondernemer", kind: "owner", label: "Ondernemer", sub: "Van Dijk: subsidieregeling", at: g(-1.5, 0) },
    { id: "zoeken", kind: "retrieval", label: "Zoeken", sub: "zoekopdrachten op het web", at: g(-0.5, 0) },
    { id: "bronnen", kind: "doc-stack", label: "Gekozen bronnen", sub: "drie officieel, één oude blog", at: g(0.5, 0) },
    { id: "antwoord", kind: "summary", label: "Antwoord met citaties", sub: "dezelfde zelfverzekerde toon", at: g(1.5, 0) },
    { id: "officieel", kind: "document", label: "Officiële bron", sub: "zelf geopend en gelezen", at: g(-0.5, 1) },
    { id: "concurrent", kind: "browser", label: "Pagina concurrent", sub: "beantwoordt precies die vraag", at: g(0.5, -1) },
    { id: "website", kind: "browser", label: "Jouw website", sub: "niet genoemd", at: g(-0.5, -1) },
  ],
  steps: [
    {
      id: "idee",
      title: "Eerst zoeken, dan antwoorden",
      badge: "idee",
      body: ["Een taalmodel voorspelt en zoekt niet op. Search-first producten laten het model eerst zoeken en daarna antwoorden op basis van wat het vond. Perplexity, Google AI Overviews en ChatGPT Search werken zo; ook Gemini en Copilot kunnen zoeken. Het principe is overal hetzelfde."],
      show: ["ondernemer", "zoeken", "bronnen", "antwoord"],
    },
    {
      id: "proces",
      title: "De derde stap bepaalt alles",
      badge: "techniek",
      body: ["Jouw vraag in gewone taal wordt een reeks zoekopdrachten op het web. Het product leest een handvol pagina's en schrijft een samenvatting met verwijzingen. De derde stap bepaalt alles: welke pagina's het model te lezen krijgt, bepaalt wat het antwoordt."],
      flow: [["ondernemer", "zoeken", "request"], ["zoeken", "bronnen", "request"], ["bronnen", "antwoord", "data"]],
      state: { antwoord: "ok" },
      highlight: ["bronnen"],
    },
    {
      id: "grens",
      title: "Wat het wel en niet oplost",
      badge: "probleem",
      body: [
        "Wat dit wel oplost: het model hoeft geen telefoonnummer of regeling meer te verzinnen; het kan er een opzoeken. Wat dit niet oplost: het antwoord blijft een samenvatting.",
        "Als de gekozen bronnen fout, verouderd of commercieel gekleurd zijn, is de samenvatting dat ook, in dezelfde zelfverzekerde toon. En samenvatten is zelf een stap waarin nuance verloren gaat.",
      ],
      state: { bronnen: "warn", antwoord: "warn" },
    },
    {
      id: "gebruiker",
      title: "Goed startpunt, slecht eindpunt",
      badge: "techniek",
      body: [
        "Feitvraag met een antwoord dat ergens vastligt of actueel is? Search-first. Vormvraag, zoals herschrijven of structureren? Gewone assistent; zoeken voegt alleen ruis toe.",
        "Altijd bij een search-first antwoord: bekijk wélke bronnen zijn gebruikt. Een overheidspagina, een vakblad en een leveranciersblog wegen niet hetzelfde. Open minstens de bron achter het onderdeel dat voor jou het meest telt.",
      ],
      callout: { title: "De regel die blijft", body: "Een search-first antwoord is een goed startpunt voor een feitvraag en een slecht eindpunt. Bij alles wat ertoe doet (geld, recht, gezondheid, een klant) klik je door en lees je de bron zelf." },
      flow: [{ from: "antwoord", to: "officieel", kind: "arrow" }, ["officieel", "ondernemer", "data"]],
      state: { officieel: "ok" },
    },
    {
      id: "voorbeeld",
      title: "Van Dijk zoekt een subsidieregeling",
      badge: "voorbeeld",
      body: [
        "De eigenaar van Van Dijk Installatie vraagt naar de voorwaarden van een subsidieregeling op warmtepompen. Hij krijgt een helder overzicht met vier bronnen: drie pagina's van de uitvoerende instantie en één blog van een fabrikant van twee jaar oud. Het antwoord combineert ze zonder onderscheid.",
        "Hij opent de officiële bron, controleert de twee bedragen en ontdekt dat één bedrag uit de oude blog kwam. Vijf minuten.",
      ],
      callout: { title: "Met en zonder search-first", body: "Zonder search-first had hij de bron zelf moeten vinden; met search-first had hij hem bijna niet gelezen." },
      flow: [["ondernemer", "zoeken", "request"], ["zoeken", "bronnen", "request"], ["bronnen", "antwoord", "data"], { from: "antwoord", to: "officieel", kind: "arrow" }, ["officieel", "ondernemer", "data"]],
      state: { antwoord: "warn", officieel: "ok", ondernemer: "ok" },
    },
    {
      id: "vindbaarheid",
      title: "Genoemd worden, of niet bestaan",
      badge: "probleem",
      body: [
        "Wie vroeger 'warmtepomp Amersfoort' zocht, kreeg tien links en koos. Wie nu dezelfde vraag aan een search-first product stelt, krijgt een antwoord met drie bronnen. Sta je daar niet tussen, dan besta je voor die klant op dat moment niet.",
        "Van Dijk stelt de vraag die een klant zou stellen. Zijn bedrijf wordt niet genoemd. Twee concurrenten wel, beide met een pagina die precies die vraag beantwoordt.",
      ],
      callout: { title: "Zeker, plausibel, hypothese", body: "Zeker: search-first producten baseren zich op bestaande webpagina's. Plausibel: gestructureerde, goed leesbare pagina's met echte antwoorden maken het makkelijker om geciteerd te worden. Hypothese: elke bewering van het type 'doe X en ChatGPT noemt je bedrijf'." },
      show: ["website"],
      flow: [["concurrent", "bronnen", "data"]],
      state: { concurrent: "ok", website: "warn", bronnen: "idle", antwoord: "idle" },
      dim: ["officieel"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je wilt een klantmail herschrijven. Zet je de zoekfunctie aan?"],
      choice: {
        prompt: "Een vormvraag. Zoeken of niet?",
        options: [
          { id: "nee", label: "Nee: een vormvraag heeft geen bronnen nodig", correct: true, note: "Herschrijven is een vormvraag. Daar kies je een gewone assistent; zoeken voegt alleen ruis toe.", highlight: ["ondernemer"], dim: ["zoeken", "bronnen"] },
          { id: "ja", label: "Ja: met bronnen is elk antwoord beter", correct: false, note: "Search-first helpt bij een feitvraag met een antwoord dat ergens vastligt of actueel is. Bij herschrijven voegt zoeken alleen ruis toe.", flow: [["ondernemer", "zoeken", "request"], ["zoeken", "bronnen", "request"], ["bronnen", "antwoord", "data"]], state: { antwoord: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Search-first producten zoeken eerst en antwoorden dan met bronverwijzingen: Perplexity, AI Overviews, ChatGPT Search, en de zoekfuncties in Gemini en Copilot. Goed startpunt voor feitvragen, slecht eindpunt: open de bron achter wat ertoe doet. Klanten krijgen steeds vaker een antwoord in plaats van tien links; sta je niet tussen de bronnen, dan besta je op dat moment niet. Wat zeker is: duidelijke, feitelijke, actuele pagina's kunnen worden opgepikt. Alles daarboven is plausibel of hypothese."],
      flow: "all",
      state: { ondernemer: "ok", bronnen: "idle", antwoord: "idle", officieel: "ok", concurrent: "ok", website: "warn" },
    },
  ],
});

/** Module 3 · Kies je eigen standaardtool (exercise). Praktische workflow: de vijf bouwstappen. */
export const kiesJeEigenStandaardtoolScene = buildScene({
  id: "kies-je-eigen-standaardtool",
  title: "Kies je eigen standaardtool",
  objective: "Van drie echte taken via poortwachters, scores en een proef naar één zin met datum en een herbeoordeling in de agenda.",
  outcomes: [
    "Drie concrete, terugkerende taken die je zelf kunt beoordelen, als uitgangspunt in plaats van een productnaam.",
    "Poortwachters per taak, twee criteria per taak met scores van 1 tot 3, en een proef op echt werk die zwaarder weegt.",
    "Eén zin met datum, zichtbaar voor het team, en een herbeoordeling in de agenda.",
  ],
  objects: [
    { id: "taken", kind: "chunks", label: "Drie taken", sub: "terugkerend en concreet", at: g(0.0, 1.3) },
    { id: "raster", kind: "spreadsheet", label: "Beslisraster", sub: "twee criteria, scores 1 tot 3", at: g(0.65, 0) },
    { id: "poort", kind: "guardrail", label: "Poortwachters", sub: "privacy, integraties, kosten", at: g(-0.65, 0) },
    { id: "kandidaten", kind: "assistant", label: "Kandidaat-producten", sub: "twee of drie", at: g(-1.95, 0) },
    { id: "agenda", kind: "calendar", label: "Herbeoordeling", sub: "over zes maanden in de agenda", at: g(2.6, 1.3) },
    { id: "keuze", kind: "document", label: "Keuze met datum", sub: "één zin, voor het team", at: g(1.3, 1.3) },
    { id: "proef", kind: "eval", label: "Proef", sub: "één echte taak, twee producten", at: g(1.95, 0) },
  ],
  steps: [
    {
      id: "doel",
      title: "Eén zin op papier",
      badge: "idee",
      body: ["Je kent de acht criteria. Nu pas je ze toe op je eigen werk. Deze oefening eindigt met één zin op papier: welk product je standaard gebruikt, voor welke taken, sinds welke datum, en wanneer je het opnieuw bekijkt. Dat is het verschil tussen 'we gebruiken wel eens AI' en een bedrijf dat weet wat het doet."],
      show: ["taken", "raster", "keuze"],
    },
    {
      id: "taken",
      title: "Stap 1: drie taken die je echt doet",
      badge: "techniek",
      body: ["Schrijf drie taken op die je wekelijks doet en waar je AI voor wilt inzetten. Toets elke taak aan drie eisen: hij komt terug, hij is concreet, en je kunt zelf beoordelen of het resultaat goed is. Zet achter elke taak waar hij nu gebeurt: in Outlook, in Google Docs, op de telefoon, in het CRM."],
      callout: { title: "Goed en niet goed", body: "Goed: 'de wekelijkse update aan klanten schrijven op basis van de projectnotities'. Niet goed: 'marketing'. Niet goed: 'uitzoeken wat de concurrent doet', want dat kun je niet zelf beoordelen zonder de bron." },
      state: { taken: "ok" },
      highlight: ["taken"],
    },
    {
      id: "poort",
      title: "Stap 2: de poortwachters",
      badge: "techniek",
      body: [
        "Noteer twee of drie kandidaat-producten en stel per product en per taak drie ja-of-nee-vragen. Privacy: komen er persoonsgegevens in, en gebruikt dit accounttype je invoer voor training? Integraties: zit het product in de software waar de taak nu gebeurt? Kosten: wat kost het als iedereen die deze taak doet een account krijgt?",
        "Een product dat een poort niet haalt, streep je door voor die taak. Niet voor alle taken.",
      ],
      flow: [["kandidaten", "poort", "data"]],
      state: { poort: "busy" },
    },
    {
      id: "scoren",
      title: "Stap 3: scoor op twee criteria per taak",
      badge: "techniek",
      body: ["Kies per taak de twee kwaliteitscriteria die het zwaarst wegen: redeneren, context, schrijven, onderzoek of multimodaal. Scoor de overgebleven producten met 1 (zwak), 2 (voldoende) of 3 (sterk). Verschillen van één punt zijn ruis. Alleen een verschil van twee of meer zegt iets."],
      callout: { title: "Let op bij het scoren", body: "Als alle producten overal 2 scoren, ben je te voorzichtig. Dwing jezelf per criterium tot minstens één 1 en één 3. Lukt dat niet, dan weet je te weinig over het product en beslist de proef." },
      flow: [["poort", "raster", "data"], { from: "taken", to: "raster", kind: "dependency" }],
      state: { poort: "ok", raster: "ok" },
    },
    {
      id: "proef",
      title: "Stap 4: de proef op één echte taak",
      badge: "techniek",
      body: ["Kies de taak met de hoogste frequentie. Voer hem uit met de twee best scorende producten, met hetzelfde materiaal en dezelfde instructie. Beoordeel drie dingen: hoeveel moest je nog aanpassen, hoe lang duurde het tot bruikbaar, en zou je het resultaat zonder gêne versturen?"],
      flow: [{ from: "raster", to: "proef", kind: "arrow" }],
      state: { proef: "ok" },
    },
    {
      id: "vastleggen",
      title: "Stap 5: leg vast met datum",
      badge: "techniek",
      body: ["Schrijf één zin op en bewaar hem waar je team hem kan vinden: 'Voor taak 1, 2 en 3 gebruiken we standaard dit product, sinds deze datum. Voor de taak met klantgegevens alleen via het zakelijke account. Herbeoordeling over zes maanden.' Zet die herbeoordeling in je agenda."],
      callout: { title: "Als twee producten even goed uitkomen", body: "Kies het product dat in je dagelijkse software zit. Een tool die niemand opent, levert nul op. Twijfel je nog steeds: kies en zet de herbeoordeling op drie maanden in plaats van zes." },
      flow: [["proef", "keuze", "data"], { from: "keuze", to: "agenda", kind: "dependency" }],
      state: { keuze: "ok", agenda: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je scores wijzen product A aan. De proef op je echte werk wijst product B aan. Welke kies je?"],
      choice: {
        prompt: "Scores en proef zijn het oneens. Wat wint?",
        options: [
          { id: "proef", label: "Product B: de proef wint", correct: true, note: "Je scores waren inschattingen; de proef was je werk. Als de proef een andere winnaar aanwijst dan je scores, wint de proef.", flow: [["proef", "keuze", "data"]], state: { keuze: "ok" }, highlight: ["proef"] },
          { id: "scores", label: "Product A: de scores zijn zorgvuldiger opgebouwd", correct: false, note: "De scores zijn gebaseerd op wat je ervan weet of in tien minuten kunt uitproberen. De proef op echt werk, met hetzelfde materiaal en dezelfde instructie, weegt zwaarder.", state: { raster: "warn", keuze: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie concrete, terugkerende taken die je zelf kunt beoordelen; dat is je uitgangspunt, niet een productnaam. Poortwachters eerst, per taak. Een product kan prima zijn voor de ene taak en ongeschikt voor de andere. Twee criteria per taak, scores van 1 tot 3, en een proef op echt werk die zwaarder weegt dan de scores. Eén zin met datum, zichtbaar voor het team, en een herbeoordeling in de agenda."],
      flow: "all",
      state: { taken: "ok", kandidaten: "idle", poort: "ok", raster: "ok", proef: "ok", keuze: "ok", agenda: "ok" },
    },
  ],
});

/** Module 4 · Operations, administratie en research (read). Vergelijking: lezen of narekenen. */
export const operationsAdministratieEnResearchScene = buildScene({
  id: "operations-administratie-en-research",
  title: "Operations, administratie en research",
  objective: "Wat je door te lezen controleert, doet de assistent; wat je moet narekenen, doet software die rekent.",
  outcomes: [
    "De drie werkwoorden waar AI in operations en administratie het meest oplevert: classificeren, samenvatten, structureren.",
    "Waarom rekenen en afletteren daar niet bij horen, ook al lijkt het dezelfde soort werk.",
    "Hoe je een administratieve taak zó inricht dat je in een minuut kunt controleren of het klopt.",
  ],
  objects: [
    { id: "inbox", kind: "email", label: "Inbox", sub: "Van Dijk: tachtig mails", at: g(-1.65, 0) },
    { id: "assistent", kind: "assistant", label: "Assistent", sub: "indelen, samenvatten, ordenen", at: g(-0.55, 0) },
    { id: "resultaat", kind: "output", label: "Resultaat", sub: "labels en werkbonnen", at: g(0.55, 0) },
    { id: "medewerker", kind: "employee", label: "Kantoormedewerker", sub: "controleert door te lezen", at: g(1.65, 0) },
    { id: "facturen", kind: "document", label: "Facturen en bank", sub: "bijna gelijk bedrag", at: g(1.1, 1.35) },
    { id: "pakket", kind: "spreadsheet", label: "Boekhoudpakket", sub: "vergelijkt exact", at: g(0, 1.35) },
    { id: "notities", kind: "voice", label: "Ingesproken berichten", sub: "monteurs melden een klus af", at: g(-1.1, 1.35) },
  ],
  steps: [
    {
      id: "zin",
      title: "Lezen of narekenen",
      badge: "idee",
      body: ["Een model is sterk in taken waar je het resultaat kunt beoordelen door te lezen, en zwak in taken waar je het alleen kunt beoordelen door na te rekenen. Administratie is de plek waar de meeste kleine bedrijven de meeste uren verliezen, en precies daar gaat het vaak mis."],
      show: ["assistent", "medewerker", "pakket"],
    },
    {
      id: "classificeren",
      title: "Classificeren: in welk bakje hoort dit?",
      badge: "techniek",
      body: ["Inkomende mail naar onderwerp en urgentie, bonnetjes naar kostensoort, aanvragen naar afdeling of type. Sterk, mits je steekproeven doet en een bakje 'weet ik niet' toestaat. Zonder dat bakje krijgt elk twijfelgeval een stellig, soms verkeerd label."],
      callout: { title: "Van Dijk: de inbox", body: "Elke ochtend tachtig mails: storingen, offerteaanvragen, leveranciers, planning, overig. De assistent labelt ze op onderwerp en urgentie, met een bakje 'onduidelijk'. De kantoormedewerker kijkt elke week tien willekeurige labels na. Scheelt haar een half uur per dag." },
      flow: [["inbox", "assistent", "data"], ["assistent", "resultaat", "response"], ["resultaat", "medewerker", "response"]],
      state: { resultaat: "ok", medewerker: "ok" },
    },
    {
      id: "structureren",
      title: "Samenvatten en structureren",
      badge: "techniek",
      body: [
        "Samenvatten: lange mailwisselingen, gesprekken, offertes van leveranciers. Sterk voor overzicht; lees het origineel als je erop gaat beslissen. Structureren: losse notities naar actielijst, ingesproken tekst naar werkbon. Sterk, met de regel: ontbreekt het, dan leeg laten.",
        "Bij Van Dijk worden de ingesproken berichten van de monteurs omgezet in het vaste werkbon-format, met typenummers en aantallen gemarkeerd als 'controleer'. Ontbrekende velden blijven leeg.",
      ],
      flow: [["notities", "assistent", "data"], ["assistent", "resultaat", "response"]],
      state: { notities: "ok", resultaat: "ok" },
    },
    {
      id: "rekenen",
      title: "Rekenen en afletteren horen er niet bij",
      badge: "probleem",
      body: ["Btw berekenen, een offerte optellen, bankafschriften koppelen aan facturen. Dit lijkt op structureren, maar het resultaat is alleen juist als elk cijfer exact klopt, en dat kun je niet zien door te lezen. Een model voorspelt een bedrag dat eruitziet als de juiste som. Meestal klopt het. 'Meestal' is in een boekhouding niet goed genoeg."],
      callout: { title: "Van Dijk haalde het er weer vanaf", body: "Inkoopfacturen koppelen aan bankafschriften ging negen van de tien keer goed. De tiende keer koppelde het een factuur aan een betaling met een bijna gelijk bedrag van een andere leverancier. Dat zag ze pas bij de kwartaalafsluiting." },
      show: ["facturen"],
      state: { facturen: "error", assistent: "warn" },
    },
    {
      id: "software",
      title: "Software rekent, AI licht toe",
      badge: "techniek",
      body: ["Rekenen, optellen, afletteren, btw bepalen: dit doet software die rekent, geen model dat voorspelt. Bij Van Dijk doet het boekhoudpakket het koppelen nu, dat exact vergelijkt. Wat AI daarna wél mag doen: de toelichting schrijven bij het resultaat, de afwijkingen samenvatten, de mail aan de boekhouder opstellen. Dat is weer een taalpatroon."],
      flow: [["facturen", "pakket", "data"], ["pakket", "assistent", "data"], ["assistent", "resultaat", "response"]],
      state: { facturen: "ok", pakket: "ok", assistent: "ok" },
    },
    {
      id: "vragen",
      title: "Drie vragen per taak",
      badge: "techniek",
      body: [
        "Is het een patroon? Classificeren, samenvatten, structureren: ja. Rekenen, koppelen, saldo bepalen: nee, dat is software. Is er een brondocument? Zonder bron verzint het de inhoud; met bron hoeft het alleen te verwerken. Kan ik het in een minuut controleren, door te lezen, met een steekproef?",
        "Research valt in het midden: AI versnelt het vinden en het eerste begrip. Het vervangt het lezen van de bron niet.",
      ],
      flow: [["resultaat", "medewerker", "response"]],
      state: { medewerker: "ok" },
      highlight: ["medewerker"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een stapel bonnetjes: kostensoort, bedrag en btw. Wat laat je de assistent doen?"],
      choice: {
        prompt: "Bonnetjes verwerken. Hoe verdeel je het werk?",
        options: [
          { id: "splits", label: "Alleen de kostensoort; bedrag en btw gaan naar het boekhoudpakket", correct: true, note: "Splits de taak. AI classificeert de kostensoort: een patroon, te controleren met een blik. Het boekhoudpakket leest bedragen en btw exact. Twee tools, elk voor wat ze goed kunnen.", flow: [["facturen", "pakket", "data"]], state: { pakket: "ok", resultaat: "ok" } },
          { id: "alles", label: "Alles in één keer: kostensoort, bedrag en btw", correct: false, note: "De kostensoorten kloppen grotendeels; de btw-bedragen zijn soms afgerond, soms verwisseld. Een bedrag beoordeel je niet door te lezen.", state: { assistent: "warn", resultaat: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Classificeren, samenvatten, structureren: taalpatronen die je controleert door te lezen. Daar zit de winst. Rekenen, optellen, afletteren: software die rekent. AI schrijft daarna hooguit de toelichting. Research: AI versnelt vinden en eerste begrip; de bron lees je zelf. Twee inrichtingsregels: sta 'weet ik niet' toe, en leeg is beter dan verzonnen."],
      flow: "all",
      state: { inbox: "idle", notities: "idle", assistent: "ok", resultaat: "ok", medewerker: "ok", facturen: "ok", pakket: "ok" },
    },
  ],
});

/** Module 4 · Content, software en kenniswerk (read). Stapsgewijze uitleg: drie treden. */
export const contentSoftwareEnKenniswerkScene = buildScene({
  id: "content-software-en-kenniswerk",
  title: "Content, software en kenniswerk",
  objective: "Drie treden van concept naar productie: de eerste twee haal je zelf, op de derde beslis je bewust wie verantwoordelijk is.",
  outcomes: [
    "Hoe ver je als niet-technische ondernemer komt met AI in content, software en kenniswerk, en waar het ophoudt.",
    "De drie treden van 'concept' naar 'intern prototype' naar 'productie', en waarom de laatste trede anders is.",
    "Wat je zelf blijft doen, ook als AI het grootste deel van het werk doet.",
  ],
  objects: [
    { id: "materiaal", kind: "doc-stack", label: "Wat er al is", sub: "eerdere stukken, werkwijze", at: g(-1.5, 0) },
    { id: "assistent", kind: "assistant", label: "Assistent", sub: "maakt trede één", at: g(-0.5, 0) },
    { id: "concept", kind: "wireframe", label: "Concept", sub: "trede 1: eerste versie", at: g(-1, 1) },
    { id: "jij", kind: "owner", label: "Ondernemer", sub: "Mira: standpunt, voorbeeld", at: g(-0.5, 2) },
    { id: "prototype", kind: "tool", label: "Intern prototype", sub: "trede 2: met testgegevens", at: g(0, 1) },
    { id: "beslissing", kind: "approval", label: "Beslissing", sub: "wie is verantwoordelijk?", at: g(1, 1) },
    { id: "productie", kind: "platform", label: "Productie", sub: "trede 3: echte gegevens", at: g(2, 1) },
  ],
  steps: [
    {
      id: "treden",
      title: "Drie treden, voor content én software",
      badge: "idee",
      body: ["Voor content, software en kenniswerk geldt dezelfde ladder met drie treden: concept, intern prototype, productie. Trede één en twee haal je zelf. Op trede drie verandert de vraag van 'kan het?' naar 'wie is er verantwoordelijk als het misgaat?'"],
      show: ["concept", "prototype", "productie"],
      dim: ["productie"],
    },
    {
      id: "materiaal",
      title: "Begin met wat er al is",
      badge: "techniek",
      body: [
        "Je eerdere artikelen, je huidige werkwijze op papier, de spreadsheet die je nu gebruikt. Dat is het materiaal. Zonder materiaal krijg je het gemiddelde van het internet.",
        "Vraag om trede één, niet om het eindproduct. 'Maak een opzet met drie mogelijke invalshoeken' levert meer op dan 'schrijf het artikel'.",
      ],
      flow: [["materiaal", "assistent", "data"], ["assistent", "concept", "response"]],
      state: { concept: "ok" },
    },
    {
      id: "jij",
      title: "Voeg toe wat alleen jij hebt",
      badge: "techniek",
      body: ["Een artikel dat alleen correcte, algemene informatie bevat, bestaat al duizend keer. Wat een lezer bij jou komt halen, is wat jíj ervan vindt, wat jij hebt gezien bij klanten. AI schrijft de eerste versie; het standpunt en de voorbeelden uit je eigen praktijk zijn van jou. Zonder die twee is het stuk sneller gemaakt en nutteloos."],
      flow: [["jij", "concept", "request"]],
      state: { jij: "ok" },
      highlight: ["jij"],
    },
    {
      id: "prototype",
      title: "Trede twee: intern testen",
      badge: "techniek",
      body: [
        "Je kunt in gewone taal beschrijven wat je wilt en een werkende eerste versie krijgen, zonder te programmeren. Trede twee is iets dat jij en je team intern gebruiken, met testgegevens of met gegevens die geen schade kunnen aanrichten.",
        "Test intern met echt werk, zonder echt risico. Lees het artikel voor aan een collega. Laat twee monteurs het formulier een week gebruiken met testklussen.",
      ],
      flow: [{ from: "concept", to: "prototype", kind: "arrow" }],
      state: { prototype: "ok" },
    },
    {
      id: "trede-drie",
      title: "Trede drie is anders",
      badge: "probleem",
      body: [
        "Zodra klanten het gebruiken, er echte klantgegevens in staan of je bedrijf erop leunt, komen er vragen die AI niet voor je beantwoordt: waar staan de gegevens, wie heeft toegang, wat gebeurt er bij een fout, wie onderhoudt het? Dat is het moment om iemand erbij te halen die dat vak verstaat.",
        "Bij kenniswerk geldt hetzelfde: zodra een document regels bevat waar mensen zich aan moeten houden, controleer je elke regel zelf.",
      ],
      callout: { title: "Het prototype dat per ongeluk productie werd", body: "Het vaakst voorkomende probleem is een geslaagd prototype dat zonder beslissing in gebruik blijft. Spreek vooraf af wat trede drie is voor dit project, en wie dan beslist." },
      flow: [{ from: "prototype", to: "beslissing", kind: "arrow" }],
      state: { beslissing: "warn" },
    },
    {
      id: "voorbeeld",
      title: "Mira's intakeformulier",
      badge: "voorbeeld",
      body: [
        "Trede één: Mira beschrijft aan haar assistent een intakeformulier met acht vragen en krijgt binnen een uur een werkende eerste versie. Trede twee: twee bestaande cliënten vullen het in als proef; ze past drie vragen aan die verkeerd werden begrepen.",
        "Trede drie: nu komen er antwoorden van echte cliënten in. Mira laat het formulier draaien op een platform met een verwerkersovereenkomst waarvan ze de voorwaarden heeft gelezen, en laat een bekende met IT-ervaring een uur meekijken.",
      ],
      callout: { title: "Haar nieuwsbrief", body: "AI maakt de opzet uit haar notities. Mira voegt het verhaal van een cliënt toe (geanonimiseerd, met toestemming) en haar eigen oordeel. Zonder die twee alinea's was het een nieuwsbrief van iedereen." },
      flow: [{ from: "beslissing", to: "productie", kind: "arrow" }],
      state: { beslissing: "ok", productie: "ok" },
      highlight: ["jij"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je hebt een werkend intern formulier gebouwd. Wat moet je beslissen voordat klanten het gebruiken?"],
      choice: {
        prompt: "Van trede twee naar trede drie. Wat eerst?",
        options: [
          { id: "beslissen", label: "Waar de gegevens staan, wie toegang heeft, wat er bij een fout gebeurt en wie het onderhoudt", correct: true, note: "Op trede drie verschuift de vraag van 'kan het?' naar verantwoordelijkheid. Kun je die vragen niet beantwoorden, dan blijft het op trede twee.", state: { beslissing: "ok" }, highlight: ["beslissing"] },
          { id: "live", label: "Niets: het werkt intern, dus het kan live", correct: false, note: "Zo wordt een prototype per ongeluk productie. Het formulier dat 'even voor intern' was, krijgt klantgegevens zonder dat iemand besliste.", state: { beslissing: "warn", productie: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie treden: concept, intern prototype, productie. De eerste twee haal je zelf; op de derde verandert de vraag naar verantwoordelijkheid. Content: AI schrijft de eerste versie; standpunt en eigen voorbeelden maken het de moeite waard om te lezen. Software: je komt tot een werkend intern hulpmiddel; bij klantgegevens en klanten haal je iemand erbij. Kenniswerk: elke regel waar mensen zich aan moeten houden, controleer je zelf. Beslis vooraf wat trede drie is."],
      flow: "all",
      state: { materiaal: "idle", assistent: "idle", concept: "ok", jij: "ok", prototype: "ok", beslissing: "ok", productie: "ok" },
    },
  ],
});

/** Module 4 · Gebruik hier geen AI voor (read). Beslisboom: drie vragen vóór je AI inzet. */
export const gebruikHierGeenAiVoorScene = buildScene({
  id: "gebruik-hier-geen-ai-voor",
  title: "Gebruik hier geen AI voor",
  objective: "Drie vragen vóór je AI inzet: wat langs alle drie komt is een kandidaat, wat blijft hangen gaat op je niet-lijst.",
  outcomes: [
    "De drie soorten situaties waar AI niet het antwoord is.",
    "Waarom 'gebruik hier geen AI voor' een volwaardige conclusie is, niet een gebrek aan durf.",
    "Hoe je dit vastlegt zodat je team het weet.",
  ],
  objects: [
    { id: "taak", kind: "ticket", label: "Taak", sub: "sollicitaties verwerken", at: g(-2, -1) },
    { id: "mensen", kind: "employee", label: "Over mensen", sub: "werving, krediet, prioriteit", at: g(-1.5, 0) },
    { id: "cijfers", kind: "spreadsheet", label: "Exacte cijfers", sub: "software rekent, AI licht toe", at: g(-0.5, 0) },
    { id: "vertrouwen", kind: "email", label: "Vertrouwen", sub: "rouw, excuus, slecht nieuws", at: g(0.5, 0) },
    { id: "kandidaat", kind: "assistant", label: "Kandidaat", sub: "met de controles uit module 1", at: g(1.5, 0) },
    { id: "mens", kind: "user", label: "Mens beslist", sub: "de recruiter leest alles", at: g(1, 1.3) },
    { id: "nietlijst", kind: "document", label: "Niet-lijst", sub: "Mira: drie regels", at: g(-1, 1.3) },
  ],
  steps: [
    {
      id: "drie",
      title: "Drie plekken waar AI niet beslist",
      badge: "idee",
      body: ["Een cursus over AI die niet zegt waar je het níet moet gebruiken, is een verkooppraatje. Drie categorieën: beslissingen over mensen, cijfers die moeten kloppen, en situaties waar vertrouwen het product is. Niet omdat AI er slecht in is, maar omdat de kosten van een fout te hoog zijn of omdat het de verkeerde oplossing is."],
      show: ["mensen", "cijfers", "vertrouwen"],
    },
    {
      id: "mensen",
      title: "Raakt het een beslissing over een persoon?",
      badge: "techniek",
      body: [
        "Wie je aanneemt, wie een krediet krijgt, wiens klacht als eerste wordt behandeld. Hier is modelbias een reëel, aantoonbaar risico, en juridisch vallen deze toepassingen onder strengere regels. Dan niet, of alleen als ondersteuning met een mens die beslist en dat kan uitleggen.",
        "Wervingsteksten verbeteren mag. Kandidaten rangschikken laat je bij mensen.",
      ],
      flow: [{ from: "taak", to: "mensen", kind: "arrow" }],
      state: { mensen: "warn" },
    },
    {
      id: "cijfers-vertrouwen",
      title: "Moet het exact kloppen? Gaat de relatie voor?",
      badge: "techniek",
      body: [
        "Moet het exact kloppen? Btw, afletteren, marges, een offerte optellen. Een model voorspelt getallen; het berekent ze niet. Software rekent, AI licht daarna toe.",
        "Is de relatie belangrijker dan de snelheid? Een rouwkaart, een excuusmail na een ernstige fout, een klant die al drie keer heeft gemaild. De tijdwinst is niets waard als de klant merkt dat hij een gegenereerde tekst kreeg. Dan schrijf je het zelf.",
      ],
      flow: [{ from: "mensen", to: "cijfers", kind: "arrow" }, { from: "cijfers", to: "vertrouwen", kind: "arrow" }],
      state: { cijfers: "warn", vertrouwen: "warn" },
    },
    {
      id: "kandidaat",
      title: "Geen van drie: een goede kandidaat",
      badge: "idee",
      body: ["Geen van drie? Dan is het waarschijnlijk een goede kandidaat, en gelden de controles uit module 1. En in elk van de drie kan AI vaak wél ondersteunen, zolang een mens beslist, rekent of schrijft."],
      flow: [{ from: "vertrouwen", to: "kandidaat", kind: "arrow" }],
      state: { kandidaat: "ok" },
    },
    {
      id: "voorbeeld",
      title: "Sollicitaties: niet rangschikken, wel samenvatten",
      badge: "voorbeeld",
      body: [
        "Een bedrijf met vijftig medewerkers wil sneller sollicitaties verwerken. De eerste gedachte: laat AI de cv's rangschikken. Het raakt een beslissing over een persoon. Dus niet.",
        "Wat wél kan: AI herschrijft de vacaturetekst, vat elke sollicitatie samen in drie regels en schrijft het concept van de afwijzingsmail. De recruiter leest ze allemaal en beslist. Minder tijdwinst dan rangschikken. Wél verdedigbaar, wél eerlijk tegenover kandidaten.",
      ],
      flow: [["kandidaat", "mens", "response"]],
      state: { mens: "ok" },
      highlight: ["mens"],
    },
    {
      id: "vastleggen",
      title: "Leg je niet-lijst vast",
      badge: "techniek",
      body: ["Schrijf drie taken of situaties in je bedrijf op waar je bewust géén AI inzet, met per taak de reden: persoon, cijfers, vertrouwen. Kijk naar klantcontact en personeel; daar zitten ze bijna altijd. De lijst wordt een vast onderdeel van je AI Opportunity Map, en later van je AI-beleid."],
      callout: { title: "Mira's niet-lijst", body: "Geen AI in het eerste contact met een cliënt in crisis, geen AI die iets zegt over diagnoses of uitkomsten, en geen AI in de mail waarin ze een traject beëindigt. Planning, nieuwsbrief en verslagstructuur wel. De lijst staat in haar systeeminstructie." },
      flow: [{ from: "mensen", to: "nietlijst", kind: "dependency" }, { from: "cijfers", to: "nietlijst", kind: "dependency" }, { from: "vertrouwen", to: "nietlijst", kind: "dependency" }],
      state: { nietlijst: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je wilt AI laten bepalen welke klachten als eerste worden behandeld. Welke categorie raakt dit?"],
      choice: {
        prompt: "Klachten prioriteren. Welke vraag slaat aan?",
        options: [
          { id: "mensen", label: "Beslissingen over mensen", correct: true, note: "Prioritering van klanten is een beslissing over mensen. Een mens beslist; AI mag hooguit classificeren met controle.", state: { mensen: "warn" }, highlight: ["mensen"] },
          { id: "cijfers", label: "Cijfers die moeten kloppen", correct: false, note: "Er wordt niets berekend. Het gaat om wiens klacht als eerste wordt behandeld, en dat is een beslissing over mensen.", highlight: ["cijfers"] },
          { id: "geen", label: "Geen van drie: een goede kandidaat", correct: false, note: "Wiens klacht als eerste wordt behandeld, staat letterlijk in de eerste categorie. Een mens beslist; AI mag hooguit classificeren met controle.", state: { kandidaat: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie categorieën waar AI niet het antwoord is: beslissingen over mensen, cijfers die moeten kloppen, situaties waar vertrouwen het product is. 'Gebruik hier geen AI voor' is een volwaardige conclusie. In elk van de drie kan AI vaak wél ondersteunen, zolang een mens beslist, rekent of schrijft. Leg je niet-lijst vast; hij wordt onderdeel van je kansenkaart en je beleid."],
      flow: "all",
      state: { mensen: "warn", cijfers: "warn", vertrouwen: "warn", kandidaat: "ok", mens: "ok", nietlijst: "ok" },
    },
  ],
});

/** Module 5 · Tien kansen voor je bedrijf (exercise). Praktische workflow: van agenda naar tien kansen. */
export const tienKansenVoorJeBedrijfScene = buildScene({
  id: "tien-kansen-voor-je-bedrijf",
  title: "Tien kansen voor je bedrijf",
  objective: "Van je agenda naar tien kansen in taakvorm: elke kans door drie filters en langs de niet-lijst.",
  outcomes: [
    "Een kans is een taak met een tijdwinst en een frequentie. Alles wat die vorm niet haalt, is nog geen kans.",
    "Zoek in je agenda, niet in je hoofd: de grootste kansen zitten in het werk zonder agendablok.",
    "Drie filters (patroon, materiaal, controle in een minuut), met de niet-lijst vóór alles.",
  ],
  objects: [
    { id: "agenda", kind: "calendar", label: "Agenda", sub: "twee weken, dag voor dag", at: g(-1.5, 0) },
    { id: "taken", kind: "chunks", label: "Ruwe takenlijst", sub: "alles boven een kwartier", at: g(-0.5, 0) },
    { id: "vorm", kind: "document", label: "Vaste vorm", sub: "taak, tijdwinst, hoe vaak", at: g(0.5, 0) },
    { id: "filters", kind: "guardrail", label: "Drie filters", sub: "patroon, materiaal, controle", at: g(1.5, 0) },
    { id: "nietlijst", kind: "warning", label: "Niet-lijst", sub: "mensen, cijfers, vertrouwen", at: g(1.5, -1) },
    { id: "kansen", kind: "doc-stack", label: "Tien kansen", sub: "genummerd, met materiaal", at: g(1.5, 1.3) },
    { id: "assistent", kind: "assistant", label: "Sparringpartner", sub: "doet suggesties, jij beslist", at: g(2.5, 1.3) },
  ],
  steps: [
    {
      id: "werkweek",
      title: "Een kansenkaart begint met je werkweek",
      badge: "idee",
      body: ["Een kansenkaart begint niet met AI. Hij begint met je eigen werkweek. Je schrijft tien plekken op waar een terugkerende taak sneller of beter kan, in taakvorm, niet in afdelingen. 'De wekelijkse nieuwsbrief in twintig minuten in plaats van twee uur' kun je inschatten, plannen en meten. 'AI voor marketing' niet."],
      show: ["agenda", "taken", "kansen"],
    },
    {
      id: "week",
      title: "Stap 1: loop je week door, per dag",
      badge: "techniek",
      body: [
        "Open je agenda van de afgelopen twee weken. Schrijf per dag op wat meer dan een kwartier kostte en wat je vaker doet. Niet alleen de afspraken: ook wat ertussen gebeurde. Schrijf alles op, ook wat je niet geschikt vindt voor AI. Filteren komt later.",
        "Vraag het ook aan één collega. De grootste tijdvreters zitten vaak bij degene die er het minst over klaagt.",
      ],
      flow: [["agenda", "taken", "data"]],
      state: { taken: "ok" },
    },
    {
      id: "vorm",
      title: "Stap 2: herschrijf in de vaste vorm",
      badge: "techniek",
      body: [
        "Schrijf elke taak die vaker dan maandelijks voorkomt als: [taak] in [tijd met AI] in plaats van [tijd nu], [hoe vaak]. De tijd met AI is een schatting; schrijf toch een getal op. Zonder taak, tijdwinst en frequentie kun je in de volgende les niets scoren.",
        "Lukt het niet om een idee in deze vorm te krijgen? Dan is het waarschijnlijk een afdeling of een wens, geen taak. Splits het op of streep het door.",
      ],
      callout: { title: "Zo ziet een kans eruit", body: "Het gespreksverslag na een klantafspraak in tien minuten in plaats van een half uur, drie keer per week." },
      flow: [["taken", "vorm", "data"]],
      state: { vorm: "ok" },
    },
    {
      id: "filters",
      title: "Stap 3: toets aan drie filters",
      badge: "techniek",
      body: [
        "Patroon of feit? Vorm, toon, structuur, indelen, samenvatten blijft staan. Opzoeken, berekenen of beslissen gaat eruit, of wordt herschreven tot de patroonkant ervan. Is er materiaal? Zo nee, dan is dat de eerste stap, geen reden om te schrappen. Kan ik het in een minuut controleren? Nee? Dan eruit.",
        "Toets daarna tegen je niet-lijst: beslissingen over mensen, exacte cijfers, situaties waar vertrouwen het product is. Wat daar op staat, komt niet op de kansenkaart.",
      ],
      callout: { title: "Minder dan zeven over?", body: "Dan heb je bij stap 1 te snel gewerkt. Kijk naar de taken ná een afspraak (vastleggen, opvolgen, doorgeven) en vóór een afspraak (voorbereiden, opzoeken, concepten)." },
      flow: [["vorm", "filters", "data"], { from: "nietlijst", to: "filters", kind: "dependency" }],
      state: { filters: "busy", nietlijst: "ok" },
    },
    {
      id: "aanvullen",
      title: "Stap 4: vul aan tot tien",
      badge: "techniek",
      body: [
        "Loop de functies langs: marketing, sales, service, operations, administratie, research, content, kenniswerk. Zoek per functie één terugkerende taak die je nog niet hebt genoemd. De drie taken uit de les over je standaardtool horen er zeker bij.",
        "Je mag je assistent als sparringpartner gebruiken. Hij kent je werkweek niet, dus hij kan alleen suggesties doen op basis van wat jij beschrijft. Jij beslist wat erop komt.",
      ],
      flow: [["filters", "kansen", "data"], ["assistent", "kansen", "response"]],
      state: { filters: "ok", kansen: "ok" },
    },
    {
      id: "buitenstaander",
      title: "Stap 5: lees de lijst als een buitenstaander",
      badge: "techniek",
      body: ["Lees je tien kansen alsof een collega ze aan je voorlegt. Kun je zien wat de taak is, hoeveel het scheelt en hoe vaak? Zou je kunnen uitleggen hoe je controleert of het goed ging? Staat er nergens een afdeling, een wens of een tool in plaats van een taak? Herschrijf wat niet door die toets komt en nummer de kansen van 1 tot 10."],
      state: { kansen: "ok" },
      highlight: ["kansen"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Welke van deze drie hoort op je lijst van tien kansen?"],
      choice: {
        prompt: "Welke is een kans?",
        options: [
          { id: "mail", label: "Inkomende mail sorteren op urgentie in vijf minuten in plaats van twintig, elke ochtend", correct: true, note: "Een taak met een tijdwinst en een frequentie, een patroon, en in een minuut te controleren. Dit kun je inschatten, plannen en meten.", flow: [["filters", "kansen", "data"]], state: { kansen: "ok" } },
          { id: "marketing", label: "AI voor marketing", correct: false, note: "Een afdeling of een wens, geen taak. Zonder taak, tijdwinst en frequentie kun je niets scoren. Splits het op of streep het door.", state: { vorm: "error" } },
          { id: "btw", label: "De btw berekenen", correct: false, note: "Berekenen is een feit, geen patroon, en exacte cijfers staan op je niet-lijst. Wel: de toelichting bij de btw-afwijking schrijven.", state: { filters: "warn" }, highlight: ["nietlijst"] },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een kans is een taak met een tijdwinst en een frequentie. Alles wat die vorm niet haalt, is nog geen kans. Zoek in je agenda, niet in je hoofd. De grootste kansen zitten in het werk zonder agendablok. Drie filters: patroon, materiaal, controle in een minuut. De niet-lijst gaat vóór alles. Je assistent kan aanvullen op basis van jouw beschrijving; jij beslist wat op de kaart komt."],
      flow: "all",
      state: { agenda: "idle", taken: "ok", vorm: "ok", filters: "ok", nietlijst: "ok", kansen: "ok", assistent: "idle" },
    },
  ],
});

/** Module 5 · Rangschikken en kiezen (exercise). Praktische workflow: scoren, matrix, kiezen. */
export const rangschikkenEnKiezenScene = buildScene({
  id: "rangschikken-en-kiezen",
  title: "Rangschikken en kiezen",
  objective: "Tien kansen gescoord op impact en inspanning, in de matrix gezet: twee quick wins in de agenda en één bewust laten liggen.",
  outcomes: [
    "Impact is uren per maand en wie het merkt; inspanning is leren, inrichten, controleren en onderhouden. Scoor 1 tot 3.",
    "Zeven quick wins betekent dat de inspanning te licht is geschat.",
    "Twee quick wins deze maand met een dag in de agenda, en één kans bewust laten liggen, met reden.",
  ],
  objects: [
    { id: "impact", kind: "report", label: "Impact", sub: "uren per maand, wie het merkt", at: g(-0.5, 0) },
    { id: "kansen", kind: "doc-stack", label: "Tien kansen", sub: "uit de vorige les", at: g(-1.5, 0.7) },
    { id: "inspanning", kind: "eval", label: "Inspanning", sub: "vier delen, scores 1 tot 3", at: g(-0.5, 1.4) },
    { id: "agenda", kind: "calendar", label: "Agenda", sub: "een uur, deze maand", at: g(0.6, -0.9) },
    { id: "quickwins", kind: "trigger", label: "Twee quick wins", sub: "Mira: verslag en intake", at: g(1.5, 0) },
    { id: "matrix", kind: "canvas", label: "Matrix", sub: "vier vakken", at: g(0.5, 0.7) },
    { id: "laten", kind: "guardrail", label: "Bewust laten liggen", sub: "Mira: het slotbericht", at: g(1.5, 1.4) },
  ],
  steps: [
    {
      id: "keuze",
      title: "Een lijst is nog geen keuze",
      badge: "idee",
      body: ["Tien kansen op een lijst zijn nog geen keuze. Je scoort ze, zet ze in de matrix en kiest: twee die je deze maand doet, één die je bewust laat liggen. Dat laatste is net zo belangrijk als het eerste. Een kansenkaart waar alles op 'doen' staat, is een wensenlijst."],
      show: ["kansen", "matrix", "quickwins", "laten"],
    },
    {
      id: "impact",
      title: "Stap 1: scoor impact",
      badge: "techniek",
      body: ["Geef elke kans een impactscore van 1, 2 of 3. Hoeveel uur per maand scheelt het? Minder dan een uur: 1. Een tot vier uur: 2. Meer dan vier uur: 3. Wie merkt het? Alleen jij: 1. Je team: 2. Ook de klant: 3. Neem de hoogste van de twee."],
      flow: [["kansen", "impact", "data"]],
      state: { impact: "ok" },
    },
    {
      id: "inspanning",
      title: "Stap 2: scoor inspanning, in vier delen",
      badge: "techniek",
      body: ["Loop per kans vier delen na. Leren: weet ik al hoe ik dit doe met mijn standaardtool? Inrichten: heb ik het materiaal, en zit het in de software die ik al gebruik? Controleren: kan ik het elke keer in een minuut controleren? Onderhouden: blijft dit werken zonder elke maand te sleutelen? Vier keer ja: 1. Twee of drie keer ja: 2. Eén keer of nooit: 3."],
      callout: { title: "Zeven quick wins?", body: "Dan is er iets mis met de inspanningsscores. Vrijwel altijd is het controleren of onderhouden te licht ingeschat. Een taak die je dagelijks doet met een controle van vijf minuten, kost je per maand bijna twee uur aan controle." },
      flow: [["kansen", "inspanning", "data"]],
      state: { inspanning: "ok" },
    },
    {
      id: "matrix",
      title: "Stap 3: zet ze in de matrix",
      badge: "techniek",
      body: [
        "Impact 3 en inspanning 1: quick win. Impact 3 en inspanning 3: strategisch. Impact 1 en inspanning 1: experimenteel. Impact 1 en inspanning 3: vermijden. Scores van 2 plaats je op basis van de andere as.",
        "Een gezonde kaart heeft twee tot vier quick wins, een paar strategische, en in elk geval iets in experimenteel en vermijden. Is een vak leeg, vraag je dan af of je scores te vriendelijk waren.",
      ],
      flow: [["impact", "matrix", "data"], ["inspanning", "matrix", "data"]],
      state: { matrix: "ok" },
    },
    {
      id: "quickwins",
      title: "Stap 4: kies twee quick wins",
      badge: "techniek",
      body: ["Uit het vak quick wins kies je er twee. Niet drie, niet één. Kies op frequentie: de taak die je het vaakst doet, levert het snelst ervaring en zichtbare winst op. Schrijf per quick win het materiaal, de controle en de dag op. Een quick win zonder agenda-afspraak is een goed idee dat niemand uitvoert."],
      callout: { title: "Mira's kaart", body: "Drie quick wins, twee strategisch, drie experimenteel en twee in vermijden. Ze kiest de twee met de hoogste frequentie: de verslagen (drie per week) en de intakesamenvatting (twee per week). De nieuwsbrief wacht, hoe graag ze die ook wil." },
      flow: [{ from: "matrix", to: "quickwins", kind: "arrow" }, { from: "quickwins", to: "agenda", kind: "dependency" }],
      state: { quickwins: "ok", agenda: "ok" },
      metrics: [{ id: "quickwins", label: "Quick wins bij Mira", value: "3, waarvan 2 gekozen" }],
    },
    {
      id: "laten",
      title: "Stap 5: kies één om bewust te laten liggen",
      badge: "techniek",
      body: ["Kies één kans die je niet gaat doen, het liefst een die aantrekkelijk klinkt. Uit het vak vermijden, of van je niet-lijst: iets dat je best zou kunnen automatiseren, maar waar je het niet doet. Dat is de sterkste vorm: niet 'het kan niet', maar 'het kan wel en ik doe het niet'. Formuleer het in één zin, met de reden erbij."],
      callout: { title: "Mira laat liggen", body: "Geen AI in het bericht waarmee ze een traject beëindigt. 'Dat kan in twee minuten gegenereerd worden en dat is precies waarom ik het zelf schrijf.'" },
      flow: [{ from: "matrix", to: "laten", kind: "arrow" }],
      state: { laten: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Zeven van je tien kansen lijken quick wins. Wat doe je?"],
      choice: {
        prompt: "Zeven quick wins. Wat nu?",
        options: [
          { id: "opnieuw", label: "Terug naar de inspanningsscores: controle en onderhoud opnieuw bekijken", correct: true, note: "Zeven quick wins betekent dat de inspanning te licht is geschat. Controle en onderhoud zijn de gebruikelijke boosdoeners.", state: { inspanning: "warn" }, highlight: ["inspanning"] },
          { id: "alle", label: "Mooi: deze maand alle zeven doen", correct: false, note: "Twee is genoeg om te leren en weinig genoeg om echt af te krijgen naast je gewone werk. En zeven quick wins wijst op inspanningsscores die te licht zijn.", state: { quickwins: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Impact is uren per maand en wie het merkt; inspanning is leren, inrichten, controleren en onderhouden. Scoor 1 tot 3. Zeven quick wins betekent dat de inspanning te licht is geschat; controle en onderhoud zijn de gebruikelijke boosdoeners. Twee quick wins deze maand, gekozen op frequentie, met een dag in de agenda. Eén kans bewust laten liggen, met reden. De sterkste vorm komt van je niet-lijst."],
      flow: "all",
      state: { kansen: "idle", impact: "ok", inspanning: "ok", matrix: "ok", quickwins: "ok", agenda: "ok", laten: "ok" },
    },
  ],
});

/** Module 5 · Eindproject: Mijn AI Opportunity Map (project). De vier onderdelen en hoe ze samenhangen. */
export const eindprojectMijnAiOpportunityMapScene = buildScene({
  id: "eindproject-mijn-ai-opportunity-map",
  title: "Eindproject: Mijn AI Opportunity Map",
  objective: "Vier onderdelen op één canvas, gedeeld met één persoon en getest met een eerste quick win tegen een nulmeting.",
  outcomes: [
    "Vier onderdelen op één plek: tien kansen in taakvorm, de matrix, twee quick wins met datum, één bewuste niet-doen met wat wél mag.",
    "Een quick win is pas een plan met materiaal, uitgeschreven instructie, controle en een uur in de agenda.",
    "Laat één persoon ernaar kijken en meet de eerste uitvoering tegen een nulmeting.",
  ],
  objects: [
    { id: "kansen", kind: "doc-stack", label: "Tien kansen", sub: "taakvorm en twee scores", at: g(-1.5, 0) },
    { id: "matrix", kind: "canvas", label: "Matrix", sub: "plus één zin: wat valt op?", at: g(-0.5, 0) },
    { id: "quickwins", kind: "trigger", label: "Twee quick wins", sub: "met instructie en datum", at: g(0.5, 0) },
    { id: "nietdoen", kind: "guardrail", label: "Bewuste niet-doen", sub: "met reden en wat wél mag", at: g(1.5, 0) },
    { id: "meting", kind: "eval", label: "Nulmeting", sub: "tijd nu tegen gemeten tijd", at: g(1.3, 1.2) },
    { id: "map", kind: "report", label: "Opportunity Map", sub: "één canvas, voor het team", at: g(0, 1.2) },
    { id: "collega", kind: "employee", label: "Sparringpartner", sub: "welke kans mis ik?", at: g(-1.3, 1.2) },
  ],
  steps: [
    {
      id: "vier",
      title: "Vier onderdelen, één plek",
      badge: "idee",
      body: ["Je hebt de onderdelen al: tien kansen, een matrix, twee quick wins en één bewuste niet-doen. In dit eindproject maak je ze af, leg je ze naast elkaar in één overzicht, laat je iemand anders ernaar kijken en voer je de eerste quick win uit. Een kansenkaart die niemand heeft gezien en waar niets van is gedaan, is een oefening gebleven."],
      show: ["kansen", "matrix", "quickwins", "nietdoen", "map"],
    },
    {
      id: "kansen-matrix",
      title: "Stap 1 en 2: kansen en matrix",
      badge: "techniek",
      body: [
        "Schrijf elke kans op één regel: taak, tijd met AI, tijd nu, hoe vaak, materiaal, impact en inspanning. Lees de tien alsof je ze aan een nieuwe medewerker uitlegt, en herschrijf wat toelichting nodig heeft.",
        "Plaats de tien op nummer in de matrix en kijk naar het patroon. Zitten de quick wins allemaal in dezelfde functie? Hangen de strategische kansen af van hetzelfde ontbrekende ding? Schrijf onder de matrix één zin: wat valt op?",
      ],
      flow: [{ from: "kansen", to: "matrix", kind: "dependency" }, { from: "kansen", to: "map", kind: "dependency" }, { from: "matrix", to: "map", kind: "dependency" }],
      state: { kansen: "ok", matrix: "ok" },
    },
    {
      id: "quickwins",
      title: "Stap 3: maak de quick wins uitvoerbaar",
      badge: "techniek",
      body: ["Per quick win vijf regels: de taak, het materiaal dat je meegeeft, de instructie die je uitschrijft (verzin niets, laat ontbrekende velden leeg, markeer wat je niet zeker weet), de controle in maximaal een minuut, en de eerste keer: de dag en het uur in je agenda. Noteer ook hoe lang de taak nu kost. Dat is je nulmeting."],
      flow: [{ from: "quickwins", to: "map", kind: "dependency" }],
      state: { quickwins: "ok" },
    },
    {
      id: "nietdoen",
      title: "Stap 4: de bewuste niet-doen",
      badge: "techniek",
      body: ["Maak de zin af: 'Wij gebruiken geen AI voor deze taak, omdat ... Wat wél mag: ...' Het tweede deel is belangrijk. Zo wordt de niet-doen een afspraak waar je team mee kan werken, geen verbod dat omzeild wordt. Een sterke niet-doen gaat over iets dat wél kan. Zet de zin prominent op het canvas."],
      callout: { title: "Een voorbeeld uit de les", body: "Geen AI bij klachten van klanten die al meerdere keren hebben gemaild; wel: de eerdere mails samenvatten voor degene die belt." },
      flow: [{ from: "nietdoen", to: "map", kind: "dependency" }],
      state: { nietdoen: "ok" },
    },
    {
      id: "delen",
      title: "Stap 5: deel het met één persoon",
      badge: "techniek",
      body: [
        "Laat het canvas zien aan één collega, compagnon of sparringpartner en stel drie vragen. Welke kans mis ik die jij elke week ziet? Welke inschatting klopt volgens jou niet? Zou jij de twee quick wins ook kiezen?",
        "Luister vooral naar de tweede vraag. Pas het canvas aan waar je overtuigd bent en noteer de rest als verschil van inzicht.",
      ],
      flow: [{ from: "map", to: "collega", tone: "data", kind: "exchange" }],
      state: { collega: "ok", map: "ok" },
    },
    {
      id: "meten",
      title: "Stap 6: voer de eerste quick win uit en meet",
      badge: "techniek",
      body: ["Op de dag in je agenda doe je de taak één keer met de assistent, precies zoals je het hebt opgeschreven. Meet de tijd van begin tot bruikbaar resultaat, inclusief je controle. Noteer op het canvas: de gemeten tijd, wat je moest aanpassen, en of je het resultaat zonder gêne zou gebruiken."],
      callout: { title: "Waar het canvas komt te hangen", body: "Zet het waar je team het ziet: in de gedeelde map, op de muur, in het overleg. En zet een herbeoordeling in de agenda over zes maanden." },
      flow: [["quickwins", "meting", "data"], ["meting", "map", "data"]],
      state: { meting: "ok" },
    },
    {
      id: "check",
      title: "Test op echte taken",
      badge: "check",
      body: ["De gemeten tijd van je eerste quick win ligt meer dan de helft hoger dan je schatting. Wat doe je?"],
      choice: {
        prompt: "De winst valt tegen. Wat nu?",
        options: [
          { id: "scores", label: "Scores van vergelijkbare kansen aanpassen: controle of inrichting was te licht", correct: true, note: "Dan heb je iets belangrijkers geleerd dan een quick win: je inschatting was te optimistisch, en je weet op welk van de vier delen. Pas de scores aan en kijk of de tweede quick win een betere start is.", flow: [["meting", "map", "data"]], state: { map: "ok" }, highlight: ["meting"] },
          { id: "weg", label: "De kaart weggooien: AI werkt niet in dit bedrijf", correct: false, note: "De kaart is pas goed als hij klopt in de praktijk, en dat merk je in de eerste vier weken. Een tegenvallende meting zegt waar je inschatting fout zat.", state: { map: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vier onderdelen op één plek: tien kansen in taakvorm, de matrix, twee quick wins met datum, één bewuste niet-doen met wat wél mag. Een quick win is pas een plan met materiaal, uitgeschreven instructie, controle en een uur in de agenda. Laat één persoon ernaar kijken, vooral naar je inschattingen van inspanning. Meet de eerste uitvoering tegen een nulmeting. Hang het canvas waar het team het ziet en herbeoordeel over zes maanden."],
      flow: "all",
      state: { kansen: "ok", matrix: "ok", quickwins: "ok", nietdoen: "ok", meting: "ok", map: "ok", collega: "ok" },
    },
  ],
});
