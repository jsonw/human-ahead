# E2. LMS en learning experience: cursussen 04 tot en met 09

Audit van 30 november 2026, onderzoeker 5 van 7 (prefix `lmsb`). Scope: Marketing met AI (04), Content maken met AI (05), Automatiseren met AI, n8n & Make (06), Bouwen met AI (07), AI voor klantcontact (08) en AI organiseren in je bedrijf (09). Samen 41 modules en 91 lessen. Cursussen 01 tot en met 03 staan in het rapport van de collega.

Herkomstcodes: **O** geobserveerd in de browser (productiebuild op `http://localhost:3211`, ingelogd via `/demo`), **C** uit code of content, **R** uit bron of onderzoek, **I** professionele interpretatie, **V** nog te valideren met echte gebruikers. Prioriteit P0 tot P3. Soort: quick win, structureel ontwerp, contentrework, technisch, strategisch.

## 1. Kern in tien regels

1. De lesinhoud van 04 tot en met 09 is inhoudelijk sterk: concreet, eerlijk over grenzen, consistente casussen (Van Dijk Installatie, Studio Noord, Mira), echte vaktermen met uitleg, en opvallend actueel (de AI-omnibus van juli 2026 is al verwerkt). Feitelijk vond ik geen grote fouten, wel zeven onjuistheden of onvolledigheden (zie [hoofdstuk 8](#8-factcheck)). **C, R**
2. De begripscontrole is het zwakste deel. In alle 41 gradeerbare modulequizvragen is het juiste antwoord optie B en de langste optie; blind de langste optie kiezen gaf in de browser "2 van 2 goed. Gehaald." In de 99 controlevragen in de lessen is het juiste antwoord in 85 gevallen de langste optie en hebben 88 vragen maar twee opties. **C, O, P1**
3. Vier modules hebben alleen een reflectievraag. Een lege inzending geeft "0 van 0 goed. Gehaald. +30 XP". **O, P1**
4. Echte oefeningen op het podium (indelen, samenstellen, vergelijken, zelf formuleren) zitten in 2 van de 91 lessen. De 36 lessen van het soort oefening, bouwles, ontleding, quick win en eindproject hebben er geen; zij laten op het podium een uitgewerkt voorbeeld zien; het eigen werk gebeurt buiten het podium, in het artikel en in je eigen tools. **C, O, P1**
5. Het werkstuk is in elke les het bestand van het voorbeeldbedrijf, niet dat van de leerling. Ook in "Onderzoek je eigen klanten" bouw je stap voor stap "De pagina met pijnpunten van Studio Noord" op. Wat de leerling zelf maakt, wordt nergens vastgelegd, behalve in twee browseropslagen en een notitieveld. **O, C, P1**
6. Visual-first werkt goed bij processen (webhook, MCP, RAG, retries): beeld en kaart vertellen samen het verhaal. Bij strategie- en marketinglessen is het beeld vaak een rij pictogrammen met labels en zit de les in de tekstkaart; het podium is dan een index, geen uitleg. **O, I, P2**
7. 06 en 07 zijn inhoudelijk goed opgebouwd en leggen elke term uit, maar de praktische drempel is hoog: de bouwlessen zijn toolneutraal, de schermopnames ontbreken (8 lessen tonen "Schermopname volgt") en er is geen stap "account aanmaken en eerste scherm openen". Een beginner loopt vast bij het openen van de tool, niet bij het begrip. **C, O, I, P1**
8. Voorkennis staat alleen op de publieke cursuspagina. In de app-cursuspagina en de cursusintroductie ontbreekt hij, terwijl 07 ("bij voorkeur cursus 6") en 09 ("minstens één praktijkcursus") echt op eerdere cursussen bouwen. **O, C, P2**
9. De studieduur verschilt per plek: de cursusintroductie zegt "7 tot 9 uur" voor 07, de cursuspagina "ongeveer 5 uur" (som van de lessen: 4,7 uur). **O, C, P2, quick win**
10. Overlap tussen cursussen wordt zelden benoemd: API's en webhooks in 06 en 07, het stemprofiel in 04 en 05, AVG in 04 en 09. Slechts 13 van de 91 artikelen verwijzen naar een andere cursus. **C, P2**

## 2. Werkwijze en dekking

| Wat | Hoe | Resultaat |
|---|---|---|
| Inventaris van alle 91 lessen | TypeScript-script dat de cursussen, scènes, werkstukken en artikelen inleest (`scratchpad/audit-scripts/lmsb/inventory.ts`, `metrics.ts`, `choices.ts`, `table.ts`) | Tabel in [hoofdstuk 3](#3-automatische-inventaris-alle-91-lessen) |
| Patroonanalyse controlevragen en quizzen | `choices.ts`: positie en lengte van het juiste antwoord | [4.1](#41-begripscontrole-is-te-raden) |
| Browserdoorloop, laptop 1280 × 800 | Playwright-script `walk.mjs`: opening, elk moment met Verder, controlevraag (eerst fout, dan goed), inzicht, afronding, met schermafbeelding per stap | 14 lessen volledig, 2 deels |
| Browserdoorloop, mobiel 375 × 812 | Zelfde script, `isMobile`, `hasTouch` | 2 lessen volledig |
| Afronding, quiz, intro, werkstuk | `finale.mjs`, `quiz.mjs`, `quiz2.mjs`, `intro.mjs`, `work.mjs`, `auto.mjs` | 1 afronding met voortgang, 3 quizzen, 2 introducties, 3 cursuspagina's, 1 werkstuk, meting van automatisch doorgaan |
| Inhoud lezen | Momenten, controlevragen en samenvatting per stap uit de scène (`dump.ts`, `compact.ts`), plus delen van de artikelen | 45 lessen, minstens één per module |
| Factcheck | Primaire bronnen waar mogelijk (MCP-documentatie, n8n-licentie, Google Analytics-hulp, Open-Meteo, EUR-Lex via secundaire samenvatting, wetten.overheid.nl) | [hoofdstuk 8](#8-factcheck) |

### 2.1 Welke lessen diep zijn bekeken

| Cursus | In de browser doorlopen (inhoud en interactie) | Inhoud gelezen, niet in de browser | Alleen automatisch geïnventariseerd |
|---|---|---|---|
| 04 Marketing | Markt, doelgroep, probleem, aanbod (laptop, incl. opening); Positionering en kanaal (laptop; de vijf oefeningen geopend en gelezen, niet ingevuld); AVG en personalisatie (laptop, incl. afronding en "Volgende les"); Onderzoek je eigen klanten (alleen stap 3 en het werkstuk) | Selectiebias en grenzen; Bezwaren en bewijs; Het grote idee en het kanaalplan; CAC, attributiegrenzen en experimenten; Gepaste personalisatie (artikel, deels) | Je strategie op één pagina; Review mining; Concurrentie en zoekvragen; Waardepropositie en boodschaphiërarchie; Je stem vastleggen; We bouwen een campagne; Varianten maken; Doel, nulmeting en conversie; Eindproject |
| 05 Content | Briefing, outline, concept; Korte video's, hergebruik en ondertitels | Zes vragen vóór generatie; Artdirectie; Een stemprofiel bouwen; Van één interview naar tien stukken; Eindproject contentplan | Contentpijlers kiezen; Menselijke redactie en factcheck; Schrijf een artikel in vijf rondes; Het profiel testen; Merkconsistentie in beeld; Scripts, storyboards en stem; Contentworkflow in zeven stappen |
| 06 Automatiseren | Denk in workflows (gratis les); n8n, Make en Zapier-achtige platforms; Webhooks: de deurbel (laptop en mobiel); quiz module Bouwen | Je eerste workflow in tien minuten (scène en artikel); Deterministisch versus agentisch; Retries, logging, time-outs en ontdubbeling; Vijf AI-stappen in een flow; Eindproject | Het proces uittekenen; Wanneer je juist niet automatiseert; API's: het loket; Een AI-stap inbouwen; Wanneer wel en niet een agent; Wat er misgaat (ontleding); Menselijke goedkeuring; Monitoring en noodstop; Van formulier naar leadflow; Bouw je eigen versie |
| 07 Bouwen | Van prompt naar app (gratis les); Host, client, server, tools en context (laptop en mobiel); Je eerste API-aanroep (plus de API zelf aangeroepen); quiz module MCP; cursuspagina en introductie | Grenzen, technische schuld en beveiliging; Frontend tot hosting; Endpoint tot JSON; Beschrijf, genereer, inspecteer; Row Level Security; Vier beveiligingsregels; Permissies en beveiligingsgrenzen (deels); Eindproject | Van prompt naar werkende app; Praktische scenario's; Tabellen, relaties en authenticatie |
| 08 Klantcontact | Zes toepassingen (gratis les); Ophalen, context geven, antwoorden (RAG) | FAQ-bot tot agent; Kennisbank; Wanneer AI moet overdragen; Toon in vier elementen; Zes metingen; Deze chatbot klinkt goed (artikel, deels) | Analyseer je eigen klantvragen; Bouw je kennisstructuur; Ontwerp je escalatieregels; Antwoordsjablonen; Eindproject |
| 09 AI organiseren | Persoonsgegevens, vertrouwelijke data en verwerkers; Bewaartermijnen en rechten (stap 5, meting automatisch doorgaan); quiz module AI-roadmap | Van tool-first naar probleem-first (scène; is als referentieles al eerder getest); Vier fasen van volwassenheid; AI-beleid op één A4; Mensen en AI; ROI in vijf bronnen; Eindproject roadmap; artikelen privacy en mensen (deels) | Inventariseer wat er al gebruikt wordt; Doe de volwassenheidsmeting; Schrijf je AI-beleid; Een leerplan voor je team; Reken je eerste use case door; Nu, volgende, later |

Niet gedaan: oefeningen echt invullen in de vijf oefeningen van Positionering en kanaal (overgeslagen via de URL), een eindproject inleveren (dat kan niet; zie 4.4), de downloads openen, de lessen in donker thema of met een schermlezer, en de bouwopdrachten buiten het platform uitvoeren (n8n, Lovable, Supabase). Er is niet met deelnemers getest; alles over begrip en motivatie is **I** of **V**.

## 3. Automatische inventaris (alle 91 lessen)

Bron: `src/content/courses/0[4-9]-*.ts`, `src/content/scenes/**`, `src/content/work/*.ts`, `src/content/lessons/<cursus>/*.mdx`. Uitgerekend op 30-11-2026.

| Cursus | Modules | Lessen | Som lesminuten | Cursusintroductie (veld `hours`) | Cursuspagina (berekend) | Momenten op het podium | Controlevragen in lessen | Oefeningen op podium | Gradeerbare quizvragen | Modules zonder gradeerbare vraag | Gratis les |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 04 Marketing | 6 | 18 | 369 (6,2 u) | 6 tot 7 uur | ongeveer 6 uur | 364 | 18 | 5 (1 les) | 7 | 0 | 1 |
| 05 Content | 7 | 14 | 346 (5,8 u) | 6 tot 8 uur | ongeveer 6 uur | 258 | 14 | 0 | 6 | 1 | 1 |
| 06 Automatiseren | 7 | 18 | 383 (6,4 u) | 7 tot 9 uur | ongeveer 6 uur | 346 | 19 | 0 | 8 | 1 | 1 |
| 07 Bouwen | 7 | 14 | 281 (4,7 u) | 7 tot 9 uur | ongeveer 5 uur | 266 | 16 | 0 | 8 | 0 | 1 |
| 08 Klantcontact | 7 | 13 | 305 (5,1 u) | 6 tot 7 uur | ongeveer 5 uur | 274 | 18 | 0 | 6 | 1 | 1 |
| 09 AI organiseren | 7 | 14 | 335 (5,6 u) | 6 tot 8 uur | ongeveer 6 uur | 313 | 14 | 3 (1 les) | 6 | 1 | 1 |
| **Totaal** | **41** | **91** | **2019 (33,7 u)** | | | **1821** | **99 (3 zonder juist antwoord)** | **8 in 2 lessen** | **41** | **4** | **6** |

Vaste kenmerken van alle 91 lessen (C): elke les heeft een scène in de nieuwe lesvorm (`walkthrough: true`, opening met waarom, wat je leert, wat je doet en wat je meeneemt), 5 tot 10 stappen, 12 tot 26 momenten, 3 of 4 leerdoelen (`outcomes`), een voorbeeldkaart in bijna elke stap, minstens één controlevraag, een samenvatting, een werkstuk met 4 tot 7 versies en een artikel van 800 tot 1900 woorden. 8 lessen hebben een video met `provider: "placeholder"` (¹ in de tabel); de app toont dan "Schermopname volgt". Alle zes cursussen hebben niveau "Gevorderd" (`level: "intermediate"`).

Volgende-les-verwijzingen in de artikelen: 84 van 85 kloppen met de werkelijke volgende les. Eén verwijzing gebruikt een oude titel: `src/content/lessons/ai-content/contentpijlers-kiezen.mdx:81` noemt "Briefing, opzet, concept", de les heet "Briefing, outline, concept". **C, P3, quick win**


#### 4. Marketing met AI

| Module | Les | Soort | Min | Stappen | Momenten | Oefening op podium | Controlevragen | Werkstuk (versies) | Leerdoelen | Artikel (woorden) | Toetsvragen module (gradeerbaar/totaal) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| AI-marketingstrategie | Markt, doelgroep, probleem, aanbod (gratis) | uitleg | 16 | 6 | 15 | geen | 1 | 5 | 3 | 1083 | 1/2 |
|  | Positionering en kanaal | lees | 12 | 10 | 17 | 5× (compose, compare, classify) | 1 | 7 | 4 | 1123 |  |
|  | Je strategie op één pagina | oefening | 25 | 8 | 23 | geen | 1 | 6 | 4 | 1043 |  |
| Klantonderzoek | Review mining en interviews samenvatten | uitleg | 16 | 6 | 14 | geen | 1 | 5 | 3 | 1170 | 2/2 |
|  | Concurrentie en zoekvragen | lees | 12 | 8 | 24 | geen | 1 | 6 | 3 | 1071 |  |
|  | Selectiebias en grenzen | lees | 10 | 8 | 25 | geen | 1 | 7 | 3 | 1130 |  |
|  | Onderzoek je eigen klanten | oefening | 35 | 8 | 23 | geen | 1 | 6 | 4 | 1039 |  |
| Positionering en boodschap | Waardepropositie en boodschaphiërarchie | uitleg | 16 | 6 | 16 | geen | 1 | 5 | 3 | 1058 | 1/2 |
|  | Bezwaren en bewijs | lees | 12 | 8 | 25 | geen | 1 | 6 | 3 | 1113 |  |
|  | Je stem vastleggen | oefening | 25 | 8 | 23 | geen | 1 | 6 | 4 | 1177 |  |
| Campagneontwikkeling | Het grote idee en het kanaalplan | uitleg | 14 | 6 | 13 | geen | 1 | 5 | 3 | 1171 | 1/2 |
|  | We bouwen een campagne: van idee tot landingspagina ¹ | bouwles (kijk) | 30 | 8 | 23 | geen | 1 | 6 | 3 | 1304 |  |
|  | Varianten maken zonder te verwateren | oefening | 30 | 8 | 21 | geen | 1 | 6 | 4 | 1112 |  |
| Personalisatie | Gepaste personalisatie | uitleg | 14 | 6 | 16 | geen | 1 | 5 | 3 | 1360 | 1/2 |
|  | AVG en personalisatie | lees | 14 | 8 | 26 | geen | 1 | 7 | 3 | 1270 |  |
| Meting | Doel, nulmeting en conversie | uitleg | 14 | 5 | 12 | geen | 1 | 4 | 3 | 1209 | 1/2 |
|  | CAC, attributiegrenzen en experimenten | lees | 14 | 8 | 24 | geen | 1 | 7 | 3 | 1442 |  |
|  | Eindproject: Groeicampagne van 30 dagen | eindproject | 60 | 8 | 24 | geen | 1 | 7 | 4 | 1617 |  |

#### 5. Content maken met AI

| Module | Les | Soort | Min | Stappen | Momenten | Oefening op podium | Controlevragen | Werkstuk (versies) | Leerdoelen | Artikel (woorden) | Toetsvragen module (gradeerbaar/totaal) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Strategie vóór generatie | Doel, doelgroep, onderwerp, vorm, verspreiding, conversie (gratis) | uitleg | 16 | 7 | 19 | geen | 1 | 6 | 3 | 874 | 1/2 |
|  | Contentpijlers kiezen | oefening | 25 | 8 | 19 | geen | 1 | 7 | 3 | 942 |  |
| Schrijven met AI | Briefing, outline, concept | uitleg | 14 | 7 | 19 | geen | 1 | 6 | 3 | 1146 | 1/2 |
|  | Menselijke redactie en factcheck | lees | 14 | 7 | 18 | geen | 1 | 6 | 3 | 1088 |  |
|  | Schrijf een artikel in vijf rondes | oefening | 40 | 8 | 20 | geen | 1 | 7 | 3 | 1014 |  |
| Merkstemsysteem | Een stemprofiel bouwen uit je eigen teksten ¹ | bouwles (kijk) | 24 | 6 | 18 | geen | 1 | 6 | 3 | 1216 | 1/2 |
|  | Het profiel testen en bijstellen | oefening | 30 | 8 | 19 | geen | 1 | 6 | 3 | 951 |  |
| Beeld | Artdirectie, compositie, referentie en stijl | uitleg | 16 | 7 | 17 | geen | 1 | 6 | 3 | 1288 | 1/2 |
|  | Merkconsistentie in beeld | oefening | 30 | 8 | 20 | geen | 1 | 7 | 3 | 1065 |  |
| Video en audio | Scripts, storyboards en stem | uitleg | 14 | 7 | 17 | geen | 1 | 6 | 3 | 1100 | 1/1 |
|  | Korte video's, hergebruik en ondertitels | lees | 12 | 8 | 19 | geen | 1 | 7 | 3 | 1054 |  |
| Repurposing | Van één expertinterview naar tien stukken ¹ | bouwles (mee) | 35 | 7 | 17 | geen | 1 | 6 | 3 | 1426 | 1/1 |
| Contentworkflow | Idee → briefing → concept → review → publiceren → hergebruiken → meten | uitleg | 16 | 7 | 16 | geen | 1 | 6 | 3 | 1344 | 0/1 |
|  | Eindproject: Contentplan van 30 dagen | eindproject | 60 | 8 | 20 | geen | 1 | 7 | 3 | 1532 |  |

#### 6. Automatiseren met AI, n8n & Make

| Module | Les | Soort | Min | Stappen | Momenten | Oefening op podium | Controlevragen | Werkstuk (versies) | Leerdoelen | Artikel (woorden) | Toetsvragen module (gradeerbaar/totaal) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Denk in workflows, niet in tools | Denk in workflows, niet in tools (gratis) | lees | 12 | 9 | 24 | geen | 2 | 7 | 3 | 1011 | 2/2 |
|  | Het proces uittekenen | oefening | 30 | 8 | 22 | geen | 1 | 7 | 3 | 1169 |  |
|  | Wanneer je juist niet automatiseert | lees | 10 | 8 | 21 | geen | 1 | 7 | 3 | 1071 |  |
| No-code automatisering | n8n, Make en Zapier-achtige platforms | uitleg | 16 | 7 | 17 | geen | 1 | 6 | 3 | 1314 | 1/1 |
|  | Je eerste workflow in tien minuten ¹ | quick win | 6 | 6 | 16 | geen | 1 | 5 | 3 | 821 |  |
| Webhooks en API's | Webhooks: de deurbel | uitleg | 12 | 7 | 17 | geen | 1 | 6 | 3 | 1217 | 1/1 |
|  | API's: het loket | uitleg | 14 | 8 | 19 | geen | 1 | 6 | 3 | 1445 |  |
| AI toevoegen | Classificeren, samenvatten, routeren, extraheren, concepten | uitleg | 16 | 7 | 18 | geen | 1 | 5 | 3 | 1232 | 1/1 |
|  | Een AI-stap inbouwen | oefening | 35 | 8 | 21 | geen | 1 | 6 | 3 | 1174 |  |
| Agents versus workflows | Deterministisch versus agentisch | uitleg | 14 | 7 | 18 | geen | 1 | 6 | 3 | 1334 | 1/2 |
|  | Wanneer wel, en wanneer niet, een agent | lees | 12 | 8 | 19 | geen | 1 | 7 | 3 | 1194 |  |
|  | Wat er misgaat in deze automatisering ¹ | ontleding | 14 | 8 | 21 | geen | 1 | 7 | 3 | 1347 |  |
| Betrouwbaarheid | Retries, logging, time-outs en ontdubbeling | uitleg | 16 | 7 | 18 | geen | 1 | 6 | 3 | 1704 | 2/2 |
|  | Menselijke goedkeuring, fallback en kosten | uitleg | 14 | 8 | 20 | geen | 1 | 7 | 3 | 1685 |  |
|  | Monitoring en noodstop | oefening | 25 | 8 | 20 | geen | 1 | 6 | 3 | 1280 |  |
| Bouwen | Van formulier naar automatische leadopvolging ¹ | bouwles (kijk) | 32 | 7 | 17 | geen | 1 | 6 | 3 | 1577 | 0/1 |
|  | Bouw je eigen versie | bouwles (mee) | 60 | 8 | 21 | geen | 1 | 7 | 3 | 1355 |  |
|  | Eindproject: Mijn eerste AI-automatisering | eindproject | 45 | 8 | 17 | geen | 1 | 7 | 3 | 1370 |  |

#### 7. Bouwen met AI: Lovable, API's, MCP & moderne apps

| Module | Les | Soort | Min | Stappen | Momenten | Oefening op podium | Controlevragen | Werkstuk (versies) | Leerdoelen | Artikel (woorden) | Toetsvragen module (gradeerbaar/totaal) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| AI verandert hoe software wordt gemaakt | Van prompt naar app (gratis) | lees | 12 | 7 | 20 | geen | 2 | 5 | 3 | 1027 | 1/1 |
|  | Grenzen, technische schuld en beveiliging | lees | 14 | 8 | 22 | geen | 1 | 7 | 3 | 1148 |  |
| Apps bouwen in Lovable-stijl | Beschrijf, genereer, inspecteer, itereer, test | uitleg | 16 | 7 | 16 | geen | 1 | 5 | 3 | 1086 | 1/1 |
|  | Van prompt naar werkende app ¹ | bouwles (kijk) | 30 | 8 | 21 | geen | 1 | 7 | 3 | 1455 |  |
| De lagen van een moderne webapp | Frontend, backend, database, authenticatie, hosting | uitleg | 18 | 7 | 19 | geen | 2 | 6 | 3 | 1323 | 1/1 |
| API's | Endpoint, verzoek, antwoord, authenticatie, JSON | uitleg | 16 | 7 | 17 | geen | 1 | 6 | 3 | 1325 | 1/1 |
|  | Je eerste API-aanroep | oefening | 25 | 8 | 21 | geen | 1 | 7 | 3 | 979 |  |
| MCP: Model Context Protocol | Host, client, server, tools en context | uitleg | 18 | 7 | 17 | geen | 1 | 6 | 3 | 1228 | 2/2 |
|  | Permissies en beveiligingsgrenzen | lees | 14 | 8 | 20 | geen | 1 | 7 | 3 | 1103 |  |
|  | Praktische scenario's voor een klein bedrijf | lees | 12 | 7 | 18 | geen | 1 | 6 | 3 | 1181 |  |
| Database en Supabase | Tabellen, relaties en authenticatie | uitleg | 16 | 7 | 19 | geen | 1 | 6 | 3 | 1292 | 1/1 |
|  | Row Level Security uitgelegd | uitleg | 14 | 8 | 21 | geen | 1 | 7 | 3 | 1430 |  |
| Beveiliging | Omgevingsvariabelen, autorisatie, validatie, least privilege | uitleg | 16 | 7 | 16 | geen | 1 | 6 | 3 | 1653 | 1/1 |
|  | Eindproject: Mijn eerste bedrijfsapp met AI | eindproject | 60 | 8 | 19 | geen | 1 | 7 | 3 | 1539 |  |

#### 8. AI voor klantcontact

| Module | Les | Soort | Min | Stappen | Momenten | Oefening op podium | Controlevragen | Werkstuk (versies) | Leerdoelen | Artikel (woorden) | Toetsvragen module (gradeerbaar/totaal) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Waar AI helpt | Triage, zoeken, concepten, samenvatten, classificeren, zelfservice (gratis) | uitleg | 16 | 8 | 20 | geen | 3 | 7 | 3 | 980 | 1/1 |
|  | Analyseer je eigen klantvragen | oefening | 30 | 8 | 22 | geen | 1 | 7 | 4 | 1003 |  |
| Kennis komt eerst | Kennisbank, kwaliteit, eigenaarschap en versheid | uitleg | 16 | 6 | 19 | geen | 1 | 5 | 3 | 1237 | 1/1 |
|  | Bouw je kennisstructuur | oefening | 35 | 8 | 22 | geen | 1 | 7 | 4 | 1137 |  |
| Chatbots en assistenten | FAQ-bot, RAG-assistent, transactionele assistent, agent | uitleg | 16 | 6 | 20 | geen | 1 | 5 | 3 | 1453 | 1/1 |
|  | Deze chatbot klinkt goed, maar is onveilig. Waarom? ¹ | ontleding | 14 | 8 | 22 | geen | 1 | 7 | 3 | 1318 |  |
| RAG, conceptueel | Ophalen, context geven, antwoorden | uitleg | 16 | 10 | 23 | geen | 4 | 7 | 3 | 1067 | 1/1 |
| Escalatie | Wanneer AI moet overdragen | uitleg | 14 | 6 | 18 | geen | 1 | 5 | 3 | 1438 | 1/1 |
|  | Ontwerp je escalatieregels | oefening | 30 | 8 | 22 | geen | 1 | 7 | 4 | 1301 |  |
| Toon en klantervaring | Empathie, helderheid, transparantie, bevestiging | uitleg | 14 | 6 | 20 | geen | 1 | 5 | 3 | 1590 | 1/1 |
|  | Antwoordsjablonen die meebewegen | oefening | 30 | 7 | 23 | geen | 1 | 6 | 3 | 1273 |  |
| Meting | Oplossingsgraad, escalatie, tevredenheid, reactietijd, correcties, onveilige antwoorden | uitleg | 14 | 7 | 22 | geen | 1 | 6 | 3 | 1417 | 0/1 |
|  | Eindproject: Blauwdruk voor AI-klantenservice | eindproject | 60 | 8 | 21 | geen | 1 | 7 | 3 | 1366 |  |

#### 9. AI organiseren in je bedrijf

| Module | Les | Soort | Min | Stappen | Momenten | Oefening op podium | Controlevragen | Werkstuk (versies) | Leerdoelen | Artikel (woorden) | Toetsvragen module (gradeerbaar/totaal) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Stop met losse tools | Eerst het probleem, dan de tool (gratis) | lees | 12 | 9 | 20 | 3× (classify, define) | 1 | 6 | 4 | 1226 | 1/1 |
|  | Inventariseer wat er al gebruikt wordt | oefening | 30 | 8 | 24 | geen | 1 | 7 | 4 | 982 |  |
| AI-volwassenheid | Verkennen, adopteren, integreren, opschalen | uitleg | 14 | 7 | 23 | geen | 1 | 6 | 3 | 1260 | 1/1 |
|  | Doe de volwassenheidsmeting | oefening | 25 | 8 | 22 | geen | 1 | 7 | 4 | 1125 |  |
| AI-governance | Eigenaarschap, goedgekeurde tools, gegevensomgang, controle, risiconiveaus | uitleg | 18 | 6 | 20 | geen | 1 | 5 | 3 | 1389 | 1/1 |
|  | Schrijf je AI-beleid | oefening | 40 | 8 | 23 | geen | 1 | 6 | 3 | 1079 |  |
| Privacy en beveiliging | Persoonsgegevens, bedrijfsvertrouwelijke data en verwerkers | uitleg | 18 | 7 | 23 | geen | 1 | 6 | 3 | 1864 | 1/1 |
|  | Bewaartermijnen en rechten | lees | 12 | 8 | 23 | geen | 1 | 7 | 3 | 1266 |  |
| Mensen en AI | Aanvulling, controle, vaardigheden, verandering | uitleg | 16 | 7 | 23 | geen | 1 | 6 | 3 | 1503 | 1/1 |
|  | Een leerplan voor je team | oefening | 30 | 8 | 21 | geen | 1 | 7 | 4 | 1093 |  |
| ROI | Tijd, omzet, vermeden kosten, kwaliteit, risico | uitleg | 16 | 7 | 21 | geen | 1 | 6 | 3 | 1493 | 1/1 |
|  | Reken je eerste use case door | oefening | 30 | 8 | 24 | geen | 1 | 7 | 4 | 1090 |  |
| AI-roadmap | Nu, Volgende, Later | uitleg | 14 | 7 | 22 | geen | 1 | 6 | 3 | 1244 | 0/1 |
|  | Eindproject: Mijn AI-roadmap | eindproject | 60 | 8 | 24 | geen | 1 | 7 | 4 | 1723 |  |


¹ Bouwles of ontleding met een video die nog niet is opgenomen (`video.provider: "placeholder"`).

## 4. Bevindingen over alle zes cursussen

### 4.1 Begripscontrole is te raden

**Bewijs.**
- Modulequizzen (C): van de 41 meerkeuzevragen in 04 tot en met 09 staat het juiste antwoord 40 keer op plek B van 3 en 1 keer op plek B van 2. In alle 41 is het juiste antwoord het langste. De afleiders zijn vaak "Geen", "Niets" of "Het is te traag". Voorbeeld `src/content/courses/07-bouwen-met-ai.ts:85`: "Wat doet een MCP-server? A Het is een AI-model / B Het stelt tools en context van een systeem beschikbaar aan een AI-assistent, binnen afgesproken grenzen / C Het host je website". De quizpagina schudt de opties niet (geen shuffle in `src/components/learn/Quiz.tsx` of de quizroute).
- Browser (O): in `/app/courses/bouwen-met-ai/quiz/mcp` liet ik een script per vraag blind de langste optie kiezen. Uitkomst: "2 van 2 goed. Gehaald. +30 XP" en de knop "Door naar de volgende module". Zie ![Quiz gehaald door de langste optie te kiezen](img/lmsb-quiz-langste-antwoord.jpg)
- Controlevragen in de lessen (C): 99 vragen, 88 met twee opties, 3 zonder juist antwoord (keuzevragen). Het juiste antwoord staat 86 van 96 keer bovenaan en is 85 keer het langste. De foute optie is meestal een stroman ("Agent, dat is moderner", "Laten staan, het werkt", "Ja, we hebben het adres toch al").
- Omvang (C): de meeste modules hebben één gradeerbare vraag. Totaal 41 gradeerbare vragen voor 91 lessen.
- Het certificaat "Kennis getoetst" (`src/content/credentials.ts:11`, `:147`) vraagt alle modulequizzen met 70%. Met de patronen hierboven toetst dat vooral leesvaardigheid van antwoordlengte.

**Waarom dit telt (I).** Een controlevraag met een stroman bevestigt alleen wat de leerling net las; hij laat niet zien of iemand het begrip kan toepassen in een nieuwe situatie. Voor een leerproduct dat AI-geletterdheid belooft, en een bewijs met "Kennis getoetst" uitgeeft, is dit het belangrijkste leerprobleem in deze cursussen.

**Oplossing.** P1, contentrework plus technisch.
1. Technisch (quick win): opties schudden per weergave in `Quiz.tsx` en in de controlevraag op het podium; bewaar de volgorde per sessie zodat "Nog eens" niet verspringt.
2. Schrijfregel: drie of vier opties van vergelijkbare lengte; elke afleider is een echte misvatting die in de les voorkomt; het juiste antwoord is niet het enige met een nuance.
3. Minstens twee gradeerbare vragen per module, waarvan één scenario in een nieuwe situatie (transfer), niet de casus uit de les.

Voorbeeld herschreven vraag (MCP, `07-bouwen-met-ai.ts:85`):

> Je sluit een MCP-server aan op je agenda. Welke uitspraak klopt?
> A. De assistent kan na het aansluiten alles in je agenda wat jij ook kunt.
> B. De assistent kan alleen de tools gebruiken die de server aanbiedt, met de rechten van het account waarmee de server werkt. *(juist)*
> C. De server beslist zelf welke afspraken de assistent te zien krijgt, op basis van wat het model vraagt.
> D. De host stuurt het model rechtstreeks naar de agendasoftware.
> Uitleg bij A: dat geldt alleen als de server met jouw volledige account werkt; dat is precies wat je voorkomt. Bij C: de server is geen model; hij biedt aan wat hij is gebouwd om aan te bieden. Bij D: het model komt nooit in de software zelf, de client stuurt de aanroep door.

### 4.2 Reflectiequizzen worden automatisch gehaald

**Bewijs (O, C).** Modules zonder gradeerbare vraag: 05 Contentworkflow, 06 Bouwen, 08 Meting, 09 AI-roadmap. In `/app/courses/ai-automatiseren/quiz/bouwen` en `/app/courses/ai-operating-system/quiz/ai-roadmap` gaf "Quiz inleveren" zonder iets te typen: "0 van 0 goed. Gehaald. +30 XP. Gehaald. Je kunt dit nu toepassen in je eigen bedrijf." Code: `src/app/app/actions.ts:197` (`passed = total === 0 ? true : ...`). De kop zegt "1 vragen" (`src/app/app/courses/[courseSlug]/quiz/[moduleSlug]/page.tsx:29`).

![Lege reflectie, toch gehaald](img/lmsb-reflectiequiz-gehaald.jpg)

**Oplossing.** P1, quick win. Bij een module met alleen reflectie: geen score en geen "Gehaald", maar "Opgeslagen" zodra er minstens één zin staat; knop pas actief na tekst. Kop: "1 vraag" of "1 reflectievraag". Tekst na inleveren: "Je antwoord is bewaard bij deze module. Lees de toelichting en vergelijk die met wat je schreef." Liever nog: voeg per module één gradeerbare vraag toe (zie 4.1).

### 4.3 Oefenen gebeurt naast het podium, niet erop

**Bewijs (C, O).** De interactieve oefenvormen (`practice.kind`: compose, compare, classify, define) staan in 2 van de 91 lessen: Positionering en kanaal (vijf oefeningen) en Van tool-first naar probleem-first (drie). Beide zijn leeslessen. De 36 lessen van het soort oefening (21), bouwles (6), ontleding (2), quick win (1) en eindproject (6) hebben op het podium dezelfde vorm als een uitlegles: een uitgewerkt voorbeeld in momenten plus één tweekeuzevraag. Het echte werk staat in het artikel onder de les (`BuildStep`, `Checklist`, `PromptBlock`) en gebeurt in je eigen tools. Voorbeeld: "Onderzoek je eigen klanten" (35 minuten) toont op het podium hoe Studio Noord classificeert; de leerling verzamelt dertig uitingen buiten het platform (`src/content/lessons/ai-marketing/onderzoek-je-eigen-klanten.mdx:13-60`).

**Wat goed is (C).** De instructies in het artikel zijn concreet en uitvoerbaar: tijd per stap, een controle op wat het model teruggeeft ("Pak vijf willekeurige rijen ... staat het er woord voor woord?"), "Klaar als"-lijsten en wat je bewaart voor de volgende les.

**Probleem (I).** De opening belooft het eigen resultaat ("Wat je meeneemt: Vier scherpe antwoorden voor je eigen bedrijf", `src/content/scenes/ai-marketing.ts:13`), terwijl de les op het podium alleen kijken en één keuze vraagt ("Wat je zelf doet: Je ziet de vier vragen vaag en scherp beantwoord, en beoordeelt één zin van een homepage"). Wie alleen het podium volgt, en dat is de bedoeling van de nieuwe lesvorm, maakt niets.

**Oplossing.** P1, structureel ontwerp.
- Kort: maak "Wat je meeneemt" eerlijk. Voorbeeld voor Markt, doelgroep, probleem, aanbod: "Wat je meeneemt: hoe je de vier vragen scherp krijgt, met een voorbeeld. Je eigen vier antwoorden schrijf je in de oefening onder de les." **quick win**
- Structureel: geef elke les van het soort oefening één `define`- of `compose`-oefening op het podium die het eigen resultaat vastlegt (de vorm bestaat al en werkt; zie de probleemkaart in 09 les 1). Begin met de zes eindprojecten en de lessen die een eindproductonderdeel opleveren (04: strategie op één pagina, vijf pijnpunten, stemprofiel; 06: architectuurcanvas; 08: kennisstructuur, escalatieregels; 09: beleid, ROI).

### 4.4 Het werkstuk is van het voorbeeldbedrijf, niet van de leerling

**Bewijs (O, C).** In "Onderzoek je eigen klanten" opent de werkstukknop "Werkstuk · bij classificeren: De pagina met pijnpunten van Studio Noord ... pijnpunten.md versie 2". Knoppen: "Voorbeeld groter, Inklappen, Verberg, Vorige versie, Volgende versie". Er is geen invulveld, geen kopie naar een eigen versie en geen opslag. `src/content/work/index.ts` bevat per scène één vast bestand; 567 versies over de 91 lessen, allemaal van Van Dijk, Studio Noord, Mira of een webshop.

![Oefenles toont het werkstuk van Studio Noord](img/lmsb-oefenles-voorbeeldbedrijf-1280.jpg)

Het eindproject heeft geen inlevering: de cursuspagina toont de opleveringen als lijst met een link "Implementatietaken" naar het algemene `/app/execute` (`src/app/app/courses/[courseSlug]/page.tsx:141-155`); een eindprojectles gebruikt dezelfde afronding als elke andere les (C, zelfde lesspeler), dus "Rond deze les af" met XP en "Volgende les" (O in de AVG-les: "+70 XP ... Volgende les").

**Probleem (I).** De opbouw "werkstuk groeit per stap" is didactisch sterk (worked example met fading is een bekend effectief patroon), maar het eigen werkstuk, dat volgens elke opening het resultaat is, bestaat in het platform niet. Er is daardoor ook geen feedback op eigen werk, geen hergebruik tussen lessen binnen het account en geen bewijs bij het certificaat. Dit is in lijn met wat de eigenaar zelf noteerde ("Er is geen opslag in het account, omdat het LMS daar nu geen werkproduct voor heeft", `docs/human-ahead/visual-is-the-lesson.md`).

**Oplossing.** P1, structureel ontwerp en technisch. Fase 1: knop "Maak er mijn versie van" bij het werkstuk, die de laatste versie als sjabloon kopieert naar een bewerkbaar notitieveld per les (bestaat al als "Jouw notities" in de afronding), met export als `.md`. Fase 2: werkstukken in het account, zichtbaar in de volgende les ("Je pijnpunten uit module 2") en verzameld in het eindproject. Fase 3: zelfbeoordeling van het eindproject tegen de "Klaar als"-lijst, met de ingevulde lijst als bijlage bij het certificaat.

### 4.5 Studieduur en voorkennis zijn niet consistent zichtbaar

**Bewijs.**
- Studieduur (O, C): cursusintroductie 07 toont "7 modules · 14 lessen · 7 tot 9 uur" (in de interface met een streepje tussen 7 en 9) (`src/components/learn/CourseIntroduction.tsx:166`, veld `hours` in `src/content/courses/07-bouwen-met-ai.ts`); de app-cursuspagina en publieke cursuspagina tonen "ongeveer 5 uur" (berekend met `hoursLabel`). Ook `src/lib/seo.tsx:63` gebruikt het oude veld. Voor 06: intro "7 tot 9 uur", cursuspagina "ongeveer 6 uur".
- Lesduur (C): "Je eerste workflow in tien minuten" heeft `minutes: 6`. Les "Selectiebias en grenzen" heeft 10 minuten voor 25 momenten plus een artikel van ruim 1100 woorden; mijn schatting voor rustig lezen is 13 minuten (I).
- Voorkennis (O, C): `prerequisites` staat alleen op de publieke cursuspagina (`src/app/(marketing)/courses/[slug]/page.tsx:223`). De app-cursuspagina en de introductie tonen hem niet. Voor 07 ("Cursus 2 en bij voorkeur 6", "Geen programmeerervaring nodig") en 09 ("Cursus 1 en minstens één praktijkcursus") is dat juist de informatie die een leerling bij de start nodig heeft.
- Introductie 07 toont bij "Wat je leert" vier van de zeven leerdoelen; MCP, databases en beveiliging, de drie zwaarste onderdelen, ontbreken (O, `intro-bouwen-met-ai`).

**Oplossing.** P2, quick win. Verwijder het veld `hours` of laat de introductie `hoursLabel` gebruiken. Voeg op stap 3 van de introductie een regel toe. Voorbeeld voor 07: "Wat je vooraf nodig hebt: je kunt met een AI-assistent werken (cursus 2). Cursus 6 helpt, omdat API's en webhooks daar eerst rustig worden uitgelegd. Programmeren hoeft niet; je leest wel korte stukjes JSON en instellingen." Laat de introductie alle leerdoelen tonen, of kies de vier die het eindproject dragen.

### 4.6 Overlap tussen cursussen wordt niet benut

| Onderwerp | Waar | Wat dubbel is | Verwijzing aanwezig? |
|---|---|---|---|
| API's (endpoint, verzoek, antwoord, sleutel, JSON) | 06 module 3 "API's: het loket"; 07 module 4 "Endpoint, verzoek, antwoord, authenticatie, JSON" | Dezelfde vijf begrippen, ander voorbeeld | Nee: de opening in 07 verwijst naar "de vorige les" (de lagen), niet naar cursus 6 (C, `api-verzoek-en-antwoord`) |
| Webhooks | 06 "Webhooks: de deurbel"; 07 stap 5 "Webhook: de API andersom" | Definitie en handtekeningcontrole | Nee |
| Stemprofiel | 04 "Je stem vastleggen"; 05 module 3 "Een stemprofiel bouwen" en "Het profiel testen" | Hetzelfde product, twee werkwijzen | Eenzijdig: 04 verwijst vooruit naar cursus 5 (`je-stem-vastleggen.mdx:81`), 05 niet terug |
| AVG (grondslag, doelbinding, minimalisatie, verwerker) | 04 module 5; 09 module 4 | Beginselen en verwerkersovereenkomst | Nee |
| Least privilege, human-in-the-loop, agent | 06, 07 en 08 | Steeds opnieuw gedefinieerd | Niet als terugkerend begrip gemarkeerd |

**Probleem (I).** Herhaling is nuttig als het bewust is (ophalen uit het geheugen, verdiepen). Nu krijgt wie 06 en 07 achter elkaar volgt dezelfde uitleg twee keer, zonder dat de tweede keer op de eerste bouwt. Slechts 13 van de 91 artikelen noemen een andere cursus.

**Oplossing.** P2, contentrework. Maak in 07 van de API-les een verdiepingsles voor wie 06 deed ("Je kent endpoint, verzoek en antwoord uit cursus 6. Hier zie je wat er verandert als jouw eigen app de aanroep doet: de sleutel op de server, en de fallback in je scherm.") en een korte opfrisser voor wie 06 oversloeg. Leg terugkerende begrippen vast in een begrippenregister dat de les kan tonen als "Ken je al uit cursus 6".

### 4.7 Technisch niveau van 06 en 07: begrijpelijk, maar de praktijkstap ontbreekt

**Wat goed is (C, O).** Elke term krijgt bij de eerste keer een beschrijvende uitleg, conform de copyrichtlijn: trigger, input, run, retry, time-out, ontdubbeling, statuscode, JSON, omgevingsvariabele, autorisatie, token, policy, RLS. Het tempo per moment is laag (één begrip per moment), de casussen zijn herkenbaar (formulier naar chatbericht, monteurs die andermans klus zien), en er is een echte, veilige hands-on-oefening met een openbare API (Open-Meteo, geverifieerd: de aanroep geeft JSON, zonder `latitude` een status 400 met een foutboodschap).

**Probleem.**
- Begripsdichtheid (C): momenten met het label definitie of begrip per les, gemiddeld: 06 3,8, 07 3,2, 09 5,6, 04 2,5. "Frontend tot hosting" brengt in 19 momenten ongeveer veertien nieuwe termen (frontend, backend, database, authenticatie, autorisatie, token, policy, Row Level Security, hosting, omgevingsvariabele, publishable key, secret key, service role key, `NEXT_PUBLIC_`). Voor een beginner zonder technische achtergrond is dat aan de bovengrens (I, V).
- Praktijkdrempel (C): de bouwlessen zijn bewust toolneutraal ("Open de node-editor en maak een nieuwe, lege workflow", `je-eerste-workflow-in-tien-minuten.mdx:15`; "Een werkende workflow in het platform dat je in de vorige les koos", regel 5). De vorige les leert kiezen, niet installeren of een account maken. De schermopnames van de bouw- en ontleedlessen bestaan nog niet (06: 3 lessen, 05: 2, 04: 1, 07: 1, 08: 1). Cursus 07 heet "Lovable, API's, MCP & moderne apps", maar geen les laat Lovable stap voor stap zien.
- Volgorde (I): 07 zet MCP (module 5) vóór databases en RLS (module 6), terwijl MCP-permissies leunen op "account met rechten" en least privilege, die pas in module 7 hun eigen les krijgen.

**Antwoord op de vraag "te technisch of te vroeg voor beginners?" (I).** Niet te technisch voor iemand die cursus 1 en 2 deed en bewust kiest voor "bouwen" of "automatiseren": de uitleg is zorgvuldig. Wel te vroeg als een beginner er rechtstreeks instapt, omdat de voorkennis in de app niet zichtbaar is (4.5) en het niveau "Gevorderd" voor alle zes cursussen gelijk is, ook voor 09 (strategie, nauwelijks techniek). En de belofte "Je hebt aan het eind iets dat echt draait" (06) en "een werkend prototype" (07) hangt af van een toolstap die de cursus niet begeleidt.

**Oplossing.** P1, contentrework. Voeg in 06 module 2 en 07 module 2 een les "Je werkplek klaarzetten" toe (15 minuten): account aanmaken bij één met naam genoemde tool (bijvoorbeeld n8n Cloud of Make; Lovable met Supabase), testkanaal, testgegevens, waar je de sleutel niet neerzet. Houd de rest toolneutraal. Zet tot de opnames er zijn bij elke bouwles vijf schermafbeeldingen van de echte tool in het artikel. Geef 09 niveau "Basis" of een eigen label ("Voor eigenaren en leidinggevenden").

### 4.8 Opening, ritme en afronding

**Wat goed is (O).** Elke les opent met dezelfde kaart (module, les x van y, minuten, stappen; waarom nu, wat je leert, wat je zelf doet, wat je meeneemt). Elke stap heeft een kop met soort en vraag, momenten met "Nog eens" en "Verder", een inzicht ("Dit neem je mee") en "Volgende stap". De afronding opent na "Rond de les af", toont de leerdoelen, de modulequiz bij de laatste les van de module, notities en materiaal, en na "Rond deze les af" de knop "Volgende les" (O, AVG-les: voortgang van 2 naar 3 van 18). Dat is een rustig en voorspelbaar ritme (signaling, segmenting).

**Problemen.**
- De opening zegt "Zo werkt het: elk moment gaat na de leestijd vanzelf verder" (O). Gemeten zonder muis op de kaart: 19 seconden voor een moment van 59 woorden, 15 seconden voor 33 woorden (O, `bewaartermijnen-en-rechten#stap-5`). Ook bij het inzicht loopt een aftelling op "Volgende stap" (O: draaiend icoon; C: `data-auto="run"` op de knop, `src/components/learn/CanvasStage.tsx:1295`). Wie langzamer leest of eerst naar het beeld kijkt, moet de kaart aanwijzen of pauzeren. Dat staat in de opening, maar is voor een B1-lezer een extra taak (I). WCAG 2.2.1 (aanpasbare timing) wordt gehaald via pauzeren en aanwijzen; controleer of toetsenbordgebruikers dat ook kunnen (V). P2.
- Op 1280 × 800 valt de knop "Start" van de opening onder de rand van de kaart; je moet in de kaart scrollen om te beginnen (O). P2, quick win. ![Opening op 1280 × 800](img/lmsb-opening-1280.jpg)
- Dubbele nummering: de stappenbalk zegt stap 3, de kop zegt "Stap 2: de outline" (Briefing, outline, concept) of "Stap 1: de trigger" (Je eerste workflow). Methode-stappen en lesstappen lopen door elkaar (O). In dezelfde stap springt de voorbeeldlijst van 3 naar 5 omdat een regel is ingekort. P2, quick win: schrijf "Tweede stap van de methode: de outline" of nummer de methode met letters. ![Twee nummeringen en een lijst die van 3 naar 5 springt](img/lmsb-briefing-stapnummers-1280.jpg)
- De controlevraag laat je na een fout antwoord direct "Volgende stap" kiezen, met uitleg (O). Dat is vriendelijk, maar er is geen tweede poging met een andere situatie (I).


## 5. Per cursus en per module

Legenda bij de moduletabellen: **Plek** = logisch op deze plaats in de cursus; **Volledig** = dekt wat de belofte van de module zegt; **Bouwt voort** = de opening verwijst naar en gebruikt wat eerder is gemaakt; **Toets** = gradeerbare quizvragen. Oordelen per module zijn **C** voor wat in de bestanden staat en **I** voor de beoordeling; modules met alleen geïnventariseerde lessen zijn op opening, samenvatting en artikelkoppen beoordeeld.

### 5.1 Cursus 04 Marketing met AI

| Vraag | Bevinding |
|---|---|
| Eindniveau | Een ondernemer kan van klantonderzoek tot meetplan een campagne opzetten waarin AI vragen stelt en varianten maakt en de ondernemer kiest. Dat is een realistisch niveau voor "Gevorderd". (C, I) |
| Voorkennis | "Cursus 1 en 2, een product of dienst". Alleen zichtbaar op de publieke pagina (4.5). |
| Leerdoelen | De zes `youLearn`-regels lopen één op één met de zes modules. Per les 3 of 4 leerdoelen, concreet geformuleerd ("Een positioneringszin bouwen uit drie keuzes, en toetsen aan concurrenten en aan wat klanten schrijven"). (C) |
| Terugkerende begrippen | voice of customer, AI stelt vragen en jij kiest, bewijs dat de klant kan controleren, nulmeting, één briefing als bron. Ze komen terug in openingen, werkstukken en eindproject. Sterk punt. (C) |
| Opbouw | Strategie, onderzoek, boodschap, campagne, personalisatie, meting. Logisch en elke opening verwijst naar het vorige product ("In de vorige les schreef je vier antwoorden op"). (C) |
| Begrip of toepassing | Podium: begrip met uitgewerkt voorbeeld. Artikel: toepassing met BuildSteps. Alleen Positionering en kanaal laat de leerling op het podium zelf bouwen. (C) |
| Begripscontrole | 7 gradeerbare vragen, allemaal te raden (4.1). In de gratis les is de controlevraag inhoudelijk onzuiver: het juiste antwoord is "Doelgroep, probleem én aanbod zijn vaag", maar de feedback op de andere optie zegt "De markt is ook vaag" (`src/content/scenes/ai-marketing.ts:71`). Dan is het juiste antwoord onvolledig. (O, C) |
| Eindopbrengst | Groeicampagne van 30 dagen in zes onderdelen. De zes onderdelen dekken de zes modules. Geen inlevering of feedback (4.4). |
| Eindopdracht en leerdoelen | Goed op elkaar afgestemd. Ontbreekt: de wettelijke kant van e-mail en tracking (8, F2), terwijl "Personalisatieregels" een oplevering is. |

Herschreven controlevraag gratis les (P2, quick win): vraag "Welke van de vier vragen beantwoordt deze zin?", opties "Geen enkele: 'ondernemers' is te breed, en probleem en aanbod ontbreken" (juist), "Alleen de markt is te breed", "Alleen het aanbod ontbreekt".

| Module | Plek | Volledig | Overlap | Bouwt voort | Toets |
|---|---|---|---|---|---|
| AI-marketingstrategie | Ja, fundament | Ja; Positionering en kanaal is de rijkste les van de zes cursussen (vijf oefeningen) | Naam botst met module 3 ("Positionering en boodschap"); inhoud verschilt wel (keuze tegenover formulering) | n.v.t. | 1 |
| Klantonderzoek | Ja | Ja, inclusief selectiebias, stille groep en afhakers: zeldzaam goed | Review mining ook in 08 "Analyseer je eigen klantvragen" | Ja | 2 |
| Positionering en boodschap | Ja | Ja; bezwaren met controleerbaar bewijs is sterk | Stemprofiel dubbel met 05 module 3 | Ja, gebruikt pijnpunten uit module 2 | 1 |
| Campagneontwikkeling | Ja | Inhoud ja; de bouwles heeft geen opname | Briefing dubbel met 05 | Ja | 1 |
| Personalisatie | Ja | Onvolledig: Telecommunicatiewet (spamregels, cookies) ontbreekt | AVG dubbel met 09 module 4 | Ja | 1 |
| Meting | Ja | Ja; eerlijk over attributie, CAC met eigen uren | Nulmeting ook in 09 | Ja | 1 |

### 5.2 Cursus 05 Content maken met AI

| Vraag | Bevinding |
|---|---|
| Eindniveau | Een herhaalbaar contentsysteem (pijlers, stemprofiel, kalender, workflow, sjablonen) dat de maand na de cursus draait. (C) |
| Voorkennis | "Cursus 2, minstens vijf eigen teksten die je goed vindt". Praktische, toetsbare voorkennis. Niet zichtbaar in de app. |
| Leerdoelen | Per les drie, concreet. De cursus mengt tekst, beeld en video in losse modules van één of twee lessen; repurposing is één les. (C) |
| Terugkerende begrippen | zes vragen vóór het stuk, briefing, eigen materiaal dat alleen jij hebt, letterlijke citaten, review, één stap tegelijk aanpassen. (C) |
| Opbouw | Strategie, schrijven, stem, beeld, video, repurposing, workflow. Logisch, maar beeld en video staan los van het eindproject: de opleveringen noemen geen beeldstijlgids, terwijl de eindprojectles die wel meeneemt (`eindproject-30-day-content-engine`, stap 1). (C) |
| Begripscontrole | 6 gradeerbare vragen; module Contentworkflow alleen reflectie (4.2). |
| Eindopbrengst en leerdoelen | Goed afgestemd voor tekst; beeld en video wegen licht. |
| Didactisch sterk | "Van één interview naar tien stukken": de bewaking van letterlijke citaten ("'ik zeg nee' wordt 'wij raden af'") en "de spreker leest mee" leren kritisch omgaan met wat een model van een bron maakt. Dat is AI-geletterdheid in de praktijk. (C, I) |

| Module | Plek | Volledig | Overlap | Bouwt voort | Toets |
|---|---|---|---|---|---|
| Strategie vóór generatie | Ja | Ja | Zes vragen lijken op de vier vragen uit 04 module 1 | n.v.t. | 1 |
| Schrijven met AI | Ja | Ja, met factcheck en verzonnen statistiek als voorbeeld | Briefing ook in 04 | Ja | 1 |
| Merkstemsysteem | Ja | Ja | Dubbel met 04 "Je stem vastleggen", zonder verwijzing | Ja, naar het correctiedocument uit module 2 | 1 |
| Beeld | Ja | Ja; "wat bewijst, is echt" is een goede regel | Geen | Ja | 1 |
| Video en audio | Ja | Basis; korte video's en ondertitels | Geen | Ja | 1 |
| Repurposing | Ja | Eén les; bouwles zonder opname | Geen | Ja, gebruikt module 2 en 3 | 1 |
| Contentworkflow | Ja | Ja | Geen | Ja, verzamelt alles | 0 (reflectie) |

### 5.3 Cursus 06 Automatiseren met AI, n8n & Make

| Vraag | Bevinding |
|---|---|
| Eindniveau | Eén automatisering in productie met uitzonderingspad, log, documentatie en een noodstop die een collega kan bedienen. Het eindproject is het sterkste van de zes: "Ingesteld is geen bewijs; een test met een datum wel", regressietest, overdracht van de noodstop. (C) |
| Voorkennis | "Cursus 1 en 2, beheerrechten op minstens één systeem". Goed gekozen, niet zichtbaar in de app. |
| Leerdoelen | Zes `youLearn` die de modules volgen. Per les drie. |
| Terugkerende begrippen | zes blokken (trigger, input, logica, actie, output, uitzondering), run, retry, ontdubbeling, log, human-in-the-loop, least privilege. Consequent gebruikt. (C) |
| Opbouw | Denken, platforms, webhooks en API's, AI-stap, agents, betrouwbaarheid, bouwen. Logisch; agents vóór betrouwbaarheid werkt omdat de agentles al plafond en log introduceert. |
| Begrip of toepassing | Begrip sterk. Toepassing hangt aan een toolstap die niet begeleid wordt (4.7). |
| Begripscontrole | 8 gradeerbare vragen; module Bouwen alleen reflectie. |
| Moeilijkheid | Hoog maar goed gedoseerd; de quick win (formulier naar chat) is een goede eerste ervaring als de leerling de tool open krijgt. |
| Feitelijk | Twee aandachtspunten: "zelf hosten (open source)" en de suggestie dat de AVG zelf hosten vraagt (8, F1). |

| Module | Plek | Volledig | Overlap | Bouwt voort | Toets |
|---|---|---|---|---|---|
| Denk in workflows | Ja | Ja; "wanneer je juist niet automatiseert" is waardevol | Probleem-first in 09 | n.v.t. | 2 |
| No-code automatisering | Ja | Onvolledig: kiezen ja, opzetten nee | Geen | Ja | 1 |
| Webhooks en API's | Ja | Ja | Dubbel met 07 module 4 | Ja; de quick win kondigt de termen aan | 1 |
| AI toevoegen | Ja | Ja; extractie met het komma-voorbeeld is concreet | Classificeren ook in 08 | Ja | 1 |
| Agents versus workflows | Ja | Ja | Agent ook in 08 module 3 | Ja | 1 |
| Betrouwbaarheid | Ja | Ja, zeer volledig | Geen | Ja | 2 |
| Bouwen | Ja | Inhoud ja, opnames nee | Geen | Ja, verzamelt alles | 0 (reflectie) |

### 5.4 Cursus 07 Bouwen met AI: Lovable, API's, MCP & moderne apps

| Vraag | Bevinding |
|---|---|
| Eindniveau | Twee doelen in één cursus: begrijpen hoe AI-software in elkaar zit (meepraten met een ontwikkelaar) en zelf een prototype bouwen. De lessen dienen vooral het eerste doel; het tweede vraagt een toolbegeleiding die ontbreekt. (C, I) |
| Voorkennis | "Cursus 2 en bij voorkeur 6, geen programmeerervaring nodig". De overlap met 06 maakt "bij voorkeur 6" voor een deel overbodig; omgekeerd mist wie 06 overslaat geen begrip, omdat 07 alles opnieuw uitlegt. |
| Leerdoelen | Zeven; de introductie toont er vier (4.5). |
| Terugkerende begrippen | authenticatie tegenover autorisatie, alles in de frontend is openbaar, sleutel op de server, policies, least privilege, nepgegevens. Zeer consequent, en precies de dingen die bij AI-gebouwde apps misgaan. (C) |
| Opbouw | Grenzen, werkwijze, lagen, API's, MCP, database, beveiliging. MCP staat vóór database en de beveiligingsregels, terwijl MCP-rechten op die begrippen leunen. Voorstel: MCP na module 7, als toepassing van least privilege. (I) |
| Te technisch? | Zie 4.7. Termen worden uitgelegd; dichtheid is hoog in "Frontend tot hosting" en "Row Level Security" (`using (true)`, `auth.uid()`, foreign key). Voor de doelgroep "niet technisch, wil begrijpen wat een ontwikkelaar doet" is het leesbaar maar zwaar. (I, V) |
| Begripscontrole | 8 gradeerbare vragen, te raden. |
| Eindopbrengst | Specificatie, datamodel met rechten, prototype met nepgegevens, checklist. Verantwoord ("bij klanten of gevoelige gegevens komt er eerst een review"). Eindopdracht past bij de leerdoelen. |
| Feitelijk | Drie aandachtspunten: prompt injection bij alleen leesrechten, MCP-term "context" in plaats van resources, een onbewezen "meest voorkomende fout" (8). |

| Module | Plek | Volledig | Overlap | Bouwt voort | Toets |
|---|---|---|---|---|---|
| AI verandert softwarecreatie | Ja | Ja; technische schuld met drie rekeningen is helder | Geen | n.v.t. | 1 |
| Apps bouwen in Lovable-stijl | Ja | Werkwijze ja; Lovable zelf niet getoond, bouwles zonder opname | Geen | Ja | 1 |
| De lagen van een webapp | Ja | Ja; één les, hoge dichtheid | Geen | Ja | 1 |
| API's | Ja | Ja, met echte oefening | Dubbel met 06 module 3 | Ja | 1 |
| MCP | Beter na module 7 | Ja, prompt injection in les 2 | Least privilege dubbel met 06 en module 7 | Ja | 2 |
| Database en Supabase | Ja | Ja | Geen | Ja | 1 |
| Beveiliging | Ja | Ja | Least privilege, validatie ook in 06 | Ja, verzamelt alles | 1 |

### 5.5 Cursus 08 AI voor klantcontact

| Vraag | Bevinding |
|---|---|
| Eindniveau | Een blauwdruk (kennisstructuur, bottype, escalatieregels, toonprofiel, meetplan), geen werkende bot. Dat is eerlijk geformuleerd ("ontworpen") en past bij een cursus zonder techniek. (C) |
| Voorkennis | "Toegang tot je eigen klantvragen van de afgelopen maand". Uitstekend: de cursus werkt met eigen data vanaf les 2. |
| Terugkerende begrippen | kennis eerst, mens als verzender, laagste type dat volstaat, triggers voor overdracht, bron bij elk antwoord, steekproef op onveilige antwoorden. (C) |
| Opbouw | Waar AI helpt, kennis, bottypes, RAG, escalatie, toon, meting. Logisch. RAG-assistent wordt in module 3 al gebruikt en in module 4 uitgelegd; dat werkt als vooruitblik (pretraining). |
| Begripscontrole | 6 gradeerbare vragen; module Meting alleen reflectie. De gratis les heeft drie controlevragen; bij alle drie is het juiste antwoord het langere (O). |
| Consistentie | Lestitel "Oplossingsgraad, escalatie, tevredenheid, reactietijd, correcties" (vijf), scènetitel "Zes cijfers, één verhaal" (`src/content/scenes/ai-klantcontact.ts:365`). P3. |
| AI-verordening | Transparantie bij een chatbot correct en met nuance verwerkt (aanbieder tegenover gebruiker, "tenzij overduidelijk"), en de keuze geen AI-melding bij een door een mens gecontroleerd concept is goed onderbouwd. (C, R) |

| Module | Plek | Volledig | Overlap | Bouwt voort | Toets |
|---|---|---|---|---|---|
| Waar AI helpt | Ja | Ja; van veilig naar gevoelig | Classificeren ook in 06 | n.v.t. | 1 |
| Kennis komt eerst | Ja | Ja; eigenaar per onderwerp, controledatum | Geen | Ja | 1 |
| Chatbots en assistenten | Ja | Ja; de ontleding heeft geen opname | Agent ook in 06 | Ja | 1 |
| RAG, conceptueel | Ja | Ja; tien stappen, rijk | Geen | Ja | 1 (waar/onwaar) |
| Escalatie | Ja | Ja | Geen | Ja | 1 |
| Toon en klantervaring | Ja | Ja | Toonprofiel lijkt op stemprofiel in 04 en 05 | Ja | 1 |
| Meting | Ja | Ja | Nulmeting ook in 04 en 09 | Ja | 0 (reflectie) |

### 5.6 Cursus 09 AI organiseren in je bedrijf

| Vraag | Bevinding |
|---|---|
| Eindniveau | Een AI-roadmap voor 90 dagen met volwassenheidsmeting, beleid op één A4, leerplan per rol en ROI-berekening. Dit is de cursus voor journey B (leidinggevende). (C, I) |
| Voorkennis | "Cursus 1 en minstens één praktijkcursus (2 tot 8)". Inhoudelijk is 09 de minst technische cursus; de eis van een praktijkcursus vertraagt juist de doelgroep die deze cursus het hardst nodig heeft. Voorstel: "Cursus 1. Een praktijkcursus helpt, maar is niet nodig." (I, P2, strategisch) |
| Terugkerende begrippen | probleem vóór tool, nulmeting, shadow AI, groen-oranje-rood, human-in-the-loop, risiconiveaus, AI-geletterdheid per rol. (C) |
| Opbouw | Probleem, volwassenheid, governance, privacy, mensen, ROI, roadmap. Logisch; elk onderdeel levert een item voor de roadmap. |
| Begripscontrole | 6 gradeerbare vragen; module AI-roadmap alleen reflectie. De eerste les (referentieles) heeft de rijkste interactie van alle 91 lessen: twee keer indelen, één keer kiezen, eigen probleemkaart met feedback per veld. |
| AI-verordening | Actueel: de AI-omnibus van juli 2026 is verwerkt (artikel 4 als ondersteunen zonder vast niveau, hoog risico vanaf 2 december 2027 en 2 augustus 2028, transparantie sinds 2 augustus 2026). (C, R) |
| Consistentie | Eindproject: de opening zegt "Je hebt in deze cursus vijf onderdelen gemaakt", het eerste moment "In deze cursus heb je vier onderdelen gemaakt ... Het vijfde onderdeel is de roadmap" (`src/content/scenes/lessons/ai-operating-system.ts:1564`, `:1614`). P3. |

| Module | Plek | Volledig | Overlap | Bouwt voort | Toets |
|---|---|---|---|---|---|
| Stop met losse tools | Ja | Ja | Workflowdenken in 06 module 1 | n.v.t. | 1 |
| AI-volwassenheid | Ja | Ja; "je fase is de laagste die past" | Geen | Ja, gebruikt het register | 1 |
| AI-governance | Ja | Ja | Least privilege in 06, 07 | Ja | 1 |
| Privacy en beveiliging | Ja | Ja; bewaartermijnen en twaalf leveranciersvragen zijn direct bruikbaar | AVG dubbel met 04 module 5 | Ja | 1 |
| Mensen en AI | Ja | Ja; leerplan als invulling van artikel 4 | Geen | Ja | 1 |
| ROI | Ja | Ja; vijf bronnen, controletijd als kostenpost | Nulmeting in 04 | Ja | 1 |
| AI-roadmap | Ja | Ja | Geen | Ja, verzamelt alles | 0 (reflectie) |

## 6. Per les: gestructureerde controle (diep bekeken)

Kolommen: **Leerbehoefte en doel** (is duidelijk waarom en wat), **Uitleg en casus**, **Beeld** (kloppen objecten en verbindingen, draagt het beeld de uitleg), **Sync en tempo**, **Oefening en feedback**, **Zelf toepassen en afronding**, **Toets**: helpt dit de gebruiker AI beter te begrijpen, er verstandiger over te denken en er zelf iets waardevols mee te doen? (ja, deels, nee, met reden). Browserlessen op 1280 × 800 tenzij anders vermeld.

| Les (browser) | Leerbehoefte en doel | Uitleg en casus | Beeld | Sync en tempo | Oefening en feedback | Zelf toepassen en afronding | Toets |
|---|---|---|---|---|---|---|---|
| 04 Markt, doelgroep, probleem, aanbod (gratis) | Duidelijk; opening belooft eigen antwoorden die de les niet laat maken | Vaag tegenover scherp per vraag, voice of customer, "vaag in, vaag uit" ligt niet aan het model: helder | Stap 1: één klein pictogram "Markt" en een grote kaart; het beeld voegt niets toe aan "smal genoeg om te kennen" (O, ![Stap 1: één klein object en een grote kaart](img/lmsb-markt-stap1-1280.jpg)) | Kaart naast object, Verder na beweging (O) | Eén tweekeuzevraag met onzuivere feedback (5.1) | Afronding en Volgende les werken; eigen antwoorden alleen in het artikel | Deels: denkwerk ja, eigen opbrengst nee |
| 04 Positionering en kanaal | Duidelijk, vier leerdoelen | Drie begrippen uit elkaar (positionering, waardepropositie, boodschap) met Van Dijk | Ster rond "Positionering", oefeningen tekenen de verbindingen | 10 stappen, 17 momenten; doorloop met oefeningen duurde 212 s in het script | Vijf echte oefeningen: bouwstenen kiezen, concurrentietoets, klantuitspraken indelen, risico's koppelen, kanaal per moment. Opgeslagen in de browser | Positioneringskaart als resultaat | Ja: begrip, oordeel en eigen product |
| 04 AVG en personalisatie | Duidelijk, "geen juridisch advies" staat er | Drie vragen per regel, Van Dijk toetst drie eigen regels; "we hebben die data toch al is geen grondslag" | Regel, grondslag, doelbinding, minimalisatie met vinkjes per toets: hier draagt het beeld de logica | 26 momenten in 14 minuten is vol | Eén tweekeuzevraag, stroman "Ja, we hebben het adres toch al" | Afronding toont leerdoelen, modulequiz, materiaal; paneel bedekt rechts de helft van het model (O) | Deels: goede denkregels, maar Telecommunicatiewet ontbreekt (F2) |
| 05 Briefing, outline, concept | Duidelijk | "Schrijf een artikel over X" geeft het gemiddelde; briefing, outline, concept, eerst vragen laten stellen | Pijlen tussen zes vragen, dictaat, briefing, model en concept zijn lastig te volgen; de les zit in de kaart (O) | Dubbele nummering "Stap 2" in lesstap 3 (4.8) | Tweekeuzevraag | Werkstuk = briefing van het voorbeeld | Ja voor begrip en werkwijze |
| 05 Korte video's, hergebruik en ondertitels | Duidelijk | Eén opname, tien clips; model vindt, jij kiest; ondertitels controleren | Procesbeeld past | Normaal | Tweekeuzevraag "wie doet wat" | Werkwijze, geen eigen product | Deels |
| 06 Denk in workflows (gratis) | Duidelijk | Zes blokken met één leadformulier; uitzondering als eigen blok | Zes blokken in een keten: beeld draagt de structuur | 24 momenten in 12 minuten | Twee controlevragen, waarvan één met drie opties (trigger, logica, actie) en een echte afweging | Architectuurcanvas als sjabloon in Materiaal | Ja |
| 06 n8n, Make en Zapier-achtige platforms | Duidelijk | Zelfde model onder drie namen (goede vertaaltabel), drie assen, kiesvolgorde | Keten plus assen | Normaal | Controlevraag stuurt naar "zelf hosten (open source)" als eerste eis bij persoonsgegevens (F1) | Kiezen ja, opzetten nee (4.7) | Deels: goed kader, eenzijdige privacyconclusie |
| 06 Webhooks: de deurbel (laptop en mobiel) | Duidelijk | Deurbel, bericht als input, centen tegenover euro's, 200 OK, adres is een sleutel, retries en ontdubbeling | Webshop, adres, bericht, workflow: klopt en volgt de uitleg | Goed. Mobiel: zoomknoppen liggen over het object van het moment ("Bericht"), Verder valt onder de rand (O, ![Mobiel: zoomknoppen over het object Bericht](img/lmsb-mobiel-webhook-zoomknoppen.jpg)) | Tweekeuzevraag, echte misvatting ("meld het bij de leverancier") | Productieregels als checklist | Ja |
| 07 Van prompt naar app (gratis) | Duidelijk | Schoonmaakbedrijf, iedereen ziet alles, twee uur ontwikkelaarswerk voor autorisatie | Model met lagen | Normaal | Vierkeuzevraag "welke app bouw je zelf" met gevolg per keuze: goede beslisoefening | Drie vragen vóór echte gegevens | Ja |
| 07 Host, client, server, tools en context (laptop en mobiel) | Duidelijk | Planner vraagt monteur voor Leusden; drie controles (toestemming, account, toollijst) | Medewerker, host, client, server, planning: verbindingen kloppen met de MCP-architectuur (R) | Bij "client naar server" verschijnt de tekst terwijl de lijn nog getekend wordt; Verder wacht tot de beweging klaar is (O) | Tweekeuzevraag over een onbekende server | Vijf vragen vóór aansluiten | Ja; term "context" wijkt af van MCP ("resources") (F4) |
| 07 Je eerste API-aanroep | Duidelijk | Open-Meteo vanuit de adresbalk, JSON lezen, parameter wijzigen, fout uitlokken, assistent laten uitleggen en controleren | Adresbalk, endpoint, JSON | Normaal | Echte handeling buiten het podium; controlevraag over status 400 | Notitie met pad naar de waarde | Ja: de beste praktijkles van 07 |
| 08 Zes toepassingen (gratis) | Duidelijk | Webshop wil chatbot; van triage naar zelfservice, "begin hier" bij concepten | Flow van inbox naar klant | Normaal | Drie controlevragen, allemaal met het langere antwoord als juiste | Waar je begint | Ja |
| 08 Ophalen, context geven, antwoorden (RAG) | Duidelijk | Tien stappen van vraag tot bron en fout | Keten ophalen, context, model; bij 1280 × 800 met zijbalk open valt het linkerdeel van de keten buiten beeld en bedekt de kaart in drie momenten 30% van "Taalmodel" (O, ![RAG stap 4: keten links buiten beeld](img/lmsb-rag-kader-1280.jpg)) | Normaal | Vier controlevragen | n.v.t. | Ja |
| 09 Persoonsgegevens, vertrouwelijke data en verwerkers | Duidelijk | Drie soorten gegevens, verwerker, gratis account valt af, AI-verordening actueel | Drie gegevenssoorten met regels | 23 momenten in 18 minuten | Tweekeuzevraag | Groen, oranje, rood voor eigen bedrijf in volgende les | Ja |
| 04 Onderzoek je eigen klanten (alleen stap 3) | Duidelijk | Classificeren met themalijst | Bronbestand, classificeren, ondernemer; linkerobject half buiten beeld; kaart steekt rechts buiten het podium over de tab "Volledige uitleg" (O) | Automatisch doorgaan liep | Geen oefening op het podium | Werkstuk is van Studio Noord (4.4) | Deels |

| Les (inhoud gelezen) | Oordeel in één regel | Toets |
|---|---|---|
| 04 Selectiebias en grenzen | Uitstekend: zelfselectie, waarom AI-synthese de uitersten versterkt, drie correcties, afhakers mailen. Echte AI-geletterdheid. | Ja |
| 04 Bezwaren en bewijs | Sterk: vijf soorten bezwaar, AI speelt de klant, eigen onderzoek sorteert, lege bewijscel is een conclusie. | Ja |
| 04 Het grote idee en het kanaalplan | Helder: idee is een hoek, drie toetsen, rol per kanaal. | Ja |
| 04 CAC, attributiegrenzen en experimenten | Eerlijk en praktisch (bronvraag op het formulier). Definitie A/B-test is contextgebonden; GA4-nuance ontbreekt (F7). | Ja |
| 05 Zes vragen vóór generatie | Goede start; voorbeeld accountantskantoor met posts zonder aanvragen. | Ja |
| 05 Artdirectie | Briefing aan een fotograaf, één onderdeel per ronde, "wat bewijst is echt". | Ja |
| 05 Een stemprofiel bouwen | Sterk: observaties met letterlijk voorbeeld, regels die iets uitsluiten. "Een model leert meer van voorbeelden dan van regels" is te stellig (F8). | Ja |
| 05 Van één interview naar tien stukken | Sterk op bronbewaking; bouwles zonder opname. | Ja |
| 05 Eindproject contentplan | Goed: systeem testen door het te laten draaien, één stap per maand aanpassen. | Ja |
| 06 Je eerste workflow in tien minuten | Goede quick win, maar toolneutraal zonder opzetstap en met 6 minuten voor een titel van tien (4.7). | Deels |
| 06 Deterministisch versus agentisch | Helder: wie bepaalt de volgorde, toollijst bepaalt de schade, plafond en log. | Ja |
| 06 Retries, logging, time-outs en ontdubbeling | Zeer volledig en correct (401 geen retry, kenmerk vóór de acties wegschrijven, log zonder persoonsgegevens). | Ja |
| 06 Vijf AI-stappen in een flow | Concreet (komma in een bedrag), vaste outputvorm, ONZEKER als fallback. | Ja |
| 06 Eindproject | Uitstekend eindproject, met bewijs per checklistpunt. | Ja |
| 07 Grenzen, technische schuld en beveiliging | Drie rekeningen, gewoontes vanaf dag één, URL-test als bewijs. | Ja |
| 07 Frontend tot hosting | Correct en concreet, maar veel nieuwe termen in één les (4.7). | Deels voor beginners |
| 07 Endpoint tot JSON | Correct; dubbel met 06 (4.6). | Ja |
| 07 Beschrijf, genereer, inspecteer | Goede werkwijze, inspectievragen zonder code. | Ja |
| 07 Row Level Security | Correct en praktisch (policy als zin lezen, `using (true)` is een open deur). | Ja |
| 07 Vier beveiligingsregels | Correct; output van een model is input. | Ja |
| 07 Eindproject | Verantwoord, met negatieve tests. Zwaar voor wie nooit een bouwtool opende. | Deels |
| 08 FAQ-bot tot agent | Helder: laagste type dat volstaat, een handeling is al gebeurd. | Ja |
| 08 Kennisbank | Sterk: vijf velden, eigenaar met naam, correcties als informatie over de kennisbank. | Ja |
| 08 Wanneer AI moet overdragen | Sterk: vijf triggers, twee zinnen bij overdracht, context mee. | Ja |
| 08 Toon in vier elementen | Goed; AI-melding correct genuanceerd. | Ja |
| 08 Zes metingen | Sterk op combinaties die je wantrouwt; FCR-definitie wijkt af (F9). | Ja |
| 09 Van tool-first naar probleem-first | Referentieles; rijkste interactie. | Ja |
| 09 Vier fasen van volwassenheid | Helder, "laagste fase die past". | Ja |
| 09 AI-beleid op één A4 | Sterk en direct bruikbaar; onderscheid eigen risiconiveaus en AI-verordening. | Ja |
| 09 Bewaartermijnen en rechten | Sterk: vier plekken waar input blijft, 72 uur datalek, twaalf leveranciersvragen. | Ja |
| 09 Mensen en AI | Goed; definitie AI-geletterdheid smaller dan de wet (F10). | Ja |
| 09 ROI in vijf bronnen | Sterk: bestemming van tijd, aanname tegenover feit, controletijd als kostenpost. Moment "zes posten" toont er vier. | Ja |
| 09 Eindproject roadmap | Goed; vier of vijf onderdelen spreekt elkaar tegen (5.6). | Ja |

## 7. Visual-first: is de les te volgen vanuit het podium?

**Conclusie (O, I).** Ja, de primaire uitleg is volledig te volgen vanuit het podium: elk moment staat in een kaart naast het object waar het over gaat, met nummer en oplichtend object, en het paneel "Volledige uitleg" is niet nodig om de les te volgen. Heen en weer kijken tussen podium, paneel en tooltips is in deze lessen grotendeels opgelost. Maar "het podium vertelt de les" betekent in de praktijk vaak "de kaart op het podium vertelt de les". Het beeld zelf draagt de uitleg vooral bij processen en ketens.

| Principe (Mayer) | Wat ik zag | Oordeel |
|---|---|---|
| Segmenting | Momenten van één of twee zinnen, Verder na de beweging, Nog eens per moment | Sterk |
| Signaling | Nummer bij het object, object licht op, rest gedimd, kop met soort (Idee, Techniek, Check) | Sterk; dubbele stapnummers verstoren (4.8) |
| Spatial contiguity | Kaart naast het object; op mobiel onder het model | Goed op laptop; op mobiel liggen zoomknoppen over objecten en staat Verder onder de rand |
| Temporal contiguity | Tekst verschijnt met de beweging, Verder pas na de beweging | Goed; geen tekst die achterloopt gezien |
| Coherence | Één primaire knop, paneel dicht | Afleiding door de afrondingskaart die over het model valt (AVG-les) en de verhoogde kaart die buiten het podium steekt |
| Beeld draagt betekenis | Processen (webhook, MCP, RAG, retries, workflowblokken): ja, verbindingen en toestanden (vinkje, waarschuwing) leggen uit. Strategie en marketing (markt, briefing, positionering zonder oefening): rij pictogrammen met labels, de inhoud zit in de kaart | Wisselend |

**Camera en kader (O).** Op 1280 × 800 met de cursusnavigatie open (de standaard) vallen in sommige stappen objecten half buiten beeld aan de linkerkant (RAG stap 4, Onderzoek je eigen klanten stap 3). De kaart bedekte in mijn metingen alleen in de RAG-les een object voor meer dan 25% (drie momenten, 30% van "Taalmodel"). P2.

**Wat ontbreekt voor een beeld dat zelf uitlegt (I).** Bij conceptuele lessen een beeld dat het idee verbeeldt in plaats van de onderdelen op te sommen. Voorbeelden: bij Markt, doelgroep, probleem, aanbod een trechter die per moment smaller wordt (de bouw, kleine aannemers, de eigenaar die offertes schrijft); bij Gepaste personalisatie het tweeassige vlak (gedrag tegenover persoon, binnen tegenover buiten je kanalen) dat in het artikel al bestaat als `DecisionMatrix`; bij CAC en attributie een tijdlijn van vijf contactmomenten waarop elk attributiemodel een ander kanaal oplicht. P2, contentrework per les, beginnen bij de zes gratis lessen.

## 8. Factcheck

Classificatie: F feit, I interpretatie, V fictief voorbeeld, A advies, D definitie. De voorbeeldcijfers in de lessen zijn steeds als voorbeeld gemarkeerd ("Voorbeeldcijfers, verzonnen voor deze les"); ik vond geen verzonnen statistiek die als feit is gepresenteerd. De AI-verordening is in 08 en 09 actueel verwerkt.

| # | Oorspronkelijke tekst | Soort | Probleem | Bron | Verbeterde formulering | Plaats |
|---|---|---|---|---|---|---|
| F1 | Controlevraag: "Bij de eis: kan ik het zelf hosten (open source)?" als juist antwoord bij storingsmeldingen met adres en telefoonnummer; artikel: "Als je klantgegevens ... verwerkt, is dit geen voorkeur maar een eis uit de AVG" | F, A | n8n is niet open source in de gebruikelijke zin maar valt onder de Sustainable Use License (source-available). En de AVG eist geen zelf hosten: een clouddienst met verwerkersovereenkomst, passende beveiliging en een duidelijke plek van verwerking kan voldoen. Zelf hosten verschuift beveiliging en updates naar de ondernemer. | n8n `LICENSE.md` (github.com/n8n-io/n8n); AVG art. 28 en 32 (EUR-Lex 32016R0679) | Juiste optie: "Bij de eis: waar worden de gegevens verwerkt, is er een verwerkersovereenkomst, en wie doet de updates?" Artikel: "Verwerk je klant-, personeels- of medische gegevens, dan moet je kunnen verantwoorden waar ze staan en wie erbij kan. Dat kan bij een clouddienst met een verwerkersovereenkomst en verwerking in de EU, of door zelf te hosten. Zelf hosten geeft controle, maar dan ben jij verantwoordelijk voor updates en beveiliging." | `src/content/scenes/ai-automatiseren.ts:78`; `src/content/lessons/ai-automatiseren/n8n-make-en-zapier-achtige-platforms.mdx:47` |
| F2 | Personalisatie op "pagina's bezocht, formulieren ingevuld, mails geopend"; nieuwsbrief aan offerteaanvragers alleen langs de AVG getoetst | F (onvolledig) | Voor e-mailmarketing en voor het volgen van websitegedrag geldt naast de AVG de Telecommunicatiewet: ongevraagde commerciële e-mail alleen met toestemming of binnen de uitzondering voor bestaande klanten (art. 11.7), en tracking via cookies of pixels alleen met toestemming (art. 11.7a). Dit raakt regel 2 en 3 van Van Dijk direct. | wetten.overheid.nl, Telecommunicatiewet (BWBR0009950) art. 11.7 en 11.7a; ACM, telemarketing en spam (acm.nl/nl/telemarketing) | Toevoegen aan stap 1 of 5: "Mail je met reclame, of volg je wat iemand op je site doet, dan geldt ook de Telecommunicatiewet. Reclamemail mag alleen met toestemming, of aan bestaande klanten over vergelijkbare producten, met een afmeldlink. Gedrag volgen met cookies of pixels vraagt toestemming via je cookiebanner." Laat dit door een jurist toetsen (V). | `src/content/lessons/ai-marketing/avg-en-personalisatie.mdx:21`; `gepaste-personalisatie.mdx:38`; scène `avg-en-personalisatie` |
| F3 | "Met alleen leesrechten kan prompt injection hooguit een antwoord verstoren, niet je systeem." | F | Te geruststellend. Met leesrechten kan een geïnjecteerde opdracht gelezen gegevens laten lekken als de host nog een andere uitweg heeft (een webtool, een link of afbeelding in het antwoord, een tweede server met verzendrechten). Lezen beperkt schade aan het systeem, niet aan de vertrouwelijkheid. | OWASP Top 10 for LLM Applications 2025, LLM01 Prompt Injection (genai.owasp.org/llmrisk/llm01-prompt-injection): noemt "Disclosure of sensitive information" en exfiltratie via indirecte injectie | "Met alleen leesrechten kan prompt injection je systeem niet veranderen. Gegevens kunnen nog wel weglekken als de assistent in dezelfde host ook iets kan versturen of openen. Combineer daarom geen leestoegang tot klantgegevens met tools die naar buiten sturen." | `src/content/scenes/lessons/bouwen-met-ai.ts:979` |
| F4 | MCP-onderdelen "host, client, server, tools en context"; "context: informatie die de server beschikbaar stelt om te lezen" | D | De specificatie noemt drie serverprimitieven: tools, resources en prompts. "Context" is in MCP de verzamelnaam, niet de term voor leesbare bronnen. Dat botst met de copyrichtlijn (echte vakterm, eerste keer uitgelegd). | modelcontextprotocol.io, Architecture overview (Primitives) | "Resources: gegevens die de server beschikbaar stelt om te lezen, zoals een document of een klantkaart. Samen met tools (die iets doen) en prompts (vaste opdrachten) is dat wat een server aanbiedt." | `src/content/lessons/bouwen-met-ai/host-client-server-tools-en-context.mdx:3`, `:34`; `src/content/scenes/bouwen-met-ai.ts:393` |
| F5 | "De host toont die eerst en vraagt toestemming. Dat is controle één." | I | Of de host toestemming vraagt, hangt af van de host en zijn instelling (bijvoorbeeld "altijd toestaan"). De MCP-documentatie beveelt menselijke controle aan, maar het is geen vaste eigenschap van het protocol. | modelcontextprotocol.io/specification/2025-06-18/server/tools: er "SHOULD always be a human in the loop", een aanbeveling, geen verplichting | "Veel hosts tonen de aanroep eerst en vragen toestemming. Controleer of dat bij jouw host aan staat; met 'altijd toestaan' valt deze controle weg." | scène `mcp-host-client-server`, stap 2 |
| F6 | "Dit is de meest voorkomende fout in AI-gegenereerde apps." | F | Ongestaafde rangorde; geen bron. | geen | "Dit is een bekende fout in AI-gegenereerde apps." | `src/content/courses/07-bouwen-met-ai.ts:110` |
| F7 | Dashboard "zoals Google Analytics", attributiemodel last-click; "Elke tool ... kiest een rekenregel (laatste klik, eerste klik, verdeeld)" | F (verouderd) | In GA4 zijn first click, lineair, time decay en position-based sinds november 2023 niet meer beschikbaar; GA4 werkt met data-driven en last-click-varianten. De kernboodschap (één model, gepresenteerd als feit) blijft juist. | support.google.com/analytics/answer/10597962 | "Je analysetool, zoals Google Analytics, verdeelt de eer met één attributiemodel, bijvoorbeeld data-driven of last-click, en toont de uitkomst als feit." | `src/content/scenes/lessons/ai-marketing.ts:2522`, `:2543`; `cac-attributiegrenzen-en-experimenten.mdx:25` |
| F8 | "Een model leert meer van voorbeelden dan van regels (few-shot prompting)." | I | "Leert" suggereert training; bij few-shot past het model zijn antwoord aan op voorbeelden in de prompt, zonder te leren. "Meer dan van regels" is niet algemeen geldig. | Brown e.a. (2020), Language Models are Few-Shot Learners (arXiv:2005.14165) | "Een model volgt voorbeelden in de prompt vaak beter dan beschrijvingen. Voorbeelden meegeven heet few-shot prompting." | `src/content/scenes/stemprofiel-bouwen.ts:202`; `src/content/courses/05-ai-content.ts:63` |
| F9 | "Oplossingsgraad, ook wel first contact resolution (FCR): geen nieuw contact binnen een week." | D | FCR is oplossing bij het eerste contact; de les meet "geen nieuw contact binnen een week". Dat is een bruikbare eigen definitie, maar niet hetzelfde als FCR. | I (vakgebruik) | "Oplossingsgraad: de klant neemt binnen een week niet opnieuw contact op over dezelfde vraag. Verwant aan first contact resolution (FCR), opgelost bij het eerste contact." | `src/content/scenes/ai-klantcontact.ts:399` |
| F10 | "AI-geletterdheid: weten wat AI wel en niet kan, passend bij je rol." | D | Smaller dan de wettelijke definitie: vaardigheden, kennis en begrip om AI geïnformeerd in te zetten en je bewust te zijn van kansen, risico's en mogelijke schade. | Verordening (EU) 2024/1689, art. 3 punt 56 (EUR-Lex 32024R1689) | "AI-geletterdheid: de kennis en vaardigheden om AI verstandig in te zetten, met oog voor kansen, risico's en mogelijke schade, passend bij je rol." | scène `mensen-en-ai-vier-thema`, stap 4; `aanvulling-controle-vaardigheden-verandering.mdx:40` |
| F11 | AI-verordening na de omnibus: artikel 4 als "maatregelen om te ondersteunen, geen bepaald niveau", hoog risico vanaf 2 december 2027 en 2 augustus 2028, transparantie sinds 2 augustus 2026 | F | Klopt met de samenvattingen van Verordening (EU) 2026/1744 (in werking 27 juli 2026). De officiële tekst op EUR-Lex kon ik met mijn hulpmiddelen niet laden; controleer de formulering één keer tegen de OJ-tekst. | nicfab.eu, "Digital Omnibus on AI: Regulation (EU) 2026/1744 Is Published in the Official Journal" (secundair); ELI data.europa.eu/eli/reg/2026/1744/oj | Geen wijziging nodig; voeg een bronvermelding met datum toe aan de les. | `src/content/lessons/ai-operating-system/persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers.mdx:62-70` |
| F12 | n8n: "Retry On Fail ... Max Tries 3 en Wait Between Tries 5000 ms"; "ingebouwd: hooguit 5 pogingen en 5000 ms" | F | Instellingen bestaan; de bovengrenzen van 5 pogingen en 5000 ms staan niet in de officiële documentatie maar worden in het n8n-forum bevestigd. Juist, maar versie-afhankelijk. | docs.n8n.io (node settings); community.n8n.io (meerdere draden) | Voeg toe: "zoals in de n8n-versie van november 2026". | `src/content/scenes/ai-automatiseren.ts:405` |
| F13 | Open-Meteo: zonder `latitude` "een JSON-blok dat de fout uitlegt, met een statuscode in de 400-reeks" | F | Klopt (zelf aangeroepen: status 400). De echte melding is cryptisch: "Parameter 'latitude' and 'longitude' must have the same number of elements". | api.open-meteo.com, aanroep 30-11-2026 | Toon de echte melding en zeg erbij dat foutmeldingen vaak technisch zijn: "Lees dan vooral de statuscode." | `src/content/lessons/bouwen-met-ai/je-eerste-api-aanroep.mdx:44` |

Gecontroleerd en juist bevonden (selectie): MCP heeft per server één client (F); Supabase secret key omzeilt RLS, vroeger service role key (F); `NEXT_PUBLIC_` komt in de browserbundel (F); RLS staat in PostgreSQL standaard uit (F); 72 uur voor een datalekmelding "in beginsel" (AVG art. 33) (F); opslagbeperking (AVG art. 5 lid 1 onder e) (F); transparantie bij een chatbot sinds 2 augustus 2026 met de uitzondering "tenzij overduidelijk" (AI-verordening art. 50 lid 1) (F); n8n, Make en Zapier-terminologie (workflow, scenario, Zap; node, module, trigger en action) (F); Zapier alleen in de cloud (F).


## 9. Aanbevelingen, op prioriteit

| # | Prio | Soort | Probleem | Locatie en bewijs | Oplossing | Afhankelijk van | Verwacht effect | Succescontrole |
|---|---|---|---|---|---|---|---|---|
| 1 | P1 | technisch, quick win | Quizopties staan altijd in dezelfde volgorde, juist = B | `Quiz.tsx`, controlevraag in `CanvasStage.tsx`; 4.1 | Opties schudden per sessie | geen | Raden op positie onmogelijk | Script uit 4.1 haalt niet meer 100% |
| 2 | P1 | contentrework | Juist antwoord is altijd het langste; afleiders zijn stromannen; één vraag per module | 41 quizvragen, 99 controlevragen; 4.1 | Herschrijven volgens de drie regels in 4.1; twee vragen per module waarvan één transfer | #1 | Begripscontrole meet begrip | "Langste kiezen" scoort onder 50%; foutpercentage per vraag tussen 20 en 60% (V, meten in analytics) |
| 3 | P1 | quick win | Lege reflectiequiz geeft "0 van 0 goed. Gehaald." | `actions.ts:197`; 4 modules; 4.2 | Geen score bij reflectie, "Opgeslagen" na tekst; "1 vraag" | geen | Geen onverdiende XP en geen onjuiste melding | Test: lege inzending wordt geweigerd |
| 4 | P1 | structureel | Op het podium maakt de leerling in 89 van 91 lessen niets zelf | 4.3 | Per oefen- en projectles één `define`- of `compose`-oefening die het eigen resultaat vastlegt; openingen eerlijk maken | bestaande oefenvormen | Generatief leren op het podium; belofte klopt | Per les: is er een eigen artefact na afloop? |
| 5 | P1 | structureel, technisch | Werkstuk is altijd van het voorbeeldbedrijf; eigen werk wordt niet bewaard of hergebruikt; eindproject heeft geen inlevering | 4.4 | "Maak er mijn versie van", werkstukken in het account, eindproject met zelfbeoordeling tegen de "Klaar als"-lijst | #4, opslag in het account | Leerling bouwt echt een eindproduct op | Percentage eindprojecten met ingevulde lijst |
| 6 | P1 | contentrework | 06 en 07 missen een begeleide toolstap; 8 bouwlessen zonder opname | 4.7 | Les "Je werkplek klaarzetten" in 06 en 07; tot de opnames er zijn vijf echte schermafbeeldingen per bouwles | keuze voor één genoemde tool per cursus | Beginners lopen niet vast bij het openen van de tool | Taakvoltooiing quick win in een test met 5 ondernemers (V) |
| 7 | P1 | contentrework | Feitelijke onjuistheden F1 en F3 | 8 | Formuleringen uit hoofdstuk 8 overnemen | geen | Geen eenzijdige privacy- en veiligheidsadviezen | Redactiecheck |
| 8 | P1 | contentrework | Telecommunicatiewet ontbreekt in personalisatie | F2 | Aanvulling uit hoofdstuk 8, juridisch laten toetsen | jurist | Juiste en volledige regels voor e-mail en tracking | Juridische review afgevinkt |
| 9 | P2 | quick win | Studieduur verschilt tussen intro en cursuspagina | 4.5 | Intro en SEO naar `hoursLabel`; veld `hours` weg | geen | Eén verwachting | Intro en cursuspagina tonen hetzelfde |
| 10 | P2 | quick win | Voorkennis niet zichtbaar in de app; introductie toont niet alle leerdoelen | 4.5 | Regel "Wat je vooraf nodig hebt" in de introductie en op de app-cursuspagina | geen | Juiste instap | Zichtbaar in alle zes cursussen |
| 11 | P2 | strategisch | 09 vraagt een praktijkcursus vooraf en heet "Gevorderd", terwijl het de cursus is voor leidinggevenden | 5.6 | Voorkennis "Cursus 1"; niveau of label "Voor eigenaren en leidinggevenden"; noemen in de leerroute voor journey B | afstemming met leerroutes (rapport F) | Journey B vindt sneller de juiste cursus | Klikpad van home naar 09 (V) |
| 12 | P2 | contentrework | Overlap API's, webhooks, stemprofiel, AVG zonder verwijzing | 4.6 | Verwijzen en verdiepen in plaats van herhalen; begrippenregister | #14 in rapport I (content engineering) | Herhaling wordt opbouw | Elke dubbele les noemt de andere |
| 13 | P2 | contentrework | Beeld draagt weinig uitleg bij conceptuele lessen | 7 | Een conceptbeeld per gratis les eerst (trechter, tweeassig vlak, tijdlijn) | scènebouwer | Beeld en tekst leggen samen uit | Gebruikerstest: kan de deelnemer het idee navertellen vanaf het beeld (V) |
| 14 | P2 | technisch | Mobiel: zoomknoppen over het object, Verder onder de rand; laptop: objecten half buiten beeld, kaart buiten het podium | 7, schermafbeeldingen | Zoomknoppen in de balk of buiten de objectzone; kader rekening laten houden met de open navigatie | geen | Rustiger podium | Bestaande e2e-test "kaart naast object" uitbreiden naar mobiel en zoomknoppen |
| 15 | P2 | quick win | Dubbele stapnummers in de kop | 4.8 | Methode-stappen niet nummeren als lesstappen | geen | Minder verwarring | Geen "Stap n:" meer in koppen |
| 16 | P2 | quick win | Start-knop van de opening valt onder de rand op 1280 × 800 | 4.8 | Knop vast onderaan de kaart | geen | Directe start | Zichtbaar zonder scrollen |
| 17 | P2 | contentrework | MCP-term "context" in plaats van resources; host-toestemming als vast gegeven | F4, F5 | Formuleringen uit hoofdstuk 8 | geen | Herkenbare vakterm | Redactiecheck |
| 18 | P3 | contentrework | Kleine inconsistenties: vier of vijf onderdelen (09), vijf of zes metingen (08), "zes posten" toont vier (09 ROI), oude titel in Volgende les (05), "1 vragen", "tien minuten" bij 6 minuten | 5.5, 5.6, 3 | Rechtzetten | geen | Vertrouwen | Unit-test op titelverwijzingen bestaat al voor scènes; uitbreiden naar artikelen |
| 19 | P3 | contentrework | F6 tot en met F10, F12, F13 | 8 | Formuleringen uit hoofdstuk 8 | geen | Nauwkeuriger | Redactiecheck |
| 20 | P3 | quick win | Na het afronden van een les in de demo verschijnt de badge "Founding Member", terwijl Founding Member volgens de copyrichtlijn uit het aanbod is | O, AVG-les, afronding | Badge niet meer uitreiken of hernoemen; doorgeven aan het rapport over achievements | geen | Consistente copy | Badge niet meer zichtbaar |

## 10. Voorgestelde scores (alleen cursussen 04 tot en met 09)

| Onderdeel | Score | Onderbouwing |
|---|---|---|
| 4 Contentkwaliteit (lescontent) | 8 | Concreet, eerlijk over grenzen, sterke terugkerende casussen, uitvoerbare opdrachten in de artikelen; minpunten zijn overlap tussen cursussen en kleine inconsistenties. |
| 5 Feitelijke betrouwbaarheid (lescontent) | 8 | AI-verordening na de omnibus actueel, techniek (MCP, RLS, sleutels, statuscodes) correct; twee inhoudelijke fouten met praktijkgevolg (F1 zelf hosten en open source, F3 prompt injection) en een juridisch gat (F2). |
| 8 Visuele en interactieve UX | 6 | Rustig, consequent ritme met kaart naast het object en één primaire knop; het beeld draagt bij conceptuele lessen weinig uitleg, het kader snijdt objecten af, op mobiel liggen bedieningsknoppen over het model, dubbele nummering en een afrondingspaneel over het podium. |
| 9 Learning experience | 6 | Goede segmentering, opening en afronding, uitgewerkte voorbeelden met werkstuk; de begripscontrole is te raden, reflectiequizzen worden automatisch gehaald, en oefenen op het podium gebeurt in 2 van de 91 lessen. |
| 11 Praktische leerwaarde | 7 | Opdrachten, prompts, checklists en eindprojecten zijn direct bruikbaar en verantwoord (nepgegevens, review, noodstop); maar het eigen werk wordt niet vastgelegd of beoordeeld, en in 06 en 07 ontbreekt de begeleide stap naar de echte tool. |

## 11. Wat ik niet kon testen

- Geen gebruikerstest: begrip, motivatie, leestempo en vastlopen bij de tool zijn interpretatie (I) of te valideren (V).
- Niet alle 91 lessen in de browser: 14 volledig, 2 deels, waarvan 2 ook op mobiel (zie 2.1). De rest is beoordeeld op inhoud of alleen geïnventariseerd.
- Oefeningen niet ingevuld (Positionering en kanaal overgeslagen via de URL); geen downloads geopend; geen eindproject afgerond (inleveren bestaat niet).
- Geen echte (niet-demo) account, dus geen opslag van voortgang over sessies; de demo meldt dat voortgang na de sessie wordt gewist.
- Geen toetsenbord- of schermlezertest van de lesspeler en geen donker thema; dat valt onder het toegankelijkheidsrapport.
- De officiële tekst van Verordening (EU) 2026/1744 op EUR-Lex kon ik niet laden; ik steun op een secundaire samenvatting (F11).
- De bouwopdrachten buiten het platform (n8n, Make, Lovable, Supabase) heb ik niet uitgevoerd; alleen de Open-Meteo-aanroep.

## 12. Bronnen

- Model Context Protocol, Architecture overview: https://modelcontextprotocol.io/docs/learn/architecture (geraadpleegd 30-11-2026)
- Model Context Protocol, specificatie Tools (2025-06-18): https://modelcontextprotocol.io/specification/2025-06-18/server/tools
- OWASP GenAI, LLM01:2025 Prompt Injection: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- n8n, licentie (Sustainable Use License): https://github.com/n8n-io/n8n/blob/master/LICENSE.md
- n8n community, grenzen Retry On Fail: https://community.n8n.io/t/node-max-tries-wait-values-limits-too-low/46284 en https://community.n8n.io/t/every-node-retry-on-fail-max-5000ms-why/273374
- Google Analytics Help, attributiemodellen (first click, lineair, time decay en position-based niet meer beschikbaar sinds november 2023): https://support.google.com/analytics/answer/10597962
- Verordening (EU) 2016/679 (AVG), art. 5, 28, 32, 33: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Verordening (EU) 2024/1689 (AI-verordening), art. 3 punt 56, art. 4, art. 50: https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- Verordening (EU) 2026/1744 (Digital Omnibus on AI), ELI: http://data.europa.eu/eli/reg/2026/1744/oj; samenvatting: https://www.nicfab.eu/en/posts/digital-omnibus-ai-official-journal/
- Telecommunicatiewet, art. 11.7 en 11.7a: https://wetten.overheid.nl/BWBR0009950/
- ACM, telemarketing en spam: https://www.acm.nl/nl/telemarketing
- Brown e.a. (2020), Language Models are Few-Shot Learners: https://arxiv.org/abs/2005.14165
- Open-Meteo API (zelf aangeroepen 30-11-2026): https://api.open-meteo.com/v1/forecast?latitude=52.09&longitude=5.12&current=temperature_2m
- Mayer, R. E., Multimedia Learning (principes segmenting, signaling, coherence, spatial en temporal contiguity), zoals toegepast in `docs/human-ahead/visual-is-the-lesson.md`

Scripts en ruwe uitvoer: `scratchpad/audit-scripts/lmsb/` (inventory, metrics, choices, walk, finale, quiz, intro, work, auto; logboeken per les in `out/`).
