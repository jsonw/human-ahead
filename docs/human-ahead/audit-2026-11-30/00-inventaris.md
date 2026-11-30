# 00. Inventaris van routes en content

Onderzoeker 1 (inventaris en content engineering), 30 november 2026. Hoort bij de master-audit in deze map; het technische vervolg staat in [I-content-engineering.md](I-content-engineering.md).

## Werkwijze en herkomst

- **C (repo):** alle tellingen komen uit een eigen script dat de contentregisters zelf importeert (`src/content/courses`, `articles.ts`, `glossary.ts`, `tools.ts`, `playbooks.ts`, `use-cases.ts`, `paths.ts`, `scenes`, `work`, `credentials.ts`), plus tellingen op de MDX-bestanden. Geen handwerk.
- **O (browser):** een Playwright-scan (desktop 1440x900, cookie `ha-consent` vooraf gezet) heeft op de productie-build `http://localhost:3211` **500 URL's** geopend: 168 publieke URL's zonder sessie en 332 URL's in de demo (`/demo` → `/app`), waaronder alle 172 lesroutes, alle 63 modulequizzen, alle 37 materiaalpagina's, alle 9 cursusintro's en alle 5 leerroutes. Per URL vastgelegd: HTTP-status, eindadres na doorsturen, `<title>`, zichtbare `h1`, eerste primaire knop (vulling `bg-bg-inverse`) buiten header en footer, woorden in `main`, interne links, canonical en robots.
- **Live:** de homepage van https://human-ahead.vercel.app is alleen lezend opgehaald om de tellingen te vergelijken.
- **Niet getest:** alle `/admin`-routes (de demo is geen beheerder; elke adminroute stuurt door naar `/login?next=/admin`), de API-routes (`/api/*`), echte registratie, inloggen, betalen en e-mail (afmelden). Daar is alleen de code gelezen.
- Scripts en ruwe uitvoer: `scratchpad/audit-scripts/inv/` (`inventory.ts`, `routes.mjs`, `routes-public.json`, `routes-app.json`, `inventory.json`, `nextcheck.mts`, `overlap.mts`, `shots.mjs`).
- De kolom "primaire CTA" is de eerste primaire knop in de inhoud. Waar de scan een schakelaar of formulierknop vond (bijvoorbeeld "Per jaar" op `/pricing`), staat de werkelijke hoofdactie erbij.

Journeys: **A** AI-beginner, **B** professional of leidinggevende, **C** ondernemer of mkb-eigenaar. Prioriteit P0 tot P3 zoals in de opdracht.

## 1. Tellingen: claim, repo en site

![Homepage met de drie tellingen](img/inv-home-tellingen.jpg)

| Onderdeel | Claim op de site | Repo (C) | Gerenderd (O) | Oordeel |
|---|---|---|---|---|
| Cursussen | "9 cursussen, elk met een eindproject" (home, `src/app/(marketing)/page.tsx:57`) | 9 cursussen, alle `published`, elk met `finalProject` | 9 landingspagina's 200, 9 app-overzichten 200, 9 intro's 200; live ook "9 cursussen" | Klopt. Getal wordt berekend (`publishedCourses.length`), niet getypt. |
| Lessen | "172 lessen, kort en in beeld" (`page.tsx:58`) | 172 lessen in 63 modules; 170 met een scène, **2 zonder** | 172 lesroutes 200, elk één `h1`; live ook "172 lessen" | Aantal klopt. "In beeld" klopt voor 170 van 172: `machine-learning-generatieve-ai-en-llms` en `hallucinaties-waarschijnlijkheid-en-betrouwbaarheid` (cursus 1, les 2 en 4) zijn tekstlessen. "Kort" is rekbaar: mediaan 16 minuten, 53 lessen van 25 minuten of langer, maximum 60. |
| Artikelen | "18 artikelen, vrij te lezen" (`page.tsx:59`) | 18 artikelen, alle `published` | 18 × `/blog/<slug>` 200; 10 daarvan ook op `/guides/<slug>` (8 geven daar 404) | Klopt. Let op: "gidsen" zijn geen apart contenttype maar een filter op dezelfde 18 artikelen. |
| Homepage-zin "Elke les begint met een diagram" (`page.tsx:66`) | | 170 van 172 | idem | Onjuist voor 2 lessen, juist in de eerste beginnerscursus. |
| Studieduur cursus 1 | Landingspagina "Ongeveer 6 uur"; cursusintro "4–5 uur" | `hours: "4–5 uur"` (`01-ai-voor-ondernemers.ts:10`) tegenover 344 minuten in de lessen | Beide getallen staan live, op twee schermen van dezelfde cursus | Tegenstrijdig (zie INV-04). |

![Cursusintro met 4–5 uur, terwijl de landingspagina 6 uur noemt](img/inv-intro-uren.jpg)

### Volledige contenttelling

| Contenttype | Aantal (C) | Gerenderd (O) | Vindplaats | Bijlage |
|---|---|---|---|---|
| Cursussen | 9 (2 beginner, 7 gevorderd) | 9 | `src/content/courses/0*.ts` | A |
| Modules | 63 | zichtbaar in cursusoverzicht en lesboom | idem | B |
| Lessen | 172 (11 gratis), 3.513 minuten in totaal | 172 × 200 in de demo | idem + `src/content/lessons/<cursus>/<les>.mdx` | C |
| Lessen per cursus | 21 · 21 · 39 · 18 · 14 · 18 · 14 · 13 · 14 | idem | | A |
| Lessoorten (veld `kind`) | uitleg 62, lees 49, oefening 37, eindproject 10, kijk mee 6, bouw mee 3, ontleding 3, quick win 2 | labels deels Engels ("Watch me build", "Teardown") in `LESSON_KIND_LABEL` (`courses/index.ts:43`) | | C |
| Scènes (podium) | 170, geen wezen | 170 lessen openen met podium | `src/content/scenes/**` (21 bestanden, ruim 30.000 regels) | C |
| Scènestappen / leermomenten | 1.265 stappen / 3.300 momenten | | idem | C |
| Werkstukken | 170 (één per scène), 1.025 versies | per stap zichtbaar | `src/content/work/*.ts` (11 bestanden, bijna 18.000 regels) | C |
| Controlevragen in scènes (`choice`) | 180 stappen in 169 lessen | | scènes | C |
| Voorspellingen (`predict`) | 10 stappen in 3 lessen | | scènes | C |
| Oefeningen op het podium (`practice`) | 8 stappen in 2 lessen (`positionering-en-kanaal`, `van-tool-first-naar-probleem-first`) | | scènes | C |
| Modulequizzen | 63 quizzen, 121 vragen (44 meerkeuze, 36 scenario, 35 reflectie, 6 waar/niet waar) | 63 × 200, titel "Controleer jezelf", h1 "Modulequiz" | `modules[].quiz` in de cursusbestanden | B |
| "Controleer jezelf" in de lestekst | 113 MDX-lessen | in de ingeklapte verdieping | MDX | |
| Eindprojecten | 9 (10 lessen van soort eindproject) | | `finalProject` per cursus | A |
| Cursusintro's | 9 (één met welkomstscène) | 9 × 200 | `src/content/course-intros.ts` | |
| Artikelen | 18: 4 uitleg, 3 vindbaarheid, 3 automatisering, 3 strategie, 2 bouwen, 2 content, 1 klantcontact; 3 uitgelicht | 18 blog-URL's, 10 gids-URL's | `src/content/articles.ts` + `articles/*.mdx` | D |
| Blog versus gids | blog = alle 18; gids = 3 uitgelicht + 7 in categorie uitleg, vindbaarheid of bouwen | | `guides/page.tsx:20`, `guides/[slug]/page.tsx:7` | D |
| Begrippen | 37 (7 zonder cursuskoppeling) | 37 × 200; 58 tot 137 woorden per pagina | `src/content/glossary.ts` | E |
| Toolprofielen | 19 | 19 × 200 | `src/content/tools.ts` | F |
| Interactieve hulpmiddelen | 4 publiek (checklist, keuzehulp, calculator, toepassingen) + in de app: kansenscan, vindbaarheidscheck, AI-zichtbaarheid | alle 200 | `src/app/(marketing)/tools/*`, `src/app/app/*` | F |
| Playbooks | 8 (geen `pro`) | 8 publiek + 8 in de app, beide 200 | `src/content/playbooks.ts` | G |
| Toepassingen (use cases) | 20 | op `/tools/use-cases` | `src/content/use-cases.ts` | H |
| Materiaal (downloads) | 37 bronbestanden (15 sjablonen, 10 checklists, 6 canvassen, 4 werkboeken, 2 promptsets) → 111 gebouwde bestanden (pdf, docx, md) | 37 × 200 in `/app/templates/<naam>` | `src/content/resources/*.md`, `public/templates/*` | I |
| Leerroutes | 5 | alleen in de app (`/app/paths/<slug>`), publiek als sectie op `/academy#paths` | `src/content/paths.ts` | J |
| Bewijzen (credentials) | 32 definities: 9 afronding, 9 getoetst, 9 project, 5 leerroute | `/app/certificates`, `/verify/<code>` | `src/content/credentials.ts` | |
| Badges | 14 | `/app/achievements` | `src/content/gamification.ts` | |
| Video | 13 lessen met `video`, alle `provider: "placeholder"`; 13 productiescripts | geen video online | `src/content/video-production/**` | K |
| Voorbeeldbedrijven (fictief) | 3: Studio Noord, Van Dijk Installatie, Mira Coaching | `/stories` en in lessen | `src/components/content/diagrams.tsx:175` | |
| Woorden lestekst (MDX) | ongeveer 212.000 (min. 440, max. 1.863 per les) | ingeklapt als "Verdieping: de uitleg als tekst" | | C |

## 2. Belangrijkste bevindingen voor de informatiearchitectuur

| Id | Bevinding | Bewijs | Herkomst | Prio | Soort |
|---|---|---|---|---|---|
| INV-01 | **Twee lesvormen in de instapcursus.** Les 2 en 4 van "AI voor ondernemers" zijn tekstlessen met een ander kader (stappenbalk 1 tot 9, chips, geen podium), terwijl de homepage en de cursusintro "Elke les laat met een model zien hoe iets werkt" beloven. Les 2 is bovendien een gratis les, dus juist een les die beginners (A) als tweede zien. | `01-ai-voor-ondernemers.ts:36` en `:38` (geen `scene`); `page.tsx:66`; screenshot [inv-tekstles-ml.jpg](img/inv-tekstles-ml.jpg); intro [inv-intro-uren.jpg](img/inv-intro-uren.jpg) | C, O | P1 | contentrework |
| INV-02 | **"Gids" is geen contenttype maar een filter.** Alle 18 artikelen staan op `/blog`, 10 staan ook op `/guides` met canonical naar `/blog`. Of een artikel een gids is, hangt af van de categorie (`uitleg`, `vindbaarheid`, `bouwen`), niet van het doel. Daardoor is "Wat is een AI-agent?" (een typische uitleg) geen gids en geeft `/guides/wat-is-een-ai-agent` een 404, terwijl "SEO + GEO-benchmark" (een meetmethode) wel een gids is. De filter staat bovendien twee keer in de code. | `guides/page.tsx:20`, `guides/[slug]/page.tsx:7-10`, `blog/[slug]/page.tsx:7`; scan: 8 × 404 op `/guides/<slug>` | C, O | P2 | structureel ontwerp |
| INV-03 | **Kennis wijst naar cursussen, cursussen en lessen wijzen nergens heen.** Artikelen, begrippen, tools, playbooks en toepassingen hebben een veld `relatedCourse` of `courses`. Cursuspagina's (publiek en in de app) en lessen importeren geen artikelen, begrippen, tools of playbooks. Een beginner in een les die "AVG", "guardrails" of "human-in-the-loop" tegenkomt, krijgt geen link naar een begrip (die begrippen bestaan ook niet, zie I-content-engineering CE-07). | `src/app/(marketing)/courses/[slug]/page.tsx` en `src/app/app/courses/[courseSlug]/page.tsx` (geen import van `articles`, `glossary`, `tools`, `playbooks`) | C | P2 | structureel ontwerp |
| INV-04 | **Studieduur op twee manieren.** Landingspagina, cursuskaart en app-overzicht rekenen uit de lessen ("ongeveer 6 uur" voor cursus 1), de cursusintro en de gestructureerde data (`courseWorkload`) gebruiken het getypte veld `hours` ("4–5 uur", PT4H). Afwijking per cursus: 1 (6 tegen 4–5), 2 (7 tegen 5–6), 3 (13 tegen 10–12), 6 (6 tegen 7–9), 7 (5 tegen 7–9), 8 (5 tegen 6–7). | `courses/[slug]/page.tsx:62`, `courses/index.ts:78`, `app/courses/[courseSlug]/intro/page.tsx:36`, `lib/seo.tsx:63`; Bijlage A | C, O | P1 | quick win |
| INV-05 | **"Gecontroleerd 1 oktober 2026" op elke les,** ook op lessen die op 27 tot 30 november zijn herschreven. Geen enkele les heeft een eigen `reviewedAt`; de speler valt terug op de cursusdatum. Cursuspagina toont "gecontroleerd 1 oktober 2026 · versie 1" voor alle 9 cursussen. | `[lessonSlug]/page.tsx:111`; inventaris: 0 van 172 lessen met `reviewedAt`, `contentVersion` 1 en `updatedAt` 2026-10-01 bij alle cursussen; git: laatste wijziging lessen 30-11-2026 | C, O | P1 | technisch |
| INV-06 | **Gedachtestreepjes in gerenderde paginatitels** ondanks het besluit ze te verwijderen: elke gratis les ("AI zonder jargon — gratis les uit …"), alle 37 begrippen ("— betekenis en voorbeeld") en alle 19 toolprofielen ("— wat het is en voor wie"). Ook in de juridische pagina's en in de 37 downloadbestanden. | `courses/[slug]/preview/[lesson]/page.tsx:29`, `glossary/[term]/page.tsx:21`, `tools/[slug]/page.tsx:21`, `privacy/page.tsx:16`, `abonnementsvoorwaarden/page.tsx:9`, `terms/page.tsx:36`; scan-titels | C, O | P2 | quick win |
| INV-07 | **Drie soorten "tools" onder één woord.** "Tools" is in de publieke navigatie een toolgids (19 productprofielen) met daarboven 4 interactieve hulpmiddelen; in de app is "Tools" iets anders (`/app/tools`, 360 woorden). De keuzehulp en checklist linken niet naar een cursus. | `config/navigation.ts:27,40`; `/tools`, `/app/tools`; Bijlage F | C, O | P3 | structureel ontwerp |
| INV-08 | **Zwak gekoppelde pagina's.** `/stories` (drie voorbeeldtrajecten) wordt alleen vanaf de homepage gelinkt, niet in navigatie of footer. `/for-business` stuurt door naar `/teams` maar staat als eigen URL in de sitemap. Er is geen publieke zoekfunctie (alleen in de app, `CommandMenu`). | grep op `/stories` (alleen `(marketing)/page.tsx`); `sitemap.xml` bevat `/for-business`; scan `/for-business` → `/teams` | C, O | P3 | quick win |
| INV-09 | **Video-belofte zonder video.** 13 lessen dragen een video-object en de soort "Watch me build" of "Build with me", maar alle 13 zijn placeholders; in scènelessen wordt de videokop niet eens getoond. De productiescripts zijn intussen inhoudelijk verouderd (zie CE-01). | `02-ai-assistenten.ts:95` e.a. (`provider: "placeholder"`), `[lessonSlug]/page.tsx:134` (video alleen in tekstles-kop) | C | P2 | strategisch |
| INV-10 | **Niet-gevonden-pagina** zegt "Deze pagina liep niet helemaal voor." Woordspeling op de merknaam, maar voor taalniveau B1 onduidelijk; ook bij een onbekende verificatiecode (`/verify/...`) en bij een gesloten les in de preview. | `src/app/not-found.tsx:15`; scan `/bestaat-niet`, `/verify/ONBEKEND` | O | P3 | quick win |
| INV-11 | **Werkelijke lesvolgorde en de verwijzing "Volgende les" in de tekst lopen uiteen** in 1 van de 163 gevallen door een terminologiebesluit: de MDX noemt "Briefing, opzet, concept", de les heet "Briefing, outline, concept". | `ai-content/contentpijlers-kiezen.mdx:81` tegenover `05-ai-content.ts:45` | C | P3 | contentrework |

