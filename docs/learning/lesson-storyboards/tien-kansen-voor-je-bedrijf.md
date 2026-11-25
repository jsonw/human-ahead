# Storyboard — Tien kansen voor je bedrijf

Scène `tien-kansen-voor-je-bedrijf` · versie 1 · les: ai-voor-ondernemers/tien-kansen-voor-je-bedrijf · AI voor ondernemers · module "Vind jouw eerste use cases"

Gegenereerd uit `src/content/scenes/tien-kansen-voor-je-bedrijf.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een kans is een taak met een tijdwinst en een frequentie. Alles wat die vorm niet haalt, is nog geen kans.
- Zoek in je agenda, niet in je hoofd: de grootste kansen zitten in het werk zonder agendablok.
- Drie filters (patroon, materiaal, controle in een minuut), met de niet-lijst vóór alles.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `agenda` | Agenda | Agenda | twee weken, dag voor dag | (-4.5, 4.5) | — |
| `taken` | Fragmenten | Ruwe takenlijst | alles boven een kwartier | (-1.5, 1.5) | — |
| `vorm` | Document | Vaste vorm | taak, tijdwinst, hoe vaak | (1.5, -1.5) | — |
| `filters` | Grens | Drie filters | patroon, materiaal, controle | (4.5, -4.5) | — |
| `nietlijst` | Waarschuwing | Niet-lijst | mensen, cijfers, vertrouwen | (-1.1, -10.1) | — |
| `kansen` | Documenten | Tien kansen | genummerd, met materiaal | (11.78, 2.78) | — |
| `assistent` | AI-assistent | Sparringpartner | doet suggesties, jij beslist | (14.78, -0.22) | — |

## Verbindingen

`agenda` → `taken` · `taken` → `vorm` · `vorm` → `filters` · `nietlijst` → `filters` · `filters` → `kansen` · `assistent` → `kansen`

## Stappen

### 1. Een kansenkaart begint met je werkweek

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Agenda, Ruwe takenlijst, Tien kansen

**Uitleg**

Een kansenkaart begint niet met AI. Hij begint met je eigen werkweek. Je schrijft tien plekken op waar een terugkerende taak sneller of beter kan, in taakvorm, niet in afdelingen. 'De wekelijkse nieuwsbrief in twintig minuten in plaats van twee uur' kun je inschatten, plannen en meten. 'AI voor marketing' niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agenda` | 560 | van below |
| 90 | enter | `taken` | 560 | van below |
| 180 | enter | `kansen` | 560 | van below |
| 0 | focus | `camera` | 900 | op agenda, taken, kansen |

**Tekstalternatief:** Een kansenkaart begint met je werkweek. Verschijnt: Agenda, Ruwe takenlijst, Tien kansen.

### 2. Stap 1: loop je week door, per dag

**Soort:** Techniek · **duur tijdlijn:** 2052 ms · **wat verandert:** Agenda → Ruwe takenlijst

**Uitleg**

Open je agenda van de afgelopen twee weken. Schrijf per dag op wat meer dan een kwartier kostte en wat je vaker doet. Niet alleen de afspraken: ook wat ertussen gebeurde. Schrijf alles op, ook wat je niet geschikt vindt voor AI. Filteren komt later.
Vraag het ook aan één collega. De grootste tijdvreters zitten vaak bij degene die er het minst over klaagt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, taken, kansen |
| 120 | draw | `agenda>taken` | 552 |  |
| 672 | travel | `agenda>taken` | 1300 | 1× data |
| 2052 | state | `taken` | 0 | ok |

**Tekstalternatief:** Stap 1: loop je week door, per dag. Een pakketje data reist van Agenda naar Ruwe takenlijst. Ruwe takenlijst wordt gelukt.

### 3. Stap 2: herschrijf in de vaste vorm

**Soort:** Techniek · **duur tijdlijn:** 2240 ms · **wat verandert:** Vaste vorm, Ruwe takenlijst → Vaste vorm

**Uitleg**

