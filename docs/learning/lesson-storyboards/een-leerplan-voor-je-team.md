# Storyboard — Een leerplan voor je team

Scène `een-leerplan-voor-je-team` · versie 1 · les: ai-operating-system/een-leerplan-voor-je-team · AI Operating System voor je bedrijf · module "Mensen en AI"

Gegenereerd uit `src/content/scenes/een-leerplan-voor-je-team.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een leerplan als tabel per rol: niveau, vaardigheden, cursus, moment, bewijs.
- Drie niveaus, en waarom de meeste mensen bij Gebruiker stoppen.
- Leertijd als werktijd, met een vast moment.
- Een registratie van wie wat heeft afgerond, als praktische invulling van de AI-geletterdheidsplicht.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `basis` | Deelnemer | Basis | acht monteurs, cursus 1 | (-12.4, -3.6) | — |
| `gebruiker` | Medewerker | Gebruiker | kantoor, cursus 2 en 8 | (-8, -8) | — |
| `bouwer` | Ondernemer | Bouwer of eigenaar | eigenaar, cursus 6 en 9 | (-3.6, -12.4) | — |
| `planning` | Agenda | Planning | vast uur per week | (2.2, -2.2) | — |
| `cursussen` | Documenten | Cursussen | per niveau | (-2.2, 2.2) | — |
| `rollen` | Team | Rollen | drie tot vijf | (-6.6, 6.6) | — |
| `registratie` | Spreadsheet | Registratie | wie, wat, wanneer, bewijs | (8, 8) | — |

## Verbindingen

`rollen` → `basis` · `basis` → `gebruiker` · `gebruiker` → `bouwer` · `cursussen` → `basis` · `cursussen` → `gebruiker` · `cursussen` → `bouwer` · `planning` → `cursussen` · `cursussen` → `registratie`

## Stappen

### 1. Een tabel, geen catalogus

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Rollen, Basis, Gebruiker, Bouwer of eigenaar

**Uitleg**

Een leerplan voor een klein bedrijf is geen opleidingscatalogus. Het is een tabel met rollen, wat iemand in die rol met AI moet kunnen, welke cursus daarbij hoort en wanneer het gebeurt. Het is tegelijk je praktische invulling van de AI-geletterdheidsplicht: de maatregelen die je neemt, per rol op één pagina. Niet omdat een tabel een wettelijke eis is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `rollen` | 560 | van below |
| 90 | enter | `basis` | 560 | van below |
| 180 | enter | `gebruiker` | 560 | van below |
| 270 | enter | `bouwer` | 560 | van below |
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer |

**Tekstalternatief:** Een tabel, geen catalogus. Verschijnt: Rollen, Basis, Gebruiker, Bouwer of eigenaar.

### 2. Stap 1 en 2: rollen en niveaus

**Soort:** Techniek · **duur tijdlijn:** 3440 ms · **wat verandert:** Rollen · Basis, Basis → Gebruiker, Gebruiker → Bouwer of eigenaar

**Uitleg**

Niet de functietitels, maar de rollen zoals ze met AI in aanraking komen; bij acht mensen meestal drie tot vijf. Per rol kies je een niveau en schrijf je drie tot vijf toetsbare dingen op.
Basis: weet wat een taalmodel wel en niet is, kent de gegevenscategorieën en de controleregel. Gebruiker: alles van basis, plus een goede briefing schrijven en output controleren. Bouwer of eigenaar: alles van gebruiker, plus de bedrijfscontext onderhouden, de leveranciersvragen stellen, de ROI-meting bijhouden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer |
| 120 | highlight | `gebruiker` | 260 | aan |
| 120 | draw | `rollen>basis` | 600 |  |
| 840 | draw | `basis>gebruiker` | 600 |  |
| 1560 | draw | `gebruiker>bouwer` | 600 |  |
| 2280 | state | `rollen` | 0 | ok |
| 2280 | state | `gebruiker` | 0 | ok |
| 3180 | highlight | `gebruiker` | 260 | uit |

**Tekstalternatief:** Stap 1 en 2: rollen en niveaus. Rollen hoort bij Basis. Basis leidt naar Gebruiker. Gebruiker leidt naar Bouwer of eigenaar. Rollen wordt gelukt. Gebruiker wordt gelukt.

### 3. Stap 3: koppel cursussen en volgorde

**Soort:** Techniek · **duur tijdlijn:** 2468 ms · **wat verandert:** Cursussen, Cursussen · Basis, Cursussen · Gebruiker, Cursussen · Bouwer of eigenaar

**Uitleg**

Basis: AI voor ondernemers (cursus 1), plus het eigen A4-beleid lezen. Gebruiker: daarbovenop cursus 2 en één vakcursus die bij de rol past. Bouwer of eigenaar: daarbovenop cursus 6 of 7 voor wie processen inricht, en cursus 9 voor wie het beleid en de roadmap beheert. Ander materiaal mag, als het de vaardigheden dekt. Het leerplan gaat over wat iemand kan, niet over waar hij het leerde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `cursussen` | 560 | van below |
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer, cursussen |
| 308 | draw | `cursussen>basis` | 600 |  |
| 1028 | draw | `cursussen>gebruiker` | 600 |  |
| 1748 | draw | `cursussen>bouwer` | 600 |  |
| 2468 | state | `cursussen` | 0 | ok |

**Tekstalternatief:** Stap 3: koppel cursussen en volgorde. Verschijnt: Cursussen. Cursussen hoort bij Basis. Cursussen hoort bij Gebruiker. Cursussen hoort bij Bouwer of eigenaar. Cursussen wordt gelukt.

### 4. Stap 4: plan in werktijd en registreer

**Soort:** Techniek · **duur tijdlijn:** 4258 ms · **wat verandert:** Planning, Registratie, Planning · Cursussen, Cursussen → Registratie

**Uitleg**

Per rol een maand en een vast moment: een uur per week op een vaste ochtend werkt beter dan 'als het uitkomt'. Leertijd is werktijd. De registratie is simpel: naam, rol, niveau, cursus, datum afgerond, certificaat of toetsresultaat. In de personeelsmap of in één spreadsheet. Zo leg je vast welke maatregelen je hebt genomen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `planning` | 560 | van below |
| 90 | enter | `registratie` | 560 | van below |
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer, cursussen, planning, registratie |
| 398 | highlight | `registratie` | 260 | aan |
| 398 | draw | `planning>cursussen` | 600 |  |
| 1118 | draw | `cursussen>registratie` | 600 |  |
| 1718 | travel | `cursussen>registratie` | 1300 | 1× data |
| 3098 | state | `planning` | 0 | ok |
| 3098 | state | `registratie` | 0 | ok |
| 3998 | highlight | `registratie` | 260 | uit |

**Tekstalternatief:** Stap 4: plan in werktijd en registreer. Verschijnt: Planning, Registratie. Planning hoort bij Cursussen. Een pakketje data reist van Cursussen naar Registratie. Planning wordt gelukt. Registratie wordt gelukt.

### 5. Stap 5: het toetsmoment

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een cursus afronden is niet hetzelfde als het kunnen. Basis: de drie leestestvragen bij het A4 goed beantwoorden. Gebruiker: één eigen taak laten zien met briefing, output en controle. Bouwer of eigenaar: één proces of één onderdeel van het beleid dat deze persoon zelf onderhoudt. Het maakt duidelijk dat het om werk gaat, niet om een vinkje.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer, cursussen, planning, registratie |
| 120 | state | `basis` | 0 | ok |
| 120 | state | `gebruiker` | 0 | ok |
| 120 | state | `bouwer` | 0 | ok |

**Tekstalternatief:** Stap 5: het toetsmoment. Basis wordt gelukt. Gebruiker wordt gelukt. Bouwer of eigenaar wordt gelukt.

### 6. Van Dijk: een half A4

**Soort:** Voorbeeld · **duur tijdlijn:** 2660 ms · **wat verandert:** Cursussen → Registratie

**Uitleg**

Het leerplan van Van Dijk past op een half A4. Niemand doet alles, en daardoor doet iedereen het.

> **Drie rollen, drie niveaus.** Monteurs (acht): Basis, cursus 1 in twee ochtenden in de rustige weken van februari. Kantoormedewerker: Gebruiker, cursus 2 en klantcontact (8), in maart en april. Eigenaar: Bouwer, cursus 6 na de zomer, en cursus 9 nu. Registratie: één tabblad in de personeelsspreadsheet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer, cursussen, planning, registratie |
| 120 | highlight | `basis` | 260 | aan |
| 120 | travel | `cursussen>registratie` | 1300 | 1× data |
| 1500 | state | `basis` | 0 | ok |
| 1500 | state | `gebruiker` | 0 | ok |
| 1500 | state | `bouwer` | 0 | ok |
| 1500 | state | `registratie` | 0 | ok |
| 2400 | highlight | `basis` | 260 | uit |

**Tekstalternatief:** Van Dijk: een half A4. Een pakketje data reist van Cursussen naar Registratie. Basis wordt gelukt. Gebruiker wordt gelukt. Bouwer of eigenaar wordt gelukt. Registratie wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een monteur zoekt twee keer per week een storingscode op met AI. Welk niveau zet je hem op?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer, cursussen, planning, registratie |

**Keuze:** Twee keer per week een storingscode. Welk niveau?

- **Basis: daar is hij sneller mee klaar en meer mee geholpen** ✓ — Een monteur die twee keer per week een storingscode opzoekt, heeft aan Basis genoeg. Schrijf per rol niet meer op dan iemand in een kwartaal kan leren. *(speelt 4 gebeurtenissen)*
- **Gebruiker: dat voelt volledig, dan is iedereen gedekt** ✗ — De verleiding is iedereen op Gebruiker te zetten. Te veel vragen is de snelste manier om een leerplan te laten mislukken. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Rollen, Basis, Gebruiker, Bouwer of eigenaar, Cursussen, Planning, Registratie.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1420 ms · **wat verandert:** Rollen · Basis, Basis → Gebruiker, Gebruiker → Bouwer of eigenaar, Cursussen · Basis, Cursussen · Gebruiker, Cursussen · Bouwer of eigenaar, Planning · Cursussen, Cursussen → Registratie

**Uitleg**

Een leerplan is een tabel per rol: niveau, vaardigheden, cursus, moment, bewijs. Drie niveaus, en de meeste mensen stoppen bij Gebruiker; dat is goed. Leertijd is werktijd, met een vast moment. De registratie van wie wat heeft afgerond is je praktische invulling van de AI-geletterdheidsplicht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op rollen, basis, gebruiker, bouwer, cursussen, planning, registratie |
| 120 | travel | `cursussen>registratie` | 1300 | 1× request |
| 380 | state | `rollen` | 0 | ok |
| 380 | state | `basis` | 0 | ok |
| 380 | state | `gebruiker` | 0 | ok |
| 380 | state | `bouwer` | 0 | ok |
| 380 | state | `cursussen` | 0 | ok |
| 380 | state | `planning` | 0 | ok |
| 380 | state | `registratie` | 0 | ok |

**Tekstalternatief:** Samengevat. Rollen hoort bij Basis. Basis leidt naar Gebruiker. Gebruiker leidt naar Bouwer of eigenaar. Cursussen hoort bij Basis. Cursussen hoort bij Gebruiker. Cursussen hoort bij Bouwer of eigenaar. Planning hoort bij Cursussen. Een vraag reist van Cursussen naar Registratie. Rollen wordt gelukt. Basis wordt gelukt. Gebruiker wordt gelukt. Bouwer of eigenaar wordt gelukt. Cursussen wordt gelukt. Planning wordt gelukt. Registratie wordt gelukt.