## 3. Route-inventaris

Legenda: **Status** zoals gezien in de scan (200, 404, of doorgestuurd →). **Titel** is de gerenderde `<title>` zonder het achtervoegsel " · Human Ahead". **CTA** is de primaire knop. Kwaliteitsnoot, UX-probleem, contentgat en duplicatie zo kort mogelijk; details in de rapporten C, D en E van deze audit.

### 3.1 Marketing (publiek)

| URL | Status | Titel | h1 (kernboodschap) | Doelgroep / journey | Doel | Primaire CTA | Kwaliteit en UX | Contentgat | Duplicatie | Prio |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 200 | Human Ahead · Leer AI door te zien hoe het werkt | "Minder handwerk. Meer ondernemen." met wisselend woord (mailwerk, offertegedoe, zoekwerk, overtypen) | ondernemer; C, deels A | propositie, eerste les starten | Start de eerste les gratis → `/courses/ai-voor-ondernemers/preview/ai-zonder-jargon` | Eén duidelijke CTA. De h1 heeft een verborgen tekst voor schermlezers ("Minder handwerk. Meer ondernemen. Leer AI door te zien hoe het werkt.", `CampaignHero.tsx:166`); de zichtbare kop wisselt van woord. | Geen ingang voor journey B (professional die wil meepraten); AI-geletterdheid als waarde ontbreekt in de hero | h2 "Begin gratis. Word lid als het je helpt." staat ook als h1 op `/pricing` | P1 |
| `/academy` | 200 | Zo werkt leren | "Leer AI door te zien hoe het werkt." | A, C | uitleg lesvorm, leerroutes | Start de eerste les gratis | Goed overzicht (routes, ruggengraat van een les, eindprojecten) | Zegt niet dat 2 lessen geen podium hebben | h1 = tweede regel van de home-title | P2 |
| `/courses` | 200 | Cursussen | "Negen cursussen, elk met een eindproject voor je bedrijf." | A, B, C | cursus kiezen | Start de eerste les gratis | Filter op route ("Kies een route op je doel") | Geen keuzehulp op niveau of voorkennis voor journey B | | P2 |
| `/courses/<cursus>` (9) | 9 × 200 | cursustitel | cursustitel | per cursus | inschrijven / gratis les | Start de eerste les gratis → eerste gratis les | Duur berekend; toont "gecontroleerd 1 oktober 2026 · versie 1" | Geen links naar artikelen, begrippen, tools of playbooks van dezelfde cursus | Studieduur wijkt af van intro (INV-04) | P1 |
| `/courses/<cursus>/preview/<les>` (11 gratis) | 11 × 200; betaalde les → 404 | "<les> — gratis les uit <cursus>" | lestitel | A, C | les zonder account | Start de les (podium); bij de tekstles: "Bewaar je voortgang en ga verder" → `/register` | Werkt zonder account. Gedachtestreepje in titel. Tekstles (`machine-learning-…`) gedraagt zich anders | | | P1 |
| `/about` | 200 | Over ons | "Technologie hoort mensen vooruit te helpen." | alle | vertrouwen | Start de eerste les gratis | Kort (316 woorden); verwijst naar `/redactie`. Belooft "We vermelden bij elke tekst wanneer die voor het laatst is gecontroleerd", maar die datum klopt niet voor de lessen (INV-05) | Makers staan alleen als "Human Ahead Redactie", zonder namen of vakachtergrond; mager voor journey B | | P2 |
| `/stories` | 200 | Voorbeeldtrajecten | "Zo ziet een traject eruit." | C | herkenning | Start de eerste les gratis | Duidelijk als fictief gemarkeerd | Geen echte gebruikerservaringen (terecht niet verzonnen) | Zelfde drie bedrijven als in de lessen | P3 |
| `/membership` | 200 | Lidmaatschap: alle cursussen, toegepast op je bedrijf | "Alle cursussen, toegepast op je eigen bedrijf." | C | lid worden | Start de eerste les gratis; daarna Word lid | Lang (1.028 woorden, 10 secties) | | Secties overlappen met home en `/pricing` | P2 |
| `/pricing` | 200 | Prijzen | "Begin gratis. Word lid als het je helpt." | C, B | plan kiezen | Begin gratis / Word lid (scan pakte schakelaar "Per jaar") | Compact | | h1 = h2 op home | P2 |
| `/teams` | 200 | Met je team leren | "Alle cursussen voor je hele team, met overzicht." | B | teamaanvraag | Plan een gesprek → `#contact` (formulier, niet verstuurd) | Kort (252 woorden) | Geen inhoudelijke route voor teams of leidinggevenden | | P2 |
| `/for-business` | → `/teams` | | | | | | Doorsturen werkt | | Staat als eigen URL in de sitemap | P3 |
| `/contact` | 200 | Contact en support | "Een mens antwoordt." | alle | contact | Verstuur (formulier, niet verstuurd) | | | | P3 |
| `/redactie` | 200 | Redactie en werkwijze | "Hoe we werken." | B | vertrouwen | geen | Belooft o.a. "Primaire bronnen eerst" en "Gedateerd en gecontroleerd" | De 18 artikelen bevatten geen enkele externe bron (I-content-engineering CE-05) | | P1 |
| `/privacy`, `/cookies`, `/terms`, `/disclaimer`, `/abonnementsvoorwaarden` | 5 × 200 | Privacyverklaring, Cookieverklaring, Algemene voorwaarden, Disclaimer, Abonnements- en annuleringsvoorwaarden | idem | alle | juridisch | geen | Gedachtestreepjes in lopende tekst (`privacy/page.tsx:16,29,44`, `terms/page.tsx:36`, `abonnementsvoorwaarden/page.tsx:9`) | Bedrijfsgegevens deels "[INVULLEN]" (`config/company.ts:34`) | | P2 |

### 3.2 Kennisplatform (publiek)

| URL | Status | Titel | h1 | Journey | Doel | Primaire CTA | Kwaliteit en UX | Contentgat | Duplicatie | Prio |
|---|---|---|---|---|---|---|---|---|---|---|
| `/blog` | 200 | Blog | "Wat verandert, en wat je ermee doet." | A, B, C | actualiteit | geen primaire knop (wel `LessonNudge`) | Toont alle 18, uitgelicht bovenaan | "Blog = actualiteit" wordt niet waargemaakt: alle 18 gepubliceerd 1 tot 4 oktober, geen enkele bijgewerkt | Toont ook alle 10 gidsen | P2 |
| `/blog/<slug>` (18) | 18 × 200 | artikeltitel | artikeltitel | per artikel | begrijpen, naar cursus | Bekijk de cursus → `/courses/<relatedCourse>` | 1.460 tot 2.300 woorden, direct antwoord bovenaan, TOC | Geen bronnen of externe links (0 van 18) | 10 artikelen bestaan ook op `/guides/<slug>` | P1 |
| `/guides` | 200 | Gidsen | "Uitleg die je kunt gebruiken." | A, B | diepgaand begrijpen | geen | Drie uitgelicht + zeven | Gidsdefinitie hangt aan categorie (INV-02) | Zelfde artikelen als blog | P2 |
| `/guides/<slug>` (10 bestaand) | 10 × 200, 8 × 404 | artikeltitel | artikeltitel | | | Bekijk de cursus | Canonical naar `/blog/<slug>`; bij een 404 blijft de artikeltitel in `<title>` staan | | volledig dubbel met blog | P3 |
| `/glossary` | 200 | Begrippen | "AI uitgelegd zonder jargon." | A, B | begrippen opzoeken | geen (letterindex) | Alfabetisch, 37 links | Ontbreken o.a. human-in-the-loop, guardrails, answer engine, citatie, AVG, AI Act, bias, prompt injection (wel in lessen gebruikt) | | P1 |
| `/glossary/<term>` (37) | 37 × 200 | "<term> — betekenis en voorbeeld" | term | A, B | definitie, voorbeeld, gerelateerd | geen | Kort (58 tot 137 woorden), wel voorbeeld en relaties | Geen bron, geen controledatum, 7 begrippen zonder cursuskoppeling | 64 inline `<Definition>`-blokken in lessen en artikelen herhalen begrippen met andere tekst | P2 |
| `/tools` | 200 | Tools | "Welke tool voor welk werk." | C | tool kiezen | geen | Categorieën en 4 interactieve hulpmiddelen | | | P3 |
| `/tools/<slug>` (19) | 19 × 200 | "<tool> — wat het is en voor wie" | toolnaam | C | profiel | geen | 83 tot 141 woorden, alle "gecontroleerd 1 oktober 2026" | Prijzen, versies en datum van controle verlopen snel (reviewtermijn 90 dagen loopt eind december af) | Supabase, Vercel, n8n en Make staan als begrip én als tool | P2 |
| `/tools/geo-checklist` | 200 | Checklist voor AI-zoeken | "Hoe klaar is je pagina voor AI-zoeken?" | C | zelfcheck | (afvinklijst) | Werkt | Geen link naar de SEO+GEO-cursus | Overlapt met `/app/visibility/audit` en materiaal `geo-audit-checklist.md` | P2 |
| `/tools/keuzehulp` | 200 | Keuzehulp voor AI-tools | "Welke soort tool past bij jouw situatie?" | C | tool kiezen | (keuzeknoppen) | Werkt | Geen cursuslink | Overlapt met playbook `ai-tool-kiezen-voor-je-bedrijf` en artikel `ai-tools-kiezen-zonder-20-abonnementen` | P3 |
| `/tools/kostencalculator` | 200 | AI-kostencalculator | "Wat levert automatiseren van één taak op?" | C | rendement | geen | Werkt | | Overlapt met materiaal `roi-rekenblad.md` | P3 |
| `/tools/use-cases` | 200 | Voorbeelden van AI-toepassingen | "Twintig toepassingen die in een klein bedrijf werken." | C | inspiratie | geen | Filterbaar | | Overlapt met artikel "10 processen…" en de automatiseringskaart | P3 |
| `/playbooks` | 200 | Playbooks | "Weet je niet waar je moet beginnen? Kies een stappenplan." | C | snel aan de slag | geen | 8 stappenplannen | | | P3 |
| `/playbooks/<slug>` (8) | 8 × 200 | playbooktitel | idem | C | één werksessie | Bekijk de cursus | 193 tot 331 woorden | | Dezelfde 8 staan ook in de app (`/app/playbooks/<slug>`) | P3 |

### 3.3 Registratie en conversie

