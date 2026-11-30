# A. Executive assessment

Human Ahead, 30 november 2026. Samenvatting van zeven deelonderzoeken (B tot en met K). Herkomst van uitspraken staat in de deelrapporten: **O** geobserveerd, **C** uit code of content, **R** uit bron, **I** interpretatie, **V** nog te valideren met gebruikers.

## 1. Het oordeel in vijf zinnen

1. Human Ahead heeft iets wat de meeste AI-cursussen niet hebben: je **ziet** hoe AI werkt, stap voor stap op een model, in rustig Nederlands, eerlijk over grenzen. Dat is het echte onderscheid.
2. De inhoud van de lessen is sterker dan de site laat zien. Concreet, actueel (de AI-omnibus van juli 2026 is in cursus 9 al verwerkt) en zonder hype. Maar de homepage verkoopt productiviteit ("Minder mailwerk. Meer ondernemen.") en zegt nergens wat je leert.
3. De grootste zwakte zit niet in de uitleg, maar in het **doen**: de cursist oefent bijna niet zelf. De werkstukken horen bij een verzonnen bedrijf, eigen werk wordt niet bewaard, eindprojecten worden niet ingeleverd en de toetsen zijn te raden. Daardoor bewijst het platform niet dat iemand AI-geletterder is geworden, terwijl het credential "Kennis getoetst" dat wel suggereert.
4. Er zijn een paar punten die direct hersteld moeten worden omdat ze onjuist of misleidend zijn. Het gaat om tegenstrijdige opzegvoorwaarden, een maandprijs zonder "bij jaarbetaling" en de oude tekst van artikel 4 onder een recent controlestempel. Daarnaast geeft de keuzehulp een advies zonder waarschuwing bij bijzondere persoonsgegevens, en staan er enkele feitelijke fouten in lessen.
5. Het contentmodel staat zichtbaar onder druk: één les leeft op vier tot zes plekken die al uit elkaar lopen. Voor honderden lessen is dat niet houdbaar zonder één bron per les en een controle in de deploy.

## 2. Wat sterk is

- **De vorm draagt de uitleg.** Een diagram dat per stap opbouwt, met de tekst bij het onderdeel dat beweegt. Goede segmenting en signaling (E1 §7, E2 §5).
- **Eerlijkheid als stijl.** Lessen als "Gebruik hier geen AI voor" en de vraag "wie controleert als het fout gaat" in les 1. Geen beloftes over omzet of rankings (C, G).
- **Actualiteit van de cursussen.** De AI-verordening na de omnibus (Verordening (EU) 2026/1744) is correct verwerkt in cursus 9; termen worden de eerste keer uitgelegd (E2, F).
- **Instap zonder drempel.** De eerste les speel je zonder account; de registratiepagina weet waar je vandaan komt (C, B).
- **Technische basis.** Scèneschema met builder, botsingsregels en tests; 118 unit-tests en een uitgebreide e2e-suite; axe vindt op 17 desktoppagina's geen A/AA-overtredingen (I, K).

## 3. Wat niet werkt

| # | Probleem | Bewijs | Waar |
|---|---|---|---|
| 1 | Je leert kijken, niet doen | 79 scènelessen in 01 tot en met 03 zonder `practice`; echte oefeningen op het podium in 2 van de 91 lessen van 04 tot en met 09; 7 van de 9 eindprojecten worden voorgedaan; `exercise_submissions` wordt nergens gebruikt | E1 LMSA-01, E2, F |
| 2 | Toetsing bewijst niets | In 04 tot en met 09 is het juiste antwoord altijd optie B én de langste; in 01 tot en met 03 bijna altijd de eerste; blind de langste kiezen gaf "Gehaald"; een lege reflectie levert "0 van 0 goed. Gehaald. +30 XP" op (`src/app/app/actions.ts:197`) | E1, E2 |
| 3 | De belofte op de homepage is te smal | Kop "Minder mailwerk. Meer ondernemen."; de merkbelofte staat alleen in sr-only (`CampaignHero.tsx:166`); educatieve waarde nergens benoemd | C, G |
| 4 | De professional/leidinggevende heeft geen ingang | Geen route, geen onboardingkeuze, geen "voor wie"-regel, terwijl cursus 1 en 9 de inhoud al hebben | B, C, F |
| 5 | Routes en onboarding kiezen voor iedereen hetzelfde | `recommendNext` negeert de onboardingantwoorden (`src/lib/learning.ts:62-79`); "Zelf bouwen" en "Automatiseren" zijn identiek; "Groei & marketing" slaat de voorkennis over (`src/content/paths.ts`) | F, C |
| 6 | Te veel aandachtsplekken in een les | Vier tot zes plekken tegelijk; voorbeeldkaart herhaalt in 70% van de stappen het moment; op mobiel staat de vertelkaart onder de vouw | B, E1, K (deels opgelost, zie §6) |
| 7 | De klok loopt door | Moment 1 gaat na ongeveer 16 s vanzelf verder; auto-verder kan niet uit; schermlezers zetten de klok niet stil (WCAG 2.2.1) | K |
| 8 | Kennisplatform zonder bronnen | 0 bronnen in 18 artikelen terwijl `/redactie` "Primaire bronnen eerst" belooft; Blog en Gidsen tonen dezelfde artikelen | D, I |
| 9 | Eén les, vijf versies | Scène, MDX, werkstuk, podiumkaart, videoscript lopen uiteen (kwaliteitslijst: 6 regels op het podium, 7 andere in de MDX, "regel 8" in het werkstuk); alle downloads ouder dan hun bron; elke les "gecontroleerd 1 oktober 2026" | I |

