# Werkverslag 23 en 24 november 2026

Branch `design/ux-ui-redesign`, acht commits, 336 bestanden gewijzigd ten opzichte van `4a29b8b`. Alles is gecommit met de repo-identiteit "Human Ahead"; de werkboom is schoon. Per onderdeel: wat de vraag was, wat er is gedaan, hoe het is gecontroleerd en wat bewust open staat.

## Overzicht van de commits

| Commit | Wanneer | Onderwerp |
|---|---|---|
| `c7c59c9` | 23 nov 12:41 | Visuele bibliotheek voor het podium, lespagina op één scherm, gekleurde cursusboom, ⌘K-zoekpalet |
| `c9ffde8` | 23 nov 13:08 | Design-systeemdocumentatie bijgewerkt; zip van het ontwerpsysteem geleverd |
| `5b30cfa` | 23 nov 21:34 | Visual Laboratory uit de handoff: tokens, lettertypen, podium-engine en het leskader van het ontwerpbord |
| `3806698` | 23 nov 21:48 | Leskader: meer contrast en grotere, beter leesbare typografie (naar het AlgoLab-voorbeeld) |
| `b629c21` | 24 nov 20:40 | Elke module een geanimeerde scène; leskader exact naar bord 1h; alle pagina's nagelopen |
| `665e155` | 24 nov 21:18 | Leskader op telefoons: stappillen op een eigen regel, kolommen nooit breder dan het scherm |
| `7aa755e` | 24 nov 22:04 | Handoff afgerond: merk, fase-4-componenten en -schermen, normscène, lestekst van de leadlessen |
| `cd26389` | 24 nov 22:26 | Interactieve labs: audit, architectuur en een proof-of-concept-les |

## 1. Dev-server en vergelijking met designed-to-scale (23 november, ochtend)

**Vraag.** De site opende niet; daarna de vergelijking met het voorbeeld: alles op één scherm, de visuele elementen in de animatie echt ontworpen, een duidelijkere navigatieboom met kleur per type.

**Gedaan.**
- Dev-server herstart (`preview_start`, poort 3210).
- Een visuele bibliotheek voor het podium gebouwd en het leskader naar één scherm gebracht (kop, boom, podium, paneel), met een cursusboom die mappen nummert, kleur per lessoort geeft en de voortgang onderaan vastzet.
- ⌘K-zoekpalet met groepen per cursus.
- Documentatie van het design-systeem bijgewerkt en een zip geleverd (`~/Downloads/human-ahead-design-system.zip`).

## 2. Handoff-pakket: Visual Laboratory (23 november, middag en avond)

**Vraag.** Het handoff-pakket (`handoff/README.md`, `CLAUDE_CODE_PROMPT.md`, `globals.v2.css`, `reference/ha-iso.js`, het ontwerpbord) uitvoeren: plan per fase, fase 1 uitvoeren, controles uit §9, diff tonen; daarna "ga door". Later: "dit is niet pixel perfect, doe beter je best" en het AlgoLab-voorbeeld (meer contrast, grotere letters).

**Gedaan.**
- Fase 1: tokens (warm papier en inkt, zeven pigmenten met één betekenis, materiaal-triplets), lettertypen Bricolage Grotesque, Instrument Sans en JetBrains Mono, utilities (surface, tile, stage, eyebrow, rule-accent, field), migratie-aliassen voor oude klassen.
- Fase 2: de podium-engine opnieuw naar het bord: 2:1-dimetrische projectie (az 45°, el 30°, 24 px per eenheid), drie primitieven (box, cilinder, bol) plus vloervorm, bibliotheek van 74 soorten in zeven families, glyphs als polylijnen, labels in mono onder het object met botsingscontrole, verbindingen op de vloer met groef, kubusdeeltjes in de kleur van hun herkomst, vloerringen en badges voor toestanden, camera die alles in beeld houdt.
- Fase 4 (lespagina): het leskader van bord 1h, stappen als pillen, podium met zwevende bedieningsbalk en zoom, paneel met eyebrow, badge, uitleg, keuze en één brede knop.
- Contrast en typografie vergroot naar het AlgoLab-voorbeeld; de tailwind-merge-bug opgelost waardoor "Volgende stap" leeg was (`ui` ontbrak in de font-size-groep).
- Het bord is met Playwright nagemeten (kolommen 288 en 360 px, mono 10,5 px, radius 10 en 14, paddings, kleuren) in plaats van geschat.

**Controles.** `tsc`, eslint, 50 unittests, 30 visuele baselines opnieuw opgenomen, e2e op desktop, tablet en mobiel; §9-zoekopdrachten leeg behalve de Google-kleuren in `AuthForms.tsx` (gedocumenteerde uitzondering).

