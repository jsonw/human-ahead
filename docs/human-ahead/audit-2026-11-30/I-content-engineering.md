# I. Content engineering: aanbevelingen

Onderzoeker 1, 30 november 2026. Beoordelingsonderdelen 6 (informatiearchitectuur), 14 (content engineering) en 15 (onderhoudbaarheid en schaalbaarheid). De volledige inventaris met alle tellingen en per-item-tabellen staat in [00-inventaris.md](00-inventaris.md).

Herkomst: **O** geobserveerd in de browser, **C** uit code of content, **R** uit bron, **I** professionele interpretatie, **V** te valideren. Meetscripts: `scratchpad/audit-scripts/inv/` (`inventory.ts`, `overlap.mts`, `nextcheck.mts`, `worklines.mts`, `rev.mts`).

## Kernoordeel

Human Ahead heeft een **sterke technische ruggengraat** voor de geanimeerde les: scènes zijn getypeerde data met een Zod-schema, een bouwer die choreografie en lay-out uitrekent, en tests die elke scène op botsingen, leesbaarheid en verwijzingen controleren. Dat is ver boven wat een gemiddeld LMS heeft.

De **inhoud zelf is niet als één bron gemodelleerd**. Elke les bestaat in vier tot zes parallelle versies (cursusregel, scènetekst in twee lagen, MDX-verdieping, werkstuk, soms een podiumkaart in TSX en een videoscript), leerdoelen staan op zeven plekken, bronnen en controledata zijn nauwelijks vastgelegd, en afgeleide waarden worden met de hand bijgehouden. Bij 172 lessen is dat al zichtbaar als drift (voorbeelden hieronder); bij "honderden lessen" wordt het onbeheersbaar.

**Antwoord op de hoofdvraag:** nee, in de huidige vorm kan HA geen honderden lessen beheren zonder dat elke wijziging op meerdere plekken met de hand moet (I, onderbouwd met C in §4 en §5). Het herstel vraagt geen nieuwe techniek, wel een ander contentmodel bovenop de bestaande engine (§7).

## 1. Hoe het contentmodel nu werkt

| Laag | Waar | Vorm | Gevalideerd door | Wat erin staat |
|---|---|---|---|---|
| Cursus, module, lesregel | `src/content/courses/0*.ts` | TS-object, type `Course` (`src/content/types.ts:84`) | `tsc`, `validate-content.ts`, `content.test.ts` | titel, slug, soort, minuten, gratis, samenvatting, scène-id, versie, modulequiz, materiaal, eindproject, `hours`, `reviewedAt` |
| Cursusintro | `src/content/course-intros.ts` | TS-record | `tsc` | probleemkop, van/naar, welkomstscène |
| Scène (het podium) | `src/content/scenes/**` (21 bestanden) | `buildScene()` → `defineScene()` (`src/engine/types.ts:568`) | Zod bij laden, `engine.test.ts`, `beats.test.ts`, `scene-examples.test.ts` | objecten, verbindingen, stappen met titel, lead, takeaway, goal, body, story-momenten, voorbeeldkaart, keuze, voorspelling, oefening, alt-tekst; opening; outcomes; bronnen; versie |
| Werkstuk | `src/content/work/*.ts` (11 bestanden) | `workSchema` (`engine/types.ts:437`), gekoppeld in `scenes/index.ts:56` | `work.test.ts` (`checkWork`) | per stap een volledige versie van het bestand |
| Podiumkaarten | `src/lab/{jargon,geo,assistant,positionering}/*Exhibits.tsx` | React-componenten met inhoud in de code | alleen het id (`exhibit-ids.ts`) | interactieve voorbeelden in 4 lessen |
| Lestekst | `src/content/lessons/<cursus>/<les>.mdx` | MDX met 22 eigen componenten | `validate-content.ts` (bestaan, placeholders, accolades) | "Wat je leert", "Waarom", "De kern", "Voorbeeld", "Controleer jezelf", "Samengevat", "Volgende les" |
| Videoscripts | `src/content/video-production/**` (13) | Markdown | alleen bestaan bij een `video`-les | letterlijke voice-over |
| Artikelen | `articles.ts` + `articles/*.mdx` | type `Article` | `validate-content.ts` | metadata, direct antwoord, relatedCourse, relatedTerms, `words` |
| Begrippen, tools, playbooks, toepassingen, leerroutes | `glossary.ts`, `tools.ts`, `playbooks.ts`, `use-cases.ts`, `paths.ts` | TS-arrays | relaties in `validate-content.ts` | |
| Materiaal | `src/content/resources/*.md` → `public/templates/*.{pdf,docx,md}` | Markdown, handmatig gebouwd (`scripts/build-resources.ts`) | alleen of de bestanden bestaan | 37 sjablonen, checklists, canvassen |
| Spiegel in de database | `supabase/migrations/0001_schema.sql:121-256`, `scripts/seed.ts` | tabellen voor cursussen, lessen, artikelen, begrippen, tools, playbooks, relaties | seed | voor zoeken, relaties en statusoverrides door beheer; scènes en werkstukken worden niet gespiegeld |

