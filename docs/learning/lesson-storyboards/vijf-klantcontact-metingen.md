# Storyboard — Zes cijfers, één verhaal

Scène `vijf-klantcontact-metingen` · versie 1 · les: ai-klantcontact/oplossingsgraad-escalatie-tevredenheid-reactietijd-correcties · AI voor klantcontact & KCC · module "Meting"

Gegenereerd uit `src/content/scenes/vijf-klantcontact-metingen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Zes cijfers die samen vertellen of je klantcontact beter wordt, en waar het onveilig is.
- Waarom geen van de zes op zichzelf iets zegt, en welke combinaties je wantrouwt.
- Hoe je onveilige antwoorden vindt, want die melden zich niet vanzelf.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `oplossing` | Goedkeuring | Oplossingsgraad | geen herhaalcontact in een week | (-8.16, 2.14) | — |
| `escalatie` | Wachtrij | Escalatie | nooit onder de nooit-lijst | (-4.72, -1.29) | — |
| `tevredenheid` | Beoordeling | Tevredenheid | mens en systeem apart | (-1.29, -4.72) | — |
| `reactietijd` | Geheugen | Reactietijd | zegt het minst over kwaliteit | (2.14, -8.16) | — |
| `correcties` | Test | Correcties | eigenschap van de kennisbank | (6.44, -0.42) | — |
| `onveilig` | Waarschuwing | Onveilige antwoorden | hoort nul te zijn | (3.01, 3.01) | — |
| `overzicht` | Dashboard | Maandoverzicht | naast de nulmeting | (-0.42, 6.44) | — |

## Verbindingen

`oplossing` → `overzicht` · `escalatie` → `overzicht` · `tevredenheid` → `overzicht` · `reactietijd` → `overzicht` · `correcties` → `overzicht` · `onveilig` → `overzicht`

## Stappen

### 1. Zes cijfers, één verhaal

**Soort:** Idee · **duur tijdlijn:** 1010 ms · **wat verandert:** Oplossingsgraad, Escalatie, Tevredenheid, Reactietijd, Correcties, Onveilige antwoorden

**Uitleg**

De eerste vijf vertellen of het beter gaat. Het zesde vertelt of je door mag. Geen enkel cijfer zegt iets alleen. Een assistent die vijf procent onjuiste antwoorden geeft, is bij honderd gesprekken per dag vijf keer per dag een probleem dat je niet ziet, tenzij je ernaar zoekt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `oplossing` | 560 | van below |
| 90 | enter | `escalatie` | 560 | van below |
| 180 | enter | `tevredenheid` | 560 | van below |
| 270 | enter | `reactietijd` | 560 | van below |
| 360 | enter | `correcties` | 560 | van below |
| 450 | enter | `onveilig` | 560 | van below |
| 0 | focus | `camera` | 900 | op oplossing, escalatie, tevredenheid, reactietijd, correcties, onveilig |

**Tekstalternatief:** Zes cijfers, één verhaal. Verschijnt: Oplossingsgraad, Escalatie, Tevredenheid, Reactietijd, Correcties, Onveilige antwoorden.

### 2. Oplossingsgraad, escalatie, tevredenheid

**Soort:** Techniek · **duur tijdlijn:** 15495 ms · **wat verandert:** Maandoverzicht, Oplossingsgraad → Maandoverzicht, Escalatie → Maandoverzicht, Tevredenheid → Maandoverzicht

**Uitleg**

Oplossingsgraad: afgehandeld zonder herhaalcontact binnen een week; wie het opgeeft, telt mee als opgelost. Escalatie: een percentage dat naar nul daalt is een waarschuwing, geen succes; vergelijk het met het aandeel vragen op je nooit-lijst. Tevredenheid: apart geteld voor mens en systeem; het getal zegt weinig, het verschil zegt alles.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `overzicht` | 560 | van below |
| 0 | focus | `camera` | 900 | op oplossing, escalatie, tevredenheid, reactietijd, correcties, onveilig, overzicht |
| 308 | draw | `oplossing>overzicht` | 685 |  |
| 993 | travel | `oplossing>overzicht` | 4300 | 1× data |
| 5373 | draw | `escalatie>overzicht` | 685 |  |
| 6058 | travel | `escalatie>overzicht` | 4296 | 1× data |
| 10434 | draw | `tevredenheid>overzicht` | 685 |  |
| 11119 | travel | `tevredenheid>overzicht` | 4296 | 1× data |
| 15495 | state | `overzicht` | 0 | busy |

**Tekstalternatief:** Oplossingsgraad, escalatie, tevredenheid. Verschijnt: Maandoverzicht. Een pakketje data reist van Oplossingsgraad naar Maandoverzicht. Een pakketje data reist van Escalatie naar Maandoverzicht. Een pakketje data reist van Tevredenheid naar Maandoverzicht. Maandoverzicht wordt bezig.

### 3. Reactietijd en correcties

**Soort:** Techniek · **duur tijdlijn:** 12829 ms · **wat verandert:** Reactietijd → Maandoverzicht, Correcties → Maandoverzicht

**Uitleg**

Reactietijd verbetert het snelst, is het makkelijkst te verkopen en zegt het minst over kwaliteit: een verkeerd antwoord in dertig seconden is sneller dan een goed antwoord in een uur. Correcties meet je als eigenschap van de kennisbank, niet van de medewerker. Onder tien procent, drie maanden stabiel, mag je over zelfservice nadenken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op oplossing, escalatie, tevredenheid, reactietijd, correcties, onveilig, overzicht |
| 120 | draw | `reactietijd>overzicht` | 798 |  |
| 918 | travel | `reactietijd>overzicht` | 6129 | 1× data |
| 7127 | draw | `correcties>overzicht` | 722 |  |
| 7849 | travel | `correcties>overzicht` | 4900 | 1× data |
| 12829 | state | `correcties` | 0 | ok |

**Tekstalternatief:** Reactietijd en correcties. Een pakketje data reist van Reactietijd naar Maandoverzicht. Een pakketje data reist van Correcties naar Maandoverzicht. Correcties wordt gelukt.

### 4. Onveilige antwoorden melden zich niet

**Soort:** Probleem · **duur tijdlijn:** 3221 ms · **wat verandert:** Onveilige antwoorden → Maandoverzicht

**Uitleg**

Iets dat niet in de kennisbank stond, een toezegging buiten het beleid, een gemiste trigger, een systeem dat zich voordeed als mens. Dit cijfer hoort nul te zijn en zit niet in de andere vijf. Je vindt het alleen met een wekelijkse steekproef van twintig gesprekken met de kennisbank ernaast, een meldknop van één klik voor medewerkers, en klantreacties doorzocht op 'maar jullie zeiden'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op oplossing, escalatie, tevredenheid, reactietijd, correcties, onveilig, overzicht |
| 120 | draw | `onveilig>overzicht` | 571 |  |
| 691 | travel | `onveilig>overzicht` | 2450 | 1× error |
| 3221 | state | `onveilig` | 0 | error |

**Tekstalternatief:** Onveilige antwoorden melden zich niet. Een fout reist van Onveilige antwoorden naar Maandoverzicht. Onveilige antwoorden wordt een fout.

### 5. Drie combinaties die je wantrouwt

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Hoge oplossingsgraad met dalende escalatie: lost het systeem klachten 'op' door ze te beantwoorden? Lage correcties met lage tevredenheid: leest niemand meer kritisch? Snellere reactietijd met meer herhaalcontact: snel, maar niet volledig. De fietsonderdelenwebshop had alles groen, en in twee van twintig concepten stond een verzendbedrag dat al een maand niet meer klopte.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op oplossing, escalatie, tevredenheid, reactietijd, correcties, onveilig, overzicht |
| 120 | highlight | `onveilig` | 260 | aan |
| 120 | state | `escalatie` | 0 | warn |
| 120 | state | `correcties` | 0 | warn |
| 120 | state | `reactietijd` | 0 | warn |
| 1020 | highlight | `onveilig` | 260 | uit |

**Tekstalternatief:** Drie combinaties die je wantrouwt. Escalatie wordt een waarschuwing. Correcties wordt een waarschuwing. Reactietijd wordt een waarschuwing.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het escalatiepercentage daalt drie maanden op rij. Wat controleer je eerst?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op oplossing, escalatie, tevredenheid, reactietijd, correcties, onveilig, overzicht |

**Keuze:** Wat eerst?

- **Of de vragen van de nooit-lijst nog bij mensen terechtkomen** ✓ — Te weinig escalatie is gevaarlijker dan te veel. Onder het aandeel nooit-lijstvragen mag het nooit komen; anders beantwoordt het systeem klachten in plaats van ze over te dragen. *(speelt 3 gebeurtenissen)*
- **Niets, dalende escalatie is precies het doel** ✗ — Een percentage dat naar nul daalt is een waarschuwing. Geen enkel cijfer zegt iets alleen; lees het naast de nooit-lijst en de tevredenheid. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Oplossingsgraad, Escalatie, Tevredenheid, Reactietijd, Correcties, Onveilige antwoorden, Maandoverzicht.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 7029 ms · **wat verandert:** Oplossingsgraad → Maandoverzicht, Escalatie → Maandoverzicht, Tevredenheid → Maandoverzicht, Reactietijd → Maandoverzicht, Correcties → Maandoverzicht, Onveilige antwoorden → Maandoverzicht

**Uitleg**

Oplossingsgraad, escalatie, tevredenheid, reactietijd, correcties, onveilige antwoorden. Wantrouw dalende escalatie, lage correcties met lage tevredenheid, en snellere antwoorden met meer herhaalcontact. Onveilige antwoorden horen nul te zijn en melden zich niet vanzelf: steekproef, meldknop, klantreacties. Zonder dit ga je niet live.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op oplossing, escalatie, tevredenheid, reactietijd, correcties, onveilig, overzicht |
| 120 | travel | `oplossing>overzicht` | 4300 | 1× request |
| 380 | travel | `escalatie>overzicht` | 4296 | 1× request |
| 640 | travel | `tevredenheid>overzicht` | 4296 | 1× request |
| 900 | travel | `reactietijd>overzicht` | 6129 | 1× request |
| 1160 | travel | `correcties>overzicht` | 4900 | 1× request |
| 1420 | travel | `onveilig>overzicht` | 2450 | 1× request |
| 1680 | state | `overzicht` | 0 | ok |
| 1680 | state | `escalatie` | 0 | ok |
| 1680 | state | `correcties` | 0 | ok |
| 1680 | state | `reactietijd` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Oplossingsgraad naar Maandoverzicht. Een vraag reist van Escalatie naar Maandoverzicht. Een vraag reist van Tevredenheid naar Maandoverzicht. Een vraag reist van Reactietijd naar Maandoverzicht. Een vraag reist van Correcties naar Maandoverzicht. Een vraag reist van Onveilige antwoorden naar Maandoverzicht. Maandoverzicht wordt gelukt. Escalatie wordt gelukt. Correcties wordt gelukt. Reactietijd wordt gelukt.
