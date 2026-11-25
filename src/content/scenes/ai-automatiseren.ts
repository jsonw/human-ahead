import { buildScene } from "./patterns";

/** Scènes voor cursus 06 · Automatiseren met AI, n8n & Make (modules zonder eigen scène). */

export const triggerStappenActiesScene = buildScene({
  id: "trigger-stappen-acties",
  title: "Eén model, drie assen",
  outcomes: ["Wat alle no-code platforms gemeen hebben, zodat je er maar één hoeft te leren.", "De drie assen waarop ze echt verschillen: hosting, prijsmodel, flexibiliteit.", "Hoe je kiest op basis van je eisen, niet op basis van de demo."],
  objects: [
    { id: "trigger", kind: "trigger", label: "Trigger", sub: "iets gebeurt" },
    { id: "acties", kind: "workflow", label: "Acties", sub: "haal op, bewerk, beslis, verstuur" },
    { id: "hosting", kind: "server", label: "Hosting", sub: "waar staan je gegevens?" },
    { id: "prijs", kind: "spreadsheet", label: "Prijsmodel", sub: "per taak, per uitvoering, vast" },
    { id: "flex", kind: "api", label: "Flexibiliteit", sub: "HTTP- en code-stap" },
    { id: "systeem", kind: "crm", label: "Jouw systemen", sub: "formulier, CRM, mail, boekhouding" },
    { id: "keuze", kind: "decision", label: "Keuze", sub: "voor minstens een jaar" },
  ],
  perRow: 4,
  steps: [
    { id: "model", title: "Onder elke naam zit hetzelfde model", badge: "idee", body: ["Een workflow is een keten van blokken: eerst een trigger, dan acties. Gegevens stromen van blok naar blok als velden. n8n zegt nodes en workflow, Make zegt modules en scenario, Zapier zegt triggers en actions in een Zap. Zelfde ding, andere woorden. Je zes blokken uit module 1 passen overal in."], flow: [["trigger", "acties", "event"]], state: { trigger: "ok" } },
    { id: "hosting", title: "As 1: hosting", badge: "techniek", body: ["Waar draait de workflow en waar staan de gegevens die erdoorheen gaan? Bij een cloud-platform buiten je eigen beheer. Verwerk je klantgegevens, personeelsgegevens of medische informatie, dan is dit geen voorkeur maar een eis uit de AVG. Zelf hosten geeft die controle, tegen de prijs van beheer."], flow: [["acties", "hosting", "data"]], state: { hosting: "warn" } },
    { id: "prijs", title: "As 2: prijsmodel", badge: "techniek", body: ["Per taak of operatie (elke stap telt), per uitvoering (elke start telt) of vast per maand. Een workflow van twaalf stappen die 500 keer per maand draait, is 6.000 operaties of 500 uitvoeringen. Reken per verwerking, niet per maand, en reken ook een drukke maand door."], flow: [{ from: "acties", to: "prijs", tone: "data", kind: "dependency" }], state: { prijs: "ok", hosting: "ok" } },
    { id: "flex", title: "As 3: flexibiliteit", badge: "techniek", body: ["Hoe ver kom je zonder developer? Zodra jouw systeem niet in de lijst kant-en-klare koppelingen staat, heb je een generieke HTTP-stap nodig die met de API praat, en soms een code-stap voor een bewerking die niet in een blokje past. Je gebruikt vijf koppelingen, geen zesduizend: controleer of jouw vijf erbij zitten."], flow: [["acties", "flex", "request"], ["flex", "systeem", "request"], ["systeem", "flex", "response"]], state: { flex: "ok", systeem: "ok" } },
    { id: "kiezen", title: "Kiezen in deze volgorde", badge: "voorbeeld", body: ["Begin bij de eis, tel je verwerkingen, controleer je systemen, bouw hetzelfde proefje in twee tools, kies en blijf minstens een jaar. Van Dijk verwerkt adressen en foto's van meterkasten; de planningssoftware had geen koppeling, wel een API. Hosting plus die API gaf de doorslag: zelf hosten met een HTTP-stap."], flow: [{ from: "hosting", to: "keuze", tone: "data", kind: "arrow" }, { from: "flex", to: "keuze", tone: "data", kind: "arrow" }, { from: "prijs", to: "keuze", tone: "data", kind: "arrow" }], state: { keuze: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je wilt storingsmeldingen met klantadressen en telefoonnummers verwerken. Waar begint je platformkeuze?"],
      choice: {
        prompt: "Wat kijk je als eerste na?",
        options: [
          { id: "eis", label: "Bij de eis: is er een self-hosted of open-source optie?", correct: true, note: "Gegevenslocatie is een eis die vóór prijs en gemak komt. Die beperkt je keuze voordat je naar iets anders kijkt.", highlight: ["hosting"] },
          { id: "koppelingen", label: "Bij het aantal koppelingen en de prijs", correct: false, note: "Je gebruikt een handvol koppelingen en de prijs is bij vijftien meldingen per week nergens groot. De eis bepaalt, de rest volgt.", state: { keuze: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Alle platforms bouwen dezelfde keten van trigger en acties. Ze verschillen op drie assen: hosting, prijsmodel en flexibiliteit. Gegevenslocatie is een eis die vóór prijs en gemak komt. Bouw hetzelfde proefje in twee tools, kies, en blijf minstens een jaar."], flow: "all", state: { keuze: "ok", hosting: "ok" } },
  ],
});

export const webhookDeDeurbelScene = buildScene({
  id: "webhook-de-deurbel",
  title: "Webhooks: de deurbel",
  outcomes: ["Wat een webhook is, in één beeld dat je aan een collega kunt doorgeven.", "Wat er precies wordt meegestuurd en hoe je dat in je workflow gebruikt.", "De drie dingen die je regelt voordat een webhook productie in gaat."],
  objects: [
    { id: "webshop", kind: "browser", label: "Webshop", sub: "systeem A, belt aan" },
    { id: "bel", kind: "trigger", label: "Webhook-adres", sub: "de bel" },
    { id: "bericht", kind: "package", label: "Bericht", sub: "ordernummer, klant, bedrag" },
    { id: "workflow", kind: "workflow", label: "Jouw workflow", sub: "systeem B, zit binnen" },
    { id: "sleutel", kind: "api-key", label: "Adres is een sleutel" },
    { id: "ontdubbel", kind: "guardrail", label: "Ontdubbeling", sub: "ordernummer al gezien?" },
  ],
  perRow: 3,
  steps: [
    { id: "bel", title: "Jij zit binnen, de bezorger belt aan", badge: "idee", body: ["Een webhook is een afspraak tussen twee systemen: zodra er bij A iets gebeurt, stuurt A direct een bericht naar een webadres van B. B hoeft niet te vragen. Je loopt niet elke vijf minuten naar de deur; de bel gaat en jij reageert. Dat adres plak je in het andere systeem bij de instelling die meestal webhook of notificatie-URL heet."], show: ["webshop", "bel", "workflow"], flow: [["webshop", "bel", "event"]], state: { bel: "ok" } },
    { id: "bericht", title: "Het bericht is je input-blok", badge: "techniek", body: ["Bij de gebeurtenis stuurt het systeem een HTTP-verzoek, meestal POST, met de gegevens als gestructureerde tekst. Voor jou is dat een lijst velden: naam, e-mail, bedrag, ordernummer, tijdstip. Bekijk één echt bericht voordat je bouwt; het ziet er vaak anders uit dan de documentatie beloofde."], flow: [["bel", "bericht", "data"], ["bericht", "workflow", "data"]], state: { bericht: "ok", workflow: "busy" } },
    { id: "bevestiging", title: "Bevestiging terug, de webshop gaat door", badge: "techniek", body: ["Je workflow start en stuurt een korte bevestiging terug: ontvangen. Het verzendende systeem gaat door met zijn werk. Duwen in plaats van halen: bij een webhook neemt het systeem waar iets gebeurt het initiatief, bij een API-aanroep vraag jij zelf, op een moment dat jij kiest."], flow: [["workflow", "webshop", "ok"]], state: { workflow: "ok", webshop: "ok" } },
    { id: "sleutel", title: "Het adres is een sleutel", badge: "probleem", body: ["Iedereen die het adres kent, kan erop aanbellen en nepgegevens in je workflow duwen. Behandel het als een wachtwoord: niet in een gedeeld document, niet in een chatbericht. Zet de geheime handtekening of het token van het bronsysteem aan en controleer die als eerste stap."], flow: [{ from: "sleutel", to: "bel", tone: "data", kind: "dependency" }], state: { sleutel: "warn" } },
    { id: "dubbel", title: "De bel gaat soms twee keer", badge: "probleem", body: ["Komt jouw bevestiging niet snel genoeg terug, dan stuurt het bronsysteem het bericht opnieuw. Dat is bedoeld gedrag, geen fout. Controleer op het ordernummer of een ander uniek kenmerk vóór je iets doet. En weet wat er gebeurt als jij niet thuis bent: probeert het bronsysteem later opnieuw, of bouw jij een periodieke controle?"], flow: [{ from: "webshop", to: "bel", tone: "event", count: 2 }, ["bel", "ontdubbel", "data"]], state: { ontdubbel: "ok", sleutel: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Bij de eerste test komt het bericht van de afsprakentool twee keer binnen. Is dat een fout in het bronsysteem?"],
      choice: {
        prompt: "Wat is er aan de hand?",
        options: [
          { id: "normaal", label: "Nee: bedoeld gedrag. Ontdubbel op het afspraak-id", correct: true, note: "De tool kreeg niet snel genoeg een bevestiging en belde opnieuw aan. Jouw workflow moet daar tegen kunnen.", highlight: ["ontdubbel"] },
          { id: "melden", label: "Ja, meld het bij de leverancier", correct: false, note: "Opnieuw sturen is hoe webhooks betrouwbaar blijven. De oplossing zit bij jou: een controle op een uniek kenmerk vóór de actie.", state: { webshop: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Een webhook is een deurbel: systeem A belt aan bij een adres van jou zodra er iets gebeurt, met de gegevens erbij. Het bericht is je input-blok. Het adres is een sleutel, twee keer aanbellen is normaal, en weet wat er gebeurt als je niet thuis bent."], flow: "all", state: { workflow: "ok", ontdubbel: "ok" } },
  ],
});

export const vijfAiStappenInEenFlowScene = buildScene({
  id: "vijf-ai-stappen-in-een-flow",
  title: "Vijf plekken voor een AI-stap",
  outcomes: ["De vijf plekken waar een AI-stap een workflow slimmer maakt, en wat ze gemeen hebben.", "Per plek de controle die erbij hoort, want een model voorspelt en beslist niet.", "Hoe je een AI-stap zó vraagt dat de volgende node het antwoord kan lezen."],
  objects: [
    { id: "formulier", kind: "trigger", label: "Formulier verstuurd" },
    { id: "classificeer", kind: "classifier", label: "Classificeren", sub: "één label, of onzeker" },
    { id: "extraheer", kind: "chunks", label: "Extraheren", sub: "velden, leeg als niet gevonden" },
    { id: "controle", kind: "guardrail", label: "Controle", sub: "past het antwoord in de vorm?" },
    { id: "crm", kind: "crm", label: "CRM" },
    { id: "concept", kind: "output", label: "Concept", sub: "nooit automatisch verzenden" },
    { id: "mens", kind: "employee", label: "Collega", sub: "leest en verstuurt" },
  ],
  perRow: 4,
  steps: [
    { id: "node", title: "Eén node, een vaste antwoordvorm", badge: "idee", body: ["Vaste regels werken zolang de input gestructureerd is. Zodra er mensentaal binnenkomt, houden regels op; daar komt het model. Maar in een workflow leest geen mens het antwoord voordat de volgende stap het gebruikt. Daarom dwing je de vorm af: een label uit een lijst, een getal, een korte tekst. Vrije tekst is voor een workflow ruis."], show: ["formulier", "classificeer", "controle"], flow: [["formulier", "classificeer", "data"], ["classificeer", "controle", "response"]] },
    { id: "classificeren", title: "Classificeren en routeren", badge: "techniek", body: ["Begin hier. De vraag is klein: offerteaanvraag, vraag, klacht, factuur of overig? Het antwoord is één woord uit een vaste lijst, plus de categorie onzeker die naar een mens gaat. Routeren is classificeren met een actie eraan: dit gaat naar Sam. Werk met een vaste lijst en een fallback-ontvanger."], flow: [["controle", "crm", "ok"], ["controle", "mens", "event"]], state: { controle: "ok", classificeer: "ok" } },
    { id: "extraheren", title: "Extraheren: waar het het vaakst misgaat", badge: "probleem", body: ["Een bedrag van 1.250,00 ziet er net zo stellig uit als 12.500,00. Een model leest; het rekent niet en het weet niet of het goed las. Bij geld, data en nummers hoort altijd een bevestiging door een mens of een harde controle vóór er iets wordt geboekt. Laat een veld leeg als het er niet staat. Gok niet."], flow: [["formulier", "extraheer", "data"], ["extraheer", "controle", "response"]], state: { extraheer: "warn" } },
    { id: "concepten", title: "Samenvatten en concepten", badge: "techniek", body: ["Samenvatten loont bij lange input: drie regels, dan besluiten, dan acties, met de bron erbij. Concepten winnen de meeste tijd: een antwoord dat een medewerker in twintig seconden leest en met één aanpassing verstuurt. De regel is absoluut: het concept komt in de concepten-map, nooit direct bij de klant."], flow: [["extraheer", "concept", "data"], ["concept", "mens", "response"]], state: { concept: "ok", mens: "ok", extraheer: "ok" } },
    { id: "mira", title: "Mira: drie soorten berichten plus onzeker", badge: "voorbeeld", body: ["Aanmeldingen krijgen een geëxtraheerde samenvatting in haar CRM en een conceptantwoord in haar toon. Vragen krijgen een concept op basis van haar FAQ. Leveranciers krijgen niets. Onzeker gaat ongewijzigd naar haar inbox. Ze leest en verstuurt elk concept zelf; dat is bij haar werk geen beperking maar het product."], flow: [["classificeer", "crm", "data"], ["mens", "crm", "ok"]], state: { crm: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je laat AI het factuurbedrag uit e-mails halen en direct in je boekhouding zetten. Wat ontbreekt?"],
      choice: {
        prompt: "Wat ontbreekt?",
        options: [
          { id: "controle", label: "Een bevestiging door een mens of een harde controle vóór het boeken", correct: true, note: "Extractie is nuttig, maar een model voorspelt. Bij geld en cijfers altijd een controlestap voordat er iets wordt geboekt.", highlight: ["controle"] },
          { id: "niets", label: "Niets, het bedrag ziet er zeker uit", correct: false, note: "Dat is precies het gevaar van extractie: het antwoord ziet er altijd zeker uit, ook als het verkeerd las.", state: { extraheer: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vijf plekken: classificeren, samenvatten, routeren, extraheren, concepten. Begin met classificeren. Elke AI-stap krijgt een afgebakende vraag, geeft een antwoord in een vaste vorm, en de volgende node controleert of het past. Twijfel gaat naar een mens; geld wordt bevestigd vóór het boeken; concepten worden gelezen vóór het verzenden."], flow: "all", state: { controle: "ok", mens: "ok" } },
  ],
});

export const deterministischVersusAgentischScene = buildScene({
  id: "deterministisch-versus-agentisch",
  title: "Deterministisch versus agentisch",
  outcomes: ["Het verschil tussen een workflow die elke keer hetzelfde doet en een agent die zelf de stappen kiest.", "Wat dat betekent voor voorspelbaarheid, testen en kosten.", "Waarom de toollijst het belangrijkste ontwerpdocument van een agent is."],
  objects: [
    { id: "input", kind: "document", label: "Input", sub: "dezelfde lead" },
    { id: "workflow", kind: "workflow", label: "Workflow", sub: "jij bepaalt de stappen vooraf" },
    { id: "agent", kind: "agent", label: "Agent", sub: "het model kiest tijdens het draaien" },
    { id: "tools", kind: "mcp-hub", label: "Toollijst", sub: "zoek, lees, maak aan, verstuur" },
    { id: "uitkomst", kind: "output", label: "Uitkomst" },
    { id: "plafond", kind: "guardrail", label: "Plafond", sub: "stappen, tokens, euro's" },
    { id: "log", kind: "monitor", label: "Log", sub: "elke keuze leesbaar" },
  ],
  perRow: 4,
  steps: [
    { id: "wie", title: "Het verschil is wie de volgorde bepaalt", badge: "idee", body: ["Beide gebruiken een model. In een workflow vult het model één stap in en bepaalt de workflow wat daarna gebeurt. Een agent krijgt een doel en bepaalt zelf welke stappen nodig zijn, in welke volgorde, en wanneer hij klaar is. Jij bij het bouwen, of het model tijdens het draaien."], show: ["input", "workflow", "agent"], flow: [["input", "workflow", "data"], ["input", "agent", "data"]] },
    { id: "workflow", title: "Workflow: dezelfde input, dezelfde route", badge: "techniek", body: ["Voorspelbaar, testbaar met twintig gevallen en twintig verwachte uitkomsten, kosten per run bekend en constant. Een fout gaat elke keer op dezelfde manier fout, dus je vindt hem. Voor alles met vaste regels, en dat zijn de meeste bedrijfsprocessen."], flow: [["workflow", "uitkomst", "response"]], state: { workflow: "ok", uitkomst: "ok" } },
    { id: "agent", title: "Agent: elke ronde kiest het model", badge: "techniek", body: ["Het model leest de toollijst, kiest een tool, krijgt het resultaat terug en kiest opnieuw, tot het vindt dat het doel bereikt is. In drie rondes klaar, of in dertig als een tool steeds een foutmelding geeft. Dezelfde input kan een andere route opleveren; een fout gaat elke keer anders fout. Zonder plafond is een agent een rekening met een onbekend bedrag."], flow: [{ from: "agent", to: "tools", tone: "request", count: 3, kind: "exchange" }, { from: "tools", to: "agent", tone: "response", count: 3, kind: "exchange" }, ["agent", "uitkomst", "response"]], state: { agent: "busy", uitkomst: "warn" } },
    { id: "tools", title: "De toollijst bepaalt de schade", badge: "probleem", body: ["Een agent zonder tools is een chatbot. Met alleen leestools maakt hij hooguit een verkeerde samenvatting. Met verstuur mail kan hij een klant mailen. Met verwijder record kan hij je CRM opschonen op een manier die je niet bedoelde. Least privilege: lezen eerst, voorstellen daarna, schrijven alleen met bevestiging per actie, verwijderen niet."], highlight: ["tools"], state: { tools: "warn", agent: "idle" } },
    { id: "plafond", title: "Plafond en log", badge: "techniek", body: ["Een maximum per run op stappen, tokens en euro's. En elke tool-aanroep en elke keuze gelogd, leesbaar voor een niet-technisch persoon; zonder dat kun je niet leren van wat misging. Studio Noord heeft één agent-stap binnen een gewone workflow: voorbereiding van tien regels, twee leestools, Sam leest het vóór het gesprek. Een fout is hooguit een scheve notitie."], flow: [{ from: "plafond", to: "agent", tone: "data", kind: "dependency" }, ["agent", "log", "data"]], state: { plafond: "ok", log: "ok", tools: "ok", uitkomst: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Elke binnenkomende lead moet naar de juiste collega, op basis van drie vaste criteria. Agent of workflow?"],
      choice: {
        prompt: "Wat bouw je?",
        options: [
          { id: "workflow", label: "Workflow: de regels staan vast, dus je wilt voorspelbaar gedrag", correct: true, note: "Staan de stappen vast vóór het draait, dan is het een workflow, eventueel met een AI-stap. Een agent voegt hier alleen onvoorspelbaarheid en kosten toe.", highlight: ["workflow"] },
          { id: "agent", label: "Agent, dat is moderner", correct: false, note: "Drie vaste criteria zijn geen open taak. Je betaalt voor onvoorspelbaarheid die je niet nodig had.", state: { agent: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Workflow: jij bepaalt de stappen vooraf. Agent: het model kiest tijdens het draaien. Workflows zijn voorspelbaar, testbaar en constant in kosten; agents kunnen improviseren en zijn daarom onvoorspelbaar. Een agent is zo veilig als zijn toollijst, en hoort meestal binnen een workflow, niet in plaats ervan."], flow: "all", state: { workflow: "ok", plafond: "ok", log: "ok" } },
  ],
});

export const retriesLoggingTimeoutsOntdubbelingScene = buildScene({
  id: "retries-logging-timeouts-ontdubbeling",
  title: "Retries, logging, timeouts en ontdubbeling",
  outcomes: ["De vier dingen die je aan elke workflow toevoegt voordat hij in productie gaat.", "Waarom ze bij elkaar horen: samen vangen ze de storingen op die altijd komen.", "Waar in de workflow elk van de vier zit, zodat je ze kunt tekenen vóór je bouwt."],
  objects: [
    { id: "trigger", kind: "trigger", label: "Webhook", sub: "formulier verstuurd" },
    { id: "ontdubbel", kind: "guardrail", label: "Ontdubbeling", sub: "id al gezien? stop" },
    { id: "log", kind: "spreadsheet", label: "Log", sub: "één rij per run" },
    { id: "crm", kind: "crm", label: "CRM-aanroep", sub: "timeout 15 s, 3 retries" },
    { id: "wachtrij", kind: "queue", label: "Wachtrij", sub: "niet in het niets" },
    { id: "beheerder", kind: "employee", label: "Beheerder", sub: "krijgt een melding" },
  ],
  perRow: 3,
  steps: [
    { id: "drie", title: "Drie soorten storingen", badge: "idee", body: ["In de editor werkt alles: één inzending tegelijk, alle systemen bereikbaar, nette input. Productie is anders. Elke storing valt in een van drie soorten: iets antwoordt tijdelijk niet, iets antwoordt nooit, of iets komt twee keer binnen. Retries vangen de eerste op, timeouts de tweede, ontdubbeling de derde. Logging vertelt achteraf welke het was."], show: ["trigger", "crm"], flow: [["trigger", "crm", "data"]] },
    { id: "ontdubbel", title: "Ontdubbeling: direct na de trigger", badge: "techniek", body: ["De meest voorkomende productiefout. Kies een uniek kenmerk (inzending-id, ordernummer, bericht-id), bewaar wat je hebt gezien, en controleer vóór je iets doet. Schrijf het kenmerk weg vóór de acties, niet erna: anders zijn twee runs vlak na elkaar allebei nieuw. Ontdubbel niet op e-mailadres alleen."], flow: [{ from: "trigger", to: "ontdubbel", tone: "event", count: 2 }], state: { ontdubbel: "ok" } },
    { id: "retries", title: "Retries en timeouts: tijdelijk of nooit", badge: "techniek", body: ["Een 500 of 429 werkt over tien seconden vaak weer: opnieuw proberen, met oplopende wachttijd (10, 30, 90 seconden), maximaal drie keer. Een 401 of 404 krijgt geen retry; opnieuw proberen verandert daar niets aan. Zonder timeout wacht een node oneindig op een systeem dat niet antwoordt. Een CRM-aanroep: 15 tot 30 seconden. Een timeout telt als tijdelijke fout en mag een retry krijgen."], flow: [{ from: "ontdubbel", to: "crm", tone: "request", count: 3 }], state: { crm: "warn" } },
    { id: "log", title: "Logging: weten wat er gebeurde", badge: "techniek", body: ["Eén regel per run: wanneer, welk uniek kenmerk, wat kwam binnen, wat werd besloten, wat werd gedaan, en of het lukte. Op drie plekken: direct na ontvangst, na elke beslissing, na elke externe actie. Een rij in een spreadsheet volstaat. Log niet meer persoonsgegevens dan nodig en bepaal een bewaartermijn."], flow: [["ontdubbel", "log", "data"], ["crm", "log", "data"]], state: { log: "ok", crm: "ok" } },
    { id: "uitzondering", title: "Wat na drie retries faalt", badge: "probleem", body: ["Bij Studio Noord was het CRM een avond in onderhoud. Zeven leads, zeven mislukte aanroepen, en de workflow ging door met een lege CRM-link. Niemand merkte het tot een klant navroeg. Sinds de ombouw: melding naar de beheerder met het kenmerk en de laatste foutmelding, en de inzending in een wachtrij zodat hij niet verloren gaat."], flow: [["crm", "wachtrij", "error"], ["crm", "beheerder", "event"]], state: { wachtrij: "ok", beheerder: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De CRM-aanroep geeft 401 terug: de sleutel klopt niet. Retry?"],
      choice: {
        prompt: "Opnieuw proberen?",
        options: [
          { id: "nee", label: "Nee: direct naar het uitzonderingspad", correct: true, note: "Opnieuw proberen verandert niets aan een verkeerde sleutel en vervuilt je logs. Retries zijn voor tijdelijke fouten: 500, 429, timeout.", highlight: ["beheerder"] },
          { id: "ja", label: "Ja, drie keer met oplopende wachttijd", correct: false, note: "Dat is het recept voor een 500 of 429. Een 401 is geen tijdelijke storing; de beheerder moet het weten, nu.", state: { crm: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Tijdelijk niet bereikbaar: retries. Nooit antwoord: timeouts. Twee keer binnen: ontdubbeling. Logging vertelt achteraf welke. Ontdubbeling direct na de trigger, weggeschreven vóór je handelt; retries alleen bij tijdelijke fouten, maximaal drie; wat daarna faalt, geeft een melding en komt in een wachtrij."], flow: "all", state: { crm: "ok", log: "ok", beheerder: "idle" } },
  ],
});

export const formulierNaarLeadflowScene = buildScene({
  id: "formulier-naar-leadflow",
  title: "Van formulier naar leadflow",
  outcomes: ["Hoe alle onderdelen uit de cursus samenkomen in één werkende leadflow.", "Waar in de bouw de keuzes zitten tussen een demo en productie.", "Waarom de mens vlak vóór het verzenden staat en de noodstop vooraan."],
  objects: [
    { id: "formulier", kind: "trigger", label: "Contactformulier", sub: "webhook" },
    { id: "noodstop", kind: "guardrail", label: "Noodstop + ontdubbeling", sub: "AAN? id nieuw?" },
    { id: "kwalificatie", kind: "classifier", label: "Kwalificatie", sub: "één AI-stap, vijf regels" },
    { id: "crm", kind: "crm", label: "CRM", sub: "zoek of maak contact" },
    { id: "concept", kind: "output", label: "Concept", sub: "toon van Sam" },
    { id: "team", kind: "chat", label: "Melding + taak" },
    { id: "sam", kind: "owner", label: "Sam", sub: "leest, past aan, verstuurt" },
  ],
  perRow: 4,
  steps: [
    { id: "doel", title: "Wat we bouwen", badge: "idee", body: ["Studio Noord krijgt vijftien tot twintig aanvragen per week. Nu beoordeelt Sam elke aanvraag zelf: tien minuten per lead. Doel: twee minuten per lead, nul leads die kwijtraken, en geen enkel bericht naar een klant dat Sam niet heeft gelezen. Zes modules aan losse onderdelen, in dertig minuten aaneen."], show: ["formulier", "sam"], highlight: ["sam"] },
    { id: "noodstop", title: "Stap 1: trigger, noodstop, ontdubbeling", badge: "techniek", body: ["De webhook-trigger krijgt het productieadres van het formulier. Direct daarna twee logica-nodes: is de cel Leadflow actief op AAN, en is het inzending-id nieuw? Het id wordt weggeschreven vóórdat er verder iets gebeurt; twee inzendingen binnen een seconde, de tweede stopt. Dan de eerste logregel."], flow: [["formulier", "noodstop", "event"]], state: { noodstop: "ok" } },
    { id: "kwalificatie", title: "Stap 2 en 3: kwalificeren en routeren", badge: "techniek", body: ["Eén AI-node classificeert en extraheert tegelijk, in precies vijf regels: categorie, type ruimte, locatie, omvang, urgentie. De node erna controleert of de categorie bestaat; anders wordt het ONZEKER. Leverancier: stop. Particulier: standaardconcept. Onzeker: melding, lees zelf. Offerte en vraag gaan door naar het CRM, met timeout 20 seconden en drie retries."], flow: [["noodstop", "kwalificatie", "data"], ["kwalificatie", "crm", "response"]], state: { kwalificatie: "ok", crm: "ok" } },
    { id: "concept", title: "Stap 4: het persoonlijke concept", badge: "techniek", body: ["De tweede AI-node schrijft een eerste reactie in de toon van Sam: maximaal 120 woorden, begint met iets specifieks uit de aanvraag, stelt één concrete vraag, geen prijzen, geen beloftes. Het concept gaat naar de concepten-map van Sam. Nooit automatisch verzenden. Faalt de AI-node: geen concept, wel een melding, en de workflow gaat door."], flow: [["crm", "concept", "data"], ["concept", "sam", "response"]], state: { concept: "ok" } },
    { id: "melding", title: "Stap 5: melding, taak, en het uitzonderingspad", badge: "techniek", body: ["Een bericht in het teamkanaal met label, naam en twee links, en een opvolgtaak met deadline de volgende werkdag. Sam opent zijn concepten-map, leest, past een zin aan en verstuurt: zijn eigen mailprogramma is de goedkeuringsstap. Een inzending met een spatie als e-mailadres gaat niet naar het CRM maar naar een melding onvolledige lead."], flow: [["crm", "team", "event"], ["team", "sam", "event"]], state: { team: "ok", sam: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Test met twintig echte aanvragen: zeventien goed, twee ONZEKER, één keer VRAAG waar het OFFERTE had moeten zijn. Wat doe je?"],
      choice: {
        prompt: "Wat pas je aan?",
        options: [
          { id: "omschrijving", label: "Eén zin in de categorieomschrijving", correct: true, note: "Fouten los je op in de omschrijving, niet in het model. Twee keer onzeker waren aanvragen waar Sam zelf ook over twijfelde; dat is precies de bedoeling.", highlight: ["kwalificatie"] },
          { id: "model", label: "Een ander, sterker model kiezen", correct: false, note: "Eén afwijking op twintig is geen modelprobleem. Een scherpere omschrijving van wat een offerte is, kost één zin.", state: { kwalificatie: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Een keten van blokken die je elk al kent; de volgorde en de controles maken hem productierijp. Noodstop en ontdubbeling vooraan, één AI-node die kwalificeert in een vaste vorm, een tweede die een concept schrijft dat nooit automatisch wordt verstuurd, de mens vlak vóór het verzenden, en elk extern systeem met timeout, retries en fallback."], flow: "all", state: { sam: "ok", concept: "ok", crm: "ok" } },
  ],
});
