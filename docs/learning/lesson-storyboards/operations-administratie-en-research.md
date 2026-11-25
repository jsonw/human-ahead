# Storyboard — Operations, administratie en research

Scène `operations-administratie-en-research` · versie 1 · les: ai-voor-ondernemers/operations-administratie-en-research · AI voor ondernemers · module "Waar AI waarde oplevert"

Gegenereerd uit `src/content/scenes/operations-administratie-en-research.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie werkwoorden waar AI in operations en administratie het meest oplevert: classificeren, samenvatten, structureren.
- Waarom rekenen en afletteren daar niet bij horen, ook al lijkt het dezelfde soort werk.
- Hoe je een administratieve taak zó inricht dat je in een minuut kunt controleren of het klopt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `inbox` | E-mail | Inbox | Van Dijk: tachtig mails | (-6.93, 6.93) | — |
| `assistent` | AI-assistent | Assistent | indelen, samenvatten, ordenen | (-2.31, 2.31) | — |
| `resultaat` | Antwoord | Resultaat | labels en werkbonnen | (2.31, -2.31) | — |
| `medewerker` | Medewerker | Kantoormedewerker | controleert door te lezen | (6.93, -6.93) | — |
| `facturen` | Document | Facturen en bank | bijna gelijk bedrag | (15.2, 5.96) | — |
| `pakket` | Spreadsheet | Boekhoudpakket | vergelijkt exact | (10.58, 10.58) | — |
| `notities` | Transcript | Ingesproken berichten | monteurs melden een klus af | (5.96, 15.2) | — |

## Verbindingen

`inbox` → `assistent` · `assistent` → `resultaat` · `resultaat` → `medewerker` · `notities` → `assistent` · `facturen` → `pakket` · `pakket` → `assistent`

## Stappen

### 1. Lezen of narekenen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Assistent, Kantoormedewerker, Boekhoudpakket

**Uitleg**

Een model is sterk in taken waar je het resultaat kunt beoordelen door te lezen, en zwak in taken waar je het alleen kunt beoordelen door na te rekenen. Administratie is de plek waar de meeste kleine bedrijven de meeste uren verliezen, en precies daar gaat het vaak mis.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `medewerker` | 560 | van below |
| 180 | enter | `pakket` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket |

**Tekstalternatief:** Lezen of narekenen. Verschijnt: Assistent, Kantoormedewerker, Boekhoudpakket.

### 2. Classificeren: in welk bakje hoort dit?

**Soort:** Techniek · **duur tijdlijn:** 6233 ms · **wat verandert:** Inbox, Resultaat, Inbox → Assistent, Assistent → Resultaat, Resultaat → Kantoormedewerker

**Uitleg**

Inkomende mail naar onderwerp en urgentie, bonnetjes naar kostensoort, aanvragen naar afdeling of type. Sterk, mits je steekproeven doet en een bakje 'weet ik niet' toestaat. Zonder dat bakje krijgt elk twijfelgeval een stellig, soms verkeerd label.

> **Van Dijk: de inbox.** Elke ochtend tachtig mails: storingen, offerteaanvragen, leveranciers, planning, overig. De assistent labelt ze op onderwerp en urgentie, met een bakje 'onduidelijk'. De kantoormedewerker kijkt elke week tien willekeurige labels na. Scheelt haar een half uur per dag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inbox` | 560 | van below |
| 90 | enter | `resultaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket, inbox, resultaat |
| 398 | draw | `inbox>assistent` | 565 |  |
| 963 | travel | `inbox>assistent` | 1300 | 1× data |
| 2343 | draw | `assistent>resultaat` | 565 |  |
| 2908 | travel | `assistent>resultaat` | 1300 | 1× response |
| 4288 | draw | `resultaat>medewerker` | 565 |  |
| 4853 | travel | `resultaat>medewerker` | 1300 | 1× response |
| 6233 | state | `resultaat` | 0 | ok |
| 6233 | state | `medewerker` | 0 | ok |

**Tekstalternatief:** Classificeren: in welk bakje hoort dit?. Verschijnt: Inbox, Resultaat. Een pakketje data reist van Inbox naar Assistent. Een antwoord reist van Assistent naar Resultaat. Een antwoord reist van Resultaat naar Kantoormedewerker. Resultaat wordt gelukt. Kantoormedewerker wordt gelukt.

### 3. Samenvatten en structureren

**Soort:** Techniek · **duur tijdlijn:** 3668 ms · **wat verandert:** Ingesproken berichten, Ingesproken berichten → Assistent, Assistent → Resultaat

**Uitleg**

Samenvatten: lange mailwisselingen, gesprekken, offertes van leveranciers. Sterk voor overzicht; lees het origineel als je erop gaat beslissen. Structureren: losse notities naar actielijst, ingesproken tekst naar werkbon. Sterk, met de regel: ontbreekt het, dan leeg laten.
Bij Van Dijk worden de ingesproken berichten van de monteurs omgezet in het vaste werkbon-format, met typenummers en aantallen gemarkeerd als 'controleer'. Ontbrekende velden blijven leeg.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `notities` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket, inbox, resultaat, notities |
| 308 | draw | `notities>assistent` | 600 |  |
| 908 | travel | `notities>assistent` | 1300 | 1× data |
| 2288 | travel | `assistent>resultaat` | 1300 | 1× response |
| 3668 | state | `notities` | 0 | ok |
| 3668 | state | `resultaat` | 0 | ok |

**Tekstalternatief:** Samenvatten en structureren. Verschijnt: Ingesproken berichten. Een pakketje data reist van Ingesproken berichten naar Assistent. Een antwoord reist van Assistent naar Resultaat. Ingesproken berichten wordt gelukt. Resultaat wordt gelukt.

### 4. Rekenen en afletteren horen er niet bij

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Facturen en bank

**Uitleg**

Btw berekenen, een offerte optellen, bankafschriften koppelen aan facturen. Dit lijkt op structureren, maar het resultaat is alleen juist als elk cijfer exact klopt, en dat kun je niet zien door te lezen. Een model voorspelt een bedrag dat eruitziet als de juiste som. Meestal klopt het. 'Meestal' is in een boekhouding niet goed genoeg.

> **Van Dijk haalde het er weer vanaf.** Inkoopfacturen koppelen aan bankafschriften ging negen van de tien keer goed. De tiende keer koppelde het een factuur aan een betaling met een bijna gelijk bedrag van een andere leverancier. Dat zag ze pas bij de kwartaalafsluiting.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `facturen` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket, inbox, resultaat, notities, facturen |
| 308 | state | `facturen` | 0 | error |
| 308 | state | `assistent` | 0 | warn |

**Tekstalternatief:** Rekenen en afletteren horen er niet bij. Verschijnt: Facturen en bank. Facturen en bank wordt een fout. Assistent wordt een waarschuwing.

### 5. Software rekent, AI licht toe

**Soort:** Techniek · **duur tijdlijn:** 5425 ms · **wat verandert:** Facturen en bank → Boekhoudpakket, Boekhoudpakket → Assistent, Assistent → Resultaat

**Uitleg**

Rekenen, optellen, afletteren, btw bepalen: dit doet software die rekent, geen model dat voorspelt. Bij Van Dijk doet het boekhoudpakket het koppelen nu, dat exact vergelijkt. Wat AI daarna wél mag doen: de toelichting schrijven bij het resultaat, de afwijkingen samenvatten, de mail aan de boekhouder opstellen. Dat is weer een taalpatroon.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket, inbox, resultaat, notities, facturen |
| 120 | draw | `facturen>pakket` | 565 |  |
| 685 | travel | `facturen>pakket` | 1300 | 1× data |
| 2065 | draw | `pakket>assistent` | 600 |  |
| 2665 | travel | `pakket>assistent` | 1300 | 1× data |
| 4045 | travel | `assistent>resultaat` | 1300 | 1× response |
| 5425 | state | `facturen` | 0 | ok |
| 5425 | state | `pakket` | 0 | ok |
| 5425 | state | `assistent` | 0 | ok |

**Tekstalternatief:** Software rekent, AI licht toe. Een pakketje data reist van Facturen en bank naar Boekhoudpakket. Een pakketje data reist van Boekhoudpakket naar Assistent. Een antwoord reist van Assistent naar Resultaat. Facturen en bank wordt gelukt. Boekhoudpakket wordt gelukt. Assistent wordt gelukt.

### 6. Drie vragen per taak

**Soort:** Techniek · **duur tijdlijn:** 2660 ms · **wat verandert:** Resultaat → Kantoormedewerker

**Uitleg**

Is het een patroon? Classificeren, samenvatten, structureren: ja. Rekenen, koppelen, saldo bepalen: nee, dat is software. Is er een brondocument? Zonder bron verzint het de inhoud; met bron hoeft het alleen te verwerken. Kan ik het in een minuut controleren, door te lezen, met een steekproef?
Research valt in het midden: AI versnelt het vinden en het eerste begrip. Het vervangt het lezen van de bron niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket, inbox, resultaat, notities, facturen |
| 120 | highlight | `medewerker` | 260 | aan |
| 120 | travel | `resultaat>medewerker` | 1300 | 1× response |
| 1500 | state | `medewerker` | 0 | ok |
| 2400 | highlight | `medewerker` | 260 | uit |

**Tekstalternatief:** Drie vragen per taak. Een antwoord reist van Resultaat naar Kantoormedewerker. Kantoormedewerker wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een stapel bonnetjes: kostensoort, bedrag en btw. Wat laat je de assistent doen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket, inbox, resultaat, notities, facturen |

**Keuze:** Bonnetjes verwerken. Hoe verdeel je het werk?

- **Alleen de kostensoort; bedrag en btw gaan naar het boekhoudpakket** ✓ — Splits de taak. AI classificeert de kostensoort: een patroon, te controleren met een blik. Het boekhoudpakket leest bedragen en btw exact. Twee tools, elk voor wat ze goed kunnen. *(speelt 4 gebeurtenissen)*
- **Alles in één keer: kostensoort, bedrag en btw** ✗ — De kostensoorten kloppen grotendeels; de btw-bedragen zijn soms afgerond, soms verwisseld. Een bedrag beoordeel je niet door te lezen. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Assistent, Kantoormedewerker, Boekhoudpakket, Inbox, Resultaat, Ingesproken berichten, Facturen en bank.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Inbox → Assistent, Assistent → Resultaat, Resultaat → Kantoormedewerker, Ingesproken berichten → Assistent, Facturen en bank → Boekhoudpakket, Boekhoudpakket → Assistent

**Uitleg**

Classificeren, samenvatten, structureren: taalpatronen die je controleert door te lezen. Daar zit de winst. Rekenen, optellen, afletteren: software die rekent. AI schrijft daarna hooguit de toelichting. Research: AI versnelt vinden en eerste begrip; de bron lees je zelf. Twee inrichtingsregels: sta 'weet ik niet' toe, en leeg is beter dan verzonnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, medewerker, pakket, inbox, resultaat, notities, facturen |
| 120 | travel | `inbox>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>resultaat` | 1300 | 1× request |
| 640 | travel | `resultaat>medewerker` | 1300 | 1× request |
| 900 | travel | `notities>assistent` | 1300 | 1× request |
| 1160 | travel | `facturen>pakket` | 1300 | 1× request |
| 1420 | travel | `pakket>assistent` | 1300 | 1× request |
| 1680 | state | `inbox` | 0 | idle |
| 1680 | state | `notities` | 0 | idle |
| 1680 | state | `assistent` | 0 | ok |
| 1680 | state | `resultaat` | 0 | ok |
| 1680 | state | `medewerker` | 0 | ok |
| 1680 | state | `facturen` | 0 | ok |
| 1680 | state | `pakket` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Inbox naar Assistent. Een vraag reist van Assistent naar Resultaat. Een vraag reist van Resultaat naar Kantoormedewerker. Een vraag reist van Ingesproken berichten naar Assistent. Een vraag reist van Facturen en bank naar Boekhoudpakket. Een vraag reist van Boekhoudpakket naar Assistent. Inbox wordt rustig. Ingesproken berichten wordt rustig. Assistent wordt gelukt. Resultaat wordt gelukt. Kantoormedewerker wordt gelukt. Facturen en bank wordt gelukt. Boekhoudpakket wordt gelukt.
