# Storyboard — Analyseer je eigen klantvragen

Scène `analyseer-je-eigen-klantvragen` · versie 1 · les: ai-klantcontact/analyseer-je-eigen-klantvragen · AI voor klantcontact & KCC · module "Waar AI helpt"

Gegenereerd uit `src/content/scenes/analyseer-je-eigen-klantvragen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Honderd echte vragen, geanonimiseerd, in vijf tot acht eigen categorieën.
- Twintig regels zelf controleren voordat je de telling vertrouwt.
- De twee of drie onderwerpen vinden die samen meer dan de helft vormen.
- Een nooit-lijst met vragen die altijd bij een mens blijven.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `inbox` | E-mail | Inbox | honderd mails, september | (-12.8, -3.2) | — |
| `categorieen` | Document | Eigen categorieën | vijf tot acht, plus overig | (-8, -8) | — |
| `model` | Triage | Classificatie | onderwerp en urgentie | (-3.2, -12.8) | — |
| `controle` | Medewerker | Kantoormedewerker | controleert twintig regels | (7.2, -7.2) | — |
| `sheet` | Spreadsheet | Spreadsheet | één vraag per regel | (2.4, -2.4) | — |
| `telling` | Rapport | Telling | planning 34, facturen 27 | (-2.4, 2.4) | — |
| `nooit` | Grens | Nooit-lijst | vier klachten over een afspraak | (8, 8) | — |

## Verbindingen

`inbox` → `sheet` · `categorieen` → `model` · `sheet` → `model` · `sheet` → `controle` · `sheet` → `telling` · `sheet` → `nooit`

## Stappen

### 1. Op cijfers beslissen, niet op gevoel

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Inbox, Spreadsheet, Classificatie, Telling

**Uitleg**

Nu kijk je naar je eigen inbox. Honderd echte vragen, geclassificeerd, zodat je niet op gevoel maar op cijfers beslist waar je begint. Per onderwerp het aantal, de urgentie, en of het antwoord nu al ergens staat. Plus een korte lijst met vragen die je nooit automatisch wilt beantwoorden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inbox` | 560 | van below |
| 90 | enter | `sheet` | 560 | van below |
| 180 | enter | `model` | 560 | van below |
| 270 | enter | `telling` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling |

**Tekstalternatief:** Op cijfers beslissen, niet op gevoel. Verschijnt: Inbox, Spreadsheet, Classificatie, Telling.

### 2. Stap 1: verzamel honderd vragen

**Soort:** Techniek · **duur tijdlijn:** 2380 ms · **wat verandert:** Inbox → Spreadsheet

**Uitleg**

Pak de laatste honderd inkomende klantvragen. Mails, chatberichten, telefoonnotities, berichten via social: alles telt, zolang het een echte vraag van een echte klant is. Zet ze in een spreadsheet, één vraag per regel, alleen de vraag zelf.
Haal namen, e-mailadressen, telefoonnummers, adressen en ordernummers eruit voordat je ze in een AI-tool plakt. Minder gegevens delen is hier niet alleen netjes, het is de AVG.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling |
| 120 | draw | `inbox>sheet` | 600 |  |
| 720 | travel | `inbox>sheet` | 1300 | 3× data |
| 2380 | state | `sheet` | 0 | ok |

**Tekstalternatief:** Stap 1: verzamel honderd vragen. Een pakketje data reist van Inbox naar Spreadsheet. Spreadsheet wordt gelukt.

### 3. Stap 2 en 3: eigen categorieën, dan laten indelen

**Soort:** Techniek · **duur tijdlijn:** 3008 ms · **wat verandert:** Eigen categorieën, Eigen categorieën · Classificatie, Spreadsheet → Classificatie

**Uitleg**

Laat de tool niet zelf categorieën kiezen; dat levert labels op als 'algemene vraag'. Bedenk zelf vijf tot acht onderwerpen, plus 'overig'. Zitten daar na het classificeren meer dan vijftien vragen in, dan mis je een categorie.
Daarna deelt de tool elke vraag in bij precies één onderwerp, met een urgentie: laag, normaal of hoog. Hoog is klacht, boosheid, geld, juridisch, of iets wat de klant voor de tweede keer meldt.

