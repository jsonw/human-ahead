# Storyboard — Nu, Volgende, Later

Scène `roadmap-nu-volgende-later` · versie 1 · les: ai-operating-system/nu-volgende-later · AI Operating System voor je bedrijf · module "AI-roadmap"

Gegenereerd uit `src/content/scenes/roadmap-nu-volgende-later.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie horizonten van een roadmap en wat in elke horizon hoort.
- Waarom Later de kolom is die je het strengst bewaakt.
- Hoe je van een wensenlijst een plan maakt dat je maandag kunt starten.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kandidaten` | Documenten | Kandidaten | alles, zonder volgorde | (-7.36, 0.48) | — |
| `nu` | Workflow | Nu | max drie, naam, datum, resultaat | (-3.44, -3.44) | — |
| `later` | Archief | Later | geen datums, geen eigenaren | (0.48, -7.36) | — |
| `volgende` | Wachtrij | Volgende | dag 30 tot 90, met voorwaarde | (7.36, -0.48) | — |
| `eigenaar` | Ondernemer | Eigenaar | een naam | (3.44, 3.44) | — |
| `kwartaal` | Agenda | Kwartaalherziening | een half uur, met het team | (-0.48, 7.36) | — |

## Verbindingen

`kandidaten` → `later` · `later` → `nu` · `eigenaar` → `nu` · `later` → `volgende` · `volgende` → `nu` · `kwartaal` → `nu` · `kwartaal` → `volgende` · `kwartaal` → `later`

## Stappen

### 1. Een wensenlijst met een datum

**Soort:** Probleem · **duur tijdlijn:** 1558 ms · **wat verandert:** Kandidaten, Nu

**Uitleg**

Twaalf projecten, allemaal belangrijk, allemaal dit kwartaal. Eigenaar: het MT. Na drie maanden zijn er twee half begonnen en is het plan ongeloofwaardig. Drie horizonten dwingen tot kiezen: minder ambitieus op papier, veel ambitieuzer in de praktijk, omdat het wordt uitgevoerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kandidaten` | 560 | van below |
| 90 | enter | `nu` | 560 | van below |
| 0 | focus | `camera` | 900 | op kandidaten, nu |
| 398 | highlight | `nu` | 260 | aan |
| 398 | state | `nu` | 0 | error |
| 1298 | highlight | `nu` | 260 | uit |

**Tekstalternatief:** Een wensenlijst met een datum. Verschijnt: Kandidaten, Nu. Nu wordt een fout.

### 2. Zet alles eerst in Later

**Soort:** Techniek · **duur tijdlijn:** 6753 ms · **wat verandert:** Later, Kandidaten → Later

**Uitleg**

Alles. Dit voelt vreemd en is de belangrijkste stap: nu moet elk item bewijzen dat het in Nu of Volgende hoort, in plaats van dat jij per item moet bewijzen dat het niet dringend is. Later is een parkeerplaats: geen datums, geen eigenaren, geen volgorde. Het is er om 'ja, dat staat op de roadmap' te kunnen zeggen zonder te liegen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `later` | 560 | van below |
| 0 | focus | `camera` | 900 | op kandidaten, nu, later |
| 308 | draw | `kandidaten>later` | 765 |  |
| 1073 | travel | `kandidaten>later` | 5600 | 1× data |
| 6753 | state | `later` | 0 | ok |
| 6753 | state | `nu` | 0 | idle |

**Tekstalternatief:** Zet alles eerst in Later. Verschijnt: Later. Een pakketje data reist van Kandidaten naar Later. Later wordt gelukt. Nu wordt rustig.

### 3. Nu: maximaal drie, met naam en datum

**Soort:** Techniek · **duur tijdlijn:** 9497 ms · **wat verandert:** Eigenaar, Later → Nu, Eigenaar → Nu

**Uitleg**

Vier keer ja, anders niet: kan het maandag starten, is er een naam, is het binnen dertig dagen klaar, weet ik waaraan ik zie dat het af is? 'AI breder uitrollen' is geen item. 'Offertes meten door de kantoormedewerker, klaar 30 november, resultaat: ingevuld rekenblad' wel. Nu is een verplichting.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eigenaar` | 560 | van below |
| 0 | focus | `camera` | 900 | op kandidaten, nu, later, eigenaar |
| 308 | draw | `later>nu` | 592 |  |
| 900 | travel | `later>nu` | 2800 | 1× data |
| 3780 | draw | `eigenaar>nu` | 723 |  |
| 4503 | travel | `eigenaar>nu` | 4914 | 1× data |
| 9497 | state | `nu` | 0 | ok |
| 9497 | state | `eigenaar` | 0 | ok |

**Tekstalternatief:** Nu: maximaal drie, met naam en datum. Verschijnt: Eigenaar. Een pakketje data reist van Later naar Nu. Een pakketje data reist van Eigenaar naar Nu. Nu wordt gelukt. Eigenaar wordt gelukt.

### 4. Volgende: een voornemen met voorwaarde

**Soort:** Techniek · **duur tijdlijn:** 11742 ms · **wat verandert:** Volgende, Later → Volgende, Volgende → Nu

**Uitleg**