## 2. Sterktes

| Sterkte | Bewijs | Herkomst |
|---|---|---|
| Scène als data, niet als code; een ongeldige scène breekt de build en niet de les van een lezer | `scenes/index.ts:34-58`, `engine/types.ts:462-562` (`superRefine` controleert elke verwijzing naar objecten, verbindingen, oefeningen, voorbeelden) | C |
| Bouwer die tijdlijn en lay-out uitrekent, zodat een nieuwe scène tekst kost en geen tijdlijnwerk | `scenes/patterns.ts:7-21` | C |
| Sterke automatische controles op de visuele kwaliteit: geen overlap, labels bij hun eigen object, past op 1280 px, deterministische eindtoestand, leestijd per moment | `tests/unit/engine.test.ts:72-135`, `beats.test.ts`; 118 unit-tests slagen (vitest, 30-11) | C, O |
| Elke stap heeft een tekstalternatief (`alt`), 1.265 van 1.265 | `engine/types.ts:362`; inventaris | C |
| Tellingen op de site worden berekend, niet getypt (cursussen, lessen, artikelen) | `(marketing)/page.tsx:49-59`, `navigation.ts:13` | C, O |
| Eén Markdown-bron voor drie downloadformaten | `scripts/build-resources.ts:1-12`, `lib/resource-markdown.ts` | C |
| Bewijzen (credentials) afgeleid uit cursussen en routes, niet apart beheerd | `content/credentials.ts:115` | C |
| Fictieve voorbeeldbedrijven als register, met label "(fictief)" | `components/content/diagrams.tsx:175-187` | C |
| Herbruikbare MDX-componenten met consequent gebruik (o.a. 295 × `BuildStep`, 148 × `Callout`, 117 × `ConceptDiagram`, 103 × `MistakeCard`) | telling op `src/content/**/*.mdx` | C |
| Eigen inventaris- en auditscripts | `scripts/lesson-form-inventory.ts`, `scripts/content-audit.ts`, `scripts/validate-content.ts` | C |
| Contentstatus en controledatum als velden op cursus, artikel, tool, playbook, met een reviewwachtrij | `content/types.ts:105-109`, `admin/review/page.tsx:12-35` | C |

## 3. Bevindingen