## 4. Wat Human Ahead onderscheidend maakt

AI-geletterdheid is de **categorie**, niet het verschil: sinds artikel 4 van de AI-verordening bieden veel partijen "AI-cursussen" (G §4, F). Het verschil zit in drie dingen die al in het product zitten (I, O):

1. **Je ziet het gebeuren**, in plaats van een video of tekst over AI.
2. **Eerlijk over grenzen**: wanneer niet, wie controleert, wat AI verzint.
3. **Nederlands en voor wie geen techneut is**, met de echte vakterm en een uitleg erbij.

Een vierde onderscheid ligt binnen bereik maar is **nu nog niet waar**: "je eigen werk is het voorbeeld". Rapport G noemt het als USP, maar E1, E2 en B laten zien dat de werkstukken bij verzonnen bedrijven horen en dat eigen invoer niet meegaat. Gebruik die belofte pas als de eigen-werkmodus (J, fase 4) er is.

## 5. Wat absoluut beter moet (P0)

| P0 | Wat | Waar | Oplossing |
|---|---|---|---|
| P0-1 | Opzegvoorwaarden spreken elkaar tegen | `src/app/app/billing/page.tsx:64,88` vs `abonnementsvoorwaarden/page.tsx:16` en `src/content/faq.ts:21` | Eén tekst, uit de voorwaarden; laat de juridische tekst leidend zijn |
| P0-2 | Maandprijs zonder "bij jaarbetaling" | `courses/[slug]/page.tsx:261` (€ 29,08 per maand; maandelijks is € 39) | Toon "€ 29,08 per maand bij jaarbetaling, of € 39 per maand" |
| P0-3 | Oude tekst van artikel 4 onder "Gecontroleerd 1 oktober 2026" | `praktisch-ai-beleid-voor-kleine-bedrijven.mdx:11,67,70`, `de-ai-gids-voor-ondernemers.mdx:146`, `ai-roadmap-voor-je-bedrijf.mdx:58` | Formulering uit `glossary.ts:209` en cursus 9 overnemen; jurist laten bevestigen |
| P0-4 | Keuzehulp adviseert bij bijzondere persoonsgegevens zonder waarschuwing | `ToolMatrix.tsx:29`; stappenplan zet klantgegevens op rood, artikel op oranje (`playbooks.ts:152`) | Waarschuwing en "niet zonder DPIA en verwerkersovereenkomst"; één kleurcode |
| P0-5 | Credential belooft meer dan de toets meet | `credentials.ts:63`, `verify/[code]/page.tsx:94` ("Wat de houder heeft geleerd" bij een deelnamebewijs), quizzen te raden | Tot de toetsing deugt: "Wat deze cursus behandelt"; opties schudden; lege reflectie niet laten slagen |
| P0-6 | Feitelijke fouten met praktische gevolgen | n8n "open source" (Sustainable Use License) en "AVG eist zelf hosten"; prompt injection met alleen leesrechten "hooguit een antwoord verstoren"; LLM als "smalle AI"; "ChatGPT Team", "plug-ins", "binnenkort vereist" bij art. 50 | Correcties met bron staan in D (39), E1 (F1 tot en met F12) en E2 (F1 tot en met F13) |

## 6. Wat op 30 november al is aangepakt

Na de feedback van de eigenaar ("zo druk, niet intuïtief, ze haken af") is het lespodium dezelfde avond aangepast. Dit raakt bevindingen 6 en 7 gedeeltelijk:

