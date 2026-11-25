# Storyboard — Personaliseren op gedrag, niet op wie iemand is

Scène `gepaste-personalisatie` · versie 1 · les: ai-marketing/gepaste-personalisatie · AI Marketing · module "Personalisatie"

Gegenereerd uit `src/content/scenes/gepaste-personalisatie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Het verschil tussen gedrag en context versus persoonskenmerken.
- Waar de grens ligt tussen behulpzaam en opdringerig.
- Drie tot vijf segmenten, één regel per segment, uitlegbaar in één zin.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klant | Klant |  | (-8.51, 0.56) | — |
| `gedrag` | Rapport | Gedrag en context | wat hij bij jou deed | (-3.98, -3.98) | — |
| `kenmerk` | Kluis | Persoonskenmerken | wie hij lijkt te zijn | (0.56, -8.51) | — |
| `regel` | Beslissing | Regel per segment | uitlegbaar in één zin | (8.51, -0.56) | — |
| `bericht` | E-mail | Bericht |  | (3.98, 3.98) | — |
| `niet` | Grens | Niet-lijst | wat je bewust niet gebruikt | (-0.56, 8.51) | — |

## Verbindingen

`klant` → `gedrag` · `klant` → `kenmerk` · `gedrag` → `regel` · `regel` → `bericht` · `kenmerk` → `niet`

## Stappen

### 1. Twee soorten, twee gevoelens

**Soort:** Idee · **duur tijdlijn:** 2396 ms · **wat verandert:** Klant, Gedrag en context, Persoonskenmerken, Klant → Gedrag en context

**Uitleg**

Op gedrag en context: hij bekeek de pagina over oude huizen, vroeg een berekening aan, is al klant. Dat gaf hij je door iets te doen; personalisatie daarop voelt als aandacht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `gedrag` | 560 | van below |
| 180 | enter | `kenmerk` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, gedrag, kenmerk |
| 488 | draw | `klant>gedrag` | 528 |  |
| 1016 | travel | `klant>gedrag` | 1300 | 1× data |
| 2396 | state | `gedrag` | 0 | ok |

**Tekstalternatief:** Twee soorten, twee gevoelens. Verschijnt: Klant, Gedrag en context, Persoonskenmerken. Een pakketje data reist van Klant naar Gedrag en context. Gedrag en context wordt gelukt.

### 2. Persoonskenmerken voelen als observatie

**Soort:** Probleem · **duur tijdlijn:** 2100 ms · **wat verandert:** Klant → Persoonskenmerken

**Uitleg**

Leeftijd, gezinssituatie, inkomen, wat hij deelt. Informatie die hij niet voor jou bedoelde. Ook als je het goed raadt. Juist als je het goed raadt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, gedrag, kenmerk |
| 120 | draw | `klant>kenmerk` | 600 |  |
| 720 | travel | `klant>kenmerk` | 1300 | 1× error |
| 2100 | state | `kenmerk` | 0 | error |

**Tekstalternatief:** Persoonskenmerken voelen als observatie. Een fout reist van Klant naar Persoonskenmerken. Persoonskenmerken wordt een fout.

### 3. Segmenten en regels

**Soort:** Techniek · **duur tijdlijn:** 4286 ms · **wat verandert:** Regel per segment, Bericht, Gedrag en context → Regel per segment, Regel per segment → Bericht

**Uitleg**

Drie tot vijf segmenten op gedrag en fase, één regel per segment: "wie een berekening aanvroeg en niet reageerde, krijgt na een week het verhaal van een vergelijkbare klant." AI helpt segmenten en regels bedenken, zonder over klanten te speculeren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 90 | enter | `bericht` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, gedrag, kenmerk, regel, bericht |
| 398 | draw | `gedrag>regel` | 600 |  |
| 998 | travel | `gedrag>regel` | 1300 | 1× data |
| 2378 | draw | `regel>bericht` | 528 |  |
| 2906 | travel | `regel>bericht` | 1300 | 1× response |
| 4286 | state | `regel` | 0 | ok |
| 4286 | state | `bericht` | 0 | ok |

**Tekstalternatief:** Segmenten en regels. Verschijnt: Regel per segment, Bericht. Een pakketje data reist van Gedrag en context naar Regel per segment. Een antwoord reist van Regel per segment naar Bericht. Regel per segment wordt gelukt. Bericht wordt gelukt.

### 4. De griezeltoets gaat vóór de juridische check

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Niet-lijst, Persoonskenmerken · Niet-lijst

**Uitleg**

Zou de klant het ongemakkelijk vinden als hij wist waarop je dit baseerde? Dan niet. Leg vast wat je bewust niet gebruikt; die lijst hoort bij je regels.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `niet` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, gedrag, kenmerk, regel, bericht, niet |
| 308 | draw | `kenmerk>niet` | 600 |  |
| 1028 | state | `niet` | 0 | ok |
| 1028 | state | `kenmerk` | 0 | waiting |

**Tekstalternatief:** De griezeltoets gaat vóór de juridische check. Verschijnt: Niet-lijst. Persoonskenmerken hoort bij Niet-lijst. Niet-lijst wordt gelukt. Persoonskenmerken wordt gedimd.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je kunt uit de woonwijk afleiden wat iemand verdient en je aanbod daarop aanpassen. Doen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, gedrag, kenmerk, regel, bericht, niet |

**Keuze:** Wat kies je?

- **Nee: afgeleid persoonskenmerk, op de niet-lijst** ✓ — Niet iets wat de klant jou gaf. Het voelt als observatie, en dat is een geldige toets. *(speelt 3 gebeurtenissen)*
- **Ja, als het juridisch mag** ✗ — Juridisch is de tweede check. De eerste is: zou de klant dit prettig vinden als hij het wist? *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klant, Gedrag en context, Persoonskenmerken, Regel per segment, Bericht, Niet-lijst.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4260 ms · **wat verandert:** Klant → Gedrag en context, Gedrag en context → Regel per segment, Regel per segment → Bericht

**Uitleg**

Personaliseer op wat de klant bij jou deed. Drie tot vijf segmenten, één regel per segment, uitlegbaar in één zin. Het griezelgevoel is een geldige toets.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, gedrag, kenmerk, regel, bericht, niet |
| 120 | travel | `klant>gedrag` | 1300 | 1× data |
| 1500 | travel | `gedrag>regel` | 1300 | 1× data |
| 2880 | travel | `regel>bericht` | 1300 | 1× ok |
| 4260 | state | `bericht` | 0 | ok |

**Tekstalternatief:** Samengevat. Een pakketje data reist van Klant naar Gedrag en context. Een pakketje data reist van Gedrag en context naar Regel per segment. Een bevestiging reist van Regel per segment naar Bericht. Bericht wordt gelukt.
