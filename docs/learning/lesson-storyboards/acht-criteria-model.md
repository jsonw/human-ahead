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
| `taak` | Prompt | Jouw taak | bijv. offertes schrijven | (-10.78, 2.82) | — |
| `privacy` | Kluis | Privacy | poortwachter | (-6.24, -1.71) | — |
| `integratie` | API | Integraties | poortwachter | (-1.71, -6.24) | — |
| `kosten` | Rapport | Kosten | poortwachter | (2.82, -10.78) | — |
| `kwaliteit` | Triage | Kwaliteit | redeneren · context · schrijven · onderzoek · multimodaal | (8.51, -0.56) | — |
| `proef` | Test | Proef | op een echte taak | (3.98, 3.98) | — |
| `keuze` | Antwoord | Keuze | met datum | (-0.56, 8.51) | — |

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

**Soort:** Techniek · **duur tijdlijn:** 2576 ms · **wat verandert:** Privacy, Integraties, Kosten, Jouw taak → Privacy, Jouw taak → Integraties, Jouw taak → Kosten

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
| 1136 | draw | `taak>integratie` | 600 |  |
| 1856 | draw | `taak>kosten` | 600 |  |
| 2576 | state | `privacy` | 0 | ok |
| 2576 | state | `integratie` | 0 | ok |
| 2576 | state | `kosten` | 0 | warn |

**Tekstalternatief:** Drie poortwachters komen eerst. Verschijnt: Privacy, Integraties, Kosten. Jouw taak leidt naar Privacy. Jouw taak leidt naar Integraties. Jouw taak leidt naar Kosten. Privacy wordt gelukt. Integraties wordt gelukt. Kosten wordt een waarschuwing.

### 3. Dan twee kwaliteitscriteria, niet acht

**Soort:** Techniek · **duur tijdlijn:** 1748 ms · **wat verandert:** Kwaliteit, Privacy → Kwaliteit, Integraties → Kwaliteit

**Uitleg**

Redeneren, context, schrijven, onderzoek, multimodaal. Weeg per taak de twee die ertoe doen en scoor 1 tot 3. Voor offertes: schrijven en context. Voor onderzoek: onderzoek en redeneren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kwaliteit` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten, kwaliteit |
| 308 | draw | `privacy>kwaliteit` | 600 |  |
| 1028 | draw | `integratie>kwaliteit` | 600 |  |
| 1748 | state | `kwaliteit` | 0 | busy |

**Tekstalternatief:** Dan twee kwaliteitscriteria, niet acht. Verschijnt: Kwaliteit. Privacy leidt naar Kwaliteit. Integraties leidt naar Kwaliteit. Kwaliteit wordt bezig.

### 4. Een proef weegt zwaarder dan het raster

**Soort:** Voorbeeld · **duur tijdlijn:** 1694 ms · **wat verandert:** Proef, Keuze, Kwaliteit → Proef, Proef → Keuze

**Uitleg**

Laat twee kandidaten dezelfde echte taak doen en vergelijk. Leg de keuze vast met datum; over een half jaar loop je het raster opnieuw, zonder opnieuw te beginnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `proef` | 560 | van below |
| 90 | enter | `keuze` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten, kwaliteit, proef, keuze |
| 398 | draw | `kwaliteit>proef` | 528 |  |
| 1046 | draw | `proef>keuze` | 528 |  |
| 1694 | state | `kwaliteit` | 0 | ok |
| 1694 | state | `proef` | 0 | ok |
| 1694 | state | `keuze` | 0 | ok |

**Tekstalternatief:** Een proef weegt zwaarder dan het raster. Verschijnt: Proef, Keuze. Kwaliteit leidt naar Proef. Proef leidt naar Keuze. Kwaliteit wordt gelukt. Proef wordt gelukt. Keuze wordt gelukt.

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

**Soort:** Samenvatting · **duur tijdlijn:** 900 ms · **wat verandert:** Jouw taak → Privacy, Jouw taak → Integraties, Jouw taak → Kosten, Privacy → Kwaliteit, Integraties → Kwaliteit, Kwaliteit → Proef, Proef → Keuze

**Uitleg**

Taak → drie poortwachters (ja/nee) → twee kwaliteitscriteria (1–3) → proef op een echte taak → keuze met datum. Herbeoordeel over een half jaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, privacy, integratie, kosten, kwaliteit, proef, keuze |
| 120 | state | `keuze` | 0 | ok |

**Tekstalternatief:** Samengevat. Jouw taak leidt naar Privacy. Jouw taak leidt naar Integraties. Jouw taak leidt naar Kosten. Privacy leidt naar Kwaliteit. Integraties leidt naar Kwaliteit. Kwaliteit leidt naar Proef. Proef leidt naar Keuze. Keuze wordt gelukt.
