# Storyboard — Doe de volwassenheidsmeting

Scène `doe-de-volwassenheidsmeting` · versie 1 · les: ai-operating-system/doe-de-volwassenheidsmeting · AI Operating System voor je bedrijf · module "AI-volwassenheid"

Gegenereerd uit `src/content/scenes/doe-de-volwassenheidsmeting.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Twintig vragen in vijf domeinen beantwoorden met 0, 1 of 2; een 2 moet je kunnen laten zien.
- Uit het totaal je fase halen en uit de verdeling je zwakste domein.
- Minstens één ander laten invullen; verschillen zijn informatie.
- Een conclusie in één zin met een actie die binnen een week start.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `invullers` | Team | Drie invullers | jij plus twee collega's | (-7.6, 2) | — |
| `vragen` | Test | Twintig vragen | 0, 1 of 2; een 2 laat je zien | (-2.8, -2.8) | — |
| `domeinen` | Rapport | Vijf domeinen | vier vragen per domein | (2, -7.6) | — |
| `fase` | Beslissing | Fase | Mira: adopteren, 19 punten | (5.2, 0.4) | — |
| `conclusie` | Document | Conclusiezin | start binnen een week | (0.4, 5.2) | — |
| `zwakste` | Waarschuwing | Zwakste domein | Mira: Meten, met 1 | (-4.4, 10) | — |

## Verbindingen

`invullers` → `vragen` · `vragen` → `domeinen` · `domeinen` → `fase` · `domeinen` → `zwakste` · `fase` → `conclusie` · `zwakste` → `conclusie`

## Stappen

### 1. Twintig vragen in plaats van een gevoel

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Twintig vragen, Vijf domeinen, Fase, Conclusiezin

**Uitleg**

Je weet ongeveer in welke fase je bedrijf zit. 'Ongeveer' is niet genoeg om een roadmap op te bouwen. Deze meting vervangt het gevoel door twintig vragen in vijf domeinen. Het resultaat is geen rapportcijfer; het is een aanwijzing waar je volgende stap zit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 90 | enter | `domeinen` | 560 | van below |
| 180 | enter | `fase` | 560 | van below |
| 270 | enter | `conclusie` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie |

**Tekstalternatief:** Twintig vragen in plaats van een gevoel. Verschijnt: Twintig vragen, Vijf domeinen, Fase, Conclusiezin.

### 2. Stap 1: bepaal wie invult

**Soort:** Techniek · **duur tijdlijn:** 2568 ms · **wat verandert:** Drie invullers, Drie invullers → Twintig vragen

**Uitleg**

Alleen invullen gaat snel en is onbetrouwbaar; je kent je eigen bedrijf te goed en te slecht tegelijk. Vul het zelf in en laat één collega die veel met AI werkt en één die er weinig mee doet hetzelfde doen. De verschillen zijn interessanter dan de scores. Werk je alleen, doe dan een tweede ronde alsof een kritische vriend meekijkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `invullers` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie, invullers |
| 308 | draw | `invullers>vragen` | 600 |  |
| 908 | travel | `invullers>vragen` | 1300 | 3× request |
| 2568 | state | `invullers` | 0 | ok |

**Tekstalternatief:** Stap 1: bepaal wie invult. Verschijnt: Drie invullers. Een vraag reist van Drie invullers naar Twintig vragen. Drie invullers wordt gelukt.

### 3. Stap 2: beantwoord de twintig vragen

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Twintig vragen → Vijf domeinen

**Uitleg**

Per vraag drie antwoorden: 0 is nee, 1 is deels of informeel, 2 is ja, en ik kan het laten zien. Dat laatste is de toets: een document, een meting, een lijst. Vier vragen per domein: gebruik, afspraken, gegevens, mensen, meten.

> **Waar bijna iedereen te hoog scoort.** Bij vraag 6, 9 en 13: kan een collega het beleid navertellen, weten medewerkers welke gegevens wel en niet mogen, is de basisopleiding vastgelegd? 'Ze weten het wel' is een 1, geen 2. Vraag het vandaag aan één collega.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie, invullers |
| 120 | draw | `vragen>domeinen` | 600 |  |
| 720 | travel | `vragen>domeinen` | 1300 | 1× data |
| 2100 | state | `vragen` | 0 | busy |

**Tekstalternatief:** Stap 2: beantwoord de twintig vragen. Een pakketje data reist van Twintig vragen naar Vijf domeinen. Twintig vragen wordt bezig.

### 4. Stap 3 en 4: fase uit het totaal, zwakte uit de verdeling

**Soort:** Techniek · **duur tijdlijn:** 5428 ms · **wat verandert:** Zwakste domein, Vijf domeinen → Fase, Vijf domeinen → Zwakste domein

**Uitleg**

Tel op, maximaal 40. 0 tot 10: verkennen. 11 tot 20: adopteren. 21 tot 30: integreren. 31 tot 40: opschalen. Een score op de grens? Kies de lagere fase.
Tel daarna per domein, maximaal 8. Het domein met de laagste score is belangrijker dan je totaal, want daar breekt het als je verder bouwt. Verschillen je invullers meer dan twee punten op een domein, dan is de waarheid meestal het laagste antwoord.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zwakste` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie, invullers, zwakste |
| 308 | highlight | `zwakste` | 260 | aan |
| 308 | draw | `domeinen>fase` | 600 |  |
| 908 | travel | `domeinen>fase` | 1300 | 1× data |
| 2288 | draw | `domeinen>zwakste` | 600 |  |
| 2888 | travel | `domeinen>zwakste` | 1300 | 1× data |
| 4268 | state | `vragen` | 0 | ok |
| 4268 | state | `fase` | 0 | ok |
| 4268 | state | `zwakste` | 0 | warn |
| 5168 | highlight | `zwakste` | 260 | uit |

