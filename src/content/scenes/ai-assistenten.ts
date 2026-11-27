import { buildScene } from "./patterns";

/** Scènes voor cursus 02 · Werken met ChatGPT, Claude & AI-assistenten (modules zonder eigen scène). */

export const drieManierenContextScene = buildScene({
  id: "drie-manieren-context",
  title: "Bijlage, projectkennis, gespreksstatus",
  outcomes: ["De drie manieren om context in het venster te krijgen.", "Eén regel die bepaalt welke je wanneer gebruikt: hoe lang geldt het?", "Hoe je een lang gesprek overdraagt zonder iets te verliezen."],
  objects: [
    { id: "bijlage", kind: "document", label: "Bijlage", sub: "geldt voor deze taak", about: "Materiaal voor één taak, zoals de mail van vandaag; na het gesprek is het weg." },
    { id: "project", kind: "knowledge-base", label: "Projectkennis", sub: "geldt altijd", about: "Vaste kennis die in elk gesprek van het project klaarstaat, zoals je toonprofiel." },
    { id: "status", kind: "summary", label: "Gespreksstatus", sub: "geldt vanaf nu", about: "Een korte stand van zaken uit een lang gesprek, om mee te nemen naar een nieuw gesprek." },
    { id: "venster", kind: "context-window", label: "Contextvenster", sub: "wat het model ziet", about: "Alles wat het model op dit moment kan zien; wat er niet in staat, bestaat voor het model niet." },
    { id: "model", kind: "ai-model", label: "Taalmodel", about: "Het taalmodel dat antwoordt op basis van wat in het venster staat." },
  ],
  perRow: 3,
  steps: [
    { id: "venster", title: "Alles moet in het venster", badge: "idee", example: { kind: "table", title: "Drie stukken context, drie manieren", at: "venster", head: ["Wat", "Hoe het in het venster komt", "Hoe lang"], rows: [["De klachtmail van vandaag", "bijlage", "deze taak"], ["Het toonprofiel van het bedrijf", "projectkennis", "altijd"], ["Wat jullie gisteren besloten", "gespreksstatus", "vanaf nu"]], takeaway: "Hoe lang iets geldt, bepaalt hoe het in het venster komt." }, body: ["Het model ziet alleen wat in het contextvenster staat. Context komt daar op drie manieren in, elk met een eigen houdbaarheid."], show: ["venster", "model"], flow: [["venster", "model", "data"]] },
    { id: "bijlage", title: "Bijlage: geldt voor de taak", badge: "techniek", example: { kind: "chat", title: "De mail van vandaag gaat als bijlage mee", at: "bijlage", messages: [{ who: "Jij", role: "user", text: "In de bijlage de klachtmail van mevrouw De Boer. Schrijf een antwoord van hooguit 120 woorden." }, { who: "Assistent", role: "ai", text: "Beste mevrouw De Boer, dank voor uw mail over de late levering. U heeft gelijk dat we u eerder hadden moeten bellen." }], takeaway: "De mail is nodig voor deze ene taak. Morgen hoeft het model hem niet meer te kennen." }, body: ["Het materiaal van vandaag: de mail die beantwoord moet worden, het rapport dat je wilt samenvatten. Je voegt het toe aan dit gesprek, en daarna is het weg. Twijfel? Bijlage."], flow: [["bijlage", "venster", "data"]], state: { bijlage: "ok" } },
    { id: "project", title: "Projectkennis: geldt altijd", badge: "techniek", example: { kind: "doc", title: "Eén keer geschreven, in elk gesprek geldig", at: "project", name: "Projectkennis: toonprofiel.md", lines: ["We schrijven met u, behalve op social media", "Korte zinnen, geen vakjargon", "We beloven nooit een datum die de planning niet bevestigde", "Afsluiting: met vriendelijke groet, en de naam van wie schrijft"], takeaway: "Geen archief en geen klantgegevens: alleen wat je bewust voor elk gesprek klaarzet." }, body: ["Bedrijfscontext, toonvoorbeelden, sjablonen. Dit staat in elk gesprek binnen het project klaar. Alleen wat je bewust hebt geschreven of geselecteerd: geen archief, geen klantgegevens."], flow: [["project", "venster", "data"]], state: { project: "ok" } },
    { id: "status", title: "Gespreksstatus: geldt vanaf nu", badge: "techniek", example: { kind: "doc", title: "De status van een lang gesprek over de nieuwsbrief", at: "status", name: "Gespreksstatus", lines: ["Besloten: de nieuwsbrief verschijnt elke eerste dinsdag van de maand", "Open: wie het voorwoord schrijft", "Afgekeurd: een winactie, te veel werk voor wat het oplevert", "Volgende stap: concept van nummer 1 vóór vrijdag"], highlight: [2], takeaway: "Door het kopje Afgekeurd stelt het nieuwe gesprek de winactie niet opnieuw voor." }, body: ["Een lang gesprek wordt vaag. Vraag de status op met vier kopjes (besloten, open, afgekeurd, volgende stap) en neem die mee naar een nieuw gesprek. Het kopje Afgekeurd voorkomt herhaling."], flow: [["status", "venster", "data"]], state: { status: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "Het toonprofiel dat je net hebt geschreven", name: "toonprofiel.md", lines: ["We schrijven met u, behalve op social media", "Korte zinnen, geen vakjargon", "Geen uitroeptekens in mails aan klanten"] },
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
    { id: "tekst", kind: "document", label: "Brontekst", sub: "wat erin gaat", about: "De tekst waar je mee begint: een mail, verslag of contract dat bewerkt moet worden." },
    { id: "herschrijven", kind: "assistant", label: "Herschrijven", sub: "wat blijft behouden?", about: "Het patroon waarin een tekst een andere vorm krijgt en vaste delen letterlijk blijven." },
    { id: "samenvatten", kind: "summary", label: "Samenvatten", sub: "welke beslissing volgt?", about: "Het patroon dat een lange tekst inkort voor iemand die er iets mee moet beslissen." },
    { id: "analyseren", kind: "classifier", label: "Analyseren", sub: "met welk kader?", about: "Het patroon dat een tekst toetst aan een kader dat jij meegeeft." },
    { id: "resultaat", kind: "output", label: "Resultaat", sub: "controleerbaar met een getal", about: "Wat het model teruggeeft; met een getal in de vorm kun je het snel nakijken." },
  ],
  perRow: 5,
  steps: [
    { id: "patroon", title: "Een patroon is een vaste set informatie", badge: "idee", example: { kind: "table", title: "Drie patronen, elk met een vaste set informatie", at: "herschrijven", head: ["Patroon", "Vaste informatie"], rows: [["Herschrijven", "brontekst, doel, wat behouden blijft"], ["Samenvatten", "brontekst, lezer, de beslissing die volgt"], ["Analyseren", "brontekst, kader, vorm van de uitkomst"]], takeaway: "Ken je het patroon, dan weet je welke informatie je niet mag vergeten." }, body: ["Herschrijven heeft altijd een brontekst, een doel en iets dat behouden moet blijven. Wie het patroon kent, vergeet die drie niet. Drie patronen gebruik je dagelijks."], show: ["tekst", "herschrijven", "samenvatten", "analyseren"] },
    { id: "herschrijven", title: "Herschrijven: zeg wat behouden blijft", badge: "techniek", example: { kind: "compare", title: "Dezelfde herschrijfopdracht, zwak en sterk", at: "herschrijven", a: { label: "Zwak", tone: "weak", lines: ["Maak deze mail aan de klant korter."] }, b: { label: "Sterk", tone: "strong", lines: ["Maak deze mail korter, hooguit 80 woorden.", "De prijsafspraak van € 1.250 en de datum 12 december blijven letterlijk staan."] }, takeaway: "De sterke versie zegt wat niet mag veranderen. Juist dat laten mensen weg." }, body: ["\"Maak dit korter\" is zwak. \"Maak dit korter, de prijsafspraak en de datum blijven letterlijk staan\" is sterk. Het stuk informatie dat mensen weglaten, maakt de opdracht zwak."], flow: [["tekst", "herschrijven", "data"], ["herschrijven", "resultaat", "response"]], state: { herschrijven: "ok" } },
    { id: "samenvatten", title: "Samenvatten: zeg welke beslissing eruit volgt", badge: "techniek", example: { kind: "doc", title: "Een samenvatting met een kompas", at: "samenvatten", name: "Prompt", lines: ["Vat dit verslag van het kennismakingsgesprek samen.", "Lezer: de eigenaar, die morgen beslist of we dit project aannemen.", "Vorm: hooguit vijf regels, met de risico's apart.", "Sluit af met wat de eigenaar nog moet weten voordat hij beslist."], highlight: [1], takeaway: "De tweede regel zegt welke beslissing volgt. Daardoor weet het model wat erin moet." }, body: ["\"Vat samen\" middelt uit. \"Vat samen voor de eigenaar die morgen beslist of we dit project aannemen\" geeft het model een kompas."], flow: [["tekst", "samenvatten", "data"], ["samenvatten", "resultaat", "response"]], state: { samenvatten: "ok" } },
    { id: "analyseren", title: "Analyseren: zeg met welk kader je kijkt", badge: "techniek", example: { kind: "chat", title: "Analyseren met een kader van drie punten", at: "analyseren", messages: [{ who: "Jij", role: "user", text: "Beoordeel dit huurcontract op betaaltermijn, aansprakelijkheid en opzegging. Citeer per punt de zin." }, { who: "Assistent", role: "ai", text: "Betaaltermijn: 'binnen 14 dagen na factuurdatum'. Aansprakelijkheid: geen maximum genoemd. Opzegging: 'drie maanden voor einde looptijd'.", mark: "warn", note: "Het kader laat ook zien wat ontbreekt." }], takeaway: "Elk punt uit het kader krijgt een antwoord met een citaat. Dat kun je nakijken." }, body: ["\"Wat vind je hiervan\" levert een mening. \"Beoordeel dit contract op betaaltermijn, aansprakelijkheid en opzegging\" levert een analyse."], flow: [["tekst", "analyseren", "data"], ["analyseren", "resultaat", "response"]], state: { analyseren: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "De offerte die je wilt laten nakijken", at: "tekst", name: "offerte-2026-118.pdf", lines: ["Drukkerij Vos, offerte 2026-118", "500 flyers A5, dubbelzijdig, € 185", "Levertijd: in overleg", "Geldig tot 31 december"] },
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
    { id: "briefing", kind: "prompt", label: "Briefing", about: "Jouw opdracht aan het model: doel, lezer, materiaal en vorm." },
    { id: "model", kind: "ai-model", label: "Model", about: "Het taalmodel dat het concept schrijft en het daarna gericht verbetert." },
    { id: "concept", kind: "output", label: "Concept", sub: "een zeven is de bedoeling", about: "De eerste versie, bedoeld als grondstof om op door te werken." },
    { id: "jij", kind: "owner", label: "Jij", sub: "lezer één", about: "De eerste lezer: jij zegt wat je zou veranderen voordat het verstuurd wordt." },
    { id: "kritiek", kind: "classifier", label: "Kritiek", sub: "lezer twee: het model", about: "De tweede lezer: het model, dat vanuit één perspectief drie punten noemt zonder complimenten." },
    { id: "eind", kind: "approval", label: "Eindversie", sub: "gecontroleerd", about: "De versie die na de controle op cijfers, namen en beloftes naar buiten mag." },
  ],
  perRow: 3,
  steps: [
    { id: "concept", title: "Ronde 1: het concept", badge: "idee", example: { kind: "doc", title: "Het eerste concept van een mail over vertraging", at: "concept", name: "Concept 1", lines: ["Beste meneer Bakker,", "Helaas moeten wij u meedelen dat de levering van uw keuken vertraging heeft opgelopen.", "Dit komt door omstandigheden bij onze leverancier.", "Wij doen er alles aan om dit zo snel mogelijk op te lossen.", "Met vriendelijke groet,"], takeaway: "Netjes en bruikbaar, maar nog vaag. Precies wat je van ronde één mag verwachten." }, body: ["Je briefing, uitgevoerd. Verwacht een zeven. Een zeven is goed: het is grondstof. Lees het één keer, zonder meteen te corrigeren."], flow: [["briefing", "model"], ["model", "concept", "response"]], state: { concept: "warn" } },
    { id: "kritiek", title: "Ronde 2: kritiek, van twee lezers", badge: "techniek", example: { kind: "chat", title: "De kritiekronde van het model", at: "kritiek", messages: [{ who: "Jij", role: "user", text: "Lees dit als de klant die al twee weken wacht. Drie punten, geen complimenten, citeer de zin." }, { who: "Model", role: "ai", text: "1. 'vertraging opgelopen': er staat geen nieuwe datum. 2. 'omstandigheden': klinkt als een uitvlucht. 3. Er staat nergens sorry." }], takeaway: "Een perspectief en een vaste vorm maken de kritiek bruikbaar in plaats van beleefd." }, body: ["Eerst jij: wat zou je veranderen voordat je dit verstuurt? Twee of drie punten, met de zin waar het om gaat. Dan het model, met het kritiekpatroon: een perspectief, drie punten, geen complimenten, citaten. Dit is de ronde die het vaakst wordt overgeslagen."], flow: [["concept", "jij", "response"], ["concept", "kritiek", "data"]], state: { jij: "busy", kritiek: "busy" } },
    { id: "verbeteren", title: "Ronde 3: gericht verbeteren", badge: "techniek", example: { kind: "table", title: "Beide lijsten naast elkaar", at: "concept", head: ["Punt", "Jij", "Model", "Wat je doet"], rows: [["Geen nieuwe datum", "ja", "ja", "aanpassen"], ["'omstandigheden' is vaag", "ja", "ja", "aanpassen"], ["Geen excuus", "nee", "ja", "jij beoordeelt"], ["Te formeel voor deze klant", "ja", "nee", "aanpassen"]], takeaway: "Wat jullie allebei zien, gaat eruit. Wat alleen het model ziet, weeg jij." }, body: ["Leg beide lijsten naast elkaar. Wat jullie allebei zien, moet anders. Wat alleen het model ziet, beoordeel je. Doorvragen in hetzelfde gesprek; opnieuw beginnen alleen als het concept het verkeerde probleem oplost."], flow: [["jij", "model"], ["kritiek", "model", "data"], ["model", "concept", "response"]], state: { concept: "ok", jij: "idle", kritiek: "idle" } },
    { id: "controleren", title: "Ronde 4: controleren", badge: "techniek", example: { kind: "list", title: "De laatste blik voordat de mail weggaat", at: "eind", items: [{ text: "Cijfers: nieuwe leverdatum 14 januari, klopt met de planning", state: "ok" }, { text: "Namen: meneer Bakker, goed gespeld", state: "ok" }, { text: "Beloftes: er staat 'gegarandeerd', kunnen we dat waarmaken?", state: "warn" }, { text: "Niet-lijst: geen schuld bij de leverancier gelegd", state: "ok" }], takeaway: "Een vaste lijst vangt de belofte die je op gevoel had laten staan." }, body: ["De laatste blik op cijfers, namen, beloftes en de niet-lijst. Stopregel: na ronde vier, of eerder als de kritiek alleen nog over stijl gaat. Nooit meer dan twee lussen."], flow: [["concept", "eind", "ok"]], state: { eind: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "De vraag van de klant en het concept", at: "concept", name: "Klantvraag en concept", lines: ["Vraag: kan de keuken een week later komen? Wij zijn dan op vakantie.", "Concept: Beste meneer Bakker, excuses voor de vertraging.", "Concept: de nieuwe leverdatum is 14 januari. We doen er alles aan om die te halen."] },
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
    { id: "instructie", kind: "prompt", label: "Systeeminstructie", sub: "altijd, verandert zelden", about: "De vaste tekst die bij elk gesprek onzichtbaar vooraan staat: rol, toon en grenzen." },
    { id: "kennis", kind: "knowledge-base", label: "Kennis", sub: "raadplegen", about: "De bestanden die de assistent kan raadplegen, zoals prijsblad en sjablonen." },
    { id: "gesprek", kind: "chat", label: "Gesprek", sub: "de taak van vandaag", about: "De vraag en het materiaal van vandaag; verdwijnt als het gesprek klaar is." },
    { id: "assistent", kind: "assistant", label: "Bedrijfsassistent", about: "De herbruikbare assistent voor één soort werk, hier het schrijven van offertes." },
    { id: "fout", kind: "warning", label: "Terugkerende fout", sub: "wordt één regel", about: "Een fout die steeds terugkomt; die los je één keer op met een regel in de instructie." },
  ],
  perRow: 3,
  steps: [
    { id: "chat", title: "Een losse chat heeft één laag", badge: "probleem", example: { kind: "chat", title: "Elke ochtend dezelfde uitleg", at: "gesprek", messages: [{ who: "Jij", role: "user", text: "Je schrijft offertes voor ons schildersbedrijf. We schrijven met u. Hieronder de prijzen." }, { who: "Assistent", role: "ai", text: "Begrepen. Voor welke klus schrijf ik vandaag een offerte?" }, { who: "Jij", role: "user", text: "Je schrijft offertes voor ons schildersbedrijf. We schrijven met u. Hieronder de prijzen.", note: "De volgende dag, in een nieuwe chat." }], takeaway: "In een losse chat staat alles in het gesprek. Morgen begin je weer bij nul." }, body: ["Alles wat het model moet weten staat in het gesprek, en verdwijnt als het voorbij is. Morgen begin je opnieuw. Een herbruikbare assistent heeft drie lagen; de namen verschillen per tool, de indeling niet."], show: ["gesprek", "assistent"], flow: [["gesprek", "assistent"]] },
    { id: "instructie", title: "Laag 1: de systeeminstructie", badge: "techniek", example: { kind: "doc", title: "De systeeminstructie van de offerte-assistent", at: "instructie", name: "Systeeminstructie", lines: ["Identiteit: je schrijft offertes voor Schildersbedrijf Mulder.", "Werkwijze: vraag eerst naar oppervlak, ondergrond en gewenste planning.", "Bedrijfscontext: particulieren en VvE's in Utrecht en omgeving.", "Toon: u-vorm, korte zinnen, geen vakjargon.", "Kwaliteitslijst: controleer elk bedrag tegen het prijsblad."], takeaway: "Vier delen die bij elk gesprek vooraan staan, zonder dat jij ze opnieuw typt." }, body: ["Tekst die bij elk gesprek onzichtbaar vooraan staat: wie het model is in deze rol, voor wie, hoe het klinkt, wat het nooit doet, waarop het zichzelf controleert. Vier delen: identiteit en werkwijze, bedrijfscontext, toonprofiel, kwaliteitslijst."], flow: [["instructie", "assistent", "data"]], state: { instructie: "ok" } },
    { id: "kennis", title: "Laag 2: kennis", badge: "techniek", example: { kind: "list", title: "Wat er in de kennislaag staat", at: "kennis", items: [{ text: "prijsblad-2026.pdf", note: "Eén pagina: prijzen per m² en per uur." }, { text: "offertesjabloon.docx" }, { text: "toonvoorbeelden.md", note: "Drie offertes die goed vielen bij klanten." }, { text: "bedrijf.md", note: "Wie we zijn, werkgebied, garanties." }], takeaway: "Vier korte bestanden met een duidelijke naam, geen map met tien jaar offertes." }, body: ["Bestanden die het model kan raadplegen: bedrijfscontext, toonvoorbeelden, sjablonen, prijsopbouw. Het zoekt erin wat relevant is; daarom werken korte, goed gestructureerde bestanden beter dan één groot archief."], flow: [["kennis", "assistent", "data"]], state: { kennis: "ok" } },
    { id: "fout", title: "Elke terugkerende fout wordt één regel", badge: "voorbeeld", example: { kind: "compare", title: "Een verzonnen prijs, twee manieren om ermee om te gaan", at: "fout", a: { label: "Elke keer corrigeren", tone: "weak", lines: ["Concept: 'Houtrot herstellen: € 65 per meter'", "Jij: 'Die prijs bestaat niet, haal hem weg.'", "Volgende week: dezelfde fout"] }, b: { label: "Eén regel erbij", tone: "strong", lines: ["Kwaliteitslijst: Noem alleen prijzen uit het prijsblad; anders: op aanvraag.", "Concept: 'Houtrot herstellen: op aanvraag'"] }, takeaway: "Eén regel in de instructie vervangt elke volgende correctie." }, body: ["Het concept noemt weer een prijs die niet bestaat? Eén regel in de kwaliteitslijst: \"Noem alleen prijzen uit het prijsblad; anders: op aanvraag.\" Zo wordt de assistent beter zonder dat jij elke keer corrigeert."], flow: [{ from: "assistent", to: "fout", tone: "error", kind: "arrow" }, ["fout", "instructie", "data"]], state: { fout: "warn", instructie: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "Het voorbeeld voor het antwoord van vandaag", name: "offerte-van-den-berg.pdf", lines: ["Offerte voor familie Van den Berg: buitenschilderwerk, kozijnen en deuren", "Gebruik vandaag: als voorbeeld voor een vergelijkbare klus in dezelfde straat"] },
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
    { id: "invoer", kind: "document", label: "Invoer", sub: "briefing en materiaal", about: "Wat het model krijgt: je briefing en het materiaal waar het mee werkt." },
    { id: "vooraf", kind: "guardrail", label: "Vooraf", sub: "goedkoopste controle", about: "De controle op de invoer voordat het model begint; vangt fouten het goedkoopst." },
    { id: "model", kind: "ai-model", label: "Model", about: "Het taalmodel dat van de invoer een concept maakt." },
    { id: "tussen", kind: "employee", label: "Tussen", sub: "de kritiekronde", about: "Het moment waarop jij het concept leest en de inhoudelijke keuzes maakt." },
    { id: "achteraf", kind: "approval", label: "Achteraf", sub: "slijt het snelst", about: "De laatste controle voordat iets naar buiten gaat, en die het snelst een stempel wordt." },
    { id: "uit", kind: "email", label: "Naar buiten", about: "Wat je bedrijf verlaat: de mail, offerte of post die de klant ziet." },
  ],
  perRow: 3,
  steps: [
    { id: "keten", title: "Controle kan op drie plekken zitten", badge: "idee", example: { kind: "table", title: "Drie plekken voor controle in één offertemail", at: "tussen", head: ["Plek", "Wat je controleert", "Bij een offertemail"], rows: [["Vooraf", "wat erin gaat", "het juiste prijsblad, geen privégegevens"], ["Tussen", "het concept", "beantwoordt het de vraag van de klant?"], ["Achteraf", "wat naar buiten gaat", "bedrag, naam en datum"]], takeaway: "Elke plek vangt een ander soort fout." }, body: ["Vooraf controleer je wat erin gaat, tussen controleer je het concept, achteraf controleer je wat naar buiten gaat. Niet elke taak heeft alle drie nodig."], show: ["invoer", "vooraf", "model", "tussen", "achteraf", "uit"] },
    { id: "vooraf", title: "Vooraf: de goedkoopste controle", badge: "techniek", example: { kind: "list", title: "De controle voordat het model begint", at: "vooraf", items: [{ text: "Briefing compleet: klant, klus, gewenste datum", state: "ok" }, { text: "Materiaal juist: het prijsblad van dit jaar, niet van vorig jaar", state: "warn", note: "Hier zat de fout." }, { text: "Gevoelige gegevens weggelaten: geen BSN of bankgegevens", state: "ok" }], takeaway: "Het oude prijsblad wordt hier gevangen, voordat het in tien offertes terechtkomt." }, body: ["Is de briefing compleet, is het materiaal juist, zijn gevoelige gegevens weggelaten? Een fout die hier wordt gevangen, hoeft nergens anders meer gevangen te worden."], flow: [["invoer", "vooraf", "data"], ["vooraf", "model", "data"]], state: { vooraf: "ok" } },
    { id: "tussen", title: "Tussen: de inhoudelijke keuzes", badge: "techniek", example: { kind: "chat", title: "Een inhoudelijke keuze in het concept", at: "tussen", messages: [{ who: "Jij", role: "user", text: "Het concept gaat over de prijs, maar de klant vroeg vooral naar de planning. Begin met de datum." }, { who: "Model", role: "ai", text: "Aangepast: de eerste alinea noemt nu de startdatum van 3 februari. De prijs volgt daarna." }], takeaway: "Hier beslis jij waar de mail over gaat, niet waar de komma's staan." }, body: ["Het concept lezen vóór er verbeterd wordt: jij en het model. Hier maak je de keuzes die ertoe doen."], flow: [["model", "tussen", "response"]], state: { tussen: "ok" } },
    { id: "achteraf", title: "Achteraf: de blik die slijt", badge: "probleem", example: { kind: "compare", title: "Controle achteraf: een stempel of een echte blik", at: "achteraf", a: { label: "Op gevoel", tone: "weak", lines: ["Even doorlezen, ziet er goed uit", "Versturen"] }, b: { label: "Met vier middelen", tone: "strong", lines: ["Een lijst: bedrag, naam, datum, belofte", "Het model wijst de zinnen met cijfers aan", "Elke tiende mail lees je helemaal", "Je controleert na de lunch, niet direct na het maken"] }, takeaway: "Elk middel geeft je blik iets om op te letten, zodat hij niet slijt." }, body: ["Cijfers, namen, beloftes, de niet-lijst. De controle die iedereen kent, en die het snelst een stempelautomaat wordt. Vier middelen: een lijst in plaats van gevoel, het model laten aanwijzen waar je kijkt, een vaste steekproef, afstand tussen maken en controleren."], flow: [["tussen", "achteraf", "response"], ["achteraf", "uit", "ok"]], state: { achteraf: "warn", uit: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      example: { kind: "doc", title: "De samenvatting die je laat maken", name: "Notitie voor jezelf", lines: ["Samenvatting van het webinar over btw-regels van dinsdag", "Alleen voor jezelf, om later terug te lezen", "Klopt er iets niet, dan kijk je de opname terug"] },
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
