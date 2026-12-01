import type { Course } from "@/content/types";

export const bouwenMetAi: Course = {
  number: 7,
  slug: "bouwen-met-ai",
  title: "Bouwen met AI: Lovable, API's, MCP & moderne apps",
  subtitle: "Van idee naar werkende digitale oplossing.",
  category: "bouwen",
  level: "intermediate",
  hours: "7–9 uur",
  outcome: "Na deze cursus begrijp je hoe moderne AI-ondersteunde software in elkaar zit en heb je een werkend prototype.",
  builds: "Werkend AI-prototype",
  description:
    "Software maken is veranderd. Je beschrijft, een systeem genereert, jij inspecteert en stuurt bij. Deze cursus leert je de principes achter bouwtools die van een beschrijving een app maken, de lagen van een moderne webapp (frontend, backend, database, authenticatie, hosting), wat API's en MCP zijn, hoe een database met Supabase werkt, en de beveiligingsregels die je nooit mag overslaan. Je eindigt met een specificatie en een prototype van je eerste bedrijfsapp met AI.",
  forWho: ["Je hebt een idee voor een eigen tool", "Je bent niet technisch, maar wilt begrijpen wat een ontwikkelaar doet", "Je hebt weleens gedacht: kunnen we dat niet zelf bouwen?"],
  youLearn: [
    "Hoe AI softwarecreatie verandert, en wat de grenzen en risico's zijn",
    "Beschrijf → genereer → inspecteer → itereer → test, los van een specifiek product",
    "De lagen van een moderne webapp begrijpen, met Next.js, Supabase en Vercel als voorbeeld",
    "API's: endpoint, verzoek, antwoord, authenticatie, JSON",
    "MCP: host, client, server, tools, context, permissies en beveiligingsgrenzen",
    "Databases, relaties, authenticatie en Row Level Security",
    "Beveiliging: omgevingsvariabelen, autorisatie, validatie, least privilege",
  ],
  prerequisites: ["Cursus 2 en bij voorkeur 6", "Geen programmeerervaring nodig"],
  topics: ["Van prompt naar app", "Lovable", "Lagen van een webapp", "API's", "MCP", "Supabase", "Beveiliging"],
  modules: [
    {
      slug: "ai-verandert-softwarecreatie",
      title: "AI verandert hoe software wordt gemaakt",
      promise: "Je snapt wat er kan, wat er niet kan, en wat de rekening is.",
      lessons: [
        { slug: "van-prompt-naar-app", sources: [{ title: "Lovable, Connect to Supabase", url: "https://docs.lovable.dev/integrations/supabase", accessed: "2026-11-30", note: "Lovable zet database, inloggen, serverfuncties en geheimen op via Supabase; de ingebouwde backend is gebaseerd op Supabase" }, { title: "Lovable, Security best practices for Lovable apps", url: "https://docs.lovable.dev/tips-tricks/security-best-practices", accessed: "2026-11-30", note: "basis-RLS wordt automatisch gezet maar moet je vroeg controleren; geheimen in frontend-code gelden als gelekt; input op de server valideren" }, { title: "Supabase, Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security", accessed: "2026-11-30", note: "policies per tabel en per actie; RLS aan zonder policies geeft niets vrij; auth.uid() geeft de id van wie vraagt" }], scene: "prompt-naar-app", title: "Van prompt naar app", kind: "read", minutes: 12, free: true, summary: "Wat bouwtools (AI app builders) en AI-codeerassistenten doen, in gewone taal." },
        { slug: "grenzen-technische-schuld-en-beveiliging", sources: [{ title: "Martin Fowler, Technical Debt", url: "https://martinfowler.com/bliki/TechnicalDebt.html", accessed: "2026-11-30", note: "metafoor van Ward Cunningham; de rente is de extra moeite die elke volgende wijziging kost" }, { title: "Lovable, Project security view", url: "https://docs.lovable.dev/features/security-view", accessed: "2026-11-30", note: "controles vóór publicatie op toegangsregels van de database; vinden veelvoorkomende problemen, geven geen garantie" }, { title: "Lovable, Security best practices for Lovable apps", url: "https://docs.lovable.dev/tips-tricks/security-best-practices", accessed: "2026-11-30", note: "basis-RLS wordt automatisch gezet maar moet je vroeg controleren; geheimen in frontend-code gelden als gelekt; input op de server valideren" }], scene: "grenzen-technische-schuld-en-beveiliging", version: 2, title: "Grenzen, technische schuld en beveiliging", kind: "read", minutes: 14, summary: "Snel gebouwd is niet hetzelfde als goed gebouwd. Wat technical debt is, en waar de kosten later terugkomen." },
      ],
      quiz: [
        { id: "c7m1q1", kind: "single", prompt: "Een bouwtool genereert in een uur een werkend klantportaal. Wat is het grootste risico?", options: [{ id: "a", text: "Dat het te lelijk is" }, { id: "b", text: "Dat beveiliging, datatoegang en onderhoud niet zijn doordacht, en dat je dat pas merkt als het misgaat", correct: true }, { id: "c", text: "Dat het te duur is" }], explanation: "Snelheid verbergt wat ontbreekt. Een portaal met klantgegevens zonder goede autorisatie, de controle wie wat mag zien, is geen prototype maar een datalek in wording." },
      ],
    },
    {
      slug: "lovable-stijl-app-bouwen",
      title: "Apps bouwen in Lovable-stijl",
      promise: "Je kent de werkwijze die bij elk van deze tools werkt.",
      lessons: [
        { slug: "beschrijf-genereer-inspecteer-itereer-test", sources: [{ title: "Lovable, Security best practices for Lovable apps", url: "https://docs.lovable.dev/tips-tricks/security-best-practices", accessed: "2026-11-30", note: "basis-RLS wordt automatisch gezet maar moet je vroeg controleren; geheimen in frontend-code gelden als gelekt; input op de server valideren" }, { title: "Lovable, Project security view", url: "https://docs.lovable.dev/features/security-view", accessed: "2026-11-30", note: "controles vóór publicatie op toegangsregels van de database; vinden veelvoorkomende problemen, geven geen garantie" }], scene: "beschrijf-genereer-inspecteer", version: 2, title: "Beschrijf, genereer, inspecteer, itereer, test", kind: "explain", minutes: 16, summary: "Vijf stappen die bij elk product hetzelfde zijn. De kunst zit in beschrijven en inspecteren." },
        { slug: "van-prompt-naar-werkende-app", sources: [{ title: "OWASP Cheat Sheet Series, Insecure Direct Object Reference Prevention", url: "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html", accessed: "2026-11-30", note: "IDOR: toegang tot andermans gegevens door een id te veranderen; oplossing is een toegangscontrole per object" }, { title: "PostgreSQL documentatie, Constraints", url: "https://www.postgresql.org/docs/current/ddl-constraints.html", accessed: "2026-11-30", note: "check constraint, primary key en foreign key (referentiële integriteit)" }, { title: "Supabase, Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security", accessed: "2026-11-30", note: "policies per tabel en per actie; RLS aan zonder policies geeft niets vrij; auth.uid() geeft de id van wie vraagt" }], scene: "van-prompt-naar-werkende-app", version: 2, title: "Van prompt naar werkende app", kind: "watch-me-build", minutes: 30, summary: "Bouwles: een eenvoudige interne tool van beschrijving tot werkend prototype, inclusief wat we afkeuren en opnieuw laten doen.", video: { provider: "placeholder", id: "c7-prompt-to-app", durationSeconds: 1800 } },
      ],
      quiz: [
        { id: "c7m2q1", kind: "single", prompt: "Welke stap wordt het meest overgeslagen door beginners?", options: [{ id: "a", text: "Beschrijven" }, { id: "b", text: "Inspecteren: kijken wat er is gebouwd in plaats van alleen of het werkt", correct: true }, { id: "c", text: "Testen" }], explanation: "'Het werkt' is niet genoeg. Inspecteren betekent begrijpen wat er is gemaakt, welke data waar staat en wie erbij kan." },
      ],
    },
    {
      slug: "moderne-webstack",
      title: "De lagen van een moderne webapp",
      promise: "Je kunt een gesprek met een ontwikkelaar volgen.",
      lessons: [
        { slug: "frontend-backend-database-auth-hosting", sources: [{ title: "Supabase, Understanding API keys", url: "https://supabase.com/docs/guides/getting-started/api-keys", accessed: "2026-11-25", note: "publishable vs secret key; secret key omzeilt RLS en hoort nooit in een browser" }, { title: "Next.js, Environment variables", url: "https://nextjs.org/docs/app/guides/environment-variables", accessed: "2026-11-19", note: "alleen NEXT_PUBLIC_-variabelen komen in de browserbundel" }, { title: "Supabase, JSON Web Token (JWT)", url: "https://supabase.com/docs/guides/auth/jwts", accessed: "2026-11-30", note: "Supabase Auth geeft per sessie een JWT met de gebruikers-id (sub) en een vervaltijd (exp)" }], scene: "vijf-lagen-webapp", title: "Frontend, backend, database, authenticatie, hosting", kind: "explain", minutes: 18, summary: "Vijf lagen, elk met een taak. Met Next.js, Supabase en Vercel als concreet voorbeeld." },
      ],
      quiz: [
        { id: "c7m3q1", kind: "single", prompt: "Waar hoort de controle 'mag deze gebruiker deze gegevens zien' thuis?", options: [{ id: "a", text: "In de frontend" }, { id: "b", text: "In de backend en de database, nooit alleen in de frontend", correct: true }, { id: "c", text: "Bij de hosting" }], explanation: "Alles in de frontend kan door een gebruiker worden omzeild. Autorisatie hoort aan de kant die de gebruiker niet kan aanpassen." },
      ],
    },
    {
      slug: "apis",
      title: "API's",
      promise: "Je begrijpt een API-aanroep en kunt er zelf één doen.",
      lessons: [
        { slug: "endpoint-verzoek-antwoord-authenticatie-json", sources: [{ title: "MDN Web Docs, HTTP response status codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status", accessed: "2026-11-30", note: "betekenis van 200, 400, 401, 403, 404, 429 en 500, en de vijf klassen" }, { title: "Stripe Docs, Manage webhook endpoints", url: "https://docs.stripe.com/events/manage-webhook-endpoints", accessed: "2026-11-30", note: "zonder controle van de handtekening kan iemand nepberichten sturen; verifieer de signature vóór je iets doet" }], scene: "api-verzoek-en-antwoord", version: 2, title: "Endpoint, verzoek, antwoord, authenticatie, JSON", kind: "explain", minutes: 16, summary: "De vijf begrippen die elke API-uitleg gebruikt, met een beginnersvoorbeeld dat je zelf uitvoert." },
        { slug: "je-eerste-api-aanroep", sources: [{ title: "Open-Meteo, Weather Forecast API", url: "https://open-meteo.com/en/docs", accessed: "2026-11-30", note: "endpoint /v1/forecast, parameters latitude, longitude en current; geen sleutel nodig voor niet-commercieel gebruik; zonder latitude volgt statuscode 400 (zelf getest op 30-11-2026)" }, { title: "MDN Web Docs, HTTP response status codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status", accessed: "2026-11-30", note: "betekenis van 200, 400, 401, 403, 404, 429 en 500, en de vijf klassen" }], scene: "je-eerste-api-aanroep", version: 2, title: "Je eerste API-aanroep", kind: "exercise", minutes: 25, summary: "Haal gegevens op uit een openbare API en lees het antwoord. Geen code nodig." },
      ],
      quiz: [
        { id: "c7m4q1", kind: "single", prompt: "Wat is JSON?", options: [{ id: "a", text: "Een programmeertaal" }, { id: "b", text: "Een leesbaar formaat waarin systemen gegevens uitwisselen", correct: true }, { id: "c", text: "Een database" }], explanation: "JSON is de gemeenschappelijke taal van API's: namen met waarden (key-value-paren) die zowel mensen als machines kunnen lezen." },
      ],
    },
    {
      slug: "mcp",
      title: "MCP: Model Context Protocol",
      promise: "Je kunt MCP in gewone woorden uitleggen, en je weet waar de risico's zitten.",
      lessons: [
        { slug: "host-client-server-tools-en-context", sources: [{ title: "Model Context Protocol, Architecture overview", url: "https://modelcontextprotocol.io/docs/learn/architecture", accessed: "2026-11-30", note: "host, client (één per server) en server; tools, resources en prompts; berichten in JSON-RPC 2.0" }, { title: "Model Context Protocol, Understanding MCP servers", url: "https://modelcontextprotocol.io/docs/learn/server-concepts", accessed: "2026-11-30", note: "tools worden door het model gekozen, resources door de app, prompts door de gebruiker" }, { title: "Model Context Protocol, Specification: Tools", url: "https://modelcontextprotocol.io/specification/2025-06-18/server/tools", accessed: "2026-11-30", note: "er SHOULD altijd een mens zijn die een tool-aanroep kan weigeren; servers MUST input valideren en toegang beperken" }], scene: "mcp-host-client-server", version: 2, title: "Host, client, server, tools en resources", kind: "explain", minutes: 18, summary: "Hoe een AI-assistent via MCP veilig bij jouw systemen en gegevens kan. De onderdelen en wie wat mag." },
        { slug: "permissies-en-beveiligingsgrenzen", sources: [{ title: "OWASP GenAI Security Project, LLM01:2025 Prompt Injection", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/", accessed: "2026-11-30", note: "definitie van (indirecte) prompt injection; onduidelijk of sluitende bescherming bestaat; minimale rechten en menselijke goedkeuring" }, { title: "OWASP GenAI Security Project, LLM06:2025 Excessive Agency", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/", accessed: "2026-11-30", note: "te veel functies, rechten of zelfstandigheid; beperk tools, rechten en laat een mens goedkeuren" }, { title: "Model Context Protocol, Specification: Tools", url: "https://modelcontextprotocol.io/specification/2025-06-18/server/tools", accessed: "2026-11-30", note: "er SHOULD altijd een mens zijn die een tool-aanroep kan weigeren; servers MUST input valideren en toegang beperken" }], scene: "permissies-en-beveiligingsgrenzen", version: 2, title: "Permissies en beveiligingsgrenzen", kind: "read", minutes: 14, summary: "Wat een MCP-server mag, wie dat bepaalt, en waarom 'de AI kan overal bij' nooit het ontwerp mag zijn." },
        { slug: "praktische-scenarios-voor-een-klein-bedrijf", sources: [{ title: "Lewis e.a., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)", url: "https://arxiv.org/abs/2005.11401", accessed: "2026-11-30", note: "het onderzoek dat RAG introduceerde: eerst relevante tekst opzoeken, dan het antwoord genereren" }, { title: "EUR-Lex, Algemene verordening gegevensbescherming (AVG)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", accessed: "2026-11-30", note: "artikel 28: verwerking door een verwerker wordt geregeld in een overeenkomst (verwerkersovereenkomst)" }, { title: "Model Context Protocol, Understanding MCP servers", url: "https://modelcontextprotocol.io/docs/learn/server-concepts", accessed: "2026-11-30", note: "tools worden door het model gekozen, resources door de app, prompts door de gebruiker" }], scene: "praktische-scenarios-voor-een-klein-bedrijf", version: 2, title: "Praktische scenario's voor een klein bedrijf", kind: "read", minutes: 12, summary: "Assistent leest je agenda, je CRM, je documentatie. Wat dat oplevert en wat je eerst regelt." },
      ],
      quiz: [
        { id: "c7m5q1", kind: "single", prompt: "Wat doet een MCP-server?", options: [{ id: "a", text: "Het is een AI-model" }, { id: "b", text: "Het stelt tools en gegevens (resources) van een systeem beschikbaar aan een AI-assistent, binnen afgesproken grenzen", correct: true }, { id: "c", text: "Het host je website" }], explanation: "De server is de bemiddelaar tussen jouw systeem en de assistent. Welke tools hij aanbiedt en met welke rechten, bepaal jij." },
        { id: "c7m5q2", kind: "scenario", prompt: "Je geeft een assistent via MCP toegang tot je boekhouding met alle rechten, 'voor het gemak'. Wat is het probleem?", options: [{ id: "a", text: "Geen, het is handig" }, { id: "b", text: "Least privilege: geef alleen lezen en alleen wat nodig is, want anders heeft een fout of misbruik volledige impact", correct: true }, { id: "c", text: "Het is te traag" }], explanation: "Rechten zijn een ontwerpbeslissing. Begin met lezen, en voeg schrijven pas toe met een goedkeuringsstap waarin een mens bevestigt (human-in-the-loop)." },
      ],
    },
    {
      slug: "database-en-supabase",
      title: "Database en Supabase",
      promise: "Je snapt tabellen, relaties, authenticatie en RLS.",
      lessons: [
        { slug: "tabellen-relaties-en-authenticatie", sources: [{ title: "PostgreSQL documentatie, Constraints", url: "https://www.postgresql.org/docs/current/ddl-constraints.html", accessed: "2026-11-30", note: "check constraint, primary key en foreign key (referentiële integriteit)" }, { title: "Supabase, JSON Web Token (JWT)", url: "https://supabase.com/docs/guides/auth/jwts", accessed: "2026-11-30", note: "Supabase Auth geeft per sessie een JWT met de gebruikers-id (sub) en een vervaltijd (exp)" }], scene: "tabellen-relaties-authenticatie", version: 2, title: "Tabellen, relaties en authenticatie", kind: "explain", minutes: 16, summary: "Hoe gegevens zijn georganiseerd en hoe een systeem weet wie je bent." },
        { slug: "row-level-security-uitgelegd", sources: [{ title: "Supabase, Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security", accessed: "2026-11-30", note: "policies per tabel en per actie; RLS aan zonder policies geeft niets vrij; auth.uid() geeft de id van wie vraagt" }, { title: "Supabase, Understanding API keys", url: "https://supabase.com/docs/guides/getting-started/api-keys", accessed: "2026-11-30", note: "publishable key mag in de browser en werkt binnen RLS; secret key omzeilt RLS en hoort alleen op de server; opvolgers van anon en service_role" }, { title: "Lovable, Project security view", url: "https://docs.lovable.dev/features/security-view", accessed: "2026-11-30", note: "controles vóór publicatie op toegangsregels van de database; vinden veelvoorkomende problemen, geven geen garantie" }], scene: "row-level-security-uitgelegd", version: 2, title: "Row Level Security uitgelegd", kind: "explain", minutes: 14, summary: "De regel die bepaalt welke rijen een gebruiker mag zien. Waarom dit niet optioneel is bij klantgegevens." },
      ],
      quiz: [
        { id: "c7m6q1", kind: "single", prompt: "Wat doet Row Level Security?", options: [{ id: "a", text: "Het versleutelt de database" }, { id: "b", text: "Het beperkt per gebruiker welke rijen hij mag lezen of wijzigen, afgedwongen in de database zelf", correct: true }, { id: "c", text: "Het maakt back-ups" }], explanation: "RLS is de laatste verdedigingslinie: ook als de app een fout maakt, geeft de database geen rijen vrij die niet van de gebruiker zijn. De regels heten policies, per tabel en per actie." },
      ],
    },
    {
      slug: "beveiliging",
      title: "Beveiliging",
      promise: "Je kent de regels die je nooit overslaat.",
      lessons: [
        { slug: "omgevingsvariabelen-autorisatie-validatie-least-privilege", sources: [{ title: "Next.js, Environment variables", url: "https://nextjs.org/docs/app/guides/environment-variables", accessed: "2026-11-30", note: "standaard alleen op de server; met NEXT_PUBLIC_ wordt de waarde bij het bouwen in de browsercode gezet" }, { title: "Lovable, Security best practices for Lovable apps", url: "https://docs.lovable.dev/tips-tricks/security-best-practices", accessed: "2026-11-30", note: "basis-RLS wordt automatisch gezet maar moet je vroeg controleren; geheimen in frontend-code gelden als gelekt; input op de server valideren" }, { title: "OWASP GenAI Security Project, LLM05:2025 Improper Output Handling", url: "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/", accessed: "2026-11-30", note: "modeloutput valideren vóór gebruik; behandel het model als elke andere gebruiker" }], scene: "vier-beveiligingsregels", version: 2, title: "Omgevingsvariabelen, autorisatie, validatie, least privilege", kind: "explain", minutes: 16, summary: "Vier regels. Sleutels nooit in code, controleer rechten aan de serverkant, vertrouw geen input, en least privilege: geef alleen de rechten die een taak echt nodig heeft." },
        { slug: "eindproject-mijn-eerste-ai-enabled-business-app", sources: [{ title: "OWASP GenAI Security Project, LLM05:2025 Improper Output Handling", url: "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/", accessed: "2026-11-30", note: "modeloutput valideren vóór gebruik; behandel het model als elke andere gebruiker" }, { title: "Supabase, Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security", accessed: "2026-11-30", note: "policies per tabel en per actie; RLS aan zonder policies geeft niets vrij; auth.uid() geeft de id van wie vraagt" }, { title: "Lovable, Security best practices for Lovable apps", url: "https://docs.lovable.dev/tips-tricks/security-best-practices", accessed: "2026-11-30", note: "basis-RLS wordt automatisch gezet maar moet je vroeg controleren; geheimen in frontend-code gelden als gelekt; input op de server valideren" }], scene: "eindproject-mijn-eerste-ai-enabled-business-app", version: 2, title: "Eindproject: Mijn eerste bedrijfsapp met AI", kind: "project", minutes: 60, summary: "Kies uit drie startprojecten, schrijf de specificatie (doel, gebruikers, gegevens, rechten, AI-stap, risico's) en bouw een prototype." },
      ],
      quiz: [
        { id: "c7m7q1", kind: "scenario", prompt: "Je AI-codeertool zet je API-sleutel direct in de frontend-code 'zodat het werkt'. Wat doe je?", options: [{ id: "a", text: "Laten staan, het werkt" }, { id: "b", text: "Verwijderen en via een omgevingsvariabele aan de serverkant laten lopen", correct: true }, { id: "c", text: "De sleutel hernoemen" }], explanation: "Alles in de frontend is openbaar. Een sleutel daar is een sleutel voor iedereen. Dit is een bekende fout in AI-gegenereerde apps." },
      ],
    },
  ],
  resources: [
    { title: "App-specificatie (sjabloon)", kind: "template", description: "Doel, gebruikers, gegevens, rechten, AI-stap, risico's.", purpose: "Beschrijf je app op één pagina vóór je gaat bouwen, zodat rechten en risico's vanaf het begin kloppen.", file: "app-specificatie.md" },
    { title: "Drie startprojecten", kind: "workbook", description: "Interne kennisassistent, eenvoudig klantportaal, offertegenerator. Elk met een uitgewerkte specificatie.", purpose: "Kies een eerste app en begin met een specificatie die al grotendeels is uitgewerkt.", file: "startprojecten.md" },
    { title: "Beveiligingschecklist voor AI-gegenereerde apps", kind: "checklist", description: "Wat je controleert vóór je iets met echte gegevens gebruikt.", purpose: "Controleer of je AI-gebouwde app veilig is voordat er echte klant- of medewerkersgegevens in komen.", file: "beveiligingschecklist.md" },
  ],
  finalProject: {
    title: "Mijn eerste bedrijfsapp met AI",
    description: "Een specificatie en werkend prototype van een app die een echt probleem in je bedrijf oplost.",
    deliverables: ["Specificatie", "Datamodel met rechten", "Werkend prototype", "Beveiligingschecklist afgevinkt"],
  },
  status: "published",
  publishedAt: "2026-10-01",
  updatedAt: "2026-10-01",
  reviewedAt: "2026-10-01",
  contentVersion: 1,
};