**Tekstalternatief:** Stap 3 en 4: fase uit het totaal, zwakte uit de verdeling. Verschijnt: Zwakste domein. Een pakketje data reist van Vijf domeinen naar Fase. Een pakketje data reist van Vijf domeinen naar Zwakste domein. Twintig vragen wordt gelukt. Fase wordt gelukt. Zwakste domein wordt een waarschuwing.

### 5. Stap 5: de conclusie in één zin

**Soort:** Techniek · **duur tijdlijn:** 2720 ms · **wat verandert:** Fase → Conclusiezin, Zwakste domein → Conclusiezin

**Uitleg**

Format: 'We zitten in fase X met zoveel punten; ons zwakste domein is Y met die score, dus onze eerste stap is Z.' Die zin is het eerste onderdeel van je eindproject en de eerste regel van 'Nu' in je roadmap. Kan de actie niet in één week starten, dan is hij te groot. Maak hem kleiner.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie, invullers, zwakste |
| 120 | highlight | `conclusie` | 260 | aan |
| 120 | draw | `fase>conclusie` | 600 |  |
| 840 | draw | `zwakste>conclusie` | 600 |  |
| 1560 | state | `conclusie` | 0 | ok |
| 2460 | highlight | `conclusie` | 260 | uit |

**Tekstalternatief:** Stap 5: de conclusie in één zin. Fase leidt naar Conclusiezin. Zwakste domein leidt naar Conclusiezin. Conclusiezin wordt gelukt.

### 6. Mira: adopteren, zwakste domein Meten

**Soort:** Voorbeeld · **duur tijdlijn:** 3000 ms · **wat verandert:** Vijf domeinen → Fase, Vijf domeinen → Zwakste domein, Zwakste domein → Conclusiezin

**Uitleg**

Mira scoorde 19 punten: hoog op Gebruik, redelijk op Gegevens, laag op Afspraken en Meten. Als solo-ondernemer vond ze beleid eerst overdreven. Het A4-beleid kwam een week later, in een kwartier, vooral als afspraak met zichzelf over wat er met cliëntgegevens gebeurt.

> **Mira's conclusiezin.** 'Adopteren, 19 punten; zwakste domein Meten met 1; eerste stap: twee weken bijhouden hoeveel tijd intakeverslagen me kosten, met en zonder assistent.'

**Meetwaarden:** Totaal = 19 van 40 · Zwakste domein = Meten, 1 van 8

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie, invullers, zwakste |
| 120 | travel | `domeinen>fase` | 1300 | 1× data |
| 1500 | travel | `domeinen>zwakste` | 1300 | 1× data |
| 3000 | state | `fase` | 0 | ok |
| 3000 | state | `zwakste` | 0 | warn |
| 3000 | state | `conclusie` | 0 | ok |

**Tekstalternatief:** Mira: adopteren, zwakste domein Meten. Een pakketje data reist van Vijf domeinen naar Fase. Een pakketje data reist van Vijf domeinen naar Zwakste domein. Zwakste domein leidt naar Conclusiezin. Fase wordt gelukt. Zwakste domein wordt een waarschuwing. Conclusiezin wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een bedrijf scoort 26 punten in totaal, maar 2 op Gegevens. Wat zegt de meting?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie, invullers, zwakste |

**Keuze:** 26 punten, 2 op Gegevens. Welke conclusie klopt?

- **Het zwakste domein bepaalt de stap: eerst Gegevens** ✓ — Een bedrijf met 26 punten en 2 op Gegevens is geen integreer-bedrijf; het is een bedrijf met een privacyprobleem dat toevallig goed meet. *(speelt 4 gebeurtenissen)*
- **Integreren: 26 valt tussen 21 en 30** ✗ — Het domein met de laagste score is belangrijker dan je totaal, want daar breekt het als je verder bouwt. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Twintig vragen, Vijf domeinen, Fase, Conclusiezin, Drie invullers, Zwakste domein.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Drie invullers → Twintig vragen, Twintig vragen → Vijf domeinen, Vijf domeinen → Fase, Vijf domeinen → Zwakste domein, Fase → Conclusiezin, Zwakste domein → Conclusiezin

**Uitleg**

Twintig vragen, vijf domeinen, score 0 tot 2. Een 2 moet je kunnen laten zien. Het totaal geeft je fase; het zwakste domein geeft je volgende stap. Laat minstens één ander invullen; verschillen zijn informatie. De conclusie is één zin met een actie die binnen een week start.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, domeinen, fase, conclusie, invullers, zwakste |
| 120 | travel | `invullers>vragen` | 1300 | 1× request |
| 380 | travel | `vragen>domeinen` | 1300 | 1× request |
| 640 | travel | `domeinen>fase` | 1300 | 1× request |
| 900 | travel | `domeinen>zwakste` | 1300 | 1× request |
| 1160 | state | `invullers` | 0 | ok |
| 1160 | state | `vragen` | 0 | ok |
| 1160 | state | `fase` | 0 | ok |
| 1160 | state | `zwakste` | 0 | warn |
| 1160 | state | `conclusie` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Drie invullers naar Twintig vragen. Een vraag reist van Twintig vragen naar Vijf domeinen. Een vraag reist van Vijf domeinen naar Fase. Een vraag reist van Vijf domeinen naar Zwakste domein. Fase leidt naar Conclusiezin. Zwakste domein leidt naar Conclusiezin. Drie invullers wordt gelukt. Twintig vragen wordt gelukt. Fase wordt gelukt. Zwakste domein wordt een waarschuwing. Conclusiezin wordt gelukt.