> **Een model telt slordig.** Als de percentages niet bij honderd uitkomen of de aantallen niet kloppen met je regels, tel dan zelf in de spreadsheet. Laat het model indelen; laat de spreadsheet rekenen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `categorieen` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling, categorieen |
| 308 | draw | `categorieen>model` | 600 |  |
| 1028 | draw | `sheet>model` | 600 |  |
| 1628 | travel | `sheet>model` | 1300 | 1× data |
| 3008 | state | `model` | 0 | busy |
| 3008 | state | `categorieen` | 0 | ok |

**Tekstalternatief:** Stap 2 en 3: eigen categorieën, dan laten indelen. Verschijnt: Eigen categorieën. Eigen categorieën hoort bij Classificatie. Een pakketje data reist van Spreadsheet naar Classificatie. Classificatie wordt bezig. Eigen categorieën wordt gelukt.

### 4. Stap 4: controleer twintig regels met de hand

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Kantoormedewerker, Spreadsheet → Kantoormedewerker

**Uitleg**

Kies twintig willekeurige regels en beoordeel zelf of onderwerp en urgentie kloppen. Drie of minder anders: de classificatie is bruikbaar. Meer dan drie: meestal lijken twee categorieën te veel op elkaar, of staat urgentie te ruim. Deze twintig minuten zijn geen controle op de tool; ze zijn een controle op je eigen indeling.

**Meetwaarden:** Bruikbaar bij = hooguit 3 van 20 anders

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `controle` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling, categorieen, controle |
| 308 | highlight | `controle` | 260 | aan |
| 308 | draw | `sheet>controle` | 600 |  |
| 908 | travel | `sheet>controle` | 1300 | 1× data |
| 2288 | state | `controle` | 0 | ok |
| 2288 | state | `model` | 0 | idle |
| 3188 | highlight | `controle` | 260 | uit |

**Tekstalternatief:** Stap 4: controleer twintig regels met de hand. Verschijnt: Kantoormedewerker. Een pakketje data reist van Spreadsheet naar Kantoormedewerker. Kantoormedewerker wordt gelukt. Classificatie wordt rustig.

### 5. Stap 5: de grote onderwerpen en de nooit-lijst

**Soort:** Techniek · **duur tijdlijn:** 5428 ms · **wat verandert:** Nooit-lijst, Spreadsheet → Telling, Spreadsheet → Nooit-lijst

**Uitleg**

