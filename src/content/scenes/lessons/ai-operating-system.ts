import { buildScene, type ObjSpec } from "../patterns";

/**
 * Vast slangraster met meer ruimte dan de standaard van `buildScene`: rijen van
 * links naar rechts, de volgende rij terug, eventueel een halve kolom verschoven.
 * Zo blijft elk label met ondertitel onder zijn eigen object, ook als alle
 * ondertitels tegelijk zichtbaar zijn (samenvatting).
 */
function grid(objects: ObjSpec[], o: { perRow: number; col: number; row: number; stagger?: number }): ObjSpec[] {
  const rows = Math.ceil(objects.length / o.perRow);
  return objects.map((obj, i) => {
    const r = Math.floor(i / o.perRow);
    const inRow = Math.min(o.perRow, objects.length - r * o.perRow);
    const c = r % 2 ? inRow - 1 - (i % o.perRow) : i % o.perRow;
    const t = (c - (inRow - 1) / 2) * o.col + (r % 2 ? (o.stagger ?? 0) * o.col : 0);
    const d = (r - (rows - 1) / 2) * o.row;
    return { ...obj, at: [Math.round((t + d) * 100) / 100, Math.round((-t + d) * 100) / 100] };
  });
}

/**
 * Scènes voor de lessen van deze cursus die nog geen scène hadden (visual-first, golf 1–5).
 * Elke export eindigt op `Scene` en is gebouwd met `buildScene`; het register leest alle exports.
 *
 * Cursus 09 · AI Operating System voor je bedrijf. Vijf oefenlessen als bouwstappen, één
 * leesles als stapsgewijze uitleg (waar invoer achterblijft) en het eindproject als samenhang
 * van vijf onderdelen. Elke zin in `body` komt uit de les; het bedrijfsvoorbeeld (Van Dijk,
 * Mira, Studio Noord) staat in `sub` en callout.
 */