Vijf tot zeven items, elk met een voorwaarde die aan Nu is gekoppeld: 'zodra de eerste use case conservatief positief is', 'zodra iedereen de basis heeft afgerond'. Geen harde datums, een venster van dag 30 tot 90. Dat is de toegangseis uit module 2, nu per item.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `volgende` | 560 | van below |
| 0 | focus | `camera` | 900 | op kandidaten, nu, later, eigenaar, volgende |
| 308 | draw | `later>volgende` | 723 |  |
| 1031 | travel | `later>volgende` | 4914 | 1× data |
| 6025 | draw | `volgende>nu` | 723 |  |
| 6748 | travel | `volgende>nu` | 4914 | 1× data |
| 11742 | state | `volgende` | 0 | ok |

**Tekstalternatief:** Volgende: een voornemen met voorwaarde. Verschijnt: Volgende. Een pakketje data reist van Later naar Volgende. Een pakketje data reist van Volgende naar Nu. Volgende wordt gelukt.

### 5. Later bewaak je het strengst

**Soort:** Probleem · **duur tijdlijn:** 18915 ms · **wat verandert:** Kwartaalherziening, Kwartaalherziening → Nu, Kwartaalherziening → Volgende, Kwartaalherziening → Later

**Uitleg**

Een item verhuist van Later naar Volgende alleen bij de kwartaalherziening, en alleen als er iets uit Nu is afgerond of iets uit Volgende naar Nu is gegaan. Elk item dat eerder wil, is een teken dat iemand enthousiast is over een tool. Dat is het tool-first denken waar deze cursus mee begon. Enthousiasme mag; in Later.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kwartaal` | 560 | van below |
| 0 | focus | `camera` | 900 | op kandidaten, nu, later, eigenaar, volgende, kwartaal |
| 308 | draw | `kwartaal>nu` | 723 |  |
| 1031 | travel | `kwartaal>nu` | 4914 | 1× event |
| 6025 | draw | `kwartaal>volgende` | 765 |  |
| 6790 | travel | `kwartaal>volgende` | 5600 | 1× event |
| 12470 | draw | `kwartaal>later` | 765 |  |
| 13235 | travel | `kwartaal>later` | 5600 | 1× event |
| 18915 | state | `kwartaal` | 0 | ok |

**Tekstalternatief:** Later bewaak je het strengst. Verschijnt: Kwartaalherziening. Een gebeurtenis reist van Kwartaalherziening naar Nu. Een gebeurtenis reist van Kwartaalherziening naar Volgende. Een gebeurtenis reist van Kwartaalherziening naar Later. Kwartaalherziening wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een item in Nu heeft als eigenaar 'het MT' en als resultaat 'AI breder inzetten'. Wat is er mis?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kandidaten, nu, later, eigenaar, volgende, kwartaal |

**Keuze:** Wat is er mis?

- **Geen persoon als eigenaar en geen zichtbaar eindresultaat: een wens, geen item** ✓ — Eén naam, één datum binnen dertig dagen, één zin waaraan je ziet dat het klaar is. Meer is geen roadmap maar een wensenlijst. *(speelt 3 gebeurtenissen)*
- **Niets, het MT is nu eenmaal verantwoordelijk** ✗ — Een afdeling begint nergens aan. Zonder naam en zichtbaar resultaat staat het item na drie maanden nog precies zo in Nu. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Kandidaten, Nu, Later, Eigenaar, Volgende, Kwartaalherziening.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 7540 ms · **wat verandert:** Kandidaten → Later, Later → Nu, Eigenaar → Nu, Later → Volgende, Volgende → Nu, Kwartaalherziening → Nu, Kwartaalherziening → Volgende, Kwartaalherziening → Later

**Uitleg**

Nu is een verplichting (maximaal drie, naam en datum), Volgende een voornemen met voorwaarden, Later een parkeerplaats zonder datums. Alles eerst in Later; dan verdienen items hun plek. Later bewaak je streng: daar hoort enthousiasme over tools thuis. Een half uur per kwartaal houdt de roadmap levend.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kandidaten, nu, later, eigenaar, volgende, kwartaal |
| 120 | travel | `kandidaten>later` | 5600 | 1× request |
| 380 | travel | `later>nu` | 2800 | 1× request |
| 640 | travel | `eigenaar>nu` | 4914 | 1× request |
| 900 | travel | `later>volgende` | 4914 | 1× request |
| 1160 | travel | `volgende>nu` | 4914 | 1× request |
| 1420 | travel | `kwartaal>nu` | 4914 | 1× request |
| 1680 | travel | `kwartaal>volgende` | 5600 | 1× request |
| 1940 | travel | `kwartaal>later` | 5600 | 1× request |
| 2200 | state | `nu` | 0 | ok |
| 2200 | state | `volgende` | 0 | ok |
| 2200 | state | `later` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Kandidaten naar Later. Een vraag reist van Later naar Nu. Een vraag reist van Eigenaar naar Nu. Een vraag reist van Later naar Volgende. Een vraag reist van Volgende naar Nu. Een vraag reist van Kwartaalherziening naar Nu. Een vraag reist van Kwartaalherziening naar Volgende. Een vraag reist van Kwartaalherziening naar Later. Nu wordt gelukt. Volgende wordt gelukt. Later wordt gelukt.
