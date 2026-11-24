# Storyboard — Een model kiezen: drie poortwachters, vijf kwaliteiten

Scène `acht-criteria-model` · versie 1 · les: ai-voor-ondernemers/acht-criteria-om-een-model-te-kiezen · AI voor ondernemers · module "De belangrijkste modellen"

Gegenereerd uit `src/content/scenes/acht-criteria-model.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De acht criteria waarop je een model beoordeelt.
- Waarom drie ervan ja-of-nee zijn en eerst komen.
- Weeg per taak twee kwaliteitscriteria, niet acht.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `taak` | Prompt | Jouw taak | bijv. offertes schrijven | (-5.82, 1.53) | — |
| `privacy` | Kluis | Privacy | poortwachter | (-3.37, -0.92) | — |
| `integratie` | API | Integraties | poortwachter | (-0.92, -3.37) | — |
| `kosten` | Rapport | Kosten | poortwachter | (1.53, -5.82) | — |
| `kwaliteit` | Triage | Kwaliteit | redeneren · context · schrijven · onderzoek · multimodaal | (4.6, -0.3) | — |
| `proef` | Test | Proef | op een echte taak | (2.15, 2.15) | — |
| `keuze` | Antwoord | Keuze | met datum | (-0.3, 4.6) | — |

## Verbindingen

`taak` → `privacy` · `taak` → `integratie` · `taak` → `kosten` · `privacy` → `kwaliteit` · `integratie` → `kwaliteit` · `kwaliteit` → `proef` · `proef` → `keuze`

## Stappen

### 1. Begin bij de taak, niet bij de ranglijst

**Soort:** Probleem · **duur tijdlijn:** 1468 ms · **wat verandert:** Jouw taak

**Uitleg**

Welk model is het beste? Verkeerde vraag. Het beste voor offertes schrijven is een ander dan voor marktonderzoek. Je begint dus bij de taak.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `taak` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak |
| 308 | highlight | `taak` | 260 | aan |
| 1208 | highlight | `taak` | 260 | uit |

**Tekstalternatief:** Begin bij de taak, niet bij de ranglijst. Verschijnt: Jouw taak.

### 2. Drie poortwachters komen eerst

**Soort:** Techniek · **duur tijdlijn:** 13135 ms · **wat verandert:** Privacy, Integraties, Kosten, Jouw taak → Privacy, Jouw taak → Integraties, Jouw taak → Kosten

**Uitleg**

Privacy, integraties en kosten zijn ja-of-nee. Mag je klantgegevens hier kwijt? Past het op je software? Past het in je budget? Een nee is een nee, hoe goed het model ook schrijft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `privacy` | 560 | van below |
| 90 | enter | `integratie` | 560 | van below |
| 180 | enter | `kosten` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten |
| 488 | draw | `taak>privacy` | 528 |  |
| 1016 | travel | `taak>privacy` | 1750 | 1× request |
| 2846 | draw | `taak>integratie` | 636 |  |
| 3482 | travel | `taak>integratie` | 3500 | 1× request |
| 7062 | draw | `taak>kosten` | 743 |  |
| 7805 | travel | `taak>kosten` | 5250 | 1× request |
| 13135 | state | `privacy` | 0 | ok |
| 13135 | state | `integratie` | 0 | ok |
| 13135 | state | `kosten` | 0 | warn |

**Tekstalternatief:** Drie poortwachters komen eerst. Verschijnt: Privacy, Integraties, Kosten. Een vraag reist van Jouw taak naar Privacy. Een vraag reist van Jouw taak naar Integraties. Een vraag reist van Jouw taak naar Kosten. Privacy wordt gelukt. Integraties wordt gelukt. Kosten wordt een waarschuwing.

### 3. Dan twee kwaliteitscriteria, niet acht

**Soort:** Techniek · **duur tijdlijn:** 7822 ms · **wat verandert:** Kwaliteit, Privacy → Kwaliteit, Integraties → Kwaliteit

**Uitleg**

Redeneren, context, schrijven, onderzoek, multimodaal. Weeg per taak de twee die ertoe doen en scoor 1 tot 3. Voor offertes: schrijven en context. Voor onderzoek: onderzoek en redeneren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kwaliteit` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten, kwaliteit |
| 308 | draw | `privacy>kwaliteit` | 609 |  |
| 917 | travel | `privacy>kwaliteit` | 3068 | 1× data |
| 4065 | draw | `integratie>kwaliteit` | 609 |  |
| 4674 | travel | `integratie>kwaliteit` | 3068 | 1× data |
| 7822 | state | `kwaliteit` | 0 | busy |

