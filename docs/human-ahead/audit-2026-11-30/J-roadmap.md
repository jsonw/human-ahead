# J. Geprioriteerde roadmap

Uitvoerbare volgorde voor de bevindingen uit B tot en met K. Per aanbeveling: probleem en bewijs, plek, wie het raakt (journey A beginner, B professional/leidinggevende, C ondernemer), oplossing, prioriteit en soort, afhankelijkheden, verwacht effect en hoe je succes controleert. Effecten zijn verwachtingen (**I**), geen gemeten resultaten; zet waar mogelijk een meting vóór en na.

Soorten: **QW** quick win, **SO** structureel ontwerp, **CR** contentrework, **T** technisch, **S** strategische keuze.

## Fase 1. Direct herstellen (deze week)

Onjuist, misleidend of juridisch gevoelig. Klein in omvang, groot in vertrouwen.

| ID | Probleem en bewijs | Plek | Wie | Oplossing | Prio, soort | Afh. | Effect en controle |
|---|---|---|---|---|---|---|---|
| R1 | Opzegvoorwaarden spreken elkaar tegen: "elk jaar verlengd" en "zonder opzegtermijn" naast "onbepaald, hooguit een maand" (C) | `src/app/app/billing/page.tsx:64,88`, `abonnementsvoorwaarden/page.tsx:16`, `src/content/faq.ts:21` | A, B, C | Eén formulering, overgenomen uit de abonnementsvoorwaarden; billing en FAQ verwijzen ernaar | P0, QW | Jurist kijkt mee | Geen klachten over onverwachte verlenging; grep op "verlengd" geeft één bron |
| R2 | "€ 29,08 per maand" zonder "bij jaarbetaling"; maandelijks is € 39 (C) | `src/app/(marketing)/courses/[slug]/page.tsx:261` | A, C | "€ 29,08 per maand bij jaarbetaling (of € 39 per maand)" uit dezelfde prijsconfig | P0, QW | geen | Prijs op alle schermen gelijk; e2e-check op de tekst |
| R3 | Oude tekst van AI-verordening art. 4 onder "Gecontroleerd 1 oktober 2026" (D, F) | `src/content/articles/praktisch-ai-beleid-voor-kleine-bedrijven.mdx:11,67,70`, `de-ai-gids-voor-ondernemers.mdx:146`, `ai-roadmap-voor-je-bedrijf.mdx:58` | B, C | Formulering uit `glossary.ts:209` en cursus 9; controledatum alleen na echte controle | P0, CR | Juridische bevestiging van de omnibus-tekst | Geen artikel wijkt af van het begrip; test op de oude zin |
| R4 | Keuzehulp adviseert bij bijzondere persoonsgegevens een zakelijke assistent zonder waarschuwing; tegenstrijdige kleurcodes (D) | `src/components/tools/ToolMatrix.tsx:29`, `src/content/playbooks.ts:152` | B, C | Waarschuwing "niet zonder DPIA en verwerkersovereenkomst; overleg eerst"; één kleurcode in artikel en stappenplan | P0, QW | geen | Handmatige test van de combinatie; unit-test op de uitkomst |
| R5 | Credential zegt "Wat de houder heeft geleerd" terwijl de toets te raden is (F, E1, E2) | `src/content/credentials.ts:63`, `src/app/verify/[code]/page.tsx:94` | A, B, C | Tot fase 2 klaar is: "Wat deze cursus behandelt"; "Verloopt: Niet" weglaten | P0, QW | geen | Tekst op /verify; geen claim die de toets niet draagt |
| R6 | Feitelijke fouten met praktische gevolgen: n8n "open source" en "AVG eist zelf hosten"; prompt injection met leesrechten "hooguit verstoren"; LLM als "smalle AI"; "ChatGPT Team", "plug-ins", Custom GPT-uitfasering; "binnenkort vereist" bij art. 50; percentages zonder bron en twee rekenfouten in de terugverdientijd (D, E1, E2) | Per correctie met bestand:regel in D (39), E1 F1 tot en met F12, E2 F1 tot en met F13 | A, B, C | Correcties uit de factchecktabellen overnemen; waar geen bron is, het getal weghalen | P0, CR | Bevestiging juridische punten | 0 open P0-correcties in de factchecktabellen |
| R7 | Lege reflectie levert "0 van 0 goed. Gehaald. +30 XP" op (E2) | `src/app/app/actions.ts:197` | A, B, C | Reflectie telt pas met minimaal één zin; anders "Nog niet ingevuld" | P0, QW | geen | Unit-test: lege inzending slaagt niet |

## Fase 2. Eerstvolgende ontwikkelronde (2 tot 4 weken)

Grootste winst in begrijpelijkheid, toegankelijkheid en conversie, zonder het contentmodel te verbouwen.