## 3. Elke module een animatie en het frame exact naar bord 1h (24 november)

**Vraag.** "Elke module moet een animatie visual bevatten; het moet meer visueel zijn dan tekst, dat is de USP; audit content en pas aan waar nodig." En daarna, met een schermafbeelding van het bord: "waarom ziet het er niet zo uit? fix het en doorloop alle pagina's op correctheid van het design system."

**Gedaan: scènes.**
- Audit: 63 modules, 8 met scène, 56 zonder. Per module de leadles gekozen (eerste explain-les, anders read, anders de eerste).
- Declaratieve scènebouwer `src/content/scenes/patterns.ts` (`buildScene`): automatische plaatsing in een slangraster, verbindingen uit stromen, choreografie uit vaste bewegingstokens, schaalvergroting tot de lay-outcontrole nul overlappingen geeft.
- 56 nieuwe scènes, één bestand per cursus, elk gebouwd uit "De kern" en "Samengevat" van de les; vaste vorm: vijf tot zeven stappen, één kennischeck met uitleg, een samenvatting waarin alle stromen nog één keer lopen. Alle 63 modules openen nu op een scène; de leadles kreeg `scene:` en een hogere `version`.
- Storyboards (64), transformatiematrix, inventaris en audit opnieuw gegenereerd; inhoudelijke audit en aanwijzingen voor lestekst en contentproductie toegevoegd aan `docs/learning/content-audit.manual.md`.

**Gedaan: leskader.**
- Op een lesroute houdt `AppShell` zich stil (geen navigatiebalk, geen demobanner); `LessonBar` is de balk van het kader: merkteken, cursus / les, stappillen, zoeken, account-icoon met de vier richtingen erin. Buiten de app (lesvoorproef) staat "Start gratis".
- Kader radius 14; boom 288 px met de boardmaten; podium zonder kader op papier met doelpil, zoomknoppen 38 px, toestandspil (Speelt / Pauze / Stap klaar) en legenda, bedieningsbalk 60 px; paneel 360 px met de gemeten typografie, meetwaarden als lijst, notitievak op papier, één brede knop, vorige/volgende les.
- Camera kadert op brede schermen alles wat zichtbaar is, inclusief de geplaatste labels (`frameFor` gebruikt dezelfde labelplaatsing als de renderer). Daardoor wordt rechts niets meer afgesneden.
- Tekstlessen kregen hetzelfde kader en dezelfde balk.
- Telefoon: stappillen op een eigen regel, kolommen `minmax(0,1fr)` zodat niets breder is dan het scherm.

**Gedaan: alle pagina's nagelopen.** 60 routes op 1440 px geschoten en bekeken. Eén echte fout: de publieke lesvoorproef crashte omdat de balk de app-schil verwachtte (opgelost). Eén losse hex in `CourseVisual` vervangen.

**Controles.** tsc, eslint, 50 unittests, layoutcheck 0 overlappingen, visuele baselines, e2e desktop en mobiel groen op de productiebuild; bekend blijft de demo-exit-test over plain http.

## 4. Open punten van de handoff afgewerkt (24 november, avond)

**Vraag.** "Ga door met wat open stond."

**Gedaan: lestekst van 56 leadlessen.** Eén doelzin bovenaan die bij de scène past, de stapsgewijze uitleg ingedikt tot een alinea die naar de animatiestappen verwijst, dubbele kennischecks verwijderd, alinea's boven 110 woorden gesplitst. Definities, voorbeelden, templates, bronnen en quizzen ongemoeid. Woordental van 181.971 naar 179.053.

**Gedaan: fase 3, merk.** Het logo is de podiumsoort `logo` (twee inktpilaren, violette brug, amberen bol), getekend door dezelfde engine; in het donkere thema worden de pilaren papier via `--mark-ink-*`. OG-beeld: papier, merk, kop in Bricolage, mini-scène rechts. Letterlijke kleurwaarden staan alleen nog in `src/engine/tokens.ts`. Nieuw: `MiniScene` en één mini-scène per cursus (`src/content/mini-scenes.ts`).

