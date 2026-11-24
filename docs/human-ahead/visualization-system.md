# Animatie- en visualisatiesysteem

Stand: 24 november 2026. Dit document is het antwoord op de brief "Human Ahead — Animation & Interactive Visualization System": de technische audit, de geschiktheid van de voorgestelde bibliotheken, de gekozen afhankelijkheden, de architectuur, de componentinventaris, de koppeling van AI-begrippen aan visualisatievormen, de proof-of-concept-les, de validatie en de roadmap. De ontwerpregels waarbinnen dit valt staan in [design-system.md](../design-system.md) en de handoff (`handoff/CLAUDE_CODE_PROMPT.md`, §10: geen beweging zonder oorzaak, geen kleur zonder betekenis, geen verloop of glans).

## 1. Technische audit

**Wat er al staat.** Human Ahead heeft een eigen podium-engine (`src/engine/`): een 2:1-dimetrische SVG-renderer met een objectbibliotheek van 74 soorten uit drie primitieven, en een tijdlijn die een zuivere functie is van (scène, stap, tijd) → toestand. Elke module van de negen cursussen opent op zo'n scène (65 scènes), met afspelen, pauze, stappen, opnieuw, zoom, reduced motion, een `alt` per stap en keuzes met gevolg. Scènes zijn data (`buildScene`), worden bij het laden gevalideerd en door `scripts/scene-layout-check.ts` op overlap gecontroleerd. Daarnaast: CSS-bewegingstokens (`--ease-settle/move/exit`, reveal- en draw-keyframes), `Reveal`, `CountUp`, en statische MDX-diagrammen (`ConceptDiagram`, `WorkflowMap`, `DecisionMatrix`, …) die stap voor stap opbouwen via `[data-build]`.

**Geïnstalleerde animatiebibliotheken vóór dit traject.**

| Pakket | Versie | Gebruik | Oordeel |
|---|---|---|---|
| `motion` (voorheen framer-motion) | 12.43 | alleen `components/vendor/BlurText.tsx` (homepage-kop) | Goed gekozen, onderbenut. Wordt de laag voor interface-animatie. |
| `ogl` | 1.0.11 | nergens geïmporteerd | Dode afhankelijkheid; verwijderd. |
| (geen) three, anime, konva, lottie | | | |

**Wat ontbrak.** (1) Interactie met instelbare parameters en directe visuele terugkoppeling: de scènes spelen af, maar je kunt er niets in verstellen. (2) Een gedeelde laag voor interface-animatie in React (lijsten die herordenen, elementen die binnenkomen en verdwijnen) buiten de engine. (3) 3D waar afstand de uitleg is (vectorruimte). (4) Gerenderde video: de `watch-me-build`-lessen hebben een `placeholder`-provider.

**Prestaties en toegankelijkheid van de bestaande laag.** De engine gebruikt geen SVG-filters, verlopen of `<animate>`; één `requestAnimationFrame`-lus per podium; reduced motion toont de eindtoestand. Dat is de maat voor alles wat erbij komt.

## 2. Geschiktheid en compatibiliteit

Licentie en onderhoud zijn gecontroleerd op GitHub en npm (november 2026).