| URL | Status | Titel | h1 | Journey | Doel | Primaire CTA | Opmerking | Prio |
|---|---|---|---|---|---|---|---|---|
| `/register` | 200 | Account maken | "Begin gratis" | A, C | account | Account aanmaken (niet verstuurd) | "Geen betaalgegevens nodig" | P2 |
| `/login` | 200 | Inloggen | "Inloggen" | | | Inloggen (niet verstuurd) | Ook eindpunt van elke `/admin`-route zonder rechten | P3 |
| `/forgot-password` | 200 | Wachtwoord vergeten | idem | | | Stuur me een link | | P3 |
| `/demo` | → `/app?tour=1` | | | A, B, C | ingevulde demo | | Zet een ondertekende cookie; `/demo?exit=1` → `/register?from=demo` (niet getest) | P2 |
| `/auth/callback`, `/unsubscribe` | niet geopend | | | | | | `/unsubscribe` zonder token geeft 400 (curl) | P3 |
| `/suspended` | 200 | Account geblokkeerd | "Dit account is tijdelijk geblokkeerd" | | | | | P3 |
| `/verify/<code>`, `/certificate/<id>` | demo-code 200; onbekend 404; `/certificate/x` → `/verify/x` | Bewijs niet gevonden | niet-gevonden-tekst | B | bewijs controleren | Ga naar Human Ahead | Zie INV-10 | P3 |

### 3.4 App en LMS (demo-sessie)

| URL | Status | Titel | h1 | Journey | Doel | Primaire CTA | Opmerking | Prio |
|---|---|---|---|---|---|---|---|---|
| `/app` | 200 | Vandaag | "Goedenavond, Sam." | A, B, C | verder leren | Ga verder → laatst geopende les | 174 woorden; demo toont "Begin gratis" in de kop van de lesspeler, ook voor lid Sam ([inv-bouwles-regels.jpg](img/inv-bouwles-regels.jpg)) | P2 |
| `/app/onboarding` | → `/app` (demo is al onboard) | | | | | | Onboardingvragen niet doorlopen | P3 |
| `/app/onboarding/klaar` | 200 | Jouw startpunt | "Dit is waar je begint." | A, C | eerste les | Start je eerste les → `ai-zonder-jargon` | | P2 |
| `/app/learn` (`/app/courses` stuurt hierheen) | 200 | Leren | "Leren" | | cursus kiezen | geen | Duur berekend | P3 |
| `/app/courses/<cursus>` (9) | 9 × 200 | cursustitel | cursustitel | | overzicht modules | geen primaire knop gevonden | 183 tot 300 woorden | P2 |
| `/app/courses/<cursus>/intro` (9) | 9 × 200 | "Introductie: <cursus>" | probleemkop uit `course-intros.ts` | | waarom, wat, hoe, opbrengst | Volgende | Toont `hours` uit het cursusbestand (INV-04) | P1 |
| `/app/courses/<cursus>/<les>` (172) | 172 × 200 | lestitel | lestitel | | les volgen | Start de les (170) / Volgende stap (2 tekstlessen) | 214 tot 406 woorden in beeld; MDX ingeklapt als verdieping | P1 (INV-01) |
| `/app/courses/<cursus>/quiz/<module>` (63) | 63 × 200 | Controleer jezelf | "Modulequiz" | | begrip toetsen | Quiz inleveren | Alle 63 dezelfde titel en h1, zonder modulenaam | P2 |
| `/app/paths/<route>` (5) | 5 × 200 | routenaam | routenaam | A, C | leerroute volgen | geen | 76 tot 97 woorden; geen publieke tegenhanger | P2 |
| `/app/templates` en `/app/templates/<naam>` (37) | 38 × 200 | Materiaal / materiaaltitel | idem | C | sjabloon gebruiken | Kopieer prompts / download | In-app weergave leest de actuele bron; de downloads zijn verouderd (CE-03) | P1 |
| `/app/playbooks`, `/app/playbooks/<slug>` (8) | 9 × 200 | Stappenplannen / titel | idem | C | uitvoeren | geen | Zelfde inhoud als publiek | P3 |
| `/app/execute` | 200 | Uitvoeren | "Uitvoeren" | C | taken | geen | 135 woorden | P3 |
| `/app/growth` | 200 | Groei | "Groei" | C | voortgang en zichtbaarheid | Ga verder → `/app/execute` | | P3 |
| `/app/visibility`, `/audit`, `/setup` | 3 × 200 | AI-zichtbaarheid, Vindbaarheidscheck, AI-verkeer koppelen | idem / "Bezoek uit AI meten" | C | meten | Start de check | Lege waarden als "—" | P3 |
| `/app/scan` | 200 | AI-kansenscan | "Kijk waar AI in je bedrijf het meest helpt." | C | startpunt kiezen | Volgende | Alleen bereikbaar via `/app` en onboarding | P2 |
| `/app/tools` | 200 | Tools | "Tools" | C | | geen | Andere betekenis dan publiek `/tools` (INV-07) | P3 |
| `/app/achievements` | 200 | Prestaties | "Wat je hebt laten zien" | | motivatie | Bekijken en delen → `/verify/demo-…` | | P3 |
| `/app/certificates` | 200 | Certificaten | "Certificaten" | B | bewijs | Bekijken | | P3 |
| `/app/bookmarks` | 200 | Opgeslagen | "Opgeslagen" | | | | 37 woorden | P3 |
| `/app/billing`, `/app/billing/receipt/<id>` | 200 / niet geopend | Lidmaatschap | "Lidmaatschap" | C | abonnement | | Niet doorlopen (geen betalingen) | P3 |
| `/app/profile`, `/app/settings` | 200 | Profiel, Instellingen | idem | | | Opslaan (niet gebruikt) | | P3 |
| `/app/scene-preview/<id>` | 200 met niet-gevonden-tekst | Scène-voorvertoning | niet-gevonden-tekst | intern | | | In productie bewust uit (`notFound()`), maar status 200 | P3 |

### 3.5 Beheer (niet geopend)

| URL | Wat de code doet | Opmerking | Prio |
|---|---|---|---|
| `/admin` | dashboard met blokkades (bedrijfsgegevens, e-mail) | doorgestuurd naar `/login?next=/admin` | |
| `/admin/content` | lijst artikelen, playbooks, begrippen; status en controledatum aanpassen in Supabase | lessen en scènes ontbreken; zie CE-04 | P2 |
| `/admin/review` | reviewwachtrij op controledatum (tools 90 dagen, rest 180) | lessen tellen alleen mee als ze `reviewedAt` hebben (0 van 172); scènes, werkstukken en begrippen niet | P1 |
| `/admin/courses` | cursusstatus overschrijven | tweede bron voor status naast de repo | P2 |
| `/admin/users`, `/admin/users/<id>`, `/admin/support`, `/admin/audit`, `/admin/tools` | gebruikers, leads, auditlog, hulpmiddelen | buiten deze opdracht | |

### 3.6 Overig en machineleesbaar

| URL | Status | Opmerking |
|---|---|---|
| `/sitemap.xml` | 200, 127 URL's | bevat `/for-business` (doorsturing) en de 11 gratis lessen; geen `/guides/<slug>` (terecht, canonical) |
| `/robots.txt` | 200 | |
| `/llms.txt` | 200 | somt cursussen en artikelen op met hun direct antwoord |
| `/api/analytics`, `/api/billing/webhook`, `/api/cron/daily`, `/api/integrations/ga4/*`, `/api/visibility/collect` | niet geopend | servereindpunten |
| Canonical lokaal | `http://localhost:3210/...` | komt uit `NEXT_PUBLIC_SITE_URL ?? "http://localhost:3210"` (`config/site.ts:8`); live is het `https://human-ahead.vercel.app` |

## 4. Navigatie en structuur in één oogopslag

- **Publieke navigatie** (`config/navigation.ts:9-31`): Leren (Cursussen, Zo werkt leren, Leerroutes → `/academy#paths`, Probeer een gratis les), Lidmaatschap, Kennis (Gidsen, Blog, Playbooks, Tools, Begrippen), Prijzen. Leerroutes hebben publiek geen eigen pagina, alleen een anker.
- **App-navigatie** (`navigation.ts:33-43`): Vandaag, Leren, Uitvoeren, Groei, AI-zichtbaarheid, Playbooks, Tools, Opgeslagen, Prestaties. Materiaal (`/app/templates`), de kansenscan en certificaten staan er niet in.
- **Ingang voor de gratis les** staat hard gecodeerd op twee plekken (`components/marketing/funnel.tsx:13`, `config/navigation.ts:16`).
- **Journey B** (professional) heeft geen eigen ingang: geen route, geen landingspagina, `/teams` gaat over facturering en overzicht, niet over leerinhoud (zie rapport B van deze audit).

---

De bijlagen hieronder zijn gegenereerd uit de repo (`scratchpad/audit-scripts/inv/gen-tables.mjs` op `inventory.json`) en dienen als naslag voor de andere rapporten.

## Bijlage A. Cursussen

| # | Cursus | Slug | Niveau | Modules | Lessen | Minuten | Uren (veld `hours`) | Uren (berekend, landingspagina) | Gratis lessen | Quizvragen | Materialen | Eindproject (bouwt) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | AI voor ondernemers | `ai-voor-ondernemers` | beginner | 5 | 21 | 344 | 4–5 uur | ongeveer 6 uur | 2 | 16 | 3 | Mijn AI-kansenkaart (AI-kansenkaart) |
| 2 | Werken met ChatGPT, Claude & AI-assistenten | `ai-assistenten` | beginner | 6 | 21 | 400 | 5–6 uur | ongeveer 7 uur | 2 | 18 | 4 | Mijn bedrijfs-AI-assistent (Bedrijfs-AI-assistent) |
| 3 | SEO + GEO: gevonden worden in Google én AI | `seo-geo-ai-search` | gevorderd | 11 | 39 | 750 | 10–12 uur | ongeveer 13 uur | 1 | 32 | 5 | Vindbaarheidsplan voor Google en AI (Vindbaarheidsplan voor Google en AI) |
| 4 | Marketing met AI | `ai-marketing` | gevorderd | 6 | 18 | 369 | 6–7 uur | ongeveer 6 uur | 1 | 12 | 4 | Groeicampagne van 30 dagen (Groeicampagne van 30 dagen) |
| 5 | Content maken met AI | `ai-content` | gevorderd | 7 | 14 | 346 | 6–8 uur | ongeveer 6 uur | 1 | 11 | 4 | Contentplan van 30 dagen (Contentplan van 30 dagen) |
| 6 | Automatiseren met AI, n8n & Make | `ai-automatiseren` | gevorderd | 7 | 18 | 383 | 7–9 uur | ongeveer 6 uur | 1 | 10 | 4 | Mijn eerste AI-automatisering (Werkende automatisering) |
| 7 | Bouwen met AI: Lovable, API's, MCP & moderne apps | `bouwen-met-ai` | gevorderd | 7 | 14 | 281 | 7–9 uur | ongeveer 5 uur | 1 | 8 | 3 | Mijn eerste bedrijfsapp met AI (Werkend AI-prototype) |
| 8 | AI voor klantcontact | `ai-klantcontact` | gevorderd | 7 | 13 | 305 | 6–7 uur | ongeveer 5 uur | 1 | 7 | 4 | Blauwdruk voor AI-klantenservice (Blauwdruk voor AI-klantenservice) |
| 9 | AI organiseren in je bedrijf | `ai-operating-system` | gevorderd | 7 | 14 | 335 | 6–8 uur | ongeveer 6 uur | 1 | 7 | 6 | Mijn AI-roadmap (AI-roadmap voor 90 dagen) |
| | **Totaal** | | | **63** | **172** | **3513** | | | **11** | **121** | **37** | 9 |

## Bijlage B. Modules

