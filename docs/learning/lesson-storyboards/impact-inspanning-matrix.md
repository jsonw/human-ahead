# Storyboard — De impact × inspanning-matrix

Scène `impact-inspanning-matrix` · versie 1 · les: ai-voor-ondernemers/de-impact-inspanning-matrix · AI voor ondernemers · module "Vind jouw eerste use cases"

Gegenereerd uit `src/content/scenes/impact-inspanning-matrix.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier vakken en wat je in elk vak doet.
- Hoe je impact en inspanning eerlijk inschat, inclusief controleren en onderhouden.
- Waarom je begint in het vak dat het minst indrukwekkend klinkt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kans` | Prompt | Een kans | bijv. offertes voorbereiden | (-5.15, 0.34) | — |
| `niet` | Grens | Niet-lijst | gaat vóór de matrix | (-2.41, -2.41) | — |
| `quick` | Trigger | Quick win | hoge impact, lage inspanning | (0.34, -5.15) | — |
| `strategisch` | Workflow | Strategisch | plannen, één tegelijk | (5.15, -0.34) | — |
| `experiment` | Test | Experimenteel | vrijdagmiddag | (2.41, 2.41) | — |
| `vermijd` | Waarschuwing | Vermijden | opschrijven waarom | (-0.34, 5.15) | — |

## Verbindingen

`kans` → `niet` · `niet` → `quick` · `niet` → `strategisch` · `niet` → `experiment` · `niet` → `vermijd`

## Stappen

### 1. Twee assen, vier vakken

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Quick win, Strategisch, Experimenteel, Vermijden

**Uitleg**

Impact: wat levert het op als het werkt? Inspanning: wat kost het om het werkend te krijgen én te houden? Samen geven ze vier vakken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `quick` | 560 | van below |
| 90 | enter | `strategisch` | 560 | van below |
| 180 | enter | `experiment` | 560 | van below |
| 270 | enter | `vermijd` | 560 | van below |
| 0 | focus | `camera` | 900 | op quick, strategisch, experiment, vermijd |

**Tekstalternatief:** Twee assen, vier vakken. Verschijnt: Quick win, Strategisch, Experimenteel, Vermijden.

### 2. Eerst de niet-lijst

**Soort:** Techniek · **duur tijdlijn:** 1046 ms · **wat verandert:** Een kans, Niet-lijst, Een kans → Niet-lijst

**Uitleg**

Vóór je iets in de matrix zet: staat het op je niet-lijst? Gevoelige gegevens, beslissingen over mensen, alles wat je niet kunt controleren. Dan is de matrix niet aan de orde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kans` | 560 | van below |
| 90 | enter | `niet` | 560 | van below |
| 0 | focus | `camera` | 900 | op quick, strategisch, experiment, vermijd, kans, niet |
| 398 | draw | `kans>niet` | 528 |  |
| 1046 | state | `niet` | 0 | ok |

**Tekstalternatief:** Eerst de niet-lijst. Verschijnt: Een kans, Niet-lijst. Een kans leidt naar Niet-lijst. Niet-lijst wordt gelukt.

### 3. Impact eerlijk rekenen

**Soort:** Techniek · **duur tijdlijn:** 1928 ms · **wat verandert:** Niet-lijst → Quick win

**Uitleg**

Impact = tijd per keer × frequentie × wie het merkt, per jaar. Tien minuten per offerte, vijf per week, een klant die sneller antwoord krijgt: dat telt op.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op quick, strategisch, experiment, vermijd, kans, niet |
| 120 | highlight | `quick` | 260 | aan |
| 120 | draw | `niet>quick` | 528 |  |
| 1668 | highlight | `quick` | 260 | uit |

**Tekstalternatief:** Impact eerlijk rekenen. Niet-lijst leidt naar Quick win.

### 4. Inspanning: het deel dat iedereen vergeet

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Niet-lijst → Strategisch

**Uitleg**

Inspanning = leren + inrichten + controleren + onderhouden. De laatste twee worden vergeten, en juist die bepalen of iets blijft werken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op quick, strategisch, experiment, vermijd, kans, niet |
| 120 | draw | `niet>strategisch` | 600 |  |
| 840 | state | `strategisch` | 0 | warn |

**Tekstalternatief:** Inspanning: het deel dat iedereen vergeet. Niet-lijst leidt naar Strategisch. Strategisch wordt een waarschuwing.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een terugkerende taak, materiaal dat je al hebt, een controle van één minuut. Welk vak?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op quick, strategisch, experiment, vermijd, kans, niet |

**Keuze:** Welk vak?

- **Quick win: hier begin je** ✓ — Resultaat binnen een maand, en daarmee het vertrouwen en de ervaring voor de rest. *(speelt 2 gebeurtenissen)*
- **Strategisch: eerst goed plannen** ✗ — Strategisch is hoge impact met hoge inspanning. Dit kost weinig: dus quick win, en meteen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Quick win, Strategisch, Experimenteel, Vermijden, Een kans, Niet-lijst.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1800 ms · **wat verandert:** Niet-lijst → Quick win, Niet-lijst → Strategisch, Niet-lijst → Experimenteel, Niet-lijst → Vermijden

**Uitleg**

Niet-lijst eerst. Dan: quick wins nu, strategisch plannen (één tegelijk), experimenteel op vrijdagmiddag, vermijden met de reden erbij.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op quick, strategisch, experiment, vermijd, kans, niet |
| 360 | draw | `niet>experiment` | 600 |  |
| 1080 | draw | `niet>vermijd` | 600 |  |
| 1800 | state | `quick` | 0 | ok |
| 1800 | state | `vermijd` | 0 | error |

**Tekstalternatief:** Samengevat. Niet-lijst leidt naar Quick win. Niet-lijst leidt naar Strategisch. Niet-lijst leidt naar Experimenteel. Niet-lijst leidt naar Vermijden. Quick win wordt gelukt. Vermijden wordt een fout.