| Id | Bevinding | Bewijs | Herkomst | Prio | Soort |
|---|---|---|---|---|---|
| CE-01 | **Elke les bestaat in vier tot zes parallelle versies die al uiteenlopen.** Zie §5 voor de voorbeelden. Meting: 1.265 scènestappen hebben gemiddeld 7 tekstvelden; in 85% van de stappen delen `body` en de story-momenten (`say`) letterlijke zinsdelen (twee of meer reeksen van vijf woorden), dus dezelfde uitleg staat twee keer in één stap. Daarnaast staat dezelfde les als MDX (ongeveer 212.000 woorden over 172 lessen), maar met een mediane letterlijke overlap van 14% met de scène: het zijn twee apart geschreven versies, geen kopie. Dat maakt drift waarschijnlijk. | `overlap.mts`; §5 | C, I | P1 | structureel ontwerp |
| CE-02 | **Leerdoelen staan op zeven plekken, en het veld dat ervoor bedoeld is, is leeg.** `Lesson.objectives` ("gebruikt door de lesspeler als afvinklijst") is in 0 van 172 lessen gevuld. In plaats daarvan: `scene.objective`, `scene.outcomes`, `opening.learn`, `step.goal` (40 stappen), de MDX-kop "Wat je leert" (123 lessen), `course.youLearn` en `courseIntros.learn`. Er zijn **geen competentietags** en geen koppeling van leerdoel naar toetsvraag. Een competentiematrix (rapport F) kan daardoor niet uit de content worden afgeleid. | `content/types.ts:53-54`; `engine/types.ts:366,470,472,517`; `scenes/ai-voor-ondernemers.ts:14,18,22`; `ai-zonder-jargon.mdx:1-7`; het enige vaardighedenveld is `skills` op een bewijs (`credentials.ts:34,63`): de eerste vijf regels van `youLearn`, zonder koppeling aan wat er getoetst is | C | P1 | structureel ontwerp |
| CE-03 | **Alle 37 downloads zijn verouderd ten opzichte van hun bron.** De bron in `src/content/resources/` is op 30-11 bijgewerkt (gedachtestreepjes weg, Nederlandse titels), de gebouwde PDF, DOCX en MD in `public/templates/` dateren van 25-11. Wat een cursist downloadt, verschilt van wat de app toont: de download heet "AI Opportunity Map" met "Cursus 1 — AI voor ondernemers", de app "AI-kansenkaart". 80 gedachtestreepjes in 37 gedownloade MD-bestanden, 0 in de bron. `validate-content.ts` controleert alleen of de bestanden bestaan. | git: laatste commit bron c38592a (30-11), `public/templates/*.pdf` 25-11; `diff` bron tegen `public/templates/ai-opportunity-map.md`; `curl localhost:3211/templates/ai-opportunity-map.md` bevat 3 × "—"; `validate-content.ts:50-56` | C, O | P1 | quick win |
| CE-04 | **Versies en controledata zeggen niets over de werkelijke stand.** Elke les toont "Gecontroleerd 1 oktober 2026" (terugval op cursusdatum), alle cursussen staan op `contentVersion: 1` en `updatedAt` 2026-10-01, terwijl de lessen op 27 tot 30 november zijn herschreven. Er zijn drie versietellers die niet op elkaar aansluiten: `Lesson.version` (161 × 2, 2 × 3, 9 leeg), `scene.version` (161 × 1) en `course.contentVersion` (9 × 1). 164 van 170 scènes hebben geen `reviewedAt`. De reviewwachtrij neemt lessen alleen mee als ze een `reviewedAt` hebben (0 van 172) en kent scènes, werkstukken en begrippen niet. | `[lessonSlug]/page.tsx:111`; `admin/review/page.tsx:31`; `rev.mts`; [inv-tekstles-ml.jpg](img/inv-tekstles-ml.jpg) | C, O | P1 | technisch |
| CE-05 | **Bronregistratie bestaat als veld, maar wordt bijna niet gebruikt, en claims hebben geen model.** `Lesson.sources` in 5 lessen, `scene.sources` in 2 scènes (twee plekken voor hetzelfde). In 18 artikelen staat geen enkele externe link of bronvermelding, terwijl `/redactie` "Primaire bronnen eerst" belooft. Begrippen en toolprofielen hebben geen bronveld. Juist vluchtige onderwerpen (EU AI Act, AVG, GEO-gedrag van zoekmachines, toolprijzen) hebben zo geen controleerbaar anker. | `content/types.ts:45,56`; `engine/types.ts:478`; grep `https?://` in `articles/*.mdx`: 0; `/redactie` h2 "Primaire bronnen eerst" | C, O | P1 | contentrework |
| CE-06 | **Afgeleide waarden worden met de hand bijgehouden.** Studieduur (`hours` tegenover berekend: cursus 1 "4–5 uur" in de intro, "ongeveer 6 uur" op de landingspagina), artikelwoorden (`words`), XP-regels twee keer (`courses/index.ts:115-126` en `scripts/seed.ts:43`), de gidsfilter twee keer (`guides/page.tsx:20`, `guides/[slug]/page.tsx:7`), de link naar de eerste gratis les twee keer (`funnel.tsx:13`, `navigation.ts:16`), de verwijzing naar de volgende les drie keer (MDX "Volgende les" in 172 lessen, `opening.takeaway`, en de speler zelf). | Bijlage A in 00-inventaris; [inv-intro-uren.jpg](img/inv-intro-uren.jpg); `nextcheck.mts` | C, O | P1 | quick win |
| CE-07 | **Begrippen zijn een eiland.** De 37 begrippen koppelen naar cursussen, maar lessen koppelen niet naar begrippen. Daarnaast staan 64 inline `<Definition>`-blokken in lessen en artikelen met een eigen formulering van hetzelfde begrip (bijvoorbeeld hallucinatie: `articles/wat-is-een-llm.mdx:22-24` tegenover `glossary.ts:75-78`). Termen die de copyrichtlijn als vakterm voorschrijft en die in lessen voorkomen, ontbreken als begrip: human-in-the-loop (15 lesbestanden), guardrails (19), answer engine (22), citatie (28), AVG (24), AI Act (3), bias of vooringenomenheid (10), prompt injection (2). | `glossary.ts`; grep-tellingen op `src/content/{lessons,scenes,work}`; `docs/human-ahead/copy-richtlijn.md:59-82` | C | P1 | contentrework |
| CE-08 | **Inhoud zit in presentatiecode.** De podiumkaarten van 4 lessen bevatten hun lesinhoud in React (1.422 regels in `src/lab/*/*Exhibits.tsx`); de voorbeeldbedrijven staan in een componentbestand (`diagrams.tsx:175`); 56 MDX-lessen zeggen "In de animatie hierboven", wat afhangt van de huidige opmaak (de tekst staat nu in een ingeklapt paneel ernaast). Paginatitels met gedachtestreepje zitten als sjabloon in drie `page.tsx`-bestanden (INV-06). | `exhibits.tsx:15-25`; `ai-zonder-jargon.mdx:3`; `preview/[lesson]/page.tsx:29`, `glossary/[term]/page.tsx:21`, `tools/[slug]/page.tsx:21` | C | P2 | technisch |
| CE-09 | **Het werkstuk is een voorbeeld van de auteur, geen werk van de cursist.** `workSchema` beschrijft het bestand van het voorbeeldbedrijf, als volledige kopie per versie (1.025 versies, 8.864 regels, waarvan 31% herhaling binnen hetzelfde werkstuk; "Je schrijft mails aan klanten van Studio Noord, namens Sam." staat vijf keer in `work/ai-assistenten.ts:44,62,78,94,111`). Werkstukken verwijzen niet naar elkaar, dus niets "loopt door" naar de volgende les. Eigen invoer van de cursist bestaat alleen in 2 podiumoefeningen en gaat naar `localStorage`; de databasetabel `exercise_submissions` wordt nergens gebruikt. | `engine/types.ts:437-458`; `worklines.mts`; `components/learn/practice-ui.tsx:47,57`; `supabase/migrations/0001_schema.sql:327`; grep `exercise_submissions` in `src`: 0 | C | P1 | structureel ontwerp |
| CE-10 | **Drie toetsmechanismen, niet herbruikbaar en niet aan leerdoelen gekoppeld.** Scènekeuzes (180 stappen), modulequiz in het cursusbestand (121 vragen) en "Controleer jezelf" in de MDX (113 lessen). Vier oefensoorten op het podium (`compose`, `compare`, `classify`, `define`) zijn gebouwd maar worden in 2 van 172 lessen gebruikt; daarnaast 50 × `TryIt` en 96 × `Checklist` in MDX. Geen enkele vraag of oefening weet welk leerdoel ze toetst. | `engine/types.ts:114-345`; Bijlage B en C in 00-inventaris | C | P2 | structureel ontwerp |
| CE-11 | **Twee lesvormen naast elkaar.** 170 scènelessen en 2 tekstlessen (cursus 1, les 2 en 4) met een eigen kader. Het model staat dat toe (`scene` is optioneel), maar niets bewaakt dat de belofte "elke les begint met een diagram" blijft kloppen. | `01-ai-voor-ondernemers.ts:36,38`; `[lessonSlug]/page.tsx:142-201`; INV-01 | C, O | P1 | contentrework |
| CE-12 | **Kwaliteitsbewaking is niet afgedwongen.** Er is geen CI-configuratie (`.github` ontbreekt); de build op Vercel is `next build` zonder `validate:content` en zonder tests. `validate:content` slaagt op 30-11 met 0 fouten en 0 waarschuwingen, ondanks CE-03, CE-04 en de drift in §5. De controle op gedachtestreepjes bestaat alleen voor scènetekst (`scene-examples.test.ts:55,72`), niet voor MDX, paginatitels, downloads of videoscripts (64 gedachtestreepjes in `video-production`). | `package.json` (`"build": "next build"`), `vercel.json`; uitvoer `npx tsx scripts/validate-content.ts` | C, O | P1 | technisch |
| CE-13 | **Videometadata en -scripts zonder video.** 13 lessen dragen `video: { provider: "placeholder" }` en een soortlabel als "Watch me build"; de 13 productiescripts worden niet meegenomen in jargon- en stijlrondes (zie §5, voorbeeld 2 en 5). | `02-ai-assistenten.ts:95` e.a.; `video-production/**` | C | P2 | strategisch |
| CE-14 | **Contenttypen zijn niet expliciet.** "Gids" is een afgeleide van categorie (INV-02); "blog = actualiteit" heeft geen veld (alle 18 artikelen zijn op 1 tot 4 oktober gepubliceerd en niet bijgewerkt); "tool" betekent drie dingen (INV-07). Zonder type kan geen regel afdwingen wat een gids, begrip of playbook minimaal moet bevatten. | `content/types.ts:173-189`; Bijlage D | C | P2 | structureel ontwerp |
| CE-15 | **Twee bronnen van waarheid voor status.** De repo bepaalt `status`, de beheeromgeving kan status en controledatum in Supabase overschrijven; de seed dupliceert daarbij logica (XP). Wie wint, is niet zichtbaar in de content. | `admin/content/page.tsx:39`, `admin/courses/CourseStatusForm.tsx`, `scripts/seed.ts:43` | C | P3 | technisch |