/** Module 1 · Inventariseer wat er al gebruikt wordt (exercise). */
export const inventariseerWatErAlGebruiktWordtScene = buildScene({
  id: "inventariseer-wat-er-al-gebruikt-wordt",
  title: "Inventariseer wat er al gebruikt wordt",
  objective: "Een eerlijk register in een uur: amnestie, drie vragen per persoon, één regel per tool en taak, en de regels die aandacht vragen gemarkeerd.",
  outcomes: [
    "Waarom je zonder register geen beleid, privacy of ROI kunt regelen.",
    "Amnestie als voorwaarde voor een eerlijke lijst, niet als aardigheid.",
    "Eén regel per tool en taak, met accounttype en of er persoonsgegevens in gaan.",
    "Het maandbedrag optellen, uit de afschriften en niet geschat.",
  ],
  objects: grid(
    [
      { id: "eigenaar", kind: "owner", label: "Eigenaar", sub: "kondigt een amnestie aan" },
      { id: "team", kind: "team", label: "Team", sub: "drie vragen per persoon" },
      { id: "tools", kind: "cluster", label: "Tools in gebruik", sub: "ook gratis en privé" },
      { id: "markering", kind: "warning", label: "Markering", sub: "klantnaam in gratis account" },
      { id: "register", kind: "spreadsheet", label: "Register", sub: "zeven regels, twee verwacht" },
      { id: "kosten", kind: "report", label: "Maandbedrag", sub: "uit de afschriften" },
      { id: "beleid", kind: "document", label: "AI-beleid", sub: "gaat over de gemarkeerde regels" },
    ],
    { perRow: 3, col: 4, row: 8, stagger: 0.5 },
  ),
  steps: [
    {
      id: "register",
      title: "Alles begint bij een register",
      badge: "idee",
      body: ["Je kunt geen beleid schrijven voor tools die je niet kent, geen privacy regelen voor gegevens waarvan je niet weet waar ze staan, en geen ROI berekenen zonder te weten wat er nu al wordt betaald. Daarom begint alles bij een register. Niet een audit, geen controle: een eerlijke lijst van wat er in je bedrijf met AI gebeurt, inclusief de tools waar niemand toestemming voor heeft gevraagd."],
      show: ["tools", "team", "register"],
      flow: [{ from: "tools", to: "team", kind: "dependency", tone: "data" }],
    },
    {
      id: "amnestie",
      title: "Stap 1: kondig een amnestie aan",
      badge: "techniek",
      body: ["Stuur het team een kort bericht, in je eigen woorden: je wilt weten welke AI-tools er worden gebruikt, ook privé-accounts en gratis versies voor werk. Niemand krijgt hier gedoe over; je hebt het nodig om goede afspraken te maken, niet om te controleren. Meen het. Een reprimande na deze oproep maakt dit de laatste eerlijke inventarisatie die je ooit doet."],
      flow: [["eigenaar", "team", "request"]],
      state: { eigenaar: "ok", team: "ok" },
      highlight: ["eigenaar"],
    },
    {
      id: "vragen",
      title: "Stap 2 en 3: drie vragen, één regel per tool en taak",
      badge: "techniek",
      body: [
        "Drie vragen per persoon: welke AI-tools gebruik je voor werk, ook AI-functies ín je mailprogramma, CRM of planningstool? Waarvoor precies: 'offertes herschrijven', niet 'schrijven'. Wat gaat erin: klantnamen, mails, cijfers, of alleen algemene vragen?",
        "Eén regel per combinatie van tool en taak. Accounttype: privé/gratis, zakelijk zonder of zakelijk met verwerkersovereenkomst. Weet je het niet, schrijf 'onbekend'. Dat is ook informatie.",
      ],
      callout: { title: "De vraag die mensen laat schrikken", body: "Vrijwel iedereen heeft wel eens een klantmail met naam in een gratis account geplakt. Reageer neutraal: noteren, niet oordelen. Je lost het later op door het goedgekeurde account de makkelijkste route te maken." },
      flow: [{ from: "team", to: "register", tone: "data", count: 3 }],
      state: { register: "busy" },
    },
    {
      id: "markeer",
      title: "Stap 4: markeer de regels die aandacht vragen",
      badge: "techniek",
      body: ["Markeer elke regel waar 'wel persoonsgegevens' samenvalt met 'privé/gratis' of 'onbekend'. Dit zijn geen schandalen; het zijn de regels die als eerste een goed alternatief nodig hebben. Markeer ook de regels met status 'beoordelen': vaak zit daar een echte behoefte achter."],
      flow: [["register", "markering", "data"]],
      state: { register: "ok", markering: "warn" },
      highlight: ["markering"],
    },
    {
      id: "kosten",
      title: "Stap 5: tel wat het kost",
      badge: "techniek",
      body: ["Voeg een kolom toe met het maandbedrag per tool, uit de bankafschriften of de creditcardafrekening. Niet geschat. Tel op. Dit getal is de kostenkant van je ROI-case, en het is bijna altijd hoger dan je dacht."],
      flow: [["register", "kosten", "data"]],
      state: { kosten: "ok" },
    },
    {
      id: "van-dijk",
      title: "Van Dijk: twee verwacht, zeven geteld",
      badge: "voorbeeld",
      body: ["Van Dijk Installatie verwachtte twee tools: de zakelijke assistent op kantoor en de AI-functies in de planningssoftware. Het register telde zeven regels. Niemand had iets verkeerd gedaan; niemand had ooit gevraagd wat er mocht."],
      callout: { title: "De twee gemarkeerde regels", body: "Twee monteurs gebruikten een gratis assistent op hun telefoon om storingscodes op te zoeken en om berichten aan klanten te formuleren, met naam en adres erin. Die regels kregen de markering, en de eigenaar wist nu precies waar het beleid over moest gaan." },
      flow: [["team", "register", "data"], ["register", "markering", "data"], ["register", "beleid", "data"]],
      state: { register: "ok", markering: "warn", beleid: "ok" },
      metrics: [
        { id: "verwacht", label: "Verwacht", value: "2 tools" },
        { id: "geteld", label: "Geteld", value: "7 regels" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een collega vertelt dat hij klantmails met naam in een gratis account plakt. Wat doe je op dat moment?"],
      choice: {
        prompt: "Een eerlijk antwoord dat schrikt. Hoe reageer je?",
        options: [
          { id: "noteren", label: "Noteren en de regel markeren, zonder oordeel", correct: true, note: "Noteren, niet oordelen. Het zijn de regels die als eerste een goed alternatief nodig hebben; dat regel je in het beleid, niet in dit gesprek.", flow: [["team", "register", "data"], ["register", "markering", "data"]], state: { register: "ok", markering: "warn" }, highlight: ["register"] },
          { id: "aanspreken", label: "Hem meteen aanspreken, zodat het stopt", correct: false, note: "Als iemand na de amnestie alsnog een reprimande krijgt, is dit de laatste eerlijke inventarisatie die je ooit doet. De lijst klopt dan niet meer.", state: { team: "warn", register: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Zonder register kun je geen beleid, privacy of ROI regelen: je weet dan niet waarover. Amnestie is geen aardigheid maar een voorwaarde voor een eerlijke lijst. Eén regel per tool-en-taak, met accounttype en of er persoonsgegevens in gaan. Het maandbedrag optellen is vijf minuten werk en bijna altijd een verrassing."],
      flow: "all",
      state: { eigenaar: "ok", team: "ok", register: "ok", markering: "warn", kosten: "ok", beleid: "ok" },
    },
  ],
});

/** Module 2 · Doe de volwassenheidsmeting (exercise). */
export const doeDeVolwassenheidsmetingScene = buildScene({
  id: "doe-de-volwassenheidsmeting",
  title: "Doe de volwassenheidsmeting",
  objective: "Twintig vragen in vijf domeinen geven een fase en een zwakste domein; samen worden ze één zin met een actie die binnen een week start.",
  outcomes: [
    "Twintig vragen in vijf domeinen beantwoorden met 0, 1 of 2; een 2 moet je kunnen laten zien.",
    "Uit het totaal je fase halen en uit de verdeling je zwakste domein.",
    "Minstens één ander laten invullen; verschillen zijn informatie.",
    "Een conclusie in één zin met een actie die binnen een week start.",
  ],
  objects: grid(
    [
      { id: "invullers", kind: "team", label: "Drie invullers", sub: "jij plus twee collega's" },
      { id: "vragen", kind: "eval", label: "Twintig vragen", sub: "0, 1 of 2; een 2 laat je zien" },
      { id: "domeinen", kind: "report", label: "Vijf domeinen", sub: "vier vragen per domein" },
      { id: "fase", kind: "decision", label: "Fase", sub: "Mira: adopteren, 19 punten" },
      { id: "conclusie", kind: "document", label: "Conclusiezin", sub: "start binnen een week" },
      { id: "zwakste", kind: "warning", label: "Zwakste domein", sub: "Mira: Meten, met 1" },
    ],
    { perRow: 3, col: 4.8, row: 5.6, stagger: -0.5 },
  ),
  steps: [
    {
      id: "gevoel",
      title: "Twintig vragen in plaats van een gevoel",
      badge: "idee",
      body: ["Je weet ongeveer in welke fase je bedrijf zit. 'Ongeveer' is niet genoeg om een roadmap op te bouwen. Deze meting vervangt het gevoel door twintig vragen in vijf domeinen. Het resultaat is geen rapportcijfer; het is een aanwijzing waar je volgende stap zit."],
      show: ["vragen", "domeinen", "fase", "conclusie"],
    },
    {
      id: "wie",
      title: "Stap 1: bepaal wie invult",
      badge: "techniek",
      body: ["Alleen invullen gaat snel en is onbetrouwbaar; je kent je eigen bedrijf te goed en te slecht tegelijk. Vul het zelf in en laat één collega die veel met AI werkt en één die er weinig mee doet hetzelfde doen. De verschillen zijn interessanter dan de scores. Werk je alleen, doe dan een tweede ronde alsof een kritische vriend meekijkt."],
      flow: [{ from: "invullers", to: "vragen", tone: "request", count: 3 }],
      state: { invullers: "ok" },
    },
    {
      id: "beantwoord",
      title: "Stap 2: beantwoord de twintig vragen",
      badge: "techniek",
      body: ["Per vraag drie antwoorden: 0 is nee, 1 is deels of informeel, 2 is ja, en ik kan het laten zien. Dat laatste is de toets: een document, een meting, een lijst. Vier vragen per domein: gebruik, afspraken, gegevens, mensen, meten."],
      callout: { title: "Waar bijna iedereen te hoog scoort", body: "Bij vraag 6, 9 en 13: kan een collega het beleid navertellen, weten medewerkers welke gegevens wel en niet mogen, is de basisopleiding vastgelegd? 'Ze weten het wel' is een 1, geen 2. Vraag het vandaag aan één collega." },
      flow: [["vragen", "domeinen", "data"]],
      state: { vragen: "busy" },
    },
    {
      id: "fase",
      title: "Stap 3 en 4: fase uit het totaal, zwakte uit de verdeling",
      badge: "techniek",
      body: [
        "Tel op, maximaal 40. 0 tot 10: verkennen. 11 tot 20: adopteren. 21 tot 30: integreren. 31 tot 40: opschalen. Een score op de grens? Kies de lagere fase.",
        "Tel daarna per domein, maximaal 8. Het domein met de laagste score is belangrijker dan je totaal, want daar breekt het als je verder bouwt. Verschillen je invullers meer dan twee punten op een domein, dan is de waarheid meestal het laagste antwoord.",
      ],
      flow: [["domeinen", "fase", "data"], ["domeinen", "zwakste", "data"]],
      state: { vragen: "ok", fase: "ok", zwakste: "warn" },
      highlight: ["zwakste"],
    },
    {
      id: "conclusie",
      title: "Stap 5: de conclusie in één zin",
      badge: "techniek",
      body: ["Format: 'We zitten in fase X met zoveel punten; ons zwakste domein is Y met die score, dus onze eerste stap is Z.' Die zin is het eerste onderdeel van je eindproject en de eerste regel van 'Nu' in je roadmap. Kan de actie niet in één week starten, dan is hij te groot. Maak hem kleiner."],
      flow: [{ from: "fase", to: "conclusie", kind: "arrow", tone: "data" }, { from: "zwakste", to: "conclusie", kind: "arrow", tone: "data" }],
      state: { conclusie: "ok" },
      highlight: ["conclusie"],
    },
    {
      id: "mira",
      title: "Mira: adopteren, zwakste domein Meten",
      badge: "voorbeeld",
      body: ["Mira scoorde 19 punten: hoog op Gebruik, redelijk op Gegevens, laag op Afspraken en Meten. Als solo-ondernemer vond ze beleid eerst overdreven. Het A4-beleid kwam een week later, in een kwartier, vooral als afspraak met zichzelf over wat er met cliëntgegevens gebeurt."],
      callout: { title: "Mira's conclusiezin", body: "'Adopteren, 19 punten; zwakste domein Meten met 1; eerste stap: twee weken bijhouden hoeveel tijd intakeverslagen me kosten, met en zonder assistent.'" },
      flow: [["domeinen", "fase", "data"], ["domeinen", "zwakste", "data"], { from: "zwakste", to: "conclusie", kind: "arrow", tone: "data" }],
      state: { fase: "ok", zwakste: "warn", conclusie: "ok" },
      metrics: [
        { id: "totaal", label: "Totaal", value: "19 van 40" },
        { id: "zwakst", label: "Zwakste domein", value: "Meten, 1 van 8" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een bedrijf scoort 26 punten in totaal, maar 2 op Gegevens. Wat zegt de meting?"],
      choice: {
        prompt: "26 punten, 2 op Gegevens. Welke conclusie klopt?",
        options: [
          { id: "zwakst", label: "Het zwakste domein bepaalt de stap: eerst Gegevens", correct: true, note: "Een bedrijf met 26 punten en 2 op Gegevens is geen integreer-bedrijf; het is een bedrijf met een privacyprobleem dat toevallig goed meet.", state: { zwakste: "warn" }, highlight: ["zwakste"] },
          { id: "integreren", label: "Integreren: 26 valt tussen 21 en 30", correct: false, note: "Het domein met de laagste score is belangrijker dan je totaal, want daar breekt het als je verder bouwt.", state: { fase: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Twintig vragen, vijf domeinen, score 0 tot 2. Een 2 moet je kunnen laten zien. Het totaal geeft je fase; het zwakste domein geeft je volgende stap. Laat minstens één ander invullen; verschillen zijn informatie. De conclusie is één zin met een actie die binnen een week start."],
      flow: "all",
      state: { invullers: "ok", vragen: "ok", fase: "ok", zwakste: "warn", conclusie: "ok" },
    },
  ],
});

/** Module 3 · Schrijf je AI-beleid (exercise). */
export const schrijfJeAiBeleidScene = buildScene({
  id: "schrijf-je-ai-beleid",
  title: "Schrijf je AI-beleid",
  objective: "Het A4-beleid ingevuld met je eigen register, voorbeelden en risiconiveaus, en getest op twee lezers vóór je het deelt.",
  outcomes: [
    "Het sjabloon invullen met het register ernaast; de voorbeelden komen uit wat er echt gebeurt.",
    "Risiconiveaus voor je top-vijf toepassingen, zodat het beleid bruikbaar is in het dagelijks werk.",
    "Testen op twee lezers met drie vragen; onduidelijkheid is een tekstprobleem.",
  ],
  objects: grid(
    [
      { id: "gegevens", kind: "vault", label: "Gegevens", sub: "groen, oranje, rood" },
      { id: "register", kind: "spreadsheet", label: "Register", sub: "elke tool krijgt een status" },
      { id: "risico", kind: "decision", label: "Risiconiveaus", sub: "offertes herschrijven: midden" },
      { id: "herziening", kind: "calendar", label: "Herziening", sub: "twee data per jaar" },
      { id: "beleid", kind: "document", label: "A4-beleid", sub: "vijf onderdelen" },
      { id: "lezers", kind: "team", label: "Twee lezers", sub: "veel en weinig AI" },
      { id: "assistent", kind: "assistant", label: "Assistent", sub: "leest als nieuwe collega" },
    ],
    { perRow: 3, col: 4, row: 8, stagger: 0.5 },
  ),
  steps: [
    {
      id: "twee-stappen",
      title: "Op papier is stap één",
      badge: "idee",
      body: ["Een beleid dat op papier staat is stap één. Dat collega's het begrijpen en ernaar handelen is stap twee, en die wordt het vaakst overgeslagen. Deze oefening doet beide: je vult het sjabloon in met je eigen register erbij, en je test het op twee lezers vóór je het deelt."],
      show: ["register", "beleid", "lezers"],
    },
    {
      id: "invullen",
      title: "Stap 1: vul het sjabloon in met het register ernaast",
      badge: "techniek",
      body: [
        "Werk de vijf onderdelen af. Eigenaar en herzieningsdatum: één naam, twee data per jaar. Tools: elke tool uit het register krijgt een status, goedgekeurd, uitfaseren of beoordelen. Gegevens: groen, oranje, rood. Controle: de kernregel en de grens bij beslissingen over mensen. Risiconiveaus.",
        "Schrijf zoals je praat. 'Alles wat naar een klant gaat, leest een mens' is beter dan 'Output bestemd voor externe communicatie wordt onderworpen aan menselijke verificatie'.",
      ],
      flow: [["register", "beleid", "data"]],
      state: { beleid: "busy" },
    },
    {
      id: "voorbeelden",
      title: "Stap 2: voorbeelden uit je eigen bedrijf",
      badge: "techniek",
      body: ["Per categorie twee voorbeelden die het team herkent. Wat gaat er nu feitelijk in de tools? Dat zijn je oranje voorbeelden. Wat zou er in kúnnen gaan en mag dat nooit? Dat zijn je rode. Groen is het makkelijkst en het minst belangrijk. Test: zou je nieuwste collega dit herkennen? Zo niet, concreter."],
      flow: [["register", "gegevens", "data"], { from: "gegevens", to: "beleid", kind: "dependency", tone: "data" }],
      state: { gegevens: "ok" },
    },
    {
      id: "risico",
      title: "Stap 3: je top-vijf op risiconiveau",
      badge: "voorbeeld",
      body: ["Pak de vijf meest gebruikte regels uit het register en zet per regel laag, midden of hoog, met één woord waarom. Kom je een regel tegen die hoog scoort, dan heb je waarschijnlijk iets gevonden dat nu al gebeurt en niet zou moeten. Noteer het als eerste actie onder het beleid."],
      callout: { title: "Drie regels, drie niveaus", body: "'Offertes herschrijven: midden, gaat naar klant.' 'Storingscodes opzoeken: laag, intern, geen gegevens.' 'Klantbericht met adres opstellen: midden, oranje gegevens, alleen zakelijk account.'" },
      flow: [["register", "risico", "data"], { from: "risico", to: "beleid", kind: "dependency", tone: "data" }],
      state: { risico: "ok", beleid: "ok" },
      highlight: ["risico"],
    },
    {
      id: "leestest",
      title: "Stap 4: de leestest",
      badge: "techniek",
      body: [
        "Geef het A4 aan twee mensen, één die veel met AI werkt en één die er weinig mee doet. Geen toelichting vooraf. Drie vragen: mag je een klantmail met naam in deze tool plakken, en waarom? Je wilt morgen een nieuwe tool proberen: wat doe je? Welke toepassing van jou valt onder midden, en wat betekent dat?",
        "Een assistent kan het concept ook lezen als iemand die vorige week is begonnen, en aanwijzen waar het onduidelijk, te streng of te vaag is.",
      ],
      callout: { title: "Herschrijf de zin, niet de lezer", body: "Als een lezer een vraag niet kan beantwoorden, is dat een tekstprobleem, geen leesprobleem. Let op de collega die weinig met AI doet: diens vragen zijn de vragen die het hele team straks heeft." },
      flow: [{ from: "beleid", to: "lezers", kind: "exchange", tone: "data" }, { from: "beleid", to: "assistent", kind: "exchange", tone: "data" }],
      state: { lezers: "busy", assistent: "ok" },
      highlight: ["lezers"],
    },
    {
      id: "delen",
      title: "Stap 5: pas aan en leg het op de goede plek",
      badge: "techniek",
      body: ["Verwerk wat je hoorde. Zet versie en datum erop. Deel het waar mensen het tegenkomen: het gedeelde kanaal, de onboarding van nieuwe collega's, en ja, de keuken. Zet de herzieningsdata in de agenda van de eigenaar."],
      callout: { title: "Een interne afspraak, geen juridisch document", body: "Voor een klein bedrijf zonder hoog-risicotoepassingen is dit A4 een redelijke werkafspraak. Gebruik je AI bij werving, kredietbeoordeling of beslissingen over toegang tot diensten, dan geldt veel meer en is dit A4 niet genoeg. Win dan advies in." },
      flow: [{ from: "herziening", to: "beleid", kind: "dependency", tone: "event" }],
      state: { lezers: "ok", beleid: "ok", herziening: "ok" },
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een lezer kan niet uit de tekst halen of hij een klantmail met naam in de goedgekeurde tool mag plakken. Wat doe je?"],
      choice: {
        prompt: "De leestest faalt op vraag één. Wat nu?",
        options: [
          { id: "herschrijf", label: "De zin herschrijven en opnieuw laten lezen", correct: true, note: "Als een lezer een vraag niet kan beantwoorden, is dat een tekstprobleem, geen leesprobleem. Herschrijf de zin, niet de lezer.", flow: [{ from: "beleid", to: "lezers", kind: "exchange", tone: "data" }], state: { beleid: "ok", lezers: "ok" }, highlight: ["beleid"] },
          { id: "uitleggen", label: "Het mondeling uitleggen; het beleid staat er toch", correct: false, note: "Twee lezers moeten de drie vragen uit de tekst kunnen beantwoorden, zonder jouw uitleg. Het beleid werkt omdat mensen het kennen, niet omdat het bestaat.", state: { beleid: "error", lezers: "warn" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vul het sjabloon in met het register ernaast; de voorbeelden komen uit wat er echt gebeurt. Risiconiveaus voor je top-vijf toepassingen maken het beleid bruikbaar in het dagelijks werk. Test op twee lezers met drie vragen; onduidelijkheid is een tekstprobleem. Het beleid werkt omdat mensen het kennen, niet omdat het bestaat."],
      flow: "all",
      state: { register: "ok", beleid: "ok", gegevens: "ok", risico: "ok", lezers: "ok", herziening: "ok" },
    },
  ],
});

/** Module 4 · Bewaartermijnen en rechten (read). Educatief, geen juridisch advies. */
export const bewaartermijnenEnRechtenScene = buildScene({
  id: "bewaartermijnen-en-rechten",
  title: "Bewaartermijnen en rechten",
  objective: "Vier plekken waar invoer in een AI-tool achterblijft, wat betrokkenen mogen vragen, en de twaalf vragen die je een leverancier stelt.",
  outcomes: [
    "Op welke vier plekken gegevens in een AI-tool achterblijven, en hoe lang.",
    "Welke rechten klanten en medewerkers hebben, en wat dat betekent voor wat je in een tool zet.",
    "De twaalf vragen die je een leverancier stelt vóór je tekent.",
  ],
  objects: grid(
    [
      { id: "geschiedenis", kind: "chat", label: "Chatgeschiedenis", sub: "zolang je het bewaart" },
      { id: "uploads", kind: "folder", label: "Uploads en geheugen", sub: "twaalf klantprojecten" },
      { id: "training", kind: "ai-model", label: "Training", sub: "alleen als dat aanstaat" },
      { id: "logs", kind: "server", label: "Logs leverancier", sub: "termijn verschilt per tool" },
      { id: "eigenaar", kind: "owner", label: "Jouw bedrijf", sub: "Studio Noord, eigenaar" },
      { id: "klant", kind: "customer", label: "Oud-klant", sub: "vraagt om inzage" },
      { id: "vragen", kind: "eval", label: "Twaalf vragen", sub: "vóór je tekent" },
    ],
    { perRow: 3, col: 4.8, row: 8, stagger: 0.5 },
  ),
  steps: [
    {
      id: "blijft",
      title: "Wat je invoert, blijft staan",
      badge: "idee",
      body: [
        "De meeste mensen denken bij een AI-tool aan het gesprek van nu. Maar wat je invoert, blijft staan: in je chatgeschiedenis, in geüploade bestanden, in het geheugen van de assistent, en in de logs van de leverancier. Als je niet weet waar het staat, kun je het niet vinden, en dus ook niet verwijderen.",
        "Ook deze les is educatief, geen juridisch advies.",
      ],
      show: ["eigenaar", "geschiedenis", "uploads", "logs", "training"],
    },
    {
      id: "jouw-kant",
      title: "Chatgeschiedenis en uploads: onder jouw controle",
      badge: "techniek",
      body: ["Zakelijke omgevingen hebben vaak beheerdersinstellingen voor hoe lang gesprekken bewaard blijven; sommige verwijderen automatisch na een periode. Geüploade bestanden en het geheugen van een assistent blijven staan tot iemand ze weghaalt. Een project waarin een jaar aan klantbriefings zit, is een gegevensverzameling met een bewaartermijn, ook al voelt het niet zo."],
      callout: { title: "Eigen bewaartermijn: korter dan je denkt", body: "De AVG zegt: niet langer dan nodig voor het doel. Een werkafspraak als 'gesprekken met klantgegevens verwijderen we na dertig dagen; projecten met klantmateriaal ruimen we op bij afronding van de opdracht' is concreet, haalbaar en verdedigbaar." },
      flow: [["eigenaar", "geschiedenis", "data"], ["eigenaar", "uploads", "data"]],
      state: { geschiedenis: "ok", uploads: "warn" },
    },
    {
      id: "leverancier",
      title: "Logs en training: via de overeenkomst, en uitzetten",
      badge: "techniek",
      body: [
        "Leveranciers bewaren invoer vaak een beperkte tijd, bijvoorbeeld om misbruik te kunnen onderzoeken, ook als je zelf het gesprek hebt verwijderd. De termijn verschilt per leverancier en per abonnement. Dit hoort in je verwerkersovereenkomst te staan. Staat het er niet, vraag het.",
        "Training is het punt waar het misging bij de gratis accounts in je register. In een zakelijke omgeving kun je het meestal uitzetten of staat het standaard uit. Controleer het, neem het niet aan.",
      ],
      flow: [["eigenaar", "logs", "data"], ["eigenaar", "training", "data"]],
      state: { logs: "warn", training: "warn" },
    },
    {
      id: "rechten",
      title: "Rechten van betrokkenen",
      badge: "techniek",
      body: [
        "Klanten, medewerkers en anderen van wie je gegevens verwerkt, hebben onder de AVG onder meer recht op inzage, rectificatie, verwijdering, beperking, bezwaar en overdraagbaarheid. Als iemand vraagt wat je van hem hebt, moet je het kunnen vinden, ook in de AI-tool. Vraagt iemand verwijdering, dan moet je het kunnen weghalen, ook uit projecten en geheugen.",
        "Hier zit ook de reden dat training uit moet staan. Gegevens die in een model zijn verwerkt, haal je er niet meer uit.",
      ],
      flow: [["klant", "eigenaar", "request"], { from: "eigenaar", to: "uploads", tone: "request" }],
      state: { uploads: "warn", training: "error" },
      highlight: ["klant"],
    },
    {
      id: "twaalf",
      title: "Twaalf vragen vóór je tekent",
      badge: "techniek",
      body: [
        "Verwerkersovereenkomst, opslaglocatie, gebruik voor training, bewaartermijnen, wie kan inzien, sub-verwerkers, verwijderen, exporteren, beveiliging, melding van een datalek, wat er gebeurt als je opzegt, en wat je als beheerder kunt zien. Stel ze vóór je tekent, en opnieuw als je overstapt op een ander abonnement.",
        "Vraag tien verdient toelichting: moet jij een datalek melden bij de Autoriteit Persoonsgegevens, dan geldt in beginsel 72 uur na ontdekking. Dat lukt alleen als je leverancier je snel informeert.",
      ],
      callout: { title: "Eén map per leverancier", body: "Verwerkersovereenkomst, de antwoorden op de twaalf vragen, de datum, en wie het heeft gecontroleerd. Bij de halfjaarlijkse herziening van het A4 loop je de map langs." },
      flow: [{ from: "vragen", to: "logs", kind: "dependency", tone: "data" }],
      state: { vragen: "ok", logs: "ok" },
      highlight: ["vragen"],
    },
    {
      id: "studio-noord",
      title: "Studio Noord: twaalf projecten in de assistent",
      badge: "voorbeeld",
      body: ["Studio Noord had na een jaar twaalf projecten in de assistent, één per klant, met briefings, plattegronden en gespreksnotities. Drie van die klanten waren al een half jaar afgerond. Een oud-klant vroeg welke gegevens de studio nog had. De eigenaar vond de mails en de offertes in het CRM, en pas na een dag ook het project in de assistent."],
      callout: { title: "Wat er sindsdien in het A4 staat", body: "Project opruimen is onderdeel van de opleveringschecklist, en de beheerder controleert elk kwartaal welke projecten nog openstaan. Het antwoord op de vraag over logs stond niet in de verwerkersovereenkomst en kwam per mail. Die mail zit nu in de map." },
      flow: [["klant", "eigenaar", "request"], { from: "eigenaar", to: "uploads", tone: "request" }],
      state: { uploads: "ok", klant: "ok", vragen: "ok" },
      highlight: ["uploads"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Je verwijdert een gesprek met klantgegevens uit je chatgeschiedenis. Is het daarmee overal weg?"],
      choice: {
        prompt: "Gesprek verwijderd. Overal weg?",
        options: [
          { id: "nee", label: "Nee: logs, gedeelde projecten of geheugen kunnen het nog bevatten", correct: true, note: "De leverancier kan logs nog een periode bewaren, en gedeelde projecten of geheugen kunnen de gegevens ook nog bevatten.", state: { geschiedenis: "ok", logs: "warn", uploads: "warn" }, highlight: ["logs", "uploads"] },
          { id: "ja", label: "Ja: weg uit de geschiedenis is weg", correct: false, note: "Invoer blijft op vier plekken. De chatgeschiedenis is er maar één van; logs bij de leverancier beheer je via de overeenkomst.", state: { geschiedenis: "ok", logs: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Invoer blijft op vier plekken: chatgeschiedenis, uploads en geheugen, logs bij de leverancier, en training als dat aanstaat. Betrokkenen hebben rechten op inzage en verwijdering; je moet dus kunnen vinden en weghalen wat je in een tool hebt gezet. Een eigen bewaartermijn is concreet en kort. Twaalf vragen vóór je tekent, antwoorden in één map, jaarlijks nalopen."],
      flow: "all",
      state: { geschiedenis: "ok", uploads: "ok", logs: "ok", training: "warn", vragen: "ok", klant: "ok" },
    },
  ],
});

/** Module 5 · Een leerplan voor je team (exercise). */
export const eenLeerplanVoorJeTeamScene = buildScene({
  id: "een-leerplan-voor-je-team",
  title: "Een leerplan voor je team",
  objective: "Per rol een niveau, toetsbare vaardigheden, een cursus, een vast moment in werktijd en een registratie: de maatregelen die je neemt, op één pagina.",
  outcomes: [
    "Een leerplan als tabel per rol: niveau, vaardigheden, cursus, moment, bewijs.",
    "Drie niveaus, en waarom de meeste mensen bij Gebruiker stoppen.",
    "Leertijd als werktijd, met een vast moment.",
    "Een registratie van wie wat heeft afgerond, als praktische invulling van de AI-geletterdheidsplicht.",
  ],
  objects: grid(
    [
      { id: "basis", kind: "learner", label: "Basis", sub: "acht monteurs, cursus 1" },
      { id: "gebruiker", kind: "employee", label: "Gebruiker", sub: "kantoor, cursus 2 en 8" },
      { id: "bouwer", kind: "owner", label: "Bouwer of eigenaar", sub: "eigenaar, cursus 6 en 9" },
      { id: "planning", kind: "calendar", label: "Planning", sub: "vast uur per week" },
      { id: "cursussen", kind: "doc-stack", label: "Cursussen", sub: "per niveau" },
      { id: "rollen", kind: "team", label: "Rollen", sub: "drie tot vijf" },
      { id: "registratie", kind: "spreadsheet", label: "Registratie", sub: "wie, wat, wanneer, bewijs" },
    ],
    { perRow: 3, col: 4.4, row: 8, stagger: -0.5 },
  ),
  steps: [
    {
      id: "tabel",
      title: "Een tabel, geen catalogus",
      badge: "idee",
      body: ["Een leerplan voor een klein bedrijf is geen opleidingscatalogus. Het is een tabel met rollen, wat iemand in die rol met AI moet kunnen, welke cursus daarbij hoort en wanneer het gebeurt. Het is tegelijk je praktische invulling van de AI-geletterdheidsplicht: de maatregelen die je neemt, per rol op één pagina. Niet omdat een tabel een wettelijke eis is."],
      show: ["rollen", "basis", "gebruiker", "bouwer"],
    },
    {
      id: "niveaus",
      title: "Stap 1 en 2: rollen en niveaus",
      badge: "techniek",
      body: [
        "Niet de functietitels, maar de rollen zoals ze met AI in aanraking komen; bij acht mensen meestal drie tot vijf. Per rol kies je een niveau en schrijf je drie tot vijf toetsbare dingen op.",
        "Basis: weet wat een taalmodel wel en niet is, kent de gegevenscategorieën en de controleregel. Gebruiker: alles van basis, plus een goede briefing schrijven en output controleren. Bouwer of eigenaar: alles van gebruiker, plus de bedrijfscontext onderhouden, de leveranciersvragen stellen, de ROI-meting bijhouden.",
      ],
      flow: [{ from: "rollen", to: "basis", kind: "dependency", tone: "data" }, { from: "basis", to: "gebruiker", kind: "arrow", tone: "data" }, { from: "gebruiker", to: "bouwer", kind: "arrow", tone: "data" }],
      state: { rollen: "ok", gebruiker: "ok" },
      highlight: ["gebruiker"],
    },
    {
      id: "cursussen",
      title: "Stap 3: koppel cursussen en volgorde",
      badge: "techniek",
      body: ["Basis: AI voor ondernemers (cursus 1), plus het eigen A4-beleid lezen. Gebruiker: daarbovenop cursus 2 en één vakcursus die bij de rol past. Bouwer of eigenaar: daarbovenop cursus 6 of 7 voor wie processen inricht, en cursus 9 voor wie het beleid en de roadmap beheert. Ander materiaal mag, als het de vaardigheden dekt. Het leerplan gaat over wat iemand kan, niet over waar hij het leerde."],
      flow: [{ from: "cursussen", to: "basis", kind: "dependency", tone: "data" }, { from: "cursussen", to: "gebruiker", kind: "dependency", tone: "data" }, { from: "cursussen", to: "bouwer", kind: "dependency", tone: "data" }],
      state: { cursussen: "ok" },
    },
    {
      id: "planning",
      title: "Stap 4: plan in werktijd en registreer",
      badge: "techniek",
      body: ["Per rol een maand en een vast moment: een uur per week op een vaste ochtend werkt beter dan 'als het uitkomt'. Leertijd is werktijd. De registratie is simpel: naam, rol, niveau, cursus, datum afgerond, certificaat of toetsresultaat. In de personeelsmap of in één spreadsheet. Zo leg je vast welke maatregelen je hebt genomen."],
      flow: [{ from: "planning", to: "cursussen", kind: "dependency", tone: "event" }, ["cursussen", "registratie", "data"]],
      state: { planning: "ok", registratie: "ok" },
      highlight: ["registratie"],
    },
    {
      id: "toets",
      title: "Stap 5: het toetsmoment",
      badge: "techniek",
      body: ["Een cursus afronden is niet hetzelfde als het kunnen. Basis: de drie leestestvragen bij het A4 goed beantwoorden. Gebruiker: één eigen taak laten zien met briefing, output en controle. Bouwer of eigenaar: één proces of één onderdeel van het beleid dat deze persoon zelf onderhoudt. Het maakt duidelijk dat het om werk gaat, niet om een vinkje."],
      state: { basis: "ok", gebruiker: "ok", bouwer: "ok" },
    },
    {
      id: "van-dijk",
      title: "Van Dijk: een half A4",
      badge: "voorbeeld",
      body: ["Het leerplan van Van Dijk past op een half A4. Niemand doet alles, en daardoor doet iedereen het."],
      callout: { title: "Drie rollen, drie niveaus", body: "Monteurs (acht): Basis, cursus 1 in twee ochtenden in de rustige weken van februari. Kantoormedewerker: Gebruiker, cursus 2 en klantcontact (8), in maart en april. Eigenaar: Bouwer, cursus 6 na de zomer, en cursus 9 nu. Registratie: één tabblad in de personeelsspreadsheet." },
      flow: [["cursussen", "registratie", "data"]],
      state: { basis: "ok", gebruiker: "ok", bouwer: "ok", registratie: "ok" },
      highlight: ["basis"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een monteur zoekt twee keer per week een storingscode op met AI. Welk niveau zet je hem op?"],
      choice: {
        prompt: "Twee keer per week een storingscode. Welk niveau?",
        options: [
          { id: "basis", label: "Basis: daar is hij sneller mee klaar en meer mee geholpen", correct: true, note: "Een monteur die twee keer per week een storingscode opzoekt, heeft aan Basis genoeg. Schrijf per rol niet meer op dan iemand in een kwartaal kan leren.", state: { basis: "ok" }, highlight: ["basis"] },
          { id: "gebruiker", label: "Gebruiker: dat voelt volledig, dan is iedereen gedekt", correct: false, note: "De verleiding is iedereen op Gebruiker te zetten. Te veel vragen is de snelste manier om een leerplan te laten mislukken.", state: { gebruiker: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Een leerplan is een tabel per rol: niveau, vaardigheden, cursus, moment, bewijs. Drie niveaus, en de meeste mensen stoppen bij Gebruiker; dat is goed. Leertijd is werktijd, met een vast moment. De registratie van wie wat heeft afgerond is je praktische invulling van de AI-geletterdheidsplicht."],
      flow: "all",
      state: { rollen: "ok", basis: "ok", gebruiker: "ok", bouwer: "ok", cursussen: "ok", planning: "ok", registratie: "ok" },
    },
  ],
});

/** Module 6 · Reken je eerste use case door (exercise). */
export const rekenJeEersteUseCaseDoorScene = buildScene({
  id: "reken-je-eerste-use-case-door",
  title: "Reken je eerste use case door",
  objective: "Eén use case met nulmeting, zes kostenposten en vijf soorten opbrengst in twee kolommen, zodat het getal over een kwartaal nog verdedigbaar is.",
  outcomes: [
    "Een use case in drie zinnen, een nulmeting, zes kostenposten, vijf opbrengstsoorten, twee kolommen.",
    "Omzet en vermeden kosten herkennen als aannames, ze zo markeren en over een kwartaal meten.",
    "Weten wanneer een case presenteerbaar is: conservatief positief na de eenmalige kosten.",
    "Risico als tekst laten staan; verzonnen euro's maken de case zwakker.",
  ],
  objects: grid(
    [
      { id: "nulmeting", kind: "report", label: "Nulmeting", sub: "drie kwartier per offerte" },
      { id: "usecase", kind: "workflow", label: "Use case", sub: "zes offertes per week" },
      { id: "kosten", kind: "spreadsheet", label: "Zes kostenposten", sub: "eenmalig en structureel apart" },
      { id: "conclusie", kind: "document", label: "Samenvattende zin", sub: "positief vanaf maand drie" },
      { id: "opbrengst", kind: "chunks", label: "Vijf opbrengsten", sub: "conservatief en realistisch" },
      { id: "aannames", kind: "warning", label: "Aannames", sub: "nabellen verhoogt conversie?" },
      { id: "meetdatum", kind: "calendar", label: "Meetdatum", sub: "over een kwartaal" },
    ],
    { perRow: 3, col: 3.6, row: 8, stagger: 0.5 },
  ),
  steps: [
    {
      id: "verdedigbaar",
      title: "Een getal dat je over een kwartaal nog verdedigt",
      badge: "idee",
      body: ["Je rekent je eerste experiment door: één taak, één tool. Niet om een mooi getal te krijgen, maar om een getal te krijgen dat je over een kwartaal nog kunt verdedigen. Op één pagina: de taak, de nulmeting, volledige kosten, opbrengst per soort in een conservatieve en een realistische variant, en een lijst met aannames."],
      show: ["usecase", "nulmeting", "kosten", "opbrengst"],
    },
    {
      id: "nulmeting",
      title: "Stap 1 en 2: use case en nulmeting",
      badge: "techniek",
      body: [
        "Welke taak, wie doet hem, hoe vaak, met welke tool, en wat precies verandert. Kun je de verandering niet in drie zinnen beschrijven, dan is de use case nog niet scherp genoeg om door te rekenen.",
        "Gebruik de cijfers van een week bijhouden: minuten per keer, keren per week, wie. Heb je die niet, schrijf dan een schatting op met het woord 'aanname' ernaast en een datum waarop je hem vervangt door een meting. Noteer ook één kwaliteitsmaat: correcties achteraf, vragen van klanten, herwerk.",
      ],
      flow: [{ from: "nulmeting", to: "usecase", kind: "dependency", tone: "data" }],
      state: { usecase: "ok", nulmeting: "ok" },
    },
    {
      id: "kosten",
      title: "Stap 3: tel de kosten volledig",
      badge: "techniek",
      body: ["Zes posten, elk met een getal of een eerlijk 'nul': licenties per maand, opzetten, leren, controleren, fouten, beheer. Zet eenmalige en structurele kosten apart. Een case die in maand één negatief is en vanaf maand drie positief, is een normale case; dat moet je kunnen laten zien."],
      flow: [{ from: "kosten", to: "usecase", kind: "dependency", tone: "data" }],
      state: { kosten: "ok" },
      highlight: ["kosten"],
    },
    {
      id: "opbrengst",
      title: "Stap 4: vijf soorten opbrengst, twee keer",
      badge: "techniek",
      body: [
        "Tijd: nulmeting min nieuwe tijd, maal frequentie, min controletijd; conservatief de helft, met de bestemming van die tijd in woorden. Omzet: conservatief nul. Vermeden kosten: opgezegde abonnementen zijn een feit, niet-ingehuurde uren een aanname. Kwaliteit: conservatief gelijk. Risico: in woorden, geen bedrag.",
        "Een case die in de conservatieve kolom positief is na de eenmalige kosten, is een case die je kunt presenteren.",
      ],
      callout: { title: "De verleiding zit bij omzet", body: "'Sneller reageren levert vast meer klanten op' is een hypothese, geen opbrengst. Zet hem in de realistische kolom met 'aanname' ernaast, en in de conservatieve kolom als nul. Dat is geen zwakte van de case; het is wat hem geloofwaardig maakt." },
      flow: [["nulmeting", "opbrengst", "data"], ["opbrengst", "aannames", "data"]],
      state: { opbrengst: "ok", aannames: "warn" },
    },
    {
      id: "aannames",
      title: "Stap 5: aannames, meetdatum, één zin",
      badge: "techniek",
      body: ["Elke regel die niet uit een meting komt, staat onderaan: wat je aanneemt, waarom, en hoe je het over een kwartaal meet. Zet de datum van de volgende meting in de agenda van de beleidseigenaar. Sluit af met één zin die de case in gewone taal samenvat, zodat een directie hem zonder toelichting begrijpt."],
      flow: [{ from: "meetdatum", to: "aannames", kind: "dependency", tone: "event" }, { from: "kosten", to: "conclusie", kind: "arrow", tone: "data" }, { from: "opbrengst", to: "conclusie", kind: "arrow", tone: "data" }],
      state: { meetdatum: "ok", conclusie: "ok" },
      highlight: ["conclusie"],
    },
    {
      id: "van-dijk",
      title: "Van Dijk: de offertes doorgerekend",
      badge: "voorbeeld",
      body: ["Nulmeting uit een week bijhouden: zes offertes, drie kwartier per stuk. Met de assistent vanuit het inspectieformulier: twintig minuten, waarvan vijf minuten lezen. Tijdwinst ruim twee uur per week; conservatief één uur. Bestemming: openstaande offertes nabellen, wat voorheen bleef liggen. Conservatief positief vanaf de derde maand."],
      callout: { title: "Feit en aanname, apart", body: "Omzet: conservatief nul; realistisch een aanname dat nabellen de conversie verhoogt, te meten over een kwartaal. Vermeden kosten: de losse transcriptietool opgezegd, een feit. Kwaliteit: twee correcties tegenover gemiddeld vier, te klein om iets te concluderen, dus als voorlopig genoteerd." },
      flow: [["nulmeting", "opbrengst", "data"], ["opbrengst", "aannames", "data"], { from: "opbrengst", to: "conclusie", kind: "arrow", tone: "data" }],
      state: { opbrengst: "ok", aannames: "warn", conclusie: "ok" },
      metrics: [
        { id: "tijd", label: "Per offerte", value: "45 naar 20 minuten" },
        { id: "conservatief", label: "Tijdwinst, conservatief", value: "1 uur per week" },
      ],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["'Sneller reageren levert vast meer klanten op.' Waar zet je dat in je case?"],
      choice: {
        prompt: "Een verwacht omzeteffect. Welke kolom?",
        options: [
          { id: "realistisch", label: "Realistisch, met 'aanname' erbij; conservatief op nul", correct: true, note: "Een hypothese, geen opbrengst. Over een kwartaal weet je het, en dan vervang je de aanname door een meting. Dat maakt de case geloofwaardig.", flow: [["opbrengst", "aannames", "data"]], state: { aannames: "warn", conclusie: "ok" }, highlight: ["aannames"] },
          { id: "beide", label: "In beide kolommen; het is logisch dat het zo werkt", correct: false, note: "Logisch is nog geen meting. Een conservatieve kolom met aannames erin is niet meer conservatief, en de samenvattende zin klopt dan niet.", state: { conclusie: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Drie zinnen, een nulmeting, zes kostenposten, vijf opbrengstsoorten, twee kolommen. Omzet en vermeden kosten zijn meestal aannames; markeer ze zo en meet ze over een kwartaal. Een case die conservatief positief is na de eenmalige kosten, kun je presenteren. Risico blijft tekst. Verzonnen euro's maken de case zwakker, niet sterker."],
      flow: "all",
      state: { usecase: "ok", nulmeting: "ok", kosten: "ok", opbrengst: "ok", aannames: "warn", meetdatum: "ok", conclusie: "ok" },
    },
  ],
});

/** Module 7 · Eindproject: Human Ahead AI Roadmap (project). */
export const eindprojectHumanAheadAiRoadmapScene = buildScene({
  id: "eindproject-human-ahead-ai-roadmap",
  title: "Human Ahead AI Roadmap",
  objective: "Vier onderdelen leveren elk items aan de roadmap; elk item is terug te leiden, Nu heeft hooguit drie, en de samenvatting overleeft drie tests.",
  outcomes: [
    "Vijf onderdelen tot één verhaal maken: meting, beleid, leerplan, ROI-case, roadmap.",
    "Elk roadmap-item terugleiden naar één van de vier andere onderdelen.",
    "Een samenvatting van twee pagina's die een MT zonder toelichting begrijpt.",
    "Drie tests: maandag beginnen, een buitenstaander laten lezen, over een kwartaal opnieuw meten.",
  ],
  objects: grid(
    [
      { id: "meting", kind: "eval", label: "Meting", sub: "adopteren, zwakste domein Meten" },
      { id: "beleid", kind: "document", label: "Beleid", sub: "A4 met risiconiveaus" },
      { id: "leerplan", kind: "learner", label: "Leerplan", sub: "basis in november" },
      { id: "roi", kind: "spreadsheet", label: "ROI-case", sub: "voorstel: drie naar één uur" },
      { id: "roadmap", kind: "workflow", label: "Roadmap", sub: "Nu: hooguit drie items" },
      { id: "samenvatting", kind: "summary", label: "Samenvatting", sub: "twee pagina's" },
      { id: "overleg", kind: "meeting", label: "Teamoverleg", sub: "twintig minuten, Studio Noord" },
    ],
    { perRow: 3, col: 4, row: 7.6, stagger: 0 },
  ),
  steps: [
    {
      id: "een-verhaal",
      title: "Vijf onderdelen, één verhaal",
      badge: "idee",
      body: ["Je hebt in zeven modules vijf dingen gemaakt. Nu voeg je ze samen tot één document dat je aan je MT kunt geven, aan je bank, aan een nieuwe collega, of aan jezelf over een jaar. Geen nieuw werk; wel het werk om er één verhaal van te maken dat klopt, van voor naar achter. Elk onderdeel levert items aan de roadmap."],
      show: ["meting", "beleid", "leerplan", "roi", "roadmap"],
    },
    {
      id: "meting-beleid",
      title: "Meting en beleid: controleer en dateer",
      badge: "techniek",
      body: [
        "De meting: controleer of de conclusiezin nog klopt; vaak is het zwakste domein inmiddels verschoven, en dan noteer je dat als voortgang. Zet de datum erbij en die van de volgende meting, een kwartaal verder.",
        "Het beleid: de versie na de leestest. Elke tool met een status, groen, oranje en rood met eigen voorbeelden, je top-vijf op risiconiveau, en de bewaartermijn-afspraak onder gegevensomgang.",
      ],
      flow: [{ from: "meting", to: "roadmap", kind: "dependency", tone: "data" }, { from: "beleid", to: "roadmap", kind: "dependency", tone: "data" }],
      state: { meting: "ok", beleid: "ok" },
    },
    {
      id: "leerplan-roi",
      title: "Leerplan en ROI-case: koppel aan de roadmap",
      badge: "techniek",
      body: [
        "Het leerplan: elke rol uit het register staat erin, en de planning past bij de roadmap. De basis voor iedereen hoort bij Nu of vroeg in Volgende; de verdieping per rol volgt. Noemt het leerplan maanden die niet in de roadmap terugkomen, pas één van beide aan.",
        "De ROI-case: de conservatieve kolom voorop. Is hij positief na de eenmalige kosten? Zo niet, zeg het eerlijk en wat je daarom besluit.",
      ],
      flow: [{ from: "leerplan", to: "roadmap", kind: "dependency", tone: "data" }, { from: "roi", to: "roadmap", kind: "dependency", tone: "data" }],
      state: { leerplan: "ok", roi: "ok" },
    },
    {
      id: "consistentie",
      title: "De roadmap: waar komt elk item vandaan?",
      badge: "techniek",
      body: [
        "Uit de meting (zwakste domein): Nu. Uit het beleid (hoog-risico-regel, tool uitfaseren): Nu of vroeg in Volgende. Uit het leerplan: basis in Nu, verdieping in Volgende. Uit de ROI-case: Volgende, met de voorwaarde dat de eerste case conservatief positief is. Komt het nergens vandaan? Dan is het een wens. Naar Later, of eruit.",
        "Controleer ook de andere richting: staat elke actie die de vier onderdelen beloven, ergens in de roadmap?",
      ],
      state: { roadmap: "busy" },
      highlight: ["roadmap"],
    },
    {
      id: "samenvatting",
      title: "Twee pagina's bovenop",
      badge: "techniek",
      body: ["Schrijf dan de samenvatting van twee pagina's: fase en zwakste domein, de kernregel van het beleid, wie wat leert, wat de eerste use case oplevert in de conservatieve variant, en de drie items van Nu met naam en datum. Dat is wat je presenteert; de rest is er voor wie doorvraagt."],
      flow: [{ from: "roadmap", to: "samenvatting", kind: "arrow", tone: "data" }],
      state: { roadmap: "ok", samenvatting: "ok" },
    },
    {
      id: "studio-noord",
      title: "Drie tests, en Studio Noord presenteert",
      badge: "voorbeeld",
      body: [
        "De maandagtest: begin maandag met het eerste item van Nu; loop je binnen een uur vast, dan hoort het in Volgende. De nieuwe-collega-test: laat iemand die er niet bij was de samenvatting lezen en vertellen wat jullie de komende dertig dagen doen. De kwartaaltest: de twintig vragen opnieuw, Nu afvinken, Later opruimen.",
        "Studio Noord presenteerde de roadmap in een teamoverleg van twintig minuten, met de samenvatting op tafel en de vijf onderdelen als bijlage.",
      ],
      callout: { title: "Waarom de workflow in Later stond", body: "Eén teamlid vroeg waarom de workflow voor websiteaanvragen in Later stond terwijl iedereen hem wilde. Het antwoord stond in de meting: het proces was nog niet gestandaardiseerd. Dat was het moment waarop de roadmap een afspraak werd in plaats van een document." },
      flow: [["samenvatting", "overleg", "data"]],
      state: { overleg: "ok", samenvatting: "ok" },
      highlight: ["overleg"],
    },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Na het koppelen van alle onderdelen staan er vijf items bij Nu. Wat doe je?"],
      choice: {
        prompt: "Nu heeft vijf items. Wat nu?",
        options: [
          { id: "terug", label: "Terug naar leerplan of ROI-case en daar iets naar later schuiven", correct: true, note: "Je hebt niet te weinig ruimte; je hebt te veel beloofd in de eerdere onderdelen. De roadmap wint; de onderdelen passen zich aan.", state: { roadmap: "ok", leerplan: "warn", roi: "warn" }, highlight: ["leerplan", "roi"] },
          { id: "uitbreiden", label: "Nu ruimer maken: alle vijf zijn belangrijk", correct: false, note: "Nu heeft maximaal drie items met naam, datum en zichtbaar resultaat. Meer is geen roadmap maar een wensenlijst.", state: { roadmap: "error" } },
        ],
      },
    },
    {
      id: "samen",
      title: "Samengevat",
      badge: "samenvatting",
      body: ["Vijf onderdelen, één verhaal: meting, beleid, leerplan, ROI-case, roadmap. Elk roadmap-item is terug te leiden naar één van de vier andere. De samenvatting van twee pagina's is wat je presenteert; de rest is voor wie doorvraagt. Drie tests: maandag beginnen, een buitenstaander laten lezen, over een kwartaal opnieuw meten. Als Nu te vol is, heb je elders te veel beloofd. De roadmap wint."],
      flow: "all",
      state: { meting: "ok", beleid: "ok", leerplan: "ok", roi: "ok", roadmap: "ok", samenvatting: "ok", overleg: "ok" },
    },
  ],
});