| Cursus | # | Module | Slug | Lessen | Quizvragen (soorten) |
|---|---|---|---|---|---|
| 1 | 1 | Wat AI eigenlijk is | `wat-ai-eigenlijk-is` | 4 | 4 (single 2, scenario 1, reflection 1) |
| 1 | 2 | Het nieuwe AI-landschap | `het-nieuwe-ai-landschap` | 5 | 3 (single 1, scenario 1, truefalse 1) |
| 1 | 3 | De belangrijkste modellen | `de-belangrijkste-modellen` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 1 | 4 | Waar AI waarde oplevert | `waar-ai-waarde-oplevert` | 4 | 3 (scenario 1, single 1, reflection 1) |
| 1 | 5 | Vind je eerste use cases | `vind-jouw-eerste-use-cases` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 2 | 1 | Goede instructies geven | `goede-instructies-geven` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 2 | 2 | Context is belangrijker dan trucs | `context-is-belangrijker-dan-trucs` | 3 | 3 (single 1, scenario 1, reflection 1) |
| 2 | 3 | Promptpatronen | `prompt-patterns` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 2 | 4 | AI als sparringpartner | `ai-als-sparringpartner` | 3 | 3 (single 1, truefalse 1, reflection 1) |
| 2 | 5 | Projecten en herbruikbare assistenten | `projects-en-herbruikbare-assistenten` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 2 | 6 | Betrouwbaarheid | `betrouwbaarheid` | 3 | 3 (scenario 1, single 1, reflection 1) |
| 3 | 1 | Zoeken verandert | `search-verandert` | 3 | 3 (truefalse 1, single 1, reflection 1) |
| 3 | 2 | SEO-fundamenten blijven belangrijk | `seo-fundamentals-blijven-belangrijk` | 3 | 3 (single 1, scenario 1, reflection 1) |
| 3 | 3 | GEO: Generative Engine Optimization | `geo` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 3 | 4 | Schrijven voor mensen, zoekmachines en AI | `schrijven-voor-mensen-search-en-ai` | 3 | 3 (single 1, scenario 1, reflection 1) |
| 3 | 5 | Gestructureerde data | `structured-data` | 3 | 3 (truefalse 1, scenario 1, reflection 1) |
| 3 | 6 | AI-verkeer meten | `ai-traffic-meten` | 6 | 3 (single 1, scenario 1, reflection 1) |
| 3 | 7 | AI-zichtbaarheid meten | `ai-visibility-meten` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 3 | 8 | Je kanalen klaar maken voor AI | `je-kanalen-ai-ready-maken` | 3 | 3 (truefalse 1, scenario 1, reflection 1) |
| 3 | 9 | Content die wordt gebruikt als bron | `content-dat-wordt-gebruikt-als-bron` | 3 | 3 (single 1, scenario 1, reflection 1) |
| 3 | 10 | Concurrenten analyseren | `concurrenten-analyseren` | 3 | 2 (single 1, reflection 1) |
| 3 | 11 | GEO-audit en groeisysteem | `geo-audit-en-groeisysteem` | 4 | 3 (single 1, scenario 1, reflection 1) |
| 4 | 1 | AI-marketingstrategie | `ai-marketingstrategie` | 3 | 2 (single 1, reflection 1) |
| 4 | 2 | Klantonderzoek | `klantonderzoek` | 4 | 2 (scenario 1, single 1) |
| 4 | 3 | Positionering en boodschap | `positionering-en-messaging` | 3 | 2 (single 1, reflection 1) |
| 4 | 4 | Campagneontwikkeling | `campagneontwikkeling` | 3 | 2 (scenario 1, reflection 1) |
| 4 | 5 | Personalisatie | `personalisatie` | 2 | 2 (scenario 1, reflection 1) |
| 4 | 6 | Meting | `meting` | 3 | 2 (single 1, reflection 1) |
| 5 | 1 | Strategie vóór generatie | `strategie-voor-generatie` | 2 | 2 (single 1, reflection 1) |
| 5 | 2 | Schrijven met AI | `schrijven-met-ai` | 3 | 2 (scenario 1, reflection 1) |
| 5 | 3 | Merkstemsysteem | `merkstemsysteem` | 2 | 2 (single 1, reflection 1) |
| 5 | 4 | Beeld | `beeld` | 2 | 2 (scenario 1, reflection 1) |
| 5 | 5 | Video en audio | `video-en-audio` | 2 | 1 (single 1) |
| 5 | 6 | Repurposing | `repurposing` | 1 | 1 (single 1) |
| 5 | 7 | Contentworkflow | `contentworkflow` | 2 | 1 (reflection 1) |
| 6 | 1 | Denk in workflows, niet in tools | `denk-in-workflows` | 3 | 2 (scenario 1, single 1) |
| 6 | 2 | No-code automatisering | `no-code-automatisering` | 2 | 1 (single 1) |
| 6 | 3 | Webhooks en API's | `webhooks-en-apis` | 2 | 1 (single 1) |
| 6 | 4 | AI toevoegen | `ai-toevoegen` | 2 | 1 (scenario 1) |
| 6 | 5 | Agents versus workflows | `agents-versus-workflows` | 3 | 2 (scenario 1, reflection 1) |
| 6 | 6 | Betrouwbaarheid | `betrouwbaarheid` | 3 | 2 (scenario 1, single 1) |
| 6 | 7 | Bouwen | `bouwen` | 3 | 1 (reflection 1) |
| 7 | 1 | AI verandert hoe software wordt gemaakt | `ai-verandert-softwarecreatie` | 2 | 1 (single 1) |
| 7 | 2 | Apps bouwen in Lovable-stijl | `lovable-stijl-app-bouwen` | 2 | 1 (single 1) |
| 7 | 3 | De lagen van een moderne webapp | `moderne-webstack` | 1 | 1 (single 1) |
| 7 | 4 | API's | `apis` | 2 | 1 (single 1) |
| 7 | 5 | MCP: Model Context Protocol | `mcp` | 3 | 2 (single 1, scenario 1) |
| 7 | 6 | Database en Supabase | `database-en-supabase` | 2 | 1 (single 1) |
| 7 | 7 | Beveiliging | `beveiliging` | 2 | 1 (scenario 1) |
| 8 | 1 | Waar AI helpt | `waar-ai-helpt` | 2 | 1 (single 1) |
| 8 | 2 | Kennis komt eerst | `kennis-komt-eerst` | 2 | 1 (scenario 1) |
| 8 | 3 | Chatbots en assistenten | `chatbots-en-assistenten` | 2 | 1 (scenario 1) |
| 8 | 4 | RAG, conceptueel | `rag-conceptueel` | 1 | 1 (truefalse 1) |
| 8 | 5 | Escalatie | `escalatie` | 2 | 1 (scenario 1) |
| 8 | 6 | Toon en klantervaring | `toon-en-klantervaring` | 2 | 1 (single 1) |
| 8 | 7 | Meting | `meting` | 2 | 1 (reflection 1) |
| 9 | 1 | Stop met losse tools | `stop-met-losse-tools` | 2 | 1 (single 1) |
| 9 | 2 | AI-volwassenheid | `ai-volwassenheid` | 2 | 1 (scenario 1) |
| 9 | 3 | AI-governance | `governance` | 2 | 1 (single 1) |
| 9 | 4 | Privacy en beveiliging | `privacy-en-beveiliging` | 2 | 1 (scenario 1) |
| 9 | 5 | Mensen en AI | `mensen-en-ai` | 2 | 1 (single 1) |
| 9 | 6 | ROI | `roi` | 2 | 1 (scenario 1) |
| 9 | 7 | AI-roadmap | `ai-roadmap` | 2 | 1 (reflection 1) |

## Bijlage C. Lessen (172)

Kolommen: **Vorm** = scène (podium) of tekst (alleen MDX). **Stappen/momenten** = scènestappen en leermomenten (`story`). **Check** = controlevragen in de scène (`choice`). **Oefening** = oefening op het podium (`practice`) of voorspelling (`predict`). **Werkstuk** = versies van het werkstuk. **MDX** = woorden in de verdiepingstekst. Herkomst: C (repo), routes O (alle 172 lesroutes gaven 200 met één h1 in de demo).

### 1. AI voor ondernemers

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 Wat AI eigenlijk is** | | | | | | | | | | | |
| 1 | AI zonder jargon | `ai-zonder-jargon` | lees | 12 | ja | scène | 7/17 | 1 | voorspel 4 | 6 | 993 |  |
| 2 | Machine learning, generatieve AI en LLM's | `machine-learning-generatieve-ai-en-llms` | lees | 14 | ja | **tekst** | - | - | - | - | 1130 |  |
| 3 | Waarom AI geen database of zoekmachine is | `waarom-ai-geen-database-of-zoekmachine-is` | lees | 12 |  | scène | 8/21 | 1 | - | 6 | 1039 |  |
| 4 | Hallucinaties, waarschijnlijkheid en betrouwbaarheid | `hallucinaties-waarschijnlijkheid-en-betrouwbaarheid` | oefening | 20 |  | **tekst** | - | - | - | - | 1203 |  |
| | **M2 Het nieuwe AI-landschap** | | | | | | | | | | | |
| 5 | Chatbots en AI-assistenten | `chatbots-en-ai-assistants` | lees | 10 |  | scène | 8/20 | 1 | - | 6 | 1093 |  |
| 6 | Multimodale AI | `multimodale-ai` | lees | 10 |  | scène | 7/20 | 1 | - | 5 | 1193 |  |
| 7 | Reasoning-modellen | `reasoning-modellen` | lees | 12 |  | scène | 8/20 | 1 | - | 6 | 1136 |  |
| 8 | AI-agents | `ai-agents` | uitleg | 14 |  | scène | 5/13 | 1 | - | 4 | 868 |  |
| 9 | AI, AGI en superintelligentie | `ai-agi-en-superintelligence` | lees | 12 |  | scène | 8/20 | 1 | - | 6 | 1116 |  |
| | **M3 De belangrijkste modellen** | | | | | | | | | | | |
| 10 | Het speelveld: OpenAI, Anthropic, Google en open modellen | `het-speelveld-openai-anthropic-google-en-open-modellen` | lees | 14 |  | scène | 8/20 | 1 | - | 6 | 1220 |  |
| 11 | AI-zoekmachines | `search-first-ai-producten` | lees | 10 |  | scène | 8/20 | 1 | - | 6 | 1222 |  |
| 12 | Acht criteria om een model te kiezen | `acht-criteria-om-een-model-te-kiezen` | uitleg | 15 |  | scène | 6/16 | 1 | - | 5 | 1246 |  |
| 13 | Kies je eigen standaardtool | `kies-je-eigen-standaardtool` | oefening | 25 |  | scène | 8/20 | 1 | - | 7 | 1028 |  |
| | **M4 Waar AI waarde oplevert** | | | | | | | | | | | |
| 14 | Marketing, sales en service | `marketing-sales-en-service` | lees | 14 |  | scène | 6/14 | 1 | - | 5 | 1306 |  |
| 15 | Bedrijfsvoering, administratie en onderzoek | `operations-administratie-en-research` | lees | 14 |  | scène | 8/20 | 1 | - | 7 | 1418 |  |
| 16 | Content, software en kenniswerk | `content-software-en-kenniswerk` | lees | 14 |  | scène | 8/19 | 1 | - | 5 | 1601 |  |
| 17 | Gebruik hier geen AI voor | `gebruik-hier-geen-ai-voor` | lees | 10 |  | scène | 8/18 | 1 | - | 6 | 915 |  |
| | **M5 Vind je eerste use cases** | | | | | | | | | | | |
| 18 | De impact × inspanning-matrix | `de-impact-inspanning-matrix` | uitleg | 12 |  | scène | 6/16 | 1 | - | 5 | 1328 |  |
| 19 | Tien kansen voor je bedrijf | `tien-kansen-voor-je-bedrijf` | oefening | 35 |  | scène | 8/19 | 1 | - | 7 | 1245 |  |
| 20 | Rangschikken en kiezen | `rangschikken-en-kiezen` | oefening | 25 |  | scène | 8/18 | 1 | - | 6 | 1406 |  |
| 21 | Eindproject: Mijn AI-kansenkaart | `eindproject-mijn-ai-opportunity-map` | eindproject | 40 |  | scène | 8/17 | 1 | - | 7 | 1726 |  |

### 2. Werken met ChatGPT, Claude & AI-assistenten

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 Goede instructies geven** | | | | | | | | | | | |
| 1 | Hoe werkt een AI-assistent? | `hoe-werkt-een-ai-assistent` | uitleg | 10 | ja | scène | 8/23 | - | - | 6 | 440 |  |
| 2 | Waarom context belangrijker is dan de perfecte prompt | `waarom-context-belangrijker-is-dan-de-perfecte-prompt` | lees | 12 | ja | scène | 8/20 | 2 | - | 5 | 967 |  |
| 3 | De zes onderdelen van een briefing | `de-zes-onderdelen-van-een-briefing` | uitleg | 15 |  | scène | 8/19 | 1 | - | 7 | 1445 |  |
| 4 | Bouw je eerste briefing | `bouw-je-eerste-briefing` | oefening | 25 |  | scène | 8/18 | 1 | - | 6 | 1117 |  |
| | **M2 Context is belangrijker dan trucs** | | | | | | | | | | | |
| 5 | Het contextvenster uitgelegd | `het-contextvenster-uitgelegd` | lees | 12 |  | scène | 8/19 | 1 | - | 5 | 1117 |  |
| 6 | Bijlagen, projectkennis en gespreksstatus | `bijlagen-projectkennis-en-gespreksstatus` | uitleg | 14 |  | scène | 6/18 | 1 | - | 5 | 1289 |  |
| 7 | Een gestructureerde briefing schrijven | `een-gestructureerde-briefing-schrijven` | oefening | 25 |  | scène | 8/18 | 1 | - | 7 | 1175 |  |
| | **M3 Promptpatronen** | | | | | | | | | | | |
| 8 | Herschrijven, samenvatten en analyseren | `herschrijven-samenvatten-en-analyseren` | uitleg | 16 |  | scène | 6/17 | 1 | - | 5 | 1306 |  |
| 9 | Vergelijken, genereren en bekritiseren | `vergelijken-genereren-en-bekritiseren` | uitleg | 16 |  | scène | 8/19 | 1 | - | 7 | 1403 |  |
| 10 | Extraheren, transformeren, classificeren en plannen | `extraheren-transformeren-classificeren-en-plannen` | uitleg | 16 |  | scène | 8/17 | 1 | - | 6 | 1496 |  |
| 11 | Bouw je patroonbibliotheek | `bouw-je-patroonbibliotheek` | oefening | 30 |  | scène | 8/18 | 1 | - | 5 | 1010 |  |
| | **M4 AI als sparringpartner** | | | | | | | | | | | |
| 12 | Concept → kritiek → verbeteren → controleren | `concept-kritiek-verbeteren-controleren` | uitleg | 14 |  | scène | 6/16 | 1 | - | 5 | 1181 |  |
| 13 | Doorvragen dat werkt | `doorvragen-dat-werkt` | lees | 10 |  | scène | 7/17 | 1 | - | 6 | 1085 |  |
| 14 | Een lastig gesprek oefenen | `een-lastig-gesprek-oefenen` | oefening | 25 |  | scène | 8/19 | 1 | - | 6 | 1318 |  |
| | **M5 Projecten en herbruikbare assistenten** | | | | | | | | | | | |
| 15 | Van chat naar systeem | `van-chat-naar-systeem` | uitleg | 12 |  | scène | 6/16 | 1 | - | 5 | 1287 |  |
| 16 | We bouwen een bedrijfsassistent | `we-bouwen-een-bedrijfsassistent` | kijk mee | 28 |  | scène | 9/20 | 1 | voorspel 2 | 7 | 1375 | placeholder |
| 17 | Vijf standaardworkflows | `vijf-standaardworkflows` | oefening | 35 |  | scène | 8/17 | 1 | - | 6 | 1295 |  |
| 18 | Eindproject: Mijn bedrijfs-AI-assistent | `eindproject-mijn-bedrijfs-ai-assistent` | eindproject | 45 |  | scène | 8/18 | 1 | - | 7 | 1375 |  |
| | **M6 Betrouwbaarheid** | | | | | | | | | | | |
| 19 | Bronnen, onzekerheid en citaties | `bronnen-onzekerheid-en-citaties` | lees | 14 |  | scène | 8/18 | 1 | - | 7 | 1204 |  |
| 20 | Gevoelige gegevens | `gevoelige-gegevens` | lees | 14 |  | scène | 8/17 | 1 | - | 6 | 1346 |  |
| 21 | Menselijke controle inbouwen | `menselijke-controle-inbouwen` | uitleg | 12 |  | scène | 6/18 | 1 | - | 5 | 1390 |  |

