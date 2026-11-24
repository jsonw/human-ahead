# Storyboard — Van één interview naar tien stukken

Scène `interview-naar-tien-stukken` · versie 1 · les: ai-content/van-een-expertinterview-naar-tien-stukken · AI Content Engine · module "Hergebruik"

Gegenereerd uit `src/content/scenes/interview-naar-tien-stukken.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe één interview van twintig minuten tien contentstukken wordt.
- Waarom de inzichtenlijst waardevoller is dan de tien stukken zelf.
- Waar het origineel bewaakt wordt, zodat er niet tien keer niets uitkomt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `opname` | Transcript | Opname + transcript | het origineel | (-8.16, 2.14) | — |
| `model` | AI-assistent | AI-assistent |  | (-4.72, -1.29) | — |
| `inzichten` | Fragmenten | Inzichtenlijst | letterlijk, met tijdstempel | (-1.29, -4.72) | — |
| `artikel` | Artikel | Kernstuk | stuk één | (2.14, -8.16) | — |
| `afgeleiden` | Documenten | Afgeleiden | post, nieuwsbrief, FAQ, onepager | (6.44, -0.42) | — |
| `clips` | Video | Fragmenten | drie clips, twee quotes | (3.01, 3.01) | — |
| `spreker` | Expert | De spreker | leest mee | (-0.42, 6.44) | — |

## Verbindingen

`opname` → `model` · `model` → `inzichten` · `inzichten` → `model` · `model` → `artikel` · `inzichten` → `afgeleiden` · `inzichten` → `clips` · `clips` → `spreker` · `spreker` → `clips`

## Stappen

### 1. Hergebruik vermenigvuldigt wat erin zit

**Soort:** Idee · **duur tijdlijn:** 1558 ms · **wat verandert:** Opname + transcript, AI-assistent

**Uitleg**

Stop er een echt gesprek in met eigen kennis, eigen cijfers en eigen fouten, dan komen er tien stukken uit die niemand anders had kunnen maken. Stop er een gegenereerd artikel in, dan krijg je tien keer het gemiddelde. Alles stroomt van het transcript naar beneden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `opname` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, model |
| 398 | highlight | `opname` | 260 | aan |
| 1298 | highlight | `opname` | 260 | uit |

**Tekstalternatief:** Hergebruik vermenigvuldigt wat erin zit. Verschijnt: Opname + transcript, AI-assistent.

### 2. Stap 1: de inzichtenlijst

**Soort:** Techniek · **duur tijdlijn:** 6514 ms · **wat verandert:** Inzichtenlijst, Opname + transcript → AI-assistent, AI-assistent → Inzichtenlijst

**Uitleg**

De eerste opdracht is niet "schrijf een artikel" maar: haal eruit wat er echt gezegd is. Inzichten, concrete cijfers en situaties, gestelde vragen en citeerbare zinnen, alles met tijdstempel, niets uit algemene kennis. Lees de lijst met het transcript ernaast: elke samenvatting in andere woorden dan de spreker zet je terug.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inzichten` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, model, inzichten |
| 308 | draw | `opname>model` | 571 |  |
| 879 | travel | `opname>model` | 2454 | 1× data |
| 3413 | draw | `model>inzichten` | 571 |  |
| 3984 | travel | `model>inzichten` | 2450 | 1× response |
| 6514 | state | `inzichten` | 0 | ok |

**Tekstalternatief:** Stap 1: de inzichtenlijst. Verschijnt: Inzichtenlijst. Een pakketje data reist van Opname + transcript naar AI-assistent. Een antwoord reist van AI-assistent naar Inzichtenlijst. Inzichtenlijst wordt gelukt.

### 3. Stap 2: het kernstuk

**Soort:** Techniek · **duur tijdlijn:** 9115 ms · **wat verandert:** Kernstuk, Inzichtenlijst → AI-assistent, AI-assistent → Kernstuk

**Uitleg**

De werkwijze uit module 2 met de inzichtenlijst als materiaal: zes vragen, outline, één kop geschrapt zonder eigen materiaal, concept in het stemprofiel. In de redactie gaan twee bedachte overgangszinnen eruit en komt een afgezwakt standpunt terug. De drie cijfers worden gecontroleerd tegen het transcript.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `artikel` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, model, inzichten, artikel |
| 308 | draw | `inzichten>model` | 571 |  |
| 879 | travel | `inzichten>model` | 2450 | 1× data |
| 3409 | draw | `model>artikel` | 722 |  |
| 4131 | travel | `model>artikel` | 4904 | 1× response |
| 9115 | state | `artikel` | 0 | ok |

**Tekstalternatief:** Stap 2: het kernstuk. Verschijnt: Kernstuk. Een pakketje data reist van Inzichtenlijst naar AI-assistent. Een antwoord reist van AI-assistent naar Kernstuk. Kernstuk wordt gelukt.

### 4. Stap 3 tot 6: afgeleiden en fragmenten

**Soort:** Techniek · **duur tijdlijn:** 10520 ms · **wat verandert:** Afgeleiden, Fragmenten, Inzichtenlijst → Afgeleiden, Inzichtenlijst → Fragmenten

**Uitleg**

