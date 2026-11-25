# Storyboard — Reasoning-modellen

Scène `reasoning-modellen` · versie 1 · les: ai-voor-ondernemers/reasoning-modellen · AI voor ondernemers · module "Het nieuwe AI-landschap"

Gegenereerd uit `src/content/scenes/reasoning-modellen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een reasoning-model anders doet dan een standaardmodel, en wat het níet anders doet.
- Drie kenmerken van een taak die bepalen of nadenken loont.
- Waarom 'altijd het sterkste model' een dure gewoonte is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `regels` | Grens | Randvoorwaarden | geen donderdag, zwaar verspreid | (-4.4, 10) | — |
| `taak` | Prompt | Opgave | Mira: traject van zes weken | (-0.2, 5.8) | — |
| `standaard` | Taalmodel | Standaardmodel | antwoordt direct | (1.2, -1.2) | — |
| `antwoord` | Antwoord | Programma | voldoet, of voldoet niet | (8.2, -2.6) | — |
| `reasoning` | Beslissing | Reasoning-model | denkt eerst, antwoordt dan | (6.8, 4.4) | — |
| `stappen` | Samenvatting | Tussenstappen | ook voorspelde tekst | (12.4, 10) | — |

## Verbindingen

`taak` → `standaard` · `standaard` → `antwoord` · `taak` → `reasoning` · `reasoning` → `stappen` · `reasoning` → `antwoord` · `regels` → `taak`

## Stappen

### 1. Snel, of eerst nadenken

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Opgave, Standaardmodel, Reasoning-model

**Uitleg**

De meeste assistenten bieden tegenwoordig een keuze: een snel standaardmodel of een model dat 'nadenkt' voordat het antwoordt. Veel mensen kiezen uit voorzichtigheid altijd het zwaarste. Andersom komt ook voor: iemand laat een standaardmodel een lastige planning maken en krijgt tegenstrijdigheden. In beide gevallen is niet het model het probleem, maar de keuze ervoor.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `taak` | 560 | van below |
| 90 | enter | `standaard` | 560 | van below |
| 180 | enter | `reasoning` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning |

**Tekstalternatief:** Snel, of eerst nadenken. Verschijnt: Opgave, Standaardmodel, Reasoning-model.

### 2. Een standaardmodel antwoordt direct

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Programma, Opgave → Standaardmodel, Standaardmodel → Programma

**Uitleg**

Een standaardmodel voorspelt direct het antwoord, woord voor woord. Snel, goedkoper, uitstekend in toon, stijl, herschrijven en samenvatten. Maar het verliest de draad bij veel voorwaarden tegelijk, en het checkt zichzelf niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning, antwoord |
| 308 | draw | `taak>standaard` | 600 |  |
| 908 | travel | `taak>standaard` | 1300 | 1× request |
| 2288 | draw | `standaard>antwoord` | 600 |  |
| 2888 | travel | `standaard>antwoord` | 1300 | 1× response |
| 4268 | state | `standaard` | 0 | ok |

**Tekstalternatief:** Een standaardmodel antwoordt direct. Verschijnt: Programma. Een vraag reist van Opgave naar Standaardmodel. Een antwoord reist van Standaardmodel naar Programma. Standaardmodel wordt gelukt.

### 3. Een reasoning-model denkt eerst

**Soort:** Techniek · **duur tijdlijn:** 6248 ms · **wat verandert:** Tussenstappen, Opgave → Reasoning-model, Reasoning-model → Tussenstappen, Reasoning-model → Programma

**Uitleg**

Een reasoning-model doet iets ertussen: het produceert eerst een reeks tussenstappen (het probleem uiteenleggen, opties afwegen, zichzelf corrigeren) en schrijft pas daarna het antwoord. Soms krijg je die tussenstappen te zien, soms alleen een samenvatting ervan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `stappen` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning, antwoord, stappen |
| 308 | draw | `taak>reasoning` | 600 |  |
| 908 | travel | `taak>reasoning` | 1300 | 1× request |
| 2288 | draw | `reasoning>stappen` | 600 |  |
| 2888 | travel | `reasoning>stappen` | 1300 | 1× response |
| 4268 | draw | `reasoning>antwoord` | 600 |  |
| 4868 | travel | `reasoning>antwoord` | 1300 | 1× response |
| 6248 | state | `reasoning` | 0 | busy |
| 6248 | state | `standaard` | 0 | waiting |

**Tekstalternatief:** Een reasoning-model denkt eerst. Verschijnt: Tussenstappen. Een vraag reist van Opgave naar Reasoning-model. Een antwoord reist van Reasoning-model naar Tussenstappen. Een antwoord reist van Reasoning-model naar Programma. Reasoning-model wordt bezig.

### 4. Nadenken is geen nieuwe kennis

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Die tussenstappen zijn óók voorspelde tekst. Het model gaat niet ineens iets weten wat het eerder niet wist. Het geeft zichzelf meer ruimte om een probleem in delen op te lossen, en dat helpt bij problemen die uit delen bestaan.
Bij een feit dat het model niet heeft, helpt nadenken niets. Dan verzint het alleen uitgebreider.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning, antwoord, stappen |
| 120 | highlight | `stappen` | 260 | aan |
| 120 | state | `reasoning` | 0 | idle |
| 120 | state | `stappen` | 0 | warn |
| 1020 | highlight | `stappen` | 260 | uit |

**Tekstalternatief:** Nadenken is geen nieuwe kennis. Reasoning-model wordt rustig. Tussenstappen wordt een waarschuwing.

### 5. Drie kenmerken: twee of meer, dan nadenken

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Randvoorwaarden, Randvoorwaarden · Opgave

**Uitleg**

Meerdere stappen die van elkaar afhangen. Randvoorwaarden die tegelijk moeten gelden. Een controleerbaar antwoord. Heeft je taak er twee of meer, kies dan het reasoning-model.
En de omgekeerde regel: bij stijl, toon, varianten, samenvatten en herschrijven kies je het standaardmodel. Daar is niets om over na te denken; het is een patroon.

> **De collega-test.** Zou je deze taak aan een collega geven met de woorden 'typ dat even uit' of met 'denk daar eens rustig over na'? Het eerste is een standaardmodel. Het tweede een reasoning-model.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regels` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning, antwoord, stappen, regels |
| 308 | highlight | `regels` | 260 | aan |
| 308 | draw | `regels>taak` | 600 |  |
| 1028 | state | `regels` | 0 | ok |
| 1028 | state | `stappen` | 0 | idle |
| 1928 | highlight | `regels` | 260 | uit |