### 3. SEO + GEO: gevonden worden in Google én AI

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 Zoeken verandert** | | | | | | | | | | | |
| 1 | Wat is GEO en wat verandert er werkelijk? | `wat-is-geo-en-wat-verandert-er-werkelijk` | lees | 20 | ja | scène | 11/27 | 3 | voorspel 4 | 7 | 1379 |  |
| 2 | Answer engines, AI Overviews en LLM-antwoorden | `answer-engines-ai-overviews-en-llm-antwoorden` | uitleg | 14 |  | scène | 6/17 | 1 | - | 5 | 1318 |  |
| 3 | Zero-click en citatiegedrag | `zero-click-en-citatiegedrag` | lees | 12 |  | scène | 8/23 | 1 | - | 6 | 1218 |  |
| | **M2 SEO-fundamenten blijven belangrijk** | | | | | | | | | | | |
| 4 | Zoekintentie en informatiearchitectuur | `zoekintentie-en-informatiearchitectuur` | lees | 14 |  | scène | 8/23 | 1 | - | 5 | 1074 |  |
| 5 | Crawlbaarheid, interne links en paginakwaliteit | `crawlbaarheid-interne-links-en-paginakwaliteit` | uitleg | 16 |  | scène | 6/19 | 1 | - | 5 | 1529 |  |
| 6 | Autoriteit en prestaties | `autoriteit-en-prestaties` | lees | 12 |  | scène | 8/22 | 1 | - | 6 | 1276 |  |
| | **M3 GEO: Generative Engine Optimization** | | | | | | | | | | | |
| 7 | Entiteitshelderheid en antwoordbaarheid | `entiteitshelderheid-en-antwoordbaarheid` | uitleg | 16 |  | scène | 6/16 | 1 | - | 5 | 1436 |  |
| 8 | Bronkwaliteit, bewijs en originele data | `bronkwaliteit-bewijs-en-originele-data` | lees | 14 |  | scène | 8/21 | 1 | - | 6 | 1226 |  |
| 9 | Citeerbare uitspraken, merkconsistentie en versheid | `citeerbare-uitspraken-merkconsistentie-en-versheid` | lees | 14 |  | scène | 8/22 | 1 | - | 7 | 1289 |  |
| 10 | Topical authority opbouwen | `topic-authority-opbouwen` | uitleg | 14 |  | scène | 8/22 | 1 | - | 4 | 1474 |  |
| | **M4 Schrijven voor mensen, zoekmachines en AI** | | | | | | | | | | | |
| 11 | Directe antwoordblokken en definities | `directe-antwoordblokken-en-definities` | uitleg | 14 |  | scène | 6/17 | 1 | - | 4 | 1553 |  |
| 12 | Vergelijkingstabellen, FAQ's en semantische structuur | `vergelijkingstabellen-faqs-en-semantische-structuur` | lees | 14 |  | scène | 8/21 | 1 | - | 6 | 1503 |  |
| 13 | Van gemiddelde dienstenpagina naar sterke bronpagina | `van-gemiddelde-dienstenpagina-naar-sterke-bronpagina` | bouw mee | 32 |  | scène | 8/21 | 1 | - | 7 | 1510 | placeholder |
| | **M5 Gestructureerde data** | | | | | | | | | | | |
| 14 | Wat gestructureerde data is en waarom het helpt | `wat-gestructureerde-data-is-en-waarom-het-helpt` | uitleg | 14 |  | scène | 6/15 | 1 | - | 4 | 1513 |  |
| 15 | Organization, Article, Course en BreadcrumbList | `organization-article-course-en-breadcrumb` | lees | 16 |  | scène | 7/19 | 1 | - | 5 | 1432 |  |
| 16 | Person, Product en wanneer je het laat | `person-product-en-wanneer-je-het-laat` | lees | 10 |  | scène | 8/22 | 1 | - | 7 | 1430 |  |
| | **M6 AI-verkeer meten** | | | | | | | | | | | |
| 17 | Waar komt AI-verkeer vandaan? | `waar-komt-ai-verkeer-vandaan` | uitleg | 12 |  | scène | 5/13 | 1 | - | 4 | 1110 |  |
| 18 | AI-verkeer herkennen in analytics | `ai-verkeer-herkennen-in-analytics` | kijk mee | 22 |  | scène | 8/20 | 1 | - | 6 | 1044 | placeholder |
| 19 | Landingspagina's uit AI-assistenten | `landingspaginas-uit-ai-assistenten` | lees | 12 |  | scène | 8/22 | 1 | - | 5 | 942 |  |
| 20 | Van AI-bezoek naar conversie | `van-ai-bezoek-naar-conversie` | oefening | 25 |  | scène | 8/21 | 1 | - | 6 | 928 |  |
| 21 | Waarom je niet alles kunt meten | `waarom-je-niet-alles-kunt-meten` | lees | 10 |  | scène | 8/20 | 1 | - | 7 | 1048 |  |
| 22 | Maak je eigen dashboard voor AI-verkeer | `maak-je-eigen-ai-traffic-dashboard` | oefening | 30 |  | scène | 8/20 | 1 | - | 7 | 970 |  |
| | **M7 AI-zichtbaarheid meten** | | | | | | | | | | | |
| 23 | Verkeer, vermelding, citatie, zichtbaarheid, conversie | `verkeer-vermelding-citatie-zichtbaarheid-conversie` | uitleg | 14 |  | scène | 5/13 | 1 | - | 4 | 1304 |  |
| 24 | Tien commerciële vragen formuleren | `tien-commerciele-vragen-formuleren` | oefening | 30 |  | scène | 8/21 | 1 | - | 7 | 1061 |  |
| 25 | Een nulmeting doen en vastleggen | `een-nulmeting-doen-en-vastleggen` | oefening | 35 |  | scène | 8/23 | 1 | - | 7 | 1120 |  |
| 26 | Mijn nulmeting van AI-zichtbaarheid | `mijn-ai-visibility-baseline` | eindproject | 30 |  | scène | 8/20 | 1 | - | 6 | 1118 |  |
| | **M8 Je kanalen klaar maken voor AI** | | | | | | | | | | | |
| 27 | AI leert niet alleen van je website | `ai-leert-niet-alleen-van-je-website` | uitleg | 12 |  | scène | 5/13 | 1 | - | 4 | 1245 |  |
| 28 | Per kanaal: wat consistent moet zijn | `per-kanaal-wat-consistent-moet-zijn` | lees | 16 |  | scène | 8/21 | 1 | - | 7 | 1128 |  |
| 29 | Kanalencheck | `ai-presence-audit` | oefening | 40 |  | scène | 8/21 | 1 | - | 6 | 1026 |  |
| | **M9 Content die wordt gebruikt als bron** | | | | | | | | | | | |
| 30 | Directheid, bewijs, expertise en originele bijdrage | `directheid-bewijs-expertise-en-originele-bijdrage` | uitleg | 16 |  | scène | 6/14 | 1 | - | 5 | 1284 |  |
| 31 | Waarom deze pagina wél bronwaardig is | `waarom-deze-pagina-wel-bronwaardig-is` | ontleding | 14 |  | scène | 8/21 | 1 | - | 6 | 1200 | placeholder |
| 32 | Onderhoud en citaties naar anderen | `onderhoud-en-citaties-naar-anderen` | lees | 10 |  | scène | 8/20 | 1 | - | 5 | 1135 |  |
| | **M10 Concurrenten analyseren** | | | | | | | | | | | |
| 33 | Waarom verschijnt concurrent X wél? | `waarom-verschijnt-concurrent-x-wel` | uitleg | 14 |  | scène | 5/14 | 1 | - | 4 | 1491 |  |
| 34 | Een benchmark uitvoeren | `een-benchmark-uitvoeren` | oefening | 40 |  | scène | 8/19 | 1 | - | 7 | 1172 |  |
| 35 | Wat je niet kunt weten | `wat-je-niet-kunt-weten` | lees | 8 |  | scène | 8/20 | 1 | - | 7 | 1184 |  |
| | **M11 GEO-audit en groeisysteem** | | | | | | | | | | | |
| 36 | De complete GEO-audit | `de-complete-geo-audit` | uitleg | 18 |  | scène | 6/14 | 1 | - | 5 | 1507 |  |
| 37 | Van audit naar actieplan | `van-audit-naar-actieplan` | oefening | 30 |  | scène | 8/18 | 1 | - | 7 | 1177 |  |
| 38 | Meet vandaag je eerste AI-verkeer | `meet-vandaag-je-eerste-ai-referral-traffic` | quick win | 6 |  | scène | 7/15 | 1 | - | 5 | 691 | placeholder |
| 39 | Eindproject: Vindbaarheidsplan voor Google en AI | `eindproject-ai-search-growth-system` | eindproject | 60 |  | scène | 8/19 | 1 | - | 7 | 1410 |  |

### 4. Marketing met AI

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 AI-marketingstrategie** | | | | | | | | | | | |
| 1 | Markt, doelgroep, probleem, aanbod | `markt-doelgroep-probleem-aanbod` | uitleg | 16 | ja | scène | 6/15 | 1 | - | 5 | 1082 |  |
| 2 | Positionering en kanaal | `positionering-en-kanaal` | lees | 12 |  | scène | 10/17 | 1 | podium: compose, compare, classify, classify, classify | 7 | 1122 |  |
| 3 | Je strategie op één pagina | `je-strategie-op-een-pagina` | oefening | 25 |  | scène | 8/23 | 1 | - | 6 | 1042 |  |
| | **M2 Klantonderzoek** | | | | | | | | | | | |
| 4 | Review mining en interviews samenvatten | `review-mining-en-interviewsynthese` | uitleg | 16 |  | scène | 6/14 | 1 | - | 5 | 1169 |  |
| 5 | Concurrentie en zoekvragen | `concurrentie-en-zoekvragen` | lees | 12 |  | scène | 8/24 | 1 | - | 6 | 1070 |  |
| 6 | Selectiebias en grenzen | `steekproefbias-en-grenzen` | lees | 10 |  | scène | 8/25 | 1 | - | 7 | 1129 |  |
| 7 | Onderzoek je eigen klanten | `onderzoek-je-eigen-klanten` | oefening | 35 |  | scène | 8/23 | 1 | - | 6 | 1038 |  |
| | **M3 Positionering en boodschap** | | | | | | | | | | | |
| 8 | Waardepropositie en boodschaphiërarchie | `waardepropositie-en-boodschaphierarchie` | uitleg | 16 |  | scène | 6/16 | 1 | - | 5 | 1057 |  |
| 9 | Bezwaren en bewijs | `bezwaren-en-bewijs` | lees | 12 |  | scène | 8/25 | 1 | - | 6 | 1112 |  |
| 10 | Je stem vastleggen | `je-stem-vastleggen` | oefening | 25 |  | scène | 8/23 | 1 | - | 6 | 1176 |  |
| | **M4 Campagneontwikkeling** | | | | | | | | | | | |
| 11 | Het grote idee en het kanaalplan | `het-grote-idee-en-het-kanaalplan` | uitleg | 14 |  | scène | 6/13 | 1 | - | 5 | 1170 |  |
| 12 | We bouwen een campagne: van idee tot landingspagina | `we-bouwen-een-campagne-van-idee-tot-landingspagina` | kijk mee | 30 |  | scène | 8/23 | 1 | - | 6 | 1303 | placeholder |
| 13 | Varianten maken zonder te verwateren | `varianten-maken-zonder-te-verwateren` | oefening | 30 |  | scène | 8/21 | 1 | - | 6 | 1111 |  |
| | **M5 Personalisatie** | | | | | | | | | | | |
| 14 | Gepaste personalisatie | `gepaste-personalisatie` | uitleg | 14 |  | scène | 6/16 | 1 | - | 5 | 1359 |  |
| 15 | AVG en personalisatie | `avg-en-personalisatie` | lees | 14 |  | scène | 8/26 | 1 | - | 7 | 1269 |  |
| | **M6 Meting** | | | | | | | | | | | |
| 16 | Doel, nulmeting en conversie | `doel-nulmeting-en-conversie` | uitleg | 14 |  | scène | 5/12 | 1 | - | 4 | 1208 |  |
| 17 | CAC, attributiegrenzen en experimenten | `cac-attributiegrenzen-en-experimenten` | lees | 14 |  | scène | 8/24 | 1 | - | 7 | 1441 |  |
| 18 | Eindproject: Groeicampagne van 30 dagen | `eindproject-30-day-growth-campaign` | eindproject | 60 |  | scène | 8/24 | 1 | - | 7 | 1616 |  |