- **Eén paneel rechts tegelijk.** Tijdens de leermomenten staat alleen de vertelkaart rechts. Voorbeeld- en opdrachtkaarten komen na de momenten, of eerder via "Voorbeeld" in de vertelkaart. Een voorspelling komt eerst, en de momenten wachten tot je hem hebt gedaan (dat voorkomt ook dat de vertelkaart het antwoord verklapt, E1 LMSA-03, voor zover het moment na de keuze komt).
- **"Werkstuk" heet nu "Wat je bouwt"**, zonder versienummer op de knop. Openen tijdens de momenten pauzeert de les, met een duidelijke knop "Verder met de les".
- **Legenda altijd linksonder** (laptop en desktop), **groter model** (minimaal 0,9 keer), **eenvoudiger balk** met een menu "Meer" voor tempo, minder beweging, hele model en volledig scherm.

Nog open: auto-verder uitzetten en de klok stilzetten voor schermlezers (K), de vertelkaart boven de vouw op mobiel (B, E1), en de voorspelvragen waarvan het antwoord in de opening of een eerder moment staat (E1).

## 7. De belangrijkste strategische kans

**Van "lessen bekijken" naar "met je eigen bedrijf oefenen, en dat aantoonbaar".**

De lessen leggen al uit wat je moet doen, met een concreet voorbeeldbedrijf. Laat de cursist dezelfde stappen invullen voor het eigen bedrijf: het werkstuk wordt een bewerkbaar bestand dat per les meegroeit, wordt bewaard en meegaat naar de volgende les en het eindproject. Combineer dat met een korte zelfcheck of rubric per eindproject. Dan:

- klopt de USP "je eigen werk is het voorbeeld";
- heeft de ondernemer (journey C) na de cursus een eigen prompt, workflow of plan in handen;
- is er echt bewijs van beheersing voor het credential, zonder certificeringsclaims;
- wordt AI-geletterdheid aantoonbaar, wat ook voor teams en organisaties (artikel 4) waarde heeft.

Dit is meer werk dan een kop herschrijven, maar het is waar het product zijn belofte waarmaakt. Zie J, fase 4.

## 8. Antwoord op de drie hoofdvragen

1. **Positionering en doelgroep.** Deels. De ondernemer met terugkerend werk wordt goed aangesproken. De leerbelofte en de beginner krijgen te weinig ruimte, en de professional of leidinggevende wordt niet bereikt. Voorstel: "Zie hoe AI werkt. Dan weet je wat je ermee doet." als merkbelofte, met de productiviteitsregel als campagnetaal eronder (G §5, H).
2. **Content en leerkwaliteit.** De uitleg ontwikkelt begrip en kritisch denken, aantoonbaar in de inhoud. Praktische vaardigheid en het bewijs daarvan blijven achter, omdat er bijna niet zelf geoefend wordt en de toetsen te raden zijn. Er zijn gaten in AI-geletterdheid: deepfakes en desinformatie, meegaandheid van modellen, een leveranciersvoorstel beoordelen, prompt injection vóór cursus 7 (F).
3. **Customer experience en productwaarde.** De eerste kennismaking is goed. De reis breekt bij de afronding van de gratis les, bij de route-aanbeveling, bij eigen invoer en rond betalen (lekken en tegenstrijdige teksten). De waarde is er; de reis maakt die niet af.

## 9. Conclusie per klantreis

| Journey | Score | Conclusie |
|---|---|---|
| A. AI-beginner | 6,5 | Komt snel in een goede les zonder te vroeg API's of MCP. Ziet wel "Gevorderd" en GEO als "Uitgelicht" op home. Valt af bij de artikel-CTA naar /register, bij drukke lesschermen (deels opgelost) en bij de afronding van de gratis les. |
| B. Professional / leidinggevende | 5 | Onderbelicht door de keuze voor "ondernemers". De inhoud bestaat (cursus 1 en 9; de gratis les van 9 is inhoudelijk de sterkste), maar er is geen route, geen ingang en geen taal voor deze groep. Voorstel: route "Meebeslissen over AI" (F). |
| C. Ondernemer / mkb | 6 | Propositie en lessen passen. Het eigen bedrijf invullen en dat meenemen naar de volgende les lukt niet; de probleemkaart van cursus 9 wordt nergens anders gelezen. Waarde meten wordt uitgelegd, niet geoefend. |

## 10. Scores

Zie de tabel in [README](README.md#scores-1-tot-10). Gemiddeld 5,7: een inhoudelijk sterk product met een onderscheidende vorm, dat zijn belofte nog niet waarmaakt in oefenen, bewijs, doelgroepbereik en onderhoud.