## 4. Wat kost een wijziging nu?

Telling van de plekken die een redacteur met de hand moet aanpassen (C, I).

| Wijziging | Plekken die nu met de hand moeten | Voorbeeld uit de repo |
|---|---|---|
| Een vakterm vervangen (jargonbesluit) | cursusbestand (titel), scène (labels, body, say), werkstuk, MDX, podiumkaart (TSX), videoscript, begrip | "outline": 4 × in cursusbestanden, 105 × scènes, 36 × werkstukken, 51 × `src/lab`; de MDX van dezelfde cursus gebruikt 35 × "opzet" |
| Een leerdoel aanscherpen | `scene.objective`, `scene.outcomes`, `opening.learn`, `step.goal`, MDX "Wat je leert", `course.youLearn`, `courseIntros.learn` | `scenes/ai-voor-ondernemers.ts:14,18,22`, `ai-zonder-jargon.mdx:1-7`, `01-ai-voor-ondernemers.ts:20-26` |
| Een feit in een voorbeeld wijzigen | scène `body`, scène `say`, `predict`, podiumkaart, werkstuk, MDX, videoscript | "Rekening maart" en "etentje in Spanje": `scenes/ai-voor-ondernemers.ts:58,59,62,76,77,81`, `lab/jargon/JargonExhibits.tsx:75,121`, `work/ai-voor-ondernemers.ts:32,45` |
| Een les verplaatsen of hernoemen | cursusbestand, MDX "Volgende les" van de vorige les, `opening.takeaway` van de vorige scène, videoscript (brug naar volgende les) | `contentpijlers-kiezen.mdx:81` noemt de oude titel |
| Een download bijwerken | bron-MD, daarna handmatig `npx tsx scripts/build-resources.ts` en drie bestanden committen | 37 van 37 nu verouderd (CE-03) |
| Een les opnieuw controleren | geen veld dat de speler toont (terugval op cursusdatum), geen plek in de reviewwachtrij | CE-04 |
| Een nieuwe les toevoegen | regel in cursusbestand, scène (gemiddeld ongeveer 210 regels), werkstuk (gemiddeld ongeveer 105 regels), MDX (gemiddeld 1.200 woorden), eventueel quizvraag, eventueel podiumkaart in TSX | `wc -l`: 35.681 regels scènes en 17.885 regels werkstukken voor 170 lessen |

