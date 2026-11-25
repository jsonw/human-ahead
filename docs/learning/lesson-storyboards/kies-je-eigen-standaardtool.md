# Storyboard — Kies je eigen standaardtool

Scène `kies-je-eigen-standaardtool` · versie 1 · les: ai-voor-ondernemers/kies-je-eigen-standaardtool · AI voor ondernemers · module "De belangrijkste modellen"

Gegenereerd uit `src/content/scenes/kies-je-eigen-standaardtool.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Drie concrete, terugkerende taken die je zelf kunt beoordelen, als uitgangspunt in plaats van een productnaam.
- Poortwachters per taak, twee criteria per taak met scores van 1 tot 3, en een proef op echt werk die zwaarder weegt.
- Eén zin met datum, zichtbaar voor het team, en een herbeoordeling in de agenda.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `taken` | Fragmenten | Drie taken | terugkerend en concreet | (8.15, 8.15) | — |
| `raster` | Spreadsheet | Beslisraster | twee criteria, scores 1 tot 3 | (2.18, -2.18) | — |
| `poort` | Grens | Poortwachters | privacy, integraties, kosten | (-2.18, 2.18) | — |
| `kandidaten` | AI-assistent | Kandidaat-producten | twee of drie | (-6.55, 6.55) | — |
| `agenda` | Agenda | Herbeoordeling | over zes maanden in de agenda | (16.89, -0.58) | — |
| `keuze` | Document | Keuze met datum | één zin, voor het team | (12.52, 3.79) | — |
| `proef` | Test | Proef | één echte taak, twee producten | (6.55, -6.55) | — |

## Verbindingen

`kandidaten` → `poort` · `poort` → `raster` · `taken` → `raster` · `raster` → `proef` · `proef` → `keuze` · `keuze` → `agenda`

## Stappen

### 1. Eén zin op papier

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Drie taken, Beslisraster, Keuze met datum

**Uitleg**

Je kent de acht criteria. Nu pas je ze toe op je eigen werk. Deze oefening eindigt met één zin op papier: welk product je standaard gebruikt, voor welke taken, sinds welke datum, en wanneer je het opnieuw bekijkt. Dat is het verschil tussen 'we gebruiken wel eens AI' en een bedrijf dat weet wat het doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `taken` | 560 | van below |
| 90 | enter | `raster` | 560 | van below |
| 180 | enter | `keuze` | 560 | van below |
| 0 | focus | `camera` | 900 | op taken, raster, keuze |

**Tekstalternatief:** Eén zin op papier. Verschijnt: Drie taken, Beslisraster, Keuze met datum.

### 2. Stap 1: drie taken die je echt doet

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Schrijf drie taken op die je wekelijks doet en waar je AI voor wilt inzetten. Toets elke taak aan drie eisen: hij komt terug, hij is concreet, en je kunt zelf beoordelen of het resultaat goed is. Zet achter elke taak waar hij nu gebeurt: in Outlook, in Google Docs, op de telefoon, in het CRM.

> **Goed en niet goed.** Goed: 'de wekelijkse update aan klanten schrijven op basis van de projectnotities'. Niet goed: 'marketing'. Niet goed: 'uitzoeken wat de concurrent doet', want dat kun je niet zelf beoordelen zonder de bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taken, raster, keuze |
| 120 | highlight | `taken` | 260 | aan |
| 120 | state | `taken` | 0 | ok |
| 1020 | highlight | `taken` | 260 | uit |

**Tekstalternatief:** Stap 1: drie taken die je echt doet. Drie taken wordt gelukt.

### 3. Stap 2: de poortwachters

**Soort:** Techniek · **duur tijdlijn:** 2370 ms · **wat verandert:** Kandidaat-producten, Poortwachters, Kandidaat-producten → Poortwachters

**Uitleg**

Noteer twee of drie kandidaat-producten en stel per product en per taak drie ja-of-nee-vragen. Privacy: komen er persoonsgegevens in, en gebruikt dit accounttype je invoer voor training? Integraties: zit het product in de software waar de taak nu gebeurt? Kosten: wat kost het als iedereen die deze taak doet een account krijgt?
Een product dat een poort niet haalt, streep je door voor die taak. Niet voor alle taken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kandidaten` | 560 | van below |
| 90 | enter | `poort` | 560 | van below |
| 0 | focus | `camera` | 900 | op taken, raster, keuze, kandidaten, poort |
| 398 | draw | `kandidaten>poort` | 592 |  |
| 990 | travel | `kandidaten>poort` | 1300 | 1× data |
| 2370 | state | `poort` | 0 | busy |

**Tekstalternatief:** Stap 2: de poortwachters. Verschijnt: Kandidaat-producten, Poortwachters. Een pakketje data reist van Kandidaat-producten naar Poortwachters. Poortwachters wordt bezig.

### 4. Stap 3: scoor op twee criteria per taak

**Soort:** Techniek · **duur tijdlijn:** 2811 ms · **wat verandert:** Poortwachters → Beslisraster, Drie taken · Beslisraster

**Uitleg**

Kies per taak de twee kwaliteitscriteria die het zwaarst wegen: redeneren, context, schrijven, onderzoek of multimodaal. Scoor de overgebleven producten met 1 (zwak), 2 (voldoende) of 3 (sterk). Verschillen van één punt zijn ruis. Alleen een verschil van twee of meer zegt iets.

> **Let op bij het scoren.** Als alle producten overal 2 scoren, ben je te voorzichtig. Dwing jezelf per criterium tot minstens één 1 en één 3. Lukt dat niet, dan weet je te weinig over het product en beslist de proef.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taken, raster, keuze, kandidaten, poort |
| 120 | draw | `poort>raster` | 591 |  |
| 711 | travel | `poort>raster` | 1300 | 1× data |
| 2091 | draw | `taken>raster` | 600 |  |
| 2811 | state | `poort` | 0 | ok |
| 2811 | state | `raster` | 0 | ok |

