/**
 * AI Use Case Library. Editorial, consistent with the Automation Map and the
 * courses. Each case: what, for whom, complexity, risk, human oversight,
 * and the course that teaches it. No vendor names in the data.
 */
export type UseCase = {
  id: string;
  title: string;
  what: string;
  industry: Array<"dienstverlening" | "handel" | "techniek" | "creatief" | "zorg-coaching" | "horeca-retail" | "alle">;
  team: Array<"solo" | "klein" | "mkb">;
  func: "marketing" | "sales" | "service" | "operations" | "finance" | "hr" | "kennis" | "it";
  complexity: 1 | 2 | 3;
  risk: 1 | 2 | 3;
  oversight: string;
  course: string;
};

export const useCases: UseCase[] = [
  { id: "mail-concepten", title: "Conceptantwoorden op veelgestelde klantvragen", what: "Een assistent maakt per binnenkomende vraag een concept op basis van je eigen kennisbank; een medewerker leest, past aan en verstuurt.", industry: ["alle"], team: ["solo", "klein", "mkb"], func: "service", complexity: 1, risk: 1, oversight: "Mens verstuurt altijd; aanpassingspercentage wekelijks tellen.", course: "ai-klantcontact" },
  { id: "mail-triage", title: "Inkomende mail sorteren en doorsturen", what: "Deel in vijf categorieën in en stuur door naar de juiste collega; onzeker gaat naar een handmatige map.", industry: ["alle"], team: ["klein", "mkb"], func: "operations", complexity: 2, risk: 1, oversight: "Foutlabels wekelijks bekijken.", course: "ai-automatiseren" },
  { id: "offertes", title: "Offertes schrijven uit een vast skelet", what: "Bedragen uit je eigen systeem; de assistent schrijft de toelichting in je toon.", industry: ["dienstverlening", "techniek", "creatief"], team: ["solo", "klein", "mkb"], func: "sales", complexity: 1, risk: 2, oversight: "Bedragen handmatig gecontroleerd; mens verstuurt.", course: "ai-assistenten" },
  { id: "leadflow", title: "Website-leads indelen en opvolgen", what: "Formulier → indeling warm/info/spam → CRM → conceptmail → mens verstuurt.", industry: ["alle"], team: ["klein", "mkb"], func: "sales", complexity: 2, risk: 2, oversight: "Goedkeuring vóór elke verzonden mail.", course: "ai-automatiseren" },
  { id: "reviews", title: "Reviews clusteren tot thema's", what: "Wekelijks alle nieuwe reviews indelen op thema met drie citaten per thema.", industry: ["horeca-retail", "handel", "dienstverlening"], team: ["solo", "klein", "mkb"], func: "marketing", complexity: 1, risk: 1, oversight: "Steekproef lezen.", course: "ai-marketing" },
  { id: "stemprofiel-content", title: "Een maand content uit één kernidee", what: "Kernstuk uit een dictaat, daarna posts, nieuwsbrief en fragmenten in je stemprofiel.", industry: ["alle"], team: ["solo", "klein"], func: "marketing", complexity: 1, risk: 1, oversight: "Redactie per stuk; vijf plekken waar modellen verzinnen.", course: "ai-content" },
  { id: "vergaderingen", title: "Vergaderingen samenvatten met acties", what: "Transcript → samenvatting, besluiten en acties met naam, als concept naar deelnemers.", industry: ["alle"], team: ["klein", "mkb"], func: "kennis", complexity: 1, risk: 1, oversight: "Deelnemers controleren acties.", course: "ai-assistenten" },
  { id: "kennisbank-zoeken", title: "Zoeken in eigen documentatie", what: "Een assistent beantwoordt interne vragen uitsluitend uit je handboeken, met bron.", industry: ["alle"], team: ["klein", "mkb"], func: "kennis", complexity: 2, risk: 1, oversight: "Bron altijd zichtbaar; eigenaar per onderwerp.", course: "ai-klantcontact" },
  { id: "facturen", title: "Inkoopfacturen uitlezen en klaarzetten", what: "Gegevens uit PDF's halen en klaarzetten in het boekhoudpakket — niet boeken.", industry: ["alle"], team: ["klein", "mkb"], func: "finance", complexity: 2, risk: 2, oversight: "Bevestiging vóór boeking; software rekent.", course: "ai-automatiseren" },
  { id: "afspraken", title: "Afspraakbevestigingen en herinneringen", what: "Bij een nieuwe afspraak automatisch bevestigen en 24 uur vooraf herinneren.", industry: ["dienstverlening", "zorg-coaching", "techniek"], team: ["solo", "klein", "mkb"], func: "operations", complexity: 1, risk: 1, oversight: "Ontdubbelen op afspraak-id.", course: "ai-automatiseren" },
  { id: "geo-pagina", title: "Dienstenpagina herschrijven als antwoord", what: "Vraag in de kop, antwoord in de eerste alinea, bewijs uit eigen praktijk, auteur en datum.", industry: ["alle"], team: ["solo", "klein", "mkb"], func: "marketing", complexity: 1, risk: 1, oversight: "Feiten en cijfers zelf gecontroleerd.", course: "seo-geo-ai-search" },
  { id: "monitorset", title: "AI-zichtbaarheid maandelijks meten", what: "Tien klantvragen, drie keer per maand in twee assistenten; vermelding en citatie als aandeel.", industry: ["alle"], team: ["solo", "klein", "mkb"], func: "marketing", complexity: 1, risk: 1, oversight: "Vaste methode; geen conclusies na één meting.", course: "seo-geo-ai-search" },
  { id: "interne-tool", title: "Interne tool in plaats van een spreadsheet", what: "Uren, projecten of checklists als kleine app, beschreven in gebruikers, taken en data.", industry: ["creatief", "dienstverlening", "techniek"], team: ["klein", "mkb"], func: "it", complexity: 2, risk: 2, oversight: "Vier controles vóór echte data; review bij klantgegevens.", course: "bouwen-met-ai" },
  { id: "intake-formulier", title: "Intakeformulier met logica", what: "Vervolgvragen afhankelijk van antwoorden; geen opslag van gevoelige gegevens, resultaat per mail.", industry: ["zorg-coaching", "dienstverlening"], team: ["solo", "klein"], func: "sales", complexity: 2, risk: 2, oversight: "Geen bijzondere persoonsgegevens opslaan.", course: "bouwen-met-ai" },
  { id: "vacature", title: "Vacatureteksten verbeteren", what: "Duidelijker, zonder jargon, minder onnodig afschrikken. Niet: kandidaten rangschikken.", industry: ["alle"], team: ["klein", "mkb"], func: "hr", complexity: 1, risk: 1, oversight: "Mens publiceert; nooit AI als beslisser over mensen.", course: "ai-operating-system" },
  { id: "beleid-a4", title: "AI-beleid op één A4", what: "Goedgekeurde tools, groen/oranje/rood gegevens, controle vóór verzending, eigenaar.", industry: ["alle"], team: ["klein", "mkb"], func: "operations", complexity: 1, risk: 1, oversight: "Halfjaarlijkse herziening.", course: "ai-operating-system" },
  { id: "gespreksvoorbereiding", title: "Gespreksvoorbereiding uit openbare bronnen", what: "Vóór een eerste klantgesprek: tien regels over het bedrijf, met bronnen, in de agenda.", industry: ["dienstverlening", "creatief", "techniek"], team: ["solo", "klein", "mkb"], func: "sales", complexity: 2, risk: 1, oversight: "Alleen lezen; mens leest vóór het gesprek.", course: "ai-automatiseren" },
  { id: "campagnevarianten", title: "Campagnevarianten per kanaal uit één briefing", what: "Markt, doelgroep, probleem, aanbod als briefing; varianten per kanaal om uit te kiezen.", industry: ["alle"], team: ["solo", "klein", "mkb"], func: "marketing", complexity: 1, risk: 1, oversight: "Mens kiest op criteria, niet op indruk.", course: "ai-marketing" },
  { id: "zelfservice", title: "Zelfservice-assistent voor de drie simpelste vragen", what: "Pas na maanden conceptantwoorden zonder correctie; altijd met escalatie naar een mens.", industry: ["handel", "horeca-retail", "dienstverlening"], team: ["klein", "mkb"], func: "service", complexity: 3, risk: 3, oversight: "Vijf signalen om door te zetten naar een mens; klant weet dat het een systeem is.", course: "ai-klantcontact" },
  { id: "roadmap", title: "AI-roadmap in vier fasen", what: "Inventariseren, één snelle winst, structuur, opschalen — met toegangseisen en ROI in vijf soorten.", industry: ["alle"], team: ["klein", "mkb"], func: "operations", complexity: 2, risk: 1, oversight: "Kwartaalreview met het team.", course: "ai-operating-system" },
];

export const USE_CASE_FUNC_LABEL: Record<UseCase["func"], string> = { marketing: "Marketing", sales: "Verkoop", service: "Klantenservice", operations: "Bedrijfsvoering", finance: "Financiën", hr: "HR", kennis: "Kennis", it: "IT" };
export const USE_CASE_INDUSTRY_LABEL: Record<string, string> = { alle: "Alle sectoren", dienstverlening: "Dienstverlening", handel: "Handel en webshops", techniek: "Techniek en installatie", creatief: "Creatief en bureaus", "zorg-coaching": "Zorg en coaching", "horeca-retail": "Horeca en winkels" };