Conclusie (I): voor tekstuele onderhoudstaken is de wijzigingskost nu O(5) per les. Bij 500 lessen en een jaarlijkse ronde langs vluchtige onderwerpen is dat niet haalbaar zonder systematische drift.

## 5. Waar dezelfde inhoud dubbel staat: vijf voorbeelden

**1. Kwaliteitslijst in "We bouwen een bedrijfsassistent" (cursus 2): vier versies, drie verschillende.**

| Bron | Wat er staat |
|---|---|
| MDX `ai-assistenten/we-bouwen-een-bedrijfsassistent.mdx:62-71` | zeven regels; regel 5 is de regel uit de test ("Geen uitspraken over doorwerken…"). De inleiding op regel 62 zegt bovendien "Het laatste punt komt rechtstreeks uit de test", wat binnen hetzelfde bestand niet klopt. |
| Videoscript `video-production/ai-assistenten/we-bouwen-een-bedrijfsassistent.md:19,84` | "Zeven regels typen, regel 5 komt rechtstreeks uit de test", zelfde lijst als de MDX |
| Podiumkaart `lab/assistant/AssistantExhibits.tsx:204,210` | zes andere regels ("Begin met het antwoord op de vraag", "Je-vorm, korte zinnen…", "Sluit af met Aangenomen:"), de testregel wordt regel 7 |
| Werkstuk `work/ai-assistenten.ts:85,100` | "Regel 7: geen uitspraken over doorwerken", daarna "Regel 8: geen zinnen over vertrouwen" |

De cursist ziet op het podium "Zes regels" ([inv-bouwles-regels.jpg](img/inv-bouwles-regels.jpg)) en leest in de verdieping een andere lijst van zeven. (C, O)

![Podiumkaart met zes regels](img/inv-bouwles-regels.jpg)

**2. Vakterm "outline" (jargonbesluit 29-11).** De copyrichtlijn schrijft "outline" voor en verbiedt "opzet" als vervanging (`copy-richtlijn.md:81`). Cursusbestand (`05-ai-content.ts:45`), scène en werkstuk (`work/ai-content.ts:370,535,605`) volgen dat; de MDX van dezelfde cursus gebruikt 35 keer "opzet" en verwijst naar de les als "Briefing, opzet, concept" (`contentpijlers-kiezen.mdx:81`). Videoscripts gebruiken nog "vangrail" (`video-production/ai-automatiseren/van-formulier-naar-automatische-leadflow.md:140`), wat de richtlijn verbiedt (`copy-richtlijn.md:74`). (C)

**3. Leerdoelen van "AI zonder jargon" op vijf plekken met drie formuleringen.** `scenes/ai-voor-ondernemers.ts:14` (objective: "Herkennen welke soort AI je voor je hebt…"), `:18` (opening.learn: "De vier lagen…", "De weegzin: … wie merkt dat?"), `:22` (outcomes: "… wie controleert?"), MDX `ai-zonder-jargon.mdx:5-7` ("Een zin waarmee je elk AI-verkoopverhaal kunt wegen") en de cursusregel `01-ai-voor-ondernemers.ts:35` (summary). (C)

