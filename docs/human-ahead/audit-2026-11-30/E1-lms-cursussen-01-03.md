# E1. LMS en learning experience: cursussen 01 tot en met 03

Onderzoeker 4 van 7 (prefix `lmsa`), 30 november 2026. Scope: *AI voor ondernemers* (01), *Werken met ChatGPT, Claude & AI-assistenten* (02) en *SEO + GEO: gevonden worden in Google én AI* (03). Samen 81 lessen, 22 modules, 22 modulequizzen. De collega van E2 doet 04 tot en met 09.

Herkomst bij elke bevinding: **O** geobserveerd in de browser, **C** uit code of content, **R** uit bron of onderzoek, **I** professionele interpretatie, **V** nog te valideren met echte gebruikers. Prioriteit P0 tot P3. Soort: quick win, structureel ontwerp, contentrework, technisch, strategisch.

## 1. Kern in tien regels

1. De lesinhoud van 01 tot en met 03 is inhoudelijk sterk: eerlijk over onzekerheid, rijk aan concrete casussen (Van Dijk Installatie, Studio Noord, coach Mira), met een duidelijk onderscheid tussen feit, voorbeeld en hypothese. Cursus 03 is de sterkste en meest actuele (C, I).
2. Maar de leerling **doet** op het podium bijna niets. In alle 79 scènelessen staat geen enkele oefening (`practice`: samenstellen, indelen, vergelijken of zelf formuleren). Per les is er één meerkeuzevraag (C, O). Lessen met het label "Oefening" (12) en "Eindproject" (3) zijn uitgewerkte voorbeelden van iemand anders (P1).
3. Het werkstuk dat naast het podium groeit, is het bestand van het voorbeeldbedrijf ("Mira's briefing", "De kansenlijst van een coach"), niet dat van de leerling. Er is geen veld, geen kopieerknop en geen opslag voor eigen werk (C, O, P1).
4. De eindopdrachten (kansenkaart, bedrijfsassistent, vindbaarheidsplan) worden nergens ingeleverd, bekeken of van feedback voorzien. Het certificaat "Kennis getoetst" noemt toch vaardigheden als "tien kansen vinden en eerlijk rangschikken" (C, P1).
5. Begripscontrole is dun: 2 tot 3 gescoorde meerkeuzevragen per module, het juiste antwoord verschijnt direct na het klikken, en ongeveer de helft van de lessen heeft geen gescoorde vraag in de modulequiz (C, O, P1).
6. Visual-first is half bereikt. Het podium toont de route (objecten, pijlen, oplichten) goed, maar de inhoud staat in twee of drie tekstkaarten tegelijk: de vertelkaart, een voorbeeldkaart en het werkstuk. In 70% van de stappen met momenten en voorbeeldkaart herhaalt de voorbeeldkaart grotendeels wat het moment al zegt. Op de telefoon staat de vertelkaart in alle gemeten momenten onder de vouw, achter de voorbeeldkaart (C, O, P1).
7. In 9 van de 10 voorspelvragen geeft een moment uit dezelfde stap het antwoord al, ook drie keer in de eerste gratis les ("predict" na "reveal") (C, O, P1). En in 79 van de 80 controlevragen in de les is het eerste antwoord het juiste (C, O).
8. Twee lessen van cursus 01, waaronder de tweede gratis les, zijn nog tekstlessen in een andere speler, met andere bediening. Juist die bevatten de meest interactieve labs (C, O, P2).
9. Factcheck: geen grove fouten, wel twaalf formuleringen die onjuist of te stellig zijn, onder andere "smalle AI" voor taalmodellen, "nieuw gesprek begint blanco" zonder ChatGPT-geheugen, "gratis versus zakelijk" in plaats van "consument versus zakelijk", de auteur als rich result en "de meeste diensten zijn geen Product" (R, P1 tot P2).
10. AI-geletterdheid: cursus 01 noemt de EU AI-verordening nergens, ook niet de plicht tot AI-geletterdheid (artikel 4) of de hoogrisicocategorie bij werving. Auteursrecht en promptinjectie ontbreken in 01 en 02 (C, R, P1).

## 2. Werkwijze en dekking