### 5. Content maken met AI

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 Strategie vóór generatie** | | | | | | | | | | | |
| 1 | Doel, doelgroep, onderwerp, vorm, verspreiding, conversie | `doel-doelgroep-onderwerp-vorm-verspreiding-conversie` | uitleg | 16 | ja | scène | 7/19 | 1 | - | 6 | 873 |  |
| 2 | Contentpijlers kiezen | `contentpijlers-kiezen` | oefening | 25 |  | scène | 8/19 | 1 | - | 7 | 941 |  |
| | **M2 Schrijven met AI** | | | | | | | | | | | |
| 3 | Briefing, outline, concept | `briefing-outline-concept` | uitleg | 14 |  | scène | 7/19 | 1 | - | 6 | 1145 |  |
| 4 | Menselijke redactie en factcheck | `menselijke-redactie-en-factcheck` | lees | 14 |  | scène | 7/18 | 1 | - | 6 | 1087 |  |
| 5 | Schrijf een artikel in vijf rondes | `schrijf-een-artikel-in-vijf-rondes` | oefening | 40 |  | scène | 8/20 | 1 | - | 7 | 1013 |  |
| | **M3 Merkstemsysteem** | | | | | | | | | | | |
| 6 | Een stemprofiel bouwen uit je eigen teksten | `een-stemprofiel-bouwen-uit-je-eigen-teksten` | kijk mee | 24 |  | scène | 6/18 | 1 | - | 6 | 1215 | placeholder |
| 7 | Het profiel testen en bijstellen | `het-profiel-testen-en-bijstellen` | oefening | 30 |  | scène | 8/19 | 1 | - | 6 | 950 |  |
| | **M4 Beeld** | | | | | | | | | | | |
| 8 | Artdirectie, compositie, referentie en stijl | `artdirectie-compositie-referentie-en-stijl` | uitleg | 16 |  | scène | 7/17 | 1 | - | 6 | 1287 |  |
| 9 | Merkconsistentie in beeld | `merkconsistentie-in-beeld` | oefening | 30 |  | scène | 8/20 | 1 | - | 7 | 1064 |  |
| | **M5 Video en audio** | | | | | | | | | | | |
| 10 | Scripts, storyboards en stem | `scripts-storyboards-en-stem` | uitleg | 14 |  | scène | 7/17 | 1 | - | 6 | 1099 |  |
| 11 | Korte video's, hergebruik en ondertitels | `short-form-hergebruik-en-ondertitels` | lees | 12 |  | scène | 8/19 | 1 | - | 7 | 1053 |  |
| | **M6 Repurposing** | | | | | | | | | | | |
| 12 | Van één expertinterview naar tien stukken | `van-een-expertinterview-naar-tien-stukken` | bouw mee | 35 |  | scène | 7/17 | 1 | - | 6 | 1425 | placeholder |
| | **M7 Contentworkflow** | | | | | | | | | | | |
| 13 | Idee → briefing → concept → review → publiceren → hergebruiken → meten | `idee-brief-concept-review-publiceren-hergebruiken-meten` | uitleg | 16 |  | scène | 7/16 | 1 | - | 6 | 1343 |  |
| 14 | Eindproject: Contentplan van 30 dagen | `eindproject-30-day-content-engine` | eindproject | 60 |  | scène | 8/20 | 1 | - | 7 | 1531 |  |

### 6. Automatiseren met AI, n8n & Make

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 Denk in workflows, niet in tools** | | | | | | | | | | | |
| 1 | Denk in workflows, niet in tools | `denk-in-workflows-niet-in-tools` | lees | 12 | ja | scène | 9/24 | 2 | - | 7 | 1010 |  |
| 2 | Het proces uittekenen | `het-proces-uittekenen` | oefening | 30 |  | scène | 8/22 | 1 | - | 7 | 1168 |  |
| 3 | Wanneer je juist niet automatiseert | `wanneer-je-juist-niet-automatiseert` | lees | 10 |  | scène | 8/21 | 1 | - | 7 | 1070 |  |
| | **M2 No-code automatisering** | | | | | | | | | | | |
| 4 | n8n, Make en Zapier-achtige platforms | `n8n-make-en-zapier-achtige-platforms` | uitleg | 16 |  | scène | 7/17 | 1 | - | 6 | 1313 |  |
| 5 | Je eerste workflow in tien minuten | `je-eerste-workflow-in-tien-minuten` | quick win | 6 |  | scène | 6/16 | 1 | - | 5 | 820 | placeholder |
| | **M3 Webhooks en API's** | | | | | | | | | | | |
| 6 | Webhooks: de deurbel | `webhooks-de-deurbel` | uitleg | 12 |  | scène | 7/17 | 1 | - | 6 | 1216 |  |
| 7 | API's: het loket | `apis-het-loket` | uitleg | 14 |  | scène | 8/19 | 1 | - | 6 | 1444 |  |
| | **M4 AI toevoegen** | | | | | | | | | | | |
| 8 | Classificeren, samenvatten, routeren, extraheren, concepten | `classificeren-samenvatten-routeren-extraheren-concepten` | uitleg | 16 |  | scène | 7/18 | 1 | - | 5 | 1231 |  |
| 9 | Een AI-stap inbouwen | `een-ai-stap-inbouwen` | oefening | 35 |  | scène | 8/21 | 1 | - | 6 | 1173 |  |
| | **M5 Agents versus workflows** | | | | | | | | | | | |
| 10 | Deterministisch versus agentisch | `deterministisch-versus-agentisch` | uitleg | 14 |  | scène | 7/18 | 1 | - | 6 | 1333 |  |
| 11 | Wanneer wel, en wanneer niet, een agent | `wanneer-wel-en-wanneer-niet-een-agent` | lees | 12 |  | scène | 8/19 | 1 | - | 7 | 1193 |  |
| 12 | Wat er misgaat in deze automatisering | `wat-er-misgaat-in-deze-automation` | ontleding | 14 |  | scène | 8/21 | 1 | - | 7 | 1346 | placeholder |
| | **M6 Betrouwbaarheid** | | | | | | | | | | | |
| 13 | Retries, logging, time-outs en ontdubbeling | `retries-logging-timeouts-en-ontdubbeling` | uitleg | 16 |  | scène | 7/18 | 1 | - | 6 | 1703 |  |
| 14 | Menselijke goedkeuring, fallback en kosten | `menselijke-goedkeuring-fallback-en-kosten` | uitleg | 14 |  | scène | 8/20 | 1 | - | 7 | 1684 |  |
| 15 | Monitoring en noodstop | `monitoring-en-noodstop` | oefening | 25 |  | scène | 8/20 | 1 | - | 6 | 1279 |  |
| | **M7 Bouwen** | | | | | | | | | | | |
| 16 | Van formulier naar automatische leadopvolging | `van-formulier-naar-automatische-leadflow` | kijk mee | 32 |  | scène | 7/17 | 1 | - | 6 | 1576 | placeholder |
| 17 | Bouw je eigen versie | `bouw-je-eigen-versie` | bouw mee | 60 |  | scène | 8/21 | 1 | - | 7 | 1354 |  |
| 18 | Eindproject: Mijn eerste AI-automatisering | `eindproject-my-first-ai-automation` | eindproject | 45 |  | scène | 8/17 | 1 | - | 7 | 1369 |  |

### 7. Bouwen met AI: Lovable, API's, MCP & moderne apps

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 AI verandert hoe software wordt gemaakt** | | | | | | | | | | | |
| 1 | Van prompt naar app | `van-prompt-naar-app` | lees | 12 | ja | scène | 7/20 | 2 | - | 5 | 1026 |  |
| 2 | Grenzen, technische schuld en beveiliging | `grenzen-technische-schuld-en-beveiliging` | lees | 14 |  | scène | 8/22 | 1 | - | 7 | 1147 |  |
| | **M2 Apps bouwen in Lovable-stijl** | | | | | | | | | | | |
| 3 | Beschrijf, genereer, inspecteer, itereer, test | `beschrijf-genereer-inspecteer-itereer-test` | uitleg | 16 |  | scène | 7/16 | 1 | - | 5 | 1085 |  |
| 4 | Van prompt naar werkende app | `van-prompt-naar-werkende-app` | kijk mee | 30 |  | scène | 8/21 | 1 | - | 7 | 1454 | placeholder |
| | **M3 De lagen van een moderne webapp** | | | | | | | | | | | |
| 5 | Frontend, backend, database, authenticatie, hosting | `frontend-backend-database-auth-hosting` | uitleg | 18 |  | scène | 7/19 | 2 | - | 6 | 1322 |  |
| | **M4 API's** | | | | | | | | | | | |
| 6 | Endpoint, verzoek, antwoord, authenticatie, JSON | `endpoint-verzoek-antwoord-authenticatie-json` | uitleg | 16 |  | scène | 7/17 | 1 | - | 6 | 1324 |  |
| 7 | Je eerste API-aanroep | `je-eerste-api-aanroep` | oefening | 25 |  | scène | 8/21 | 1 | - | 7 | 978 |  |
| | **M5 MCP: Model Context Protocol** | | | | | | | | | | | |
| 8 | Host, client, server, tools en context | `host-client-server-tools-en-context` | uitleg | 18 |  | scène | 7/17 | 1 | - | 6 | 1227 |  |
| 9 | Permissies en beveiligingsgrenzen | `permissies-en-beveiligingsgrenzen` | lees | 14 |  | scène | 8/20 | 1 | - | 7 | 1102 |  |
| 10 | Praktische scenario's voor een klein bedrijf | `praktische-scenarios-voor-een-klein-bedrijf` | lees | 12 |  | scène | 7/18 | 1 | - | 6 | 1180 |  |
| | **M6 Database en Supabase** | | | | | | | | | | | |
| 11 | Tabellen, relaties en authenticatie | `tabellen-relaties-en-authenticatie` | uitleg | 16 |  | scène | 7/19 | 1 | - | 6 | 1291 |  |
| 12 | Row Level Security uitgelegd | `row-level-security-uitgelegd` | uitleg | 14 |  | scène | 8/21 | 1 | - | 7 | 1429 |  |
| | **M7 Beveiliging** | | | | | | | | | | | |
| 13 | Omgevingsvariabelen, autorisatie, validatie, least privilege | `omgevingsvariabelen-autorisatie-validatie-least-privilege` | uitleg | 16 |  | scène | 7/16 | 1 | - | 6 | 1652 |  |
| 14 | Eindproject: Mijn eerste bedrijfsapp met AI | `eindproject-mijn-eerste-ai-enabled-business-app` | eindproject | 60 |  | scène | 8/19 | 1 | - | 7 | 1538 |  |

### 8. AI voor klantcontact

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 Waar AI helpt** | | | | | | | | | | | |
| 1 | Triage, zoeken, concepten, samenvatten, classificeren, zelfservice | `triage-zoeken-concepten-samenvatten-classificeren-zelfservice` | uitleg | 16 | ja | scène | 8/20 | 3 | - | 7 | 979 |  |
| 2 | Analyseer je eigen klantvragen | `analyseer-je-eigen-klantvragen` | oefening | 30 |  | scène | 8/22 | 1 | - | 7 | 1002 |  |
| | **M2 Kennis komt eerst** | | | | | | | | | | | |
| 3 | Kennisbank, kwaliteit, eigenaarschap en versheid | `kennisbank-kwaliteit-eigenaarschap-en-versheid` | uitleg | 16 |  | scène | 6/19 | 1 | - | 5 | 1236 |  |
| 4 | Bouw je kennisstructuur | `bouw-je-kennisstructuur` | oefening | 35 |  | scène | 8/22 | 1 | - | 7 | 1136 |  |
| | **M3 Chatbots en assistenten** | | | | | | | | | | | |
| 5 | FAQ-bot, RAG-assistent, transactionele assistent, agent | `faq-bot-retrieval-assistent-transactioneel-agent` | uitleg | 16 |  | scène | 6/20 | 1 | - | 5 | 1452 |  |
| 6 | Deze chatbot klinkt goed, maar is onveilig. Waarom? | `deze-chatbot-klinkt-goed-maar-is-onveilig` | ontleding | 14 |  | scène | 8/22 | 1 | - | 7 | 1317 | placeholder |
| | **M4 RAG, conceptueel** | | | | | | | | | | | |
| 7 | Ophalen, context geven, antwoorden | `ophalen-context-geven-antwoorden` | uitleg | 16 |  | scène | 10/23 | 4 | - | 7 | 1066 |  |
| | **M5 Escalatie** | | | | | | | | | | | |
| 8 | Wanneer AI moet overdragen | `wanneer-ai-moet-overdragen` | uitleg | 14 |  | scène | 6/18 | 1 | - | 5 | 1437 |  |
| 9 | Ontwerp je escalatieregels | `ontwerp-je-escalatieregels` | oefening | 30 |  | scène | 8/22 | 1 | - | 7 | 1300 |  |
| | **M6 Toon en klantervaring** | | | | | | | | | | | |
| 10 | Empathie, helderheid, transparantie, bevestiging | `empathie-helderheid-transparantie-bevestiging` | uitleg | 14 |  | scène | 6/20 | 1 | - | 5 | 1589 |  |
| 11 | Antwoordsjablonen die meebewegen | `antwoordsjablonen-die-meebewegen` | oefening | 30 |  | scène | 7/23 | 1 | - | 6 | 1272 |  |
| | **M7 Meting** | | | | | | | | | | | |
| 12 | Oplossingsgraad, escalatie, tevredenheid, reactietijd, correcties, onveilige antwoorden | `oplossingsgraad-escalatie-tevredenheid-reactietijd-correcties` | uitleg | 14 |  | scène | 7/22 | 1 | - | 6 | 1416 |  |
| 13 | Eindproject: Blauwdruk voor AI-klantenservice | `eindproject-ai-customer-service-blueprint` | eindproject | 60 |  | scène | 8/21 | 1 | - | 7 | 1365 |  |

### 9. AI organiseren in je bedrijf