Elke afgeleide krijgt één aangewezen invalshoek en eigen zes vragen: de post alleen over inzicht vier, de nieuwsbrief over waarom dit nu speelt. De FAQ beantwoordt alleen wat in het transcript staat. Drie clips gekozen op wat klanten raakt, niet op wat het meest afgerond klinkt. Twee quotes, letterlijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `afgeleiden` | 560 | van below |
| 90 | enter | `clips` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, model, inzichten, artikel, afgeleiden, clips |
| 398 | draw | `inzichten>afgeleiden` | 685 |  |
| 1083 | travel | `inzichten>afgeleiden` | 4296 | 1× data |
| 5459 | draw | `inzichten>clips` | 685 |  |
| 6144 | travel | `inzichten>clips` | 4296 | 1× data |
| 10520 | state | `afgeleiden` | 0 | ok |
| 10520 | state | `clips` | 0 | ok |

**Tekstalternatief:** Stap 3 tot 6: afgeleiden en fragmenten. Verschijnt: Afgeleiden, Fragmenten. Een pakketje data reist van Inzichtenlijst naar Afgeleiden. Een pakketje data reist van Inzichtenlijst naar Fragmenten. Afgeleiden wordt gelukt. Fragmenten wordt gelukt.

### 5. De spreker leest mee

**Soort:** Voorbeeld · **duur tijdlijn:** 6510 ms · **wat verandert:** De spreker, Fragmenten → De spreker, De spreker → Fragmenten

**Uitleg**

Alles wat als citaat of in de naam van de eigenaar naar buiten gaat, leest hij vooraf. Een interview is spreektaal en een citaat wordt geschreven tekst. Vijf minuten, en niemand herkent zich niet in zijn eigen woorden. Als een citaat herschreven moet worden om te werken, is het geen citaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `spreker` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, model, inzichten, artikel, afgeleiden, clips, spreker |
| 308 | draw | `clips>spreker` | 571 |  |
| 879 | travel | `clips>spreker` | 2450 | 1× response |
| 3409 | draw | `spreker>clips` | 571 |  |
| 3980 | travel | `spreker>clips` | 2450 | 1× ok |
| 6510 | state | `spreker` | 0 | ok |

**Tekstalternatief:** De spreker leest mee. Verschijnt: De spreker. Een antwoord reist van Fragmenten naar De spreker. Een bevestiging reist van De spreker naar Fragmenten. De spreker wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het model schrijft: "de eigenaar benadrukt het belang van goede isolatie". Hij zei: "Zonder isolatie verkoop ik je een dure kachel." Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opname, model, inzichten, artikel, afgeleiden, clips, spreker |

**Keuze:** Wat komt in de inzichtenlijst?

- **De letterlijke zin terugzetten** ✓ — De letterlijke zin is het origineel; de samenvatting is het gemiddelde. Alles wat daarna komt, erft wat hier staat. *(speelt 3 gebeurtenissen)*
- **Laten staan, het betekent hetzelfde** ✗ — Het betekent niet hetzelfde. De samenvatting had elke concurrent kunnen schrijven; de zin kon alleen hij zeggen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Opname + transcript, AI-assistent, Inzichtenlijst, Kernstuk, Afgeleiden, Fragmenten, De spreker.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5804 ms · **wat verandert:** Opname + transcript → AI-assistent, AI-assistent → Inzichtenlijst, Inzichtenlijst → AI-assistent, AI-assistent → Kernstuk, Inzichtenlijst → Afgeleiden, Inzichtenlijst → Fragmenten, Fragmenten → De spreker, De spreker → Fragmenten

**Uitleg**

Een echt gesprek levert tien originele stukken, een gegenereerd artikel tien keer niets. De inzichtenlijst met letterlijke zinnen is de bron voor alles en het waardevolste document van de sessie. Elke afgeleide één invalshoek, citaten letterlijk, de spreker leest mee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opname, model, inzichten, artikel, afgeleiden, clips, spreker |
| 120 | travel | `opname>model` | 2454 | 1× request |
| 380 | travel | `model>inzichten` | 2450 | 1× request |
| 640 | travel | `inzichten>model` | 2450 | 1× request |
| 900 | travel | `model>artikel` | 4904 | 1× request |
| 1160 | travel | `inzichten>afgeleiden` | 4296 | 1× request |
| 1420 | travel | `inzichten>clips` | 4296 | 1× request |
| 1680 | travel | `clips>spreker` | 2450 | 1× request |
| 1940 | travel | `spreker>clips` | 2450 | 1× request |
| 2200 | state | `inzichten` | 0 | ok |
| 2200 | state | `artikel` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Opname + transcript naar AI-assistent. Een vraag reist van AI-assistent naar Inzichtenlijst. Een vraag reist van Inzichtenlijst naar AI-assistent. Een vraag reist van AI-assistent naar Kernstuk. Een vraag reist van Inzichtenlijst naar Afgeleiden. Een vraag reist van Inzichtenlijst naar Fragmenten. Een vraag reist van Fragmenten naar De spreker. Een vraag reist van De spreker naar Fragmenten. Inzichtenlijst wordt gelukt. Kernstuk wordt gelukt.
