# Storyboard — Gebruik hier geen AI voor

Scène `gebruik-hier-geen-ai-voor` · versie 1 · les: ai-voor-ondernemers/gebruik-hier-geen-ai-voor · AI voor ondernemers · module "Waar AI waarde oplevert"

Gegenereerd uit `src/content/scenes/gebruik-hier-geen-ai-voor.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie soorten situaties waar AI niet het antwoord is.
- Waarom 'gebruik hier geen AI voor' een volwaardige conclusie is, niet een gebrek aan durf.
- Hoe je dit vastlegt zodat je team het weet.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `taak` | Ticket | Taak | sollicitaties verwerken | (-11.6, 0.4) | — |
| `mensen` | Medewerker | Over mensen | werving, krediet, prioriteit | (-4.5, 4.5) | — |
| `cijfers` | Spreadsheet | Exacte cijfers | software rekent, AI licht toe | (-1.5, 1.5) | — |
| `vertrouwen` | E-mail | Vertrouwen | rouw, excuus, slecht nieuws | (1.5, -1.5) | — |
| `kandidaat` | AI-assistent | Kandidaat | met de controles uit module 1 | (4.5, -4.5) | — |
| `mens` | Mens | Mens beslist | de recruiter leest alles | (10.28, 4.28) | — |
| `nietlijst` | Document | Niet-lijst | Mira: drie regels | (4.28, 10.28) | — |

## Verbindingen

`taak` → `mensen` · `mensen` → `cijfers` · `cijfers` → `vertrouwen` · `vertrouwen` → `kandidaat` · `kandidaat` → `mens` · `mensen` → `nietlijst` · `cijfers` → `nietlijst` · `vertrouwen` → `nietlijst`

## Stappen

### 1. Drie plekken waar AI niet beslist

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Over mensen, Exacte cijfers, Vertrouwen

**Uitleg**

Een cursus over AI die niet zegt waar je het níet moet gebruiken, is een verkooppraatje. Drie categorieën: beslissingen over mensen, cijfers die moeten kloppen, en situaties waar vertrouwen het product is. Niet omdat AI er slecht in is, maar omdat de kosten van een fout te hoog zijn of omdat het de verkeerde oplossing is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mensen` | 560 | van below |
| 90 | enter | `cijfers` | 560 | van below |
| 180 | enter | `vertrouwen` | 560 | van below |
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen |

**Tekstalternatief:** Drie plekken waar AI niet beslist. Verschijnt: Over mensen, Exacte cijfers, Vertrouwen.

### 2. Raakt het een beslissing over een persoon?

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Taak, Taak → Over mensen

**Uitleg**

Wie je aanneemt, wie een krediet krijgt, wiens klacht als eerste wordt behandeld. Hier is modelbias een reëel, aantoonbaar risico, en juridisch vallen deze toepassingen onder strengere regels. Dan niet, of alleen als ondersteuning met een mens die beslist en dat kan uitleggen.
Wervingsteksten verbeteren mag. Kandidaten rangschikken laat je bij mensen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `taak` | 560 | van below |
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen, taak |
| 308 | draw | `taak>mensen` | 600 |  |
| 1028 | state | `mensen` | 0 | warn |

**Tekstalternatief:** Raakt het een beslissing over een persoon?. Verschijnt: Taak. Taak leidt naar Over mensen. Over mensen wordt een waarschuwing.

### 3. Moet het exact kloppen? Gaat de relatie voor?

**Soort:** Techniek · **duur tijdlijn:** 1464 ms · **wat verandert:** Over mensen → Exacte cijfers, Exacte cijfers → Vertrouwen

**Uitleg**

Moet het exact kloppen? Btw, afletteren, marges, een offerte optellen. Een model voorspelt getallen; het berekent ze niet. Software rekent, AI licht daarna toe.
Is de relatie belangrijker dan de snelheid? Een rouwkaart, een excuusmail na een ernstige fout, een klant die al drie keer heeft gemaild. De tijdwinst is niets waard als de klant merkt dat hij een gegenereerde tekst kreeg. Dan schrijf je het zelf.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen, taak |
| 120 | draw | `mensen>cijfers` | 552 |  |
| 792 | draw | `cijfers>vertrouwen` | 552 |  |
| 1464 | state | `cijfers` | 0 | warn |
| 1464 | state | `vertrouwen` | 0 | warn |

**Tekstalternatief:** Moet het exact kloppen? Gaat de relatie voor?. Over mensen leidt naar Exacte cijfers. Exacte cijfers leidt naar Vertrouwen. Exacte cijfers wordt een waarschuwing. Vertrouwen wordt een waarschuwing.

### 4. Geen van drie: een goede kandidaat

**Soort:** Idee · **duur tijdlijn:** 980 ms · **wat verandert:** Kandidaat, Vertrouwen → Kandidaat

**Uitleg**

Geen van drie? Dan is het waarschijnlijk een goede kandidaat, en gelden de controles uit module 1. En in elk van de drie kan AI vaak wél ondersteunen, zolang een mens beslist, rekent of schrijft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kandidaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen, taak, kandidaat |
| 308 | draw | `vertrouwen>kandidaat` | 552 |  |
| 980 | state | `kandidaat` | 0 | ok |

**Tekstalternatief:** Geen van drie: een goede kandidaat. Verschijnt: Kandidaat. Vertrouwen leidt naar Kandidaat. Kandidaat wordt gelukt.

### 5. Sollicitaties: niet rangschikken, wel samenvatten

**Soort:** Voorbeeld · **duur tijdlijn:** 3448 ms · **wat verandert:** Mens beslist, Kandidaat → Mens beslist

