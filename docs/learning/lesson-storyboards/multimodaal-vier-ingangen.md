# Storyboard — Multimodaal: van wat naar wat?

Scène `multimodaal-vier-ingangen` · versie 2 · les: ai-voor-ondernemers/multimodale-ai · AI voor ondernemers · module "Het nieuwe AI-landschap"

Gegenereerd uit `src/content/scenes/multimodaal-vier-ingangen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat 'multimodaal' betekent en waarom het meer is dan plaatjes genereren.
- De vraag die elke multimodale toepassing samenvat: van wat naar wat?
- Waar beeld en geluid lezen in een klein bedrijf direct tijd oplevert, en waar je extra controleert.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `tekst` | Prompt | Tekst | de prompt die je typt | (-12.23, 3.2) | — |
| `beeld` | Beeld | Beeld | foto van de installatie | (-7.09, -1.94) | — |
| `audio` | Transcript | Audio | dertig seconden ingesproken | (-1.94, -7.09) | — |
| `video` | Video | Video | opname, instructie | (3.2, -12.23) | — |
| `model` | Taalmodel | Eén model | leest de foto zelf | (9.66, -0.63) | — |
| `resultaat` | Antwoord | Resultaat | conceptwerkbon in vast format | (4.51, 4.51) | — |
| `monteur` | Medewerker | Monteur | controleert het typenummer | (-0.63, 9.66) | — |

## Verbindingen

`tekst` → `model` · `beeld` → `model` · `audio` → `model` · `video` → `model` · `model` → `resultaat` · `model` → `beeld` · `monteur` → `beeld` · `monteur` → `audio` · `resultaat` → `monteur`

## Stappen

### 1. Eén model, meerdere soorten informatie

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Tekst, Beeld, Audio, Video, Eén model

**Uitleg**

Multimodaal betekent dat één model met meerdere soorten informatie werkt: tekst, beeld, audio, video en documenten met opmaak. Het hoeft niet eerst alles naar tekst te vertalen via een los programma; het leest de foto zelf.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tekst` | 560 | van below |
| 90 | enter | `beeld` | 560 | van below |
| 180 | enter | `audio` | 560 | van below |
| 270 | enter | `video` | 560 | van below |
| 360 | enter | `model` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, beeld, audio, video, model |

**Tekstalternatief:** Eén model, meerdere soorten informatie. Verschijnt: Tekst, Beeld, Audio, Video, Eén model.

### 2. Van wat naar wat?

**Soort:** Idee · **duur tijdlijn:** 10136 ms · **wat verandert:** Resultaat, Tekst → Eén model, Beeld → Eén model, Audio → Eén model, Video → Eén model, Eén model → Resultaat

**Uitleg**