**Gedaan: fase 4, componenten en schermen.** Card (haarlijn, geen schaduw of verplaatsing), Progress (cursusinkt op `--line`, 3 en 5 px), Section (`tone="tint"`, koppen Bricolage 600), Nav (kruimelpad met ›, PageHeader, FilterPills, EmptyState met mini-scène, StageSkeleton), ThemeToggle, Reveal, CountUp, Curriculum (nummer mono, lessoort-icoon, duur mono, slotje), definitiekaart (`surface-quiet` met `rule-accent`), cookiebanner (linksonder, 380 px, Accepteren/Instellen), kompas (notitie in info-soft, kbd-chips), ScenePlayer (klik op een object geeft een inkt-tooltipkaart met familie, naam en één zin; inktpil achter het label; "Wat er verandert"). Schermen: Vandaag, catalogus en cursuskaarten met mini-scènes, grafieken zonder verlopen, foutstaten als strook, zoekpalet en demotour. Migratie-aliassen uit globals.css en alle componenten verwijderd; dode `CourseFilters` verwijderd.

**Gedaan: fase 5.** Normscène `kcc-agent-assist` (klant belt → transcript → triage → kennis → agent-assist → medewerker beslist → CRM), gekoppeld aan de oefening over antwoordsjablonen. De acht oude scènes gebruiken nu de specifieke soorten (owner, customer, kcc-agent, context-window, retrieval). 65 scènes, 0 lay-outfouten.

**Controles.** Desktop 31, mobiel/tablet 30 e2e-tests groen, 30 visuele baselines, 50 unittests; §9 schoon.

**Bewust open.** De 3D-verkenner (patroon G) en `text-accent` op publieke tools en formulieren; genoteerd in `docs/human-ahead/visual-lab-plan.md`.

## 5. Animatie- en visualisatiesysteem (24 november, laat)

**Vraag.** De brief "Animation & Interactive Visualization System": audit, geschiktheidsmatrix, afhankelijkheden, architectuur, inventaris, begrip → vorm, één high-fidelity les, validatie, roadmap.

**Gedaan.** Alles staat in `docs/human-ahead/visualization-system.md`.
- Audit: de engine is al de verhalende laag; `motion` stond al geïnstalleerd (alleen gebruikt in één kop); `ogl` was ongebruikt en is verwijderd. Ontbrak: interactie met parameters, een gedeelde React-animatielaag, 3D waar afstand de uitleg is, video.
- Keuze: `motion` voor interface en labs; `three` alleen lazy in het 3D-lab. Niet: anime.js, Konva, two.js, lottie, Proton, ola, Manim, Motion Canvas. Remotion is kandidaat voor video, maar heeft een bedrijfslicentie boven drie medewerkers: besluit aan jou, niets aangegaan.
- Architectuur: drie lagen (podium, labs, interface) met één bewegingstaal; `src/lab/tokens.ts` gelijk aan CSS en engine. Primitieven: LabFrame, Slider, TokenChip, BarRow, Legend, LabControls. Zuiver speelgoedmodel met tests: tokenizer, n-gram-model met temperatuur en zaadje, embeddings, aandacht.
- Proof of concept: de les "Machine learning, generatieve AI en LLM's" heeft vier labs: tekst wordt tokens; het volgende woord met temperatuur en drie beginnen (herinnering, uurtarief dat een bedrag verzint, hoofdstad); betekenisruimte in 2D en draaibaar 3D; aandacht tussen woorden.
- Validatie: 57 unittests, lab-e2e (invoer, stapzichtbaarheid, trekken, temperatuur, reduced motion), de les in de axe-run; elk lab 6 tot 8 kB gzip en pas geladen op de les, three 140 kB pas na een klik op 3D.
- Roadmap: briefing-simulator, contextvenster-meter, retrieval-ruimte, pijplijn met parameters, neuraal netwerk en transformer, beslisbomen, meetlabs, video na het licentiebesluit.

## Hoe je het ziet

- Dev-server: `npm run dev` (poort 3210), demo via `/demo`.
- Scèneles: `/app/courses/ai-assistenten/hoe-werkt-een-ai-assistent`; klik op een object voor de tooltipkaart.
- Labs: `/app/courses/ai-voor-ondernemers/machine-learning-generatieve-ai-en-llms#stap-3` en `#stap-4`.
- Catalogus met mini-scènes: `/courses` en `/app/learn`; Vandaag: `/app`.
- OG-beeld: `/og?title=Hoe%20werkt%20een%20AI-assistent%3F&kind=course`.

## Wat aandacht vraagt

- `npm audit` meldt bestaande kwetsbaarheden in `next` en `zod`; die vragen een aparte upgrade.
- De e2e-test "demo cannot reach admin and can be left" faalt alleen over plain http op de productiebuild (bekend, niet veroorzaakt door dit werk).
- Besluit over Remotion (licentie) bepaalt het videospoor.
- E2e draai je het betrouwbaarst tegen een productiebuild (`npx next build && npx next start -p 3211`, `E2E_BASE_URL=http://localhost:3211`), met twee workers en de visuele tests met één.