| Bibliotheek | Licentie | Laatste release | Past bij | Overlapt met | Oordeel |
|---|---|---|---|---|---|
| **motion** 12.43 | MIT | nov 2026 | React 19, `motion/react`, `MotionConfig reducedMotion="user"`, `layout`-animaties | eigen CSS-reveal (klein) | **Gebruiken** voor interface-animatie en labs. Al aanwezig. |
| **three** 0.187 | MIT | okt 2026 | lazy per lab via `next/dynamic` | niets in de codebase | **Gebruiken, beperkt**: alleen waar 3D de uitleg ís (vectorruimte). Tree-shaken ~150 kB gz, apart geladen. |
| anime.js 4.5 | MIT | nov 2026 | SVG-choreografie met tijdlijn | **de engine-tijdlijn** (zuiver, deterministisch, testbaar) | **Niet** opnemen: een tweede tijdlijnmodel naast de engine verdubbelt de bewegingstaal. Alles wat anime zou doen, doet `timeline.ts` al met vaste tokens. |
| Konva 10.11 | MIT | 2026 | canvas-scenegraph met hit-testing | engine-renderer (SVG) | **Niet**: SVG geeft gratis toegankelijkheid (rollen, labels, CSS-variabelen voor thema). Canvas pas bij >2.000 objecten, wat geen les heeft. |
| two.js 0.8 | MIT | aug 2026 | renderer-agnostische 2D-API | engine, SVG | **Niet**: abstractie zonder winst. |
| Motion Canvas 3.17 | MIT | 2026 | zelfstandige explainer-video's met editor (generator-based) | eigen scènedata | **Evalueren voor video, niet voor de site**: eigen scènegraph, eigen editor, Vite-project; de lesscènes zouden opnieuw gebouwd moeten worden. |
| Remotion 4.0 | **Remotion License** (gratis tot 3 medewerkers; daarboven bedrijfslicentie; v5 wijzigt de voorwaarden) | 2026 | React-componenten per frame renderen naar MP4 | — | **Kandidaat voor video**: de engine-tijdlijn is per frame uit te rekenen (`evaluate(scene, step, t)`), dus een scène kan zonder extra animatiecode naar video. Alleen na een licentiebesluit (bedrijfslicentie boven 3 medewerkers; de brief verbiedt het aangaan van betaalde abonnementen zonder besluit). |
| lottie-web | MIT | 2026 | After Effects-bestanden afspelen | de hele ontwerpregel "beweging uit data" | **Niet**: beweging uit een designtool buiten de code, geen tokens, geen thema. |
| Manim CE | MIT | 2026 | Python, wiskundige explainer-video's | Remotion/Motion Canvas | **Niet** in de webstack; hooguit voor losse video's, maar dan met een tweede visuele taal. |
| ola 1.2 | MIT | mrt 2025 | getallen interpoleren | `easing.ts`, motion | **Niet**: twintig regels die er al staan. |
| Proton 7 | MIT | 2026 | deeltjessystemen | engine-deeltjes (kubusjes met betekenis) | **Niet**: decoratieve deeltjes zijn verboden (§10). |
| remotion-dev/skills | geen licentie vermeld | — | agent-instructies voor Remotion | — | Pas relevant als Remotion wordt gekozen. |

## 3. Gekozen afhankelijkheden

- `motion` ^12.43 (bestond al): `motion/react` in de labs en in `components/content/labs.tsx` met `MotionConfig reducedMotion="user"`.
- `three` ^0.187 + `@types/three` (dev): alleen in `src/lab/EmbeddingSpace3D.tsx`, geladen via `next/dynamic` met `ssr: false` als de lezer op "3D" klikt.
- Verwijderd: `ogl` (ongebruikt).
- Niet toegevoegd: anime.js, Konva, two.js, lottie-web, Proton, ola, Manim, Motion Canvas, Remotion (zie §2).

Bij `npm audit` staan vooraf bestaande meldingen op `next` en `zod`; die zijn niet door dit traject ontstaan en horen bij een aparte upgrade.

## 4. Architectuur

Drie lagen, één bewegingstaal.

| Laag | Waarvoor | Techniek | Tokens |
|---|---|---|---|
| **Podium** (`src/engine/`) | verhalende scènes per stap: objecten, stromen, toestanden, camera | eigen SVG-renderer, zuivere tijdlijn | `timeline.ts`, `easing.ts` |
| **Labs** (`src/lab/`) | interactieve begrippen met parameters en directe terugkoppeling | React + SVG, `motion/react` voor binnenkomen, herordenen, verdwijnen; `three` alleen in het 3D-lab | `src/lab/tokens.ts` (DUR, EASE, T, TONE) = dezelfde maten als CSS en engine |
| **Interface** (`src/components/`) | reveal, tellers, stapwissels, kaarten | CSS-tokens, `Reveal`, `CountUp`, `motion` waar layout-animatie nodig is | `globals.css` `--ease-*` |

Regels voor een lab:
1. **Zuiver model.** De uitleg zit in een module zonder DOM (`toy-model.ts`): tokenizer, n-gram-model met temperatuur, embeddings, aandacht. Alles is een functie van de invoer, met een zaadje voor toeval, en heeft unittests.
2. **Eén kader.** `LabFrame` (eyebrow, titel, intro, werkvlak op `--stage`, bedieningsbalk, toelichting). De bedieningsbalk `LabControls` heeft dezelfde vorm als die van het podium.
3. **Kleur met betekenis.** `TONE`: mens peach, AI lavendel, data sky, gebeurtenis lemon, gelukt/fout. Nooit een kleur voor de sier.
4. **Tekst naast beeld.** Elke waarde staat ook als tekst (mono), elke schuifregelaar heeft `aria-valuetext`, elk SVG-element dat je kiest is een `button` met toetsenbord.
5. **Minder beweging.** `useReducedMotion()` uit motion en `MotionConfig reducedMotion="user"`: eindtoestand meteen, geen `pathLength`-animaties, 3D zonder autorotatie.
6. **Lazy.** Elk lab is een eigen chunk (`next/dynamic`), met een `stage`-skeleton als placeholder; een lab zonder gebruik kost de les niets.