| ID | Probleem en bewijs | Plek | Wie | Oplossing | Prio, soort | Afh. | Effect en controle |
|---|---|---|---|---|---|---|---|
| N1 | Toetsen te raden: juiste antwoord altijd B en de langste (04 tot en met 09), bijna altijd de eerste (01 tot en met 03); 88 van 99 controlevragen met twee opties (E1, E2) | Quizzen in `src/content/courses/0*.ts`, `choice` in `src/content/scenes/lessons/*.ts` | A, B, C | Opties schudden bij weergave; drie of vier opties met plausibele afleiders van gelijke lengte; uitleg per optie | P1, CR + T | geen | Test: positie van het juiste antwoord gelijk verdeeld; "blind de langste" haalt niet meer |
| N2 | Les gaat vanzelf door, auto-verder kan niet uit; schermlezer zet de klok niet stil (K9 tot K12, WCAG 2.2.1) | `src/components/learn/CanvasStage.tsx` (autoRun), menu "Meer" | A, B, C | Schakelaar "Zelf verder klikken" in "Meer" (bewaard); auto-verder uit bij `prefers-reduced-motion` en bij schermlezerfocus in de vertelkaart; tempo direct toepassen | P1, SO + T | geen | e2e: met schakelaar uit wacht de les; axe en handmatige SR-test |
| N3 | Op mobiel staat de vertelkaart onder de vouw achter voorbeeld- of werkstukkaart (B, E1, K25) | Mobiele indeling in `CanvasStage.tsx` | A, C | Op telefoons: vertelkaart direct onder het model, voorbeeldkaart standaard ingeklapt; één paneel-regel (30-11) doortrekken naar het onderblad | P1, SO | geen | Screenshot 375 en 320: model en vertelkaart samen in beeld |
| N4 | Voorspelvragen: in 9 van de 10 staat het antwoord al in een moment van dezelfde stap (E1) | `predict` in `src/content/scenes/*.ts` | A | Moment dat het antwoord geeft pas na de voorspelling; sinds 30-11 wachten de momenten op de keuze, controleer per vraag de opening en eerdere stappen | P1, CR | geen | Test: geen moment vóór de keuze bevat het juiste antwoord |
| N5 | Homepage verkoopt productiviteit, de leerbelofte staat alleen in sr-only (C, G) | `src/components/marketing/CampaignHero.tsx:165-197` | A, B | Merkbelofte "Zie hoe AI werkt. Dan weet je wat je ermee doet." zichtbaar boven de campagneregel; teksten uit H | P1, QW | geen | Vijf-secondentest met 5 tot 8 mensen uit A en B (**V**) |
| N6 | Geen ingang voor de professional/leidinggevende (B, C, F) | `paths.ts`, onboarding, /teams, home | B | Route "Meebeslissen over AI" (cursus 1, 2-basis, 9) met eigen regel op home en /courses; onboardingkeuze "Ik werk in een organisatie" | P1, S + CR | N7 | Aandeel starts via de nieuwe route; interviews B (**V**) |
| N7 | Routes en onboarding kiezen voor iedereen hetzelfde; identieke routes; voorkennis klopt niet (F, C) | `src/lib/learning.ts:62-79`, `src/content/paths.ts:15,22,36`, `app/onboarding/klaar/page.tsx:31` | A, B, C | Keuzehulp met twee vragen uit F §9; `recommendNext` gebruikt de antwoorden; routes ontdubbelen en voorkennis respecteren | P1, SO | geen | Unit-test: elke route respecteert de voorkennis; verschillende antwoorden geven verschillende routes |
| N8 | Funnellekken: na betalen geen terugkeer naar de les; artikelzijbalk stuurt naar /register en noemt "Explore" (C, B) | `src/lib/billing/mollie.ts:70`, `billing/page.tsx:36-40`, `ArticleView.tsx:144-146` | A, C | `from` doorgeven tot de redirect; zijbalk naar de gratis les van de gekoppelde cursus | P1, T + QW | geen | e2e: na betalen terug in dezelfde les; klik-door van artikel naar les (meten) |
| N9 | Afronding van de gratis les: de knop staat onder de vouw (B) | Finale in `CanvasStage.tsx` / ScenePlayer | A, C | Eén primaire actie in beeld zonder scrollen | P1, QW | geen | Screenshot 1280x800 en 375 |
| N10 | Focus kwijt na "Start de les"; balk vóór de vertelkaart in de tabvolgorde (K2, K3) | Opening en `SceneView.tsx` | A, B, C | Focus naar de vertelkaart (of de stapkop); tabvolgorde: kop, vertelkaart, model, balk | P1, T | geen | Handmatige toetsenbordtest; e2e op `document.activeElement` |
| N11 | Controledatum en versie kloppen niet: alles "1 oktober 2026, versie 1" (I, C) | `src/content/courses/0*.ts`, `[lessonSlug]/page.tsx:111` | A, B, C | Datum per les uit git of uit de scène, anders geen datum tonen | P1, T | geen | Geen les toont een datum van vóór haar laatste wijziging |
| N12 | Downloads ouder dan hun bron (oude titels, 80 gedachtestreepjes) (I) | `scripts/build-resources.ts`, `public/templates/*` | C | Opnieuw bouwen en een versheidscontrole in `validate-content` | P1, QW | geen | 0 verouderde downloads; test faalt bij drift |
| N13 | Niets blokkeert een deploy: geen CI, Vercel draait geen validatie (I) | `package.json`, Vercel-build | alle | `validate:content` en `vitest` in de build | P1, T | geen | Een bewust kapotte scène laat de build falen |
| N14 | Studieduur en voorkennis verschillen per scherm (4 tot 5 uur tegen ongeveer 6) (I, E2) | `content/types.ts:91,181`, `intro/page.tsx:36` | A, B, C | Afgeleid uit één bron; voorkennis zichtbaar op cursuspagina en intro | P2, QW | N13 | Eén getal per cursus op alle schermen |

