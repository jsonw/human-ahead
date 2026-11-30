# F. AI Literacy Competency Matrix en curriculumarchitectuur

Audit Human Ahead, 30 november 2026. Onderzoeker 6 (prefix `lit`). Beoordelingsonderdelen 10 (AI-literacy-ontwikkeling) en 11 (praktische leerwaarde, curriculumniveau).

Herkomstcodes: **O** geobserveerd in de browser (productie-build op http://localhost:3211), **C** uit code of content, **R** uit primaire bron, **I** professionele interpretatie, **V** te valideren met echte gebruikers. Prioriteit P0 tot P3.

---

## 0. Samenvatting

Human Ahead leert inhoudelijk veel van wat de kaders onder AI-geletterdheid verstaan: wat een taalmodel doet en waarom het verzint, hoe je het instrueert, hoe je uitkomsten controleert, wat wel en niet in een AI-tool mag, hoe je menselijke controle inbouwt en hoe je als bedrijf afspraken maakt. De stof is overwegend correct en actueel. Cursus 9 verwerkt zelfs de AI-omnibus van juli 2026 juist (C: `src/content/lessons/ai-operating-system/persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers.mdx:62-67`).

Het platform maakt AI-geletterdheid alleen niet tot een zichtbaar en toetsbaar leerdoel. Drie dingen wegen het zwaarst:

1. **Er is bijna geen bewijs van beheersing.** Wat op de server wordt vastgelegd, is een zelf aangevinkte lesafronding en een meerkeuzequiz per module met directe feedback en onbeperkt opnieuw proberen. Oefeningen en eindprojecten worden niet ingeleverd of beoordeeld. De tabel `exercise_submissions` bestaat (`supabase/migrations/0001_schema.sql:327`) maar wordt nergens in `src/` gebruikt (C). **P1, structureel.**
2. **Eindprojecten worden voorgedaan, niet gedaan.** In 7 van de 9 eindprojectlessen zegt de opening "Je volgt [fictief bedrijf]…". Alleen cursus 2 en 7 laten de cursist zelf bouwen en testen (C: `opening.doing` van de projectscènes, zie §5.3; O: `/app/courses/ai-voor-ondernemers/tien-kansen-voor-je-bedrijf` toont "Je volgt een coach van agenda naar tien kansen en beantwoordt één controlevraag"). **P1, contentrework.**
3. **De routekeuze werkt niet zoals ze belooft.** De onboarding zegt "Je antwoorden bepalen je eerste aanbevolen route", maar persona en ervaring worden genegeerd. Iedereen krijgt "AI voor ondernemers" als eerste cursus (C: `src/lib/learning.ts:62-79`). De route "Groei & marketing" slaat cursus 2 over, terwijl cursus 4 en 5 die als voorkennis eisen. "Zelf bouwen" en "Automatiseren" bevatten exact dezelfde vier cursussen (C: `src/content/paths.ts:15,22,36`; O: `/courses`). **P1, quick win plus structureel.**

Daarnaast ontbreken enkele kernonderdelen van AI-geletterdheid (AI-gegenereerde content en deepfakes herkennen, meegaandheid van modellen, prompt injection voor niet-bouwers, een voorstel van een leverancier beoordelen). De credentials zeggen meer dan de onderliggende toetsing draagt ("Wat de houder heeft geleerd" bij een deelnamebewijs).

Voorgestelde scores: **10 AI-literacy-ontwikkeling: 6/10. 11 Praktische leerwaarde (curriculum): 5/10.** Onderbouwing in §11.

---

## 1. Werkwijze

| Wat | Hoe | Herkomst |
|---|---|---|
| Kaders | Primaire bronnen opgehaald (Europese Commissie, AI Act Service Desk, UNESCO, JRC, NIST, Europees platform digitale vaardigheden). EUR-Lex zelf gaf een botcontrole (WAF-challenge); de wettekst van artikel 4 is daarom gelezen via de AI Act Service Desk van de Commissie, die de gewijzigde passages markeert. | R |
| Aanbod | Scripts in `scratchpad/audit-scripts/lit/` lezen alle 9 cursussen, 172 lessen, 170 scènes, alle quizvragen, werkstukken, leerroutes en credentials via de echte contentmodules (tsx). Onderwerpzoektocht met reguliere expressies over 520 contentbestanden. | C |
| Browser | Playwright op 1440x900 met consentcookie: `/courses`, `/academy`, `/tools/keuzehulp`, `/courses/ai-voor-ondernemers`, `/teams`, `/verify/<code>` (twee demobewijzen), via `/demo`: `/app`, `/app/paths/start-hier`, `/app/paths/ai-builder`, `/app/learn`, `/app/onboarding`, `/app/onboarding/klaar`, `/app/certificates`, `/app/achievements`, twee lessen van cursus 1. | O |
| Niet gedaan | Het onboardingformulier zelf kon ik niet invullen: in de demo is de onboarding al afgerond en `/app/onboarding` stuurt door naar `/app` (O). De logica is uit de code gelezen. Geen echte gebruikers gesproken; alles onder V is hypothese. | |

---

## 2. Referentiekaders

### 2.1 EU AI-verordening (Verordening (EU) 2024/1689), artikel 3 punt 56 en artikel 4 (R)

**Definitie (artikel 3, punt 56).** AI-geletterdheid is "skills, knowledge and understanding" waarmee aanbieders, gebruiksverantwoordelijken en betrokken personen, rekening houdend met hun rechten en plichten, AI-systemen geïnformeerd inzetten en zich bewust worden van "the opportunities and risks of AI and possible harm it can cause". Bron: AI Act Service Desk, artikel 3, https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3 . Officiële tekst: https://eur-lex.europa.eu/eli/reg/2024/1689/oj .

**Artikel 4, zoals gewijzigd door de Digital Omnibus on AI (Verordening (EU) 2026/1744).** Lid 1: aanbieders en gebruiksverantwoordelijken "shall take measures to support the development of AI literacy" van hun personeel en anderen die namens hen AI-systemen bedienen of gebruiken, rekening houdend met technische kennis, ervaring, opleiding en context, en met de personen op wie de systemen worden gebruikt. Nieuw is de zin dat de plicht niet vereist dat een bepaald niveau van AI-geletterdheid van een individu wordt gegarandeerd. Lid 2: Commissie en lidstaten ondersteunen, "in particular SMEs", en de Commissie publiceert praktische voorbeelden. Lid 3: de AI-board stelt aanbevelingen op, "taking into account European competence frameworks". Bron: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 (passages gemarkeerd als AMENDED). De oorspronkelijke tekst eiste dat organisaties "to their best extent" zorgden voor een "sufficient level" van AI-geletterdheid.

**Data.** Artikel 4 geldt sinds 2 februari 2025. Volgens de Q&A van de Commissie houden nationale markttoezichthouders vanaf 2 augustus 2026 toezicht. De omnibus is volgens een secundaire bron op 8 juli 2026 vastgesteld, op 24 juli 2026 gepubliceerd in het Publicatieblad (L-serie) en op 27 juli 2026 in werking getreden (https://www.nicfab.eu/en/posts/digital-omnibus-ai-official-journal/ , ELI http://data.europa.eu/eli/reg/2026/1744/oj ). De Q&A van de Commissie spreekt van "mid-July 2026". Beide passen bij "juli 2026" in de lesstof. De publicatiedatum kon ik niet zelf op EUR-Lex controleren.

**AI Office / Commissie, Q&A over AI-geletterdheid** (https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers , bijgewerkt 26 november 2026):
- Geen certificaat verplicht. Een interne registratie van trainingen en andere maatregelen volstaat.
- Vier stappen als minimum: algemeen begrip van AI in de organisatie, bepalen of je aanbieder of gebruiker bent, de risico's van de gebruikte systemen beoordelen, en maatregelen afstemmen op kennis, context en doel van gebruik, inclusief juridische en ethische aspecten.
- Ook wie medewerkers ChatGPT laat gebruiken voor teksten of vertalingen valt eronder. Medewerkers horen de specifieke risico's te kennen, zoals hallucinatie.

**Betekenis voor Human Ahead (I).** Vrijwel elke klant (een ondernemer die AI-tools laat gebruiken) is gebruiksverantwoordelijke en moet maatregelen nemen. Human Ahead kan zo'n maatregel zijn, maar mag niet suggereren dat een cursus of certificaat "voldoet aan artikel 4". Het artikel vraagt passend bij rol en context, en lid 3 verwijst expliciet naar Europese competentiekaders. Een competentiemodel dat aansluit op die kaders is dus een inhoudelijk sterke, eerlijke positionering.

### 2.2 UNESCO AI competency frameworks, 2024 (R)

- **Voor studenten** (8 augustus 2024): 12 competenties in vier dimensies (human-centred mindset, ethics of AI, AI techniques and applications, AI system design) en drie niveaus: Understand, Apply, Create. https://www.unesco.org/en/articles/ai-competency-framework-students , pdf https://unesdoc.unesco.org/ark:/48223/pf0000391105_eng
- **Voor docenten** (8 augustus 2024): vijf dimensies (human-centred mindset, ethics of AI, AI foundations and applications, AI pedagogy, AI for professional learning) en drie niveaus: Acquire, Deepen, Create. https://www.unesco.org/en/articles/ai-competency-framework-teachers

Relevant (I): de driedeling begrijpen, toepassen, zelf ontwerpen is een bruikbaar niveaumodel voor volwassen professionals. De dimensies mens en ethiek staan in UNESCO naast techniek, niet erachter. Bij Human Ahead zit ethiek vooral in cursus 9 en verspreid in waarschuwingen.

### 2.3 OECD en Europese Commissie: AI Literacy Framework (R)

Gezamenlijk kader van de Europese Commissie en de OECD, definitief gepresenteerd op 18 juni 2026, bedoeld voor primair en voortgezet onderwijs. Vier domeinen: engaging with AI, creating with AI, managing AI, shaping AI. Negentien competenties in kennis, vaardigheden en houding. Niet bindend; basis voor de PISA-meting van media- en AI-geletterdheid in 2029. https://digital-skills-jobs.europa.eu/en/latest/news/new-ai-literacy-framework-common-reference-integrating-ai-literacy-education , kader: https://ailiteracyframework.org/

Relevant (I): dit is een schoolkader, geen kader voor ondernemers. De vier domeinen vertalen wel goed: met AI omgaan (begrijpen, herkennen, controleren), met AI maken (gebruiken, ontwikkelen), AI managen (beslissen, verantwoord toepassen) en AI mee vormgeven (bijblijven, meepraten). Noem het niet als norm waaraan Human Ahead voldoet.

### 2.4 DigComp 2.2 (2022) en DigComp 3.0 (2025) (R)

- **DigComp 2.2** (JRC, Vuorikari, Kluzer, Punie, 17 maart 2022) voegde meer dan 250 nieuwe voorbeelden van kennis, vaardigheden en houdingen toe, waaronder hoe burgers met AI-systemen omgaan. https://publications.jrc.ec.europa.eu/repository/handle/JRC128415
- **DigComp 3.0** (JRC, 27 november 2025) is de opvolger. AI-competentie, inclusief generatieve AI, zit nu door alle competentiegebieden heen, naast cyberveiligheid, digitale rechten, welzijn en desinformatie; meer dan 500 nieuwe leeruitkomsten. https://joint-research-centre.ec.europa.eu/jrc-news-and-updates/european-commission-updates-its-digital-competence-framework-digcomp-2025-11-27_en

Relevant (I): DigComp 2.2 is in 2026 niet meer de actuele versie; verwijs naar 3.0. DigComp behandelt AI als onderdeel van gewone digitale competentie (informatie beoordelen, veiligheid, rechten, desinformatie). Juist die burgerkant (AI-content en desinformatie herkennen) ontbreekt bij Human Ahead (§6).

### 2.5 NIST AI Risk Management Framework 1.0 (R)

Vrijwillig kader, 26 januari 2023. Vier functies: Govern (risicocultuur en verantwoordelijkheden, dwars door alles heen), Map (context vaststellen om risico's te kaderen), Measure (risico's analyseren, beoordelen, benchmarken en monitoren), Manage (middelen toewijzen aan de in kaart gebrachte en gemeten risico's). Zeven kenmerken van betrouwbare AI: valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; fair with harmful bias managed. Generative AI Profile (NIST AI 600-1) sinds 26 juli 2024. https://www.nist.gov/itl/ai-risk-management-framework , https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ , https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/

Relevant (I): Amerikaans en organisatiegericht, maar de vier functies zijn een goede kapstok voor de beslis- en organisatiecompetenties (cursus 1 module 4 en 5, cursus 9). "Measure" is bij Human Ahead het zwakst uitgewerkt buiten SEO en klantcontact: een eenvoudige testset voor je eigen AI-gebruik ontbreekt als algemene vaardigheid.

### 2.6 Multimedia learning (Mayer) (R)

Mayer, R. E., *Multimedia Learning*, derde druk, Cambridge University Press (copyright 2020, eerste publicatie 2021 volgens de front matter: https://assets.cambridge.org/97813166/38088/frontmatter/9781316638088_frontmatter.pdf ). Principes gegroepeerd in drie doelen: overbodige verwerking verminderen (coherence, signaling, redundancy, spatial en temporal contiguity), essentiële verwerking sturen (segmenting, pre-training, modality) en generatieve verwerking bevorderen (onder meer personalization en embodiment). Zie ook *The Cambridge Handbook of Multimedia Learning*, derde druk.

Relevant (I): de scènes passen segmenting en signaling toe (stappen, momenten, uitgelichte objecten). Voor AI-geletterdheid telt vooral pre-training: begrippen als token, context, trainingsdata en hallucinatie moeten vóór de toepassing stevig staan. De kernles over hallucinaties is juist de enige van module 1 die nog geen scène heeft (§6, G11). De inhoudelijke visuele beoordeling ligt bij onderzoekers E en de LMS-collega's.

---

## 3. Competentiemodel

Acht domeinen, drie niveaus. Niveau 1 komt overeen met UNESCO Understand, niveau 2 met Apply, niveau 3 met Create (I).

| Domein | Niveau 1 Kennismaken | Niveau 2 Toepassen | Niveau 3 Zelfstandig en ontwerpen | Kaders |
|---|---|---|---|---|
| **B. Begrijpen** | Uitleggen wat een taalmodel doet (voorspellen, geen opzoeken), wat trainingsdata en context zijn | Gedrag van een assistent verklaren uit context, geheugen en bronkoppeling (RAG) | De techniek onder een toepassing uitleggen aan een collega of leverancier (API, workflow, MCP) | AI Act art. 3(56); Q&A "general understanding"; UNESCO techniques; OECD-EC engaging |
| **H. Herkennen** | Soorten AI-systemen onderscheiden (chatbot, assistent, agent, answer engine); hype van werkelijkheid scheiden | AI herkennen in eigen tools en leveranciersproducten; AI-gegenereerde content en manipulatie herkennen | Een AI-claim van een leverancier of in de media onderbouwd weerleggen of bevestigen | DigComp 3.0 (desinformatie); OECD-EC engaging |
| **G. Gebruiken** | Een goede opdracht geven (doel, context, grenzen, vorm) | Patronen, iteratie en sparren kiezen voor eigen taken | Een herbruikbare assistent of werkwijze inrichten die anderen kunnen gebruiken | OECD-EC creating; UNESCO apply |
| **C. Controleren** | De vijf plekken kennen waar een model verzint; bron en cijfer controleren | Een uitkomst systematisch nalopen; bias en meegaandheid herkennen | Een kleine testset en kwaliteitsmaat voor eigen AI-gebruik opzetten en bijhouden | NIST Measure, valid and reliable; Q&A hallucinatie |
| **V. Verantwoord toepassen** | Weten wat niet in een gratis AI-account hoort; weten dat de AI-verordening bestaat | Gegevens indelen, menselijke controle en transparantie naar klanten inrichten | Afspraken, rechten en beveiliging (least privilege, prompt injection) ontwerpen | AI Act art. 4 en 50; AVG; NIST Govern, Map; UNESCO ethics |
| **K. Beslissen** | Weten waar AI wel en geen waarde toevoegt | Use cases prioriteren, model of tool kiezen op criteria, ROI eerlijk inschatten | Een AI-voorstel of roadmap beoordelen, met risico's, kosten en eigenaar | NIST Map, Manage; OECD-EC managing |
| **O. Zelfstandig ontwikkelen** | Een eenvoudige workflow of assistent nabouwen | Een eigen workflow, assistent of prototype bouwen en testen | Een oplossing ontwerpen met uitzonderingspad, monitoring en overdracht | UNESCO AI system design; OECD-EC creating, shaping |
| **L. Bijblijven** | Keuzes dateren en weten dat ze verouderen | Een nieuwe tool of ontwikkeling toetsen aan vaste criteria | Een leerplan voor jezelf of je team opstellen en onderhouden | UNESCO professional learning; OECD-EC shaping; Q&A afstemming op context |

---

## 4. Het aanbod in cijfers (C)

Bron: `scratchpad/audit-scripts/lit/courses.txt` en `scene-stats.json`, gegenereerd uit `src/content/courses/*.ts` en het scèneregister.

| # | Cursus | Niveau | Lessen | Minuten | Beoordeelde quizvragen | Kennischecks in scènes | Interactieve oefening (practice) | Eindproject door cursist zelf? |
|---|---|---|---|---|---|---|---|---|
| 1 | AI voor ondernemers | Beginner | 21 | 344 | 12 | 19 | 0 | Nee, "Je volgt coach Mira" |
| 2 | Werken met ChatGPT, Claude & AI-assistenten | Beginner | 21 | 400 | 12 | 20 | 0 | Ja, testverslag |
| 3 | SEO + GEO | Gevorderd | 39 | 750 | 21 | 41 | 0 | Nee, "Je volgt hoe Studio Noord" |
| 4 | Marketing met AI | Gevorderd | 18 | 369 | 7 | 18 | 1 les | Nee, "Je volgt Sam" |
| 5 | Content maken met AI | Gevorderd | 14 | 346 | 6 | 14 | 0 | Nee, "Je volgt een interieurstudio" |
| 6 | Automatiseren met AI, n8n & Make | Gevorderd | 18 | 383 | 8 | 19 | 0 | Deels, "Je loopt de vijf onderdelen langs" |
| 7 | Bouwen met AI | Gevorderd | 14 | 281 | 8 | 15 | 0 | Ja, prototype met nepgegevens |
| 8 | AI voor klantcontact | Gevorderd | 13 | 305 | 6 | 16 | 0 | Nee, "Je volgt de blauwdruk van Van Dijk" |
| 9 | AI organiseren in je bedrijf | Gevorderd | 14 | 335 | 6 | 14 | 1 les | Nee, "Je volgt Studio Noord" |
| | **Totaal** | | **172** | **3513 (ca. 58,5 uur)** | **86** (+35 reflectie) | **176** | **2 lessen** | **2 van 9** |

Kanttekeningen:
- 172 lessen klopt met de claim. 170 lessen hebben een scène; twee lessen van cursus 1 niet: `machine-learning-generatieve-ai-en-llms` en `hallucinaties-waarschijnlijkheid-en-betrouwbaarheid` (C, O: zie [lit-les-hallucinaties.jpg](img/lit-les-hallucinaties.jpg), de les toont de oude tekstvorm "Stap 1 van 9").
- Elke les met scène heeft een werkstuk (`src/content/work/*.ts`), maar dat werkstuk is het document van het voorbeeldbedrijf, niet dat van de cursist (C: `src/engine/types.ts:425-460`).
- De vier interactieve oefenvormen (compose, compare, classify, define) staan in twee lessen: `ai-marketing/positionering-en-kanaal` en `ai-operating-system/van-tool-first-naar-probleem-first`. De invoer blijft in de browser; "Niets wordt naar een server gestuurd" (C: `src/engine/types.ts:304-308`).
- De tekstlessen (MDX, 212.935 woorden) bevatten 100 "TryIt"-opdrachten in 50 lessen, vaak voor het eigen bedrijf (C). Die zijn de echte eigen oefening, maar staan achter "Volledige uitleg" en leveren geen vastgelegd resultaat op (O: `/app/courses/ai-voor-ondernemers/tien-kansen-voor-je-bedrijf`).

---

## 5. AI-literacy-competentiematrix

### 5.1 Legenda bewijs van beheersing

| Code | Betekenis | Vastgelegd? |
|---|---|---|
| **Q** | Beoordeelde modulequiz (meerkeuze, scenario, waar/niet waar) | Ja, server (`quiz_attempts`), telt voor "Kennis getoetst". Directe feedback per vraag en "Opnieuw" zonder limiet (C: `src/components/learn/Quiz.tsx:35-37,113`) |
| **K** | Kennischeck in de scène (één keuze met uitleg) | Nee, alleen analytics bij oefenvormen |
| **R** | Reflectievraag in de quiz | Nee, niet beoordeeld |
| **T** | TryIt-opdracht in de tekstles, eigen bedrijf | Nee |
| **P** | Interactieve oefening (compose, classify, define) | Alleen in de browser |
| **Z** | Zelfrapportage: oplevering afvinken onder Uitvoeren (`/app/execute`) | Ja, maar zelf aangevinkt |
| **geen** | Niets vastgelegd en geen oefening | |

### 5.2 Matrix

Lessen als `cursus.module`: C1.M1 is cursus 1, module 1. Slugs staan in `src/content/courses/0X-*.ts`.

| Competentie | Niv. | Waar geleerd | Oefening | Bewijs | Oordeel |
|---|---|---|---|---|---|
| **B1** Wat AI, ML, generatieve AI en LLM zijn | 1 | C1.M1 `ai-zonder-jargon`, `machine-learning-generatieve-ai-en-llms` | K | Q (m1q3) | Goed gedekt |
| **B2** Voorspellen versus opzoeken; waarom een model verzint | 1 | C1.M1 `waarom-ai-geen-database-of-zoekmachine-is`, `hallucinaties-…` | T ("Vind de vijf fouten", antwoorden staan eronder) | Q (m1q1, m1q3) | Inhoud sterk; kernles zonder scène |
| **B3** Context, contextvenster, geheugen | 2 | C2.M2 `het-contextvenster-uitgelegd`, `bijlagen-projectkennis-en-gespreksstatus` | K, T | Q (2 vragen) | Goed |
| **B4** Soorten systemen: chatbot, multimodaal, reasoning, agent, AGI | 1 | C1.M2 (5 lessen) | K | Q (m2q1 tot m2q3) | Goed |
| **B5** RAG en kennisbronnen | 2 | C8.M3 en C8.M4; genoemd in C1.M2 | K | Q (1 waar/niet waar) | Dun getoetst; voor niet-klantcontactcursisten pas laat |
| **B6** Techniek onder toepassingen: API, webhook, MCP, database | 2 | C6.M3, C7.M4 tot C7.M6 | T (`je-eerste-api-aanroep`, zelf uitvoeren) | Q (1 per module) | Goed voor wie die route kiest |
| **H1** Hype en werkelijkheid; AGI-claims wegen | 1 | C1.M2 `ai-agi-en-superintelligence` | K | Q (m2q3) | Goed |
| **H2** AI-zoekmachines en answer engines herkennen | 1 | C1.M3 `search-first-ai-producten`, C3.M1 | K | Q (C3) | Goed |
| **H3** AI-gegenereerde content, deepfakes, stemklonen en desinformatie herkennen | 1 tot 2 | Ontbreekt. Alleen een maakregel voor voice cloning in C5.M5 | geen | geen | **Gat** |
| **H4** AI herkennen in tools en leveranciersproducten | 2 | Impliciet in C9.M1 `inventariseer-wat-er-al-gebruikt-wordt` | K (voorbeeldbedrijf) | Q (C9.M1 indirect) | Deels |
| **G1** Opdracht opbouwen: doel, context, grenzen, bron, vorm, criteria | 2 | C2.M1 en C2.M2 | Eigen werk in scène en T (`bouw-je-eerste-briefing`) | Q | Sterkste toepassingsdeel van het platform |
| **G2** Promptpatronen kiezen | 2 | C2.M3 (4 lessen) | T, eigen patroonbibliotheek | Q (2) | Goed |
| **G3** Itereren en sparren | 2 | C2.M4 | T (eigen gesprek oefenen) | Q (2) | Goed |
| **G4** Herbruikbare bedrijfsassistent inrichten | 3 | C2.M5, eindproject | Eigen werk, testverslag | Z | Geen beoordeling |
| **G5** AI in functiewerk: marketing, content, klantcontact | 2 | C4, C5, C8 | Vooral volgen van voorbeeldbedrijf; T in tekst | K, Q (1 tot 2 per module) | Eigen toepassing niet aangetoond |
| **C1** Vijf plekken en drie controles | 1 tot 2 | C1.M1 `hallucinaties-…`; controlelijst als download | T | Q (m1q1) | Inhoud goed; zie G11 |
| **C2** Bronnen, onzekerheid, citaties; factcheck | 2 | C2.M6 `bronnen-onzekerheid-en-citaties`; C5.M2 `menselijke-redactie-en-factcheck` | K | Q (C2 citaatvraag, C5 statistiekvraag) | Goed, maar C2.M6 komt ná het eindproject |
| **C3** Bias in uitkomsten en data | 2 | C4.M2 `steekproefbias-en-grenzen` (selectiebias in reviews); C1 m4q1 (werving) | K | Q (C4 "Welke klanten schrijven reviews?") | Alleen als marketing- en wervingsrisico; geen algemene les over modelbias |
| **C4** Meegaandheid van modellen (sycofantie) en automation bias | 1 tot 2 | Ontbreekt (0 treffers op sycofantie, meegaandheid, naar de mond praten) | geen | geen | **Gat** |
| **C5** Systematisch testen en meten van AI-kwaliteit | 3 | C3.M7 (nulmeting, variatie in antwoorden), C5.M3 (profiel testen), C8.M7 (meting incl. onveilige antwoorden), C6.M6 (logging) | Volgen; C2 eindproject testverslag | Q (C3 "drie verschillende antwoorden"); C8.M7 alleen R | Domeinspecifiek; geen algemene testset-vaardigheid |
| **V1** Gegevens: wat mag waar; gratis versus zakelijk; verwerkersovereenkomst | 1 tot 2 | C1.M3 (m3q2), C2.M6 `gevoelige-gegevens`, C9.M4 | K | Q (C1, C2, C9) | Goed gedekt en herhaald |
| **V2** AVG bij personalisatie | 2 | C4.M5 `avg-en-personalisatie` | K | Q | Goed |
| **V3** Menselijke controle en escalatie ontwerpen | 2 | C2.M6 `menselijke-controle-inbouwen`, C6.M6, C8.M5 | K, volgen | Q (C6 goedkeuringsstap, C8 escalatie) | Goed |
| **V4** Transparantie naar klanten (AI-verordening art. 50) | 2 | C8.M3 teardown, C8.M6 | K | Q (C8 toon) | Goed en actueel |
| **V5** Beslissingen over mensen en hoog risico | 1 | C1.M4 `gebruik-hier-geen-ai-voor`, C9.M4 | K | Q (m4q1) | Goed |
| **V6** Beveiliging: least privilege, geheimen, prompt injection | 2 | C7.M5 tot C7.M7; least privilege in C1.M2 | K | Q (C7 MCP, sleutel in frontend) | Prompt injection alleen in C7.M5; ontbreekt waar het risico voor niet-bouwers zit (C6 AI-stap leest e-mails, C8 chatbot leest klantberichten) |
| **V7** Auteursrecht, beeld- en stemrechten | 1 | C5.M4 `artdirectie-…`, C5.M5 | K | Q (C5 fotograafvraag) | Deels; niets over rechten op output of gebruik van klantmateriaal als input |
| **V8** AI-verordening en AI-geletterdheid (art. 4) kennen | 1 | C9.M3 en C9.M4, C9.M5 `aanvulling-controle-vaardigheden-verandering` | K, volgen | Geen quizvraag over art. 4 | Inhoud actueel; alleen in de laatste cursus; niet getoetst |
| **K1** Waar AI waarde oplevert en waar niet | 1 tot 2 | C1.M4 (4 lessen) | K | Q (m4q1, m4q2), R | Goed |
| **K2** Model of tool kiezen op criteria | 2 | C1.M3 `acht-criteria-om-een-model-te-kiezen`, `kies-je-eigen-standaardtool` | Volgen ("aan de hand van een voorbeeld") | Q (m3q1, m3q2) | Goed onderbouwd, eigen keuze niet vastgelegd |
| **K3** Use cases vinden en prioriteren | 2 | C1.M5, eindproject kansenkaart | Volgen; canvas als download | Q (m5q1, m5q2), Z | Kern van de beginnerscursus wordt voorgedaan, niet gedaan |
| **K4** Automatiseren of niet; agent of workflow | 2 | C6.M1, C6.M5 | K, teardown | Q | Goed |
| **K5** ROI en business case | 2 | C9.M6 | Volgen (rekenen met Van Dijk) | Q (C9 ROI-claim) | Goed; laat in het traject |
| **K6** Een leveranciersvoorstel beoordelen | 2 tot 3 | Geen les. Wel één quizvraag ("wij zijn AVG-compliant", C9.M4) en `src/content/resources/leveranciersvragen.md` | geen | Q (1 vraag) | **Gat** voor professionals en leidinggevenden |
| **K7** Governance: beleid, eigenaarschap, risiconiveaus | 3 | C9.M3 `schrijf-je-ai-beleid` | Volgen, sjabloon | Q (1), Z | Inhoud goed; eigen beleid niet beoordeeld |
| **O1** Eigen workflow met uitzonderingspad bouwen | 3 | C6.M7 `bouw-je-eigen-versie` (60 min) | Meebouwen | Z | Geen bewijs dat het draait |
| **O2** Prototype bouwen met AI | 3 | C7 eindproject | Eigen werk, checklist | Z | Idem |
| **O3** Klantenservice-blauwdruk, contentsysteem, campagne | 3 | C4, C5, C8 eindprojecten | Volgen | Z | Idem |
| **L1** Keuzes dateren en herbeoordelen | 2 | C1.M3 (keuze met datum), C3 (prompt set bevroren met datum) | K | R | Goed als gewoonte, niet getoetst |
| **L2** Nieuwe ontwikkelingen toetsen zonder hype | 2 | C1.M2, C1 m3q1 | K | Q (m3q1) | Geen werkwijze om bij te blijven (bronnen, ritme, toetsvragen) |
| **L3** Leerplan voor jezelf of je team | 2 tot 3 | C9.M5 `een-leerplan-voor-je-team` | Volgen ("bouwt het leerplan van Van Dijk op") | Z | Goed sjabloon; eigen plan niet vastgelegd |

### 5.3 Wat de matrix laat zien (I, onderbouwd met C)

1. **Niveau 1 en de kennis van niveau 2 zijn goed gedekt en getoetst.** De 86 beoordeelde quizvragen zijn overwegend scenariovragen van goede kwaliteit (voorbeeld: "Je rapport toont 312 AI-bezoeken. Wat is de juiste claim?", `03-seo-geo-ai-search.ts`).
2. **Toepassen (niveau 2) en ontwerpen (niveau 3) worden niet aangetoond.** Van de 41 oefenlessen laten ongeveer 7 de cursist op het podium met eigen werk bezig zijn (C2 vijf keer, C6 `het-proces-uittekenen`, C7 `je-eerste-api-aanroep`). De rest is "Je volgt [voorbeeldbedrijf] … en beslist over één situatie" (C: veld `opening.doing`). Van de eindprojecten doen alleen C2 en C7 het met eigen materiaal. Er is geen inlevering en geen beoordeling; bewijs is hoogstens een zelf aangevinkte oplevering.
3. **De verdeling over het traject is scheef.** Verantwoord toepassen en beslissen op organisatieniveau (AI-verordening, AI-geletterdheid, ROI, governance) zitten bijna allemaal in cursus 9, die pas na "minstens één praktijkcursus" komt (`09-ai-operating-system.ts:25`). Een beginner die alleen cursus 1 en 2 doet, hoort over de AI-verordening alleen in één quizuitleg (C1 m4q1).
4. **AI-geletterdheid wordt nergens als overkoepelend leerdoel benoemd.** Op `/`, `/courses`, `/academy` en `/teams` staat het woord niet (O; C: `grep` levert alleen glossary, twee artikelen en cursus 9). Dat is een gemiste kans én een bewuste veiligheid: er worden geen nalevingsclaims gedaan.

---

## 6. Gaten en problemen

| ID | Bevinding | Bewijs | Herk. | Prio | Soort |
|---|---|---|---|---|---|
| G1 | Geen bewijs van toepassen: oefeningen en eindprojecten worden niet ingeleverd, gedeeld of beoordeeld; `exercise_submissions` ongebruikt | `supabase/migrations/0001_schema.sql:327`; geen gebruik in `src/`; `src/engine/types.ts:304-308` | C | P1 | Structureel |
| G2 | 7 van 9 eindprojecten en ca. 34 van 41 oefenlessen worden voorgedaan bij een fictief bedrijf | `opening.doing` per projectscène (script `doing.ts`); O op `/app/courses/ai-voor-ondernemers/tien-kansen-voor-je-bedrijf` | C, O | P1 | Contentrework |
| G3 | "Kennis getoetst" is formatief: directe feedback per vraag en onbeperkt opnieuw; bij 1 tot 3 vragen per module betekent 70% in de praktijk alles goed | `src/components/learn/Quiz.tsx:35-37,113`; `src/app/app/actions.ts:197` | C | P1 | Structureel |
| G4 | Herkennen van AI-content, deepfakes en desinformatie ontbreekt | Onderwerpzoektocht: 0 treffers op deepfake, desinformatie, misinformatie | C | P2 | Contentrework |
| G5 | Meegaandheid (sycofantie) en automation bias ontbreken | 0 treffers | C | P2 | Contentrework |
| G6 | Prompt injection alleen voor bouwers | Alleen `scenes/lessons/bouwen-met-ai.ts:899-907`, `work/bouwen-met-ai.ts:929,965` | C | P2 | Contentrework |
| G7 | Bias alleen als selectiebias en wervingsrisico | C4.M2, C1 m4q1 | C | P2 | Contentrework |
| G8 | Geen les "een leveranciersvoorstel beoordelen" | Alleen één quizvraag in C9.M4 en een download | C | P2 | Contentrework |
| G9 | Algemene testvaardigheid voor eigen AI-gebruik (kleine testset, foutsoorten) bestaat alleen per vakgebied | C3.M7, C5.M3, C8.M7 | C, I | P2 | Contentrework |
| G10 | AI-verordening en AI-geletterdheid alleen in cursus 9 en niet getoetst | Quizlijst C9: geen vraag over art. 4 | C | P2 | Contentrework |
| G11 | Kernles hallucinaties (en ML/LLM-les) zonder scène: de belangrijkste AI-geletterdheidsles van de beginnerscursus staat in de oude vorm | O: [lit-les-hallucinaties.jpg](img/lit-les-hallucinaties.jpg); C: les zonder `scene` in `01-ai-voor-ondernemers.ts` | O, C | P2 | Contentrework |
| G12 | Cursus 2: module "Betrouwbaarheid" staat ná het eindproject, terwijl het eindproject een kwaliteitslijst vraagt. Cursus 1 verwijst naar "module 3 van 'AI-assistenten'" voor bronnen controleren; dat is module 6 | `02-ai-assistenten.ts:90,106`; `01-ai-voor-ondernemers.ts:78` | C | P2 | Quick win (verwijzing), contentrework (volgorde) |
| G13 | Twee artikelen gebruiken nog de oude formulering van art. 4 ("moeten ervoor zorgen dat … voldoende kennis hebben") en noemen de Human Ahead-toets met certificaat "je registratie van AI-geletterdheid" | `src/content/articles/praktisch-ai-beleid-voor-kleine-bedrijven.mdx:66,106`; `de-ai-gids-voor-ondernemers.mdx:146` | C, R | P2 | Quick win |
| G14 | Alle cursussen "gecontroleerd 1 oktober 2026, versie 1", terwijl lesvorm en bronnen daarna zijn gewijzigd (bron cursus 9 geraadpleegd 25-11-2026) | `0X-*.ts` velden `reviewedAt`, `contentVersion`; O op `/courses/ai-voor-ondernemers` | C, O | P2 | Technisch, redactieproces |

Een stuk van G14 hoort ook bij onderdeel 5 en 14; ik meld het hier omdat bijblijven een competentie is die het platform zelf moet voorleven.

---

## 7. Curriculum en leerroutes

### 7.1 Huidige ordening (C, O)

Vijf leerroutes in `src/content/paths.ts`, zichtbaar op `/courses`, `/academy` en `/app/paths/<slug>` (O: [lit-courses.jpg](img/lit-courses.jpg), [lit-academy.jpg](img/lit-academy.jpg), [lit-path-start-hier.jpg](img/lit-path-start-hier.jpg)).

| Route | Volgorde | Tijd (berekend uit lessen) | Conflict met voorkennis van de cursus zelf |
|---|---|---|---|
| Start hier | 01 → 02 → 09 | ca. 18 uur | Geen |
| Groei & marketing | 01 → 03 → 04 → 05 | ca. 30 uur | **Ja.** 04 eist "Cursus 1 en 2" (`04-ai-marketing.ts:24`), 05 eist "Cursus 2" (`05-ai-content.ts:24`); 02 zit niet in de route |
| Automatiseren | 01 → 02 → 06 → 07 | ca. 23,5 uur | Geen |
| Klantcontact | 01 → 02 → 08 → 09 | ca. 23 uur | Geen |
| Zelf bouwen | 01 → 02 → 06 → 07 | ca. 23,5 uur | Geen, maar **identiek aan Automatiseren** (`paths.ts:22` en `:36`; O op `/courses` en `/academy`) |

Overige bevindingen:

- **Onboarding stuurt niets.** Vier vragen (persona, interesses, ervaring, weekdoel). `recommendNext` gebruikt alleen interesses; elke tak begint met cursus 1 en ervaring en persona worden genegeerd (C: `src/lib/learning.ts:62-79`). De route op de startpagina is "de eerste route waarin de eerste cursus voorkomt" (C: `src/app/app/onboarding/klaar/page.tsx:31`), dus vrijwel altijd "Start hier". De interesse "Productiviteit" heeft geen tak. Iemand die "Ik ben gevorderd" en "Ik bouw zelf software" kiest, krijgt dezelfde eerste cursus als een beginner. De kop belooft "Vier vragen, dan weten we waar je begint" (C: `src/app/app/onboarding/page.tsx:18-19`). O: [lit-onboarding-klaar.jpg](img/lit-onboarding-klaar.jpg). **P1.**
- **Tijdsinformatie klopt niet overal.** Startpagina: "3 lessen per week, ongeveer 45 minuten" (vast 15 minuten per les, `klaar/page.tsx:43`); de gemiddelde les duurt 20,4 minuten (3513/172), dus ongeveer een uur. De cursusintro toont het handmatige veld `hours` ("4 tot 5 uur" voor cursus 1, "7 tot 9 uur" voor cursus 7) terwijl de cursuspagina "ongeveer 6 uur" en "ongeveer 5 uur" berekent (C: `src/app/app/courses/[courseSlug]/intro/page.tsx:36`, `src/content/courses/index.ts` `hoursLabel`). **P2.**
- **Leerroutepagina geeft geen route-informatie.** `/app/paths/start-hier` toont drie cursussen met voortgang, maar geen totale tijd, geen eindresultaat van de route, geen reden voor de volgorde en geen vermelding van het routebewijs dat wel bestaat (O, [lit-path-start-hier.jpg](img/lit-path-start-hier.jpg); C: `credentials.ts` `pathCredentials`). **P2.**
- **Niveaus zeggen weinig.** Twee cursussen "Beginner", zeven "Gevorderd" (label voor `intermediate`, `courses/index.ts`); "Expert" komt niet voor. "Gevorderd" klinkt voor een ondernemer die net cursus 1 en 2 deed als "niet voor mij", terwijl bijvoorbeeld cursus 8 geen techniek vraagt (I, V). **P3.**
- **Uitgelicht voor iedereen is de zwaarste cursus.** Op `/courses` staat SEO + GEO (Gevorderd, 39 lessen, ca. 13 uur) als enige "Uitgelicht" (O; C: `03-seo-geo-ai-search.ts:28` `flagship: true`). Voor journey A wijst dat de verkeerde kant op (I). **P2.**
- **Academy beschrijft een oude lesopbouw.** `/academy` noemt tien vaste lesonderdelen en "Heldere uitleg, zonder jargon" (C: `src/app/(marketing)/academy/page.tsx:27`). De huidige lesvorm is opening, stappen met momenten, controlevraag, afronding; en het jargonbeleid is "echte vakterm met uitleg" (`docs/human-ahead/copy-richtlijn.md`). Valt ook onder onderzoeker C/E. **P2.**
- **Teams belooft "Leerroutes per rol"** (`src/config/pricing.ts:123`; O op `/teams`), maar de routes zijn per doel, niet per rol. **P3.**
- **Herhaling en verdieping.** Kernbegrippen keren goed terug (hallucinatie, menselijke controle, gegevenscategorieën groen, oranje, rood in C1, C2, C9; least privilege in C1, C6, C7). Openingen verwijzen naar eerdere lessen ("In module 1 zag je…"). Er is geen gespreide herhaling (terugkerende vragen over eerdere cursussen) en geen verdiepingsniveau 3 per domein (I).

### 7.2 Passen de cursussen bij de drie journeys? (I, V)

| Journey | Wat past | Wat ontbreekt |
|---|---|---|
| A. AI-beginner | Cursus 1 is een goede, rustige basis; "Start hier" vermijdt API's, MCP en GEO; elke cursus heeft een gratis eerste les | Onboarding behandelt de beginner wel goed, maar per toeval (iedereen krijgt cursus 1). "Uitgelicht" en de route "Groei & marketing" sturen naar GEO in stap 2. Hallucinatieles in oude vorm. Geen tussentijds "dit kun je nu" na cursus 1 |
| B. Professional of leidinggevende | Inhoud is er: C1.M2 tot M4, C2.M6, C8.M3 en M4, C7.M1 en M5, C9 | Geen route, geen persona in de onboarding, geen les over leveranciersvoorstellen, organisatieonderwerpen pas in cursus 9. De copyrichtlijn kiest bewust voor één doelgroep (ondernemers); deze journey is daardoor onzichtbaar. Ik stel geen nieuwe doelgroep voor, wel een route voor "meebeslissen", in ondernemerstaal |
| C. Ondernemer | Elke cursus eindigt in een eindproduct dat bij een bedrijfsprobleem hoort; routes zijn op doelen geformuleerd ("Je krijgt veel klantvragen") | Bedrijfsprobleem is geen startpunt van de onboarding (persona telt niet mee). Eindprojecten worden voorgedaan. Geen manier om het resultaat te meten na de cursus, behalve zelf afvinken onder Uitvoeren |

### 7.3 Toets van de driedeling "AI begrijpen / AI toepassen in je werk / AI inzetten voor je bedrijf" (I)

De driedeling werkt goed als **drie lagen**, niet als drie losse paden:

| Laag | Cursussen | Domeinen (§3) |
|---|---|---|
| 1. AI begrijpen | C1 (en de begrippenmodules C2.M2, C8.M4) | Begrijpen, herkennen, controleren niv. 1, beslissen niv. 1 |
| 2. AI toepassen in je werk | C2 als poort, dan per functie C3, C4, C5, C8 | Gebruiken, controleren niv. 2, verantwoord toepassen niv. 2 |
| 3. AI inzetten voor je bedrijf | C6, C7, C9 | Ontwikkelen, beslissen niv. 3, verantwoord toepassen niv. 3, bijblijven |

Geforceerd wordt het als je er drie aparte paden van maakt: C9 hoort inhoudelijk bij laag 3, maar is ook voor een beginner zinvol na C2 (route "Start hier"), en C8 is zowel werk als bedrijfsinrichting. De bestaande doelroutes snijden dwars door de lagen en dat is juist goed. Advies: communiceer de drie lagen als niveau-indicatie ("laag 1, 2, 3") op cursuskaarten in plaats van "Beginner/Gevorderd", en houd doelroutes als manier van kiezen.

---

## 8. Leerroutevoorstel

Uitgangspunten: elke route respecteert de voorkennis die de cursus zelf noemt, maximaal vier cursussen, geen twee identieke routes, en elke route zegt wat je aan het eind hebt.

| Route (kaarttekst) | Volgorde | Tijd | Wat je aan het eind hebt | Wijziging |
|---|---|---|---|---|
| **Start hier.** Je begint net met AI | 01 → 02 → 09 | ca. 18 uur | Een kansenkaart, een eigen bedrijfsassistent en een AI-roadmap | Ongewijzigd |
| **Meebeslissen over AI.** Je moet beslissen over AI-voorstellen, afspraken of je team | 01 → modules C2.M6, C8.M3 en M4, C6.M5, C7.M1 en M5 → 09 | ca. 13 uur (berekend: C1 344 + modules ca. 200 + C9 335 minuten) | Een beoordeling van één AI-voorstel en een AI-beleid op één A4 | Nieuw. Vraagt routes op moduleniveau in `paths.ts` (structureel) en een nieuwe les "Een AI-voorstel beoordelen" (G8) |
| **Gevonden worden.** Je wilt gevonden worden in Google en AI-assistenten | 01 → 03 | ca. 18,5 uur | Een vindbaarheidsplan met nulmeting | Splitsing van "Groei & marketing" |
| **Marketing en content.** Je wilt meer klanten bereiken met je eigen verhaal | 01 → 02 → 04 → 05 | ca. 24,5 uur | Een campagne van 30 dagen en een contentplan | Splitsing; lost het voorkennisconflict op |
| **Klantcontact.** Je krijgt veel klantvragen | 01 → 02 → 08 → 09 | ca. 23 uur | Een blauwdruk voor AI-klantenservice en een roadmap | Ongewijzigd |
| **Automatiseren.** Je doet elke week hetzelfde werk met de hand | 01 → 02 → 06 → 09 | ca. 24 uur | Een werkende automatisering met noodstop en afspraken eromheen | 07 eruit, 09 erin: wie automatiseert, heeft governance en ROI nodig |
| **Zelf bouwen.** Je wilt zelf een assistent, automatisering of app maken | 01 → 02 → 06 → 07 | ca. 23,5 uur | Een automatisering en een werkend prototype | Ongewijzigd, nu wel onderscheidend |

Tijden zijn opgeteld uit de lesminuten in `src/content/courses/*.ts` (C); de moduletijd voor "Meebeslissen" is een schatting op basis van de lesminuten van die modules en moet bij invoering opnieuw worden berekend.

Toon per route op `/app/paths/<slug>`: totale tijd, het eindresultaat (bovenstaande kolom), per cursus één zin "waarom nu", en het routebewijs met voorwaarde.

---

## 9. Keuzehulpontwerp: de juiste route zonder lange vragenlijst

Probleem: de huidige onboarding vraagt vier dingen en gebruikt er effectief geen voor de eerste cursus. `/tools/keuzehulp` is een keuzehulp voor soorten AI-tools, niet voor routes (O: "Welke soort tool past bij jouw situatie?"). Er bestaat dus geen routekeuze die werkt.

### 9.1 Ontwerp: twee tikken en een optionele instapcheck

Plaats: vervangt de vragen op `/app/onboarding`, en dezelfde component staat bovenaan het blok "Leerroutes" op `/courses` (zonder account, antwoord in de URL of lokale opslag).

**Vraag 1. Waar wil je als eerste mee verder?** (één keuze, kaarten in probleemtaal)

| Kaart | Route |
|---|---|
| Ik wil eerst snappen wat AI is en wat het kan | Start hier |
| Ik moet beslissen over AI: een voorstel, afspraken of mijn team | Meebeslissen over AI |
| Ik wil gevonden worden in Google en AI-assistenten | Gevonden worden |
| Ik wil meer klanten bereiken met mijn eigen verhaal | Marketing en content |
| Ik krijg veel klantvragen | Klantcontact |
| Ik doe elke week hetzelfde werk met de hand | Automatiseren |
| Ik wil zelf iets bouwen | Zelf bouwen |

**Vraag 2. Hoe gebruik je AI nu?** (één keuze)

| Antwoord | Gevolg |
|---|---|
| Nog niet of bijna niet | Route begint bij cursus 1, les 1 |
| Af en toe, voor een tekst of een vraag | Route begint bij cursus 1, les 1; na module 1 de melding "Dit ken je misschien al: ga door naar module 3" |
| Dagelijks, met eigen instructies of projecten | Aanbod: "Doe de instapcheck (6 vragen, 3 minuten)" |

**Instapcheck** (optioneel, alleen bij "dagelijks"). Zes bestaande vragen uit cursus 1, zonder directe feedback: m1q1 (stelligheid), m1q3 (zoekmachine versus model), m2q1 (agent), m3q2 (privacy bij klantdossiers), m4q1 (sollicitaties), m4q2 (administratie). Zes van zes goed: "Je kent de basis. Je route begint bij [tweede cursus van de route]; cursus 1 blijft open als naslag." Anders: start bij de eerste module waarin een fout zat. Dit gebruikt content die er al is (`01-ai-voor-ondernemers.ts`) en geeft meteen een eerlijk niveaubewijs (I).

**Vraag 3 (optioneel, één tik). Hoeveel tijd heb je per week?** 30 minuten, 1 uur, 2 uur. Uitkomst: "Je rondt deze route af rond [datum]", berekend uit de werkelijke lesminuten in plaats van 15 minuten per les.

**Resultaatkaart** (copy):

> **Jouw route: Klantcontact**
> Vier cursussen, ongeveer 23 uur. Bij een uur per week ben je rond [datum] klaar.
> Aan het eind heb je een blauwdruk voor AI-klantenservice: welke vragen AI voorbereidt, wanneer een mens overneemt en hoe je meet of het werkt.
> Je begint met "AI zonder jargon" (12 minuten, gratis).
> [Start de eerste les gratis]  Andere route kiezen

De persona-vraag vervalt; hij wordt nu alleen voor de doelzin op de startpagina gebruikt (C: `klaar/page.tsx:14-22`). Interesses kunnen later uit gedrag worden afgeleid (I). Te valideren met vijf tot acht gebruikers per journey: kiest men de bedoelde kaart, en klopt de gekozen route na de eerste cursus nog (V).

---

## 10. Credentials en certificaten

### 10.1 Wat het platform claimt (C, O)

| Bewijs | Voorwaarde in code | Wat de verificatiepagina zegt | Oordeel |
|---|---|---|---|
| Cursus afgerond | Alle lessen zelf als afgerond gemarkeerd (`setLessonComplete`, geen controle op doorlopen) | "Dit is een bewijs van deelname, geen toets." Daarnaast een blok **"Wat de houder heeft geleerd"** met de vijf `youLearn`-punten (`credentials.ts:63`, `verify/[code]/page.tsx:94`) | Disclaimer goed, kop overclaimt: een deelnamebewijs kan niet zeggen wat iemand heeft geleerd. **P1, quick win** |
| Kennis getoetst | Lessen afgerond plus alle modulequizzen met minimaal 70% | "Dit toetst kennis, geen praktijkvaardigheid." Opnieuw "Wat de houder heeft geleerd" | Eerlijke disclaimer, maar de toets is formatief (G3) en de lijst noemt vaardigheden die de quiz niet toetst ("Tien kansen voor je eigen bedrijf vinden en eerlijk rangschikken"). **P1** |
| Leerroute afgerond | Alle cursussen van de route afgerond | "alle cursussen van deze leerroute afgerond" | Correct; erft de zwakte van "Cursus afgerond" |
| Toegepast project | Beoordeling door een mens met rubric | `available: false` | Terecht nog niet beschikbaar; er is geen beoordelingsproces |
| Algemeen | | "Human Ahead is geen erkende opleidingsinstelling; dit bewijs is geen formele accreditatie of diploma." "Verloopt: Niet." | Goede disclaimer. "Verloopt: Niet" botst met een vak dat elk kwartaal verandert en met de eigen les over dateren en herbeoordelen |

O: [lit-verify.jpg](img/lit-verify.jpg) (`/verify/demo-a41c09e7d2b65f18`). Er worden nergens op de site claims gedaan over de AI-verordening of "AI Act-certificering" (O, C). Het enige risico zit in artikel `praktisch-ai-beleid-voor-kleine-bedrijven.mdx:106`: "Toets en certificaat per persoon in de personeelsmap: dat is je registratie van AI-geletterdheid." Een interne registratie volstaat volgens de Commissie (R), maar die registratie gaat over maatregelen passend bij rol en systeem; een cursuscertificaat is daar hooguit een onderdeel van (I).

Ook XP-niveaus ("Bouwer", "Strateeg", "Expert" bij 8000 XP, `src/content/gamification.ts`) klinken als competentieniveaus maar meten activiteit (I, P3). Houd ze uit credentials en verificatiepagina's; dat gebeurt nu al.

### 10.2 Advies

1. **Kop aanpassen (quick win, P1).** Bij "Cursus afgerond": "Onderwerpen van deze cursus". Bij "Kennis getoetst": "Getoetste onderwerpen", gevuld met de onderwerpen die de modulequizzen werkelijk dekken (nieuw veld per module, bijvoorbeeld `assesses: string[]`), niet met `youLearn`.
2. **"Kennis getoetst" echt toetsen (structureel, P1).** Feedback pas na inleveren, vragen en antwoordopties in willekeurige volgorde, een kleine vragenbank per module (minimaal 4 beoordeelde vragen, zodat 70% iets betekent), en na een mislukte poging een wachttijd of een andere set. Tot dat er is: noem het "Kennischecks gehaald".
3. **Geldigheid koppelen aan versie (quick win, P2).** Vervang "Verloopt: Niet" door "Inhoud van [maand jaar], versie [n]" en toon bij een nieuwere versie "Er is een nieuwere versie van deze cursus". Werk `reviewedAt` en `contentVersion` bij als lessen inhoudelijk veranderen (G14).
4. **Projectbewijs pas met beoordeling (strategisch).** Een eenvoudige eerste stap zonder beoordelaars: laat de cursist het eindproject inleveren (tekst of bestand in `exercise_submissions`) met een zelfbeoordeling op de rubric en een verplicht testverslag zoals in cursus 2. Noem dat "Project ingeleverd", niet "beoordeeld".
5. **Teams: leerregistratie in plaats van compliance-claim (strategisch).** Bied voor teams een export per medewerker: naam, rol, cursus, datum, toetsresultaat, versie. Copy: "Gebruik dit overzicht als onderdeel van je registratie van maatregelen voor AI-geletterdheid. Er is geen verplicht certificaat; de AI-verordening vraagt maatregelen passend bij rol en systemen." Nooit: "voldoet aan artikel 4", "AI Act-gecertificeerd".
6. **Artikelen gelijktrekken met de wet (quick win, P2).** `praktisch-ai-beleid-voor-kleine-bedrijven.mdx:66` nieuwe tekst: "Organisaties die AI-systemen gebruiken, nemen maatregelen om de AI-geletterdheid te ondersteunen van de mensen die ermee werken, passend bij hun kennis, hun rol en de systemen die ze gebruiken. Dit geldt sinds februari 2025, ook voor kleine bedrijven. Sinds een wijziging in juli 2026 hoef je geen bepaald niveau per persoon te garanderen." Regel 106: "Toets en certificaat per persoon in de personeelsmap horen bij je registratie van wat je voor AI-geletterdheid doet." Zelfde lijn voor `de-ai-gids-voor-ondernemers.mdx:146`.

---

## 11. Aanbevelingen op volgorde

| # | Aanbeveling | Probleem | Prio | Soort | Succescontrole |
|---|---|---|---|---|---|
| 1 | Routes repareren: "Groei & marketing" splitsen of 02 toevoegen; "Zelf bouwen" en "Automatiseren" onderscheiden (§8) | G-route, voorkennisconflict, dubbele route | P1 | Quick win | Geen route schendt `prerequisites`; test die dat controleert |
| 2 | Onboarding vervangen door twee vragen plus instapcheck (§9) | Antwoorden sturen niets | P1 | Structureel | Aandeel gebruikers dat de aanbevolen cursus start; aandeel "gevorderd" dat cursus 1 overslaat via de check (V) |
| 3 | Credentialkoppen en toetsing aanpassen (§10.2 punt 1 en 2) | Overclaim | P1 | Quick win en structureel | Verificatiepagina noemt alleen getoetste onderwerpen |
| 4 | Eindprojecten en oefenlessen omzetten naar eigen werk: na het voorgedane voorbeeld een `define`-oefening met de velden van het eindproduct, bewaard op de server | G1, G2 | P1 | Contentrework en technisch | Elk eindproject heeft een ingevulde versie van de cursist |
| 5 | Nieuwe les in C1.M1 of C1.M2: "AI-content en manipulatie herkennen" (deepfakes, stemklonen, nepbronnen, meegaandheid van modellen, automation bias) | G4, G5 | P2 | Contentrework | Twee beoordeelde quizvragen erover |
| 6 | Prompt injection als kennischeck in C6.M4 (AI-stap leest e-mails) en C8.M3 (chatbot) | G6 | P2 | Contentrework | Aanwezig in drie cursussen |
| 7 | Les "Een AI-voorstel beoordelen" (vijf vragen: welk probleem, welke gegevens waarheen, wie controleert, wat kost een fout, hoe meten we) en route "Meebeslissen over AI" | G8, journey B | P2 | Contentrework en structureel | Route bestaat; les heeft een define-oefening |
| 8 | Hallucinatieles en ML/LLM-les naar de scènevorm; C2.M6 Betrouwbaarheid vóór het eindproject; verwijzing in C1 m1q4 corrigeren | G11, G12 | P2 | Contentrework, quick win | Alle 172 lessen in dezelfde vorm |
| 9 | Art. 4 als beoordeelde vraag in C9 en een korte uitleg al in C1.M4 | G10 | P2 | Contentrework | Vraag aanwezig |
| 10 | Competentietags per les en per quizvraag (de acht domeinen en niveau) in het contentmodel | Matrix nu handwerk | P2 | Technisch | Matrix wordt uit content gegenereerd |
| 11 | AI-geletterdheid benoemen op `/academy` (zie tekst hieronder) | Leerdoel onzichtbaar | P2 | Contentrework | |
| 12 | Tijden consequent uit lesminuten; weekdoel met echte minuten | §7.1 | P2 | Quick win | Intro en cursuspagina tonen hetzelfde |
| 13 | Niveaulabels vervangen door de drie lagen | §7.3 | P3 | Quick win | |

**Voorstel tekst voor `/academy`** (nieuw blok, na "Lesopbouw"; houdt zich aan de copyrichtlijn: vakterm met uitleg, geen nalevingsclaim):

> **Wat je na de basis kunt**
> AI-geletterdheid: genoeg weten van AI om het verstandig te gebruiken in je werk. Na "AI voor ondernemers" kun je uitleggen waarom een taalmodel soms dingen verzint, zie je op welke vijf plekken je moet controleren, weet je welke gegevens niet in een gratis account horen, en kies je een tool op criteria in plaats van op het laatste nieuws.
> Wil je dit vastleggen voor je team? Elke cursus heeft een kennistoets en een verificatielink. Een verplicht certificaat bestaat niet; de AI-verordening vraagt dat je maatregelen neemt die passen bij de rol van je mensen.

---

## 12. Scores en wat niet getest is

| Onderdeel | Score | Onderbouwing |
|---|---|---|
| 10 AI-literacy-ontwikkeling | **6/10** | Breed en inhoudelijk correct op begrijpen, controleren, gegevens en governance, met actuele AI-verordening; maar AI-geletterdheid is geen benoemd doel, herkennen (deepfakes, desinformatie), meegaandheid, bredere bias en leveranciersbeoordeling ontbreken, en beheersing wordt alleen met herkansbare meerkeuzevragen aangetoond. |
| 11 Praktische leerwaarde (curriculum) | **5/10** | Elke cursus heeft een relevant eindproduct met sjablonen en cursus 2 en 7 laten echt doen; maar 7 van 9 eindprojecten worden voorgedaan, niets wordt ingeleverd, routes botsen met de eigen voorkennis, twee routes zijn identiek en de onboarding kiest voor iedereen hetzelfde. |

Niet getest of niet kunnen testen:
- Het onboardingformulier zelf invullen (demo heeft onboarding afgerond; logica uit code).
- Een quiz daadwerkelijk maken en een credential laten uitreiken (wel code en demobewijzen bekeken).
- EUR-Lex rechtstreeks lezen (botcontrole); wettekst via de AI Act Service Desk van de Commissie.
- De live site https://human-ahead.vercel.app voor deze onderdelen; alles is op de lokale productie-build bekeken. De verificatiepagina toont lokaal `http://localhost:3210/verify/...` als URL (O), waarschijnlijk een omgevingsinstelling; op live controleren.
- Mobiele weergave van routes en keuzehulp (geen screenshots binnen het budget gebruikt).
- Gebruikersonderzoek: alle uitspraken over wat beginners of professionals denken zijn V.

## Bronnen

- AI Act Service Desk, artikel 3: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3
- AI Act Service Desk, artikel 4 (gewijzigd): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4
- Verordening (EU) 2024/1689: https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- Verordening (EU) 2026/1744: http://data.europa.eu/eli/reg/2026/1744/oj (publicatiegegevens via https://www.nicfab.eu/en/posts/digital-omnibus-ai-official-journal/ , secundair)
- Europese Commissie, AI literacy Q&A: https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers
- UNESCO, AI competency framework for students: https://www.unesco.org/en/articles/ai-competency-framework-students ; pdf https://unesdoc.unesco.org/ark:/48223/pf0000391105_eng
- UNESCO, AI competency framework for teachers: https://www.unesco.org/en/articles/ai-competency-framework-teachers
- Europese Commissie en OECD, AI Literacy Framework: https://digital-skills-jobs.europa.eu/en/latest/news/new-ai-literacy-framework-common-reference-integrating-ai-literacy-education ; https://ailiteracyframework.org/
- JRC, DigComp 2.2: https://publications.jrc.ec.europa.eu/repository/handle/JRC128415
- JRC, DigComp 3.0: https://joint-research-centre.ec.europa.eu/jrc-news-and-updates/european-commission-updates-its-digital-competence-framework-digcomp-2025-11-27_en
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework ; kernfuncties https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ ; kenmerken https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/
- Mayer, Multimedia Learning, 3e druk, Cambridge University Press: https://assets.cambridge.org/97813166/38088/frontmatter/9781316638088_frontmatter.pdf

Scripts en ruwe uitvoer: `scratchpad/audit-scripts/lit/` (`dump-courses.ts`, `scene-stats.ts`, `topics.py`, `quiz.ts`, `doing.ts`, `browse.mjs`, `lesson.mjs`).