**4. Begripsdefinities dubbel.** Hallucinatie in `glossary.ts:77-78` en in `articles/wat-is-een-llm.mdx:22-24`, met andere woorden; idem voor o.a. RAG, contextvenster, API, MCP, AGI, agent, systeeminstructie (64 `<Definition>`-blokken). (C)

**5. Studieduur en controledatum.** `hours` in het cursusbestand tegenover de som van de lesminuten (CE-06); "Gecontroleerd 1 oktober 2026" tegenover `reviewedAt: "2026-11-27"` op de scène `ai-vier-lagen` (`scenes/ai-voor-ondernemers.ts:13`). (C, O)

## 6. Testdekking

| Wat | Gedekt | Niet gedekt |
|---|---|---|
| Unit (14 bestanden, 118 tests, alle groen op 30-11) | schema en verwijzingen van alle scènes, lay-out en leesbaarheid op 1280 px, tijdlijn en camera, werkstuk tegen scène (`work.test.ts`), voorbeeldkaart per stap en korte teksten, gedachtestreepjes in scènetekst, MDX-body bestaat, unieke slugs, relaties, placeholders | samenhang MDX tegen scène, titels in "Volgende les", leerdoelen, bronnen, controledata, versheid van downloads, gedachtestreepjes buiten scènes, dekking van begrippen |
| E2E (14 specs, 72 tests) | publieke pagina's, auth-omleidingen, demo, drie referentielessen diep (GEO, jargon, visuele les), voorbeeldkaarten, werkstuk, credentials, toegankelijkheid (axe op een selectie), responsive | de overige 169 lessen alleen indirect; `resources.spec.ts` test het afvinken in de app, niet het gedownloade bestand |
| Deze audit | rooktest van 500 URL's: alle 172 lessen, 63 quizzen, 37 materiaalpagina's 200 met één `h1` | |

Aanbeveling: voeg een **contentconsistentie-suite** toe (zie §8, stap 2) en laat `validate:content` plus `vitest` de deploy blokkeren.

## 7. Voorstel: een toekomstbestendig contentmodel

Uitgangspunt (I): de engine en het scèneschema blijven. Wat verandert, is dat inhoud **één keer** wordt vastgelegd en dat alles wat nu dubbel staat, wordt **verwezen of afgeleid**.

### 7.1 Schema-schets

```ts
// ---------- Herbruikbare bouwstenen (één register per soort) ----------

/** AI-geletterdheid als competentie, met niveau en verwijzing naar een kader (zie rapport F). */
type Competency = {
  id: string;                       // "begrijpen.taalmodel-voorspelt"
  domain: "begrijpen" | "herkennen" | "gebruiken" | "controleren" | "verantwoord" | "beslissen" | "ontwikkelen" | "bijblijven";
  title: string;
  levels: { 1: string; 2: string; 3: string };   // gedragsbeschrijving per niveau
  frameworks?: Array<{ name: string; ref: string }>; // bv. kader en paragraaf, pas na controle van de primaire bron
};

/** Eén leerdoel, herbruikbaar over lessen, quizzen en oefeningen. */
type Objective = {
  id: string;                       // "obj.ai-lagen.herkennen"
  text: string;                     // één zin, gedragswerkwoord
  competency: Competency["id"];
  level: 1 | 2 | 3;
};

type Source = { id: string; title: string; url: string; publisher: string; primary: boolean; accessed: string };

/** Een feitelijke uitspraak die op meer plekken terugkomt; F/D/I/A/V zoals in de factcheck. */
type Claim = {
  id: string;
  text: string;
  kind: "F" | "D" | "I" | "A" | "V";
  sources: Source["id"][];          // verplicht voor F
  volatile?: "wet" | "product" | "zoekmachine" | "prijs";
  reviewedAt: string;
};

/** Vervangt glossary én inline <Definition>: één definitie, overal dezelfde. */
type Concept = {
  slug: string; term: string; short: string; long: string; example: string;
  related: Concept["slug"][]; claims?: Claim["id"][]; reviewedAt: string;
};

/** Vervangt `businesses` in diagrams.tsx: feiten over een voorbeeldbedrijf op één plek. */
type Case = { id: string; name: string; fictional: true; facts: Record<string, string> };

/** Eén oefenregister voor scène, quiz en MDX; elke oefening weet welk leerdoel ze toetst. */
type Exercise = {
  id: string;
  objectives: Objective["id"][];
  kind: "choice" | "predict" | "classify" | "compare" | "compose" | "define" | "reflection" | "checklist";
  payload: unknown;                 // de bestaande Zod-schema's per soort
  evidence: "automatisch" | "zelfbeoordeling" | "reviewer";
};

/** Werk van de cursist dat over lessen heen groeit (nu alleen het voorbeeld van de auteur). */
type ArtifactTemplate = {
  id: string; title: string; kind: "prompt" | "plan" | "workflow" | "checklist" | "content" | "data";
  fields: Array<{ id: string; label: string; objective?: Objective["id"] }>;
  startsIn: string; growsIn: string[]; // lesson ids
};

// ---------- De les als één bron ----------

type Beat = {
  id: string;
  say: string;                      // de enige plek voor de uitleg; `body` wordt hieruit afgeleid
  at?: string;                      // object op het podium
  concept?: Concept["slug"];        // eerste gebruik van een term → link naar het begrip
  claim?: Claim["id"];              // feitelijke uitspraak → bron en controledatum
  example?: { case: Case["id"]; fact: string };
};

type Step = {
  id: string; title: string;
  beats: Beat[];
  takeaway: string;                 // één zin; `lead` vervalt of wordt afgeleid
  exercise?: Exercise["id"];
  alt?: string;                     // optioneel: standaard afgeleid uit beats
  exhibit?: { component: string; data: string }; // inhoud als data, de component tekent alleen
};

type Lesson = {
  id: string; course: string; module: string; order: number;
  title: string; summary: string; kind: LessonKind;
  objectives: Objective["id"][];    // vervangt outcomes, opening.learn, MDX "Wat je leert", step.goal
  concepts: Concept["slug"][];      // afgeleid uit beats, maar controleerbaar
  scene: { objects: unknown[]; connections: unknown[]; steps: Step[] };
  depth?: string;                   // MDX alleen voor verdieping die niet in beats staat
  artifact?: { template: ArtifactTemplate["id"]; adds: string[] };
  revision: Revision;
};

type Revision = { version: number; changedAt: string; reviewedAt: string; reviewedBy: string; note: string; sourceHash: string };

// ---------- Afgeleid, nooit met de hand ----------
// course.minutes, course.hours, article.words, lesson.xp, "Volgende les", "Wat je leert",
// next/prev, guide-lijst (uit Article.type), relaties in beide richtingen, downloads (met sourceHash).
type Article = { /* bestaande velden */ type: "blog" | "gids" | "uitleg"; claims: Claim["id"][]; concepts: Concept["slug"][]; courses: string[] };
```