**Tekstalternatief:** Dan twee kwaliteitscriteria, niet acht. Verschijnt: Kwaliteit. Een pakketje data reist van Privacy naar Kwaliteit. Een pakketje data reist van Integraties naar Kwaliteit. Kwaliteit wordt bezig.

### 4. Een proef weegt zwaarder dan het raster

**Soort:** Voorbeeld · **duur tijdlijn:** 5114 ms · **wat verandert:** Proef, Keuze, Kwaliteit → Proef, Proef → Keuze

**Uitleg**

Laat twee kandidaten dezelfde echte taak doen en vergelijk. Leg de keuze vast met datum; over een half jaar loop je het raster opnieuw, zonder opnieuw te beginnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `proef` | 560 | van below |
| 90 | enter | `keuze` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten, kwaliteit, proef, keuze |
| 398 | draw | `kwaliteit>proef` | 528 |  |
| 926 | travel | `kwaliteit>proef` | 1750 | 1× response |
| 2756 | draw | `proef>keuze` | 528 |  |
| 3284 | travel | `proef>keuze` | 1750 | 1× ok |
| 5114 | state | `kwaliteit` | 0 | ok |
| 5114 | state | `proef` | 0 | ok |
| 5114 | state | `keuze` | 0 | ok |

**Tekstalternatief:** Een proef weegt zwaarder dan het raster. Verschijnt: Proef, Keuze. Een antwoord reist van Kwaliteit naar Proef. Een bevestiging reist van Proef naar Keuze. Kwaliteit wordt gelukt. Proef wordt gelukt. Keuze wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een tool schrijft prachtig, maar je mag er geen klantgegevens in zetten. Wat nu?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten, kwaliteit, proef, keuze |

**Keuze:** Wat doe je?

- **Afvallen: privacy is een poortwachter** ✓ — Bij klantgegevens is privacy een eis, geen weging. Hoe goed het ook schrijft. *(speelt 2 gebeurtenissen)*
- **Meewegen tegen de schrijfkwaliteit** ✗ — Poortwachters weeg je niet mee; ze komen eerst. Anders koop je een probleem met een mooie tekst. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jouw taak, Privacy, Integraties, Kosten, Kwaliteit, Proef, Keuze.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5890 ms · **wat verandert:** Jouw taak → Privacy, Jouw taak → Integraties, Jouw taak → Kosten, Privacy → Kwaliteit, Integraties → Kwaliteit, Kwaliteit → Proef, Proef → Keuze

**Uitleg**

Taak → drie poortwachters (ja/nee) → twee kwaliteitscriteria (1–3) → proef op een echte taak → keuze met datum. Herbeoordeel over een half jaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten, kwaliteit, proef, keuze |
| 120 | travel | `taak>privacy` | 1750 | 1× request |
| 380 | travel | `taak>integratie` | 3500 | 1× request |
| 640 | travel | `taak>kosten` | 5250 | 1× request |
| 900 | travel | `privacy>kwaliteit` | 3068 | 1× request |
| 1160 | travel | `integratie>kwaliteit` | 3068 | 1× request |
| 1420 | travel | `kwaliteit>proef` | 1750 | 1× request |
| 1680 | travel | `proef>keuze` | 1750 | 1× request |
| 1940 | state | `keuze` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Jouw taak naar Privacy. Een vraag reist van Jouw taak naar Integraties. Een vraag reist van Jouw taak naar Kosten. Een vraag reist van Privacy naar Kwaliteit. Een vraag reist van Integraties naar Kwaliteit. Een vraag reist van Kwaliteit naar Proef. Een vraag reist van Proef naar Keuze. Keuze wordt gelukt.
