import type { Course } from "@/content/types";

export const aiKlantcontact: Course = {
  number: 8,
  slug: "ai-klantcontact",
  title: "AI voor klantcontact",
  subtitle: "Sneller helpen zonder het menselijke contact kwijt te raken.",
  category: "klantcontact",
  level: "intermediate",
  hours: "6–7 uur",
  outcome: "Na deze cursus heb je een veilige, AI-ondersteunde klantservice ontworpen, met de mens op de juiste plek.",
  builds: "Blauwdruk voor AI-klantenservice",
  description:
    "Klantcontact is waar AI het snelst tijd wint en het snelst vertrouwen verliest. Deze cursus leert je waar AI helpt (triage, zoeken, concepten, samenvatten, zelfservice), waarom kennis vóór de bot komt, het verschil tussen een FAQ-bot en een agent, hoe RAG werkt zonder valse zekerheden, wanneer AI moet overdragen aan een mens, hoe je toon bewaakt, en wat je meet.",
  forWho: ["Je inbox staat vol klantvragen", "Je beantwoordt elke dag dezelfde vragen", "Je overweegt een chatbot"],
  youLearn: [
    "Waar AI in klantcontact helpt: triage, zoeken, concepten (agent assist), samenvatten, classificeren, zelfservice",
    "Een kennisbank opzetten die goed genoeg is om op te bouwen",
    "FAQ-bot, RAG-assistent, transactionele assistent en agent onderscheiden",
    "RAG begrijpen: ophalen, context geven, antwoorden, en waar de grenzen liggen",
    "Escalatie ontwerpen: wanneer de mens overneemt",
    "Toon, empathie en transparantie bewaken",
    "Meten: oplossingsgraad, escalatie, tevredenheid, reactietijd, correcties, onveilige antwoorden",
  ],
  prerequisites: ["Cursus 1 en 2", "Toegang tot je eigen klantvragen van de afgelopen maand"],
  topics: ["Triage", "Kennisbank", "Chatbots", "RAG", "Escalatie", "Toon", "Meting"],
  modules: [
    {
      slug: "waar-ai-helpt",
      title: "Waar AI helpt",
      promise: "Je ziet de zes plekken waar AI klantcontact beter maakt.",
      lessons: [
        { slug: "triage-zoeken-concepten-samenvatten-classificeren-zelfservice", scene: "klantcontact-zes-toepassingen", sources: [{ title: "Google Cloud, Agent Assist documentation", url: "https://docs.cloud.google.com/agent-assist/docs", accessed: "2026-11-30", note: "agent assist: AI geeft menselijke medewerkers suggesties tijdens het klantcontact" }, { title: "ACM en AP, Opinie over de inzet van AI-chatbots bij klantenservice (2 oktober 2025)", url: "https://www.acm.nl/nl/publicaties/opinie-acm-en-ap-over-inzet-ai-chatbots-bij-klantenservice", accessed: "2026-11-30", note: "een mens altijd bereikbaar, controle over de informatie van de chatbot, duidelijk dat het een AI-systeem is" }], title: "Triage, zoeken, concepten, samenvatten, classificeren, zelfservice", kind: "explain", minutes: 16, free: true, summary: "Zes toepassingen, van triage tot zelfservice, elk met een voorbeeld uit een klein bedrijf en de controle die erbij hoort. Waarom je begint met agent assist: AI stelt voor, de medewerker beslist." },
        { slug: "analyseer-je-eigen-klantvragen", scene: "analyseer-je-eigen-klantvragen", sources: [{ title: "Verordening (EU) 2016/679 (AVG), artikel 5", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=nl", accessed: "2026-11-30", note: "beginselen voor verwerking, waaronder minimale gegevensverwerking (dataminimalisatie)" }, { title: "Autoriteit Persoonsgegevens, Caution: use of AI chatbot may lead to data breaches (augustus 2024)", url: "https://www.autoriteitpersoonsgegevens.nl/en/current/caution-use-of-ai-chatbot-may-lead-to-data-breaches", accessed: "2026-11-30", note: "persoonsgegevens zonder afspraken in een AI-chatbot invoeren kan een datalek zijn" }], version: 2, title: "Analyseer je eigen klantvragen", kind: "exercise", minutes: 30, summary: "Classificeer honderd echte vragen. Welke 20% van de onderwerpen veroorzaakt 80% van de vragen?" },
      ],
      quiz: [
        { id: "c8m1q1", kind: "single", prompt: "Wat is meestal de eerste en veiligste AI-toepassing in klantcontact?", options: [{ id: "a", text: "Een chatbot die alles beantwoordt" }, { id: "b", text: "Conceptantwoorden voor medewerkers, die zelf controleren en versturen", correct: true }, { id: "c", text: "Automatisch sluiten van tickets" }], explanation: "De mens blijft verzender: dit heet human-in-the-loop. AI maakt sneller, de medewerker bewaakt, en een fout blijft binnen. Wat de medewerker aanpast, laat zien wat de kennisbank mist. Pas als dat maandenlang goed werkt, kijk je naar zelfservice." },
      ],
    },
    {
      slug: "kennis-komt-eerst",
      title: "Kennis komt eerst",
      promise: "Je kennisbank is goed genoeg om op te bouwen.",
      lessons: [
        { slug: "kennisbank-kwaliteit-eigenaarschap-en-versheid", scene: "kennisbank-drie-eisen", sources: [{ title: "Consortium for Service Innovation, KCS v6 Practices Guide, Technique 4.1: Reuse is Review", url: "https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/040/020", accessed: "2026-11-30", note: "wie een kennisartikel gebruikt, controleert en verbetert het op dat moment" }], version: 2, title: "Kennisbank, kwaliteit, eigenaarschap en versheid", kind: "explain", minutes: 16, summary: "Een bot is zo goed als de kennis erachter. Hoe je die structureert, wie hem bijhoudt en hoe je verouderde antwoorden vindt." },
        { slug: "bouw-je-kennisstructuur", scene: "bouw-je-kennisstructuur", sources: [{ title: "Consortium for Service Innovation, KCS v6 Practices Guide, Technique 4.1: Reuse is Review", url: "https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/040/020", accessed: "2026-11-30", note: "wie een kennisartikel gebruikt, controleert en verbetert het op dat moment" }], version: 2, title: "Bouw je kennisstructuur", kind: "exercise", minutes: 35, summary: "Zet de twintig meest gestelde vragen om in een gestructureerde kennisbank met eigenaar en controledatum." },
      ],
      quiz: [
        { id: "c8m2q1", kind: "scenario", prompt: "Je wilt een chatbot, maar je kennisbank bestaat uit een map met oude PDF's. Wat is de juiste volgorde?", options: [{ id: "a", text: "Eerst de bot, dan de kennis" }, { id: "b", text: "Eerst de kennis opschonen en structureren, dan pas de bot", correct: true }, { id: "c", text: "Beide tegelijk" }], explanation: "Een bot op slechte kennis geeft slechte antwoorden met zelfvertrouwen: hij weet niet welke van drie versies geldt. Kennis eerst is geen vertraging, het is het werk." },
      ],
    },
    {
      slug: "chatbots-en-assistenten",
      title: "Chatbots en assistenten",
      promise: "Je kiest het juiste type voor je situatie.",
      lessons: [
        { slug: "faq-bot-retrieval-assistent-transactioneel-agent", scene: "vier-soorten-assistenten", sources: [{ title: "Lewis e.a., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (NeurIPS 2020)", url: "https://arxiv.org/abs/2005.11401", accessed: "2026-11-30", note: "definitie van RAG: eerst ophalen, dan genereren" }, { title: "OWASP GenAI Security Project, LLM06:2025 Excessive Agency", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/", accessed: "2026-11-30", note: "te veel functies, rechten of zelfstandigheid; tegenmaatregelen: minimale rechten en menselijke goedkeuring" }], version: 2, title: "FAQ-bot, RAG-assistent, transactionele assistent, agent", kind: "explain", minutes: 16, summary: "Vier types met oplopende kracht en oplopend risico, van vaste antwoorden tot een agent die zelf handelt. Welk type bij welk bedrijf past, en waarom je het laagste kiest dat je vragen afdekt." },
        { slug: "deze-chatbot-klinkt-goed-maar-is-onveilig", scene: "deze-chatbot-klinkt-goed-maar-is-onveilig", sources: [{ title: "Verordening (EU) 2024/1689 (AI-verordening), artikel 50", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=nl", accessed: "2026-11-30", note: "transparantieplicht: een systeem dat met mensen praat, laat uiterlijk bij het eerste contact weten dat het AI is; van toepassing sinds 2 augustus 2026" }, { title: "Civil Resolution Tribunal (British Columbia), Moffatt v. Air Canada, 2024 BCCRT 149", url: "https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do", accessed: "2026-11-30", note: "het bedrijf is verantwoordelijk voor onjuiste informatie van zijn chatbot" }, { title: "ACM en AP, Opinie over de inzet van AI-chatbots bij klantenservice (2 oktober 2025)", url: "https://www.acm.nl/nl/publicaties/opinie-acm-en-ap-over-inzet-ai-chatbots-bij-klantenservice", accessed: "2026-11-30", note: "een mens altijd bereikbaar, controle over de informatie van de chatbot, duidelijk dat het een AI-systeem is" }], version: 2, title: "Deze chatbot klinkt goed, maar is onveilig. Waarom?", kind: "teardown", minutes: 14, summary: "We ontleden een bot die vriendelijk antwoordt en ondertussen beloftes doet die het bedrijf niet kan waarmaken, zich voordoet als mens en een klacht niet overdraagt.", video: { provider: "placeholder", id: "c8-teardown-bot", durationSeconds: 840 } },
      ],
      quiz: [
        { id: "c8m3q1", kind: "scenario", prompt: "Een klant vraagt de bot om een retour te regelen en geld terug te storten. Welk type bot mag dat?", options: [{ id: "a", text: "Elke bot" }, { id: "b", text: "Alleen een transactionele assistent met expliciete, begrensde rechten en bevestiging", correct: true }, { id: "c", text: "Een FAQ-bot" }], explanation: "Geld en wijzigingen zijn transacties. Die vragen om een ontwerp met begrensde rechten (least privilege), een bevestiging vooraf en een log achteraf, geen 'slimme' chat." },
      ],
    },
    {
      slug: "rag-conceptueel",
      title: "RAG, conceptueel",
      promise: "Je snapt hoe een assistent uit jouw kennis antwoordt, en waar het misgaat.",
      lessons: [
        { slug: "ophalen-context-geven-antwoorden", scene: "rag-ophalen-context-antwoorden", version: 2, sources: [{ title: "Lewis e.a., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (NeurIPS 2020)", url: "https://arxiv.org/abs/2005.11401", accessed: "2026-11-19", note: "definitie en doel van RAG" }, { title: "Anthropic, Context windows", url: "https://platform.claude.com/docs/en/build-with-claude/context-windows", accessed: "2026-11-19", note: "het venster als werkgeheugen; meer context is niet automatisch beter" }, { title: "OpenAI, Why language models hallucinate (september 2025)", url: "https://openai.com/index/why-language-models-hallucinate/", accessed: "2026-11-19", note: "waarom een model liever gokt dan 'weet ik niet' zegt" }], title: "Ophalen, context geven, antwoorden", kind: "explain", minutes: 16, summary: "RAG (retrieval-augmented generation: eerst ophalen, dan antwoorden) in drie stappen, zonder techniek. De drie plekken waar het alsnog fout kan gaan, en waarom je een fallback ontwerpt voor als er geen passende regel is." },
      ],
      quiz: [
        { id: "c8m4q1", kind: "truefalse", prompt: "Waar of niet waar: met RAG kan een assistent geen onjuiste antwoorden meer geven.", options: [{ id: "a", text: "Waar" }, { id: "b", text: "Niet waar", correct: true }], explanation: "RAG vermindert verzinsels (hallucinaties) door bronnen mee te geven. Het model kan nog steeds verkeerd ophalen, verkeerd combineren of een verouderde bron gebruiken. Controle en meting blijven nodig." },
      ],
    },
    {
      slug: "escalatie",
      title: "Escalatie",
      promise: "Je weet precies wanneer de mens overneemt.",
      lessons: [
        { slug: "wanneer-ai-moet-overdragen", scene: "wanneer-ai-overdraagt", sources: [{ title: "ACM en AP, Opinie over de inzet van AI-chatbots bij klantenservice (2 oktober 2025)", url: "https://www.acm.nl/nl/publicaties/opinie-acm-en-ap-over-inzet-ai-chatbots-bij-klantenservice", accessed: "2026-11-30", note: "een mens altijd bereikbaar, controle over de informatie van de chatbot, duidelijk dat het een AI-systeem is" }], version: 2, title: "Wanneer AI moet overdragen", kind: "explain", minutes: 14, summary: "Klachten, gevoelige zaken, betalingen, juridische onduidelijkheid, hoge emotie. Vijf triggers voor escalatie naar een mens, hoe je ze herkent, en hoe een goede overdracht eruitziet." },
        { slug: "ontwerp-je-escalatieregels", scene: "ontwerp-je-escalatieregels", sources: [{ title: "ACM en AP, Opinie over de inzet van AI-chatbots bij klantenservice (2 oktober 2025)", url: "https://www.acm.nl/nl/publicaties/opinie-acm-en-ap-over-inzet-ai-chatbots-bij-klantenservice", accessed: "2026-11-30", note: "een mens altijd bereikbaar, controle over de informatie van de chatbot, duidelijk dat het een AI-systeem is" }], version: 2, title: "Ontwerp je escalatieregels", kind: "exercise", minutes: 30, summary: "Schrijf per trigger de regel, de overdracht en wat de klant te zien krijgt." },
      ],
      quiz: [
        { id: "c8m5q1", kind: "scenario", prompt: "Een klant schrijft: 'Dit is de derde keer dat ik dit meld en ik ben er klaar mee.' Wat doet een goed ontwerp?", options: [{ id: "a", text: "De bot antwoordt extra vriendelijk" }, { id: "b", text: "Direct overdragen aan een mens, met de context erbij", correct: true }, { id: "c", text: "Een kortingscode aanbieden" }], explanation: "Hoge emotie en herhaalde klacht zijn escalatietriggers. Een bot die hier doorgaat maakt het erger, hoe vriendelijk ook." },
      ],
    },
    {
      slug: "toon-en-klantervaring",
      title: "Toon en klantervaring",
      promise: "Je antwoorden blijven menselijk, ook als AI ze voorbereidt.",
      lessons: [
        { slug: "empathie-helderheid-transparantie-bevestiging", scene: "toon-vier-elementen", sources: [{ title: "Verordening (EU) 2024/1689 (AI-verordening), artikel 50", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=nl", accessed: "2026-11-30", note: "transparantieplicht: een systeem dat met mensen praat, laat uiterlijk bij het eerste contact weten dat het AI is; van toepassing sinds 2 augustus 2026" }, { title: "ACM en AP, Opinie over de inzet van AI-chatbots bij klantenservice (2 oktober 2025)", url: "https://www.acm.nl/nl/publicaties/opinie-acm-en-ap-over-inzet-ai-chatbots-bij-klantenservice", accessed: "2026-11-30", note: "een mens altijd bereikbaar, controle over de informatie van de chatbot, duidelijk dat het een AI-systeem is" }], version: 2, title: "Empathie, helderheid, transparantie, bevestiging", kind: "explain", minutes: 14, summary: "Vier eigenschappen van een goed antwoord, en hoe je ze in een toonprofiel vastlegt." },
        { slug: "antwoordsjablonen-die-meebewegen", scene: "kcc-agent-assist", sources: [{ title: "Google Cloud, Agent Assist documentation", url: "https://docs.cloud.google.com/agent-assist/docs", accessed: "2026-11-30", note: "agent assist: AI geeft menselijke medewerkers suggesties tijdens het klantcontact" }], version: 2, title: "Antwoordsjablonen die meebewegen", kind: "exercise", minutes: 30, summary: "Agent assist aan de telefoon: één sjabloon per onderwerp met een vaste kern uit de kennisbank en een schil die meebeweegt met de toon, in plaats van tien losse standaardmails. De medewerker beslist." },
      ],
      quiz: [
        { id: "c8m6q1", kind: "single", prompt: "Moet je klanten vertellen dat een antwoord met AI is voorbereid?", options: [{ id: "a", text: "Nooit" }, { id: "b", text: "Transparant zijn waar het ertoe doet, zeker bij een bot zonder mens erachter", correct: true }, { id: "c", text: "Altijd in elke zin" }], explanation: "Een klant die denkt met een mens te praten en een bot blijkt te treffen, verliest vertrouwen. Bij een menselijk gecontroleerd conceptantwoord ligt dat anders. Transparantie waar het de ervaring beïnvloedt." },
      ],
    },
    {
      slug: "meting",
      title: "Meting",
      promise: "Je weet of het beter wordt, en waar het onveilig is.",
      lessons: [
        { slug: "oplossingsgraad-escalatie-tevredenheid-reactietijd-correcties", scene: "vijf-klantcontact-metingen", sources: [{ title: "Microsoft Learn, Get started with analytics for call centers (Dynamics 365)", url: "https://learn.microsoft.com/en-us/dynamics365/guidance/resources/analytics-get-started", accessed: "2026-11-30", note: "first contact resolution: het deel van de vragen dat zonder vervolgcontact is opgelost" }, { title: "Microsoft Learn, Work with satisfaction metrics (Dynamics 365 Customer Voice)", url: "https://learn.microsoft.com/en-us/dynamics365/customer-voice/satisfaction-metrics", accessed: "2026-11-30", note: "CSAT: de tevredenheidsscore die klanten na het contact geven" }], version: 2, title: "Oplossingsgraad, escalatie, tevredenheid, reactietijd, correcties, onveilige antwoorden", kind: "explain", minutes: 14, summary: "Zes cijfers die samen het verhaal vertellen. En waarom 'onveilige antwoorden' het belangrijkste is." },
        { slug: "eindproject-ai-customer-service-blueprint", scene: "eindproject-ai-customer-service-blueprint", sources: [{ title: "Verordening (EU) 2024/1689 (AI-verordening), artikel 50", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=nl", accessed: "2026-11-30", note: "transparantieplicht: een systeem dat met mensen praat, laat uiterlijk bij het eerste contact weten dat het AI is; van toepassing sinds 2 augustus 2026" }, { title: "OWASP GenAI Security Project, LLM06:2025 Excessive Agency", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/", accessed: "2026-11-30", note: "te veel functies, rechten of zelfstandigheid; tegenmaatregelen: minimale rechten en menselijke goedkeuring" }], version: 2, title: "Eindproject: Blauwdruk voor AI-klantenservice", kind: "project", minutes: 60, summary: "Kennisstructuur, bottype, escalatieregels, toonprofiel en meetplan in één ontwerp dat je kunt laten bouwen." },
      ],
      quiz: [
        { id: "c8m7q1", kind: "reflection", prompt: "Hoe ga je ontdekken dat je assistent een onveilig of onjuist antwoord heeft gegeven?", explanation: "Steekproeven, klantfeedback en een meldknop voor medewerkers. Zonder antwoord op deze vraag ga je niet live." },
      ],
    },
  ],
  resources: [
    { title: "Kennisbankstructuur", kind: "template", description: "Vraag, antwoord, eigenaar, controledatum, bron.", purpose: "Leg per veelgestelde vraag één goedgekeurd antwoord vast, met eigenaar, bron en controledatum.", file: "kennisbankstructuur.md" },
    { title: "Escalatieregels (sjabloon)", kind: "template", description: "Trigger, regel, overdracht, klantbericht.", purpose: "Leg vast wanneer een klant direct een mens krijgt, bij wie, hoe snel en met welk bericht.", file: "escalatieregels.md" },
    { title: "Toonprofiel klantcontact", kind: "template", description: "Empathie, helderheid, transparantie, bevestiging.", purpose: "Zorg dat elk antwoord aan een klant hetzelfde klinkt, of een medewerker het schrijft of een systeem.", file: "toonprofiel-klantcontact.md" },
    { title: "Meetplan klantcontact", kind: "checklist", description: "Zes cijfers met definitie en meetmethode.", purpose: "Volg zes cijfers om te zien of je klantcontact beter wordt, en vind onveilige antwoorden op tijd.", file: "meetplan-klantcontact.md" },
    { title: "Keuze bottype", kind: "template", description: "Geen bot, FAQ-bot, assistent met kennisbank of meer: vragen per groep, keuze en onderbouwing, risico's, meetplan en demovragen. Met een spreadsheet voor je vragengroepen.", purpose: "Kies onderbouwd welk systeem je klantcontact krijgt, of geen, met de risico's en hoe je meet of het werkt.", file: "keuze-bottype.md", sheet: true },
  ],
  finalProject: {
    title: "Blauwdruk voor AI-klantenservice",
    description: "Een compleet ontwerp voor veilige, AI-ondersteunde klantservice, klaar om te laten bouwen.",
    deliverables: ["Kennisstructuur", "Gekozen bottype met onderbouwing", "Escalatieregels", "Toonprofiel", "Meetplan"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
