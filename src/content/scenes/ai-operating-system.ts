import { buildScene } from "./patterns";

/** Scènes voor cursus 09 · AI Operating System voor je bedrijf. Eén per module. */

export const probleemFirstScene = buildScene({
  id: "probleem-first",
  title: "Van tool-first naar probleem-first",
  outcomes: ["Het verschil tussen tool-first en probleem-first, en waarom het eerste zo verleidelijk is.", "De drie vragen waarmee een probleem-first aanpak begint.", "Hoe je losse experimenten omzet in een manier van werken."],
  objects: [
    { id: "tool", kind: "tool", label: "Nieuwe tool", sub: "licentie, en dan?" },
    { id: "team", kind: "team", label: "Drie collega's", sub: "in hun woorden" },
    { id: "verlies", kind: "report", label: "Tijdverlies", sub: "welk proces, hoe vaak, hoeveel" },
    { id: "herhalend", kind: "workflow", label: "Herhalend?", sub: "voorspelbaar, elke week" },
    { id: "experiment", kind: "eval", label: "Kleinste experiment", sub: "één taak, één week, één meting" },
    { id: "bestaand", kind: "cluster", label: "Wat je al hebt", sub: "vaak heb je de tool al" },
    { id: "afspraak", kind: "meeting", label: "Betere afspraak", sub: "geen AI-probleem" },
  ],
  perRow: 4,
  steps: [
    { id: "toolfirst", title: "Tool-first: natuurlijk, maar het schaalt niet", badge: "probleem", body: ["Er verschijnt een tool, iemand is enthousiast, er komt een licentie, en daarna zoekt men wat je ermee kunt. Niet dom; nieuwsgierigheid. Maar na een jaar heb je vijf tools, drie overlappen, en de directie vraagt wat het heeft opgeleverd. 'We hebben nu Copilot' is een aankoop, geen antwoord op een vraag."], show: ["tool"], state: { tool: "warn" } },
    { id: "vraag1", title: "Vraag 1: waar verliezen we tijd, geld of kwaliteit?", badge: "techniek", body: ["Niet in het algemeen, maar concreet: welk proces, welke taak, hoe vaak, hoeveel. Vraag drie mensen uit verschillende rollen waar ze elke week de meeste tijd verliezen aan iets dat elke keer hetzelfde is. Schrijf het op in hun woorden."], flow: [["team", "verlies", "data"]], state: { team: "ok", verlies: "ok" }, dim: ["tool"] },
    { id: "vraag2", title: "Vraag 2: is het herhalend en voorspelbaar?", badge: "techniek", body: ["Alleen dan loont automatiseren of standaardiseren. Eenmalige problemen los je anders op. Problemen zijn vaag en ongemakkelijk; tools zijn concreet en opwindend. Daarom begint dit bij het ongemakkelijke deel: het is het enige deel dat werkt."], flow: [{ from: "verlies", to: "herhalend", tone: "data", kind: "arrow" }], state: { herhalend: "ok" } },
    { id: "vraag3", title: "Vraag 3: wat is het kleinste experiment?", badge: "techniek", body: ["Niet een tool uitrollen, maar één taak, één week, één meting vooraf en achteraf. Pas na die drie vragen komt de tool. En vaak blijkt dan dat je er al een hebt."], flow: [{ from: "herhalend", to: "experiment", tone: "data", kind: "arrow" }], state: { experiment: "ok" } },
    { id: "koppel", title: "Koppel tools aan problemen, niet andersom", badge: "voorbeeld", body: ["De groothandel met drie licenties en een onbekend resultaat: offertes overtypen bleek oplosbaar met de Copilot die ze al hadden, mits iemand een vaste werkwijze opzet. Facturen matchen was geen AI-probleem maar een koppelingsprobleem. Levertijdvragen vroegen om een kennisbank vóór welke tool dan ook. Geen nieuwe tool; wel drie projecten, waarvan één deze week start."], flow: [{ from: "experiment", to: "bestaand", tone: "request", kind: "arrow" }, { from: "experiment", to: "afspraak", tone: "request", kind: "arrow" }], state: { bestaand: "ok", afspraak: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["De kennisbank zegt op drie plekken iets anders, en de directeur wil nóg een tool voor 'AI in de klantenservice'. Wat eerst?"],
      choice: {
        prompt: "Wat doe je eerst?",
        options: [
          { id: "probleem", label: "Het probleem: de kennis klopt niet. Een document en een eigenaar", correct: true, note: "Dat los je op met een afspraak, niet met een abonnement. Daarna past elke tool.", highlight: ["afspraak"] },
          { id: "tool", label: "De tool: dan hebben we tenminste iets", correct: false, note: "Dat is tool-first. Een bot op kennis die niet klopt, geeft foute antwoorden met zelfvertrouwen, en de directie vraagt over een jaar wat het heeft opgeleverd.", state: { tool: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Tool-first is natuurlijk maar schaalt niet; probleem-first begint bij tijdverlies. Drie vragen: waar verliezen we, is het herhalend, wat is het kleinste experiment? Inventariseer eerlijk wat er al gebruikt wordt, ook onofficieel. Vaak heb je de tool al; vaak is het geen AI-probleem."], flow: "all", state: { experiment: "ok", tool: "idle" } },
  ],
});

export const vierFasenVolwassenheidScene = buildScene({
  id: "vier-fasen-volwassenheid",
  title: "Verkennen, adopteren, integreren, opschalen",
  outcomes: ["De vier fasen van AI-volwassenheid en waaraan je ze herkent.", "Waarom intensief gebruik door een paar collega's nog geen adoptie is.", "Per fase de valkuil en de toegangseis voor de volgende."],
  objects: [
    { id: "verkennen", kind: "user", label: "Verkennen", sub: "individueel, zonder structuur" },
    { id: "adopteren", kind: "team", label: "Adopteren", sub: "afspraken, zakelijke tools, eerste meting" },
    { id: "integreren", kind: "workflow", label: "Integreren", sub: "AI zit in processen" },
    { id: "opschalen", kind: "org", label: "Opschalen", sub: "meerdere processen, ROI per kwartaal" },
    { id: "register", kind: "spreadsheet", label: "Register", sub: "hoeveel privé-accounts?" },
    { id: "meting", kind: "report", label: "Eén getal", sub: "vóór en ná" },
  ],
  perRow: 3,
  steps: [
    { id: "vier", title: "Vier fasen, over het bedrijf", badge: "idee", body: ["Verkennen, adopteren, integreren, opschalen. De fasen zeggen iets over je bedrijf, niet over de vaardigheid van individuen. Eén briljante collega die alles met AI doet, maakt je bedrijf niet volwassener. Een team van tien dat met dezelfde afspraken drie taken sneller doet, wel. Bijna elk bedrijf schat zichzelf te hoog in."], show: ["verkennen", "adopteren", "integreren", "opschalen"] },
    { id: "verkennen", title: "Verkennen: de grootste valkuil", badge: "probleem", body: ["Een paar mensen gebruiken AI uit eigen beweging, vaak met gratis of privé-accounts. Geen afspraken over gegevens, niemand meet iets. De valkuil: denken dat je verder bent dan je bent. Intensief gebruik door enkelen voelt als voortgang. Het is nieuwsgierigheid, en die is waardevol, maar het is geen manier van werken."], highlight: ["verkennen"], state: { verkennen: "warn" } },
    { id: "adopteren", title: "Toegangseis voor adopteren", badge: "techniek", body: ["Een eerlijk register, één gekozen zakelijke omgeving, één taak waarvan je weet hoeveel tijd hij nu kost. Adopteren is dan: zakelijke accounts met verwerkersovereenkomst, een A4-beleid dat mensen kennen, een gedeelde werkwijze, een meting voor en na. Licenties zijn geen adoptie; gebruik is adoptie."], flow: [{ from: "register", to: "verkennen", tone: "data", kind: "dependency" }, { from: "meting", to: "verkennen", tone: "data", kind: "dependency" }, { from: "verkennen", to: "adopteren", tone: "ok", kind: "arrow" }], state: { register: "ok", meting: "ok", verkennen: "ok", adopteren: "ok" } },
    { id: "verder", title: "Integreren en opschalen", badge: "techniek", body: ["Integreren: standaardbriefings, een gedeelde bedrijfscontext, controle ingepland als werk, een leerplan per rol. Valkuil: automatiseren zonder uitzonderingen te ontwerpen. Opschalen: nieuwe toepassingen via een vaste route, een eigenaar, ROI per kwartaal in vijf soorten. Valkuil: tempo boven controle; dan gaan mensen om de route heen en zit je weer in verkennen, met meer tools."], flow: [{ from: "adopteren", to: "integreren", tone: "ok", kind: "arrow" }, { from: "integreren", to: "opschalen", tone: "ok", kind: "arrow" }], state: { integreren: "ok", opschalen: "ok" } },
    { id: "laagste", title: "Je fase is de laagste die past", badge: "techniek", body: ["Niet de hoogste. De fase wordt bepaald door je zwakste onderdeel, want dat breekt als je verder bouwt. Jaren en licenties zeggen niets. Van Dijk werkte al anderhalf jaar met AI en dacht aan integreren; het register zei verkennen, met één been in adopteren. Even slikken, en toen een opluchting: de volgende stap was ineens klein en duidelijk."], highlight: ["register"] },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Drie collega's gebruiken AI dagelijks, de rest niet, er zijn geen afspraken. Welke fase?"],
      choice: {
        prompt: "Welke fase?",
        options: [
          { id: "verkennen", label: "Verkennen: individueel gebruik zonder structuur", correct: true, note: "Intensief gebruik door enkelen is nog geen adoptie. De stap ernaartoe: afspraken, een zakelijke omgeving, één taak met een nulmeting.", highlight: ["verkennen"] },
          { id: "adopteren", label: "Adopteren, want het gebruik is intensief", correct: false, note: "Adoptie is dat mensen met gedeelde afspraken een concrete taak anders doen en dat je dat kunt meten. Zonder afspraken ben je nog aan het verkennen, hoe vaak je ook inlogt.", state: { adopteren: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vier fasen: verkennen, adopteren, integreren, opschalen. Ze gaan over het bedrijf, niet over individuen. Elke fase heeft een toegangseis; springen kost later meer tijd dan het nu bespaart. De grootste valkuil zit bij verkennen. Je fase is de laagste fase die past."], flow: "all", state: { verkennen: "ok", adopteren: "ok" } },
  ],
});

export const governanceVijfOnderdelenScene = buildScene({
  id: "governance-vijf-onderdelen",
  title: "AI-beleid op één A4",
  outcomes: ["De vijf onderdelen van een AI-beleid dat op één A4 past.", "Waarom risiconiveaus het verschil maken tussen een beleid dat werkt en een beleid dat wordt omzeild.", "Waarom eigen voorbeelden bij groen, oranje en rood het beleid onthoudbaar maken."],
  objects: [
    { id: "a4", kind: "document", label: "AI-beleid op één A4", sub: "een werkafspraak" },
    { id: "medewerker", kind: "user", label: "Medewerker", sub: "moet het kunnen navertellen" },
    { id: "eigenaar", kind: "employee", label: "Eigenaarschap", sub: "één naam, één datum" },
    { id: "tools", kind: "cluster", label: "Goedgekeurde tools", sub: "bij naam, met accounttype" },
    { id: "gegevens", kind: "classifier", label: "Gegevensomgang", sub: "groen, oranje, rood" },
    { id: "controle", kind: "approval", label: "Controle", sub: "een mens leest wat naar buiten gaat" },
    { id: "risico", kind: "guardrail", label: "Risiconiveaus", sub: "laag, midden, hoog" },
  ],
  perRow: 4,
  steps: [
    { id: "werkafspraak", title: "Geen juridisch document, een werkafspraak", badge: "idee", body: ["Dit mag, zo doen we het, hier kijkt een mens, en bij twijfel vraag je die persoon. Een beleid van twintig pagina's leest niemand. Een beleid dat alleen verbiedt, verplaatst het gebruik naar privé-accounts waar je het niet meer ziet. Vijf onderdelen; de volgorde op het A4 mag anders, de onderdelen niet."], show: ["a4", "medewerker"], flow: [{ from: "a4", to: "medewerker", tone: "data", kind: "dependency" }] },
    { id: "eigenaar", title: "Eigenaarschap en goedgekeurde tools", badge: "techniek", body: ["Eén naam, niet 'de directie'. Die persoon houdt de toollijst bij, beantwoordt vragen en loopt het A4 elk half jaar na. Tools bij naam mét accounttype: 'de zakelijke assistent via het bedrijfsaccount' is een regel; een toolnaam zonder accounttype niet, want daar valt het gratis account van een collega ook onder. Plus één zin over de route voor iets nieuws."], flow: [{ from: "eigenaar", to: "a4", tone: "data", kind: "dependency" }, { from: "tools", to: "a4", tone: "data", kind: "dependency" }], state: { eigenaar: "ok", tools: "ok" } },
    { id: "gegevens", title: "Gegevensomgang: groen, oranje, rood", badge: "techniek", body: ["Groen mag in elke goedgekeurde tool: websiteteksten, geanonimiseerde voorbeelden. Oranje alleen in de zakelijke omgeving met verwerkersovereenkomst en training uit: klantnamen, offertes, gespreksverslagen. Rood nooit: gezondheid, BSN, wachtwoorden, financiële gegevens van klanten. Twee eigen voorbeelden per categorie. 'Oranje: persoonsgegevens' onthoudt niemand; 'oranje: de intakeverslagen' onthoudt iedereen."], flow: [{ from: "gegevens", to: "a4", tone: "data", kind: "dependency" }], state: { gegevens: "ok" } },
    { id: "controle", title: "Controle en risiconiveaus", badge: "techniek", body: ["De kernregel: alles wat naar buiten gaat, heeft een mens gelezen en goedgekeurd. Vijf plekken waar modellen verzinnen: bronnen, cijfers, regels, citaten, lokale details. Harde grens: geen AI als beslisser over mensen. Risiconiveaus maken het werkbaar: laag vrij, midden met een leesronde in de goedgekeurde tool, hoog niet of met advies. Eén regel voor alles is te streng voor een interne memo en te los voor een klantmail."], flow: [{ from: "controle", to: "a4", tone: "data", kind: "dependency" }, { from: "risico", to: "a4", tone: "data", kind: "dependency" }], state: { controle: "ok", risico: "ok", a4: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een medewerker plakt een klantmail met naam in een gratis account. Wat zegt het beleid, en wat doe jij?"],
      choice: {
        prompt: "Wat doe je?",
        options: [
          { id: "route", label: "Vragen waarom niet het zakelijke account, en dat account de makkelijkste route maken", correct: true, note: "Oranje gegevens in een niet-goedgekeurde omgeving. Geen reprimande; het beleid zegt wat wél mag en hoe, en de goedgekeurde route moet de makkelijkste zijn.", highlight: ["tools"], state: { medewerker: "ok" } },
          { id: "verbod", label: "Een reprimande en een verbod op AI in klantmails", correct: false, note: "Verbieden zonder alternatief verplaatst het gebruik naar waar je het niet ziet. Dat is precies hoe het register vol privé-accounts is gekomen.", state: { medewerker: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Eigenaarschap, goedgekeurde tools, gegevensomgang, controle, risiconiveaus. Eén A4. Eigen voorbeelden bij groen, oranje en rood maken het onthoudbaar. Risiconiveaus maken het werkbaar: laag vrij, midden met leesronde, hoog niet of met advies. Je interne niveaus zijn een werkafspraak; de AI-verordening heeft eigen categorieën met eigen verplichtingen."], flow: "all", state: { a4: "ok", medewerker: "ok" } },
  ],
});

export const drieSoortenGegevensScene = buildScene({
  id: "drie-soorten-gegevens",
  title: "Persoonsgegevens, bedrijfsvertrouwelijke data en verwerkers",
  outcomes: ["Drie soorten gegevens en de regels die bij elke soort horen.", "Wat een verwerker is, waarom je een verwerkersovereenkomst nodig hebt en waarom een gratis account afvalt.", "Wat de AI-verordening nu van een klein bedrijf vraagt, en wanneer je advies inwint."],
  objects: [
    { id: "openbaar", kind: "browser", label: "Openbaar", sub: "websiteteksten, productinformatie" },
    { id: "vertrouwelijk", kind: "folder", label: "Bedrijfsvertrouwelijk", sub: "contracten, NDA's, marges" },
    { id: "persoons", kind: "customer", label: "Persoonsgegevens", sub: "AVG; bijzondere categorieën rood" },
    { id: "gratis", kind: "chat", label: "Gratis account", sub: "training vaak aan" },
    { id: "jij", kind: "owner", label: "Verantwoordelijke", sub: "jij bepaalt waarom en hoe" },
    { id: "overeenkomst", kind: "document", label: "Verwerkersovereenkomst", sub: "artikel 28 AVG" },
    { id: "verwerker", kind: "cloud", label: "Verwerker", sub: "alleen in jouw opdracht" },
  ],
  perRow: 4,
  steps: [
    { id: "drie", title: "Drie soorten gegevens, drie regimes", badge: "idee", body: ["Openbaar: geen bijzondere regels, wel je eigen reputatie. Bedrijfsvertrouwelijk: contracten, NDA's, bedrijfsgeheimen; sommige NDA's sluiten verwerking door derden expliciet uit. Persoonsgegevens: de AVG, en soms de AI-verordening. Groen, oranje en rood uit je beleid zijn de praktische vertaling van dit onderscheid. Deze les is educatief, geen juridisch advies."], show: ["openbaar", "vertrouwelijk", "persoons"], state: { persoons: "warn" } },
    { id: "persoons", title: "Wat een persoonsgegeven is", badge: "techniek", body: ["Alle informatie over een geïdentificeerde of identificeerbare persoon. Een gespreksverslag zonder naam maar met 'de eigenaar van de bakkerij op de hoek' is er nog steeds een. Bijzondere categorieën (gezondheid, religie, etniciteit, politieke opvattingen) en het BSN hebben extra strenge regels. Dat is je rode categorie: niet in een AI-tool, punt."], highlight: ["persoons"] },
    { id: "verwerker", title: "Verantwoordelijke en verwerker", badge: "techniek", body: ["Jij bepaalt waarom en hoe persoonsgegevens worden verwerkt: jij bent de verwerkingsverantwoordelijke. Een leverancier die uitsluitend in jouw opdracht verwerkt, is verwerker. Daar hoort een verwerkersovereenkomst bij: wat hij mag, hoe hij beveiligt, welke sub-verwerkers, wat er bij beëindiging gebeurt. Zakelijke abonnementen bieden die meestal, met de mogelijkheid training op je gegevens uit te zetten."], flow: [["jij", "verwerker", "data"], { from: "overeenkomst", to: "verwerker", tone: "data", kind: "dependency" }], state: { jij: "ok", overeenkomst: "ok", verwerker: "ok" } },
    { id: "gratis", title: "Waarom het gratis account afvalt", badge: "probleem", body: ["Bij consumentenversies kan de leverancier je invoer voor eigen doelen gebruiken, zoals het trainen van modellen; de standaardinstelling verschilt per leverancier. Hij handelt dan niet uitsluitend in jouw opdracht, er is doorgaans geen verwerkersovereenkomst, en jij hebt als verantwoordelijke een probleem dat je niet kunt oplossen. Controleer de actuele voorwaarden; ze veranderen."], highlight: ["gratis"], state: { gratis: "error" } },
    { id: "beginselen", title: "Zes beginselen en de AI-verordening", badge: "techniek", body: ["Grondslag, doelbinding, minimalisatie (telefoonnummer en adres eruit als de taak ze niet nodig heeft), bewaartermijn, beveiliging, transparantie in je privacyverklaring. Buiten de EER alleen met een geldige basis; vraag waar je gegevens worden verwerkt. AI-verordening: verboden praktijken en AI-geletterdheid gelden sinds februari 2025; hoog-risico vraagt veel meer. Bijzondere gegevens, beslissingen over mensen, grote volumes: dan win je advies in."], flow: [["persoons", "verwerker", "data"]], state: { persoons: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een leverancier zegt 'wij zijn AVG-compliant'. Wat vraag je?"],
      choice: {
        prompt: "Wat vraag je?",
        options: [
          { id: "vragen", label: "Verwerkersovereenkomst, gegevenslocatie, gebruik voor training, bewaartermijn, sub-verwerkers", correct: true, note: "Compliant is een claim over de leverancier, geen garantie voor jouw verwerking. De vragen maken hem controleerbaar. Dit is geen wantrouwen maar zorgvuldigheid.", highlight: ["overeenkomst"] },
          { id: "niets", label: "Niets, dat is genoeg", correct: false, note: "Zonder verwerkersovereenkomst is de leverancier geen verwerker in jouw opdracht, en blijf jij verantwoordelijk voor wat hij met de gegevens doet.", state: { verwerker: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Openbaar, bedrijfsvertrouwelijk (contracten), persoonsgegevens (AVG); bijzondere persoonsgegevens zijn rood. Jij bent verantwoordelijke; een leverancier die alleen in jouw opdracht werkt is verwerker, met een verwerkersovereenkomst. Zes beginselen die je zelf toepast. Verboden praktijken en geletterdheid gelden nu; bij hoog-risico win je advies in."], flow: "all", state: { verwerker: "ok", persoons: "ok", gratis: "idle" } },
  ],
});

export const mensenEnAiVierThemaScene = buildScene({
  id: "mensen-en-ai-vier-thema",
  title: "Aanvulling, controle, vaardigheden, verandering",
  outcomes: ["Waarom AI taken verandert en geen banen vervangt, en wat dat per rol betekent.", "Hoe controle een normaal onderdeel van het werk wordt, met tijd en zonder afstempelen.", "Wat de AI-geletterdheidsplicht vraagt, en hoe je weerstand behandelt als informatie."],
  objects: [
    { id: "ai", kind: "assistant", label: "Assistent", sub: "concept, samenvatting, opzoeken" },
    { id: "concept", kind: "output", label: "Concept" },
    { id: "medewerker", kind: "employee", label: "Medewerker", sub: "oordeel en relatie worden zwaarder" },
    { id: "leestijd", kind: "calendar", label: "Leestijd", sub: "ingepland, geen extraatje" },
    { id: "fouten", kind: "archive-box", label: "Plek voor fouten", sub: "bij de eigenaar van het beleid" },
    { id: "leerplan", kind: "learner", label: "Leerplan per rol", sub: "aantoonbaar" },
    { id: "scepticus", kind: "user", label: "Collega die niet wil", sub: "baan, fouten of tijd?" },
  ],
  perRow: 4,
  steps: [
    { id: "aanvulling", title: "Aanvulling: taken verschuiven, niet banen", badge: "idee", body: ["AI neemt het deel over dat uit taal, structuur en herhaling bestaat: het eerste concept, de samenvatting, het opzoeken. Wat overblijft wordt zwaarder: het oordeel, de relatie, de verantwoordelijkheid voor wat naar buiten gaat. Per rol één zin, besproken met de persoon zelf: dit deel wordt conceptwerk, dit deel wordt belangrijker."], flow: [["ai", "concept", "response"], ["concept", "medewerker", "data"]], state: { ai: "ok" } },
    { id: "controle", title: "Controle: lezen is werk", badge: "techniek", body: ["Als een offerte vroeger een uur kostte en nu twintig minuten, is vijf minuten lezen geen verlies maar onderdeel van de winst. Plan het in. Wie honderd goede concepten heeft gelezen, leest de honderdeerste niet meer echt; dus de vijf aandachtspunten als korte checklist naast het scherm, en bij midden-risico af en toe een tweede lezer."], flow: [{ from: "leestijd", to: "medewerker", tone: "data", kind: "dependency" }], state: { leestijd: "ok", medewerker: "busy" } },
    { id: "fouten", title: "Een plek voor gevonden fouten", badge: "techniek", body: ["Als iemand een fout ontdekt in AI-output die bijna naar buiten ging, moet dat ergens heen: een kanaal of een lijstje bij de eigenaar van het beleid. Niet om te straffen, maar omdat elke gevonden fout de briefing verbetert."], flow: [["medewerker", "fouten", "event"]], state: { fouten: "ok", medewerker: "ok" } },
    { id: "vaardigheden", title: "Vaardigheden: passend bij de rol", badge: "techniek", body: ["AI-geletterdheid geldt sinds februari 2025: geen verplicht certificaat, wel aantoonbaar. Eén training voor iedereen is te veel voor de monteur die alleen storingscodes opzoekt en te weinig voor wie de workflow beheert. Een basis voor iedereen die met AI werkt, een verdieping per rol, en een registratie van wie wat heeft afgerond."], flow: [{ from: "leerplan", to: "medewerker", tone: "data", kind: "dependency" }], state: { leerplan: "ok" } },
    { id: "verandering", title: "Verandering: weerstand is informatie", badge: "voorbeeld", body: ["Angst voor de baan: een eerlijk gesprek, klein beginnen. Angst voor fouten: maak van de scepticus de kwaliteitsbewaker. Geen tijd: leertijd is werktijd. De monteur bij Van Dijk wilde zijn naam niet onder een bericht met een verkeerde datum; hij werd degene die de briefing controleert en fouten verzamelt. En de collega die het al deed, vertelt het in het teamoverleg, zonder slides."], flow: [["medewerker", "scepticus", "data"]], state: { scepticus: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een medewerker weigert AI te gebruiken uit angst voor zijn baan. Wat is de beste reactie?"],
      choice: {
        prompt: "Wat doe je?",
        options: [
          { id: "gesprek", label: "Het gesprek aangaan, laten zien welk werk verschuift en welk werk belangrijker wordt, klein beginnen", correct: true, note: "Weerstand is informatie. Een kleine taak die de persoon zelf als last ervaart, gekozen door de persoon zelf.", highlight: ["scepticus"] },
          { id: "verplichten", label: "Verplichten; het staat in het beleid", correct: false, note: "Verplichting zonder gesprek levert sabotage of stiekem gebruik op. Verandermanagement is onderdeel van de strategie, geen bijzaak.", state: { scepticus: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["AI verandert taken, niet banen: conceptwerk verschuift, oordeel en relatie worden belangrijker. Controle is werk: ingeplande leestijd, een korte checklist, een plek voor gevonden fouten. AI-geletterdheid is verplicht en passend bij de rol. Weerstand is informatie over baan, fouten of tijd: gesprek eerst, dan klein beginnen."], flow: "all", state: { medewerker: "ok", scepticus: "ok" } },
  ],
});

export const roiVijfBronnenScene = buildScene({
  id: "roi-vijf-bronnen",
  title: "Tijd, omzet, vermeden kosten, kwaliteit, risico",
  outcomes: ["De vijf soorten opbrengst van AI en hoe je elk meet.", "Waarom tijdwinst alleen geen waarde is, en wat je ervan maakt.", "Wat er aan de kostenkant hoort, inclusief de post die iedereen vergeet."],
  objects: [
    { id: "nulmeting", kind: "report", label: "Nulmeting", sub: "een representatieve week" },
    { id: "tijd", kind: "memory", label: "Tijd", sub: "pas waarde met een bestemming" },
    { id: "omzet", kind: "crm", label: "Omzet", sub: "het getal dat je al bijhoudt" },
    { id: "vermeden", kind: "archive-box", label: "Vermeden kosten", sub: "aanname of feit" },
    { id: "kwaliteit", kind: "approval", label: "Kwaliteit", sub: "tel correcties, vóór en ná" },
    { id: "risico", kind: "vault", label: "Risico", sub: "in woorden, niet in euro's" },
    { id: "kosten", kind: "spreadsheet", label: "Kostenkant", sub: "zes posten" },
  ],
  perRow: 4,
  steps: [
    { id: "claim", title: "Een claim die niemand kan controleren", badge: "probleem", body: ["'Het scheelt elke medewerker een uur per dag.' Geen nulmeting, geen meting erna, en niemand weet wat er met dat uur is gebeurd. Een directie knikt en gelooft het niet; een bank al helemaal niet. Dit raamwerk onderbouwt wat AI oplevert in cijfers die standhouden, en zegt eerlijk wanneer het niet loont."], show: ["tijd"], state: { tijd: "warn" } },
    { id: "tijd", title: "Tijd: pas waarde met een bestemming", badge: "techniek", body: ["Nulmeting vooraf, meting erna op dezelfde manier, maal frequentie, min de controletijd. Dan de vraag: waar is het uur heen? Drie extra klantgesprekken per week is omzet; een vacature die niet nodig was is vermeden kosten; minder overwerk is behoud van mensen. Zonder bestemming is tijdwinst een pauze."], flow: [["nulmeting", "tijd", "data"]], state: { nulmeting: "ok", tijd: "ok" } },
    { id: "omzet", title: "Omzet en vermeden kosten", badge: "techniek", body: ["Omzet meet je met het getal dat je toch al bijhoudt: aantal offertes, doorlooptijd, conversie. Omzet heeft meestal meer oorzaken dan AI alleen; schrijf dat op. Vermeden kosten is vaak de grootste en meest onderschatte post: de fte die je niet aannam, het bureau dat je niet inhuurde, de abonnementen die je opzegde. Een aanname markeer je als aanname; een bankafschrift is een feit."], flow: [["tijd", "omzet", "data"], ["tijd", "vermeden", "data"]], state: { omzet: "ok", vermeden: "ok" } },
    { id: "kwaliteit", title: "Kwaliteit en risico", badge: "techniek", body: ["Kwaliteit: tel correcties achteraf, klantvragen over een onduidelijke offerte, werk dat opnieuw moest. Vóór en ná. Kwaliteit kan ook dalen; schrijf dat eerlijk op. Risico telt bijna niemand mee en is een echte opbrengst: lagere kans op een datalek, aantoonbare geletterdheid, minder kans op een verzonnen cijfer. Niet in euro's; wel concreet beschrijven."], show: ["kwaliteit", "risico"], state: { kwaliteit: "ok", risico: "ok" } },
    { id: "kosten", title: "De kostenkant, volledig", badge: "techniek", body: ["Licenties, opzetten, leren, controleren, fouten, beheer. Controletijd is structureel: de leesronde hoort bij elke taak, elke keer, zolang de taak bestaat. Reken elke opbrengst twee keer, conservatief en realistisch, en presenteer beide. Een case die ook conservatief positief is, hoeft niemand te verdedigen."], highlight: ["kosten"], state: { kosten: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["'Het scheelt elke medewerker een uur per dag.' Wat ontbreekt aan deze claim?"],
      choice: {
        prompt: "Wat ontbreekt?",
        options: [
          { id: "meting", label: "Een nulmeting, een meting erna, en een bestemming voor dat uur", correct: true, note: "Zonder meting is het een gevoel, zonder bestemming een pauze. Alleen gemeten tijd telt, bij taken die echt zijn veranderd, min controletijd.", highlight: ["nulmeting"] },
          { id: "percentage", label: "Een percentage", correct: false, note: "Een percentage dat je niet kunt toewijzen maakt de claim niet sterker. Tijdwinst maal medewerkers maal uurtarief als jaarbesparing is precies de fout.", state: { tijd: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vijf soorten opbrengst: tijd, omzet, vermeden kosten, kwaliteit, risico. Nooit alleen tijd. Tijdwinst is pas waarde met een bestemming. De kostenkant heeft zes posten; controletijd is structureel. Aannames apart, twee varianten, geen percentages die je niet kunt toewijzen."], flow: "all", state: { kosten: "ok", tijd: "ok" } },
  ],
});

export const roadmapNuVolgendeLaterScene = buildScene({
  id: "roadmap-nu-volgende-later",
  title: "Nu, Volgende, Later",
  outcomes: ["De drie horizonten van een roadmap en wat in elke horizon hoort.", "Waarom Later de kolom is die je het strengst bewaakt.", "Hoe je van een wensenlijst een plan maakt dat je maandag kunt starten."],
  objects: [
    { id: "kandidaten", kind: "doc-stack", label: "Kandidaten", sub: "alles, zonder volgorde" },
    { id: "nu", kind: "workflow", label: "Nu", sub: "max drie, naam, datum, resultaat" },
    { id: "later", kind: "archive", label: "Later", sub: "geen datums, geen eigenaren" },
    { id: "volgende", kind: "queue", label: "Volgende", sub: "dag 30 tot 90, met voorwaarde" },
    { id: "eigenaar", kind: "owner", label: "Eigenaar", sub: "een naam" },
    { id: "kwartaal", kind: "calendar", label: "Kwartaalherziening", sub: "een half uur, met het team" },
  ],
  perRow: 3,
  steps: [
    { id: "wensenlijst", title: "Een wensenlijst met een datum", badge: "probleem", body: ["Twaalf projecten, allemaal belangrijk, allemaal dit kwartaal. Eigenaar: het MT. Na drie maanden zijn er twee half begonnen en is het plan ongeloofwaardig. Drie horizonten dwingen tot kiezen: minder ambitieus op papier, veel ambitieuzer in de praktijk, omdat het wordt uitgevoerd."], show: ["kandidaten", "nu"], highlight: ["nu"], state: { nu: "error" } },
    { id: "later", title: "Zet alles eerst in Later", badge: "techniek", body: ["Alles. Dit voelt vreemd en is de belangrijkste stap: nu moet elk item bewijzen dat het in Nu of Volgende hoort, in plaats van dat jij per item moet bewijzen dat het niet dringend is. Later is een parkeerplaats: geen datums, geen eigenaren, geen volgorde. Het is er om 'ja, dat staat op de roadmap' te kunnen zeggen zonder te liegen."], flow: [["kandidaten", "later", "data"]], state: { later: "ok", nu: "idle" } },
    { id: "nu", title: "Nu: maximaal drie, met naam en datum", badge: "techniek", body: ["Vier keer ja, anders niet: kan het maandag starten, is er een naam, is het binnen dertig dagen klaar, weet ik waaraan ik zie dat het af is? 'AI breder uitrollen' is geen item. 'Offertes meten door de kantoormedewerker, klaar 30 november, resultaat: ingevuld rekenblad' wel. Nu is een verplichting."], flow: [["later", "nu", "data"], { from: "eigenaar", to: "nu", tone: "data", kind: "dependency" }], state: { nu: "ok", eigenaar: "ok" } },
    { id: "volgende", title: "Volgende: een voornemen met voorwaarde", badge: "techniek", body: ["Vijf tot zeven items, elk met een voorwaarde die aan Nu is gekoppeld: 'zodra de eerste use case conservatief positief is', 'zodra iedereen de basis heeft afgerond'. Geen harde datums, een venster van dag 30 tot 90. Dat is de toegangseis uit module 2, nu per item."], flow: [["later", "volgende", "data"], { from: "volgende", to: "nu", tone: "data", dashed: true, kind: "dependency" }], state: { volgende: "ok" } },
    { id: "bewaken", title: "Later bewaak je het strengst", badge: "probleem", body: ["Een item verhuist van Later naar Volgende alleen bij de kwartaalherziening, en alleen als er iets uit Nu is afgerond of iets uit Volgende naar Nu is gegaan. Elk item dat eerder wil, is een teken dat iemand enthousiast is over een tool. Dat is het tool-first denken waar deze cursus mee begon. Enthousiasme mag; in Later."], flow: [["kwartaal", "nu", "event"], ["kwartaal", "volgende", "event"], ["kwartaal", "later", "event"]], state: { kwartaal: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een item in Nu heeft als eigenaar 'het MT' en als resultaat 'AI breder inzetten'. Wat is er mis?"],
      choice: {
        prompt: "Wat is er mis?",
        options: [
          { id: "wens", label: "Geen persoon als eigenaar en geen zichtbaar eindresultaat: een wens, geen item", correct: true, note: "Eén naam, één datum binnen dertig dagen, één zin waaraan je ziet dat het klaar is. Meer is geen roadmap maar een wensenlijst.", highlight: ["eigenaar"] },
          { id: "niets", label: "Niets, het MT is nu eenmaal verantwoordelijk", correct: false, note: "Een afdeling begint nergens aan. Zonder naam en zichtbaar resultaat staat het item na drie maanden nog precies zo in Nu.", state: { nu: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Nu is een verplichting (maximaal drie, naam en datum), Volgende een voornemen met voorwaarden, Later een parkeerplaats zonder datums. Alles eerst in Later; dan verdienen items hun plek. Later bewaak je streng: daar hoort enthousiasme over tools thuis. Een half uur per kwartaal houdt de roadmap levend."], flow: "all", state: { nu: "ok", volgende: "ok", later: "ok" } },
  ],
});