**Tekstalternatief:** Stap 3: scoor op twee criteria per taak. Een pakketje data reist van Poortwachters naar Beslisraster. Drie taken hoort bij Beslisraster. Poortwachters wordt gelukt. Beslisraster wordt gelukt.

### 5. Stap 4: de proef op één echte taak

**Soort:** Techniek · **duur tijdlijn:** 1020 ms · **wat verandert:** Proef, Beslisraster → Proef

**Uitleg**

Kies de taak met de hoogste frequentie. Voer hem uit met de twee best scorende producten, met hetzelfde materiaal en dezelfde instructie. Beoordeel drie dingen: hoeveel moest je nog aanpassen, hoe lang duurde het tot bruikbaar, en zou je het resultaat zonder gêne versturen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `proef` | 560 | van below |
| 0 | focus | `camera` | 900 | op taken, raster, keuze, kandidaten, poort, proef |
| 308 | draw | `raster>proef` | 592 |  |
| 1020 | state | `proef` | 0 | ok |

**Tekstalternatief:** Stap 4: de proef op één echte taak. Verschijnt: Proef. Beslisraster leidt naar Proef. Proef wordt gelukt.

### 6. Stap 5: leg vast met datum

**Soort:** Techniek · **duur tijdlijn:** 3000 ms · **wat verandert:** Herbeoordeling, Proef → Keuze met datum, Keuze met datum · Herbeoordeling

**Uitleg**

Schrijf één zin op en bewaar hem waar je team hem kan vinden: 'Voor taak 1, 2 en 3 gebruiken we standaard dit product, sinds deze datum. Voor de taak met klantgegevens alleen via het zakelijke account. Herbeoordeling over zes maanden.' Zet die herbeoordeling in je agenda.

> **Als twee producten even goed uitkomen.** Kies het product dat in je dagelijkse software zit. Een tool die niemand opent, levert nul op. Twijfel je nog steeds: kies en zet de herbeoordeling op drie maanden in plaats van zes.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agenda` | 560 | van below |
| 0 | focus | `camera` | 900 | op taken, raster, keuze, kandidaten, poort, proef, agenda |
| 308 | draw | `proef>keuze` | 600 |  |
| 908 | travel | `proef>keuze` | 1300 | 1× data |
| 2288 | draw | `keuze>agenda` | 592 |  |
| 3000 | state | `keuze` | 0 | ok |
| 3000 | state | `agenda` | 0 | ok |

**Tekstalternatief:** Stap 5: leg vast met datum. Verschijnt: Herbeoordeling. Een pakketje data reist van Proef naar Keuze met datum. Keuze met datum hoort bij Herbeoordeling. Keuze met datum wordt gelukt. Herbeoordeling wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je scores wijzen product A aan. De proef op je echte werk wijst product B aan. Welke kies je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taken, raster, keuze, kandidaten, poort, proef, agenda |

**Keuze:** Scores en proef zijn het oneens. Wat wint?

- **Product B: de proef wint** ✓ — Je scores waren inschattingen; de proef was je werk. Als de proef een andere winnaar aanwijst dan je scores, wint de proef. *(speelt 5 gebeurtenissen)*
- **Product A: de scores zijn zorgvuldiger opgebouwd** ✗ — De scores zijn gebaseerd op wat je ervan weet of in tien minuten kunt uitproberen. De proef op echt werk, met hetzelfde materiaal en dezelfde instructie, weegt zwaarder. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Drie taken, Beslisraster, Keuze met datum, Kandidaat-producten, Poortwachters, Proef, Herbeoordeling.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Kandidaat-producten → Poortwachters, Poortwachters → Beslisraster, Drie taken · Beslisraster, Beslisraster → Proef, Proef → Keuze met datum, Keuze met datum · Herbeoordeling

**Uitleg**

Drie concrete, terugkerende taken die je zelf kunt beoordelen; dat is je uitgangspunt, niet een productnaam. Poortwachters eerst, per taak. Een product kan prima zijn voor de ene taak en ongeschikt voor de andere. Twee criteria per taak, scores van 1 tot 3, en een proef op echt werk die zwaarder weegt dan de scores. Eén zin met datum, zichtbaar voor het team, en een herbeoordeling in de agenda.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taken, raster, keuze, kandidaten, poort, proef, agenda |
| 120 | travel | `kandidaten>poort` | 1300 | 1× request |
| 380 | travel | `poort>raster` | 1300 | 1× request |
| 640 | travel | `proef>keuze` | 1300 | 1× request |
| 900 | state | `taken` | 0 | ok |
| 900 | state | `kandidaten` | 0 | idle |
| 900 | state | `poort` | 0 | ok |
| 900 | state | `raster` | 0 | ok |
| 900 | state | `proef` | 0 | ok |
| 900 | state | `keuze` | 0 | ok |
| 900 | state | `agenda` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Kandidaat-producten naar Poortwachters. Een vraag reist van Poortwachters naar Beslisraster. Drie taken hoort bij Beslisraster. Beslisraster leidt naar Proef. Een vraag reist van Proef naar Keuze met datum. Keuze met datum hoort bij Herbeoordeling. Drie taken wordt gelukt. Kandidaat-producten wordt rustig. Poortwachters wordt gelukt. Beslisraster wordt gelukt. Proef wordt gelukt. Keuze met datum wordt gelukt. Herbeoordeling wordt gelukt.