| Stap | Wat ik deed | Bewijs |
|---|---|---|
| Automatische inventaris | Script dat alle 81 lessen inleest uit `src/content/courses`, `getScene()` en `src/content/lessons/*.mdx`: stappen, momenten, controlevragen, oefeningen, werkstukversies, opening, mdx-lengte, leerdoelen, bronnen, quizvragen. | `scratchpad/audit-scripts/lmsa/inventory.ts`, tabel in bijlage A |
| Redundantiemeting | Per stap: hoeveel van de woorden uit de momenten (`say` + `lines`) terugkomen in de voorbeeldkaart. | `scratchpad/audit-scripts/lmsa/redund.ts` |
| Inhoud lezen | Volledige tekst van de scènes (opening, momenten, voorbeelden, keuzes, werkstuk) gedumpt en gelezen voor de lessen in 2.1; mdx gelezen voor de twee tekstlessen. | `dump-*.txt` |
| Browser | Playwright op de productiebuild (http://localhost:3211), ingelogd via `/demo`, laptop 1280 × 800, drie lessen ook op 375 × 812. Per les: opening, alle momenten met Verder, positie van de vertelkaart ten opzichte van de objecten, voorbeeldkaart, werkstuk, voorspelling, controlevraag (fout antwoord gekozen om de feedback te lezen), inzicht, afronding. Plus één modulequiz, twee cursusintroducties en de cursuspagina van 03. | `walk2.mjs`, logbestanden `log-*.json` |
| Factcheck | Inhoudelijke claims geclassificeerd en tegen primaire bronnen gelegd (EUR-Lex/AI Act-tekst, Google Search Central, schema.org, OpenAI Help Center). | sectie 8 |

### 2.1 Welke lessen diep zijn bekeken

Zie de sterretjes in bijlage A. Samengevat:

| Cursus | Inhoud diep gelezen | Ook in de browser doorlopen (laptop) | Mobiel |
|---|---|---|---|
| 01 (21 lessen) | 14: ai-zonder-jargon, machine-learning (tekstles), waarom-ai-geen-database, hallucinaties (tekstles), reasoning-modellen, ai-agents, ai-agi, het-speelveld, search-first, kies-je-eigen-standaardtool, gebruik-hier-geen-ai-voor, tien-kansen, rangschikken-en-kiezen, eindproject | 9 scènelessen: ai-zonder-jargon, waarom-ai-geen-database, reasoning-modellen, ai-agents, het-speelveld, kies-je-eigen-standaardtool, gebruik-hier-geen-ai-voor, tien-kansen, eindproject; de twee tekstlessen geopend (bovenkant en labs); modulequiz M1; cursusintroductie | ai-zonder-jargon |
| 02 (21 lessen) | 9: hoe-werkt-een-ai-assistent, waarom-context, bouw-je-eerste-briefing, het-contextvenster, bouw-je-patroonbibliotheek, een-lastig-gesprek-oefenen, we-bouwen-een-bedrijfsassistent, gevoelige-gegevens, eindproject | 9: hoe-werkt-een-ai-assistent, waarom-context, bouw-je-eerste-briefing, het-contextvenster, bouw-je-patroonbibliotheek, een-lastig-gesprek-oefenen, we-bouwen-een-bedrijfsassistent, gevoelige-gegevens, eindproject; cursusintroductie | hoe-werkt-een-ai-assistent |
| 03 (39 lessen) | 15: wat-is-geo, answer-engines, zero-click, bronkwaliteit, wat-gestructureerde-data, organization-article-course, person-product, ai-verkeer-herkennen, tien-commerciele-vragen, een-nulmeting, waarom-deze-pagina-wel-bronwaardig, directheid-bewijs, een-benchmark, meet-vandaag, eindproject | 12: wat-is-geo, zero-click, crawlbaarheid, bronkwaliteit, directe-antwoordblokken, organization-article-course, ai-verkeer-herkennen, een-nulmeting, ai-presence-audit (Kanalencheck), waarom-deze-pagina-wel-bronwaardig, een-benchmark, eindproject; cursuspagina | wat-is-geo |

Per module is minstens één les inhoudelijk diep gelezen; in 01 en 02 minstens twee per module, in 03 in 8 van de 11 modules twee of meer. De overige lessen (bijlage A zonder sterretje) zijn alleen automatisch geïnventariseerd en via de openings- en staptitels doorgelezen. Ook bekeken: modulequiz 01-M1 (één poging), cursusintroductie 01 en 02 (alle vier de schermen), cursuspagina 03.

## 3. Automatische inventaris

| | 01 AI voor ondernemers | 02 AI-assistenten | 03 SEO + GEO |
|---|---|---|---|
| Niveau (veld `level`) | beginner | beginner | intermediate ("Gevorderd") |
| Modules / lessen | 5 / 21 | 6 / 21 | 11 / 39 |
| Gratis lessen | 2 (waarvan 1 tekstles) | 2 | 1 |
| Studieduur volgens lesminuten | 344 min, "ongeveer 6 uur" | 400 min, "ongeveer 7 uur" | 750 min, "ongeveer 13 uur" |
| Studieduur in de cursusintroductie (`hours`) | 4–5 uur | 5–6 uur | 10–12 uur |
| Scènelessen / tekstlessen | 19 / 2 | 21 / 0 | 39 / 0 |
| Momenten (leermomenten) | 348 | 382 | 749 |
| Gemiddelde lengte moment (`say` + `lines`) | 173 tekens | 185 tekens | 177 tekens |
| Momenten met `say` boven 160 tekens (norm in `visual-is-the-lesson.md` §1) | 26 | 13 | 87 |
| Stappen met momenten én voorbeeldkaart | 116 van 141 | 130 van 158 | 238 van 287 |
| Waarvan voorbeeldkaart > 50% dezelfde woorden als de momenten | 92 | 101 | 144 |
| Oefening op het podium (`practice`) | 0 | 0 | 0 |
| Controlevragen in de les (`choice` met goed antwoord) | 19 | 20 | 41 |
| Voorspelvragen (`predict`) | 4 (alleen les 1) | 2 | 4 (alleen les 1) |
| Lessen met werkstuk | 19 | 21 | 39 |
| Leerdoelen per les (`objectives`) | 0 | 0 | 0 |
| Lessen met bronnen (`sources`) | 0 | 1 | 1 |
| Gescoorde quizvragen per module | 2 tot 3 | 2 | 1 tot 2 |
| Lessoort-labels in de interface | Leesles, Explain, Oefening, Eindproject | idem + Watch me build | idem + Build with me, Watch me build, Teardown, Quick win |

Bron: `src/content/courses/0[1-3]*.ts`, `src/content/scenes/**`, `src/content/work/*.ts`, `src/lib`; volledige tabel in bijlage A. Studieduur in de app: `/app/courses/seo-geo-ai-search` toont "ongeveer 13 uur" (O); de introductie `/app/courses/ai-voor-ondernemers/intro` toont "4–5 uur" (O, `CourseIntroduction.tsx:166` leest `course.hours`).

## 4. Bevindingen over de drie cursussen

### LMSA-01 Oefenen gebeurt niet in het product (P1, structureel ontwerp; C, O)

- In 79 scènelessen staat geen enkele `practice` (de vier oefenvormen uit `src/engine/types.ts:172-341` bestaan, maar worden alleen in cursus 04 en 09 gebruikt). Per les is er één `choice` met één juist antwoord.
- De openingen zijn daar eerlijk over: "Je loopt de vijf stappen door aan de hand van een voorbeeld en beantwoordt één controlevraag" (kies-je-eigen-standaardtool, `src/content/scenes/lessons/ai-voor-ondernemers.ts:1047`). De lijst, het label "Oefening" en de samenvatting beloven iets anders: "Weeg je drie belangrijkste taken tegen de acht criteria en leg je keuze vast" (`01-ai-voor-ondernemers.ts:136`).
- Gevolg: de leerling ziet een uitstekend uitgewerkt voorbeeld (worked example), maar de stap naar eigen werk gebeurt buiten het platform, zonder feedback. Dat is precies de stap waar ondernemers afhaken (I, V).
- Uitzondering: de twee tekstlessen van 01 hebben wél echte interactie (TokenizerLab, NextTokenLab, AttentionLab, PatternOrFactLab met "Controleer"), en les 1 heeft een sorteerkaart (`jargon-sort`). De GEO-referentieles heeft een herschrijfkaart (stap 10).

**Voorstel.** Geef elke les met soort `exercise` of `project` één `practice` op het podium, met de bestaande vormen:
- 01 kies-je-eigen-standaardtool: `define` met velden "Taak 1 tot 3", "Waar gebeurt hij", "Poortwachter die hij niet haalt", "Keuze en datum"; check `concrete` en `frequency`.
- 01 tien-kansen: `define` met de vaste vorm "[taak] in [tijd met AI] in plaats van [tijd nu], [hoe vaak]" en de bestaande feedbackregels voor getal en frequentie.
- 01 rangschikken-en-kiezen: `classify` met de eigen tien kansen (uit de opslag van tien-kansen) in de vier vakken.
- 02 bouw-je-eerste-briefing: `compose` met de zes onderdelen; daarna `define` "Mijn briefing" met download.
- 03 tien-commerciele-vragen: `define` "Mijn prompt set" (tien regels, label intentie en locatie), met download als csv.
Werk in deze volgorde: eerst de vier `exercise`-lessen van 01, omdat die de kansenkaart opbouwen.

### LMSA-02 Het werkstuk is niet van de leerling (P1, structureel ontwerp; C, O)

- De werkstukkaart heet in de schermlezer "Wat je bouwt: …" (`src/components/learn/WorkCard.tsx:53`), maar de inhoud is het bestand van het voorbeeld: "Mira's briefing voor de mail aan een twijfelende cliënt" in *Bouw je eerste briefing* (O, `img/lmsa-oefening-werkstuk-van-mira.jpg`), "De kansenlijst van een coach", "De speelveldkaart van Studio Noord".
- De kaart heeft alleen knoppen voor eerdere versies (`WorkCard.tsx:114-121`), geen kopiëren, downloaden of eigen invullen.
- Resultaat: aan het eind van cursus 01 heeft de leerling Mira's kansenkaart gezien, niet de eigen kaart gemaakt. Het canvas `ai-opportunity-map.md` staat los onder "Materiaal" (C).

**Voorstel.** Noem de kaart "Voorbeeld: Mira's briefing" en voeg in exercise- en projectlessen een tweede tab toe: "Jouw versie", gevuld uit de `practice`-opslag (`store`), met Kopieer en Download (.md). Kortetermijnversie (quick win): een knop "Kopieer als sjabloon" die de laatste versie met lege plekken ([jouw doel], [jouw materiaal]) kopieert.

### LMSA-03 Eindopdracht zonder inlevering, feedback of toets (P1, strategisch; C)

| Cursus | Eindopdracht (`finalProject.deliverables`) | Waar geoefend? | Ingeleverd of getoetst? |
|---|---|---|---|
| 01 | tien kansen, matrix, twee quick wins met datum, één "niet doen" | tien-kansen, rangschikken, eindproject: alleen als voorbeeld van coach Mira | nee |
| 02 | assistent met instructie, kennis, kwaliteitslijst, testverslag | 13 lessen, telkens als voorbeeld | nee |
| 03 | SEO-nulmeting, AI-verkeer, AI-zichtbaarheid, benchmark, audit, 90-dagenplan, dashboard | zes van de zeven; de **SEO-nulmeting** wordt in geen enkele les op het podium opgebouwd (alleen in het eindproject en in tekst) | nee |

Het bewijs "Kennis getoetst" (`src/content/credentials.ts:51`) is eerlijk ("toetst kennis, geen praktijkvaardigheid"), maar zet bij `skills` de eerste vijf `youLearn`-regels, zoals "Tien kansen voor je eigen bedrijf vinden en eerlijk rangschikken" (`01-ai-voor-ondernemers.ts:25`). Dat heeft niemand laten zien.

**Voorstel.** (1) Zet bij `assessed` alleen de kennisdoelen als `skills`; (2) voeg per cursus een zelfbeoordelingsrubric toe aan de eindprojectles (vier criteria, drie niveaus, gekoppeld aan de deliverables) en laat de leerling het eigen document uploaden of plakken; (3) voor 03: voeg in module 2 een stap "SEO-nulmeting in Search Console" toe aan *Crawlbaarheid, interne links en paginakwaliteit*.

### LMSA-04 Begripscontrole is dun en te raden (P1, contentrework; C, O)

- Per module 2 tot 3 gescoorde vragen (03-M10: één, `03-seo-geo-ai-search.ts:187`). Drempel 70% (`src/app/app/actions.ts:197`), dus bij drie vragen moet alles goed.
- Na elke klik verschijnt direct het juiste antwoord met uitleg (`src/components/learn/Quiz.tsx:60-61`). Een tweede poging is daardoor overschrijven (O: 01-M1, eerste poging "2 van 3 goed", `img/lmsa-modulequiz-2-van-3.jpg`).
- Afleiders zijn vaak te makkelijk: "Het woord 'alsjeblieft'" (c2m1q2), "Zoeken zonder muis" (c3m1q2), "Een agent is slimmer" (m2q1).
- De controlevraag in de les is nog makkelijker te raden: in 79 van de 80 controlevragen van deze drie cursussen staat het juiste antwoord als eerste optie, en 72 van de 80 hebben maar twee opties (C, meting `choices.ts`; O: de volgorde in de browser is gelijk aan de data, `CanvasStage.tsx:1347` husselt niet). Het juiste antwoord is bovendien vaak het langste en meest genuanceerde.
- Dekking: in 01 hebben 9 van de 21 lessen geen gescoorde vraag (ai-zonder-jargon, chatbots, multimodaal, search-first, kies-je-eigen-standaardtool, marketing-sales-en-service, content-software, rangschikken, eindproject). De controlevraag in de les telt nergens mee.

**Voorstel.** Quick win: hussel de opties van `choice` per weergave (of zet het juiste antwoord in de data op een wisselende plek) en geef elke controlevraag een derde, aannemelijke optie uit de "let op"-momenten. Structureel: vier tot zes scenariovragen per module, één per les, met afleiders uit de veelgemaakte fouten in de les zelf (de "let op"-momenten zijn daar een goede bron). Toon de uitleg pas na "Inleveren". Bij een herkansing andere varianten van dezelfde vraag. Voorbeeld voor 01-M1, les 1:

> Een leverancier zegt: "Onze software sorteert je mail met AI." Bij navraag blijkt: mails met "factuur" in het onderwerp gaan naar Administratie. Welke laag is dit, en welke controle hoort erbij?
> A. Machine learning: controleer op valse alarmen
> B. **Regels: lees de regel en test de randgevallen ("Rekening maart")**
> C. Generatieve AI: controleer elke mail op verzonnen details

### LMSA-05 Voorspellen na het antwoord (P1, quick win; C, O)

In *AI zonder jargon* (gratis les 1) vraagt de kaart "Voorspel eerst", maar het moment ervoor geeft het antwoord al:
- stap 2: moment "'Rekening maart' mist hij, want het woord 'factuur' staat er niet in" (`src/content/scenes/ai-voor-ondernemers.ts:62`), voorspelvraag "Komt de mail 'Rekening maart' in de map Administratie?" (`:58`);
- stap 3: moment "Iets nieuws, zoals een etentje in Spanje, ziet er dan verdacht uit" en daarna de voorspelvraag over het etentje;
- stap 4: moment "Vraag hetzelfde twee keer en je krijgt meestal een andere tekst" (`:100`) en daarna de voorspelvraag "Krijg je dezelfde tekst?".
In de browser staan vertelkaart en voorspelkaart tegelijk in beeld (O, `img/lmsa-jargon-stap3-voorspel-na-uitleg.jpg`). Predict-then-reveal werkt alleen als de voorspelling vóór de uitleg komt. Hetzelfde patroon zit in 02 *We bouwen een bedrijfsassistent* (moment "Er komt een veilige standaardmail terug", daarna "Hoe klinkt zijn mail?"; moment met de garantie, daarna "Wat gaat er nog mis?") en in 03 *Wat is GEO* (moment "Dezelfde vraag kan per formulering, per systeem en per moment een ander antwoord geven", daarna "Je stelt dezelfde vraag morgen opnieuw … Wat gebeurt er?"). In totaal geeft in 9 van de 10 voorspelvragen van deze drie cursussen een moment uit dezelfde stap het antwoord (C).

**Voorstel.** Laat in deze drie stappen het laatste "let op"-moment pas verschijnen nadat de voorspelling is gekozen (of overgeslagen), of verplaats de voorspelling naar vóór het eerste moment. Nieuwe tekst voor het eerste moment van stap 2: "Regels: iemand schrijft op 'als dit, dan dat'. Het systeem leert niets en begrijpt niets. Voorspel in de kaart wat er gebeurt met een mail die anders heet."

### LMSA-06 Drie tekstkaarten tegelijk: visual-first half bereikt (P1, structureel ontwerp; C, O)

- In 337 van de 484 stappen met momenten en voorbeeldkaart (70%) bevat de voorbeeldkaart meer dan de helft van dezelfde woorden als de momenten (meting `redund.ts`). Voorbeeld *Kies je eigen standaardtool*, stap 3: de tabel "Scores voor de wekelijkse klantupdate" en het moment met `lines` "Schrijven: A 3, B 1 …" zijn inhoudelijk gelijk (`lessons/ai-voor-ondernemers.ts:1135-1150`). Bovendien is in 93 stappen het `takeaway` van de stap letterlijk gelijk aan dat van de voorbeeldkaart.
- Op 1280 × 800 staan vertelkaart en voorbeeldkaart rechts boven elkaar; de vertelkaart reikt in *AI zonder jargon* tot over de rand van het uitlegpaneel (x 828 tot 1244, terwijl de paneelrand op 1208 ligt; O). De voorbeeldkaart is onderaan afgesneden en moet binnen de kaart gescrold worden (O, `img/lmsa-geo-stap9-twee-kaarten.jpg`).
- Momenten verwijzen expliciet naar de andere kaart ("In de kaart staat bij elke uitkomst een eigen meting", `lessons/seo-geo-a.ts:320`); 18 momenten in de drie cursussen doen dat. In die GEO-stap noemt het moment vier uitkomsten en de kaart "Vijf uitkomsten, vijf manieren van meten" (O).
- Het diagram zelf draagt vaak weinig betekenis: in *Bouw je eerste briefing* stap 3 zijn de objecten grijze vakjes, half bedekt door het inzicht, terwijl de werkstukkaart de les vertelt (O, `img/lmsa-oefening-werkstuk-van-mira.jpg`).
- Het eigen doc schreef 160 tekens als maximum per moment (`visual-is-the-lesson.md` §1); de test staat op 240 (`tests/unit/scene-examples.test.ts:53`). 126 momenten in deze drie cursussen zitten erboven.

**Beoordeling multimedia-principes (I, R: Mayer, *Multimedia Learning*).**

| Principe | Stand in 01 tot en met 03 |
|---|---|
| Segmenting | Goed: momenten met Verder, één stap één vraag. |
| Signaling | Goed: nummer bij het object, oplichten, dimmen. |
| Spatial contiguity | Matig: de vertelkaart staat op laptop vast rechtsboven, niet naast het object waar ze over gaat; voorbeeld en werkstuk staan daaronder of ervoor. |
| Temporal contiguity | Goed in de beweging; maar het moment gaat na de leestijd "vanzelf verder" (openingstekst les 1), wat bij lange momenten (meer dan 200 tekens) krap kan zijn (V). |
| Coherence en redundancy | Zwak: hetzelfde staat twee of drie keer (moment, voorbeeldkaart, werkstuk, inzicht). |

**Voorstel.** Eén tekstkaart per moment. Regel: heeft een stap momenten met `lines`, dan geen voorbeeldkaart, tenzij die iets toont wat niet in de momenten staat (een volledig document, een tabel met meer dan vier rijen). Het werkstuk opent pas na de laatste stap of op verzoek. Dat kan per scène in `buildScene` als regel worden afgedwongen, met een unit-test op woordoverlap (> 50% is fout).

### LMSA-07 Twee lesvormen in één cursus (P2, technisch en contentrework; C, O)

*Machine learning, generatieve AI en LLM's* (gratis les 2) en *Hallucinaties, waarschijnlijkheid en betrouwbaarheid* hebben geen `scene` (`01-ai-voor-ondernemers.ts:36,38`). Ze openen in de oude tekstspeler: stappen "1 / 9" rechts, afvinklijst, lesbody links, chip "Gecontroleerd 1 oktober 2026" (O, `img/lmsa-tekstles-andere-vorm.jpg`). Juist deze twee lessen hebben de beste labs. Daarnaast vraagt de tweede gratis les veel van een beginner: tokens, een 3D-embeddingruimte en attention, in les 2.

Ook de oefening in *Hallucinaties* klopt niet met haar eigen opdracht: "In elk zit precies één fout" (mdx regel 66) en de samenvatting "Vijf antwoorden met elk één verzonnen detail", terwijl volgens de oplossing antwoord 1 twee fouten heeft en antwoord 5 klopt (regel 74).

**Voorstel.** Zet beide lessen om naar de scènevorm met het lab als `exhibit` (zoals `jargon-sort`), en houd in les 2 alleen TokenizerLab en NextTokenLab; verplaats EmbeddingSpace en AttentionLab naar een verdiepingsblok. Nieuwe opdrachtzin: "Hieronder staan vijf antwoorden. In sommige zit een verzonnen detail, in één niets. Vind ze."

### LMSA-08 Tegenstrijdige adviezen tussen lessen (P2, contentrework; C)

| Les A | Les B | Probleem | Voorstel |
|---|---|---|---|
| 01 hallucinaties: "Vraag: 'Waar komt dit vandaan, en hoe zeker ben je?' … twijfel is wél een waarschuwing" (mdx regel 45) | 02-M6 quiz: "Vragen of het model het zeker weet" is fout (`02-ai-assistenten.ts:116`) | De leerling krijgt eerst het advies om naar zekerheid te vragen, later de les dat dit geen controle is. | In 01: "Vraag om de bron met link, en open die zelf. Hoe zeker het model zegt te zijn, is geen bewijs." |
| 01 tien-kansen: "Inkomende mail sorteren op urgentie" is de goede kans (`lessons/ai-voor-ondernemers.ts:2014`); 01-M4 quiz: classificeren op urgentie is het meest geschikt | 01 gebruik-hier-geen-ai-voor: klachten prioriteren is "een beslissing over mensen" (`:1820`) | Sorteren op urgentie en klachten prioriteren lijken voor een leerling hetzelfde. | Voeg één moment toe: "Sorteren is een voorstel dat jij ziet en kunt omgooien. Bepalen wie als eerste geholpen wordt, zonder dat iemand kijkt, is een beslissing over mensen." |
| 01 hallucinaties: "omkeervraag … Krijg je een wezenlijk ander antwoord, dan verzint het model" (regel 47) | 03 en 02: antwoorden wisselen per keer, ook als ze kloppen | Variatie bewijst geen verzinsel, en gelijke antwoorden bewijzen geen juistheid. | "Krijg je een wezenlijk ander antwoord, dan is het model onzeker. Behandel het antwoord als ongecontroleerd en zoek de bron." Noem het "herhaalvraag". |

### LMSA-09 Verwijzingen en volgorde kloppen niet overal (P2, quick win; C)

- m1q4: "In module 3 van 'AI-assistenten' leer je hoe je bronnen koppelt en controleert" (`01-ai-voor-ondernemers.ts:78`). Dat is module 6 *Betrouwbaarheid*.
- c3m4q3 vraagt na de les "Welke dienstenpagina ga je in de Build With Me-les herschrijven?" (`03-seo-geo-ai-search.ts:95`); de quiz staat ná die les.
- c3m7q3: "Die vraag bepaalt welke pagina je als eerste verbetert in module 10" (`:144`); module 10 is de concurrentieanalyse, het verbeteren gebeurt in module 4 en 11.
- *Meet vandaag je eerste AI-verkeer* (quick win, 6 minuten) staat als les 38 van 39. De les zegt zelf "Mira had module 6 overgeslagen". Een quick win hoort vooraan: verplaats hem naar module 1, na *Zero-click en citatiegedrag*. Dan heeft de leerling in week één een eigen getal (I).
- De samenvatting van *Waarom deze pagina wél bronwaardig is* zegt "We ontleden een echte pagina" (`03-seo-geo-ai-search.ts:168`); het is de verzonnen pagina van Van Dijk Installatie. Nieuwe tekst: "We ontleden een voorbeeldpagina van een installateur en benoemen precies waarom die als bron bruikbaar is."
- Lessoortlabels zijn Engels en kloppen niet meer: "Explain", "Build with me", "Watch me build", "Teardown" (`src/content/courses/index.ts:43-53`, O op `/app/courses/seo-geo-ai-search`). Alle lessen hebben nu dezelfde podiumvorm, dus "Leesles" naast "Explain" zegt niets. Voorstel: Uitleg, Voorbeeld uitgewerkt, Bouwles, Ontleding, Oefening, Eindproject, Snelle meting. Bij vijf lessen staat nog een `video` met `provider: "placeholder"` (o.a. `03-seo-geo-ai-search.ts:168`); die wordt in de scènevorm niet getoond, maar hoort uit de data.

### LMSA-10 Studieduur en niveau niet eenduidig (P2, quick win; C, O)

De introductie toont `hours` ("4–5 uur", "10–12 uur"), de cursuspagina rekent uit de lesminuten ("ongeveer 6 uur", "ongeveer 13 uur"). Daarnaast zijn de lesminuten niet getoetst tegen werkelijke tijd: een les van 20 momenten van gemiddeld 175 tekens kost bij 200 woorden per minuut rond de 4 tot 5 minuten leestijd plus bewegingen; de oefenlessen claimen 25 tot 60 minuten voor werk dat buiten het platform gebeurt (I, V). **Voorstel:** één bron (`hoursLabel`), en per oefenles twee tijden: "12 minuten in de les, 30 minuten met je eigen werk".

### LMSA-11 AI-geletterdheid: wat ontbreekt in 01 en 02 (P1, contentrework; C, R)

Telling in scènes en mdx van 01 en 02: "AI Act/AI-verordening" 0 keer, "auteursrecht" 0, "promptinjectie" 0, "deepfake" 0, "bias/vooroordeel" 3 keer. Werving staat wel als "niet doen" (01-M4), met "strengere wettelijke regels", zonder te zeggen welke.

Voor ondernemers die AI inzetten is de AI-verordening direct relevant: artikel 4 vraagt van aanbieders en gebruiksverantwoordelijken maatregelen voor voldoende AI-geletterdheid van hun personeel, en AI voor werving en selectie valt onder hoog risico (bijlage III, punt 4) (R: Verordening (EU) 2024/1689, https://eur-lex.europa.eu/eli/reg/2024/1689/oj).

**Voorstel.** Eén les in 01-M4, na *Gebruik hier geen AI voor*: "Wat de AI-verordening van jou vraagt", met drie momenten (artikel 4, hoog risico bij mensenbeslissingen, transparantie bij chatbots) en een controlevraag. In 02-M6 twee momenten over auteursrecht en vertrouwelijkheid van wat je in en uit een assistent haalt, en in 01 *AI-agents* één moment over promptinjectie: "Een agent die mail leest, kan instructies in die mail opvolgen. Geef hem daarom geen rechten om zelf te versturen." Laat de juridische teksten controleren door een jurist (V).

### LMSA-12 Metadata die vertrouwen moet geven, klopt niet (P2, technisch; C, O)

- `reviewedAt`, `updatedAt` en `publishedAt` staan voor alle drie de cursussen op 2026-10-01, `contentVersion: 1`, terwijl de lessen op 27 tot 29 november zijn herschreven (scène `ai-vier-lagen`: `reviewedAt: "2026-11-27"`, `version: 3`). De tekstles toont "Gecontroleerd 1 oktober 2026" (O).
- Lesbronnen: 2 van de 81 lessen hebben `sources` (GEO les 1 met zes primaire bronnen, contextvenster met één). Scènes hebben nergens `sources`. Juist cursus 01 en 02 bevatten claims over producten (geheugen, training, Copilot) die snel verouderen.
- Leerdoelen per les (`objectives`) ontbreken overal; de opening (`opening.learn`) vervult die rol, maar is niet gekoppeld aan quizvragen of credentials.

**Voorstel.** Per les `sources` en `reviewedAt` verplicht voor elke les met een productclaim (unit-test), en `objectives` gelijkzetten met `opening.learn` zodat quizvragen eraan gekoppeld kunnen worden (zie ook I-content-engineering).

### LMSA-13 Op de telefoon is de uitleg niet in beeld (P1, technisch en structureel ontwerp; O)

In drie lessen op 375 × 812 (*AI zonder jargon*, *Hoe werkt een AI-assistent*, *Wat is GEO*) begint de vertelkaart in elk gemeten moment pas op y ≈ 640 tot 700 en loopt ze door onder de onderrand. Tegelijk schuift de voorbeeld- of werkstukkaart als bladzijde van onderen over de onderste helft van het scherm. Wat zichtbaar blijft: stapnummers, titel, het object en de voorspel- of werkstukkaart (`img/lmsa-mobiel-moment-onder-voorbeeldkaart.jpg`). Aan het eind van een stap bedekt het werkstuk het object waar de stap over gaat (`img/lmsa-mobiel-werkstuk-bedekt-venster.jpg`). Een collega legde hetzelfde vast in `img/cx-a-mobiel-vertelkaart-onder-sheet.jpg`.

**Voorstel.** Op telefoon geldt één regel: tijdens momenten staat alleen de vertelkaart onder het model (vaste hoogte, met Verder binnen beeld) en is de voorbeeld- of werkstukkaart ingeklapt tot een knop "Voorbeeld" of "Werkstuk". De kaart opent pas op verzoek of na het laatste moment. Test: op 375 × 812 is de bovenrand van de vertelkaart en de knop Verder altijd binnen het scherm (e2e).

## 5. Per cursus en per module

### 5.1 Cursus 01 AI voor ondernemers

| Criterium | Oordeel |
|---|---|
| Eindniveau | Een ondernemer kan AI-soorten plaatsen, weet waarom een taalmodel verzint, kiest een tool op criteria en heeft een kansenlijst. Goed eindniveau voor "begrijpen en kiezen" (I). |
| Voorkennis | "Geen voorkennis nodig" klopt voor de scènelessen. Les 2 (tekst) is te technisch voor die belofte (tokens, embeddings, attention). |
| Leerdoelen | `youLearn` (vijf regels) dekt de modules. Geen leerdoelen per les; de opening noemt er drie. |
| Terugkerende concepten | Sterk: "patroon of feit", "wie merkt de fout als eerste", "taakvorm met tijd en frequentie", de niet-lijst. Ze komen in elke module terug en worden in module 5 gebruikt. |
| Moeilijkheidsopbouw | Logisch: wat AI is, landschap, modellen, waarde, eigen kansen. Module 3 *AI-zoekmachines* hoort meer bij module 2 (landschap) dan bij modelkeuze. |
| Begrip tegenover toepassing | Begrip goed uitgelegd; toepassing alleen als voorbeeld (LMSA-01). |
| Begripscontrole | 19 controlevragen in de les, 12 gescoorde quizvragen. Lessen 1, 5, 6, 11, 13, 14, 16, 20 en 21 zonder gescoorde quizvraag. |
| Praktische eindopbrengst | Kansenkaart: sterk idee, maar het platform levert hem niet op (LMSA-02, -03). |
| Eindopdracht tegenover leerdoelen | De opdracht toetst doel 4 en 5. Doel 1 tot 3 (uitleggen, onderscheiden, vergelijken) zitten er niet in; voeg aan de kansenkaart per kans de laag (regels, ML, generatief, agent) en het controlepunt toe. |

| Module | Afbakening en plek | Volledigheid en overlap | Voortbouwen |
|---|---|---|---|
| M1 Wat AI eigenlijk is | Goed afgebakend; les 1 en 2 overlappen (ML en generatieve AI twee keer), les 2 en 4 in een andere vorm | Geen AI-verordening, geen trainingsdata of auteursrecht | Les 3 en 4 leggen "patroon of feit" neer dat in M5 terugkomt |
| M2 Het nieuwe AI-landschap | Vijf lessen, helder | Agents: least privilege en human-in-the-loop goed; promptinjectie ontbreekt | Agents bouwt op les 1 (vier lagen) |
| M3 De belangrijkste modellen | Speelveld, AI-zoekmachines, criteria, keuze | *AI-zoekmachines* overlapt met 03-M1; prima als preview, maar noem 03 erbij | Kies-je-standaardtool gebruikt de criteria, goed |
| M4 Waar AI waarde oplevert | Vier functies plus "niet doen" | Tegenstrijdigheid prioriteren (LMSA-08) | De niet-lijst gaat mee naar M5 |
| M5 Vind je eerste use cases | Matrix, tien kansen, rangschikken, eindproject | Rangschikken en eindproject overlappen (beide: canvas, delen, quick win uitvoeren) | Sterk, maar zonder eigen invoer |

### 5.2 Cursus 02 Werken met ChatGPT, Claude & AI-assistenten

| Criterium | Oordeel |
|---|---|
| Eindniveau | Herbruikbare briefings, patroonkaarten, een ingerichte assistent met kwaliteitslijst en testverslag. Hoog praktisch eindniveau, als de leerling het buiten het platform doet (I). |
| Voorkennis | "Cursus 1 of vergelijkbaar". Les 1 legt taalmodel, contextvenster en hallucinatie opnieuw uit, wat voor instromers zonder 01 goed is. |
| Leerdoelen | Zes `youLearn`-regels, alle zes gedekt. |
| Terugkerende concepten | Contextvenster, de zes onderdelen, "snelle test: zou een nieuwe collega dit begrijpen", nulmeting met een losse prompt, testen in nieuwe gesprekken. |
| Moeilijkheidsopbouw | Goed: instructie, context, patronen, rondes, systeem, betrouwbaarheid. Betrouwbaarheid (M6) komt na het eindproject (M5): de kwaliteitslijst en controlestap uit M6 horen vóór het eindproject. |
| Begrip tegenover toepassing | Toepassing is het doel, maar zit buiten het platform. Geen enkele les vraagt de leerling een eigen briefing te typen. |
| Begripscontrole | 20 controlevragen, 12 gescoorde quizvragen. |
| Praktische eindopbrengst | Waardevol (een werkende assistent), niet zichtbaar in het platform. |
| Eindopdracht tegenover leerdoelen | Dekt doel 1 tot 5; doel 6 (betrouwbaarheid) komt pas na het eindproject. **Voorstel:** wissel M5 en M6, of zet het eindproject als laatste les na M6. |

| Module | Afbakening en plek | Volledigheid en overlap | Voortbouwen |
|---|---|---|---|
| M1 Goede instructies geven | Sterk; gratis les 1 en 2 zijn de beste eerste kennismaking van de drie cursussen | "Nieuw gesprek begint blanco" zonder geheugenfuncties (sectie 8) | Briefing wordt het werkstuk |
| M2 Context | Contextvenster, drie manieren, gestructureerde briefing | Overlap met M1 les 1 (venster, nieuw gesprek, rapport van tachtig pagina's: drie keer, plus quiz c2m2q2) | Bedrijfscontext gaat naar M5 |
| M3 Promptpatronen | Tien patronen in drie lessen plus bibliotheek | Compleet | Patroonkaarten naar M5 |
| M4 AI als sparringpartner | Rondes, doorvragen, lastig gesprek | Lastig gesprek: let op dat de rolinstructie geen herleidbare gegevens bevat (staat erin, goed) | Kwaliteitslijst groeit |
| M5 Projecten en assistenten | Systeem, bouwles, workflows, eindproject | Bouwles goed opgebouwd (nulmeting, test, regel, test) | Bundelt alles |
| M6 Betrouwbaarheid | Bronnen, gevoelige gegevens, menselijke controle | "Gratis" waar "consument" bedoeld is (sectie 8); auteursrecht ontbreekt | Komt te laat (zie boven) |

### 5.3 Cursus 03 SEO + GEO

| Criterium | Oordeel |
|---|---|
| Eindniveau | Een meetbaar vindbaarheidsplan met drie nulmetingen, benchmark, audit en dashboard. Ambitieus en realistisch voor "gevorderd" (I). |
| Voorkennis | "Cursus 1" en toegang tot analytics. Klopt; GA4-stappen gaan uit van basiskennis van verkenningen. |
| Leerdoelen | Acht `youLearn`-regels, alle gedekt. Sterk: telkens "wat zeker is, wat plausibel, wat hypothese". |
| Terugkerende concepten | Vermelding tegenover citatie, ondergrens ("minstens"), prompt set, x van 60, "zichtbaar en waar". Zeer consequent. |
| Moeilijkheidsopbouw | Logisch tot M8; M9 (bronwaardige content) herhaalt M3 en M4 (bewijs, directheid, citeerbaarheid). |
| Begrip tegenover toepassing | Veel meetwerk in eigen tools, telkens als voorbeeld uitgewerkt. Geen invoer op het platform. |
| Begripscontrole | 41 controlevragen, 21 gescoorde quizvragen; M10 heeft er één. |
| Praktische eindopbrengst | Zeer bruikbaar als de leerling het doet; vijf sjablonen onder Materiaal. |
| Eindopdracht tegenover leerdoelen | De SEO-nulmeting wordt nergens getraind (LMSA-03). |

| Module | Afbakening en plek | Volledigheid en overlap | Voortbouwen |
|---|---|---|---|
| M1 Zoeken verandert | Referentieles van hoog niveau, met bronnen | Overlapt bewust met 01-M3 | Basis voor alles |
| M2 SEO-fundamenten | Drie lessen | Mist de SEO-nulmeting in Search Console | Crawlbaarheid komt terug in M11 |
| M3 GEO | Entiteit, bewijs, citeerbaar, topical authority | Sterk | |
| M4 Schrijven voor mensen en AI | Antwoordblok, tabellen en FAQ, bouwles | Quizvraag c3m4q3 komt na de bouwles | |
| M5 Gestructureerde data | Wat, vier types, Person/Product | Course als "bijna elk bedrijf" en Product-definitie (sectie 8) | |
| M6 AI-verkeer meten | Zes lessen | Groot; overlapt met de quick win in M11 en het dashboard in het eindproject | Segment en dashboard gaan naar M11 |
| M7 AI-zichtbaarheid meten | Begrippen, prompt set, nulmeting, document | Sterk; de meetdiscipline (3 × 2 × 10 = 60) is een echte vaardigheid | |
| M8 Kanalen | Drie lessen | Goed | |
| M9 Content als bron | Drie lessen | Herhaalt M3/M4; samenvoegen met M4 of herschrijven als toepassingsmodule (eigen pagina ontleden) | |
| M10 Concurrenten | Drie lessen | Quiz met één gescoorde vraag | |
| M11 Audit en groeisysteem | Audit, plan, quick win, eindproject | Quick win staat te laat (LMSA-09) | Bundelt alles |

## 6. Per les: gestructureerde controle (diep bekeken)

Legenda: ++ sterk, + voldoende, ± matig, − zwak. "Helpt" is de toets: helpt dit de gebruiker AI beter te begrijpen, er verstandiger over te denken en er zelf iets waardevols mee te doen?

Kolommen: **Behoefte/doel** (is de leerbehoefte en het leerdoel helder), **Uitleg/casus**, **Visualisatie** (kloppen objecten en verbindingen, draagt het podium de uitleg), **Oefening/feedback**, **Zelf toepassen**, **Afronding**, **Helpt**. Browser: B = doorlopen op 1280 × 800 (alle momenten, controlevraag fout beantwoord, afronding geopend); M = ook op 375 × 812.

| Les | Behoefte/doel | Uitleg/casus | Visualisatie | Oefening/feedback | Zelf toepassen | Afronding | Helpt | Kernpunt |
|---|---|---|---|---|---|---|---|---|
| 01-1 AI zonder jargon (B, M) | ++ | ++ mailregel, fraudefilter, agent die de verkeerde dag plant | + vier lagen met pijlen en "Jij" als controle; "bouwt op de vorige" klopt niet voor regels → ML (F2) | ± sorteerkaart goed; drie voorspellingen komen ná het antwoord (LMSA-05) | ± weegzin is bruikbaar, maar "weegzin" is een eigen woord | + | ja | Voorspelling vóór uitleg zetten; overweging 12 AI-verordening noemen |
| 01-2 ML, generatieve AI en LLM's (tekstles) | + | ++ uurtarief-voorbeeld is sterk | n.v.t. (andere speler); labs zijn de visualisatie | + labs met directe reactie; "Controleer jezelf" met antwoorden eronder | + TryIt "patroon of feit" (buiten het platform) | ± oude finale | ja, voor wie doorzet | Te technisch voor gratis les 2 (embeddings, attention) |
| 01-3 Waarom AI geen database is (B) | ++ | ++ drie gereedschappen, één vraag | ++ database, zoekmachine, model, bron: helder | + controlevraag btw-tarief met goede uitleg | + feit- of vormvraag | + | ja | Unielijst novel foods (F8) |
| 01-4 Hallucinaties (tekstles) | ++ | ++ HR-memo met artikel 7:658a BW | n.v.t. | + PatternOrFactLab met bronnen; oefening met tegenstrijdige opdracht (LMSA-07) | ++ checklist voor verzenden | ± | ja | Omkeervraag en zekerheidsvraag bijstellen (LMSA-08) |
| 01-7 Reasoning-modellen (B) | ++ | ++ Mira's zes weken met voorwaarden | + standaard tegenover reasoning, tussenstappen als object | + feitvraag-check: "nadenken helpt niet bij een feit" is precies de misvatting | + collega-test | + | ja | Sterk; "een antwoord dat je kunt controleren" als kenmerk verdient één zin uitleg |
| 01-8 AI-agents (B) | ++ | ++ opvolgmail met verkeerd bedrag | + assistent, agent, CRM, mail, mens | + workflow of agent | ± least privilege genoemd, geen eigen afweging | + | ja | Promptinjectie ontbreekt (LMSA-11) |
| 01-9 AI, AGI en superintelligentie | ++ | ++ drie bakjes, drie beweringen van Sam | + bakjes als objecten | + "AGI-niveau"-mail | + beslissen op bakje één | + | ja | "Smalle AI" onjuist (F1) |
| 01-10 Het speelveld (B) | + | ++ model, product, kanaal; Studio Noord blijft in Workspace | + drie lagen; de vier makers als losse objecten | + benchmark-check | + bericht op de kaart zetten | + | ja | Productclaims zonder datum of bron (LMSA-12) |
| 01-11 AI-zoekmachines | ++ | ++ subsidievraag Van Dijk, oude fabrikantenblog | + route vraag, zoeken, bronnen, antwoord | + vormvraag-check | + gewoonte "open de bron" | + | ja | Geen quizvraag; overlap met 03-M1 benoemen |
| 01-13 Kies je eigen standaardtool (B) | + | ++ poortwachters, scores, proef | + volledige keten van kandidaten tot agenda | ± één controlevraag ("proef wint") | − de eigen keuze wordt nergens gemaakt (LMSA-01) | + quizverwijzing | deels | Oefening zonder oefening |
| 01-17 Gebruik hier geen AI voor (B) | ++ | ++ drie plekken, werving, excuus na lekkage | + | + klachten prioriteren | ± niet-lijst als voorbeeld | + | ja | Tegenstrijdig met "mail sorteren op urgentie" (LMSA-08); AI-verordening noemen |
| 01-19 Tien kansen (B) | ++ | ++ agenda van een coach, werk zonder agendablok | + agenda → taken → vorm → filters → kansen | + taakvorm-check | − eigen tien kansen worden nergens geschreven | + | deels | Grootste kans op een echte `define`-oefening |
| 01-20 Rangschikken en kiezen | + | + | + | + "meting valt tegen" | − | + | deels | Overlapt met het eindproject |
| 01-21 Eindproject kansenkaart (B) | + | + Mira's canvas | + | ± | − geen inlevering, geen rubric | ± | deels | LMSA-03 |
| 02-1 Hoe werkt een AI-assistent (B, M) | ++ | ++ offertemail Schildersbedrijf Bos, mét en zonder venster | ++ beste podium van de drie cursussen: je ziet het venster vollopen | ± geen controlevraag met keuze in deze les (alleen het rapportvoorbeeld) | + | + | ja | "Nieuw gesprek begint blanco" nuanceren (F3) |
| 02-2 Waarom context belangrijker is (B) | ++ | ++ nieuwe collega, fysiotherapeut | + trucje tegenover zes onderdelen | ++ keuze tussen drie versies (simulatie) en de snelle test | + | + | ja | "Context engineering" ruimer definiëren (F11) |
| 02-4 Bouw je eerste briefing (B) | ++ | + Mira's twijfelende cliënt | ± objecten grijs en onder het inzicht; het werkstuk vertelt de les (O) | ± één check | − geen veld voor de eigen briefing | + | deels | Werkstuk is Mira's (LMSA-02) |
| 02-5 Het contextvenster (B) | ++ | ++ wol uitgesloten op dag één | + venster met lagen, "lost in the middle" | + | + startbericht | + | ja | Feedback op fout antwoord te absoluut (F3) |
| 02-11 Bouw je patroonbibliotheek (B) | + | + Mira telt haar week | + | ± | − | + | deels | |
| 02-14 Een lastig gesprek oefenen (B) | ++ | ++ traject beëindigen | + | + "tegenspeler geeft meteen toe" | ± rolinstructie als voorbeeld | + | ja | Kandidaat voor `compose` (rolinstructie in vier delen) |
| 02-16 We bouwen een bedrijfsassistent (B) | ++ | ++ nulmeting, test, regel, test | ± twee voorspellingen, maar het moment ervoor toont de uitkomst al (standaardmail, garantie) | + | ± | + | ja | Sterke bouwles; voorspelling vóór het moment zetten |
| 02-18 Eindproject bedrijfsassistent (B) | + | + | + | ± | − geen inlevering | ± | deels | Komt vóór de module Betrouwbaarheid |
| 02-20 Gevoelige gegevens (B) | ++ | ++ klachtmail met ziekte en factuurnummer | + ladder | + dossier-check | + ladder van vier vragen | + | ja | "Gratis" moet "consument" zijn (F4) |
| 03-1 Wat is GEO (B, M) | ++ | ++ twee installateurs | + route met afvallende pagina's; kaarten met interactie | ++ drie checks, herschrijfkaart, voorspellingen | + | + | ja | Moment en kaart tellen 4 en 5 uitkomsten (O); vertelkaart over Website A/B (O) |
| 03-2 Answer engines | ++ | ++ weten of ophalen | + | + "één antwoord is geen meting" | + | + | ja | Parametrische kennis en RAG goed uitgelegd |
| 03-3 Zero-click (B) | ++ | ++ beller die ChatGPT noemt | + | + optellen of apart | + | + | ja | Vertelkaart over "Klant" en "Telefoon" in stap 5 (O) |
| 03-8 Bronkwaliteit en originele data (B) | ++ | ++ 38 van 40 tegenover "95%" | + | ++ check op misleidend cijfer | + | + | ja | Overlap met M9 |
| 03-11 Directe antwoordblokken (B) | ++ | + | + | + | + | + | ja | |
| 03-14 Wat gestructureerde data is | ++ | + plugin met nepsterren | + | + | + | + | ja | Auteur als rich result (F5) |
| 03-15 Organization, Article, Course, Breadcrumb (B) | + | + @id-koppeling helder | + crawler volgt het @id | + dienstenpagina als Article | + | + | ja | Course niet "bijna elk bedrijf" (F7) |
| 03-16 Person, Product en laten | ++ | ++ voorstel van een bureau | + | + coach met vanafprijs | + | + | ja | Product-definitie (F6) |
| 03-18 AI-verkeer in analytics (B) | ++ | ++ GA4-stappen, regex, 90 dagen | + definitie → segment → tabbladen → logboek | + "drie sessies in 28 dagen" | + (in GA4) | + | ja | Placeholder-video in data |
| 03-24 Tien commerciële vragen | ++ | ++ Mira's set | + | + "welke tien kies je" | − set wordt niet in het platform gemaakt | + | ja | Kandidaat voor `define` met download |
| 03-25 Nulmeting doen (B) | ++ | ++ 60 metingen, protocol | + | + tegenstrijdige antwoorden | − | + | ja | Echte meetvaardigheid |
| 03-29 Kanalencheck (B) | + | + | + | + | − | + | ja | |
| 03-30 Directheid, bewijs, expertise | + | + | + | + | ± | + | deels | Herhaalt M3 en M4 |
| 03-31 Waarom deze pagina wél bronwaardig is (B) | + | + | + | + | ± | + | ja | "Echte pagina" is verzonnen (LMSA-09) |
| 03-34 Een benchmark uitvoeren (B) | ++ | ++ zeven factoren, eigen kolom even streng | + | + | − | + | ja | |
| 03-38 Meet vandaag je eerste AI-verkeer | ++ | + | + | + "waarom minstens" | + 6 minuten | + | ja | Staat te laat (LMSA-09) |
| 03-39 Eindproject vindbaarheidsplan (B) | + | + | + | + overdrachtstest | − geen inlevering | ± | deels | SEO-nulmeting niet getraind; groeicijfers zonder "x van 60" (20% → 38%) |

## 7. Visual-first: is de primaire uitleg te volgen vanuit het podium?

**Norm:** de primaire uitleg is volledig te volgen vanuit de geanimeerde leerervaring, zonder heen en weer te kijken tussen podium, uitlegpaneel, voorbeeldkaart, tooltips en stappenbalk.

**Oordeel: gedeeltelijk.** Wie alleen de vertelkaart leest en naar het oplichtende object kijkt, kan elke les volgen; het uitlegpaneel ("Volledige uitleg") is niet nodig, en de stappen staan in de kop van het podium. Dat is een duidelijke verbetering ten opzichte van de vijf plekken die `visual-is-the-lesson.md` beschrijft. Maar de les wordt in de praktijk door **tekst** gedragen, niet door het beeld:

| Onderdeel | Wat ik zag (O) of in de code vond (C) | Gevolg |
|---|---|---|
| Opening | Rustige opening met "Waarom nu", "Wat je leert", "Wat je zelf doet", "Wat je meeneemt" en de link naar de cursusintroductie (O, alle doorlopen lessen). De zin "Zo werkt het: elk moment gaat na de leestijd vanzelf verder" staat onder in de opening. | Goed. "Wat je zelf doet" belooft in oefenlessen meer dan de les geeft (LMSA-01). |
| Stapkop | Soort, titel en lead boven het podium (O). | Goed: segmenting en signaling. |
| Vertelkaart | Op 1280 × 800 meestal rechtsboven (x ≈ 774 tot 1244), niet naast het object dat oplicht; in *AI zonder jargon* over de rand van het zijpaneel (O). In 3 van de 30 doorgelopen lessen bedekt hij objecten in beeld (wat-is-geo stap 8 en 9, zero-click stap 5, bedrijfsassistent) (O, meting op 25% van het objectvlak). | De spatial-contiguity-belofte "vertelkaart naast haar object" (`visual-is-the-lesson.md` §3) wordt op laptop niet gehaald. |
| Voorbeeldkaart | In 7 van de 8 stappen per les, meestal onder de vertelkaart; in 70% van de stappen grotendeels dezelfde inhoud (C). Op 800 px hoogte onderaan afgesneden (O). | Redundantie; de leerling leest hetzelfde twee keer of slaat de kaart over. |
| Werkstuk | Opent aan het eind van een stap naast het inzicht en bedekt dan objecten (O, `img/lmsa-oefening-werkstuk-van-mira.jpg`). | Derde tekstvlak; inhoud is van het voorbeeld. |
| Inzicht "Dit neem je mee" | Verschijnt onder het model, met Bekijk opnieuw en Volgende stap (O). Valt in 93 stappen letterlijk samen met de takeaway van de voorbeeldkaart (C). | Goede afsluiting van een stap; dubbel met de kaart. |
| Beweging en camera | Eén camerabeweging per stap, objecten dimmen en lichten op; geen haperingen, geen JavaScript-fouten in 30 lessen, geen horizontale scroll (O). | Goed. |
| Objecten en verbindingen | In de diep bekeken lessen kloppen objecten en pijlen met de uitleg (C, O). Uitzondering: "vier lagen die op elkaar bouwen" (F2) en de GEO-stap "Hoe meet je resultaat?", waar de uitkomsten (vermelding, bezoek, aanvraag) geen object zijn en alleen in tekst staan (O). | Het podium toont de route, de tekst de inhoud. |
| Controlevraag en gevolg | Keuze onderin het podium, het gevolg in het model (object kleurt rood of groen) (O). | Goed idee; te makkelijk door volgorde en twee opties (LMSA-04). |
| Afronding | "Les afgerond", Volgende les, de drie uitkomsten, notities, materiaal, "Verdieping: de uitleg als tekst", en bij de laatste les van een module de quiz (O). | Volledig, maar passief: geen vraag "wat doe jij hiermee deze week?". |
| Telefoon | Op 375 × 812 staat de vertelkaart in **alle** gemeten momenten (geheel of grotendeels) onder de onderrand van het scherm: 17 van 17 in *AI zonder jargon*, 23 van 23 in *Hoe werkt een AI-assistent*, alle gemeten momenten in *Wat is GEO* (O, bovenkant van de kaart op y ≈ 640 tot 700 bij een scherm van 812). Wat de leerling ziet: stapnummers, titel, het object en een voorbeeld- of werkstukkaart die als bladzijde van onderen omhoog komt en de onderste helft bedekt, soms ook het object waar het om gaat (O, `img/lmsa-mobiel-moment-onder-voorbeeldkaart.jpg`, `img/lmsa-mobiel-werkstuk-bedekt-venster.jpg`). Geen horizontale scroll, geen fouten. | De primaire uitleg is op de telefoon niet in beeld zonder eerst de kaart in te klappen of te scrollen. Dit is het zwaarste visual-first-probleem in mijn deel (P1). |

**Wat het beeld nu het best doet:** *Hoe werkt een AI-assistent* (het venster loopt vol en weer leeg), *Waarom AI geen database is* (drie gereedschappen naast elkaar), *Wat is GEO* (pagina's vallen af op de route), *AI-verkeer herkennen* (definitie → segment → tabbladen). Daar is het beeld zelf de uitleg.

**Waar het beeld decor is:** de oefen- en projectlessen (stappen 1 tot 5 als vakjes op een rij), de lessen over criteria en kaders (*Acht criteria*, *De complete GEO-audit*), waar de objecten labels van een lijst zijn. Daar volstaat de tekst ook zonder podium.

**Voorstel (structureel).** (1) Eén tekstvlak tegelijk (LMSA-06). (2) Vertelkaart op laptop echt naast het object, of het object naar de kaart toe laten schuiven. (3) Per les minstens één stap waarin het beeld iets laat zien wat tekst niet kan: een verandering van toestand (venster vol/leeg, pagina valt af, mail gaat weg). Voor lessen zonder zo'n verandering is een korte tekst met één schema beter dan een podium.

## 8. Factcheck van lescontent

F = feit, I = interpretatie, V = fictief voorbeeld, A = advies, D = definitie. De meeste claims zijn V (verzonnen bedrijven, bedragen, metingen) en worden ook zo gemarkeerd ("Geen echte cijfers", "voorbeeldcijfers"). Dat is goed. Hieronder alleen de uitspraken die onjuist, te stellig of verouderd zijn.

| # | Plaats | Tekst | Soort | Probleem | Bron | Verbeterde tekst | Prio |
|---|---|---|---|---|---|---|---|
| F1 | `scenes/lessons/ai-voor-ondernemers.ts:468` (AI, AGI en superintelligentie) | "Wat je vandaag kunt kopen, is smalle AI: sterk in afgebakende taken, zonder algemeen begrip van de wereld." | D/F | Taalmodellen zijn juist breed inzetbaar. De AI-verordening noemt ze "AI-model voor algemene doeleinden" met "een aanzienlijk algemeen karakter". "Smalle AI" is voor ChatGPT en Claude geen gangbare of juiste term. | Verordening (EU) 2024/1689, art. 3 punt 63 (https://eur-lex.europa.eu/eli/reg/2024/1689/oj; NL-tekst ook via https://artificialintelligenceact.eu/nl/article/3/) | "Wat je vandaag kunt kopen, zijn krachtige maar begrensde systemen. Taalmodellen zijn breed inzetbaar, in de AI-verordening heten ze 'AI-modellen voor algemene doeleinden', maar ze maken fouten die een mens niet zou maken en hebben geen betrouwbaar begrip van de wereld." | P1 |
| F2 | `scenes/ai-voor-ondernemers.ts:42` en opening (AI zonder jargon) | "Achter 'AI' zitten vier lagen … Elke laag bouwt op de vorige", met regels als laag 1 | I/D | Machine learning bouwt niet voort op regels; het is een alternatief. En systemen met regels die alleen door mensen zijn vastgesteld, vallen volgens de AI-verordening buiten het begrip AI-systeem. Een ondernemer die een leverancier "AI" ziet verkopen voor een mailregel, mag dat juist weten. | Verordening (EU) 2024/1689, overweging 12 ("systemen die gebaseerd zijn op regels die uitsluitend door natuurlijke personen zijn vastgesteld"), https://artificialintelligenceact.eu/nl/recital/12/ | Stap 2, extra moment: "Let op: de Europese AI-verordening rekent zulke regels niet tot AI. Noemt een leverancier een mailregel 'AI', vraag dan door." En "vier lagen, van oud naar nieuw" in plaats van "die op elkaar bouwen". | P2 |
| F3 | `scenes/lessons/ai-assistenten.ts:562-564, 666`; `scenes/ai-assistent.ts:256`; quiz c2m2q1 | "Een nieuw gesprek begint blanco." Fout antwoord "De hoofdlijnen van gisteren": "Wat je gisteren hebt uitgelegd, staat niet in het venster van vandaag; het model begint zonder jou te kennen." | F | Verouderd voor ChatGPT: met "Reference chat history" en opgeslagen herinneringen gebruikt ChatGPT informatie uit eerdere gesprekken. Het voorbehoud "tenzij de tool het bewaart" staat er, maar de feedback op het foute antwoord is absoluut. | OpenAI Help Center, Memory FAQ, https://help.openai.com/en/articles/8590148-memory-faq | Feedback: "Het gesprek van gisteren staat niet vanzelf in het venster. Sommige assistenten, zoals ChatGPT met geheugen aan, nemen wel hoofdlijnen mee, maar je weet niet welke. Vaste bedrijfscontext zet je daarom bewust in een document of project." | P1 |
| F4 | `scenes/lessons/ai-assistenten.ts:2884, 2890`; quiz c2m6q1; m3q2 in 01 | "Gratis consumentenaccounts kunnen je input gebruiken voor training … Zakelijke abonnementen meestal wel [een verwerkersovereenkomst]." | F | Het onderscheid is consument tegenover zakelijk, niet gratis tegenover betaald. Bij OpenAI kan content van Free, Plus en Pro voor training worden gebruikt (uit te zetten); zakelijke producten standaard niet. Een leerling met een betaald Plus-account denkt nu veilig te zitten. | OpenAI, How your data is used to improve model performance, https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/ | "Consumentenaccounts, ook betaalde zoals Plus of Pro, kunnen je input gebruiken voor training, tenzij je dat uitzet, en bieden geen verwerkersovereenkomst. Zakelijke abonnementen en de API trainen standaard niet op je gegevens." | P1 |
| F5 | `scenes/seo-geo.ts:600` (Wat gestructureerde data is) | Rich result "met broodkruimels … En de auteur: Door Jeroen de Vries, installateur" | F | Google noemt voor Article-markup betere titel, afbeeldingen en datum; de auteursnaam is geen rich result in de gewone resultaten. | Google Search Central, Article structured data, https://developers.google.com/search/docs/appearance/structured-data/article | "Rijk: dezelfde titel, met broodkruimels: Home › Blog › Warmtepompen, en de datum." Auteur noemen als: "De auteur in de markup helpt Google te begrijpen wie de tekst schreef; je ziet hem niet terug in het resultaat." | P2 |
| F6 | `scenes/lessons/seo-geo-a.ts:2409-2426`; samenvatting `:2306` | "Product beschrijft iets met een prijs, een beschikbaarheid … De meeste diensten zijn geen Product." | D | Volgens schema.org is Product "Any offered product or service", met een knipbeurt als voorbeeld. De regel is Googles eis voor productweergaven, niet de definitie. | https://schema.org/Product | "Voor schema.org kan ook een dienst een Product zijn. Maar Google toont productinformatie alleen als prijs of beoordeling ook zichtbaar op de pagina staat. Voor maatwerk zonder vaste prijs past Service beter." | P2 |
| F7 | `scenes/visual-first-standard.ts:246-252`; mdx organization-article-course-en-breadcrumb regel 3 | "De vier schema-types die bijna elk bedrijf nodig heeft" (Organization, Article, Course, BreadcrumbList) | I/F | Course is voor de meeste bedrijven niet relevant, en Google stopte in 2025 met de Course Info-weergave in de zoekresultaten. | Google Search Central Blog, 12 juni 2025, https://developers.google.com/search/blog/2025/06/simplifying-search-results | "Drie types die bijna elk bedrijf kan gebruiken (Organization, Article, BreadcrumbList), en Course voor wie cursussen aanbiedt. Google toont voor Course sinds 2025 geen aparte cursusinformatie meer; de markup beschrijft je aanbod nog wel." | P2 |
| F8 | `scenes/visual-first-standard.ts:33, 177` (Waarom AI geen database is) | "de openbare lijst van de toezichthouder" voor toegelaten nieuwe voedingsmiddelen | F | De lijst van toegelaten novel foods is de Unielijst van de Europese Commissie (Uitvoeringsverordening (EU) 2017/2470); de NVWA houdt toezicht, maar beheert de lijst niet. | EUR-Lex, Uitvoeringsverordening (EU) 2017/2470 | "de Unielijst van nieuwe voedingsmiddelen van de Europese Commissie" (sub van het object: "de officiële Europese lijst") | P3 |
| F9 | mdx hallucinaties, regel 45 en 47 | "Hoe zeker ben je? … twijfel is wél een waarschuwing" en "Krijg je een wezenlijk ander antwoord, dan verzint het model." | A/F | Wat een model over de eigen zekerheid zegt, is geen betrouwbaar signaal; verschillende antwoorden wijzen op onzekerheid, niet per se op verzinnen. Tegenstrijdig met quiz c2m6q2. | I; zie LMSA-08 | Zie LMSA-08. | P2 |
| F10 | mdx machine-learning regel 15 | "Generatieve AI is wat er gebeurt als je die methode omdraait … Het systeem gebruikt dezelfde patronen" | D | Een herkenningsmodel wordt niet "omgedraaid"; generatieve modellen worden apart getraind om nieuwe voorbeelden te maken. | I (vakliteratuur over generatieve tegenover discriminatieve modellen) | "Generatieve AI gebruikt ook machine learning, maar leert niet alleen herkennen. Het leert hoe de voorbeelden in elkaar zitten, zodat het nieuwe voorbeelden kan maken die erop lijken." | P3 |
| F11 | `scenes/trucje-of-briefing.ts:99` | "In het vak heet het werk aan die briefing context engineering." | D/I | Context engineering gaat in het vak vooral over de hele context van een AI-systeem of agent (instructies, opgehaalde documenten, geheugen, tools), niet alleen over een handgeschreven briefing. | I | "Het bewust samenstellen van alles wat in het venster komt, heet in het vak context engineering. Een goede briefing is daar het begin van." | P3 |
| F12 | quiz c2m1q1 (`02-ai-assistenten.ts:38`) | "Welk onderdeel van een briefing wordt het vaakst vergeten, met de grootste kwaliteitsdaling als gevolg?" | F | Gepresenteerd als vaststaand feit, zonder bron of meting. | geen bron gevonden | "Welk onderdeel helpt het model het meest om jouw stijl en jouw feiten te gebruiken in plaats van een gemiddelde?" | P3 |

Gecontroleerd en juist bevonden (selectie): btw zonnepanelen 0% sinds 2023, algemeen tarief 21% sinds 1 oktober 2012, fiscale bewaarplicht 7 jaar (10 jaar voor onroerende zaken), KOR-grens € 20.000, AVG sinds 25 mei 2018 (`src/lab/pattern-or-fact.ts`); AVG artikel 35 is de DPIA en artikel 28 de verwerker (mdx hallucinaties); FAQ- en HowTo-weergaven beperkt of gestopt; Googles regel tegen eigen reviews als `aggregateRating` (self-serving); "AI Overviews gebruikt dezelfde index"; geen apart AI-bestand nodig voor AI-functies in Search (bronnen al in GEO les 1); werving als hoogrisicotoepassing (bijlage III AI-verordening). Productclaims die snel verouderen (Copilot met "onder meer" OpenAI-modellen, Gemini in Workspace, projecten en Gems) zijn nu juist, maar hebben geen datum of bron in de les (LMSA-12).

## 9. Aanbevelingen, op prioriteit

| Prio | Aanbeveling | Soort | Bevinding | Succescontrole |
|---|---|---|---|---|
| P1 | Voorspelling vóór het antwoord in *AI zonder jargon* (drie stappen) | quick win | LMSA-05 | In e2e: voorspelkaart zichtbaar voordat een moment het antwoord noemt |
| P1 | Feitcorrecties F1, F3, F4 | contentrework | sectie 8 | Herziene tekst met bron in `sources` |
| P1 | Eén `practice` per exercise- en projectles, te beginnen met de vier van 01-M5 en 01-M3 | structureel ontwerp | LMSA-01 | Aandeel lessen met eigen invoer; voltooiing van de oefening in analytics (alleen of een veld bruikbaar was, geen tekst) |
| P1 | Werkstuk als "Voorbeeld" benoemen en "Jouw versie" toevoegen, met kopiëren en downloaden | structureel ontwerp | LMSA-02 | Downloads per les; gebruikerstest: kan de leerling na 01 een eigen kansenkaart laten zien (V) |
| P1 | Eén tekstkaart per moment; voorbeeldkaart alleen als hij iets toevoegt; unit-test op overlap | structureel ontwerp | LMSA-06 | Overlapmeting onder 20% van de stappen |
| P1 | Telefoon: vertelkaart en Verder altijd in beeld, voorbeeld en werkstuk ingeklapt tijdens momenten | technisch | LMSA-13 | e2e op 375 × 812 |
| P1 | Modulequiz naar vier tot zes scenariovragen, uitleg na inleveren, varianten bij herkansing | contentrework | LMSA-04 | Elke les één gescoorde vraag; slagingspercentage eerste poging tussen 60 en 85% (V) |
| P1 | Credential `assessed` alleen kennisdoelen als `skills`; eindproject met zelfbeoordelingsrubric | strategisch | LMSA-03 | Credentialtekst en eindprojectles |
| P1 | Les "Wat de AI-verordening van jou vraagt" in 01-M4; momenten over auteursrecht (02-M6) en promptinjectie (01 agents) | contentrework | LMSA-11 | Juridische review (V) |
| P2 | Tekstlessen 01-L2 en 01-L4 naar scènevorm, labs als exhibit; opdrachtzin hallucinatie-oefening | contentrework | LMSA-07 | Eén speler in de hele cursus |
| P2 | Tegenstrijdigheden oplossen | contentrework | LMSA-08 | |
| P2 | Verwijzingen, quick win naar 03-M1, lessoortlabels in het Nederlands, placeholder-video's uit de data | quick win | LMSA-09 | |
| P2 | Eén studieduur, plus "in de les / met je eigen werk" | quick win | LMSA-10 | |
| P2 | 02: Betrouwbaarheid vóór het eindproject; 03: M9 samenvoegen met M4, SEO-nulmeting in M2 | structureel ontwerp | 5.2, 5.3 | |
| P2 | Feitcorrecties F2, F5, F6, F7, F9 | contentrework | sectie 8 | |
| P2 | `reviewedAt`, `sources` en `objectives` per les vullen en tonen | technisch | LMSA-12 | Unit-test |
| P3 | F8, F10, F11, F12 | contentrework | sectie 8 | |

## 10. Voorgestelde scores (alleen cursussen 01 tot en met 03)

| Onderdeel beoordelingsmodel | Score | Onderbouwing |
|---|---|---|
| 4 Contentkwaliteit (lescontent) | 7,5 | Concrete, herkenbare casussen, eerlijk over onzekerheid, consequente begrippen (patroon of feit, vermelding tegenover citatie, ondergrens). Min: redundantie tussen moment, kaart en werkstuk; overlap 02-M1/M2 en 03-M3/M4/M9; gaten in AI-verordening, auteursrecht en promptinjectie. |
| 5 Feitelijke betrouwbaarheid (lescontent) | 7 | Geen grove fouten en goede bronnen in de GEO-referentieles; wel twaalf onjuiste of te stellige formuleringen (sectie 8), waarvan drie P1 (smalle AI, geheugen, gratis tegenover consument), en vrijwel geen `sources` of actuele `reviewedAt` per les. |
| 8 Visuele en interactieve UX | 6 | Rustige opening, segmenting en signaling goed, stabiel in 30 doorgelopen lessen zonder fouten. Maar twee of drie tekstkaarten tegelijk, vertelkaart niet naast haar object op laptop, voorbeeldkaart afgesneden, voorspelling na het antwoord, en twee lessen in een andere speler. |
| 9 Learning experience | 5,5 | Sterke didactische opbouw per les (probleem, idee, techniek, voorbeeld, check, samenvatting) en goede feedbackteksten. Maar de leerling oefent niet in het product, de controlevraag is te raden (eerste optie juist in 79 van 80), de quiz dekt de helft van de lessen, en het eindproject heeft geen inlevering of feedback. |
| 11 Praktische leerwaarde | 6 | De instructies voor eigen werk zijn concreet en direct bruikbaar (briefing, prompt set, GA4-segment, nulmeting van 60). Het platform helpt de leerling alleen niet om ze ook echt te maken: geen eigen werkstuk, geen opslag, geen terugkoppeling. Wie doorzet buiten het platform, haalt veel waarde; wie alleen de lessen doorklikt, heeft een certificaat zonder eigen product. |

## 11. Wat ik niet kon testen

- **Echte leerlingen.** Geen gebruikerstest; alle uitspraken over begrip, motivatie en tijd zijn expertoordeel (V). Een test met vijf tot zes ondernemers volgens `walkthrough-usability-test.md` blijft nodig, met als extra taak: "laat na cursus 01 je eigen kansenkaart zien".
- **Werkelijke leestijd.** Mijn script klikte Verder zodra dat kon; de doorlooptijd (1 tot 2,5 minuut per les) zegt niets over echte verwerkingstijd. Of de automatische voortgang ("elk moment gaat na de leestijd vanzelf verder") bij momenten van meer dan 200 tekens te snel gaat, heb ik niet gemeten.
- **Gratis account en betaalmuur.** Alles via `/demo` (alles open, voortgang 21/21 in 01). De gratis-ervaring (welke lessen open zijn, het slot na les 2) en het bewaren van voortgang heb ik niet doorlopen.
- **Cursus afronden en certificaat.** In de demo stond cursus 01 al op 21/21. Het uitreiken van "Cursus afgerond" en "Kennis getoetst" heb ik niet zien gebeuren; ik heb één modulequiz gedaan (01-M1, 2 van 3, niet gehaald) en geen herkansing tot "gehaald".
- **Schermlezer en toetsenbord.** Niet getest in deze opdracht (zie het toegankelijkheidsdeel van de audit).
- **Live site.** Alleen de lokale productiebuild op poort 3211 gebruikt, niet https://human-ahead.vercel.app.
- **Inhoud niet diep gelezen.** 43 van de 81 lessen alleen automatisch geïnventariseerd en op opening en staptitels doorgelezen (bijlage A zonder sterretje). Factcheck geldt voor de diep gelezen lessen en voor de quizvragen (vraag, opties en uitleg) van alle 22 modules.
- **Werkboom in beweging.** Tijdens de audit stonden er niet-gecommitte wijzigingen in `CanvasStage.tsx`, `SceneView.tsx`, `WorkCard.tsx` en drie e2e-tests (niet van mij). Regelnummers in deze bestanden verwijzen naar de werkboom van 30 november rond 20.00 uur; de browserwaarnemingen gelden voor de productiebuild die op poort 3211 draaide.
- **Juridische inhoud.** De voorgestelde teksten over de AI-verordening en gegevens moeten door een jurist worden nagelezen; EUR-Lex weigerde geautomatiseerd ophalen, de tekst is gelezen via artificialintelligenceact.eu.

## Bijlage A. Automatische inventaris van alle 81 lessen

Sterretje (*) = inhoud diep gelezen. "Controlevraag" = `choice` met een juist antwoord in de les. "Oefening op podium" = `practice`. "Quizvragen module" = alle vragen van de modulequiz, inclusief reflectie.

| C | # | M | Les (slug) | Soort | Min | Gratis | Stappen | Momenten | Controlevraag | Oefening op podium | Werkstuk (versies) | MDX woorden | Leerdoelen (objectives) | Bronnen les | Quizvragen module |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | 1 | 1 | ai-zonder-jargon * | read | 12 | ja | 7 | 17 | 1 | nee | 6 | 895 | 0 | 0 | 4 |
| 01 | 2 | 1 | machine-learning-generatieve-ai-en-llms * | read | 14 | ja | tekstles | 0 | 0 | nee | 0 | 983 | 0 | 0 | 4 |
| 01 | 3 | 1 | waarom-ai-geen-database-of-zoekmachine-is * | read | 12 |  | 8 | 21 | 1 | nee | 6 | 889 | 0 | 0 | 4 |
| 01 | 4 | 1 | hallucinaties-waarschijnlijkheid-en-betrouwbaarheid * | exercise | 20 |  | tekstles | 0 | 0 | nee | 0 | 1058 | 0 | 0 | 4 |
| 01 | 5 | 2 | chatbots-en-ai-assistants | read | 10 |  | 8 | 20 | 1 | nee | 6 | 963 | 0 | 0 | 3 |
| 01 | 6 | 2 | multimodale-ai | read | 10 |  | 7 | 20 | 1 | nee | 5 | 1001 | 0 | 0 | 3 |
| 01 | 7 | 2 | reasoning-modellen * | read | 12 |  | 8 | 20 | 1 | nee | 6 | 923 | 0 | 0 | 3 |
| 01 | 8 | 2 | ai-agents * | explain | 14 |  | 5 | 13 | 1 | nee | 4 | 766 | 0 | 0 | 3 |
| 01 | 9 | 2 | ai-agi-en-superintelligence * | read | 12 |  | 8 | 20 | 1 | nee | 6 | 1032 | 0 | 0 | 3 |
| 01 | 10 | 3 | het-speelveld-openai-anthropic-google-en-open-modellen * | read | 14 |  | 8 | 20 | 1 | nee | 6 | 902 | 0 | 0 | 3 |
| 01 | 11 | 3 | search-first-ai-producten * | read | 10 |  | 8 | 20 | 1 | nee | 6 | 1037 | 0 | 0 | 3 |
| 01 | 12 | 3 | acht-criteria-om-een-model-te-kiezen | explain | 15 |  | 6 | 16 | 1 | nee | 5 | 976 | 0 | 0 | 3 |
| 01 | 13 | 3 | kies-je-eigen-standaardtool * | exercise | 25 |  | 8 | 20 | 1 | nee | 7 | 894 | 0 | 0 | 3 |
| 01 | 14 | 4 | marketing-sales-en-service | read | 14 |  | 6 | 14 | 1 | nee | 5 | 1141 | 0 | 0 | 3 |
| 01 | 15 | 4 | operations-administratie-en-research | read | 14 |  | 8 | 20 | 1 | nee | 7 | 1170 | 0 | 0 | 3 |
| 01 | 16 | 4 | content-software-en-kenniswerk | read | 14 |  | 8 | 19 | 1 | nee | 5 | 1414 | 0 | 0 | 3 |
| 01 | 17 | 4 | gebruik-hier-geen-ai-voor * | read | 10 |  | 8 | 18 | 1 | nee | 6 | 796 | 0 | 0 | 3 |
| 01 | 18 | 5 | de-impact-inspanning-matrix | explain | 12 |  | 6 | 16 | 1 | nee | 5 | 1072 | 0 | 0 | 3 |
| 01 | 19 | 5 | tien-kansen-voor-je-bedrijf * | exercise | 35 |  | 8 | 19 | 1 | nee | 7 | 1075 | 0 | 0 | 3 |
| 01 | 20 | 5 | rangschikken-en-kiezen * | exercise | 25 |  | 8 | 18 | 1 | nee | 6 | 1246 | 0 | 0 | 3 |
| 01 | 21 | 5 | eindproject-mijn-ai-opportunity-map * | project | 40 |  | 8 | 17 | 1 | nee | 7 | 1543 | 0 | 0 | 3 |
| 02 | 1 | 1 | hoe-werkt-een-ai-assistent * | explain | 10 | ja | 8 | 23 | 0 | nee | 6 | 432 | 0 | 0 | 3 |
| 02 | 2 | 1 | waarom-context-belangrijker-is-dan-de-perfecte-prompt * | read | 12 | ja | 8 | 20 | 2 | nee | 5 | 875 | 0 | 0 | 3 |
| 02 | 3 | 1 | de-zes-onderdelen-van-een-briefing | explain | 15 |  | 8 | 19 | 1 | nee | 7 | 1327 | 0 | 0 | 3 |
| 02 | 4 | 1 | bouw-je-eerste-briefing * | exercise | 25 |  | 8 | 18 | 1 | nee | 6 | 984 | 0 | 0 | 3 |
| 02 | 5 | 2 | het-contextvenster-uitgelegd * | read | 12 |  | 8 | 19 | 1 | nee | 5 | 1020 | 0 | 1 | 3 |
| 02 | 6 | 2 | bijlagen-projectkennis-en-gespreksstatus | explain | 14 |  | 6 | 18 | 1 | nee | 5 | 981 | 0 | 0 | 3 |
| 02 | 7 | 2 | een-gestructureerde-briefing-schrijven | exercise | 25 |  | 8 | 18 | 1 | nee | 7 | 1044 | 0 | 0 | 3 |
| 02 | 8 | 3 | herschrijven-samenvatten-en-analyseren | explain | 16 |  | 6 | 17 | 1 | nee | 5 | 1198 | 0 | 0 | 3 |
| 02 | 9 | 3 | vergelijken-genereren-en-bekritiseren | explain | 16 |  | 8 | 19 | 1 | nee | 7 | 1195 | 0 | 0 | 3 |
| 02 | 10 | 3 | extraheren-transformeren-classificeren-en-plannen | explain | 16 |  | 8 | 17 | 1 | nee | 6 | 1332 | 0 | 0 | 3 |
| 02 | 11 | 3 | bouw-je-patroonbibliotheek * | exercise | 30 |  | 8 | 18 | 1 | nee | 5 | 881 | 0 | 0 | 3 |
| 02 | 12 | 4 | concept-kritiek-verbeteren-controleren | explain | 14 |  | 6 | 16 | 1 | nee | 5 | 1005 | 0 | 0 | 3 |
| 02 | 13 | 4 | doorvragen-dat-werkt | read | 10 |  | 7 | 17 | 1 | nee | 6 | 1014 | 0 | 0 | 3 |
| 02 | 14 | 4 | een-lastig-gesprek-oefenen * | exercise | 25 |  | 8 | 19 | 1 | nee | 6 | 1142 | 0 | 0 | 3 |
| 02 | 15 | 5 | van-chat-naar-systeem | explain | 12 |  | 6 | 16 | 1 | nee | 5 | 1112 | 0 | 0 | 3 |
| 02 | 16 | 5 | we-bouwen-een-bedrijfsassistent * | watch-me-build | 28 |  | 9 | 20 | 1 | nee | 7 | 1217 | 0 | 0 | 3 |
| 02 | 17 | 5 | vijf-standaardworkflows | exercise | 35 |  | 8 | 17 | 1 | nee | 6 | 1108 | 0 | 0 | 3 |
| 02 | 18 | 5 | eindproject-mijn-bedrijfs-ai-assistent * | project | 45 |  | 8 | 18 | 1 | nee | 7 | 1111 | 0 | 0 | 3 |
| 02 | 19 | 6 | bronnen-onzekerheid-en-citaties | read | 14 |  | 8 | 18 | 1 | nee | 7 | 1101 | 0 | 0 | 3 |
| 02 | 20 | 6 | gevoelige-gegevens * | read | 14 |  | 8 | 17 | 1 | nee | 6 | 1141 | 0 | 0 | 3 |
| 02 | 21 | 6 | menselijke-controle-inbouwen | explain | 12 |  | 6 | 18 | 1 | nee | 5 | 1046 | 0 | 0 | 3 |
| 03 | 1 | 1 | wat-is-geo-en-wat-verandert-er-werkelijk * | read | 20 | ja | 11 | 27 | 3 | nee | 7 | 1219 | 0 | 6 | 3 |
| 03 | 2 | 1 | answer-engines-ai-overviews-en-llm-antwoorden * | explain | 14 |  | 6 | 17 | 1 | nee | 5 | 933 | 0 | 0 | 3 |
| 03 | 3 | 1 | zero-click-en-citatiegedrag * | read | 12 |  | 8 | 23 | 1 | nee | 6 | 1074 | 0 | 0 | 3 |
| 03 | 4 | 2 | zoekintentie-en-informatiearchitectuur | read | 14 |  | 8 | 23 | 1 | nee | 5 | 948 | 0 | 0 | 3 |
| 03 | 5 | 2 | crawlbaarheid-interne-links-en-paginakwaliteit | explain | 16 |  | 6 | 19 | 1 | nee | 5 | 1301 | 0 | 0 | 3 |
| 03 | 6 | 2 | autoriteit-en-prestaties | read | 12 |  | 8 | 22 | 1 | nee | 6 | 1136 | 0 | 0 | 3 |
| 03 | 7 | 3 | entiteitshelderheid-en-antwoordbaarheid | explain | 16 |  | 6 | 16 | 1 | nee | 5 | 1186 | 0 | 0 | 3 |
| 03 | 8 | 3 | bronkwaliteit-bewijs-en-originele-data * | read | 14 |  | 8 | 21 | 1 | nee | 6 | 1069 | 0 | 0 | 3 |
| 03 | 9 | 3 | citeerbare-uitspraken-merkconsistentie-en-versheid | read | 14 |  | 8 | 22 | 1 | nee | 7 | 1154 | 0 | 0 | 3 |
| 03 | 10 | 3 | topic-authority-opbouwen | explain | 14 |  | 8 | 22 | 1 | nee | 4 | 1107 | 0 | 0 | 3 |
| 03 | 11 | 4 | directe-antwoordblokken-en-definities | explain | 14 |  | 6 | 17 | 1 | nee | 4 | 1305 | 0 | 0 | 3 |
| 03 | 12 | 4 | vergelijkingstabellen-faqs-en-semantische-structuur | read | 14 |  | 8 | 21 | 1 | nee | 6 | 1355 | 0 | 0 | 3 |
| 03 | 13 | 4 | van-gemiddelde-dienstenpagina-naar-sterke-bronpagina | build-with-me | 32 |  | 8 | 21 | 1 | nee | 7 | 1259 | 0 | 0 | 3 |
| 03 | 14 | 5 | wat-gestructureerde-data-is-en-waarom-het-helpt * | explain | 14 |  | 6 | 15 | 1 | nee | 4 | 1248 | 0 | 0 | 3 |
| 03 | 15 | 5 | organization-article-course-en-breadcrumb * | read | 16 |  | 7 | 19 | 1 | nee | 5 | 1163 | 0 | 0 | 3 |
| 03 | 16 | 5 | person-product-en-wanneer-je-het-laat * | read | 10 |  | 8 | 22 | 1 | nee | 7 | 1269 | 0 | 0 | 3 |
| 03 | 17 | 6 | waar-komt-ai-verkeer-vandaan | explain | 12 |  | 5 | 13 | 1 | nee | 4 | 908 | 0 | 0 | 3 |
| 03 | 18 | 6 | ai-verkeer-herkennen-in-analytics * | watch-me-build | 22 |  | 8 | 20 | 1 | nee | 6 | 959 | 0 | 0 | 3 |
| 03 | 19 | 6 | landingspaginas-uit-ai-assistenten | read | 12 |  | 8 | 22 | 1 | nee | 5 | 849 | 0 | 0 | 3 |
| 03 | 20 | 6 | van-ai-bezoek-naar-conversie | exercise | 25 |  | 8 | 21 | 1 | nee | 6 | 808 | 0 | 0 | 3 |
| 03 | 21 | 6 | waarom-je-niet-alles-kunt-meten | read | 10 |  | 8 | 20 | 1 | nee | 7 | 902 | 0 | 0 | 3 |
| 03 | 22 | 6 | maak-je-eigen-ai-traffic-dashboard | exercise | 30 |  | 8 | 20 | 1 | nee | 7 | 858 | 0 | 0 | 3 |
| 03 | 23 | 7 | verkeer-vermelding-citatie-zichtbaarheid-conversie | explain | 14 |  | 5 | 13 | 1 | nee | 4 | 1074 | 0 | 0 | 3 |
| 03 | 24 | 7 | tien-commerciele-vragen-formuleren * | exercise | 30 |  | 8 | 21 | 1 | nee | 7 | 928 | 0 | 0 | 3 |
| 03 | 25 | 7 | een-nulmeting-doen-en-vastleggen * | exercise | 35 |  | 8 | 23 | 1 | nee | 7 | 985 | 0 | 0 | 3 |
| 03 | 26 | 7 | mijn-ai-visibility-baseline | project | 30 |  | 8 | 20 | 1 | nee | 6 | 989 | 0 | 0 | 3 |
| 03 | 27 | 8 | ai-leert-niet-alleen-van-je-website | explain | 12 |  | 5 | 13 | 1 | nee | 4 | 1017 | 0 | 0 | 3 |
| 03 | 28 | 8 | per-kanaal-wat-consistent-moet-zijn | read | 16 |  | 8 | 21 | 1 | nee | 7 | 1048 | 0 | 0 | 3 |
| 03 | 29 | 8 | ai-presence-audit | exercise | 40 |  | 8 | 21 | 1 | nee | 6 | 875 | 0 | 0 | 3 |
| 03 | 30 | 9 | directheid-bewijs-expertise-en-originele-bijdrage * | explain | 16 |  | 6 | 14 | 1 | nee | 5 | 1111 | 0 | 0 | 3 |
| 03 | 31 | 9 | waarom-deze-pagina-wel-bronwaardig-is * | teardown | 14 |  | 8 | 21 | 1 | nee | 6 | 1013 | 0 | 0 | 3 |
| 03 | 32 | 9 | onderhoud-en-citaties-naar-anderen | read | 10 |  | 8 | 20 | 1 | nee | 5 | 1071 | 0 | 0 | 3 |
| 03 | 33 | 10 | waarom-verschijnt-concurrent-x-wel | explain | 14 |  | 5 | 14 | 1 | nee | 4 | 1331 | 0 | 0 | 2 |
| 03 | 34 | 10 | een-benchmark-uitvoeren * | exercise | 40 |  | 8 | 19 | 1 | nee | 7 | 1018 | 0 | 0 | 2 |
| 03 | 35 | 10 | wat-je-niet-kunt-weten | read | 8 |  | 8 | 20 | 1 | nee | 7 | 999 | 0 | 0 | 2 |
| 03 | 36 | 11 | de-complete-geo-audit | explain | 18 |  | 6 | 14 | 1 | nee | 5 | 1226 | 0 | 0 | 3 |
| 03 | 37 | 11 | van-audit-naar-actieplan | exercise | 30 |  | 8 | 18 | 1 | nee | 7 | 948 | 0 | 0 | 3 |
| 03 | 38 | 11 | meet-vandaag-je-eerste-ai-referral-traffic * | quick-win | 6 |  | 7 | 15 | 1 | nee | 5 | 608 | 0 | 0 | 3 |
| 03 | 39 | 11 | eindproject-ai-search-growth-system * | project | 60 |  | 8 | 19 | 1 | nee | 7 | 1256 | 0 | 0 | 3 |

## Bijlage B. Bronnen

- Verordening (EU) 2024/1689 (AI-verordening): https://eur-lex.europa.eu/eli/reg/2024/1689/oj ; Nederlandse tekst per artikel en overweging: https://artificialintelligenceact.eu/nl/recital/12/ en https://artificialintelligenceact.eu/nl/article/3/ (EUR-Lex weigerde geautomatiseerd ophalen; de tekst is gelezen via deze weergave en moet bij publicatie tegen EUR-Lex worden gelegd).
- OpenAI Help Center, Memory FAQ: https://help.openai.com/en/articles/8590148-memory-faq
- OpenAI, How your data is used to improve model performance: https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/
- Google Search Central, Article structured data: https://developers.google.com/search/docs/appearance/structured-data/article
- Google Search Central Blog, Simplifying the search results page (12 juni 2025): https://developers.google.com/search/blog/2025/06/simplifying-search-results
- schema.org, Product: https://schema.org/Product
- Mayer, R. E., *Multimedia Learning* (Cambridge University Press), voor de principes in LMSA-06 (zoals ook gebruikt in `visual-is-the-lesson.md` §8).
