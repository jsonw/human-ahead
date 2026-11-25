import { buildScene } from "./patterns";

/** Scènes voor cursus 02 · Werken met ChatGPT, Claude & AI-assistenten (modules zonder eigen scène). */

export const drieManierenContextScene = buildScene({
  id: "drie-manieren-context",
  title: "Bijlage, projectkennis, gespreksstatus",
  outcomes: ["De drie manieren om context in het venster te krijgen.", "Eén regel die bepaalt welke je wanneer gebruikt: hoe lang geldt het?", "Hoe je een lang gesprek overdraagt zonder iets te verliezen."],
  objects: [
    { id: "bijlage", kind: "document", label: "Bijlage", sub: "geldt voor deze taak" },
    { id: "project", kind: "knowledge-base", label: "Projectkennis", sub: "geldt altijd" },
    { id: "status", kind: "summary", label: "Gespreksstatus", sub: "geldt vanaf nu" },
    { id: "venster", kind: "context-window", label: "Contextvenster", sub: "wat het model ziet" },
    { id: "model", kind: "ai-model", label: "Taalmodel" },
  ],
  perRow: 3,
  steps: [
    { id: "venster", title: "Alles moet in het venster", badge: "idee", body: ["Het model ziet alleen wat in het contextvenster staat. Context komt daar op drie manieren in, elk met een eigen houdbaarheid."], show: ["venster", "model"], flow: [["venster", "model", "data"]] },
    { id: "bijlage", title: "Bijlage: geldt voor de taak", badge: "techniek", body: ["Het materiaal van vandaag: de mail die beantwoord moet worden, het rapport dat je wilt samenvatten. Je voegt het toe aan dit gesprek, en daarna is het weg. Twijfel? Bijlage."], flow: [["bijlage", "venster", "data"]], state: { bijlage: "ok" } },
    { id: "project", title: "Projectkennis: geldt altijd", badge: "techniek", body: ["Bedrijfscontext, toonvoorbeelden, sjablonen. Dit staat in elk gesprek binnen het project klaar. Alleen wat je bewust hebt geschreven of geselecteerd: geen archief, geen klantgegevens."], flow: [["project", "venster", "data"]], state: { project: "ok" } },
    { id: "status", title: "Gespreksstatus: geldt vanaf nu", badge: "techniek", body: ["Een lang gesprek wordt vaag. Vraag de status op met vier kopjes (besloten, open, afgekeurd, volgende stap) en neem die mee naar een nieuw gesprek. Het kopje Afgekeurd voorkomt herhaling."], flow: [["status", "venster", "data"]], state: { status: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je toonprofiel: korte regels over hoe jullie schrijven, geldig voor elk gesprek. Waar hoort het?"],
      choice: {
        prompt: "Waar zet je het toonprofiel?",
        options: [
          { id: "project", label: "Projectkennis", correct: true, note: "Het geldt altijd, dus het hoort in de laag die in elk gesprek klaarstaat.", highlight: ["project"] },
          { id: "bijlage", label: "Als bijlage bij elk gesprek", correct: false, note: "Dat werkt, maar je vergeet het een keer. Wat altijd geldt, zet je één keer in projectkennis.", highlight: ["bijlage"] },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Drie manieren, drie houdbaarheden: bijlage voor de taak, projectkennis altijd, gespreksstatus vanaf nu. Vraag je af hoe lang het geldt. Twijfel? Bijlage."], flow: "all" },
  ],
});

export const promptpatronenScene = buildScene({
  id: "drie-patronen-dagelijks",
  title: "Herschrijven, samenvatten, analyseren",
  outcomes: ["Wat een patroon is: een terugkerende opdracht met een vaste set informatie.", "Per patroon de ene vraag die een zwakke opdracht sterk maakt.", "Kies het patroon op wat je met het resultaat gaat doen."],
  objects: [
    { id: "tekst", kind: "document", label: "Brontekst", sub: "wat erin gaat" },
    { id: "herschrijven", kind: "assistant", label: "Herschrijven", sub: "wat blijft behouden?" },
    { id: "samenvatten", kind: "summary", label: "Samenvatten", sub: "welke beslissing volgt?" },
    { id: "analyseren", kind: "classifier", label: "Analyseren", sub: "met welk kader?" },
    { id: "resultaat", kind: "output", label: "Resultaat", sub: "controleerbaar met een getal" },
  ],
  perRow: 5,
  steps: [
    { id: "patroon", title: "Een patroon is een vaste set informatie", badge: "idee", body: ["Herschrijven heeft altijd een brontekst, een doel en iets dat behouden moet blijven. Wie het patroon kent, vergeet die drie niet. Drie patronen gebruik je dagelijks."], show: ["tekst", "herschrijven", "samenvatten", "analyseren"] },
    { id: "herschrijven", title: "Herschrijven: zeg wat behouden blijft", badge: "techniek", body: ["\"Maak dit korter\" is zwak. \"Maak dit korter, de prijsafspraak en de datum blijven letterlijk staan\" is sterk. Het stuk informatie dat mensen weglaten, maakt de opdracht zwak."], flow: [["tekst", "herschrijven", "data"], ["herschrijven", "resultaat", "response"]], state: { herschrijven: "ok" } },
    { id: "samenvatten", title: "Samenvatten: zeg welke beslissing eruit volgt", badge: "techniek", body: ["\"Vat samen\" middelt uit. \"Vat samen voor de eigenaar die morgen beslist of we dit project aannemen\" geeft het model een kompas."], flow: [["tekst", "samenvatten", "data"], ["samenvatten", "resultaat", "response"]], state: { samenvatten: "ok" } },
    { id: "analyseren", title: "Analyseren: zeg met welk kader je kijkt", badge: "techniek", body: ["\"Wat vind je hiervan\" levert een mening. \"Beoordeel dit contract op betaaltermijn, aansprakelijkheid en opzegging\" levert een analyse."], flow: [["tekst", "analyseren", "data"], ["analyseren", "resultaat", "response"]], state: { analyseren: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je wilt weten of een offerte van een leverancier compleet is. Welk patroon?"],
      choice: {
        prompt: "Welk patroon past?",
        options: [
          { id: "analyseren", label: "Analyseren, met jouw checklist als kader", correct: true, note: "Je zoekt wat er in de tekst gebeurt of ontbreekt. Het kader (jouw checklist) maakt het controleerbaar.", highlight: ["analyseren"] },
          { id: "samenvatten", label: "Samenvatten", correct: false, note: "Een samenvatting zegt wat erin staat, niet wat ontbreekt. Kies het patroon op wat je met het resultaat doet.", highlight: ["samenvatten"] },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Herschrijven: wat blijft behouden. Samenvatten: welke beslissing volgt. Analyseren: met welk kader. En een getal in de vorm (woorden, regels, vragen) maakt elk resultaat controleerbaar."], flow: "all", state: { resultaat: "ok" } },
  ],
});

export const vierRondesScene = buildScene({
  id: "vier-rondes",
  title: "Concept → kritiek → verbeteren → controleren",
  outcomes: ["Waarom het eerste antwoord een concept is, ook bij een goede briefing.", "De vier rondes en wat elke ronde van jou vraagt.", "Wanneer je stopt, en wanneer je opnieuw begint."],
  objects: [
    { id: "briefing", kind: "prompt", label: "Briefing" },
    { id: "model", kind: "ai-model", label: "Model" },
    { id: "concept", kind: "output", label: "Concept", sub: "een zeven is de bedoeling" },
    { id: "jij", kind: "owner", label: "Jij", sub: "lezer één" },
    { id: "kritiek", kind: "classifier", label: "Kritiek", sub: "lezer twee: het model" },
    { id: "eind", kind: "approval", label: "Eindversie", sub: "gecontroleerd" },
  ],
  perRow: 3,
  steps: [
    { id: "concept", title: "Ronde 1: het concept", badge: "idee", body: ["Je briefing, uitgevoerd. Verwacht een zeven. Een zeven is goed: het is grondstof. Lees het één keer, zonder meteen te corrigeren."], flow: [["briefing", "model"], ["model", "concept", "response"]], state: { concept: "warn" } },
    { id: "kritiek", title: "Ronde 2: kritiek, van twee lezers", badge: "techniek", body: ["Eerst jij: wat zou je veranderen voordat je dit verstuurt? Twee of drie punten, met de zin waar het om gaat. Dan het model, met het kritiekpatroon: een perspectief, drie punten, geen complimenten, citaten. Dit is de ronde die het vaakst wordt overgeslagen."], flow: [["concept", "jij", "response"], ["concept", "kritiek", "data"]], state: { jij: "busy", kritiek: "busy" } },
    { id: "verbeteren", title: "Ronde 3: gericht verbeteren", badge: "techniek", body: ["Leg beide lijsten naast elkaar. Wat jullie allebei zien, moet anders. Wat alleen het model ziet, beoordeel je. Doorvragen in hetzelfde gesprek; opnieuw beginnen alleen als het concept het verkeerde probleem oplost."], flow: [["jij", "model"], ["kritiek", "model", "data"], ["model", "concept", "response"]], state: { concept: "ok", jij: "idle", kritiek: "idle" } },
    { id: "controleren", title: "Ronde 4: controleren", badge: "techniek", body: ["De laatste blik op cijfers, namen, beloftes en de niet-lijst. Stopregel: na ronde vier, of eerder als de kritiek alleen nog over stijl gaat. Nooit meer dan twee lussen."], flow: [["concept", "eind", "ok"]], state: { eind: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Het concept is netjes, maar het beantwoordt een andere vraag dan de klant stelde. Wat doe je?"],
      choice: {
        prompt: "Wat nu?",
        options: [
          { id: "opnieuw", label: "Opnieuw beginnen met een betere briefing", correct: true, note: "Als het concept het verkeerde probleem oplost, helpt polijsten niet. Dat is de ene reden om opnieuw te beginnen.", state: { briefing: "warn" } },
          { id: "door", label: "Doorvragen tot het goed is", correct: false, note: "Doorvragen werkt bij een goed concept met gebreken. Een verkeerd probleem los je niet op met rondes.", state: { concept: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Concept, kritiek (jij én het model), gericht verbeteren, controleren. Een zeven is de bedoeling; ronde twee maakt het verschil."], flow: "all", state: { eind: "ok" } },
  ],
});

export const drieLagenAssistentScene = buildScene({
  id: "drie-lagen-assistent",
  title: "Van chat naar systeem: drie lagen",
  outcomes: ["Wat projecten, custom GPT's, Claude Projects en Gems gemeen hebben.", "De drie lagen van een herbruikbare assistent en wat waar hoort.", "Eén assistent per soort werk; begin met één."],
  objects: [
    { id: "instructie", kind: "prompt", label: "Systeeminstructie", sub: "altijd, verandert zelden" },
    { id: "kennis", kind: "knowledge-base", label: "Kennis", sub: "raadplegen" },
    { id: "gesprek", kind: "chat", label: "Gesprek", sub: "de taak van vandaag" },
    { id: "assistent", kind: "assistant", label: "Bedrijfsassistent" },
    { id: "fout", kind: "warning", label: "Terugkerende fout", sub: "wordt één regel" },
  ],
  perRow: 3,
  steps: [
    { id: "chat", title: "Een losse chat heeft één laag", badge: "probleem", body: ["Alles wat het model moet weten staat in het gesprek, en verdwijnt als het voorbij is. Morgen begin je opnieuw. Een herbruikbare assistent heeft drie lagen; de namen verschillen per tool, de indeling niet."], show: ["gesprek", "assistent"], flow: [["gesprek", "assistent"]] },
    { id: "instructie", title: "Laag 1: de systeeminstructie", badge: "techniek", body: ["Tekst die bij elk gesprek onzichtbaar vooraan staat: wie het model is in deze rol, voor wie, hoe het klinkt, wat het nooit doet, waarop het zichzelf controleert. Vier delen: identiteit en werkwijze, bedrijfscontext, toonprofiel, kwaliteitslijst."], flow: [["instructie", "assistent", "data"]], state: { instructie: "ok" } },
    { id: "kennis", title: "Laag 2: kennis", badge: "techniek", body: ["Bestanden die het model kan raadplegen: bedrijfscontext, toonvoorbeelden, sjablonen, prijsopbouw. Het zoekt erin wat relevant is; daarom werken korte, goed gestructureerde bestanden beter dan één groot archief."], flow: [["kennis", "assistent", "data"]], state: { kennis: "ok" } },
    { id: "fout", title: "Elke terugkerende fout wordt één regel", badge: "voorbeeld", body: ["Het concept noemt weer een prijs die niet bestaat? Eén regel in de kwaliteitslijst: \"Noem alleen prijzen uit het prijsblad; anders: op aanvraag.\" Zo wordt de assistent beter zonder dat jij elke keer corrigeert."], flow: [{ from: "assistent", to: "fout", tone: "error", kind: "arrow" }, ["fout", "instructie", "data"]], state: { fout: "warn", instructie: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Waar hoort de offerte van vandaag, die als voorbeeld voor dit ene antwoord dient?"],
      choice: {
        prompt: "In welke laag?",
        options: [
          { id: "gesprek", label: "Laag 3: het gesprek, als bijlage", correct: true, note: "Materiaal van vandaag wisselt per keer en blijft niet hangen.", highlight: ["gesprek"] },
          { id: "kennis", label: "Laag 2: kennis", correct: false, note: "Kennis is wat je bewust voor élk gesprek klaarzet. Eén offerte van vandaag hoort bij de taak.", highlight: ["kennis"] },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Systeeminstructie (altijd), kennis (raadplegen), gesprek (per taak). Eén assistent per soort werk, en begin met één."], flow: "all", state: { assistent: "ok", fout: "idle" } },
  ],
});

export const controleDriePlekkenScene = buildScene({
  id: "controle-drie-plekken",
  title: "Menselijke controle: vooraf, tussen, achteraf",
  outcomes: ["De drie plekken in een workflow waar controle kan zitten.", "Twee vragen die bepalen hoeveel controle een taak verdient.", "Vier middelen tegen de stempelautomaat."],
  objects: [
    { id: "invoer", kind: "document", label: "Invoer", sub: "briefing en materiaal" },
    { id: "vooraf", kind: "guardrail", label: "Vooraf", sub: "goedkoopste controle" },
    { id: "model", kind: "ai-model", label: "Model" },
    { id: "tussen", kind: "employee", label: "Tussen", sub: "de kritiekronde" },
    { id: "achteraf", kind: "approval", label: "Achteraf", sub: "slijt het snelst" },
    { id: "uit", kind: "email", label: "Naar buiten" },
  ],
  perRow: 3,
  steps: [
    { id: "keten", title: "Controle kan op drie plekken zitten", badge: "idee", body: ["Vooraf controleer je wat erin gaat, tussen controleer je het concept, achteraf controleer je wat naar buiten gaat. Niet elke taak heeft alle drie nodig."], show: ["invoer", "vooraf", "model", "tussen", "achteraf", "uit"] },
    { id: "vooraf", title: "Vooraf: de goedkoopste controle", badge: "techniek", body: ["Is de briefing compleet, is het materiaal juist, zijn gevoelige gegevens weggelaten? Een fout die hier wordt gevangen, hoeft nergens anders meer gevangen te worden."], flow: [["invoer", "vooraf", "data"], ["vooraf", "model", "data"]], state: { vooraf: "ok" } },
    { id: "tussen", title: "Tussen: de inhoudelijke keuzes", badge: "techniek", body: ["Het concept lezen vóór er verbeterd wordt: jij en het model. Hier maak je de keuzes die ertoe doen."], flow: [["model", "tussen", "response"]], state: { tussen: "ok" } },
    { id: "achteraf", title: "Achteraf: de blik die slijt", badge: "probleem", body: ["Cijfers, namen, beloftes, de niet-lijst. De controle die iedereen kent, en die het snelst een stempelautomaat wordt. Vier middelen: een lijst in plaats van gevoel, het model laten aanwijzen waar je kijkt, een vaste steekproef, afstand tussen maken en controleren."], flow: [["tussen", "achteraf", "response"], ["achteraf", "uit", "ok"]], state: { achteraf: "warn", uit: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een interne samenvatting voor jezelf, klein gevolg, makkelijk te herstellen. Hoeveel controle?"],
      choice: {
        prompt: "Hoeveel controle verdient dit?",
        options: [
          { id: "weinig", label: "Alleen achteraf, kort", correct: true, note: "Twee vragen: hoe groot is het gevolg, hoe makkelijk het herstel. Klein en makkelijk: één blik volstaat.", state: { achteraf: "ok" } },
          { id: "alles", label: "Alle drie, altijd", correct: false, note: "Controle die niet nodig is, slijt. Bewaar de volle keten voor wat naar buiten gaat met groot gevolg.", state: { vooraf: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vooraf is het goedkoopst, achteraf slijt het snelst. Twee vragen bepalen hoeveel: gevolg en herstel. En de sterkste controle is soms de beslissing dat het model dit niet doet."], flow: "all", state: { uit: "ok", achteraf: "ok" } },
  ],
});