| # | Les | Slug | Soort | Min | Gratis | Vorm | Stappen/momenten | Check | Oefening | Werkstuk | MDX | Video |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | **M1 Stop met losse tools** | | | | | | | | | | | |
| 1 | Eerst het probleem, dan de tool | `van-tool-first-naar-probleem-first` | lees | 12 | ja | scène | 9/20 | 1 | podium: classify, classify, define | 6 | 1225 |  |
| 2 | Inventariseer wat er al gebruikt wordt | `inventariseer-wat-er-al-gebruikt-wordt` | oefening | 30 |  | scène | 8/24 | 1 | - | 7 | 981 |  |
| | **M2 AI-volwassenheid** | | | | | | | | | | | |
| 3 | Verkennen, adopteren, integreren, opschalen | `verkennen-adopteren-integreren-opschalen` | uitleg | 14 |  | scène | 7/23 | 1 | - | 6 | 1259 |  |
| 4 | Doe de volwassenheidsmeting | `doe-de-volwassenheidsmeting` | oefening | 25 |  | scène | 8/22 | 1 | - | 7 | 1124 |  |
| | **M3 AI-governance** | | | | | | | | | | | |
| 5 | Eigenaarschap, goedgekeurde tools, gegevensomgang, controle, risiconiveaus | `eigenaarschap-goedgekeurde-tools-gegevensomgang-controle-risiconiveaus` | uitleg | 18 |  | scène | 6/20 | 1 | - | 5 | 1388 |  |
| 6 | Schrijf je AI-beleid | `schrijf-je-ai-beleid` | oefening | 40 |  | scène | 8/23 | 1 | - | 6 | 1078 |  |
| | **M4 Privacy en beveiliging** | | | | | | | | | | | |
| 7 | Persoonsgegevens, bedrijfsvertrouwelijke data en verwerkers | `persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers` | uitleg | 18 |  | scène | 7/23 | 1 | - | 6 | 1863 |  |
| 8 | Bewaartermijnen en rechten | `bewaartermijnen-en-rechten` | lees | 12 |  | scène | 8/23 | 1 | - | 7 | 1265 |  |
| | **M5 Mensen en AI** | | | | | | | | | | | |
| 9 | Aanvulling, controle, vaardigheden, verandering | `aanvulling-controle-vaardigheden-verandering` | uitleg | 16 |  | scène | 7/23 | 1 | - | 6 | 1502 |  |
| 10 | Een leerplan voor je team | `een-leerplan-voor-je-team` | oefening | 30 |  | scène | 8/21 | 1 | - | 7 | 1092 |  |
| | **M6 ROI** | | | | | | | | | | | |
| 11 | Tijd, omzet, vermeden kosten, kwaliteit, risico | `tijd-omzet-vermeden-kosten-kwaliteit-risico` | uitleg | 16 |  | scène | 7/21 | 1 | - | 6 | 1492 |  |
| 12 | Reken je eerste use case door | `reken-je-eerste-use-case-door` | oefening | 30 |  | scène | 8/24 | 1 | - | 7 | 1089 |  |
| | **M7 AI-roadmap** | | | | | | | | | | | |
| 13 | Nu, Volgende, Later | `nu-volgende-later` | uitleg | 14 |  | scène | 7/22 | 1 | - | 6 | 1243 |  |
| 14 | Eindproject: Mijn AI-roadmap | `eindproject-human-ahead-ai-roadmap` | eindproject | 60 |  | scène | 8/24 | 1 | - | 7 | 1722 |  |

## Bijlage D. Artikelen (18)

**Type** volgt uit de code: alle 18 staan op `/blog/<slug>`; 10 staan ook op `/guides/<slug>` (vlaggenschip of categorie uitleg, vindbaarheid of bouwen), met canonical naar `/blog`. Woorden: veld `words` / getelde body.

| Titel | Slug | Type | Categorie | Woorden (veld/body) | Gekoppelde cursus | Begrippen | Gepubliceerd / gecontroleerd |
|---|---|---|---|---|---|---|---|
| De AI-gids voor ondernemers | `de-ai-gids-voor-ondernemers` | blog + gids (uitgelicht) | uitleg | 2161/2149 | `ai-voor-ondernemers` | 6 | 2026-10-04 / 2026-10-04 |
| SEO + GEO-benchmark: een meetmethode voor Nederlandse bedrijven | `seo-geo-benchmark-framework` | blog + gids (uitgelicht) | vindbaarheid | 1556/1566 | `seo-geo-ai-search` | 4 | 2026-10-04 / 2026-10-04 |
| Een AI-automatiseringskaart voor het mkb | `ai-automation-map-voor-het-mkb` | blog + gids (uitgelicht) | automatisering | 1358/1358 | `ai-automatiseren` | 3 | 2026-10-04 / 2026-10-04 |
| Wat is generatieve AI? Een uitleg voor ondernemers | `wat-is-generatieve-ai` | blog + gids | uitleg | 1277/1269 | `ai-voor-ondernemers` | 3 | 2026-10-01 / 2026-10-01 |
| ChatGPT, Claude of Gemini: welke AI-assistent past bij jouw werk? | `chatgpt-claude-of-gemini` | blog + gids | uitleg | 1313/1311 | `ai-voor-ondernemers` | 3 | 2026-10-01 / 2026-10-01 |
| Wat is een LLM en waarom moet een ondernemer dat weten? | `wat-is-een-llm` | blog + gids | uitleg | 1371/1357 | `ai-voor-ondernemers` | 3 | 2026-10-01 / 2026-10-01 |
| Wat is GEO? Zo verandert vindbaarheid door zoeken met AI | `wat-is-geo` | blog + gids | vindbaarheid | 1345/1331 | `seo-geo-ai-search` | 4 | 2026-10-01 / 2026-10-01 |
| SEO versus GEO: wat verandert en wat blijft hetzelfde? | `seo-versus-geo` | blog + gids | vindbaarheid | 1325/1324 | `seo-geo-ai-search` | 2 | 2026-10-01 / 2026-10-01 |
| Wat is een AI-agent? En wanneer heb je er juist géén nodig? | `wat-is-een-ai-agent` | alleen blog | automatisering | 1315/1313 | `ai-automatiseren` | 2 | 2026-10-01 / 2026-10-01 |
| MCP uitgelegd zonder technisch jargon | `mcp-uitgelegd` | blog + gids | bouwen | 1287/1280 | `bouwen-met-ai` | 3 | 2026-10-01 / 2026-10-01 |
| 10 processen die een klein bedrijf vandaag al kan automatiseren | `10-processen-die-een-klein-bedrijf-kan-automatiseren` | alleen blog | automatisering | 1474/1461 | `ai-automatiseren` | 3 | 2026-10-01 / 2026-10-01 |
| Hoe gebruik je AI zonder je merkstem kwijt te raken? | `ai-zonder-je-merkstem-kwijt-te-raken` | alleen blog | content | 1445/1437 | `ai-content` | 2 | 2026-10-01 / 2026-10-01 |
| AI voor klantcontact: waar helpt het en waar moet een mens overnemen? | `ai-voor-klantcontact` | alleen blog | klantcontact | 1428/1423 | `ai-klantcontact` | 2 | 2026-10-01 / 2026-10-01 |
| Wat kun je bouwen met Lovable en andere AI-codeertools? | `wat-kun-je-bouwen-met-lovable` | blog + gids | bouwen | 1526/1515 | `bouwen-met-ai` | 3 | 2026-10-01 / 2026-10-01 |
| Hoe kies je AI-tools zonder 20 abonnementen te nemen? | `ai-tools-kiezen-zonder-20-abonnementen` | alleen blog | strategie | 1370/1369 | `ai-voor-ondernemers` | 1 | 2026-10-01 / 2026-10-01 |
| Een praktisch AI-beleid voor kleine bedrijven | `praktisch-ai-beleid-voor-kleine-bedrijven` | alleen blog | strategie | 1403/1389 | `ai-operating-system` | 1 | 2026-10-01 / 2026-10-01 |
| Van één idee naar een maand content met AI | `van-een-idee-naar-een-maand-content` | alleen blog | content | 1476/1461 | `ai-content` | 0 | 2026-10-01 / 2026-10-01 |
| Zo maak je een AI-roadmap voor je bedrijf | `ai-roadmap-voor-je-bedrijf` | alleen blog | strategie | 1327/1320 | `ai-operating-system` | 1 | 2026-10-01 / 2026-10-01 |

## Bijlage E. Begrippen (37)

Omvang = woorden in het veld `long`. Alle begrippen hebben een voorbeeld (`example`); geen enkel begrip heeft een controledatum of bron (het type kent die velden niet).

| Begrip | Slug | Omvang | Gekoppelde cursussen | Gerelateerde begrippen |
|---|---|---|---|---|
| AI (kunstmatige intelligentie) | `ai` | 50 | `ai-voor-ondernemers` | 3 |
| Generatieve AI | `generatieve-ai` | 37 | `ai-voor-ondernemers` | 3 |
| Machine learning | `machine-learning` | 33 | **geen** | 3 |
| LLM (Large Language Model) | `llm` | 38 | `ai-voor-ondernemers`, `ai-assistenten` | 4 |
| Token | `token` | 32 | **geen** | 2 |
| Context window (contextvenster) | `context-window` | 34 | `ai-assistenten` | 3 |
| Prompt | `prompt` | 26 | `ai-assistenten` | 2 |
| System prompt (systeeminstructie) | `system-prompt` | 29 | `ai-assistenten` | 2 |
| Hallucinatie | `hallucinatie` | 38 | `ai-voor-ondernemers` | 3 |
| Embedding | `embedding` | 23 | **geen** | 2 |
| Vector database | `vector-database` | 32 | **geen** | 2 |
| RAG (Retrieval-Augmented Generation) | `rag` | 32 | `ai-klantcontact` | 3 |
| AI-agent | `agent` | 34 | `ai-voor-ondernemers`, `ai-automatiseren` | 3 |
| Workflow | `workflow` | 26 | `ai-automatiseren` | 3 |
| Automatisering | `automation` | 43 | `ai-automatiseren` | 3 |
| API | `api` | 40 | `bouwen-met-ai` | 3 |
| Webhook | `webhook` | 36 | `ai-automatiseren` | 2 |
| MCP (Model Context Protocol) | `mcp` | 54 | `bouwen-met-ai` | 2 |
| SEO (Search Engine Optimization) | `seo` | 27 | `seo-geo-ai-search` | 3 |
| GEO (Generative Engine Optimization) | `geo` | 31 | `seo-geo-ai-search` | 3 |
| AI Search | `ai-search` | 29 | `seo-geo-ai-search` | 2 |
| Structured data (gestructureerde data) | `structured-data` | 35 | `seo-geo-ai-search` | 3 |
| Schema.org | `schema-org` | 26 | **geen** | 1 |
| Multimodaal | `multimodaal` | 31 | `ai-voor-ondernemers` | 2 |
| Reasoning-model (redeneermodel) | `reasoning-model` | 29 | `ai-voor-ondernemers` | 2 |
| Fine-tuning | `fine-tuning` | 28 | **geen** | 3 |
| Temperature | `temperature` | 28 | **geen** | 2 |
| AGI (Artificial General Intelligence) | `agi` | 35 | `ai-voor-ondernemers` | 2 |
| Superintelligentie (SI) | `superintelligence` | 35 | `ai-voor-ondernemers` | 2 |
| No-code | `no-code` | 32 | `ai-automatiseren` | 3 |
| Low-code | `low-code` | 31 | `bouwen-met-ai` | 3 |
| Supabase | `supabase` | 31 | `bouwen-met-ai` | 2 |
| Vercel | `vercel` | 28 | `bouwen-met-ai` | 1 |
| n8n | `n8n` | 31 | `ai-automatiseren` | 3 |
| Make | `make` | 26 | `ai-automatiseren` | 3 |
| Model | `model` | 30 | `ai-voor-ondernemers` | 2 |
| AI-geletterdheid | `ai-geletterdheid` | 69 | `ai-operating-system`, `ai-voor-ondernemers` | 2 |

## Bijlage F. Toolprofielen (19) en interactieve hulpmiddelen (4)

| Tool | Slug | Leverancier | Categorie | Gekoppelde cursus(sen) | Alternatieven | Privacynotitie | Gecontroleerd |
|---|---|---|---|---|---|---|---|
| ChatGPT | `chatgpt` | OpenAI | assistants | `ai-assistenten`, `ai-voor-ondernemers` | 2 | ja | 2026-10-01 |
| Claude | `claude` | Anthropic | assistants | `ai-assistenten` | 2 | ja | 2026-10-01 |
| Gemini | `gemini` | Google | assistants | `ai-assistenten` | 3 | nee | 2026-10-01 |
| Microsoft Copilot | `copilot` | Microsoft | assistants | `ai-assistenten` | 2 | nee | 2026-10-01 |
| Perplexity | `perplexity` | Perplexity AI | search | `seo-geo-ai-search` | 2 | nee | 2026-10-01 |
| NotebookLM | `notebooklm` | Google | research | `ai-klantcontact`, `ai-assistenten` | 1 | nee | 2026-10-01 |
| n8n | `n8n` | n8n GmbH | automation | `ai-automatiseren` | 1 | nee | 2026-10-01 |
| Make | `make` | Celonis | automation | `ai-automatiseren` | 1 | nee | 2026-10-01 |
| Lovable | `lovable` | Lovable | development | `bouwen-met-ai` | 0 | ja | 2026-10-01 |
| Supabase | `supabase` | Supabase | development | `bouwen-met-ai` | 0 | nee | 2026-10-01 |
| Vercel | `vercel` | Vercel | development | `bouwen-met-ai` | 0 | nee | 2026-10-01 |
| Cursor | `cursor` | Anysphere | development | `bouwen-met-ai` | 1 | nee | 2026-10-01 |
| Midjourney | `midjourney` | Midjourney | image | `ai-content` | 1 | nee | 2026-10-01 |
| ElevenLabs | `elevenlabs` | ElevenLabs | video | `ai-content` | 0 | nee | 2026-10-01 |
| Descript | `descript` | Descript | video | `ai-content` | 0 | nee | 2026-10-01 |
| Intercom Fin | `intercom-fin` | Intercom | customer-service | `ai-klantcontact` | 1 | nee | 2026-10-01 |
| Zendesk AI | `zendesk-ai` | Zendesk | customer-service | `ai-klantcontact` | 1 | nee | 2026-10-01 |
| Notion AI | `notion-ai` | Notion | productivity | `ai-assistenten` | 1 | nee | 2026-10-01 |
| Google Search Console | `google-search-console` | Google | search | `seo-geo-ai-search` | 0 | nee | 2026-10-01 |

