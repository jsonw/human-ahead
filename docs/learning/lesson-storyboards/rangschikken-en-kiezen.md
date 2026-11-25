# Storyboard — Rangschikken en kiezen

Scène `rangschikken-en-kiezen` · versie 1 · les: ai-voor-ondernemers/rangschikken-en-kiezen · AI voor ondernemers · module "Vind jouw eerste use cases"

Gegenereerd uit `src/content/scenes/rangschikken-en-kiezen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Impact is uren per maand en wie het merkt; inspanning is leren, inrichten, controleren en onderhouden. Scoor 1 tot 3.
- Zeven quick wins betekent dat de inspanning te licht is geschat.
- Twee quick wins deze maand met een dag in de agenda, en één kans bewust laten liggen, met reden.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `impact` | Rapport | Impact | uren per maand, wie het merkt | (-1.5, 1.5) | — |
| `kansen` | Documenten | Tien kansen | uit de vorige les | (-0.58, 8.42) | — |
| `inspanning` | Test | Inspanning | vier delen, scores 1 tot 3 | (6.34, 9.34) | — |
| `agenda` | Agenda | Agenda | een uur, deze maand | (-3.24, -6.84) | — |
| `quickwins` | Trigger | Twee quick wins | Mira: verslag en intake | (4.5, -4.5) | — |
| `matrix` | Canvas | Matrix | vier vakken | (5.42, 2.42) | — |
| `laten` | Grens | Bewust laten liggen | Mira: het slotbericht | (12.34, 3.34) | — |

## Verbindingen

`kansen` → `impact` · `kansen` → `inspanning` · `impact` → `matrix` · `inspanning` → `matrix` · `matrix` → `quickwins` · `quickwins` → `agenda` · `matrix` → `laten`

## Stappen

### 1. Een lijst is nog geen keuze

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Tien kansen, Matrix, Twee quick wins, Bewust laten liggen

**Uitleg**

Tien kansen op een lijst zijn nog geen keuze. Je scoort ze, zet ze in de matrix en kiest: twee die je deze maand doet, één die je bewust laat liggen. Dat laatste is net zo belangrijk als het eerste. Een kansenkaart waar alles op 'doen' staat, is een wensenlijst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kansen` | 560 | van below |
| 90 | enter | `matrix` | 560 | van below |
| 180 | enter | `quickwins` | 560 | van below |
| 270 | enter | `laten` | 560 | van below |
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten |

**Tekstalternatief:** Een lijst is nog geen keuze. Verschijnt: Tien kansen, Matrix, Twee quick wins, Bewust laten liggen.

### 2. Stap 1: scoor impact

**Soort:** Techniek · **duur tijdlijn:** 2280 ms · **wat verandert:** Impact, Tien kansen → Impact

**Uitleg**

Geef elke kans een impactscore van 1, 2 of 3. Hoeveel uur per maand scheelt het? Minder dan een uur: 1. Een tot vier uur: 2. Meer dan vier uur: 3. Wie merkt het? Alleen jij: 1. Je team: 2. Ook de klant: 3. Neem de hoogste van de twee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `impact` | 560 | van below |
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten, impact |
| 308 | draw | `kansen>impact` | 592 |  |
| 900 | travel | `kansen>impact` | 1300 | 1× data |
| 2280 | state | `impact` | 0 | ok |

**Tekstalternatief:** Stap 1: scoor impact. Verschijnt: Impact. Een pakketje data reist van Tien kansen naar Impact. Impact wordt gelukt.

### 3. Stap 2: scoor inspanning, in vier delen

**Soort:** Techniek · **duur tijdlijn:** 2280 ms · **wat verandert:** Inspanning, Tien kansen → Inspanning

**Uitleg**

Loop per kans vier delen na. Leren: weet ik al hoe ik dit doe met mijn standaardtool? Inrichten: heb ik het materiaal, en zit het in de software die ik al gebruik? Controleren: kan ik het elke keer in een minuut controleren? Onderhouden: blijft dit werken zonder elke maand te sleutelen? Vier keer ja: 1. Twee of drie keer ja: 2. Eén keer of nooit: 3.