Schrijf elke taak die vaker dan maandelijks voorkomt als: [taak] in [tijd met AI] in plaats van [tijd nu], [hoe vaak]. De tijd met AI is een schatting; schrijf toch een getal op. Zonder taak, tijdwinst en frequentie kun je in de volgende les niets scoren.
Lukt het niet om een idee in deze vorm te krijgen? Dan is het waarschijnlijk een afdeling of een wens, geen taak. Splits het op of streep het door.

> **Zo ziet een kans eruit.** Het gespreksverslag na een klantafspraak in tien minuten in plaats van een half uur, drie keer per week.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vorm` | 560 | van below |
| 0 | focus | `camera` | 900 | op agenda, taken, kansen, vorm |
| 308 | draw | `taken>vorm` | 552 |  |
| 860 | travel | `taken>vorm` | 1300 | 1× data |
| 2240 | state | `vorm` | 0 | ok |

**Tekstalternatief:** Stap 2: herschrijf in de vaste vorm. Verschijnt: Vaste vorm. Een pakketje data reist van Ruwe takenlijst naar Vaste vorm. Vaste vorm wordt gelukt.

### 4. Stap 3: toets aan drie filters

**Soort:** Techniek · **duur tijdlijn:** 3050 ms · **wat verandert:** Drie filters, Niet-lijst, Vaste vorm → Drie filters, Niet-lijst · Drie filters

**Uitleg**

Patroon of feit? Vorm, toon, structuur, indelen, samenvatten blijft staan. Opzoeken, berekenen of beslissen gaat eruit, of wordt herschreven tot de patroonkant ervan. Is er materiaal? Zo nee, dan is dat de eerste stap, geen reden om te schrappen. Kan ik het in een minuut controleren? Nee? Dan eruit.
Toets daarna tegen je niet-lijst: beslissingen over mensen, exacte cijfers, situaties waar vertrouwen het product is. Wat daar op staat, komt niet op de kansenkaart.

> **Minder dan zeven over?.** Dan heb je bij stap 1 te snel gewerkt. Kijk naar de taken ná een afspraak (vastleggen, opvolgen, doorgeven) en vóór een afspraak (voorbereiden, opzoeken, concepten).

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `filters` | 560 | van below |
| 90 | enter | `nietlijst` | 560 | van below |
| 0 | focus | `camera` | 900 | op agenda, taken, kansen, vorm, filters, nietlijst |
| 398 | draw | `vorm>filters` | 552 |  |
| 950 | travel | `vorm>filters` | 1300 | 1× data |
| 2330 | draw | `nietlijst>filters` | 600 |  |
| 3050 | state | `filters` | 0 | busy |
| 3050 | state | `nietlijst` | 0 | ok |

**Tekstalternatief:** Stap 3: toets aan drie filters. Verschijnt: Drie filters, Niet-lijst. Een pakketje data reist van Vaste vorm naar Drie filters. Niet-lijst hoort bij Drie filters. Drie filters wordt bezig. Niet-lijst wordt gelukt.

### 5. Stap 4: vul aan tot tien

**Soort:** Techniek · **duur tijdlijn:** 4220 ms · **wat verandert:** Sparringpartner, Drie filters → Tien kansen, Sparringpartner → Tien kansen

**Uitleg**

Loop de functies langs: marketing, sales, service, operations, administratie, research, content, kenniswerk. Zoek per functie één terugkerende taak die je nog niet hebt genoemd. De drie taken uit de les over je standaardtool horen er zeker bij.
Je mag je assistent als sparringpartner gebruiken. Hij kent je werkweek niet, dus hij kan alleen suggesties doen op basis van wat jij beschrijft. Jij beslist wat erop komt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op agenda, taken, kansen, vorm, filters, nietlijst, assistent |
| 308 | draw | `filters>kansen` | 600 |  |
| 908 | travel | `filters>kansen` | 1300 | 1× data |
| 2288 | draw | `assistent>kansen` | 552 |  |
| 2840 | travel | `assistent>kansen` | 1300 | 1× response |
| 4220 | state | `filters` | 0 | ok |
| 4220 | state | `kansen` | 0 | ok |

**Tekstalternatief:** Stap 4: vul aan tot tien. Verschijnt: Sparringpartner. Een pakketje data reist van Drie filters naar Tien kansen. Een antwoord reist van Sparringpartner naar Tien kansen. Drie filters wordt gelukt. Tien kansen wordt gelukt.

### 6. Stap 5: lees de lijst als een buitenstaander

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Lees je tien kansen alsof een collega ze aan je voorlegt. Kun je zien wat de taak is, hoeveel het scheelt en hoe vaak? Zou je kunnen uitleggen hoe je controleert of het goed ging? Staat er nergens een afdeling, een wens of een tool in plaats van een taak? Herschrijf wat niet door die toets komt en nummer de kansen van 1 tot 10.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, taken, kansen, vorm, filters, nietlijst, assistent |
| 120 | highlight | `kansen` | 260 | aan |
| 120 | state | `kansen` | 0 | ok |
| 1020 | highlight | `kansen` | 260 | uit |

**Tekstalternatief:** Stap 5: lees de lijst als een buitenstaander. Tien kansen wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Welke van deze drie hoort op je lijst van tien kansen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, taken, kansen, vorm, filters, nietlijst, assistent |

**Keuze:** Welke is een kans?

- **Inkomende mail sorteren op urgentie in vijf minuten in plaats van twintig, elke ochtend** ✓ — Een taak met een tijdwinst en een frequentie, een patroon, en in een minuut te controleren. Dit kun je inschatten, plannen en meten. *(speelt 3 gebeurtenissen)*
- **AI voor marketing** ✗ — Een afdeling of een wens, geen taak. Zonder taak, tijdwinst en frequentie kun je niets scoren. Splits het op of streep het door. *(speelt 2 gebeurtenissen)*
- **De btw berekenen** ✗ — Berekenen is een feit, geen patroon, en exacte cijfers staan op je niet-lijst. Wel: de toelichting bij de btw-afwijking schrijven. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Agenda, Ruwe takenlijst, Tien kansen, Vaste vorm, Drie filters, Niet-lijst, Sparringpartner.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Agenda → Ruwe takenlijst, Ruwe takenlijst → Vaste vorm, Vaste vorm → Drie filters, Niet-lijst · Drie filters, Drie filters → Tien kansen, Sparringpartner → Tien kansen

**Uitleg**

Een kans is een taak met een tijdwinst en een frequentie. Alles wat die vorm niet haalt, is nog geen kans. Zoek in je agenda, niet in je hoofd. De grootste kansen zitten in het werk zonder agendablok. Drie filters: patroon, materiaal, controle in een minuut. De niet-lijst gaat vóór alles. Je assistent kan aanvullen op basis van jouw beschrijving; jij beslist wat op de kaart komt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, taken, kansen, vorm, filters, nietlijst, assistent |
| 120 | travel | `agenda>taken` | 1300 | 1× request |
| 380 | travel | `taken>vorm` | 1300 | 1× request |
| 640 | travel | `vorm>filters` | 1300 | 1× request |
| 900 | travel | `filters>kansen` | 1300 | 1× request |
| 1160 | travel | `assistent>kansen` | 1300 | 1× request |
| 1420 | state | `agenda` | 0 | idle |
| 1420 | state | `taken` | 0 | ok |
| 1420 | state | `vorm` | 0 | ok |
| 1420 | state | `filters` | 0 | ok |
| 1420 | state | `nietlijst` | 0 | ok |
| 1420 | state | `kansen` | 0 | ok |
| 1420 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Agenda naar Ruwe takenlijst. Een vraag reist van Ruwe takenlijst naar Vaste vorm. Een vraag reist van Vaste vorm naar Drie filters. Niet-lijst hoort bij Drie filters. Een vraag reist van Drie filters naar Tien kansen. Een vraag reist van Sparringpartner naar Tien kansen. Agenda wordt rustig. Ruwe takenlijst wordt gelukt. Vaste vorm wordt gelukt. Drie filters wordt gelukt. Niet-lijst wordt gelukt. Tien kansen wordt gelukt. Sparringpartner wordt rustig.