## 5. Componentinventaris

| Component | Bestand | Doet |
|---|---|---|
| `LabFrame` | `src/lab/primitives.tsx` | kader met eyebrow, titel, intro, werkvlak, bediening, toelichting |
| `Slider` | idem | schuifregelaar met label, waarde (mono), `aria-valuetext`, hint; `lab-range`-utility in globals.css |
| `TokenChip` | idem | token als chip met id; vervolgstukje hangt aan het vorige; animatie bij binnenkomst |
| `BarRow` | idem | label, balk in de inkt van de toon, waarde; herordent met `layout` |
| `Legend` | idem | pigmentblokjes met betekenis |
| `LabControls` | idem | afspelen/pauze (inkt, rond), stap, opnieuw, teller, extra |
| `TokenizerLab` | `src/lab/TokenizerLab.tsx` | tekst → tokens met ids; presets; telling |
| `NextTokenLab` | `src/lab/NextTokenLab.tsx` | kansverdeling volgend woord, temperatuur, trekken, afspelen, zelf kiezen; drie beginnen (herinnering, uurtarief, hoofdstad) |
| `EmbeddingSpace` | `src/lab/EmbeddingSpace.tsx` | 2D-ruimte met buren en cosinus-gelijkenis; schakelaar naar 3D |
| `EmbeddingSpace3D` | `src/lab/EmbeddingSpace3D.tsx` | dezelfde ruimte in three.js, draaibaar, klik op een punt; kleuren uit het thema |
| `AttentionLab` | `src/lab/AttentionLab.tsx` | aandachtsgewichten vanuit een gekozen woord |
| `labs.tsx` | `src/components/content/labs.tsx` | MDX-registratie, code-splitting, `MotionConfig` |
| `toy-model.ts` | `src/lab/toy-model.ts` | tokenizer, corpus, n-gram-model, softmax met temperatuur, zaadje, embeddings, aandacht |
| `tokens.ts` | `src/lab/tokens.ts` | DUR, EASE, T (motion-transities), STAGGER, TONE |

Bestaand en hergebruikt: `SceneView`/`ScenePlayer` (podium), `MiniScene` (stilstaand), `ConceptDiagram` en de andere MDX-diagrammen, `Reveal`, `CountUp`.

## 6. Begrip → visualisatievorm

| Begrip | Vorm | Laag | Status |
|---|---|---|---|
| Hoe een assistent werkt, RAG, workflows, lagen van een webapp | verhalende scène met stromen en toestanden | podium | 65 scènes live |
| Tokenisatie | tekst → chips met ids, telling | lab `TokenizerLab` | live |
| Volgend-woordvoorspelling, temperatuur, verzinnen | kansverdeling als balken, parameter, afspelen | lab `NextTokenLab` | live |
| Embeddings, "wat erbij hoort" | 2D/3D-ruimte met buren | lab `EmbeddingSpace` | live |
| Aandacht / contextvenster | gewogen bogen tussen tokens | lab `AttentionLab` | live |
| Neuraal netwerk (lagen, gewichten) | interactief diagram met knopen en verbindingen, activatie per laag | lab (SVG + motion) | roadmap |
| Transformer-blok | stap-voor-stap diagram: embedding → aandacht → feed-forward → kans | lab, progressive disclosure | roadmap |
| Prompt-engineering | simulatie: briefing-onderdelen aan/uit → kwaliteitsmeter | lab met toy-scoring | roadmap |
| Datapijplijn (automatisering) | geanimeerde pijplijn met pakketjes en foutpad | podium (bestaat: `workflow-zes-blokken`) + lab met parameters (retries, timeouts) | roadmap |
| Vectorruimte van documenten (RAG-retrieval) | 3D-ruimte met vraag en chunks | lab (three) | roadmap |
| Beslisboom (escalatie, governance) | interactieve boom met keuzes | podium-keuzes + lab | roadmap |
| Video-explainers (`watch-me-build`) | gerenderde video uit scènedata | Remotion (na licentiebesluit) of Motion Canvas | roadmap |

## 7. Proof of concept