**Tekstalternatief:** Drie kenmerken: twee of meer, dan nadenken. Verschijnt: Randvoorwaarden. Randvoorwaarden hoort bij Opgave. Randvoorwaarden wordt gelukt. Tussenstappen wordt rustig.

### 6. Mira plant een groepstraject

**Soort:** Voorbeeld · **duur tijdlijn:** 7020 ms · **wat verandert:** Opgave → Standaardmodel, Standaardmodel → Programma, Opgave → Reasoning-model, Reasoning-model → Tussenstappen, Reasoning-model → Programma

**Uitleg**

Mira ontwerpt een groepstraject van zes weken voor nieuwe teamleiders. Zes sessies die op elkaar bouwen, twee deelnemers kunnen niet op donderdag, de zwaarste thema's niet in week één en niet achter elkaar, elke week een huiswerkopdracht van maximaal een half uur.
Met een standaardmodel staan de zware thema's toch in week vier en vijf en komt de donderdag drie keer voor. Met een reasoning-model haalt het programma alle voorwaarden, met een toelichting waarom week drie een lichter thema heeft gekregen.

> **Diezelfde week.** Mira laat haar nieuwsbrief herschrijven in een warmere toon. Standaardmodel, twintig seconden, klaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning, antwoord, stappen, regels |
| 120 | travel | `taak>standaard` | 1300 | 1× request |
| 1500 | travel | `standaard>antwoord` | 1300 | 1× response |
| 2880 | travel | `taak>reasoning` | 1300 | 1× request |
| 4260 | travel | `reasoning>stappen` | 1300 | 1× response |
| 5640 | travel | `reasoning>antwoord` | 1300 | 1× response |
| 7020 | state | `standaard` | 0 | warn |
| 7020 | state | `reasoning` | 0 | ok |
| 7020 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Mira plant een groepstraject. Een vraag reist van Opgave naar Standaardmodel. Een antwoord reist van Standaardmodel naar Programma. Een vraag reist van Opgave naar Reasoning-model. Een antwoord reist van Reasoning-model naar Tussenstappen. Een antwoord reist van Reasoning-model naar Programma. Standaardmodel wordt een waarschuwing. Reasoning-model wordt gelukt. Programma wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt het uurtarief van een concurrent weten. Helpt een reasoning-model hier?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning, antwoord, stappen, regels |

**Keuze:** Een feit dat het model niet heeft. Helpt nadenken?

- **Nee: zoeken of vragen helpt, nadenken niet** ✓ — Het is een feit dat het model niet heeft; nadenken verandert daar niets aan, zoeken of vragen wel. *(speelt 5 gebeurtenissen)*
- **Ja: meer tussenstappen geven een beter antwoord** ✗ — De tussenstappen zijn ook voorspelde tekst. Bij een feit dat het model niet heeft, verzint het alleen uitgebreider. *(speelt 6 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Opgave, Standaardmodel, Reasoning-model, Programma, Tussenstappen, Randvoorwaarden.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Opgave → Standaardmodel, Standaardmodel → Programma, Opgave → Reasoning-model, Reasoning-model → Tussenstappen, Reasoning-model → Programma, Randvoorwaarden · Opgave

**Uitleg**

Een reasoning-model redeneert in tussenstappen voordat het antwoordt; die stappen zijn ook voorspelde tekst, geen nieuwe kennis. Kies het bij twee of meer van: afhankelijke stappen, gelijktijdige randvoorwaarden, controleerbaar resultaat. Stijl, toon, herschrijven en samenvatten: standaardmodel. Sneller, goedkoper, even goed. De collega-test: 'typ dat even uit' of 'denk daar eens over na'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, standaard, reasoning, antwoord, stappen, regels |
| 120 | travel | `taak>standaard` | 1300 | 1× request |
| 380 | travel | `standaard>antwoord` | 1300 | 1× request |
| 640 | travel | `taak>reasoning` | 1300 | 1× request |
| 900 | travel | `reasoning>stappen` | 1300 | 1× request |
| 1160 | travel | `reasoning>antwoord` | 1300 | 1× request |
| 1420 | state | `regels` | 0 | ok |
| 1420 | state | `standaard` | 0 | ok |
| 1420 | state | `reasoning` | 0 | ok |
| 1420 | state | `stappen` | 0 | idle |
| 1420 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Opgave naar Standaardmodel. Een vraag reist van Standaardmodel naar Programma. Een vraag reist van Opgave naar Reasoning-model. Een vraag reist van Reasoning-model naar Tussenstappen. Een vraag reist van Reasoning-model naar Programma. Randvoorwaarden hoort bij Opgave. Randvoorwaarden wordt gelukt. Standaardmodel wordt gelukt. Reasoning-model wordt gelukt. Tussenstappen wordt rustig. Programma wordt gelukt.
