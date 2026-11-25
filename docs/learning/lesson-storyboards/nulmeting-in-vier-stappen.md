# Storyboard — Nulmeting in vier stappen

Scène `nulmeting-in-vier-stappen` · versie 2 · les: seo-geo-ai-search/een-nulmeting-doen-en-vastleggen · SEO + GEO: gevonden worden in Google én AI · module "AI-zichtbaarheid meten"

Gegenereerd uit `src/content/scenes/nulmeting-in-vier-stappen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De meetopstelling die je een jaar lang gelijk houdt: twee assistenten, niet ingelogd, nieuw gesprek, geen locatie.
- Per meting vier dingen noteren: genoemd, geciteerd, concurrenten, notitie. Plus een schermafbeelding als bewijs.
- Waarom je drie keer per vraag meet en pas daarna kijkt wat het betekent.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `protocol` | Document | Meetprotocol | niet ingelogd, nieuw gesprek, geen locatie | (-9.32, 2.44) | — |
| `vragen` | Fragmenten | Vragenset | tien vragen, letterlijk | (-5.4, -1.48) | — |
| `assistenten` | AI-assistent | Twee assistenten | met zoekfunctie, een jaar dezelfde | (-1.48, -5.4) | — |
| `antwoord` | Antwoord | Antwoord | genoemd? geciteerd? wie nog meer? | (2.44, -9.32) | — |
| `tool` | Spreadsheet | AI Visibility | meting toevoegen per vraag | (7.36, -0.48) | — |
| `bewijs` | Map | Schermafbeeldingen | datum in de bestandsnaam | (3.44, 3.44) | — |
| `agenda` | Agenda | Agenda | twee blokken van dertig minuten | (-0.48, 7.36) | — |

## Verbindingen

`protocol` → `assistenten` · `vragen` → `assistenten` · `assistenten` → `antwoord` · `antwoord` → `tool` · `antwoord` → `bewijs` · `protocol` → `agenda` · `agenda` → `vragen`

## Stappen

### 1. Zestig metingen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Vragenset, Twee assistenten, AI Visibility, Schermafbeeldingen

**Uitleg**

Zestig metingen: tien vragen, elk drie keer gesteld in twee AI-assistenten met zoekfunctie, onder vaste omstandigheden. Per meting vastgelegd in AI Visibility: genoemd, geciteerd, welke concurrenten, en een notitie. Plus een map met schermafbeeldingen met datum, zodat een tweede persoon kan controleren wat je zag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 90 | enter | `assistenten` | 560 | van below |
| 180 | enter | `tool` | 560 | van below |
| 270 | enter | `bewijs` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs |

**Tekstalternatief:** Zestig metingen. Verschijnt: Vragenset, Twee assistenten, AI Visibility, Schermafbeeldingen.

### 2. Stap 1: bepaal de meetopstelling

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Meetprotocol, Meetprotocol · Twee assistenten

**Uitleg**

Kies twee assistenten met zoekfunctie. Welke twee maakt minder uit dan dat je ze een jaar lang dezelfde houdt; kies de twee die je klanten het vaakst noemen. Schrijf op: welke twee assistenten, en of je de zoekfunctie expliciet aanzet. Dat je niet ingelogd meet, of in een schoon account zonder geschiedenis, en dat elke vraag in een nieuw gesprek gaat. Dat je geen locatie deelt met de browser. De datum en het dagdeel. Dit is je meetprotocol.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `protocol` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs, protocol |
| 308 | highlight | `protocol` | 260 | aan |
| 308 | draw | `protocol>assistenten` | 600 |  |
| 1028 | state | `protocol` | 0 | ok |
| 1928 | highlight | `protocol` | 260 | uit |

**Tekstalternatief:** Stap 1: bepaal de meetopstelling. Verschijnt: Meetprotocol. Meetprotocol hoort bij Twee assistenten. Meetprotocol wordt gelukt.

### 3. Stap 2: het protocol per vraag

**Soort:** Techniek · **duur tijdlijn:** 4684 ms · **wat verandert:** Antwoord, Vragenset → Twee assistenten, Twee assistenten → Antwoord

**Uitleg**

Per vraag, per assistent, drie keer: open een nieuw gesprek, plak de vraag letterlijk zoals hij in AI Visibility staat, wacht op het volledige antwoord. Lees het antwoord en noteer: genoemd (komt je bedrijfsnaam voor in het antwoord?), geciteerd (wordt je domein of een pagina als bron genoemd of gelinkt?), concurrenten (welke andere bedrijven worden genoemd, in volgorde), notitie (wat zegt het antwoord over jou, en klopt dat?).

> **Lees tot het einde.** Bronnen staan soms onderaan, soms als nummers in de tekst, soms alleen zichtbaar als je op een knop klikt. Een citatie die je over het hoofd ziet, is een meting die te laag uitvalt. Tel een vermelding alleen als het antwoord jou noemt op een vraag zonder je naam erin.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs, protocol, antwoord |
| 308 | draw | `vragen>assistenten` | 528 |  |
| 836 | travel | `vragen>assistenten` | 1300 | 3× request |
| 2496 | draw | `assistenten>antwoord` | 528 |  |
| 3024 | travel | `assistenten>antwoord` | 1300 | 3× response |
| 4684 | state | `assistenten` | 0 | busy |
| 4684 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Stap 2: het protocol per vraag. Verschijnt: Antwoord. Een vraag reist van Vragenset naar Twee assistenten. Een antwoord reist van Twee assistenten naar Antwoord. Twee assistenten wordt bezig. Antwoord wordt gelukt.

### 4. Stap 3: vastleggen, met bewijs

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Antwoord → AI Visibility, Antwoord → Schermafbeeldingen

**Uitleg**

Leg elke meting direct vast in AI Visibility bij de bijbehorende vraag: meting toevoegen, genoemd aan of uit, geciteerd aan of uit, concurrenten gescheiden door komma's, notitie. Maak van elk antwoord een schermafbeelding met de datum in de bestandsnaam. Dat is je bewijs. Niet tussendoor nadenken over wat het betekent. Eerst meten, dan kijken. Wie tijdens het meten gaat interpreteren, gaat onbewust anders lezen bij de volgende meting.

> **Geen scrapen, geen trucs.** Meet met de hand of via de officiële toegang van een dienst, binnen de voorwaarden. Geautomatiseerd antwoorden ophalen buiten die voorwaarden om is niet toegestaan en levert bovendien een andere meting op dan wat een klant ziet. Zestig handmatige metingen per maand is te doen; dat is het punt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs, protocol, antwoord |
| 120 | draw | `antwoord>tool` | 600 |  |
| 720 | travel | `antwoord>tool` | 1300 | 1× data |
| 2100 | draw | `antwoord>bewijs` | 600 |  |
| 2700 | travel | `antwoord>bewijs` | 1300 | 1× data |
| 4080 | state | `assistenten` | 0 | idle |
| 4080 | state | `tool` | 0 | ok |
| 4080 | state | `bewijs` | 0 | ok |

**Tekstalternatief:** Stap 3: vastleggen, met bewijs. Een pakketje data reist van Antwoord naar AI Visibility. Een pakketje data reist van Antwoord naar Schermafbeeldingen. Twee assistenten wordt rustig. AI Visibility wordt gelukt. Schermafbeeldingen wordt gelukt.

### 5. Stap 4: plan de rest, dan een eerste blik

**Soort:** Techniek · **duur tijdlijn:** 2908 ms · **wat verandert:** Agenda, Meetprotocol · Agenda, Agenda → Vragenset

**Uitleg**

Zet twee blokken van dertig minuten in je agenda deze week, onder dezelfde omstandigheden als vandaag: zelfde assistenten, niet ingelogd, nieuw gesprek, geen locatie. Zeven vragen, 42 metingen. Doe ze niet over drie weken verspreid; een nulmeting hoort binnen één week te vallen.
Kijk na de achttien metingen van vandaag naar drie dingen, en schrijf ze op zonder er iets aan te verbinden: welke concurrent komt in de meeste antwoorden voor? Wordt er iets over jou gezegd dat niet klopt? Welke pagina van jou is geciteerd, als er een is?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agenda` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs, protocol, antwoord, agenda |
| 308 | highlight | `tool` | 260 | aan |
| 308 | draw | `protocol>agenda` | 600 |  |
| 1028 | draw | `agenda>vragen` | 600 |  |
| 1748 | state | `agenda` | 0 | ok |
| 2648 | highlight | `tool` | 260 | uit |