## Fase 3. Structurele contentverbetering (1 tot 3 maanden)

| ID | Probleem en bewijs | Plek | Wie | Oplossing | Prio, soort | Afh. | Effect en controle |
|---|---|---|---|---|---|---|---|
| S1 | Kennisplatform zonder bronnen terwijl /redactie primaire bronnen belooft (D, I) | `src/content/articles.ts`, `types.ts:173` | B, C | Veld `sources` voor artikelen (zoals `SourceRef` bij lessen); per claim een bron of de claim eruit | P1, CR + T | registers (I stap 6) | Elk artikel met cijfers of wetsverwijzingen heeft bronnen |
| S2 | Blog en Gidsen tonen dezelfde artikelen; geen actualiteit; geen zoekfunctie (D) | `/blog`, `/guides`, `articles.ts` | A, B | Expliciet `Article.type` (blog, gids); gidsen echt diep; korte actualiteitsstukken; eenvoudige zoekfunctie | P2, SO | S1 | Elk item heeft één type; zoekgebruik meten |
| S3 | Kennis en lessen linken niet naar elkaar; "De zes blokken" in drie versies (D, I) | artikelen, cursuspagina's, begrippen | A, B, C | Relaties in beide richtingen; per artikel de passende gratis les; één canonieke versie per concept | P2, CR | registers | Elke cursuspagina toont begrippen en artikelen; elk artikel een les-CTA |
| S4 | Gaten in AI-geletterdheid: deepfakes en desinformatie, meegaandheid van modellen, leveranciersvoorstel beoordelen, prompt injection vóór cursus 7, bias breder dan marketing; kernles hallucinaties zonder scène (F, E1) | Cursus 1, 2, 9; begrippenlijst | A, B | Lessen of stappen toevoegen volgens de matrix in F §5 en §6 | P1, CR | geen | Competentiematrix zonder rode cellen op niveau 1 |
| S5 | Ontbrekende begrippen (human-in-the-loop, guardrails, answer engine, AVG, AI Act); 64 inline definities wijken af (I) | `src/content/glossary.ts` | A, B | Begrippen toevoegen; inline definities vervangen door verwijzing | P2, CR | registers | 0 afwijkende inline definities |
| S6 | Praktijkstap in 06 en 07 ontbreekt; 8 lessen tonen "Schermopname volgt" (E2) | Cursus 06 en 07 | C | Per bouwles: welke tool, account aanmaken, eerste scherm; placeholders weg tot er opnames zijn | P1, CR | geen | Geen "volgt" in gepubliceerde lessen |
| S7 | Twee tekstlessen in cursus 1, waaronder gratis les 2, terwijl "elke les begint met een diagram" (I, E1) | `01-ai-voor-ondernemers.ts:36,38` | A | Naar scènes omzetten | P1, CR | geen | 172 van 172 met scène |
| S8 | Voorbeeldkaart herhaalt in 70% van de stappen het moment (E1) | `example` in scènes | A, B, C | Voorbeeld voegt iets toe (echte tekst, uitkomst) of verdwijnt; één tekstlaag per stap | P2, CR | registers | Steekproef: voorbeeld herhaalt het moment niet |

## Fase 4. LMS-optimalisatie: van kijken naar doen (1 tot 3 maanden, deels parallel)

De strategische kans uit A §7.

