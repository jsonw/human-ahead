import { kccMonteurWerkplek } from "@/content/workplaces/kcc-monteur";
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
  workplace: kccMonteurWerkplek,
  id: "kcc-agent-assist",
  title: "Agent assist: de assistent stelt voor, de medewerker beslist",
  objective: "Eén telefoongesprek van klant tot CRM, met de medewerker als enige die beslist.",
  opening: {
    about: "Hoe een assistent tijdens een telefoongesprek een antwoord voorstelt (agent assist), en waarom de medewerker beslist wat de klant hoort.",
    why: "Losse standaardmails raken na een beleidswijziging snel verouderd. Eén sjabloon per onderwerp, met een vaste kern, blijft kloppen, ook aan de telefoon.",
    learn: ["Eén sjabloon per onderwerp: een vaste kern en een schil die meebeweegt", "Waarom de kern alleen wordt herformuleerd, nooit aangevuld", "Waar de assistent stopt en de medewerker beslist"],
    doing: "Je volgt één telefoongesprek van klant tot CRM, en beslist wat er gebeurt met een concept dat iets toevoegt.",
    takeaway: "Het patroon vaste kern plus schil, met de medewerker als enige die beslist. Dat gebruik je voor elk standaardantwoord dat je hierna maakt.",
  },
  outcomes: [
    "Hoe één sjabloon per onderwerp werkt: een vaste kern uit de kennisbank en een schil die meebeweegt met de klant.",
    "Waarom de kern wordt herformuleerd en nooit aangevuld, en wie dat bewaakt.",
    "Waar de assistent stopt (escalatie) en waar de medewerker altijd zelf beslist.",
  ],
  objects: [
    { id: "klant", kind: "caller", label: "Klant belt", sub: "belt met een gewone vraag", about: "De beller met een gewone vraag, die alleen de medewerker te spreken krijgt." },
    { id: "lijn", kind: "phone", label: "Telefoonlijn", sub: "het lopende gesprek", about: "Het lopende telefoongesprek waar de hele keten begint." },
    { id: "transcript", kind: "voice", label: "Transcriptie", sub: "zet spraak om in tekst", about: "Wat de klant zegt, meteen als tekst, zodat de rest van de keten ermee kan werken." },
    { id: "triage", kind: "classifier", label: "Triage", sub: "kiest toon of escaleert", about: "Leest het klantbericht en kiest één van drie toonstanden, of zegt: escaleren." },
    { id: "kennis", kind: "knowledge-base", label: "Kennisbank", sub: "levert de vaste kern", about: "Het vaste antwoord per onderwerp, met voorwaarden en grens, dat alleen de eigenaar aanpast." },
    { id: "assist", kind: "assistant", label: "Assistent", sub: "stelt een concept voor", about: "Zet de kern en de passende schil samen tot een concept op het scherm van de medewerker." },
    { id: "medewerker", kind: "kcc-agent", label: "KCC-medewerker", sub: "leest, past aan, beslist", about: "De medewerker van het klantcontactcentrum (KCC): de enige die beslist wat de klant hoort, en die het ook zelf zegt." },
    { id: "crm", kind: "crm", label: "CRM", sub: "onthoudt het gesprek", about: "Bewaart het gesprek met een korte samenvatting, zodat een collega later verder kan." },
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
        "In deze les volgt één gesprek de hele keten: van de klant die belt tot de samenvatting in het CRM. Dit patroon heet agent assist: een AI-assistent helpt de medewerker tijdens het gesprek met een voorstel. In klantcontactcentra heet de medewerker 'agent'. Dat is dus de mens aan de telefoon, niet een AI-agent die zelf handelt.",
        "De assistent helpt; de medewerker beslist. Het werkt alleen als het voorstel klopt met de kennisbank, en daarom staat in het hart van de keten één sjabloon per onderwerp, met een vaste kern die niemand mag aanvullen.",
      ],
      lead: "Je ziet drie collega's die aan de telefoon dezelfde vraag over een ketel elk anders beantwoorden, omdat er geen vast antwoord bestaat.", intro: ["Klanten bellen over hun ketel met een gewone vraag: wanneer komt de monteur? Drie collega's geven **drie verschillende antwoorden**, omdat er voor die vraag geen vast antwoord bestaat.", "Losse standaardmails lossen dat niet op: tien versies per onderwerp, en na elke beleidswijziging klopt een deel niet meer. In deze les zie je een ander patroon: **agent assist**, een AI-assistent die de medewerker tijdens het gesprek een voorstel geeft, terwijl de medewerker beslist wat de klant hoort."],
      takeaway: "Zonder **vaste kern** zegt iedereen het net anders, en na een wijziging klopt geen enkele versie meer.",
      takeawayNote: "Kijk morgen welke vraag jouw team het vaakst krijgt en vraag drie collega's hoe zij die beantwoorden. Verschillen de antwoorden, dan is dat je eerste kandidaat voor **één vast antwoord** in de kennisbank.",
      story: [
        { at: "klant", show: ["klant"], flow: [["klant", "lijn", "request"]], tag: "voorbeeld", say: "Een klant belt met een gewone vraag over zijn ketel.", lines: ["'Wanneer komt de monteur nou eigenlijk?'"] },
        { at: "medewerker", show: ["medewerker"], state: { medewerker: "warn" }, tag: "voorbeeld", say: "Drie collega's geven **drie verschillende antwoorden**. Niemand weet welk antwoord klopt.", lines: ["Anouk: 'Ergens deze week, denk ik.'", "Ruben: 'Dat weet de planning, ik bel u terug.'", "Sanne: 'Dinsdag, tenzij het uitloopt.'"] },
        { at: "medewerker", tag: "let-op", say: "Veel bedrijven werken met losse standaardmails per stemming. Na een **beleidswijziging** moet je ze allemaal aanpassen, en dat gebeurt vaak niet.", lines: ["Tien standaardmails per onderwerp, voor elke stemming een andere", "Aan de telefoon is er vaak helemaal geen standaardantwoord"] },
        { at: "lijn", say: "Je volgt één gesprek door de hele keten. Dit heet **agent assist**: AI helpt de medewerker tijdens het gesprek. 'Agent' is hier de mens aan de telefoon, geen AI-agent." },
      ],
    },
    {
      id: "transcript",
      title: "Transcriptie: het gesprek wordt meteen tekst",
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
      body: ["Wat de klant zegt, wordt meteen tekst. Dat heet transcriptie, of speech-to-text. Die tekst is het klantbericht waar de rest van de keten mee werkt, net als een mail of een chatbericht. Daardoor gebruik je aan de telefoon dezelfde kennisbank en dezelfde regels als bij de mail.", "Haal er wat niet nodig is uit: de vraag 'wanneer komt de monteur' is genoeg, wie het vroeg doet er voor het systeem niet toe. Minder persoonsgegevens in de keten betekent minder om te beschermen.", "Let op: een transcriptie is niet foutloos. Een verkeerd verstaan woord kan de triage op het verkeerde been zetten. De medewerker hoort het gesprek zelf; de tekst is een hulpmiddel, geen verslag waar je blind op vaart."],
      lead: "Hier wordt wat de klant aan de telefoon zegt direct omgezet in tekst. Die tekst behandel je daarna precies zoals een mail.", intro: ["De keten begint bij het gesprek zelf. **Transcriptie**, ook wel speech-to-text, zet wat de klant zegt meteen om in tekst.", "Die tekst is daarna gewoon een **klantbericht**, net als een mail. Daardoor gebruik je aan de telefoon dezelfde kennisbank en dezelfde regels als in de inbox."],
      takeaway: "De transcriptie is een **klantbericht**, net als een mail. Alleen de vraag telt.",
      takeawayNote: "Behandel een telefoongesprek dus niet als iets aparts: dezelfde **kennisbank** en dezelfde regels gelden. Laat de medewerker wel zelf meeluisteren, want een transcriptie kan een woord **verkeerd verstaan**.",
      story: [
        { at: "transcript", flow: [["lijn", "transcript", "data"]], state: { transcript: "busy", medewerker: "idle" }, tag: "definitie", say: "**Transcriptie** (speech-to-text) zet het gesprek meteen om in tekst. Dat is het klantbericht waar de rest van de keten mee werkt, net als een mail." },
        { at: "transcript", tag: "voorbeeld", say: "Van het begin van het gesprek telt één regel: **de vraag**.", lines: ["Klant: 'Goedemorgen, ik heb vorige week een afspraak gemaakt voor de ketel.'", "Klant: 'Wanneer komt de monteur nou eigenlijk?' Deze regel telt.", "Medewerker: 'Ik kijk het even voor u na.'"] },
        { at: "transcript", tag: "let-op", say: "Haal eruit wat niet nodig is: wie de vraag stelde, doet er voor het systeem niet toe. En een transcriptie kan een woord **verkeerd verstaan**; de medewerker hoort het gesprek zelf." },
      ],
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
        "Triage betekent: eerst bepalen wat iets is, dan pas wie het oppakt en hoe. De term komt uit de zorg, waar je bij binnenkomst inschat wat er speelt en hoe dringend het is. Hier leest de triage het klantbericht en bepaalt de toonstand.",
        "Drie toonstanden: neutraal (een gewone vraag), wachtend (de klant wacht al op iets), of teleurgesteld (ontevreden, maar binnen de grens). Drie, niet meer; bij vijf kiest niemand meer bewust, en lijken de schillen te veel op elkaar.",
        "Bevat het bericht boosheid, een herhaalde klacht, een gevoelige situatie, een verzoek om geld of een juridische vraag, dan schrijft het systeem geen antwoord maar alleen: escaleren, met de reden. Escaleren betekent hier: geen voorstel op het scherm. De medewerker handelt het zelf af of geeft het door aan wie erover beslist.",
      ],
      lead: "In dit beeld leest een eerste stap het bericht en kiest hoe het antwoord moet klinken, of besluit dat een mens het zonder voorstel oppakt.", intro: ["Voordat er een voorstel komt, bepaalt de keten hoe het antwoord moet klinken. **Triage** betekent: eerst bepalen wat iets is, dan pas wie het oppakt en hoe.", "Hier kiest de triage één van drie toonstanden. Of hij bepaalt dat er geen voorstel mag komen, omdat de medewerker het zonder sjabloon moet afhandelen: **escaleren**."],
      takeaway: "Drie **toonstanden** voor gewone vragen, en één uitgang naar een mens waar geen sjabloon aan te pas komt.",
      takeawayNote: "Leg vooraf vast wanneer een gesprek **altijd naar een mens** gaat: boosheid, een herhaalde klacht, geld of iets juridisch. Zo hoeft niemand dat tijdens een lastig gesprek nog te bedenken, en krijgt de klant nooit een **sjabloon** waar maatwerk nodig is.",
      story: [
        { at: "triage", flow: [["transcript", "triage", "data"]], state: { transcript: "ok" }, tag: "definitie", say: "**Triage** betekent: eerst bepalen wat iets is, dan pas wie het oppakt en hoe. Hier leest de triage het klantbericht en kiest één van drie toonstanden.", lines: ["Neutraal: een gewone vraag", "Wachtend: de klant wacht al op iets", "Teleurgesteld: ontevreden, maar binnen de grens"] },
        { at: "triage", tag: "let-op", say: "Bij boosheid, een herhaalde klacht, een gevoelige situatie, geld of een juridische vraag komt er geen voorstel. Alleen: **escaleren**, met de reden. Dan beslist een mens zonder sjabloon." },
        { at: "triage", state: { triage: "ok" }, highlight: ["triage"], tag: "voorbeeld", say: "Vier berichten, vier uitkomsten.", lines: ["'Wanneer komt de monteur?': neutraal", "'Ik wacht al een week op de monteur.': wachtend", "'Hij zou dinsdag komen en kwam niet.': teleurgesteld", "'Derde keer dat ik bel. Ik wil mijn geld terug.': escaleren"] },
      ],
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
        "Waarom die strenge scheiding? Na een beleidswijziging pas je alleen de kern in de kennisbank aan, en kloppen alle gesprekken meteen weer. Met tien losse standaardmails moest je er tien aanpassen. En wat niet in de kern staat, kan de assistent ook niet per ongeluk beloven.",
      ],
      lead: "Je ziet het voorstel ontstaan uit een vast antwoord uit de kennisbank, met daaromheen één zin die past bij hoe de klant zich voelt.", intro: ["Nu ontstaat het voorstel. Het bestaat uit twee delen: een **vaste kern** uit de kennisbank, en een schil, de zin eromheen die past bij de toonstand.", "De kern mag de assistent alleen anders formuleren, **nooit aanvullen**. Die strenge scheiding maakt dit patroon veilig, en in deze stap zie je waarom."],
      takeaway: "De **kern** staat er letterlijk. Alleen de zin eromheen beweegt mee met de klant.",
      takeawayNote: "Schrijf per onderwerp eerst de kern: het antwoord met voorwaarden en grens. Laat de assistent alleen de **schil** maken. Zie je in een concept een feit, termijn of bedrag dat niet in de kern staat, dan haal je het weg.",
      // Werkplek (Visual Storytelling 2.0, 01-12-2026): het concept ontstaat op het scherm. De
      // diagramacties blijven, zodat het model in de volgende stappen dezelfde toestand heeft.
      story: [
        {
          at: "assist",
          flow: [["triage", "assist", "event"]],
          wp: { focus: "klant", do: [{ v: "people" }, { v: "show", doc: "gesprek" }, { v: "mark", target: "gesprek:2", tone: "ok" }] },
          say: "Een klant belt over de monteur voor zijn ketel. Het gesprek staat als tekst op het scherm, en de triage kiest de toonstand: **wachtend**, want hij maakte vorige week al een afspraak.",
        },
        {
          at: "kennis",
          flow: [["kennis", "assist", "data"]],
          state: { kennis: "ok" },
          tag: "definitie",
          wp: { focus: "assistent", do: [{ v: "show", doc: "kern" }, { v: "show", doc: "concept", at: 0 }, { v: "carry", from: "kern:0", to: "concept:1" }, { v: "mark", target: "kern:0", tone: "ok" }, { v: "mark", target: "kern:1", tone: "ok" }, { v: "carry", from: "kern:2", to: "concept:2" }, { v: "mark", target: "kern:2", tone: "ok" }] },
          say: "Uit de kennisbank komt de **vaste kern**: het antwoord, met voorwaarden en grens. De assistent zet hem in het concept en mag hem alleen anders formuleren.",
          lines: ["Kern: het vaste antwoord per onderwerp", "**Schil**: de zin eromheen die bij de toonstand past"],
        },
        {
          at: "assist",
          flow: [["assist", "medewerker", "response"]],
          state: { assist: "ok", medewerker: "busy" },
          tag: "voorbeeld",
          wp: { focus: "assistent", do: [{ v: "write", target: "concept:0" }, { v: "mark", target: "concept:1", tone: "ok" }, { v: "mark", target: "concept:2", tone: "ok", note: "Kern klopt" }] },
          say: "Bovenaan komt de schil: bij 'wachtend' één zin die het wachten erkent. De twee kernregels zeggen nog precies wat de kennisbank zegt.",
          lines: ["Schil: 'Ik snap dat u hier al even op wacht.'", "Kern: 'De monteur komt op de dag die u met de planning afspreekt, tussen 8 en 12 uur.'", "Kern: 'Kan het niet doorgaan, dan belt de planning u de dag ervoor.'"],
        },
        {
          at: "assist",
          tag: "let-op",
          wp: { focus: "assistent", do: [{ v: "write", target: "concept:3" }, { v: "mark", target: "concept:3", tone: "warn", note: "Staat niet in de kern" }] },
          say: "Dan voegt de assistent iets toe: **geen voorrijkosten**. Dat staat nergens in de kern. De kern mag anders geformuleerd worden, maar er komen geen feiten, termijnen, bedragen of voorwaarden bij.",
          lines: ["'U betaalt geen voorrijkosten.' Klinkt vriendelijk, maar niemand heeft het goedgekeurd."],
        },
      ],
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
        "De medewerker leest het concept, past het aan en geeft het antwoord aan de klant. Dit heet human-in-the-loop: een mens zit in de keten en beslist voordat er iets naar de klant gaat. Alleen de medewerker praat met de klant; de assistent is nooit de laatste schakel.",
        "Elke aanpassing heeft een oorzaak: een ontbrekend feit is een onvolledige kennisbankregel, een verkeerde toon is een openingszin die niet past bij de toonstand. Die repareer je op één plek, zodat de volgende collega hetzelfde niet opnieuw hoeft te verbeteren.",
        "Na het gesprek gaat het volledige gesprek plus een samenvatting van een paar regels het CRM in, zodat een collega later weet wat er speelde zonder dat de klant het opnieuw hoeft uit te leggen.",
      ],
      lead: "Hier leest de medewerker het voorstel, past het aan en zegt het antwoord zelf. Daarna wordt het gesprek vastgelegd in het klantsysteem.", intro: ["Het voorstel staat op het scherm, maar de klant hoort het nog niet. De medewerker leest, past aan en zegt het antwoord zelf.", "Dat is **human-in-the-loop**: een mens zit in de keten en beslist voordat er iets naar de klant gaat. Daarna legt het CRM, het systeem waarin je klantcontact bijhoudt, vast wat er speelde."],
      takeaway: "De medewerker is altijd de **laatste schakel**, en het CRM onthoudt wat er speelde.",
      takeawayNote: "Noteer elke keer dat een medewerker een concept aanpast **waarom**: een ontbrekend feit of een verkeerde toon. Zo weet je welke kennisbankregel of openingszin je moet repareren, en hoeft een collega de klant later **niets opnieuw** te vragen.",
      // Werkplek (Visual Storytelling 2.0, 01-12-2026): de medewerker beslist, met een keuze en haar gevolg.
      story: [
        {
          at: "medewerker",
          flow: [["medewerker", "klant", "response"]],
          state: { medewerker: "ok", assist: "idle" },
          highlight: ["medewerker"],
          tag: "vraag",
          wp: {
            focus: "assistent",
            wait: {
              kind: "pick",
              prompt: "Wat doet Sanne met dit concept?",
              options: [
                { label: "Voorlezen zoals het staat", verdict: "Liever niet", tone: "error", text: "Dan belooft Sanne geen voorrijkosten, wat niemand heeft goedgekeurd. En de klant hoort niet dat zij zijn afspraak van vorige week kent. De assistent is dan de verzender.", do: [{ v: "mark", target: "concept:3", tone: "error", note: "Belofte zonder grond" }] },
                { label: "Aanpassen, zelf zeggen", verdict: "Goed", tone: "ok", focus: "medewerker", text: "Sanne schrapt de voorrijkosten, noemt de afspraak van vorige week en zegt het antwoord in haar eigen woorden. Zij is de laatste schakel, niet de assistent.", do: [{ v: "show", doc: "gezegd", at: 700 }, { v: "write", target: "gezegd", at: 1400 }] },
              ],
            },
          },
          say: "Het concept staat op het scherm van Sanne. Zij **beslist** wat de klant hoort: dat heet human-in-the-loop. Wat doet ze ermee? Kies bij het concept. Je kunt daarna ook de andere keuze bekijken.",
        },
        {
          at: "medewerker",
          tag: "let-op",
          wp: { focus: "medewerker", do: [{ v: "show", doc: "crm" }, { v: "write", target: "crm:2" }, { v: "write", target: "crm:3" }, { v: "mark", target: "crm:3", tone: "warn", note: "Melden bij eigenaar kern" }] },
          say: "Elke aanpassing heeft een oorzaak, en die repareer je **op één plek**. Sanne noteert wat ze veranderde. De geschrapte zin meldt ze bij de eigenaar van de kern.",
          lines: ["Staat er iets in dat niet in de kern staat, of ontbreekt een feit? Dan gaat het naar de eigenaar van de kennisbankregel.", "Klopt de toon niet? Dan past de openingszin niet bij de toonstand."],
        },
        {
          at: "crm",
          flow: [["medewerker", "crm", "data"]],
          state: { crm: "ok" },
          tag: "voorbeeld",
          wp: { focus: "medewerker", do: [{ v: "write", target: "crm:0" }, { v: "write", target: "crm:1" }, { v: "mark", target: "crm:0", tone: "ok" }, { v: "mark", target: "crm:1", tone: "ok", note: "Opgeslagen" }] },
          say: "Het gesprek en een korte samenvatting gaan het **CRM** in, het systeem waarin je klantcontact bijhoudt. Een collega hoeft de klant later niets opnieuw te vragen.",
          lines: ["Vraag: wanneer komt de monteur voor de ketel", "Toonstand: wachtend", "Aangepast: openingszin, de klant noemde de afspraak van vorige week", "Geschrapt: de zin over voorrijkosten, gemeld bij de eigenaar"],
        },
      ],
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
      lead: "Het voorstel op het scherm bevat een termijn die niet in het vaste antwoord staat. Je kiest wat de medewerker daarmee doet.",
      story: [
        { at: "assist", tag: "voorbeeld", say: "De assistent zet een nieuw concept op het scherm. Eén zin staat niet in de kern.", lines: ["'Vervelend dat u hier al op wacht.'", "'De monteur komt op de dag die u met de planning afspreekt, tussen 8 en 12 uur.'", "'Hij komt binnen twee werkdagen.' Deze zin staat niet in de kern.", "'Kan het niet doorgaan, dan belt de planning u de dag ervoor.'"] },
        { at: "medewerker", tag: "vraag", say: "De medewerker **beslist** wat de klant hoort. Wat doet zij met die extra zin?" },
      ],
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
      body: ["Agent assist met één sjabloon per onderwerp: een vaste kern uit de kennisbank, een schil met drie toonstanden, en één instructie die ze samenvoegt. De triage kiest de toonstand of escaleert.", "De assistent stelt een concept voor; de medewerker leest, past aan en beslist, en alleen de medewerker praat met de klant: human-in-the-loop. Het gesprek en de samenvatting landen in het CRM.", "De kern wordt herformuleerd, nooit aangevuld: elke toevoeging is een toezegging zonder goedkeuring, ook als hij toevallig klopt."],
      lead: "Hier volg je het telefoongesprek over de ketel nog één keer, van de vraag van de klant tot de notitie in het klantsysteem.",
      takeaway: "De kern wordt herformuleerd, **nooit aangevuld**. De assistent stelt voor; de medewerker beslist.",
      takeawayNote: "Wil je dit patroon invoeren, begin dan met **één onderwerp**: een kern, drie toonstanden en een duidelijke escalatie. Werkt dat een paar weken zonder verrassingen, dan voeg je het volgende onderwerp toe.",
      story: [
        { at: "kennis", tag: "definitie", say: "Drie collega's gaven drie verschillende antwoorden op dezelfde vraag over een ketel. De oplossing is één sjabloon per onderwerp: een **vaste kern** uit de kennisbank, met een zin eromheen die past bij de klant.", lines: ["De assistent mag de kern anders formuleren.", "Hij mag niets toevoegen, want elke toevoeging is een **toezegging** die niemand goedkeurde."] },
        { at: "triage", say: "Het gesprek wordt meteen tekst, en een eerste stap kiest hoe het antwoord moet klinken. Bij boosheid, geld of een gevoelige situatie komt er geen voorstel, maar gaat het direct naar een **mens**." },
        { at: "medewerker", highlight: ["medewerker"], say: "De assistent zet een voorstel op het scherm, maar de medewerker leest het, past het aan en zegt het zelf. Zij **beslist**, en alleen zij praat met de klant." },
        { at: "crm", flow: "all", state: { medewerker: "ok", crm: "ok", assist: "idle" }, say: "Het gesprek en een korte samenvatting gaan het CRM in, het systeem waarin je klantcontact bijhoudt. Zo hoeft een **collega** de klant later niets opnieuw te vragen." },
      ],
    },
  ],
});
