import { buildScene } from "./patterns";

/**
 * Normscène: agent-assist in het KCC (scène 7 op bord 1e).
 * Les: Antwoordsjablonen die meebewegen (cursus 08, module "Toon en klantervaring").
 *
 * De keten van het bord: klant belt → telefoonlijn → live transcript →
 * triage → kennisbank → agent-assist → KCC-medewerker (beslist) → CRM.
 * Het referentiepunt voor een scène met mensen én een beslissing: de
 * assistent stelt voor (toestand `ok`, nooit de laatste schakel), de
 * medewerker beslist (highlight en toestand) en alleen de medewerker
 * praat met de klant.
 */
export const kccAgentAssistScene = buildScene({
  id: "kcc-agent-assist",
  title: "Agent-assist: de assistent stelt voor, de medewerker beslist",
  objective: "Eén telefoongesprek van klant tot CRM, met de medewerker als enige die beslist.",
  outcomes: [
    "Hoe één sjabloon per onderwerp werkt: een vaste kern uit de kennisbank en een schil die meebeweegt met de klant.",
    "Waarom de kern wordt herformuleerd en nooit aangevuld, en wie dat bewaakt.",
    "Waar de assistent stopt (escalatie) en waar de medewerker altijd zelf beslist.",
  ],
  objects: [
    { id: "klant", kind: "caller", label: "Klant belt", sub: "wanneer komt de monteur?", about: "De beller met een gewone vraag, die alleen de medewerker te spreken krijgt." },
    { id: "lijn", kind: "phone", label: "Telefoonlijn", sub: "het gesprek loopt", about: "Het lopende telefoongesprek waar de hele keten begint." },
    { id: "transcript", kind: "voice", label: "Live transcript", sub: "het gesprek als tekst", about: "Wat de klant zegt, meteen als tekst, zodat de rest van de keten ermee kan werken." },
    { id: "triage", kind: "classifier", label: "Triage", sub: "neutraal, wachtend, teleurgesteld, of escaleren", about: "Leest het klantbericht en kiest één van drie toonstanden, of zegt: escaleren." },
    { id: "kennis", kind: "knowledge-base", label: "Kennisbank", sub: "vaste kern per vraag", about: "Het vaste antwoord per onderwerp, met voorwaarden en grens, dat alleen de eigenaar aanpast." },
    { id: "assist", kind: "assistant", label: "Agent-assist", sub: "stelt een concept voor", about: "Zet de kern en de passende schil samen tot een concept op het scherm van de medewerker." },
    { id: "medewerker", kind: "kcc-agent", label: "KCC-medewerker", sub: "leest, past aan, beslist", about: "De enige die beslist wat de klant hoort, en die het ook zelf zegt." },
    { id: "crm", kind: "crm", label: "CRM", sub: "gesprek plus samenvatting", about: "Bewaart het gesprek met een korte samenvatting, zodat een collega later verder kan." },
  ],
  perRow: 4,
  steps: [
    {
      id: "probleem",
      title: "Tien standaardmails, en toch typt iedereen het opnieuw",
      badge: "probleem",
      example: {
        kind: "table",
        title: "Drie collega's, één vraag: wanneer komt de monteur?",
        at: "medewerker",
        head: ["Medewerker", "Wat ze zegt"],
        rows: [
          ["Anouk", "'Ergens deze week, denk ik.'"],
          ["Ruben", "'Dat weet de planning, ik bel u terug.'"],
          ["Sanne", "'Dinsdag, tenzij het uitloopt.'"],
        ],
        takeaway: "Zonder vaste kern zegt iedereen het net anders, en niemand weet wat klopt.",
      },
      body: [
        "Tien standaardmails per onderwerp, voor elke stemming een andere, en na een beleidswijziging mag je ze alle tien aanpassen. Zo gebruiken de meeste bedrijven sjablonen, en daarom kloppen ze na een jaar niet meer. Aan de telefoon is het erger: voor 'wanneer komt de monteur' bestaat geen standaardantwoord, iedereen zegt het elke keer opnieuw, en elke keer net anders.",
        "In deze scène volgt één gesprek de hele keten: van de klant die belt tot de samenvatting in het CRM. De assistent helpt onderweg; de medewerker beslist.",
      ],
      show: ["klant", "lijn", "medewerker"],
      flow: [["klant", "lijn", "request"]],
      state: { medewerker: "warn" },
    },
    {
      id: "transcript",
      title: "Live transcript: het gesprek wordt tekst",
      badge: "techniek",
      example: {
        kind: "chat",
        title: "Het begin van het gesprek, als tekst op het scherm",
        at: "transcript",
        messages: [
          { who: "Klant", role: "customer", text: "Goedemorgen, ik heb vorige week een afspraak gemaakt voor de ketel." },
          { who: "Klant", role: "customer", text: "Wanneer komt de monteur nou eigenlijk?", mark: "info", note: "Dit is de regel waar de keten mee werkt." },
          { who: "Medewerker", role: "team", text: "Ik kijk het even voor u na." },
        ],
        takeaway: "De vraag is de regel die telt. Wie hem stelde, hoeft het systeem niet te weten.",
      },
      body: ["Wat de klant zegt, wordt meteen tekst. Dat is het klantbericht waar de rest van de keten mee werkt, net als een mail of een chatbericht. Haal er wat niet nodig is uit: de vraag 'wanneer komt de monteur' is genoeg, wie het vroeg doet er voor het systeem niet toe."],
      flow: [["lijn", "transcript", "data"]],
      state: { transcript: "busy", medewerker: "idle" },
    },
    {
      id: "triage",
      title: "Triage: toonstand of escalatie",
      badge: "techniek",
      example: {
        kind: "table",
        title: "Vier klantberichten, vier uitkomsten van de triage",
        at: "triage",
        head: ["Klantbericht", "Uitkomst"],
        rows: [
          ["'Wanneer komt de monteur?'", "neutraal"],
          ["'Ik wacht al een week op de monteur.'", "wachtend"],
          ["'Hij zou dinsdag komen en kwam niet.'", "teleurgesteld"],
          ["'Derde keer dat ik bel. Ik wil mijn geld terug.'", "escaleren: herhaalde klacht en verzoek om geld"],
        ],
        takeaway: "Drie standen voor de toon, en één uitgang waar geen sjabloon aan te pas komt.",
      },
      body: [
        "De eerste stap van het sjabloon: lees het klantbericht en bepaal de toonstand. Neutraal (een gewone vraag), wachtend (de klant wacht al op iets), of teleurgesteld (ontevreden, maar binnen de grens). Drie standen, niet meer; bij vijf kiest niemand meer bewust.",
        "Bevat het bericht boosheid, een herhaalde klacht, een gevoelige situatie, een verzoek om geld of een juridische vraag, dan schrijft het systeem geen antwoord maar alleen: escaleren, met de reden. Dan komt er geen sjabloon aan te pas.",
      ],
      flow: [["transcript", "triage", "data"]],
      state: { transcript: "ok", triage: "ok" },
      highlight: ["triage"],
    },
    {
      id: "concept",
      title: "Kern uit de kennisbank, concept van de assistent",
      badge: "techniek",
      example: {
        kind: "doc",
        title: "Het concept bij toonstand 'wachtend'",
        at: "assist",
        name: "Concept op het scherm",
        lines: [
          "Ik snap dat u hier al even op wacht.",
          "De monteur komt op de dag die u met de planning afspreekt, tussen 8 en 12 uur.",
          "Kan het niet doorgaan, dan belt de planning u de dag ervoor.",
        ],
        highlight: [1, 2],
        note: "Gemarkeerd: de kern uit de kennisbank. De eerste zin is de schil.",
        takeaway: "De kern staat er letterlijk. Alleen de zin eromheen beweegt mee met de klant.",
      },
      body: [
        "De assistent haalt de vaste kern op: het antwoord uit de kennisbank, letterlijk, inclusief voorwaarden en grens. Daaromheen komt de schil die bij de toonstand hoort: bij wachtend één zin die het wachten erkent, het antwoord, en een concrete verwachting met tijdstip.",
        "De kern wordt alleen in formulering aangepast, zodat hij aansluit op de vraag. Geen feiten, termijnen, bedragen of voorwaarden erbij. Het resultaat is een voorstel op het scherm van de medewerker, geen antwoord aan de klant.",
      ],
      flow: [["triage", "assist", "event"], ["kennis", "assist", "data"], ["assist", "medewerker", "response"]],
      state: { kennis: "ok", assist: "ok", medewerker: "busy" },
    },
    {
      id: "beslissen",
      title: "De medewerker beslist, en het CRM onthoudt",
      badge: "techniek",
      example: {
        kind: "doc",
        title: "Wat er na het gesprek in het CRM staat",
        at: "crm",
        name: "CRM-notitie",
        lines: [
          "Vraag: wanneer komt de monteur voor de ketel",
          "Toonstand: wachtend",
          "Gezegd: afgesproken dag tussen 8 en 12 uur, planning belt bij uitstel",
          "Aangepast: openingszin, de klant noemde de afspraak van vorige week",
          "Vervolg: geen",
        ],
        highlight: [3],
        takeaway: "Een collega leest in vijf regels wat er speelde, zonder dat de klant het opnieuw vertelt.",
      },
      body: [
        "De medewerker leest het concept, past het aan en geeft het antwoord aan de klant. Alleen de medewerker praat met de klant; de assistent is nooit de laatste schakel. Elke aanpassing heeft een oorzaak: een ontbrekend feit is een onvolledige kennisbankregel, een verkeerde toon is een openingszin die niet klopt, en die repareer je op één plek.",
        "Na het gesprek gaat het volledige gesprek plus een samenvatting van een paar regels het CRM in, zodat een collega later weet wat er speelde zonder dat de klant het opnieuw hoeft uit te leggen.",
      ],
      flow: [["medewerker", "klant", "response"], ["medewerker", "crm", "data"]],
      state: { medewerker: "ok", crm: "ok", assist: "idle" },
      highlight: ["medewerker"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: {
        kind: "doc",
        title: "Het concept dat nu op het scherm staat",
        at: "assist",
        name: "Concept van de assistent",
        lines: [
          "Vervelend dat u hier al op wacht.",
          "De monteur komt op de dag die u met de planning afspreekt, tussen 8 en 12 uur.",
          "Hij komt binnen twee werkdagen.",
          "Kan het niet doorgaan, dan belt de planning u de dag ervoor.",
        ],
        highlight: [2],
      },
      body: ["Het concept bevat ineens een termijn die niet in de kern staat: 'de monteur komt binnen twee werkdagen'. Wat doet de medewerker?"],
      choice: {
        prompt: "Een termijn die niet in de kern staat. Wat nu?",
        options: [
          { id: "schrappen", label: "Schrappen, en de eigenaar van de kennisbankregel vragen de kern aan te vullen", correct: true, note: "Een termijn die niet in de kern staat is geen handige aanvulling; het is een toezegging die niemand heeft goedgekeurd. De medewerker beslist wat de klant hoort, en de aanpassing is informatie over de kennisbank.", highlight: ["medewerker"], state: { kennis: "warn", medewerker: "ok" } },
          { id: "versturen", label: "Laten staan: de assistent heeft de kennisbank gelezen, dus de termijn zal kloppen", correct: false, note: "Het sjabloon mag de kern herformuleren, nooit aanvullen. Elke toevoeging is een fout, ook als hij toevallig klopt. Wie dit doorlaat, maakt de assistent de verzender.", state: { assist: "error", medewerker: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Eén sjabloon per onderwerp: vaste kern uit de kennisbank, schil met drie toonstanden, één samenvoeginstructie. Triage kiest de toonstand of escaleert. De assistent stelt een concept voor; de medewerker leest, past aan en beslist, en alleen de medewerker praat met de klant. Het gesprek en de samenvatting landen in het CRM. De kern wordt herformuleerd, nooit aangevuld: elke toevoeging is een toezegging zonder goedkeuring."],
      flow: "all",
      state: { medewerker: "ok", crm: "ok", assist: "idle" },
      highlight: ["medewerker"],
    },
  ],
});