Les **Machine learning, generatieve AI en LLM's** (cursus 01, module 1, les 2) heeft nu vier labs op de plek waar de tekst het begrip introduceert: tokens bij "De kern", de betekenisruimte bij "een goed gevoel voor wat erbij hoort", het volgend-woordlab en het aandachtslab bij "Zo werkt het". De lestekst verwijst naar het lab ("het begin Uurtarief produceert een bedrag dat er goed uitziet en nergens op slaat"). De tekstspeler toont de labs per stap, zoals de rest van de inhoud.

Het speelgoedmodel is eerlijk benoemd: een model van dertig zinnen, geen model van het internet; de vorm van het gedrag is hetzelfde. Dat maakt de drie beginnen tot één argument: herinneringsmail (patroon: gaat goed), uurtarief (feit: plausibel bedrag, niet waar), hoofdstad (waar en waarschijnlijk vallen toevallig samen).

## 8. Validatie

- Unittests: `tests/unit/lab.test.ts` (tokenizer, verdeling, temperatuur, terugval, zaadje, buren, aandachtsgewichten).
- E2E: `tests/e2e/lab.spec.ts` (invoer verandert tokens; stapzichtbaarheid; trekken, opnieuw, temperatuur, uurtarief → bedrag; aandacht wisselt; reduced motion toont de eindtoestand). De les staat ook in de axe-run (`tests/e2e/a11y.spec.ts`, WCAG 2.1 A/AA, geen serious/critical).
- Toegankelijkheid: alle interactie via knoppen en schuifregelaars met namen; SVG-punten en -woorden zijn `role="button"` met toetsenbord; waarden ook als tekst; `aria-live` op de geschreven tekst; focusringen in `--edge`.
- Prestaties: de labs zijn aparte chunks die pas laden op de les; three laadt pas bij "3D". Maten staan in de tabel hieronder (uit `next build`, gzip). De labs gebruiken geen filters of verlopen; Motion animeert alleen `opacity`, `transform` en `width` van balken; het 3D-lab heeft één rAF-lus en ruimt alles op bij verlaten.

| Chunk (productiebuild, gzip) | Grootte | Wanneer geladen |
|---|---|---|
| elk lab (`TokenizerLab`, `NextTokenLab`, `EmbeddingSpace`, `AttentionLab`) | 6 tot 8 kB | pas op de les, per lab |
| `three` + `EmbeddingSpace3D` | 140 kB | alleen na een klik op "3D" |
| `motion/react` (gedeeld) | al aanwezig voor de homepage-kop | gedeeld met de rest van de site |

Een lezer die de les opent zonder op 3D te klikken laadt dus ruim 30 kB extra; wie wel klikt 170 kB, en pas dan.

## 9. Roadmap voor de overige lessen

Volgorde op leerwinst per uur bouwwerk; elk lab is een herbruikbaar component dat meer dan één les bedient.

1. **Briefing-simulator** (cursus 02, "De zes onderdelen van een briefing"; ook 05 contentbriefing): onderdelen aan/uit, een toy-score voor volledigheid en een voorbeeldantwoord dat meebeweegt. Hergebruik: `Slider`, `BarRow`, `LabFrame`.
2. **Contextvenster-meter** (02, "Bijlagen, projectkennis en gespreksstatus"): tokens die het venster vullen, wat eruit valt; hergebruik `TokenChip`.
3. **Retrieval-ruimte** (08, RAG-les; 03, entiteiten): `EmbeddingSpace` met documentchunks en een vraag; 3D-variant bestaat al.
4. **Pijplijn met parameters** (06, betrouwbaarheid): retries, timeouts en ontdubbeling als schuifregelaars op de bestaande scène `workflow-zes-blokken`; pakketjes die falen en opnieuw gaan.
5. **Neuraal netwerk en transformer** (01, "AI zonder jargon" verdieping; 02 "Hoe werkt een AI-assistent"): lagendiagram met activatie, daarna het transformer-blok als progressive disclosure.
6. **Beslisbomen** (08 escalatie, 09 governance): de keuzes uit de scènes als bedienbare boom met gevolg.
7. **Meetlabs** (03 AI-verkeer, 04 nulmeting): kleine simulaties met de bestaande `charts.tsx`.
8. **Video**: besluit over Remotion (licentie) of Motion Canvas; daarna een renderer die `evaluate()` per frame tekent en de `watch-me-build`-placeholders vervangt.

Per lab: eerst het zuivere model met tests, dan het kader, dan de les; elke nieuwe visuele vorm komt in dit document en in `design-system.md`.