**Uitleg**

Een bedrijf met vijftig medewerkers wil sneller sollicitaties verwerken. De eerste gedachte: laat AI de cv's rangschikken. Het raakt een beslissing over een persoon. Dus niet.
Wat wél kan: AI herschrijft de vacaturetekst, vat elke sollicitatie samen in drie regels en schrijft het concept van de afwijzingsmail. De recruiter leest ze allemaal en beslist. Minder tijdwinst dan rangschikken. Wél verdedigbaar, wél eerlijk tegenover kandidaten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mens` | 560 | van below |
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen, taak, kandidaat, mens |
| 308 | highlight | `mens` | 260 | aan |
| 308 | draw | `kandidaat>mens` | 600 |  |
| 908 | travel | `kandidaat>mens` | 1300 | 1× response |
| 2288 | state | `mens` | 0 | ok |
| 3188 | highlight | `mens` | 260 | uit |

**Tekstalternatief:** Sollicitaties: niet rangschikken, wel samenvatten. Verschijnt: Mens beslist. Een antwoord reist van Kandidaat naar Mens beslist. Mens beslist wordt gelukt.

### 6. Leg je niet-lijst vast

**Soort:** Techniek · **duur tijdlijn:** 2468 ms · **wat verandert:** Niet-lijst, Over mensen · Niet-lijst, Exacte cijfers · Niet-lijst, Vertrouwen · Niet-lijst

**Uitleg**

Schrijf drie taken of situaties in je bedrijf op waar je bewust géén AI inzet, met per taak de reden: persoon, cijfers, vertrouwen. Kijk naar klantcontact en personeel; daar zitten ze bijna altijd. De lijst wordt een vast onderdeel van je AI Opportunity Map, en later van je AI-beleid.

> **Mira's niet-lijst.** Geen AI in het eerste contact met een cliënt in crisis, geen AI die iets zegt over diagnoses of uitkomsten, en geen AI in de mail waarin ze een traject beëindigt. Planning, nieuwsbrief en verslagstructuur wel. De lijst staat in haar systeeminstructie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nietlijst` | 560 | van below |
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen, taak, kandidaat, mens, nietlijst |
| 308 | draw | `mensen>nietlijst` | 600 |  |
| 1028 | draw | `cijfers>nietlijst` | 600 |  |
| 1748 | draw | `vertrouwen>nietlijst` | 600 |  |
| 2468 | state | `nietlijst` | 0 | ok |

**Tekstalternatief:** Leg je niet-lijst vast. Verschijnt: Niet-lijst. Over mensen hoort bij Niet-lijst. Exacte cijfers hoort bij Niet-lijst. Vertrouwen hoort bij Niet-lijst. Niet-lijst wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt AI laten bepalen welke klachten als eerste worden behandeld. Welke categorie raakt dit?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen, taak, kandidaat, mens, nietlijst |

**Keuze:** Klachten prioriteren. Welke vraag slaat aan?

- **Beslissingen over mensen** ✓ — Prioritering van klanten is een beslissing over mensen. Een mens beslist; AI mag hooguit classificeren met controle. *(speelt 4 gebeurtenissen)*
- **Cijfers die moeten kloppen** ✗ — Er wordt niets berekend. Het gaat om wiens klacht als eerste wordt behandeld, en dat is een beslissing over mensen. *(speelt 3 gebeurtenissen)*
- **Geen van drie: een goede kandidaat** ✗ — Wiens klacht als eerste wordt behandeld, staat letterlijk in de eerste categorie. Een mens beslist; AI mag hooguit classificeren met controle. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Over mensen, Exacte cijfers, Vertrouwen, Taak, Kandidaat, Mens beslist, Niet-lijst.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1420 ms · **wat verandert:** Taak → Over mensen, Over mensen → Exacte cijfers, Exacte cijfers → Vertrouwen, Vertrouwen → Kandidaat, Kandidaat → Mens beslist, Over mensen · Niet-lijst, Exacte cijfers · Niet-lijst, Vertrouwen · Niet-lijst

**Uitleg**

Drie categorieën waar AI niet het antwoord is: beslissingen over mensen, cijfers die moeten kloppen, situaties waar vertrouwen het product is. 'Gebruik hier geen AI voor' is een volwaardige conclusie. In elk van de drie kan AI vaak wél ondersteunen, zolang een mens beslist, rekent of schrijft. Leg je niet-lijst vast; hij wordt onderdeel van je kansenkaart en je beleid.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op mensen, cijfers, vertrouwen, taak, kandidaat, mens, nietlijst |
| 120 | travel | `kandidaat>mens` | 1300 | 1× request |
| 380 | state | `mensen` | 0 | warn |
| 380 | state | `cijfers` | 0 | warn |
| 380 | state | `vertrouwen` | 0 | warn |
| 380 | state | `kandidaat` | 0 | ok |
| 380 | state | `mens` | 0 | ok |
| 380 | state | `nietlijst` | 0 | ok |

**Tekstalternatief:** Samengevat. Taak leidt naar Over mensen. Over mensen leidt naar Exacte cijfers. Exacte cijfers leidt naar Vertrouwen. Vertrouwen leidt naar Kandidaat. Een vraag reist van Kandidaat naar Mens beslist. Over mensen hoort bij Niet-lijst. Exacte cijfers hoort bij Niet-lijst. Vertrouwen hoort bij Niet-lijst. Over mensen wordt een waarschuwing. Exacte cijfers wordt een waarschuwing. Vertrouwen wordt een waarschuwing. Kandidaat wordt gelukt. Mens beslist wordt gelukt. Niet-lijst wordt gelukt.