Sorteer de telling. Welke twee of drie onderwerpen vormen samen meer dan de helft van de vragen? Dat zijn de kandidaten voor je eerste conceptantwoorden. Staat het juiste antwoord daarvoor nu ergens opgeschreven, en klopt het nog?
Loop daarna de vragen met urgentie hoog na. Schrijf op welke je nooit door een systeem beantwoord wilt zien, ook niet als concept dat een medewerker checkt. Die lijst is kort, en hij is het belangrijkste wat je vandaag maakt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nooit` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling, categorieen, controle, nooit |
| 308 | highlight | `nooit` | 260 | aan |
| 308 | draw | `sheet>telling` | 600 |  |
| 908 | travel | `sheet>telling` | 1300 | 1× data |
| 2288 | draw | `sheet>nooit` | 600 |  |
| 2888 | travel | `sheet>nooit` | 1300 | 1× data |
| 4268 | state | `telling` | 0 | ok |
| 4268 | state | `nooit` | 0 | ok |
| 5168 | highlight | `nooit` | 260 | uit |

**Tekstalternatief:** Stap 5: de grote onderwerpen en de nooit-lijst. Verschijnt: Nooit-lijst. Een pakketje data reist van Spreadsheet naar Telling. Een pakketje data reist van Spreadsheet naar Nooit-lijst. Telling wordt gelukt. Nooit-lijst wordt gelukt.

### 6. Van Dijk: honderd mails uit september

**Soort:** Voorbeeld · **duur tijdlijn:** 4260 ms · **wat verandert:** Inbox → Spreadsheet, Spreadsheet → Telling, Spreadsheet → Nooit-lijst

**Uitleg**

De kantoormedewerker van Van Dijk verzamelde honderd mails uit september. Uitkomst: 34 over planning, 27 over facturen en 18 over storingen. Planning en facturen samen 61 procent. Zeven vragen met urgentie hoog, waarvan vier klachten over een afspraak die niet doorging. Die vier gingen op de nooit-lijst.

> **Wanneer komt de monteur?.** Voor die vraag bleek geen enkel standaardantwoord te bestaan. Iedereen typte het elke keer opnieuw, en elke keer net anders. Dat werd het eerste werk voor de kennisbank.

**Meetwaarden:** Planning en facturen = 61 procent · Op de nooit-lijst = 4 klachten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling, categorieen, controle, nooit |
| 120 | travel | `inbox>sheet` | 1300 | 1× data |
| 1500 | travel | `sheet>telling` | 1300 | 1× data |
| 2880 | travel | `sheet>nooit` | 1300 | 1× data |
| 4260 | state | `telling` | 0 | ok |
| 4260 | state | `nooit` | 0 | ok |
| 4260 | state | `controle` | 0 | ok |

**Tekstalternatief:** Van Dijk: honderd mails uit september. Een pakketje data reist van Inbox naar Spreadsheet. Een pakketje data reist van Spreadsheet naar Telling. Een pakketje data reist van Spreadsheet naar Nooit-lijst. Telling wordt gelukt. Nooit-lijst wordt gelukt. Kantoormedewerker wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een klant vraagt of hij zijn contract kan opzeggen omdat zijn partner is overleden. De tool gaf urgentie hoog. Wat doe je met deze vraag?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling, categorieen, controle, nooit |

**Keuze:** Waar hoort deze vraag?

- **Op de nooit-lijst: altijd bij een mens, ook niet als concept** ✓ — Dit is precies het soort vraag dat je nooit door een systeem beantwoord wilt zien, ook niet als concept dat een medewerker checkt. De nooit-lijst komt letterlijk terug in je escalatieregels. *(speelt 5 gebeurtenissen)*
- **Een conceptantwoord laten maken dat een medewerker nakijkt** ✗ — Ook een concept is hier te veel. Schrijf op welke vragen je nooit door een systeem beantwoord wilt zien, ook niet als concept dat een medewerker checkt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Inbox, Spreadsheet, Classificatie, Telling, Eigen categorieën, Kantoormedewerker, Nooit-lijst.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Inbox → Spreadsheet, Eigen categorieën · Classificatie, Spreadsheet → Classificatie, Spreadsheet → Kantoormedewerker, Spreadsheet → Telling, Spreadsheet → Nooit-lijst

**Uitleg**

Honderd echte vragen, geanonimiseerd, in je eigen categorieën. Controleer twintig regels zelf voordat je de telling vertrouwt. Twee of drie onderwerpen vormen meestal meer dan de helft; daar begin je. De nooit-lijst is kort en het belangrijkste resultaat van vandaag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, sheet, model, telling, categorieen, controle, nooit |
| 120 | travel | `inbox>sheet` | 1300 | 1× request |
| 380 | travel | `sheet>model` | 1300 | 1× request |
| 640 | travel | `sheet>controle` | 1300 | 1× request |
| 900 | travel | `sheet>telling` | 1300 | 1× request |
| 1160 | travel | `sheet>nooit` | 1300 | 1× request |
| 1420 | state | `sheet` | 0 | ok |
| 1420 | state | `model` | 0 | idle |
| 1420 | state | `controle` | 0 | ok |
| 1420 | state | `telling` | 0 | ok |
| 1420 | state | `nooit` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Inbox naar Spreadsheet. Eigen categorieën hoort bij Classificatie. Een vraag reist van Spreadsheet naar Classificatie. Een vraag reist van Spreadsheet naar Kantoormedewerker. Een vraag reist van Spreadsheet naar Telling. Een vraag reist van Spreadsheet naar Nooit-lijst. Spreadsheet wordt gelukt. Classificatie wordt rustig. Kantoormedewerker wordt gelukt. Telling wordt gelukt. Nooit-lijst wordt gelukt.