**Tekstalternatief:** Stap 4: plan de rest, dan een eerste blik. Verschijnt: Agenda. Meetprotocol hoort bij Agenda. Agenda leidt naar Vragenset. Agenda wordt gelukt.

### 6. Van Dijk: zes metingen op één vraag

**Soort:** Voorbeeld · **duur tijdlijn:** 4680 ms · **wat verandert:** Vragenset → Twee assistenten, Twee assistenten → Antwoord, Antwoord → AI Visibility

**Uitleg**

Van Dijk mat de vraag 'welke installateur in Amersfoort plaatst warmtepompen in een jaren-80-woning?' zes keer. Genoemd: vier van zes. Geciteerd: twee van zes, beide keren de warmtepomppagina met de tabel. In de twee antwoorden zonder vermelding stonden drie regionale concurrenten, waarvan één die niet op de verwachtingslijst stond. Eén antwoord beschreef Van Dijk als 'cv-specialist', zonder warmtepompen te noemen. Dat ene zinnetje werd de eerste taak in module 8.

**Meetwaarden:** Genoemd = 4 van 6 · Geciteerd = 2 van 6 · Concurrenten = 3, waarvan 1 onverwacht

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs, protocol, antwoord, agenda |
| 120 | travel | `vragen>assistenten` | 1300 | 2× request |
| 1640 | travel | `assistenten>antwoord` | 1300 | 2× response |
| 3160 | travel | `antwoord>tool` | 1300 | 2× data |
| 4680 | state | `antwoord` | 0 | warn |
| 4680 | state | `tool` | 0 | ok |

