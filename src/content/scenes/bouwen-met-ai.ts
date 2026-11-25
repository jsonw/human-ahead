import { buildScene } from "./patterns";

/** Scènes voor cursus 07 · Bouwen met AI: Lovable, API's, MCP & moderne apps (modules zonder eigen scène). */

export const beschrijfGenereerInspecteerScene = buildScene({
  id: "beschrijf-genereer-inspecteer",
  title: "Beschrijf, genereer, inspecteer, itereer, test",
  outcomes: ["De vijf stappen die bij Lovable, Bolt, v0 en elke volgende tool hetzelfde zijn.", "Waarom beschrijven en inspecteren de kwaliteit bepalen, niet de generatie.", "Eén wijziging per ronde en een testaccount per rol."],
  objects: [
    { id: "opdracht", kind: "prompt", label: "Beschrijving", sub: "gebruikers, taken, data, rechten" },
    { id: "tool", kind: "assistant", label: "Bouwtool", sub: "genereert in minuten" },
    { id: "app", kind: "browser", label: "Eerste versie" },
    { id: "db", kind: "database", label: "Database", sub: "wie ziet welke rijen?" },
    { id: "inspectie", kind: "eval", label: "Inspectie", sub: "tabellen, sleutels, toegangsregels" },
    { id: "test", kind: "team", label: "Testaccounts", sub: "één per rol" },
  ],
  perRow: 3,
  steps: [
    { id: "vijf", title: "Vijf stappen, bij elke tool gelijk", badge: "idee", body: ["Beschrijf, genereer, inspecteer, itereer, test. De tools veranderen elk kwartaal; de werkwijze niet. Twee van de vijf stappen bepalen of je straks iets hebt dat je kunt vertrouwen, en dat zijn precies de minst spectaculaire."], show: ["opdracht", "tool", "app"] },
    { id: "beschrijf", title: "Beschrijf in drie lagen plus rechten", badge: "techniek", body: ["Wie gebruikt het en in welke rol, wat moeten ze kunnen doen, welke gegevens zitten erin en hoe hangen die samen. Plus de regel die bijna iedereen vergeet: wie mag wat zien en doen. Schermen en knoppen volgen hieruit. Begin je bij knoppen, dan krijg je knoppen."], flow: [["opdracht", "tool", "data"]], state: { opdracht: "ok" } },
    { id: "genereer", title: "Genereren voelt als het belangrijkste moment", badge: "probleem", body: ["De tool bouwt een eerste versie, met tabellen en al. Het duurt minuten en vraagt niets van jou. Precies daarom voelt het als het belangrijkste moment. Dat is het niet: een app die werkt en onveilig is, ziet er precies hetzelfde uit als een app die werkt en veilig is."], flow: [["tool", "app", "response"], ["tool", "db", "data"]], state: { app: "ok", db: "warn" } },
    { id: "inspecteer", title: "Inspecteer: wat is er gebouwd", badge: "techniek", body: ["Niet alleen of de schermen werken, maar: welke tabellen zijn aangemaakt, welke externe diensten worden gebruikt, waar staan sleutels, is er een toegangsregel per tabel. Je leest geen code. Je stelt de tool drie vragen en beoordeelt of de antwoorden concreet zijn. Vaag antwoord? Dat is een open punt, geen detail."], flow: [["app", "inspectie", "data"], ["inspectie", "db", "request"], ["db", "inspectie", "response"]], state: { inspectie: "ok" } },
    { id: "itereer", title: "Itereer en test", badge: "techniek", body: ["Eén aanpassing per ronde, dan opnieuw door de schermen die de wijziging raakt, want een aanpassing hier breekt soms iets daar. Daarna een testaccount per rol: log in als elke rol en probeer wat die rol niet mag, ook door de URL aan te passen. Pas als dat goed gaat met nepgegevens, denk je over echte gegevens na."], flow: [["inspectie", "tool", "request"], ["tool", "db", "data"], ["test", "app", "request"], ["app", "test", "ok"]], state: { db: "ok", test: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De eerste versie werkt. Bij Studio Noord kan elke ontwerper via de URL het project van een collega openen. Welke stap had dit gevangen?"],
      choice: {
        prompt: "Welke stap?",
        options: [
          { id: "inspecteren", label: "Inspecteren: is er een toegangsregel per tabel?", correct: true, note: "Testen zegt of het werkt; inspecteren zegt wat er is gebouwd. De rechten waren niet ingesteld, en dat zie je niet aan de schermen.", highlight: ["inspectie"] },
          { id: "meer", label: "Meer functies in de beschrijving zetten", correct: false, note: "Meer wensen verbergen het probleem. Eén regel over rechten in de beschrijving, en daarna inspecteren of de tool hem heeft afgedwongen.", state: { app: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vijf stappen die bij elke tool gelijk zijn. Beschrijf in drie lagen plus rechten. Inspecteren is de stap die beginners overslaan: welke tabellen, welke sleutels, welke toegangsregels. Eén wijziging per ronde, testaccounts per rol, documentatie na elke grote ronde."], flow: "all", state: { app: "ok", db: "ok" } },
  ],
});

export const apiVerzoekEnAntwoordScene = buildScene({
  id: "api-verzoek-en-antwoord",
  title: "Endpoint, verzoek, antwoord, authenticatie, JSON",
  outcomes: ["De vijf begrippen die in elke API-uitleg terugkomen, in gewone taal.", "Waarom de sleutel aan de serverkant hoort en nooit in de browser.", "Wat een webhook is en welke controle erbij hoort."],
  objects: [
    { id: "app", kind: "browser", label: "Jouw app", sub: "de frontend" },
    { id: "server", kind: "server", label: "Jouw server", sub: "houdt de sleutel" },
    { id: "endpoint", kind: "api", label: "Endpoint", sub: "het adres van het loket" },
    { id: "sleutel", kind: "api-key", label: "API-sleutel", sub: "omgevingsvariabele" },
    { id: "antwoord", kind: "package", label: "JSON-antwoord", sub: "met statuscode" },
    { id: "webhook", kind: "trigger", label: "Webhook", sub: "de API andersom" },
  ],
  perRow: 3,
  steps: [
    { id: "loket", title: "Een API is een loket voor software", badge: "idee", body: ["Het ene systeem stelt een vraag in een vast formaat; het andere antwoordt in een vast formaat. Je weet waar je moet zijn, wat je meeneemt en wat je terugkrijgt. Vijf begrippen zijn genoeg om elk gesprek over een koppeling te voeren."], show: ["app", "endpoint"] },
    { id: "verzoek", title: "Verzoek naar het endpoint", badge: "techniek", body: ["Het endpoint is een URL, maar in plaats van een pagina voor mensen krijg je gegevens voor systemen terug. Een verzoek heeft een werkwoord: GET haalt op, POST maakt aan, PUT of PATCH wijzigt, DELETE verwijdert. De frontend vraagt jouw server; jouw server roept de API aan."], flow: [["app", "server", "request"], ["server", "endpoint", "request"]], state: { server: "busy" } },
    { id: "auth", title: "Authenticatie: de sleutel is het geld", badge: "probleem", body: ["Het andere systeem wil weten wie jij bent, meestal via een API-sleutel die je bij elk verzoek meestuurt. Wie de sleutel heeft, is jij. Bij een betaalde dienst is hij een creditcardnummer zonder limiet. Daarom hoort hij aan de serverkant, in een omgevingsvariabele, nooit in code die naar de browser gaat."], flow: [["sleutel", "server", "data"]], state: { sleutel: "ok", server: "ok" } },
    { id: "antwoord", title: "Antwoord in JSON, met statuscode", badge: "techniek", body: ["200 gelukt, 400 je verzoek klopte niet, 401 of 403 je mocht niet, 404 bestaat niet, 500 fout aan hun kant. Als een koppeling het niet doet, is de statuscode het eerste wat je vraagt. Het antwoord is meestal JSON: sleutel-waardeparen die je moet kunnen lezen, niet schrijven. Een plek, een tijdstip, een temperatuur van 14,2."], flow: [["endpoint", "antwoord", "response"], ["antwoord", "server", "data"], ["server", "app", "response"]], state: { antwoord: "ok", app: "ok" } },
    { id: "webhook", title: "Webhook: de API andersom", badge: "voorbeeld", body: ["Bij een webhook roept het andere systeem jouw app aan zodra er iets gebeurt: een betaling is gelukt, een formulier is ingevuld. Dat is een open deur. Serieuze diensten ondertekenen elk bericht met een geheim dat alleen jullie twee kennen; jouw server controleert die handtekening voordat hij iets doet."], flow: [["webhook", "server", "event"]], state: { webhook: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je bouwtool roept de API van de meubelleverancier rechtstreeks vanuit het scherm aan, met de sleutel erin. Wat doe je?"],
      choice: {
        prompt: "Wat is juist?",
        options: [
          { id: "afkeuren", label: "Afkeuren: via de server, sleutel in een omgevingsvariabele", correct: true, note: "De app vraagt de eigen server, de server haalt met de sleutel de prijzen op. Bij een fout toont de app 'prijs tijdelijk niet beschikbaar', geen verzonnen bedrag.", state: { sleutel: "ok" }, highlight: ["server"] },
          { id: "laten", label: "Laten staan, het werkt", correct: false, note: "Alles in de frontend is openbaar. Een sleutel daar staat in een openbare bron, en bij een betaalde dienst betaal jij de rekening van wie hem vindt.", state: { sleutel: "error", app: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Endpoint (adres), verzoek (vraag plus methode), antwoord (met statuscode), authenticatie (sleutel of token), JSON (het formaat). JSON lezen is genoeg. De sleutel hoort aan de serverkant. Een webhook is de API andersom en vraagt om een handtekeningcontrole."], flow: "all", state: { server: "ok", antwoord: "ok" } },
  ],
});

export const mcpHostClientServerScene = buildScene({
  id: "mcp-host-client-server",
  title: "Host, client, server, tools en context",
  outcomes: ["De vijf onderdelen van MCP en wat elk doet, zonder jargon.", "Waar in de keten de drie controles zitten.", "Vijf vragen die je stelt vóór je een MCP-server aansluit op bedrijfsgegevens."],
  objects: [
    { id: "medewerker", kind: "employee", label: "Medewerker", sub: "wie kan donderdag in Leusden?" },
    { id: "host", kind: "assistant", label: "Host", sub: "waar je praat; de ja/nee-knop" },
    { id: "client", kind: "gateway", label: "Client", sub: "het verkeer, onzichtbaar" },
    { id: "server", kind: "mcp-hub", label: "MCP-server", sub: "de grens: wat hij aanbiedt" },
    { id: "planning", kind: "calendar", label: "Planning", sub: "jouw systeem" },
    { id: "account", kind: "api-key", label: "Leesaccount", sub: "alleen lezen" },
  ],
  perRow: 3,
  steps: [
    { id: "onderdelen", title: "Vijf onderdelen, één grens", badge: "idee", body: ["Host: de app waarin je met de assistent praat. Client: het onzichtbare deel dat met één server praat. Server: maakt één systeem beschikbaar. Tools doen iets, context geeft iets te lezen. De server is de grens: wat hij niet aanbiedt, bestaat voor de assistent niet. Een MCP-server is geen AI; hij denkt niet, hij biedt aan."], show: ["host", "client", "server", "planning"] },
    { id: "host", title: "De vraag komt binnen bij de host", badge: "techniek", body: ["De assistent ziet welke servers zijn aangesloten en welke tools die aanbieden. Hij kiest de tool 'lees planning' en vult de velden in: donderdag, regio Leusden. De host toont wat de assistent wil doen en vraagt toestemming, per keer of vooraf voor lezen. Dat is controle één."], flow: [["medewerker", "host", "request"]], state: { host: "busy" } },
    { id: "server", title: "Client naar server, met het account van de server", badge: "techniek", body: ["De client vertaalt de aanroep naar een bericht dat de server begrijpt. De server vraagt met zijn eigen account de planningssoftware om de gegevens. Dat account kan alleen lezen. De assistent erft de rechten van dat account: controle twee."], flow: [["host", "client", "request"], ["client", "server", "request"], { from: "account", to: "server", tone: "data", kind: "dependency" }, ["server", "planning", "request"], ["planning", "server", "data"]], state: { account: "ok", server: "ok" } },
    { id: "grens", title: "Antwoord terug, en de grens", badge: "voorbeeld", body: ["Twee monteurs zijn donderdag in de buurt, één heeft een gat van twee uur. Vraagt de medewerker daarna om de klus in de agenda te zetten, dan gebeurt er niets: de server biedt geen schrijftool aan. De assistent meldt dat en verzint niet dat het gelukt is. De lijst met tools is controle drie."], flow: [["server", "client", "response"], ["client", "host", "response"], ["host", "medewerker", "response"]], state: { host: "ok", medewerker: "ok" } },
    { id: "beheerder", title: "Niet met je beheerdersaccount", badge: "probleem", body: ["De server aansluiten met je eigen beheerdersaccount werkt het snelst. Geef je de assistent alles, dan kan een fout of misbruik ook alles. Een apart account per server, met alleen de rechten die de aangeboden tools nodig hebben. Schrijven komt pas na een kwartaal lezen zonder verrassingen, en dan als voorstel dat een mens bevestigt."], highlight: ["account"], state: { account: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een MCP-server van een onbekende partij, voor je CRM met klantgegevens. Hij biedt alleen leestools aan. Sluit je aan?"],
      choice: {
        prompt: "Wat doe je?",
        options: [
          { id: "vragen", label: "Nee, eerst de vijf vragen: wie maakte hem, welke tools, welk account, waar gaan de gegevens heen, is er logging", correct: true, note: "Bij een onbekende maker: niet op iets met klantgegevens. Alleen lezen zegt niets over waar de gegevens heen gaan.", highlight: ["server"] },
          { id: "ja", label: "Ja, het is toch alleen lezen", correct: false, note: "Lezen van klantgegevens via een server die je niet kent, is precies hoe gegevens bij een derde partij belanden. Lees de lijst, controleer het account, vraag naar logging.", state: { server: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Host (waar je praat), client (het verkeer), server (de grens), tools (doen), context (lezen). De assistent kan alleen wat de server aanbiedt, met de rechten van het account van de server. Drie controlelagen: toestemming in de host, rechten van het account, de lijst met tools."], flow: "all", state: { account: "ok", server: "ok", host: "ok" } },
  ],
});

export const tabellenRelatiesAuthenticatieScene = buildScene({
  id: "tabellen-relaties-authenticatie",
  title: "Tabellen, relaties en authenticatie",
  outcomes: ["Waarom een spreadsheet herhaalt en een database verwijst.", "Wat een relatie is en wat de _id-kolommen betekenen.", "Het verschil tussen wie je bent (authenticatie) en wat je mag (autorisatie)."],
  objects: [
    { id: "sheet", kind: "spreadsheet", label: "Spreadsheet", sub: "herhaalt namen in elke rij" },
    { id: "gebruikers", kind: "database", label: "gebruikers", sub: "id, naam, rol" },
    { id: "projecten", kind: "database", label: "projecten", sub: "id, klantnaam, eigenaar_id" },
    { id: "uren", kind: "database", label: "uren", sub: "project_id, gebruiker_id" },
    { id: "auth", kind: "approval", label: "Authenticatie", sub: "wie ben je" },
    { id: "regel", kind: "guardrail", label: "Autorisatie", sub: "wat mag je" },
  ],
  perRow: 3,
  steps: [
    { id: "sheet", title: "Een spreadsheet herhaalt, een database verwijst", badge: "probleem", body: ["Werkblad wordt tabel, rij wordt record, kolom wordt veld met een vast type. Het verschil zit in de laatste stap: een spreadsheet herhaalt de klantnaam in elke rij; een database verwijst. Eén grote tabel uren met klantnaam, projectnaam en tarief in elke rij is de fout die je het vaakst ziet in snel gegenereerde apps."], show: ["sheet"], state: { sheet: "warn" } },
    { id: "tabellen", title: "Een tabel per soort ding", badge: "techniek", body: ["Gebruikers, projecten, uren. Elke rij heeft een unieke sleutel die de database zelf uitdeelt en die nooit verandert, ook niet als de klant van naam verandert. Elke kolom heeft een vast type: in een datumkolom kun je geen 'volgende week' typen. Dat is geen beperking maar een belofte."], show: ["gebruikers", "projecten", "uren"], dim: ["sheet"] },
    { id: "relaties", title: "Relaties: de _id-kolommen", badge: "techniek", body: ["Een urenregel bevat niet de naam van het project, maar project_id. Wil je de naam weten, dan kijkt de database in de projectentabel. Zo staat elke naam één keer en gebeurt een wijziging op één plek. Eén project heeft veel urenregels; elke urenregel hoort bij precies één project."], flow: [{ from: "uren", to: "projecten", tone: "data", kind: "dependency" }, { from: "uren", to: "gebruikers", tone: "data", kind: "dependency" }, { from: "projecten", to: "gebruikers", tone: "data", kind: "dependency" }], state: { uren: "ok", projecten: "ok", gebruikers: "ok" } },
    { id: "auth", title: "Authenticatie: wie ben je", badge: "techniek", body: ["Je logt in met e-mail en wachtwoord, een link in je mail, of via een account bij een andere dienst. De authenticatiedienst controleert dat en geeft een toegangsbewijs terug: jouw gebruikers-id, soms je rol, een vervaltijd. Je browser stuurt het bij elk verzoek mee. Dit is het makkelijke deel; bijna elke tool regelt het goed."], flow: [["auth", "gebruikers", "request"], ["gebruikers", "auth", "ok"]], state: { auth: "ok" } },
    { id: "autorisatie", title: "Autorisatie: wat mag je", badge: "techniek", body: ["Met het bewijs weet de database wie vraagt. Nu komt de regel: je mag een urenregel zien als gebruiker_id gelijk is aan jouw id, of als jouw rol eigenaar is. Die regel hoort in de database zelf, zodat hij geldt voor elke manier waarop de app gegevens ophaalt. Als jij niet zegt wie wat mag, kiest de tool voor 'het werkt'."], flow: [["auth", "regel", "data"], { from: "regel", to: "uren", tone: "request", kind: "dependency" }], state: { regel: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Van Dijk wil optellen per klusadres, maar het adres staat als los tekstveld in elke aanvraag: 'Dorpsstraat 12', 'dorpsstraat 12', 'Dorpsstr. 12'. Drie adressen volgens de database. Wat is de oplossing?"],
      choice: {
        prompt: "Wat kies je?",
        options: [
          { id: "tabel", label: "Een tabel klussen met één adres per klus, en klus_id in elke aanvraag", correct: true, note: "Het adres staat één keer, en optellen per klus klopt daarna altijd. Een verwijzing in plaats van een herhaalde tekst.", highlight: ["projecten"] },
          { id: "spelling", label: "De spellingen met de hand gelijktrekken", correct: false, note: "Dat werkt tot de volgende aanvraag. Een vrij tekstveld blijft een vrij tekstveld; een relatie maakt de fout onmogelijk.", state: { sheet: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Een tabel per soort ding, een rij per ding, een kolom per eigenschap met een vast type. Relaties verwijzen via een unieke sleutel; namen staan één keer. Authenticatie geeft een toegangsbewijs met je id; autorisatie koppelt dat id aan een kolom in de tabel. De _id-kolommen zijn de basis voor de toegangsregels."], flow: "all", state: { uren: "ok", regel: "ok" } },
  ],
});

export const vierBeveiligingsregelsScene = buildScene({
  id: "vier-beveiligingsregels",
  title: "Omgevingsvariabelen, autorisatie, validatie, least privilege",
  outcomes: ["De vier regels die je bij elke app controleert, ongeacht wie hem bouwde.", "Waarom AI-tools juist hier de fout in gaan.", "Hoe je elke regel zonder code controleert vóór echte gegevens."],
  objects: [
    { id: "browser", kind: "browser", label: "Browser", sub: "alles hier is openbaar" },
    { id: "server", kind: "server", label: "Server", sub: "controleert vóór hij iets doet" },
    { id: "env", kind: "vault", label: "Omgevingsvariabelen", sub: "sleutels buiten de code" },
    { id: "rls", kind: "guardrail", label: "Autorisatie", sub: "RLS en servercontrole" },
    { id: "validatie", kind: "classifier", label: "Validatie", sub: "vertrouw geen invoer" },
    { id: "rechten", kind: "api-key", label: "Least privilege", sub: "minimale rechten" },
    { id: "ai", kind: "ai-model", label: "AI-dienst", sub: "ook invoer" },
  ],
  perRow: 4,
  steps: [
    { id: "vier", title: "Vier regels die je nooit overslaat", badge: "idee", body: ["Omgevingsvariabelen, autorisatie, validatie, least privilege. Niet nieuw en niet ingewikkeld. Ze worden overgeslagen omdat een app zonder deze regels precies hetzelfde werkt als een app met deze regels, tot het moment dat iemand hem test die niet jouw collega is."], show: ["browser", "server"], flow: [["browser", "server", "request"]] },
    { id: "env", title: "Regel 1: sleutels nooit in code", badge: "techniek", body: ["Een omgevingsvariabele staat buiten de code en wordt bij het starten ingelezen. In de code staat alleen de naam; de waarde staat bij je hostingdienst, aan de serverkant. Alleen de publieke databasesleutel mag het voorvoegsel NEXT_PUBLIC_ hebben. De snelste manier om het te laten werken is de sleutel in het scherm zetten, en dat kiest de tool als jij niet anders vraagt."], flow: [["env", "server", "data"]], state: { env: "ok" } },
    { id: "autorisatie", title: "Regel 2: rechten aan de serverkant", badge: "techniek", body: ["Alles in de browser kan de gebruiker lezen en veranderen. Een controle die alleen daar staat, is een suggestie. Rechten horen in de backend en de database: RLS voor gegevens, een servercontrole vóór elke actie die geld, verzending of verwijdering raakt. Een knop verbergen is één regel code; een regel in de database is een ontwerpbeslissing."], flow: [["server", "rls", "request"], ["rls", "server", "ok"]], state: { rls: "ok" } },
    { id: "validatie", title: "Regel 3: vertrouw geen invoer", badge: "techniek", body: ["Formuliervelden, URL-parameters, bestanden, webhookberichten, antwoorden van een externe API. Ook het antwoord van een AI-model is invoer: een bedrag of een e-mailadres kan verkeerd zijn. De controle gebeurt op de server: is dit een getal waar een getal hoort, een keuze uit de vaste lijst, een bericht met de juiste handtekening? Validatie in het formulier is zichtbaar en voelt af; op de server wordt hij vergeten."], flow: [["browser", "validatie", "data"], ["ai", "validatie", "data"], ["validatie", "server", "ok"]], state: { validatie: "ok", ai: "warn" } },
    { id: "least", title: "Regel 4: least privilege", badge: "techniek", body: ["Alles en iedereen krijgt de minste rechten waarmee het werk nog kan. Een leessleutel kan geen bestellingen plaatsen; een MCP-server werkt met een leesaccount; de sleutel voor de AI-dienst heeft een maandlimiet. Per externe dienst en per taak een eigen sleutel met een herkenbare naam. Een gelekte leessleutel is vervelend. Een gelekte sleutel met alle rechten is een incident."], flow: [{ from: "rechten", to: "server", tone: "data", kind: "dependency" }, { from: "rechten", to: "ai", tone: "data", kind: "dependency" }], state: { rechten: "ok", ai: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je vult letters in een getalveld, een datum in het jaar 1800, en klikt twee keer snel op opslaan. De pagina loopt vast en er staat een onzinrij in de database. Welke regel ontbreekt?"],
      choice: {
        prompt: "Welke regel?",
        options: [
          { id: "validatie", label: "Validatie: de server controleert elke invoer opnieuw", correct: true, note: "Het formulier in de browser kan worden omzeild. Een nette foutmelding is goed; een vastgelopen pagina of een opgeslagen onzinrij is een gat.", highlight: ["validatie"] },
          { id: "autorisatie", label: "Autorisatie: de gebruiker mocht dit niet", correct: false, note: "Rechten gaan over wie wat mag. Dit is invoer die niet is gecontroleerd op type, bereik en vaste opties.", state: { validatie: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Sleutels in omgevingsvariabelen, rechten aan de serverkant, geen invoer vertrouwen, minimale rechten voor alles. AI-tools optimaliseren voor 'het werkt'; veilig wordt het alleen als jij het vraagt en controleert. Review vóór echte gegevens: sleutels opvragen, regels lezen, onzin invullen, rechten aflopen, documentatie nalezen."], flow: "all", state: { server: "ok", env: "ok", rls: "ok", validatie: "ok", rechten: "ok" } },
  ],
});