| ID | Probleem en bewijs | Plek | Wie | Oplossing | Prio, soort | Afh. | Effect en controle |
|---|---|---|---|---|---|---|---|
| L1 | De cursist oefent nauwelijks zelf; werkstuk is van het voorbeeldbedrijf; eigen invoer gaat niet mee (E1, E2, B) | `src/content/work/*.ts`, `WorkCard.tsx`, `exercise_submissions` | C, A | "Wat je bouwt" krijgt een eigen versie: na elke stap vul je dezelfde regel in voor je eigen bedrijf; bewaard per account en meegenomen naar de volgende les en het eindproject; kopiëren en downloaden | P1, SO + T | I stap 10 en 11 | Aandeel lessen met eigen invoer; cursist ziet in les N+1 zijn resultaat uit les N |
| L2 | Eindprojecten worden niet ingeleverd en krijgen geen feedback (E1, E2, F) | Eindprojectlessen, `exercise_submissions` | A, B, C | Inleveren met zelfcheck-rubric (3 tot 5 criteria uit de leerdoelen); optioneel AI-feedback met duidelijke grenzen | P1, SO | L1 | Aandeel ingeleverde eindprojecten; rubric ingevuld |
| L3 | Bewijs van beheersing ontbreekt voor het credential (F) | `credentials.ts`, quizzen | A, B, C | Credential alleen bij geschudde toets plus ingeleverd eindproject met rubric; benoem wat het wél en niet zegt | P1, S | N1, L2 | Credential-tekst gekoppeld aan bewijs |
| L4 | Probleemkaart van cursus 9 wordt nergens gelezen; "Kies je klusje" en keuzehulp eindigen niet in een les (B) | `ha-probleemkaart-v1`, home, keuzehulp | C | Bedrijfsprobleem als startpunt: keuze leidt naar een les en vult de eerste regel van "Wat je bouwt" | P2, SO | L1 | Starts via een probleem; doorstroom naar les |
| L5 | Na afronding geen aanbeveling uit de route (C) | `app/courses/[courseSlug]/page.tsx:100` | A, B, C | Volgende cursus uit de gekozen route, met waarom | P2, SO | N7 | Doorstroom naar een tweede cursus |
| L6 | Waarde meten wordt uitgelegd, niet geoefend (B, F) | Cursus 4, 6, 9 | C | Meetopdracht met eigen nulmeting in "Wat je bouwt" | P2, CR | L1 | Aandeel cursisten met een eigen nulmeting |

## Fase 5. Langetermijnontwikkeling (3 tot 9 maanden)

| ID | Probleem en bewijs | Plek | Wie | Oplossing | Prio, soort | Afh. | Effect en controle |
|---|---|---|---|---|---|---|---|
| T1 | Eén les leeft op vier tot zes plekken die uiteenlopen (I CE-01, CE-02) | Scène, MDX, werkstuk, podiumkaart, videoscript | alle | Eén lesbron (I §7): leerdoelen, begrippen, claims met bronnen, storybeats, oefeningen; MDX en werkstuk afgeleid of verwijzend | P1, SO | I stap 6 | Een wijziging raakt één plek; drift-test groen |
| T2 | Geen competentiemodel in de content (F, I) | registers | alle | Competenties uit F koppelen aan leerdoelen, oefeningen en toetsvragen; matrix genereren uit content | P2, S | T1 | Matrix uit de build, niet met de hand |
| T3 | Redactionele workflow ontbreekt: status, reviewer, wijzigingsnotitie (I) | `admin/*`, `content/types.ts` | alle | Status per les, reviewer en datum; reviewwachtrij voor lessen, scènes en begrippen | P3, S | N11 | Elke publicatie heeft reviewer en datum |
| T4 | Teams en organisaties: art. 4 maakt AI-geletterdheid een koopreden, maar /teams noemt functies die niet bestaan (C) | `teams/page.tsx`, `pricing.ts:119-129` | B | Teamaanbod pas met voortgang per medewerker en bewijs (L2, L3); geen certificeringsclaim | P2, S | L3 | Eerste teampilots (**V**) |
| T5 | Alles is expertoordeel, niets gemeten bij gebruikers | alle | alle | Gebruikerstest per journey (5 tot 8 mensen), funnelmetingen, voltooiingsgraad per les en per stap | P1, S | geen | Meetplan staat; eerste ronde gedaan |

## Volgorde in één oogopslag

1. **Deze week:** R1 tot en met R7.
2. **Volgende ronde:** N1 tot en met N3 (toetsen, tijd, mobiel), dan N5 tot en met N8 (belofte, ingang B, routes, lekken), daarnaast N10 tot en met N13 (kleine technische fixes en de deploy-check).
3. **Daarna parallel:** fase 3 (inhoud) en fase 4 (eigen werk). Begin fase 4 met L1, want L2, L3 en de USP "je eigen werk is het voorbeeld" hangen ervan af.
4. **Scharnier voor de lange termijn:** de registers uit I stap 6. Pas daarna loont het om lessen grootschalig te herschrijven; anders wordt de drift opnieuw ingebouwd (I).