**Tekstalternatief:** Van Dijk: zes metingen op één vraag. Een vraag reist van Vragenset naar Twee assistenten. Een antwoord reist van Twee assistenten naar Antwoord. Een pakketje data reist van Antwoord naar AI Visibility. Antwoord wordt een waarschuwing. AI Visibility wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Bij de eerste herhaling word je genoemd, bij de tweede niet, en er staat een concurrent bij die er net niet stond. Wat noteer je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs, protocol, antwoord, agenda |

**Keuze:** Twee antwoorden die elkaar tegenspreken. Wat nu?

- **Beide metingen zoals ze zijn; het aandeel over alle metingen is het getal** ✓ — Dat is geen fout in je meting; dat is waarom je drie keer meet. Noteer elke keer wat je ziet, ook als het tegenstrijdig lijkt. Het aandeel over alle metingen is het getal, niet één van de drie. *(speelt 5 gebeurtenissen)*
- **Alleen de eerste; die was gunstig en de tweede lijkt een uitschieter** ✗ — Wie tijdens het meten gaat interpreteren, gaat onbewust anders lezen bij de volgende meting. Eerst meten, dan kijken. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Vragenset, Twee assistenten, AI Visibility, Schermafbeeldingen, Meetprotocol, Antwoord, Agenda.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Meetprotocol · Twee assistenten, Vragenset → Twee assistenten, Twee assistenten → Antwoord, Antwoord → AI Visibility, Antwoord → Schermafbeeldingen, Meetprotocol · Agenda, Agenda → Vragenset

**Uitleg**

Vaste opstelling: twee assistenten, niet ingelogd, nieuw gesprek, geen locatie, zelfde week. Per meting vier dingen: genoemd, geciteerd, concurrenten, notitie. Plus een schermafbeelding. Drie keer per vraag, omdat antwoorden variëren. Het aandeel is het getal. Eerst meten, dan pas kijken. Onjuiste beweringen over jou zijn bevindingen, geen ergernissen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, assistenten, tool, bewijs, protocol, antwoord, agenda |
| 120 | travel | `vragen>assistenten` | 1300 | 1× request |
| 380 | travel | `assistenten>antwoord` | 1300 | 1× request |
| 640 | travel | `antwoord>tool` | 1300 | 1× request |
| 900 | travel | `antwoord>bewijs` | 1300 | 1× request |
| 1160 | state | `protocol` | 0 | ok |
| 1160 | state | `vragen` | 0 | ok |
| 1160 | state | `assistenten` | 0 | idle |
| 1160 | state | `antwoord` | 0 | ok |
| 1160 | state | `tool` | 0 | ok |
| 1160 | state | `bewijs` | 0 | ok |
| 1160 | state | `agenda` | 0 | ok |

**Tekstalternatief:** Samengevat. Meetprotocol hoort bij Twee assistenten. Een vraag reist van Vragenset naar Twee assistenten. Een vraag reist van Twee assistenten naar Antwoord. Een vraag reist van Antwoord naar AI Visibility. Een vraag reist van Antwoord naar Schermafbeeldingen. Meetprotocol hoort bij Agenda. Agenda leidt naar Vragenset. Meetprotocol wordt gelukt. Vragenset wordt gelukt. Twee assistenten wordt rustig. Antwoord wordt gelukt. AI Visibility wordt gelukt. Schermafbeeldingen wordt gelukt. Agenda wordt gelukt.
