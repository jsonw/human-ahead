# Storyboard — Een benchmark uitvoeren

Scène `een-benchmark-uitvoeren` · versie 1 · les: seo-geo-ai-search/een-benchmark-uitvoeren · SEO + GEO: gevonden worden in Google én AI · module "Concurrenten analyseren"

Gegenereerd uit `src/content/scenes/een-benchmark-uitvoeren.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Drie concurrenten, gekozen op wat de antwoorden zeiden. Per concurrent één pagina.
- Zeven factoren, 28 cellen, elk een waarneming en een score. Dezelfde strengheid voor jezelf.
- Het patroon zit in de factor waarop je tegen twee of drie verliest, niet in één concurrent.
- Onverklaard is een geldige uitkomst. Niet opvullen met een gok.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `baseline` | Rapport | Concurrentiebeeld | uit je AI Visibility Baseline | (-15.82, 1.94) | — |
| `concurrenten` | Klanten | Drie concurrenten | regionaal, landelijk, onverwacht | (-9.9, -3.98) | — |
| `paginas` | Website | Eén pagina elk | de geciteerde URL, met datum | (-3.98, -9.9) | — |
| `raster` | Spreadsheet | Benchmarkraster | vier kolommen, zeven factoren | (1.94, -15.82) | — |
| `buiten` | Ophalen | Zoeken op naam | autoriteit, vermeldingen | (12.86, 1.02) | — |
| `citaties` | Fragmenten | Citaties | x van 60, uit je nulmeting | (6.94, 6.94) | — |
| `patroon` | Test | Patroon | Van Dijk: onderwerpdekking | (1.02, 12.86) | — |

## Verbindingen

`baseline` → `concurrenten` · `concurrenten` → `paginas` · `paginas` → `raster` · `buiten` → `raster` · `citaties` → `raster` · `raster` → `patroon`

## Stappen

### 1. Eén hypothese is toeval, drie is een patroon

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Concurrentiebeeld, Drie concurrenten, Benchmarkraster

**Uitleg**

Een hypothese over één concurrent kan toeval zijn; dezelfde factor die bij drie concurrenten terugkomt, is een patroon. Deze oefening vult het raster voor drie bedrijven naast jezelf. Veertig minuten, in één zitting: wie het over dagen verspreidt, gaat tussendoor anders kijken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `baseline` | 560 | van below |
| 90 | enter | `concurrenten` | 560 | van below |
| 180 | enter | `raster` | 560 | van below |
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster |

**Tekstalternatief:** Eén hypothese is toeval, drie is een patroon. Verschijnt: Concurrentiebeeld, Drie concurrenten, Benchmarkraster.

### 2. Stap 1 en 2: drie concurrenten, één pagina elk

**Soort:** Techniek · **duur tijdlijn:** 2930 ms · **wat verandert:** Eén pagina elk, Concurrentiebeeld → Drie concurrenten, Drie concurrenten · Eén pagina elk

**Uitleg**

Kies drie uit je concurrentiebeeld: één die wint op de vraag die jij het liefst zou winnen, één die in de meeste antwoorden voorkomt, en één die je niet verwachtte. Niet op omzet of wie je op beurzen tegenkomt; op wat de antwoorden zeiden.
Per concurrent de pagina die als bron stond, met URL en datum. Voor jezelf de pagina die diezelfde vraag zou moeten beantwoorden, ook als die slecht is. Vooral als die slecht is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `paginas` | 560 | van below |
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster, paginas |
| 308 | draw | `baseline>concurrenten` | 561 |  |
| 869 | travel | `baseline>concurrenten` | 1300 | 1× data |
| 2249 | draw | `concurrenten>paginas` | 561 |  |
| 2930 | state | `concurrenten` | 0 | ok |
| 2930 | state | `paginas` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: drie concurrenten, één pagina elk. Verschijnt: Eén pagina elk. Een pakketje data reist van Concurrentiebeeld naar Drie concurrenten. Drie concurrenten hoort bij Eén pagina elk. Drie concurrenten wordt gelukt. Eén pagina elk wordt gelukt.

### 3. Stap 3: vier factoren op hun site

**Soort:** Techniek · **duur tijdlijn:** 2061 ms · **wat verandert:** Eén pagina elk → Benchmarkraster

**Uitleg**

Per pagina, per factor, één zin en een score. Onderwerpdekking: hoeveel pagina's over dit onderwerp, en linken ze naar elkaar? Structuur: koppen als vragen, echte tabellen, veelgestelde vragen, gestructureerde data. Entiteit: wie, wat, voor wie en waar. Bewijs: eigen cijfers, een auteur met reden, een datum, verwijzingen. 0 ontbreekt, 1 aanwezig, 2 sterk.

> **Je eigen kolom.** Je weet dat je veertig projecten hebt gedaan; de pagina noemt er nul. Dan is bewijs een 0. Een systeem leest je pagina, niet je hoofd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster, paginas |
| 120 | draw | `paginas>raster` | 561 |  |
| 681 | travel | `paginas>raster` | 1300 | 1× data |
| 2061 | state | `raster` | 0 | busy |

**Tekstalternatief:** Stap 3: vier factoren op hun site. Een pakketje data reist van Eén pagina elk naar Benchmarkraster. Benchmarkraster wordt bezig.

### 4. Stap 4 en 5: buiten hun site, en de citaties

**Soort:** Techniek · **duur tijdlijn:** 4358 ms · **wat verandert:** Zoeken op naam, Citaties, Zoeken op naam → Benchmarkraster, Citaties → Benchmarkraster

**Uitleg**

Autoriteit: wordt hij genoemd of gelinkt door branchemedia, leveranciers, instanties, lokale pers? Vermeldingen elders: bedrijfsprofiel, reviews, directories, LinkedIn, en zegt elk kanaal hetzelfde? Zoeken op bedrijfsnaam volstaat.
De zevende factor komt uit je zestig metingen: per concurrent in hoeveel metingen zijn domein als bron stond, als 'x van 60'. Deze rij is het resultaat van alles erboven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `buiten` | 560 | van below |
| 90 | enter | `citaties` | 560 | van below |
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster, paginas, buiten, citaties |
| 398 | draw | `buiten>raster` | 600 |  |
| 998 | travel | `buiten>raster` | 1300 | 1× data |
| 2378 | draw | `citaties>raster` | 600 |  |
| 2978 | travel | `citaties>raster` | 1300 | 1× data |
| 4358 | state | `raster` | 0 | ok |
| 4358 | state | `buiten` | 0 | ok |
| 4358 | state | `citaties` | 0 | ok |

**Tekstalternatief:** Stap 4 en 5: buiten hun site, en de citaties. Verschijnt: Zoeken op naam, Citaties. Een pakketje data reist van Zoeken op naam naar Benchmarkraster. Een pakketje data reist van Citaties naar Benchmarkraster. Benchmarkraster wordt gelukt. Zoeken op naam wordt gelukt. Citaties wordt gelukt.

### 5. Stap 6: lees het raster

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Patroon, Benchmarkraster → Patroon

**Uitleg**

Schrijf onder het raster per concurrent het grootste verschil met jou, als hypothese. En de factor waarop je tegen twee of drie van de drie verliest: dat is geen hypothese meer, dat is het patroon. Scoort een concurrent overal gelijk of lager en wordt hij toch vaker geciteerd, schrijf dan 'onverklaard'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `patroon` | 560 | van below |
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster, paginas, buiten, citaties, patroon |
| 308 | highlight | `patroon` | 260 | aan |
| 308 | draw | `raster>patroon` | 600 |  |
| 1028 | state | `patroon` | 0 | ok |
| 1928 | highlight | `patroon` | 260 | uit |

**Tekstalternatief:** Stap 6: lees het raster. Verschijnt: Patroon. Benchmarkraster leidt naar Patroon. Patroon wordt gelukt.

### 6. Het raster van Van Dijk

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

De landelijke keten scoorde 2 op onderwerpdekking (veertien pagina's over warmtepompen) en op autoriteit. De regionale installateur 2 op vermeldingen elders (ruim honderd reviews). Het eenmansbedrijf 2 op bewijs. Van Dijk zelf: 2 op bewijs, 1 op structuur, 0 op entiteit, 1 op onderwerpdekking.

> **Van Dijk Installatie.** De factor waarop het tegen alle drie verloor: onderwerpdekking. Eén sterke pagina tegenover een cluster. Dat werd de hoofdlijn van het 90-dagenplan.

**Meetwaarden:** Cellen = 28 · Verliest op = onderwerpdekking

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster, paginas, buiten, citaties, patroon |
| 120 | highlight | `patroon` | 260 | aan |
| 120 | state | `patroon` | 0 | warn |
| 1020 | highlight | `patroon` | 260 | uit |

**Tekstalternatief:** Het raster van Van Dijk. Patroon wordt een waarschuwing.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je scoort je eigen kolom. Je weet dat je veertig projecten hebt gedaan, maar je pagina noemt er nul. Wat scoor je op bewijs?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster, paginas, buiten, citaties, patroon |

**Keuze:** Bewijs in je eigen kolom?

- **0: wat er op de pagina staat telt** ✓ — Dezelfde strengheid voor alle vier kolommen, anders meet het raster je zelfbeeld. Een systeem leest je pagina, niet je hoofd. *(speelt 4 gebeurtenissen)*
- **2: het bewijs bestaat, het staat alleen niet online** ✗ — Dan scoor je wat je weet in plaats van wat er staat. Het raster vergelijkt pagina's, en jouw pagina noemt nul projecten. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Concurrentiebeeld, Drie concurrenten, Benchmarkraster, Eén pagina elk, Zoeken op naam, Citaties, Patroon.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Concurrentiebeeld → Drie concurrenten, Drie concurrenten · Eén pagina elk, Eén pagina elk → Benchmarkraster, Zoeken op naam → Benchmarkraster, Citaties → Benchmarkraster, Benchmarkraster → Patroon

**Uitleg**

Drie concurrenten, gekozen op wat de antwoorden zeiden. Per concurrent één pagina. Zeven factoren, 28 cellen, elk een waarneming en een score. Dezelfde strengheid voor jezelf. Het patroon zit in de factor waarop je tegen twee of drie verliest, niet in één concurrent. Onverklaard is een geldige uitkomst. Niet opvullen met een gok.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op baseline, concurrenten, raster, paginas, buiten, citaties, patroon |
| 120 | travel | `baseline>concurrenten` | 1300 | 1× request |
| 380 | travel | `paginas>raster` | 1300 | 1× request |
| 640 | travel | `buiten>raster` | 1300 | 1× request |
| 900 | travel | `citaties>raster` | 1300 | 1× request |
| 1160 | state | `baseline` | 0 | ok |
| 1160 | state | `concurrenten` | 0 | ok |
| 1160 | state | `paginas` | 0 | ok |
| 1160 | state | `raster` | 0 | ok |
| 1160 | state | `buiten` | 0 | ok |
| 1160 | state | `citaties` | 0 | ok |
| 1160 | state | `patroon` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Concurrentiebeeld naar Drie concurrenten. Drie concurrenten hoort bij Eén pagina elk. Een vraag reist van Eén pagina elk naar Benchmarkraster. Een vraag reist van Zoeken op naam naar Benchmarkraster. Een vraag reist van Citaties naar Benchmarkraster. Benchmarkraster leidt naar Patroon. Concurrentiebeeld wordt gelukt. Drie concurrenten wordt gelukt. Eén pagina elk wordt gelukt. Benchmarkraster wordt gelukt. Zoeken op naam wordt gelukt. Citaties wordt gelukt. Patroon wordt gelukt.