De meest bruikbare manier om erover na te denken is de vraag: van wat naar wat? Elke toepassing is een vertaling van de ene vorm naar de andere. Benoem de vertaling: 'van foto van de installatie naar conceptwerkbon', 'van whiteboard-foto naar actielijst', 'van ingesproken bericht naar klantmail'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `resultaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, beeld, audio, video, model, resultaat |
| 308 | draw | `tekst>model` | 600 |  |
| 908 | travel | `tekst>model` | 1300 | 1× request |
| 2288 | draw | `beeld>model` | 600 |  |
| 2888 | travel | `beeld>model` | 1300 | 1× data |
| 4268 | draw | `audio>model` | 600 |  |
| 4868 | travel | `audio>model` | 1300 | 1× data |
| 6248 | draw | `video>model` | 600 |  |
| 6848 | travel | `video>model` | 1300 | 1× data |
| 8228 | draw | `model>resultaat` | 528 |  |
| 8756 | travel | `model>resultaat` | 1300 | 1× response |
| 10136 | state | `model` | 0 | busy |
| 10136 | state | `resultaat` | 0 | ok |

**Tekstalternatief:** Van wat naar wat?. Verschijnt: Resultaat. Een vraag reist van Tekst naar Eén model. Een pakketje data reist van Beeld naar Eén model. Een pakketje data reist van Audio naar Eén model. Een pakketje data reist van Video naar Eén model. Een antwoord reist van Eén model naar Resultaat. Eén model wordt bezig. Resultaat wordt gelukt.

### 3. Lezen: beeld en audio in

**Soort:** Techniek · **duur tijdlijn:** 4260 ms · **wat verandert:** Beeld → Eén model, Audio → Eén model, Eén model → Resultaat

**Uitleg**

Beeld naar tekst: beschrijven wat er te zien is, handschrift en whiteboards uitwerken, tabellen uit screenshots halen. Kleine cijfers en serienummers worden soms verkeerd gelezen; onzekerheid wordt zelden gemeld. De grootste praktische winst voor bedrijven die op locatie werken.
Audio naar tekst: inspreken in plaats van typen, gesprekken samenvatten, snel notities op locatie. Namen en vaktermen gaan mis; toestemming nodig bij opnemen van anderen. Sterk voor eigen notities; voorzichtig met gesprekken van anderen.

> **Lezen is niet hetzelfde als meten.** Een model dat een foto van een meterstand 'leest', voorspelt welke cijfers er waarschijnlijk staan. Meestal klopt dat. Bij een vlekkerige foto, een ongewoon lettertype of een serienummer met veel tekens niet altijd. Alles wat exact moet zijn (standen, nummers, bedragen op een bon) controleer je tegen het origineel voordat het een administratie in gaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, beeld, audio, video, model, resultaat |
| 120 | travel | `beeld>model` | 1300 | 1× data |
| 1500 | travel | `audio>model` | 1300 | 1× data |
| 2880 | travel | `model>resultaat` | 1300 | 1× response |
| 4260 | state | `beeld` | 0 | ok |
| 4260 | state | `audio` | 0 | ok |
| 4260 | state | `resultaat` | 0 | warn |
| 4260 | state | `tekst` | 0 | waiting |
| 4260 | state | `video` | 0 | waiting |

**Tekstalternatief:** Lezen: beeld en audio in. Een pakketje data reist van Beeld naar Eén model. Een pakketje data reist van Audio naar Eén model. Een antwoord reist van Eén model naar Resultaat. Beeld wordt gelukt. Audio wordt gelukt. Resultaat wordt een waarschuwing.

### 4. Maken: tekst naar beeld

**Soort:** Probleem · **duur tijdlijn:** 2220 ms · **wat verandert:** Tekst → Eén model, Eén model → Beeld

**Uitleg**

De richting bepaalt het risico. Beeld en audio lezen is een patroontaak op materiaal dat je zelf aanlevert. Dat is de veilige kant: het model hoeft niets te weten, alleen te verwerken wat het ziet. Beeld maken is iets nieuws produceren, en daar gelden andere vragen: klopt het met je merk, mag je het gebruiken, herkent een klant het als gegenereerd?
Tekst naar beeld: snel een visueel idee, varianten om over te praten. Tekst in beeld gaat vaak fout, merkconsistentie is lastig, rechten en herkenbaarheid controleren. Voor conceptwerk; zelden voor het eindproduct.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, beeld, audio, video, model, resultaat |
| 120 | travel | `tekst>model` | 1300 | 1× request |
| 1500 | draw | `model>beeld` | 600 |  |
| 2220 | state | `tekst` | 0 | ok |
| 2220 | state | `beeld` | 0 | warn |
| 2220 | state | `audio` | 0 | idle |
| 2220 | state | `video` | 0 | idle |

**Tekstalternatief:** Maken: tekst naar beeld. Een vraag reist van Tekst naar Eén model. Eén model leidt naar Beeld. Tekst wordt gelukt. Beeld wordt een waarschuwing. Audio wordt rustig. Video wordt rustig.

### 5. Foto plus spraak naar werkbon

**Soort:** Voorbeeld · **duur tijdlijn:** 11476 ms · **wat verandert:** Monteur, Monteur → Beeld, Monteur → Audio, Beeld → Eén model, Audio → Eén model, Eén model → Resultaat, Resultaat → Monteur

**Uitleg**

Een monteur van Van Dijk Installatie rondt een klus af en moet een werkbon invullen: wat is er gedaan, welke materialen, bijzonderheden. Nieuwe werkwijze: de monteur maakt twee foto's van de installatie en spreekt dertig seconden in. De assistent maakt daar een conceptwerkbon van in het vaste format van Van Dijk. De monteur leest hem na, corrigeert het typenummer van de ketel (dat las het model verkeerd van de foto) en verstuurt.
Van wat naar wat: foto plus spraak naar gestructureerde werkbon. Richting: lezen. Exact onderdeel: het typenummer. Wie staat erop: niemand, de foto's tonen alleen de installatie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `monteur` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, beeld, audio, video, model, resultaat, monteur |
| 308 | highlight | `monteur` | 260 | aan |
| 308 | draw | `monteur>beeld` | 600 |  |
| 908 | travel | `monteur>beeld` | 1300 | 1× data |
| 2288 | draw | `monteur>audio` | 600 |  |
| 2888 | travel | `monteur>audio` | 1300 | 1× data |
| 4268 | travel | `beeld>model` | 1300 | 1× data |
| 5648 | travel | `audio>model` | 1300 | 1× data |
| 7028 | travel | `model>resultaat` | 1300 | 1× response |
| 8408 | draw | `resultaat>monteur` | 528 |  |
| 8936 | travel | `resultaat>monteur` | 1300 | 1× response |
| 10316 | state | `monteur` | 0 | ok |
| 10316 | state | `beeld` | 0 | ok |
| 10316 | state | `audio` | 0 | ok |
| 10316 | state | `resultaat` | 0 | ok |
| 11216 | highlight | `monteur` | 260 | uit |

**Tekstalternatief:** Foto plus spraak naar werkbon. Verschijnt: Monteur. Een pakketje data reist van Monteur naar Beeld. Een pakketje data reist van Monteur naar Audio. Een pakketje data reist van Beeld naar Eén model. Een pakketje data reist van Audio naar Eén model. Een antwoord reist van Eén model naar Resultaat. Een antwoord reist van Resultaat naar Monteur. Monteur wordt gelukt. Beeld wordt gelukt. Audio wordt gelukt. Resultaat wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een monteur laat een foto van een meterstand uitlezen. Wat is de verplichte controlestap?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, beeld, audio, video, model, resultaat, monteur |

**Keuze:** Het model heeft de stand gelezen. Wat nu?

- **De stand zelf vergelijken met de foto of het origineel** ✓ — Het model voorspelt cijfers, het meet ze niet. Alles wat exact moet zijn (standen, nummers, bedragen) controleer je zelf voordat het een administratie in gaat. *(speelt 4 gebeurtenissen)*
- **Niets: lezen is laag risico, dus de stand klopt** ✗ — Lezen is laag risico, maar niet hetzelfde als meten. Bij een vlekkerige foto, een ongewoon lettertype of een serienummer met veel tekens klopt het niet altijd. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Tekst, Beeld, Audio, Video, Eén model, Resultaat, Monteur.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3240 ms · **wat verandert:** Tekst → Eén model, Beeld → Eén model, Audio → Eén model, Video → Eén model, Eén model → Resultaat, Eén model → Beeld, Monteur → Beeld, Monteur → Audio, Resultaat → Monteur

**Uitleg**

Multimodaal: één model dat tekst, beeld, audio en documenten leest en soms maakt. Elke toepassing is een vertaling: van wat naar wat? Lezen is laag risico, maken vraagt om merk- en rechtenvragen. Alles wat exact moet zijn (standen, nummers, bedragen) controleer je zelf. Foto's en opnames met mensen erop zijn persoonsgegevens; ga daar net zo mee om als met een klantdossier.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, beeld, audio, video, model, resultaat, monteur |
| 120 | travel | `tekst>model` | 1300 | 1× request |
| 380 | travel | `beeld>model` | 1300 | 1× request |
| 640 | travel | `audio>model` | 1300 | 1× request |
| 900 | travel | `video>model` | 1300 | 1× request |
| 1160 | travel | `model>resultaat` | 1300 | 1× request |
| 1420 | travel | `monteur>beeld` | 1300 | 1× request |
| 1680 | travel | `monteur>audio` | 1300 | 1× request |
| 1940 | travel | `resultaat>monteur` | 1300 | 1× request |
| 2200 | state | `tekst` | 0 | ok |
| 2200 | state | `beeld` | 0 | ok |
| 2200 | state | `audio` | 0 | ok |
| 2200 | state | `video` | 0 | ok |
| 2200 | state | `model` | 0 | idle |
| 2200 | state | `resultaat` | 0 | ok |
| 2200 | state | `monteur` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Tekst naar Eén model. Een vraag reist van Beeld naar Eén model. Een vraag reist van Audio naar Eén model. Een vraag reist van Video naar Eén model. Een vraag reist van Eén model naar Resultaat. Eén model leidt naar Beeld. Een vraag reist van Monteur naar Beeld. Een vraag reist van Monteur naar Audio. Een vraag reist van Resultaat naar Monteur. Tekst wordt gelukt. Beeld wordt gelukt. Audio wordt gelukt. Video wordt gelukt. Eén model wordt rustig. Resultaat wordt gelukt. Monteur wordt gelukt.
