# Storyboard — Waarom context belangrijker is dan de perfecte prompt

Scène `trucje-of-briefing` · versie 1 · les: ai-assistenten/waarom-context-belangrijker-is-dan-de-perfecte-prompt · Werken met ChatGPT, Claude & AI-assistenten · module "Goede instructies geven"

Gegenereerd uit `src/content/scenes/trucje-of-briefing.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom "de perfecte prompt" niet bestaat, en wat er wél bestaat.
- Het verschil tussen een trucje en een briefing.
- Hoe je in één zin kunt zien of een opdracht gaat werken.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Mens | Jij |  | (-3, 3) | zichtbaar |
| `collega` | Mens | Nieuwe collega | slim, snel, weet niets | (-1.5, 1.5) | — |
| `model` | AI-model | Taalmodel |  | (-1.5, 1.5) | — |
| `venster` | Geheugen | Contextvenster | wat het model ziet | (0, 0) | — |
| `trucje` | Document | Trucje | 'wereldklasse copywriter' | (-0.5, 4.5) | — |
| `doel` | Document | Doel |  | (0.5, 3.5) | — |
| `context` | Document | Context |  | (1.5, 2.5) | — |
| `grenzen` | Document | Grenzen |  | (2.5, 1.5) | — |
| `materiaal` | Kennisbank | Materiaal | voorbeeld + verbeteringen | (3.5, 0.5) | — |
| `vorm` | Document | Vorm |  | (4.5, -0.5) | — |
| `criteria` | Document | Criteria |  | (5.5, -1.5) | — |
| `resultaat` | Resultaat | Nieuwsbrief |  | (-5, 0) | — |

## Verbindingen

`jij` → `model` · `model` → `venster` · `trucje` → `venster` (boog) · `doel` → `venster` (boog) · `context` → `venster` (boog) · `grenzen` → `venster` (boog) · `materiaal` → `venster` (boog) · `vorm` → `venster` (boog) · `criteria` → `venster` (boog) · `model` → `resultaat`

## Stappen

### 1. "Schrijf een nieuwsbrief." Wat krijg je?

**Soort:** Probleem · **duur tijdlijn:** 2350 ms · **wat verandert:** Jij en een nieuwe collega, Een algemene nieuwsbrief

**Uitleg**

Stel je neemt een nieuwe collega aan. Slim, snel, goed in schrijven. Op de eerste dag zeg je: "Schrijf een nieuwsbrief." Je krijgt iets algemeens. Niet omdat de collega slecht is, maar omdat je niets hebt verteld: voor wie, waarover, in welke toon, met welk doel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `collega` | 480 | van below |
| 0 | focus | `camera` | 650 | op jij, collega, resultaat |
| 450 | draw | `jij-model` | 400 |  |
| 900 | travel | `jij-model` | 600 | 1× request |
| 1500 | enter | `resultaat` | 450 | van below |
| 1500 | draw | `model-resultaat` | 350 |  |
| 1850 | travel | `model-resultaat` | 500 | 1× error |
| 2350 | state | `resultaat` | 0 | warn |

**Tekstalternatief:** Jij staat links. Een nieuwe collega verschijnt rechts van je; een pakketje gaat naar de collega en er komt een resultaat terug met een waarschuwing: algemeen.

### 2. Precies dat gebeurt met een AI-assistent

**Soort:** Idee · **duur tijdlijn:** 1450 ms · **wat verandert:** Collega wordt taalmodel, Contextvenster

**Uitleg**

Het model heeft geen gebrek aan vaardigheid. Het heeft een gebrek aan context. En context krijgt het maar op één manier: doordat jij het meegeeft, in het venster dat het model ziet.

> **Trucje of briefing.** Een trucje is een formulering die het model zou moeten 'ontsluiten': een magisch zinnetje, een rol. Een briefing is wat je een goede collega geeft: doel, situatie, grenzen, materiaal, vorm en hoe je beoordeelt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | exit | `collega` | 300 |  |
| 250 | enter | `model` | 480 | van scale |
| 600 | enter | `venster` | 480 | van below |
| 0 | focus | `camera` | 700 | op jij, model, venster, resultaat |
| 1050 | draw | `model-venster` | 400 |  |
| 1450 | state | `venster` | 0 | warn |
| 0 | state | `resultaat` | 0 | idle |

**Tekstalternatief:** De collega maakt plaats voor een taalmodel op dezelfde plek. Rechts verschijnt het contextvenster, verbonden met het model. Het venster is leeg.

### 3. Het trucje: "Je bent een wereldklasse copywriter"

**Soort:** Voorbeeld · **duur tijdlijn:** 2400 ms · **wat verandert:** Trucje in het venster, Resultaat: algemeen

**Uitleg**

"Je bent een wereldklasse copywriter. Schrijf een pakkende nieuwsbrief." Resultaat: een nieuwsbrief die bij elk bedrijf zou passen. Veel bijvoeglijke naamwoorden. Het trucje zet één regel in het venster, en die regel zegt niets over jouw werk.

**Meetwaarden:** In het venster = 1 trucje · Resultaat = algemeen, voor elk bedrijf

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `trucje` | 480 | van below |
| 0 | focus | `camera` | 700 | op model, venster, trucje, resultaat |
| 400 | draw | `trucje-venster` | 400 |  |
| 850 | travel | `trucje-venster` | 650 | 1× request |
| 1500 | state | `model` | 0 | busy |
| 1900 | travel | `model-resultaat` | 500 | 1× error |
| 2400 | state | `resultaat` | 0 | warn |
| 2400 | state | `model` | 0 | idle |

**Tekstalternatief:** Een rood document, het trucje, verschijnt onder het venster en reist erin. Het model werkt en het resultaat krijgt een waarschuwing: algemeen.

### 4. De briefing: zes dingen die je een collega ook vertelt

**Soort:** Techniek · **duur tijdlijn:** 4150 ms · **wat verandert:** Zes onderdelen in het venster, Resultaat: bruikbaar

**Uitleg**

Doel, context, grenzen, materiaal, vorm, criteria. "Een nieuwsbrief van 200 woorden voor onze bestaande klanten, zzp'ers in de bouw, over onze nieuwe urenregistratie-app. Doel: laten overstappen. Toon: direct, je-vorm. Hieronder onze vorige nieuwsbrief en de drie belangrijkste verbeteringen." Resultaat: bruikbaar na één redactieronde.

**Meetwaarden:** In het venster = doel + context + grenzen + materiaal + vorm + criteria · Resultaat = bruikbaar na één redactieronde

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | exit | `trucje` | 300 |  |
| 0 | undraw | `trucje-venster` | 250 |  |
| 200 | enter | `doel` | 420 | van below |
| 330 | enter | `context` | 420 | van below |
| 460 | enter | `grenzen` | 420 | van below |
| 590 | enter | `materiaal` | 420 | van below |
| 720 | enter | `vorm` | 420 | van below |
| 850 | enter | `criteria` | 420 | van below |
| 0 | focus | `camera` | 800 | op model, venster, doel, context, grenzen, materiaal, vorm, criteria, resultaat |
| 900 | draw | `doel-venster` | 350 |  |
| 1000 | draw | `context-venster` | 350 |  |
| 1100 | draw | `grenzen-venster` | 350 |  |
| 1200 | draw | `materiaal-venster` | 350 |  |
| 1300 | draw | `vorm-venster` | 350 |  |
| 1400 | draw | `criteria-venster` | 350 |  |
| 1500 | travel | `doel-venster` | 600 | 1× request |
| 1640 | travel | `context-venster` | 600 | 1× request |
| 1780 | travel | `grenzen-venster` | 600 | 1× request |
| 1920 | travel | `materiaal-venster` | 600 | 3× request |
| 2060 | travel | `vorm-venster` | 600 | 1× request |
| 2200 | travel | `criteria-venster` | 600 | 1× request |
| 2800 | state | `venster` | 0 | ok |
| 2900 | state | `model` | 0 | busy |
| 3300 | travel | `model-resultaat` | 500 | 1× response |
| 3800 | state | `resultaat` | 0 | ok |
| 3800 | state | `model` | 0 | idle |
| 3800 | highlight | `resultaat` | 350 | aan |

**Tekstalternatief:** Het trucje vervaagt. Zes onderdelen verschijnen in een boog: doel, context, grenzen, materiaal, vorm, criteria. Elk stuurt een pakketje naar het venster. Het model werkt en het resultaat wordt groen.

### 5. Dezelfde taak, drie keer

**Soort:** Voorbeeld · **duur tijdlijn:** 700 ms · **wat verandert:** Drie versies naast elkaar

**Uitleg**

Het verschil zit niet in slimme woorden. Het zit in wat je hebt verteld. Kies een versie en kijk wat er in het venster zat en wat eruit kwam.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op model, venster, doel, materiaal, criteria, resultaat |

**Keuze:** Welke versie van de opdracht?

- **Trucje: "Je bent een wereldklasse copywriter"** — Eén regel in het venster, en die zegt niets over jouw klanten, product of toon. Het model vult alle gaten zelf in. *(speelt 12 gebeurtenissen)*
- **Halve briefing: "Schrijf een nieuwsbrief voor onze klanten over ons nieuwe product"** — Beter: er staat een doel en een beetje context. Maar het model gokt wie je klanten zijn, wat het product is en hoe je klinkt. *(speelt 10 gebeurtenissen)*
- **Briefing: doel, klanten, product, toon, en de vorige nieuwsbrief als voorbeeld** — Alles wat een nieuwe collega ook nodig heeft. Bruikbaar na één kleine redactieronde. Het verschil zit in wat je hebt verteld. *(speelt 10 gebeurtenissen)*

**Tekstalternatief:** Alle onderdelen staan in beeld. De keuze laat per versie zien welke onderdelen het venster in gaan en of het resultaat algemeen, gegokt of bruikbaar is.

### 6. Materiaal wordt het vaakst vergeten en maakt het grootste verschil

**Soort:** Idee · **duur tijdlijn:** 2350 ms · **wat verandert:** Nadruk op materiaal

**Uitleg**

De eigenaar van een fysiotherapiepraktijk probeerde twintig "beste prompts". Alles klonk als een folder. Toen plakte ze vijf van haar eigen beste posts erbij met "zo klink ik", en beschreef ze haar praktijk in drie zinnen. De volgende post was in één keer bruikbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 650 | op venster, materiaal, resultaat |
| 300 | highlight | `materiaal` | 350 | aan |
| 700 | travel | `materiaal-venster` | 600 | 5× request |
| 1700 | state | `venster` | 0 | ok |
| 1900 | travel | `model-resultaat` | 450 | 1× response |
| 2350 | state | `resultaat` | 0 | ok |

**Tekstalternatief:** Het materiaalblok licht op en stuurt een reeks pakketjes naar het venster. Het resultaat wordt groen.

### 7. De snelle test

**Soort:** Check · **duur tijdlijn:** 650 ms · **wat verandert:** Eén testvraag

**Uitleg**

Lees je opdracht hardop. Welke vraag vertelt je of hij gaat werken?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 650 | op jij, model, venster |

**Keuze:** Welke vraag is de snelle test?

- **Is mijn prompt lang genoeg?** ✗ — Lengte zegt niets. Een lange opdracht zonder materiaal is nog steeds een gok. *(speelt 1 gebeurtenissen)*
- **Zou een nieuwe collega hieruit begrijpen wat ik bedoel?** ✓ — Zo nee, dan weet het model het ook niet. Zo ja, dan komt er waarschijnlijk iets bruikbaars uit. *(speelt 2 gebeurtenissen)*
- **Heb ik het model een rol gegeven?** ✗ — Een rol is een trucje. Soms helpt het een beetje; meestal was de formulering het probleem niet. *(speelt 1 gebeurtenissen)*

**Tekstalternatief:** Het model en het venster staan centraal. De keuze toont de testvraag.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1550 ms · **wat verandert:** De briefing in één beeld

**Uitleg**

Een assistent heeft geen gebrek aan vaardigheid, maar aan context. De perfecte prompt bestaat niet; een goede briefing wel: doel, context, grenzen, materiaal, vorm, criteria. Test: zou een nieuwe collega dit begrijpen?

**Meetwaarden:** In het venster = wat je een collega ook vertelt

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 800 | op jij, model, venster, doel, context, grenzen, materiaal, vorm, criteria, resultaat |
| 0 | state | `venster` | 0 | ok |
| 0 | state | `resultaat` | 0 | ok |
| 600 | travel | `jij-model` | 450 | 1× request |
| 1100 | travel | `model-resultaat` | 450 | 1× response |

**Tekstalternatief:** Alle zes onderdelen, het model, het venster en een groen resultaat staan in beeld.
