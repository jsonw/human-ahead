import type { Course } from "@/content/types";

export const aiVoorOndernemers: Course = {
  number: 1,
  slug: "ai-voor-ondernemers",
  title: "AI voor ondernemers",
  subtitle: "Van hype naar praktisch voordeel.",
  category: "basis",
  level: "beginner",
  hours: "4–5 uur",
  outcome: "Na deze cursus weet je waar AI in jouw bedrijf werkelijk waarde kan opleveren, en waar niet.",
  builds: "AI-kansenkaart",
  description:
    "De basis voor iedereen die een bedrijf runt. Je leert wat AI wel en niet is, hoe de belangrijkste modellen zich tot elkaar verhouden, waar de waarde zit en hoe je je eerste kansen kiest. Geen techniek om de techniek: elke module eindigt met iets dat je voor je eigen bedrijf hebt gemaakt.",
  forWho: [
    "Je gebruikt AI al, maar hebt het gevoel dat er meer in zit",
    "Je wilt begrijpen waar je over meepraat",
    "Je wilt een eerste, onderbouwde keuze maken",
  ],
  youLearn: [
    "In gewone taal uitleggen wat een taalmodel doet en waarom het soms onzin vertelt",
    "Het verschil tussen chatbots, multimodale AI, reasoning-modellen en agents",
    "De belangrijkste modellen op criteria vergelijken in plaats van op hype",
    "Per bedrijfsfunctie aanwijzen waar AI tijd of kwaliteit oplevert",
    "Tien kansen voor je eigen bedrijf vinden en eerlijk rangschikken",
  ],
  prerequisites: ["Geen voorkennis nodig", "Toegang tot één AI-assistent (gratis versie volstaat)"],
  topics: ["AI-fundamenten", "LLM's", "Agents", "AI, AGI en SI", "Toepassingen"],
  modules: [
    {
      slug: "wat-ai-eigenlijk-is",
      title: "Wat AI eigenlijk is",
      promise: "Je praat zonder hype en zonder angst over AI.",
      lessons: [
        { slug: "ai-zonder-jargon", scene: "ai-vier-lagen", version: 2, title: "AI zonder jargon", kind: "read", minutes: 12, free: true, summary: "Wat mensen bedoelen als ze 'AI' zeggen, en waarom dat vier verschillende dingen tegelijk is." },
        { slug: "machine-learning-generatieve-ai-en-llms", title: "Machine learning, generatieve AI en LLM's", kind: "read", minutes: 14, free: true, summary: "De drie lagen onder elkaar, en welke laag jij als ondernemer eigenlijk gebruikt." },
        { slug: "waarom-ai-geen-database-of-zoekmachine-is", scene: "opzoeken-versus-voorspellen", version: 2, title: "Waarom AI geen database of zoekmachine is", kind: "read", minutes: 12, summary: "Een taalmodel kent geen feiten; het voorspelt tekst. Dat onderscheid verklaart alles wat daarna misgaat." },
        { slug: "hallucinaties-waarschijnlijkheid-en-betrouwbaarheid", title: "Hallucinaties, waarschijnlijkheid en betrouwbaarheid", kind: "exercise", minutes: 20, summary: "Vijf antwoorden, in sommige een verzonnen detail. Vind ze, en leer de controles die ze tegenhouden." },
      ],
      quiz: [
        {
          id: "m1q1",
          kind: "single",
          prompt: "Een taalmodel geeft een stellig antwoord met een exact wetsartikel erbij. Wat zegt die stelligheid over de juistheid?",
          options: [
            { id: "a", text: "Veel: een model is alleen stellig als het zeker is" },
            { id: "b", text: "Niets: de toon is onafhankelijk van de juistheid", correct: true },
            { id: "c", text: "Het artikel klopt, maar de uitleg kan fout zijn" },
          ],
          explanation: "Een model produceert het waarschijnlijkste vervolg, in de toon die bij de vraag past. Zelfvertrouwen in de tekst is geen signaal van juistheid. Artikelnummers volgen een herkenbaar patroon en worden daardoor juist makkelijk verzonnen.",
        },
        {
          id: "m1q2",
          kind: "scenario",
          prompt: "Je wilt een offerte van drie pagina's laten herschrijven in een vriendelijkere toon. Is dit een geschikte taak?",
          options: [
            { id: "a", text: "Ja: je hebt het origineel en kunt direct zien of het beter is geworden", correct: true },
            { id: "b", text: "Nee: offertes bevatten bedragen en die kunnen veranderen" },
            { id: "c", text: "Alleen als je de offerte eerst anonimiseert" },
          ],
          explanation: "Herschrijven is de veiligste use case: er kan niets bij verzonnen worden wat er niet al stond, en jij beoordeelt het resultaat. Controleer na afloop wel of bedragen ongewijzigd zijn. Dat is de controlestap, geen reden om het niet te doen.",
        },
        {
          id: "m1q3",
          kind: "single",
          prompt: "Wat is het verschil tussen een zoekmachine en een taalmodel bij de vraag 'wat is het telefoonnummer van bedrijf X'?",
          options: [
            { id: "a", text: "Geen: beide zoeken het nummer op" },
            { id: "b", text: "De zoekmachine haalt een opgeslagen nummer op; het model produceert een nummer dat eruitziet als het juiste", correct: true },
            { id: "c", text: "Het model is nauwkeuriger omdat het meer data heeft gezien" },
          ],
          explanation: "Dit is het kernonderscheid van de module. Een model zonder bronkoppeling 'weet' niets: het voorspelt. Een verzonnen nummer dat er echt uitziet, heet een hallucinatie. Daarom zijn precieze feiten een zwakte en taalpatronen een kracht.",
        },
        {
          id: "m1q4",
          kind: "reflection",
          prompt: "Noem één taak uit je eigen werkweek die in de stapel 'ik kan zelf beoordelen of het goed is' valt, en één die in de stapel 'ik zou het moeten geloven' valt.",
          explanation: "De eerste stapel is waar je begint. De tweede stapel is waar het risico zit. In module 6 'Betrouwbaarheid' van de cursus 'Werken met ChatGPT, Claude & AI-assistenten' leer je hoe je bronnen opvraagt en controleert.",
        },
      ],
    },
    {
      slug: "het-nieuwe-ai-landschap",
      title: "Het nieuwe AI-landschap",
      promise: "Je herkent wat je ziet, van chatbot tot agent, en weet wat speculatie is.",
      lessons: [
        { slug: "chatbots-en-ai-assistants", scene: "chatbots-en-ai-assistants", version: 2, title: "Chatbots en AI-assistenten", kind: "read", minutes: 10, summary: "Van de FAQ-bot van tien jaar geleden naar een assistent die jouw documenten meeleest." },
        { slug: "multimodale-ai", scene: "multimodaal-vier-ingangen", version: 2, title: "Multimodale AI", kind: "read", minutes: 10, summary: "Tekst, beeld, audio en video in één model. Wat dat praktisch mogelijk maakt voor een klein bedrijf." },
        { slug: "reasoning-modellen", scene: "reasoning-modellen", version: 2, title: "Reasoning-modellen", kind: "read", minutes: 12, summary: "Modellen die eerst 'nadenken' voordat ze antwoorden: wanneer dat loont en wanneer het geldverspilling is." },
        { slug: "ai-agents", scene: "assistent-of-agent", version: 2, title: "AI-agents", kind: "explain", minutes: 14, summary: "Een agent voert stappen uit in plaats van alleen te antwoorden. Wat dat betekent, en waarom je er voorlopig voorzichtig mee bent." },
        { slug: "ai-agi-en-superintelligence", scene: "ai-agi-en-superintelligence", version: 2, title: "AI, AGI en superintelligentie", kind: "read", minutes: 12, summary: "Wat deze termen betekenen, wat er nu kan en wat speculatie is. Neutraal, zonder doemdenken en zonder evangelie." },
      ],
      quiz: [
        {
          id: "m2q1",
          kind: "single",
          prompt: "Wat onderscheidt een AI-agent van een gewone chatbot?",
          options: [
            { id: "a", text: "Een agent is slimmer" },
            { id: "b", text: "Een agent voert zelfstandig meerdere stappen en acties uit om een doel te bereiken", correct: true },
            { id: "c", text: "Een agent werkt alleen met spraak" },
          ],
          explanation: "Het verschil zit in handelen, niet in intelligentie. Een agent plant, gebruikt tools (koppelingen met je systemen) en voert stappen uit. Daarmee groeit de impact van een fout. Daarom geef je hem alleen de rechten die nodig zijn (least privilege) en zet je een mens vóór elke onomkeerbare actie (human-in-the-loop).",
        },
        {
          id: "m2q2",
          kind: "scenario",
          prompt: "Je wilt tien productomschrijvingen in dezelfde stijl laten herschrijven. Kies je een reasoning-model?",
          options: [
            { id: "a", text: "Ja, altijd het sterkste model" },
            { id: "b", text: "Nee: dit is een taalpatroontaak, een standaardmodel is sneller en goedkoper", correct: true },
            { id: "c", text: "Alleen als de teksten langer zijn dan 500 woorden" },
          ],
          explanation: "Reasoning-modellen lonen bij meerstapsproblemen, analyses en afwegingen. Voor stijlwerk betaal je ermee voor denktijd die je niet nodig hebt.",
        },
        {
          id: "m2q3",
          kind: "truefalse",
          prompt: "Waar of niet waar: AGI (algemene kunstmatige intelligentie) bestaat op dit moment en wordt commercieel aangeboden.",
          options: [
            { id: "a", text: "Waar" },
            { id: "b", text: "Niet waar", correct: true },
          ],
          explanation: "Er is geen algemeen aanvaarde definitie en geen systeem waarvan breed wordt erkend dat het AGI is. Wat je nu koopt zijn krachtige, maar begrensde modellen. Dat onderscheid helpt je verkoopverhalen te wegen.",
        },
      ],
    },
    {
      slug: "de-belangrijkste-modellen",
      title: "De belangrijkste modellen",
      promise: "Je kiest op criteria, niet op het laatste nieuwsbericht.",
      lessons: [
        { slug: "het-speelveld-openai-anthropic-google-en-open-modellen", scene: "het-speelveld-openai-anthropic-google-en-open-modellen", version: 2, title: "Het speelveld: OpenAI, Anthropic, Google en open modellen", kind: "read", minutes: 14, summary: "Wie wat maakt, waar ze zich op richten en waarom 'de beste' per taak verschilt." },
        { slug: "search-first-ai-producten", scene: "search-first-ai-producten", version: 2, title: "AI-zoekmachines", kind: "read", minutes: 10, summary: "Perplexity, AI Overviews en ChatGPT Search als answer engines: antwoorden mét bronnen, en wat zero-click-zoeken betekent voor je vindbaarheid." },
        { slug: "acht-criteria-om-een-model-te-kiezen", scene: "acht-criteria-model", version: 2, title: "Acht criteria om een model te kiezen", kind: "explain", minutes: 15, summary: "Redeneren, context, schrijven, onderzoek, multimodaal, integraties, privacy en kosten. Een beslisraster dat blijft werken als de namen veranderen." },
        { slug: "kies-je-eigen-standaardtool", scene: "kies-je-eigen-standaardtool", version: 2, title: "Kies je eigen standaardtool", kind: "exercise", minutes: 25, summary: "Weeg je drie belangrijkste taken tegen de acht criteria en leg je keuze vast, met de datum erbij." },
      ],
      quiz: [
        {
          id: "m3q1",
          kind: "single",
          prompt: "Waarom is 'welk model is het beste?' een onbruikbare vraag?",
          options: [
            { id: "a", text: "Omdat alle modellen even goed zijn" },
            { id: "b", text: "Omdat 'beste' afhangt van de taak, je privacy-eisen en je budget, en omdat de ranglijst elke maand verschuift", correct: true },
            { id: "c", text: "Omdat alleen experts dat kunnen beoordelen" },
          ],
          explanation: "Een beslisraster met vaste criteria overleeft de productnamen. Dat is waarom de cursus criteria leert in plaats van een advies dat volgende maand achterhaald is.",
        },
        {
          id: "m3q2",
          kind: "scenario",
          prompt: "Je werkt met klantdossiers en wilt die laten samenvatten. Welk criterium weegt het zwaarst?",
          options: [
            { id: "a", text: "Schrijfkwaliteit" },
            { id: "b", text: "Privacy: worden je gegevens gebruikt voor training en waar staan ze?", correct: true },
            { id: "c", text: "Snelheid" },
          ],
          explanation: "Bij persoonsgegevens gaan verwerkingsgrondslag en gegevensverwerking vóór alles. Consumentenaccounts, ook betaalde, zijn hier vrijwel nooit geschikt; zakelijke abonnementen of API-gebruik met verwerkersovereenkomst wel.",
        },
        {
          id: "m3q3",
          kind: "reflection",
          prompt: "Welke drie taken ga je als eerste in je beslisraster zetten, en welk criterium verwacht je dat de doorslag geeft?",
          explanation: "Dit is de voorbereiding op de oefening. Bij de meeste kleine bedrijven geven integraties (werkt het met wat we al hebben) en privacy de doorslag, niet de ruwe kwaliteit.",
        },
      ],
    },
    {
      slug: "waar-ai-waarde-oplevert",
      title: "Waar AI waarde oplevert",
      promise: "Je ziet per bedrijfsfunctie waar de winst zit, en waar het verspilling is.",
      lessons: [
        { slug: "marketing-sales-en-service", scene: "drie-fasen-klantmoment", version: 2, title: "Marketing, sales en service", kind: "read", minutes: 14, summary: "Onderzoek, voorbereiding, concepten en antwoorden: de taken waar AI tijd wint zonder de klant te verliezen." },
        { slug: "operations-administratie-en-research", scene: "operations-administratie-en-research", version: 2, title: "Bedrijfsvoering, administratie en onderzoek", kind: "read", minutes: 14, summary: "Classificeren, samenvatten, structureren. En waarom rekenen en afletteren er juist niet bij horen." },
        { slug: "content-software-en-kenniswerk", scene: "content-software-en-kenniswerk", version: 2, title: "Content, software en kenniswerk", kind: "read", minutes: 14, summary: "Van eerste concept tot werkend prototype: waar een niet-technische ondernemer verrassend ver komt." },
        { slug: "gebruik-hier-geen-ai-voor", scene: "gebruik-hier-geen-ai-voor", version: 2, title: "Gebruik hier geen AI voor", kind: "read", minutes: 10, summary: "Beslissingen over mensen, cijfers die moeten kloppen, en situaties waar vertrouwen het product is." },
      ],
      quiz: [
        {
          id: "m4q1",
          kind: "scenario",
          prompt: "Je overweegt sollicitaties automatisch te laten rangschikken door AI. Wat is de juiste houding?",
          options: [
            { id: "a", text: "Prima, dat scheelt veel tijd" },
            { id: "b", text: "Niet doen: dit is een hoog-risicotoepassing met juridische verplichtingen en een reëel discriminatierisico", correct: true },
            { id: "c", text: "Alleen bij meer dan 50 kandidaten" },
          ],
          explanation: "Beslissingen over mensen (werving, beoordeling, krediet) vallen onder strengere regels en zijn precies waar modelbias het meeste schade doet. Wervingsteksten verbeteren mag; kandidaten beoordelen laat je bij mensen.",
        },
        {
          id: "m4q2",
          kind: "single",
          prompt: "Welke van deze taken is het meest geschikt voor AI in administratie?",
          options: [
            { id: "a", text: "De btw-aangifte berekenen" },
            { id: "b", text: "Binnenkomende e-mails classificeren naar onderwerp en urgentie", correct: true },
            { id: "c", text: "Bankafschriften afletteren" },
          ],
          explanation: "Classificeren is een taalpatroontaak met een duidelijke controle. Rekenen en afletteren vragen exactheid. Daar gebruik je software die rekent, geen model dat voorspelt.",
        },
        {
          id: "m4q3",
          kind: "reflection",
          prompt: "Noem één plek in je bedrijf waar je bewust géén AI gaat inzetten, en waarom.",
          explanation: "Dat je dit kunt benoemen is een teken van volwassen gebruik. 'Gebruik hier geen AI voor' is bij Human Ahead een volwaardige conclusie.",
        },
      ],
    },
    {
      slug: "vind-jouw-eerste-use-cases",
      title: "Vind je eerste use cases",
      promise: "Je gaat naar huis met een gerangschikte kansenkaart voor je eigen bedrijf.",
      lessons: [
        { slug: "de-impact-inspanning-matrix", scene: "impact-inspanning-matrix", version: 2, title: "De impact × inspanning-matrix", kind: "explain", minutes: 12, summary: "Vier vakken: quick win, strategisch, experimenteel en vermijden. Hoe je impact en inspanning eerlijk inschat, ook controleren en onderhouden." },
        { slug: "tien-kansen-voor-je-bedrijf", scene: "tien-kansen-voor-je-bedrijf", version: 2, title: "Tien kansen voor je bedrijf", kind: "exercise", minutes: 35, summary: "Loop je week door en schrijf tien concrete kansen op. Niet 'marketing', maar 'de wekelijkse nieuwsbrief in 20 minuten in plaats van twee uur'." },
        { slug: "rangschikken-en-kiezen", scene: "rangschikken-en-kiezen", version: 2, title: "Rangschikken en kiezen", kind: "exercise", minutes: 25, summary: "Zet de tien kansen in de matrix. Kies er twee om deze maand te doen en één om te laten liggen." },
        { slug: "eindproject-mijn-ai-opportunity-map", scene: "eindproject-mijn-ai-opportunity-map", version: 2, title: "Eindproject: Mijn AI-kansenkaart", kind: "project", minutes: 40, summary: "Vul het sjabloon in, deel het met één collega of sparringpartner en plan de eerste quick win in je agenda." },
      ],
      quiz: [
        {
          id: "m5q1",
          kind: "single",
          prompt: "Een kans scoort hoog op impact en hoog op inspanning. In welk vak hoort hij?",
          options: [
            { id: "a", text: "Quick win" },
            { id: "b", text: "Strategisch", correct: true },
            { id: "c", text: "Vermijden" },
          ],
          explanation: "Hoge impact met veel werk is strategisch: het loont, maar niet deze week. Je plant het na een quick win (hoge impact, lage inspanning), zodat je vertrouwen en ervaring hebt opgebouwd.",
        },
        {
          id: "m5q2",
          kind: "scenario",
          prompt: "'AI inzetten voor marketing' staat op je lijst. Wat is er mis met deze formulering?",
          options: [
            { id: "a", text: "Niets, marketing is een goede plek om te beginnen" },
            { id: "b", text: "Het is geen taak maar een afdeling: je kunt het niet inschatten of uitvoeren", correct: true },
            { id: "c", text: "Marketing is te risicovol voor AI" },
          ],
          explanation: "Een bruikbare kans is een concrete, herhalende taak met een duidelijk resultaat. 'De wekelijkse nieuwsbrief in 20 minuten' kun je inschatten, plannen en meten. 'Marketing' niet.",
        },
        {
          id: "m5q3",
          kind: "reflection",
          prompt: "Welke quick win pak je deze maand op, en op welke dag staat die in je agenda?",
          explanation: "Een kansenkaart zonder datum is een wensenlijst. De agenda-afspraak is het verschil tussen leren en doen.",
        },
      ],
    },
  ],
  resources: [
    { title: "AI-kansenkaart (canvas)", kind: "canvas", description: "Het invulsjabloon voor het eindproject: tien kansen, matrix, keuze en planning.", file: "ai-opportunity-map.md" },
    { title: "Beslisraster modelkeuze", kind: "checklist", description: "De acht criteria als invultabel, met ruimte voor datum en herbeoordeling.", file: "beslisraster-modelkeuze.md" },
    { title: "Controlelijst betrouwbaarheid", kind: "checklist", description: "De drie controles die je vóór verzenden doet, als afvinklijst.", file: "controlelijst-betrouwbaarheid.md" },
  ],
  finalProject: {
    title: "Mijn AI-kansenkaart",
    description:
      "Een ingevulde kansenkaart voor je eigen bedrijf: tien concrete kansen, gerangschikt op impact en inspanning, met twee gekozen quick wins en één bewuste 'niet doen'.",
    deliverables: ["Tien concrete kansen in taakvorm", "Ingevulde impact × inspanning-matrix", "Twee quick wins met datum in de agenda", "Eén bewuste 'gebruik hier geen AI voor'"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