| Interactief hulpmiddel | URL | Soort | Gekoppelde cursus |
|---|---|---|---|
| Checklist voor AI-zoeken | `/tools/geo-checklist` | checklist (afvinken) | geen; link naar `/membership#visibility` |
| Keuzehulp voor AI-tools | `/tools/keuzehulp` | keuzehulp (vier keuzes) | geen; link naar artikel `ai-tools-kiezen-zonder-20-abonnementen` |
| AI-kostencalculator | `/tools/kostencalculator` | calculator | `ai-operating-system` en artikel `ai-roadmap-voor-je-bedrijf` |
| Voorbeelden van AI-toepassingen | `/tools/use-cases` | filterbare bibliotheek (20 toepassingen) | per toepassing één cursus |

## Bijlage G. Playbooks (8)

| Titel | Slug | Minuten | Stappen | Gekoppelde cursus | Pro | Gecontroleerd |
|---|---|---|---|---|---|---|
| Een contentworkflow met AI voor één persoon | `ai-content-workflow-voor-een-persoon` | 45 | 7 | `ai-content` | nee | 2026-10-01 |
| Een SEO- en GEO-check van één pagina | `seo-geo-pagina-audit` | 30 | 7 | `seo-geo-ai-search` | nee | 2026-10-01 |
| Automatisch leads verwerken | `automatisch-leads-verwerken` | 60 | 8 | `ai-automatiseren` | nee | 2026-10-01 |
| AI gebruiken voor klantmails | `ai-gebruiken-voor-klantmails` | 40 | 6 | `ai-klantcontact` | nee | 2026-10-01 |
| Van één interview naar 10 contentstukken | `interview-naar-10-contentstukken` | 50 | 5 | `ai-content` | nee | 2026-10-01 |
| Concurrentieonderzoek met AI | `concurrentieonderzoek-met-ai` | 60 | 6 | `ai-marketing` | nee | 2026-10-01 |
| AI-tool kiezen voor je bedrijf | `ai-tool-kiezen-voor-je-bedrijf` | 20 | 5 | `ai-voor-ondernemers` | nee | 2026-10-01 |
| AI-beleid voor een klein bedrijf | `ai-beleid-voor-een-klein-bedrijf` | 60 | 7 | `ai-operating-system` | nee | 2026-10-01 |

## Bijlage H. Toepassingen (use cases, 20)

| Toepassing | Id | Functie | Complexiteit | Risico | Cursus |
|---|---|---|---|---|---|
| Conceptantwoorden op veelgestelde klantvragen | `mail-concepten` | service | 1 | 1 | `ai-klantcontact` |
| Inkomende mail sorteren en doorsturen | `mail-triage` | operations | 2 | 1 | `ai-automatiseren` |
| Offertes schrijven uit een vast skelet | `offertes` | sales | 1 | 2 | `ai-assistenten` |
| Website-leads indelen en opvolgen | `leadflow` | sales | 2 | 2 | `ai-automatiseren` |
| Reviews clusteren tot thema's | `reviews` | marketing | 1 | 1 | `ai-marketing` |
| Een maand content uit één kernidee | `stemprofiel-content` | marketing | 1 | 1 | `ai-content` |
| Vergaderingen samenvatten met acties | `vergaderingen` | kennis | 1 | 1 | `ai-assistenten` |
| Zoeken in eigen documentatie | `kennisbank-zoeken` | kennis | 2 | 1 | `ai-klantcontact` |
| Inkoopfacturen uitlezen en klaarzetten | `facturen` | finance | 2 | 2 | `ai-automatiseren` |
| Afspraakbevestigingen en herinneringen | `afspraken` | operations | 1 | 1 | `ai-automatiseren` |
| Dienstenpagina herschrijven als antwoord | `geo-pagina` | marketing | 1 | 1 | `seo-geo-ai-search` |
| AI-zichtbaarheid maandelijks meten | `monitorset` | marketing | 1 | 1 | `seo-geo-ai-search` |
| Interne tool in plaats van een spreadsheet | `interne-tool` | it | 2 | 2 | `bouwen-met-ai` |
| Intakeformulier met logica | `intake-formulier` | sales | 2 | 2 | `bouwen-met-ai` |
| Vacatureteksten verbeteren | `vacature` | hr | 1 | 1 | `ai-operating-system` |
| AI-beleid op één A4 | `beleid-a4` | operations | 1 | 1 | `ai-operating-system` |
| Gespreksvoorbereiding uit openbare bronnen | `gespreksvoorbereiding` | sales | 2 | 1 | `ai-automatiseren` |
| Campagnevarianten per kanaal uit één briefing | `campagnevarianten` | marketing | 1 | 1 | `ai-marketing` |
| Zelfservice-assistent voor de drie simpelste vragen | `zelfservice` | service | 3 | 3 | `ai-klantcontact` |
| AI-roadmap in vier fasen | `roadmap` | operations | 2 | 1 | `ai-operating-system` |

## Bijlage I. Materiaal en downloads (37)

Bron: `src/content/resources/<bestand>`; gebouwd naar `public/templates/<naam>.pdf|.docx|.md` met `scripts/build-resources.ts`. Status op 30-11-2026: alle 37 gebouwde bestanden zijn ouder dan hun bron (zie I-content-engineering, bevinding CE-03).

| Titel | Bestand | Soort | Cursus |
|---|---|---|---|
| AI-kansenkaart (canvas) | `ai-opportunity-map.md` | canvas | `ai-voor-ondernemers` |
| Beslisraster modelkeuze | `beslisraster-modelkeuze.md` | checklist | `ai-voor-ondernemers` |
| Controlelijst betrouwbaarheid | `controlelijst-betrouwbaarheid.md` | checklist | `ai-voor-ondernemers` |
| Briefingsjabloon (zes onderdelen) | `briefingsjabloon.md` | template | `ai-assistenten` |
| Tien promptpatronen met voorbeelden | `promptpatronen.md` | prompt-set | `ai-assistenten` |
| Systeeminstructie bedrijfsassistent | `systeeminstructie-bedrijfsassistent.md` | template | `ai-assistenten` |
| Checklist gevoelige gegevens | `checklist-gevoelige-gegevens.md` | checklist | `ai-assistenten` |
| GEO-auditchecklist | `geo-audit-checklist.md` | checklist | `seo-geo-ai-search` |
| Prompt set: tien commerciële vragen | `monitorset-vragen.md` | template | `seo-geo-ai-search` |
| Benchmarkraster concurrenten | `benchmark-concurrenten.md` | canvas | `seo-geo-ai-search` |
| Kanaalchecklist: klaar voor AI | `kanaalchecklist.md` | checklist | `seo-geo-ai-search` |
| 90-dagen actieplan | `90-dagen-actieplan.md` | workbook | `seo-geo-ai-search` |
| Strategiecanvas (één pagina) | `strategiecanvas.md` | canvas | `ai-marketing` |
| Prompts voor klantonderzoek | `prompts-klantonderzoek.md` | prompt-set | `ai-marketing` |
| Campagnebriefing | `campagnebriefing.md` | template | `ai-marketing` |
| Meetplan | `meetplan.md` | template | `ai-marketing` |
| Stemprofiel-sjabloon | `stemprofiel.md` | template | `ai-content` |
| Contentbriefing | `contentbriefing.md` | template | `ai-content` |
| Hergebruikmatrix | `hergebruikmatrix.md` | canvas | `ai-content` |
| Contentkalender (30 dagen) | `contentkalender.md` | workbook | `ai-content` |
| Architectuurcanvas workflow | `architectuurcanvas-workflow.md` | canvas | `ai-automatiseren` |
| Betrouwbaarheidschecklist | `betrouwbaarheidschecklist.md` | checklist | `ai-automatiseren` |
| Beslisboom agent of workflow | `beslisboom-agent-workflow.md` | checklist | `ai-automatiseren` |
| Kostenrekenblad per verwerking | `kosten-per-verwerking.md` | template | `ai-automatiseren` |
| App-specificatie (sjabloon) | `app-specificatie.md` | template | `bouwen-met-ai` |
| Drie startprojecten | `startprojecten.md` | workbook | `bouwen-met-ai` |
| Beveiligingschecklist voor AI-gegenereerde apps | `beveiligingschecklist.md` | checklist | `bouwen-met-ai` |
| Kennisbankstructuur | `kennisbankstructuur.md` | template | `ai-klantcontact` |
| Escalatieregels (sjabloon) | `escalatieregels.md` | template | `ai-klantcontact` |
| Toonprofiel klantcontact | `toonprofiel-klantcontact.md` | template | `ai-klantcontact` |
| Meetplan klantcontact | `meetplan-klantcontact.md` | checklist | `ai-klantcontact` |
| Toepassingenregister | `toepassingenregister.md` | template | `ai-operating-system` |
| Volwassenheidsmeting (20 vragen) | `volwassenheidsmeting.md` | workbook | `ai-operating-system` |
| AI-beleid op één A4 | `ai-beleid-sjabloon.md` | template | `ai-operating-system` |
| Twaalf leveranciersvragen | `leveranciersvragen.md` | checklist | `ai-operating-system` |
| ROI-rekenblad | `roi-rekenblad.md` | template | `ai-operating-system` |
| Roadmap Nu/Volgende/Later | `roadmap-canvas.md` | canvas | `ai-operating-system` |

## Bijlage J. Leerroutes (5)

| Route | Slug | Voor wie | Cursussen (volgorde) |
|---|---|---|---|
| Start hier | `start-hier` | Je begint net met AI | `ai-voor-ondernemers` → `ai-assistenten` → `ai-operating-system` |
| Groei & marketing | `groei-en-marketing` | Je wilt meer klanten bereiken | `ai-voor-ondernemers` → `seo-geo-ai-search` → `ai-marketing` → `ai-content` |
| Automatiseren | `automatiseren` | Je doet elke week hetzelfde werk met de hand | `ai-voor-ondernemers` → `ai-assistenten` → `ai-automatiseren` → `bouwen-met-ai` |
| Klantcontact | `klantcontact` | Je krijgt veel klantvragen | `ai-voor-ondernemers` → `ai-assistenten` → `ai-klantcontact` → `ai-operating-system` |
| Zelf bouwen | `ai-builder` | Je bent nieuwsgierig naar de techniek achter AI | `ai-voor-ondernemers` → `ai-assistenten` → `ai-automatiseren` → `bouwen-met-ai` |

## Bijlage K. Productiescripts voor video (13, niet gepubliceerd)

Alle 13 lessen met een `video` hebben `provider: "placeholder"`; er staat geen video online. De scripts staan in `src/content/video-production/`.

| Script | Les |
|---|---|
| `ai-assistenten/we-bouwen-een-bedrijfsassistent.md` | `ai-assistenten/we-bouwen-een-bedrijfsassistent` |
| `ai-automatiseren/je-eerste-workflow-in-tien-minuten.md` | `ai-automatiseren/je-eerste-workflow-in-tien-minuten` |
| `ai-automatiseren/van-formulier-naar-automatische-leadflow.md` | `ai-automatiseren/van-formulier-naar-automatische-leadflow` |
| `ai-automatiseren/wat-er-misgaat-in-deze-automation.md` | `ai-automatiseren/wat-er-misgaat-in-deze-automation` |
| `ai-content/een-stemprofiel-bouwen-uit-je-eigen-teksten.md` | `ai-content/een-stemprofiel-bouwen-uit-je-eigen-teksten` |
| `ai-content/van-een-expertinterview-naar-tien-stukken.md` | `ai-content/van-een-expertinterview-naar-tien-stukken` |
| `ai-klantcontact/deze-chatbot-klinkt-goed-maar-is-onveilig.md` | `ai-klantcontact/deze-chatbot-klinkt-goed-maar-is-onveilig` |
| `ai-marketing/we-bouwen-een-campagne-van-idee-tot-landingspagina.md` | `ai-marketing/we-bouwen-een-campagne-van-idee-tot-landingspagina` |
| `bouwen-met-ai/van-prompt-naar-werkende-app.md` | `bouwen-met-ai/van-prompt-naar-werkende-app` |
| `seo-geo-ai-search/ai-verkeer-herkennen-in-analytics.md` | `seo-geo-ai-search/ai-verkeer-herkennen-in-analytics` |
| `seo-geo-ai-search/meet-vandaag-je-eerste-ai-referral-traffic.md` | `seo-geo-ai-search/meet-vandaag-je-eerste-ai-referral-traffic` |
| `seo-geo-ai-search/van-gemiddelde-dienstenpagina-naar-sterke-bronpagina.md` | `seo-geo-ai-search/van-gemiddelde-dienstenpagina-naar-sterke-bronpagina` |
| `seo-geo-ai-search/waarom-deze-pagina-wel-bronwaardig-is.md` | `seo-geo-ai-search/waarom-deze-pagina-wel-bronwaardig-is` |