### 7.2 Wat dit oplost

| Probleem nu | In het voorstel |
|---|---|
| Uitleg twee keer per stap (`body` en `say`) | alleen `beats[].say`; het paneel en het tekstalternatief worden eruit samengesteld |
| MDX als tweede volledige les | MDX alleen voor verdieping (`depth`); vaste secties ("Wat je leert", "Volgende les", "Samengevat") worden gegenereerd |
| Leerdoelen op zeven plekken | `Objective`-register, één verwijzing per les en per oefening |
| Geen competenties | `Competency` met niveau; matrix (rapport F) wordt een query, geen handwerk |
| Begrip in glossary én inline | `Concept`, met lint: eerste gebruik van een term in een les moet naar een begrip wijzen |
| Feiten zonder bron | `Claim` met `Source`; lint: `kind: "F"` zonder bron faalt; reviewwachtrij per claim met `volatile` |
| Voorbeeldfeiten verspreid | `Case`-register; afwijkende feiten worden een testfout |
| Werkstuk is alleen het voorbeeld | `ArtifactTemplate` voor het werk van de cursist, opgeslagen in `exercise_submissions`, doorgegeven aan volgende lessen |
| Controledatum misleidend | `Revision` per les, gekoppeld aan een hash van de bron; de speler toont alleen een datum die bij de huidige inhoud hoort |
| Downloads verouderd | `sourceHash` in het gebouwde bestand; build of test faalt als hash niet klopt |

## 8. Migratiestappen en prioriteit