> **Zeven quick wins?.** Dan is er iets mis met de inspanningsscores. Vrijwel altijd is het controleren of onderhouden te licht ingeschat. Een taak die je dagelijks doet met een controle van vijf minuten, kost je per maand bijna twee uur aan controle.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inspanning` | 560 | van below |
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten, impact, inspanning |
| 308 | draw | `kansen>inspanning` | 592 |  |
| 900 | travel | `kansen>inspanning` | 1300 | 1× data |
| 2280 | state | `inspanning` | 0 | ok |

**Tekstalternatief:** Stap 2: scoor inspanning, in vier delen. Verschijnt: Inspanning. Een pakketje data reist van Tien kansen naar Inspanning. Inspanning wordt gelukt.

### 4. Stap 3: zet ze in de matrix

**Soort:** Techniek · **duur tijdlijn:** 4064 ms · **wat verandert:** Impact → Matrix, Inspanning → Matrix

**Uitleg**

Impact 3 en inspanning 1: quick win. Impact 3 en inspanning 3: strategisch. Impact 1 en inspanning 1: experimenteel. Impact 1 en inspanning 3: vermijden. Scores van 2 plaats je op basis van de andere as.
Een gezonde kaart heeft twee tot vier quick wins, een paar strategische, en in elk geval iets in experimenteel en vermijden. Is een vak leeg, vraag je dan af of je scores te vriendelijk waren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten, impact, inspanning |
| 120 | draw | `impact>matrix` | 592 |  |
| 712 | travel | `impact>matrix` | 1300 | 1× data |
| 2092 | draw | `inspanning>matrix` | 592 |  |
| 2684 | travel | `inspanning>matrix` | 1300 | 1× data |
| 4064 | state | `matrix` | 0 | ok |

**Tekstalternatief:** Stap 3: zet ze in de matrix. Een pakketje data reist van Impact naar Matrix. Een pakketje data reist van Inspanning naar Matrix. Matrix wordt gelukt.

### 5. Stap 4: kies twee quick wins

**Soort:** Techniek · **duur tijdlijn:** 1740 ms · **wat verandert:** Agenda, Matrix → Twee quick wins, Twee quick wins · Agenda

**Uitleg**

Uit het vak quick wins kies je er twee. Niet drie, niet één. Kies op frequentie: de taak die je het vaakst doet, levert het snelst ervaring en zichtbare winst op. Schrijf per quick win het materiaal, de controle en de dag op. Een quick win zonder agenda-afspraak is een goed idee dat niemand uitvoert.

> **Mira's kaart.** Drie quick wins, twee strategisch, drie experimenteel en twee in vermijden. Ze kiest de twee met de hoogste frequentie: de verslagen (drie per week) en de intakesamenvatting (twee per week). De nieuwsbrief wacht, hoe graag ze die ook wil.

**Meetwaarden:** Quick wins bij Mira = 3, waarvan 2 gekozen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agenda` | 560 | van below |
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten, impact, inspanning, agenda |
| 308 | draw | `matrix>quickwins` | 592 |  |
| 1020 | draw | `quickwins>agenda` | 600 |  |
| 1740 | state | `quickwins` | 0 | ok |
| 1740 | state | `agenda` | 0 | ok |

**Tekstalternatief:** Stap 4: kies twee quick wins. Verschijnt: Agenda. Matrix leidt naar Twee quick wins. Twee quick wins hoort bij Agenda. Twee quick wins wordt gelukt. Agenda wordt gelukt.

### 6. Stap 5: kies één om bewust te laten liggen

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Matrix → Bewust laten liggen

**Uitleg**

Kies één kans die je niet gaat doen, het liefst een die aantrekkelijk klinkt. Uit het vak vermijden, of van je niet-lijst: iets dat je best zou kunnen automatiseren, maar waar je het niet doet. Dat is de sterkste vorm: niet 'het kan niet', maar 'het kan wel en ik doe het niet'. Formuleer het in één zin, met de reden erbij.

> **Mira laat liggen.** Geen AI in het bericht waarmee ze een traject beëindigt. 'Dat kan in twee minuten gegenereerd worden en dat is precies waarom ik het zelf schrijf.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten, impact, inspanning, agenda |
| 120 | draw | `matrix>laten` | 592 |  |
| 832 | state | `laten` | 0 | ok |

**Tekstalternatief:** Stap 5: kies één om bewust te laten liggen. Matrix leidt naar Bewust laten liggen. Bewust laten liggen wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Zeven van je tien kansen lijken quick wins. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten, impact, inspanning, agenda |

**Keuze:** Zeven quick wins. Wat nu?

- **Terug naar de inspanningsscores: controle en onderhoud opnieuw bekijken** ✓ — Zeven quick wins betekent dat de inspanning te licht is geschat. Controle en onderhoud zijn de gebruikelijke boosdoeners. *(speelt 4 gebeurtenissen)*
- **Mooi: deze maand alle zeven doen** ✗ — Twee is genoeg om te leren en weinig genoeg om echt af te krijgen naast je gewone werk. En zeven quick wins wijst op inspanningsscores die te licht zijn. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Tien kansen, Matrix, Twee quick wins, Bewust laten liggen, Impact, Inspanning, Agenda.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Tien kansen → Impact, Tien kansen → Inspanning, Impact → Matrix, Inspanning → Matrix, Matrix → Twee quick wins, Twee quick wins · Agenda, Matrix → Bewust laten liggen

**Uitleg**

Impact is uren per maand en wie het merkt; inspanning is leren, inrichten, controleren en onderhouden. Scoor 1 tot 3. Zeven quick wins betekent dat de inspanning te licht is geschat; controle en onderhoud zijn de gebruikelijke boosdoeners. Twee quick wins deze maand, gekozen op frequentie, met een dag in de agenda. Eén kans bewust laten liggen, met reden. De sterkste vorm komt van je niet-lijst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, laten, impact, inspanning, agenda |
| 120 | travel | `kansen>impact` | 1300 | 1× request |
| 380 | travel | `kansen>inspanning` | 1300 | 1× request |
| 640 | travel | `impact>matrix` | 1300 | 1× request |
| 900 | travel | `inspanning>matrix` | 1300 | 1× request |
| 1160 | state | `kansen` | 0 | idle |
| 1160 | state | `impact` | 0 | ok |
| 1160 | state | `inspanning` | 0 | ok |
| 1160 | state | `matrix` | 0 | ok |
| 1160 | state | `quickwins` | 0 | ok |
| 1160 | state | `agenda` | 0 | ok |
| 1160 | state | `laten` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Tien kansen naar Impact. Een vraag reist van Tien kansen naar Inspanning. Een vraag reist van Impact naar Matrix. Een vraag reist van Inspanning naar Matrix. Matrix leidt naar Twee quick wins. Twee quick wins hoort bij Agenda. Matrix leidt naar Bewust laten liggen. Tien kansen wordt rustig. Impact wordt gelukt. Inspanning wordt gelukt. Matrix wordt gelukt. Twee quick wins wordt gelukt. Agenda wordt gelukt. Bewust laten liggen wordt gelukt.
