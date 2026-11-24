# Storyboard — Een beeldbriefing in vier onderdelen

Scène `artdirectie-vier-elementen` · versie 1 · les: ai-content/artdirectie-compositie-referentie-en-stijl · AI Content Engine · module "Beeld"

Gegenereerd uit `src/content/scenes/artdirectie-vier-elementen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom een beeldgenerator dezelfde briefing nodig heeft als een fotograaf.
- De vier onderdelen van een beeldbriefing en hoe je er één per ronde verandert.
- Wanneer je géén gegenereerd beeld gebruikt, ook als het makkelijk kan.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `onderwerp` | Document | Onderwerp | wat er letterlijk op staat | (-7.28, 1.91) | — |
| `compositie` | Wireframe | Compositie | afstand, hoek, kader | (-4.22, -1.16) | — |
| `licht` | Palet | Licht en stijl | lichtbron, kleur, sfeer | (-1.16, -4.22) | — |
| `referentie` | Kennisbank | Referentie | je eigen stijlgids | (1.91, -7.28) | — |
| `generator` | Taalmodel | Beeldgenerator |  | (5.75, -0.37) | — |
| `beeld` | Beeld | Gegenereerd beeld | legt uit of zet sfeer | (2.69, 2.69) | — |
| `foto` | Telefoon | Eigen foto | bewijst | (-0.37, 5.75) | — |

## Verbindingen

`onderwerp` → `generator` · `generator` → `beeld` · `compositie` → `generator` · `licht` → `generator` · `referentie` → `generator`

## Stappen

### 1. "Modern kantoor"

**Soort:** Probleem · **duur tijdlijn:** 9614 ms · **wat verandert:** Onderwerp, Beeldgenerator, Gegenereerd beeld, Onderwerp → Beeldgenerator, Beeldgenerator → Gegenereerd beeld

**Uitleg**

Veel glas, een plant, warm zonlicht van links, niemand aan het werk. Het gemiddelde van alle moderne kantoren, herkenbaar als AI binnen een seconde. De meeste mensen vullen alleen het onderwerp in en laten het model artdirecteur zijn.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `onderwerp` | 560 | van below |
| 90 | enter | `generator` | 560 | van below |
| 180 | enter | `beeld` | 560 | van below |
| 0 | focus | `camera` | 900 | op onderwerp, generator, beeld |
| 488 | draw | `onderwerp>generator` | 757 |  |
| 1245 | travel | `onderwerp>generator` | 5468 | 1× data |
| 6793 | draw | `generator>beeld` | 555 |  |
| 7348 | travel | `generator>beeld` | 2186 | 1× response |
| 9614 | state | `beeld` | 0 | warn |

**Tekstalternatief:** "Modern kantoor". Verschijnt: Onderwerp, Beeldgenerator, Gegenereerd beeld. Een pakketje data reist van Onderwerp naar Beeldgenerator. Een antwoord reist van Beeldgenerator naar Gegenereerd beeld. Gegenereerd beeld wordt een waarschuwing.

### 2. Compositie en licht

**Soort:** Techniek · **duur tijdlijn:** 9558 ms · **wat verandert:** Compositie, Licht en stijl, Compositie → Beeldgenerator, Licht en stijl → Beeldgenerator

**Uitleg**

Wat een artdirecteur aan een fotograaf vertelt en bijna niemand aan een model: ooghoogte, drie kwart aanzicht, de tafel vult twee derde, ruimte boven voor tekst. En het licht: bewolkt daglicht van links, gedempte kleuren, lichte korrel, fotografisch. Het derde onderdeel maakt het verschil tussen een beeld en een beeld van jullie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `compositie` | 560 | van below |
| 90 | enter | `licht` | 560 | van below |
| 0 | focus | `camera` | 900 | op onderwerp, generator, beeld, compositie, licht |
| 398 | draw | `compositie>generator` | 657 |  |
| 1055 | travel | `compositie>generator` | 3843 | 1× data |
| 4978 | draw | `licht>generator` | 657 |  |
| 5635 | travel | `licht>generator` | 3843 | 1× data |
| 9558 | state | `beeld` | 0 | ok |
| 9558 | state | `licht` | 0 | ok |

**Tekstalternatief:** Compositie en licht. Verschijnt: Compositie, Licht en stijl. Een pakketje data reist van Compositie naar Beeldgenerator. Een pakketje data reist van Licht en stijl naar Beeldgenerator. Gegenereerd beeld wordt gelukt. Licht en stijl wordt gelukt.

### 3. Referentie: je eigen stijlgids, geen fotograaf

**Soort:** Techniek · **duur tijdlijn:** 4884 ms · **wat verandert:** Referentie, Referentie → Beeldgenerator

**Uitleg**

"In de stijl van" een bekende fotograaf of merk werkt verrassend goed, en dat is het probleem: een herkenbare kopie is een reputatierisico en mogelijk een juridisch probleem, ook al is het gegenereerd. Beschrijf wat je aantrekt in eigen woorden. Dat wordt de basis van je stijlgids.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `referentie` | 560 | van below |
| 0 | focus | `camera` | 900 | op onderwerp, generator, beeld, compositie, licht, referentie |
| 308 | draw | `referentie>generator` | 657 |  |
| 965 | travel | `referentie>generator` | 3839 | 1× data |
| 4884 | state | `referentie` | 0 | ok |

**Tekstalternatief:** Referentie: je eigen stijlgids, geen fotograaf. Verschijnt: Referentie. Een pakketje data reist van Referentie naar Beeldgenerator. Referentie wordt gelukt.

### 4. Eén onderdeel per ronde, stop na drie

**Soort:** Techniek · **duur tijdlijn:** 3826 ms · **wat verandert:** Beeldgenerator → Gegenereerd beeld

**Uitleg**

Genereer twee tot vier varianten van dezelfde briefing. Wat in alle vier klopt, zit goed in de briefing; wat in geen van de vier klopt, ontbreekt. Verander daarna één onderdeel, bijvoorbeeld alleen het licht. Zo leer je wat welk woord doet. Bewaar de briefing bij het beeld.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op onderwerp, generator, beeld, compositie, licht, referentie |
| 120 | highlight | `licht` | 260 | aan |
| 120 | travel | `generator>beeld` | 2186 | 3× response |
| 2666 | state | `beeld` | 0 | ok |
| 3566 | highlight | `licht` | 260 | uit |

**Tekstalternatief:** Eén onderdeel per ronde, stop na drie. Een antwoord reist van Beeldgenerator naar Gegenereerd beeld. Gegenereerd beeld wordt gelukt.

### 5. Wat bewijst, is echt

**Soort:** Voorbeeld · **duur tijdlijn:** 1468 ms · **wat verandert:** Eigen foto

**Uitleg**

Een opgeleverd kantoor, een geplaatste warmtepomp, Mira in gesprek: eigen foto, met de telefoon of een fotograaf. Alles wat iets uitlegt of een sfeer zet, mag gegenereerd. Een gegenereerd team op je over-ons-pagina is het eerste wat een klant doorziet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `foto` | 560 | van below |
| 0 | focus | `camera` | 900 | op onderwerp, generator, beeld, compositie, licht, referentie, foto |
| 308 | highlight | `foto` | 260 | aan |
| 308 | state | `foto` | 0 | ok |
| 1208 | highlight | `foto` | 260 | uit |

**Tekstalternatief:** Wat bewijst, is echt. Verschijnt: Eigen foto. Eigen foto wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je over-ons-pagina heeft een foto van het team nodig. Mag die gegenereerd worden?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op onderwerp, generator, beeld, compositie, licht, referentie, foto |

**Keuze:** Gegenereerd of echt?

- **Nee: wat bewijst dat jullie iets zijn, is echt** ✓ — Een gegenereerd team ondermijnt precies het vertrouwen waar al je andere content voor werkt. *(speelt 3 gebeurtenissen)*
- **Ja, met een goede briefing in vier onderdelen** ✗ — De briefing maakt het beeld beter, niet waar. Gegenereerd beeld is voor uitleg en sfeer, nooit voor bewijs. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Onderwerp, Beeldgenerator, Gegenereerd beeld, Compositie, Licht en stijl, Referentie, Eigen foto.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5588 ms · **wat verandert:** Onderwerp → Beeldgenerator, Beeldgenerator → Gegenereerd beeld, Compositie → Beeldgenerator, Licht en stijl → Beeldgenerator, Referentie → Beeldgenerator

**Uitleg**

Onderwerp, compositie, licht en stijl, referentie: dezelfde briefing als voor een fotograaf. Itereer met één onderdeel per ronde en stop na drie. Referentie is je eigen stijlgids, nooit een naam. Wat bewijst is echt; wat uitlegt mag gegenereerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op onderwerp, generator, beeld, compositie, licht, referentie, foto |
| 120 | travel | `onderwerp>generator` | 5468 | 1× request |
| 380 | travel | `generator>beeld` | 2186 | 1× request |
| 640 | travel | `compositie>generator` | 3843 | 1× request |
| 900 | travel | `licht>generator` | 3843 | 1× request |
| 1160 | travel | `referentie>generator` | 3839 | 1× request |
| 1420 | state | `beeld` | 0 | ok |
| 1420 | state | `foto` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Onderwerp naar Beeldgenerator. Een vraag reist van Beeldgenerator naar Gegenereerd beeld. Een vraag reist van Compositie naar Beeldgenerator. Een vraag reist van Licht en stijl naar Beeldgenerator. Een vraag reist van Referentie naar Beeldgenerator. Gegenereerd beeld wordt gelukt. Eigen foto wordt gelukt.