| Stap | Wat | Bestanden | Prio | Soort | Afhankelijkheid | Succescontrole |
|---|---|---|---|---|---|---|
| 1 | Downloads opnieuw bouwen en een versheidscontrole toevoegen (hash of datum bron tegen bestand) | `scripts/build-resources.ts`, `scripts/validate-content.ts`, `public/templates/*` | P1 | quick win | geen | 0 verouderde downloads; test faalt bij nieuwe drift |
| 2 | Contentconsistentie afdwingen: `validate:content` en `vitest` in de Vercel-build of een CI-stap; gedachtestreepjescontrole uitbreiden naar MDX, paginatitels, downloads en videoscripts; controle "Volgende les" tegen de werkelijke volgorde | `package.json`, `tests/unit/content.test.ts` | P1 | technisch | geen | deploy faalt op drift |
| 3 | Afgeleide waarden afleiden: `hours` uit het type halen (intro en `courseWorkload` rekenen mee), `words` tellen, XP uit één functie, gidsfilter op één plek | `content/types.ts:91,181`, `intro/page.tsx:36`, `lib/seo.tsx:63`, `scripts/seed.ts:43`, `guides/*` | P1 | quick win | geen | één getal per cursus op alle schermen |
| 4 | Controledatum eerlijk maken: `reviewedAt` en `version` per les uit de scène (of uit git), anders geen datum tonen; reviewwachtrij uitbreiden met lessen, scènes, begrippen | `[lessonSlug]/page.tsx:111`, `admin/review/page.tsx` | P1 | technisch | stap 2 | geen les toont een datum van vóór haar laatste inhoudelijke wijziging |
| 5 | De twee tekstlessen van cursus 1 naar scènes, zodat de belofte "elke les in beeld" klopt | `01-ai-voor-ondernemers.ts:36,38`, nieuwe scènes | P1 | contentrework | geen | 172 van 172 met scène; test "elke les heeft een scène" |
| 6 | Registers invoeren zonder de lessen al te herschrijven: `Objective` (begin met bestaande `outcomes`), `Concept` (glossary plus inline definities samenvoegen, ontbrekende termen uit CE-07 toevoegen), `Case` (uit `diagrams.tsx`), `Source`/`Claim` (begin met AI Act, AVG, GEO en tools) | nieuwe `src/content/registry/*` | P1 | structureel ontwerp | stap 2 | elke les heeft minstens één `Objective`; 0 inline definities die afwijken van het begrip |
| 7 | Competenties koppelen aan leerdoelen en toetsvragen (samen met rapport F) | registry, cursusbestanden | P2 | strategisch | stap 6 | competentiematrix gegenereerd uit content |
| 8 | Eén tekstlaag per stap: `body` afleiden uit `story`; MDX terugbrengen tot verdieping, vaste secties genereren | `scenes/patterns.ts`, MDX | P2 | contentrework | stap 6 | overlap body/say niet meer nodig; MDX-woorden dalen, geen dubbele secties |
| 9 | Podiumkaarten: inhoud uit TSX naar data; componenten tekenen alleen | `src/lab/*Exhibits.tsx` | P2 | technisch | stap 6 | 0 lesfeiten in `src/lab` |
| 10 | Eén oefenregister met leerdoel per oefening; quiz, scènekeuze en "Controleer jezelf" uit hetzelfde register | `engine/types.ts`, cursusbestanden, MDX | P2 | structureel ontwerp | stap 6 en 7 | elke toetsvraag heeft een leerdoel |
| 11 | Werk van de cursist: `ArtifactTemplate` plus opslag in `exercise_submissions`, meenemen naar volgende lessen | `engine/types.ts`, `lib/repo/*` | P2 | structureel ontwerp | stap 10 | cursist ziet in les N+1 zijn eigen resultaat uit les N |
| 12 | Videoplaceholders: verwijderen tot er een productiebesluit is, of scripts genereren uit de scène | 13 lesregels, `video-production/**` | P2 | strategisch | geen | geen `placeholder`-video in gepubliceerde lessen |
| 13 | Expliciete contenttypen (`Article.type`), relaties in beide richtingen (cursus- en lespagina tonen begrippen, artikelen, tools) | `content/types.ts:173`, cursuspagina's | P2 | structureel ontwerp | stap 6 | elke cursuspagina linkt naar zijn begrippen en artikelen |
| 14 | Redactionele workflow: status per les (concept, review, gepubliceerd), reviewer en wijzigingsnotitie in `Revision`; beheeromgeving leest dezelfde bron | `admin/*`, `content/types.ts` | P3 | strategisch | stap 4 | elke publicatie heeft een reviewer en datum |

Volgorde (I): stap 1 tot 5 kunnen deze week, zonder modelwijziging. Stap 6 is de scharnier: pas daarna loont het om lessen te herschrijven, anders wordt de drift alleen opnieuw ingebouwd.

## 9. Voorgestelde scores

| Onderdeel | Score | Onderbouwing |
|---|---|---|
| 6. Informatiearchitectuur | **6** | Heldere routes en navigatie, tellingen afgeleid, alle 500 geteste URL's werken; maar "gids" is geen type, kennis en cursussen zijn maar in één richting verbonden, begrippen dekken de vaktermen uit de lessen niet, geen publieke zoekfunctie en geen ingang voor journey B. |
| 14. Content engineering | **5** | Uitstekend scèneschema met validatie en tests, maar geen leerdoel-, competentie- of claimmodel, inhoud vier tot zes keer per les, en aantoonbare drift (kwaliteitslijst, vakterm, studieduur, downloads). |
| 15. Onderhoudbaarheid en schaalbaarheid | **4** | Een wijziging raakt nu ongeveer vijf plekken per les, afgeleide waarden worden met de hand bijgehouden, controledata en versies zijn onbetrouwbaar en geen controle blokkeert de deploy; voor honderden lessen niet houdbaar zonder het model uit §7. |
