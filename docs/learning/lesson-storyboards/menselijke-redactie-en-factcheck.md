# Storyboard — Menselijke redactie en factcheck

Scène `menselijke-redactie-en-factcheck` · versie 1 · les: ai-content/menselijke-redactie-en-factcheck · AI Content Engine · module "Schrijven met AI"

Gegenereerd uit `src/content/scenes/menselijke-redactie-en-factcheck.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier dingen die een concept van jou maken en die geen model kan toevoegen.
- Hoe een redactiepas eruitziet die minder dan een kwartier kost.
- Waarom factcheck bij AI-content geen extra stap is maar de stap.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `concept` | Antwoord | AI-concept | netjes, en het gemiddelde | (-12.23, 3.2) | — |
| `jij` | Ondernemer | Jij | ervaring, voorbeeld, mening | (-7.09, -1.94) | — |
| `stuk` | Artikel | Jouw stuk | jouw naam erboven | (-1.94, -7.09) | — |
| `controle` | Test | Controle | bronnen, cijfers, citaten | (3.2, -12.23) | — |
| `bron` | Document | Bron | zelf geopend | (9.66, -0.63) | — |
| `stemprofiel` | Document | Stemprofiel | terugkerende correcties | (4.51, 4.51) | — |
| `verzonnen` | Waarschuwing | Verzonnen cijfer | Mira: '60% van de managers' | (-0.63, 9.66) | — |

## Verbindingen

`concept` → `jij` · `jij` → `stuk` · `concept` → `verzonnen` · `stuk` → `controle` · `controle` → `bron` · `jij` → `stemprofiel`

## Stappen

### 1. Een concept dat niets fout doet

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** AI-concept, Jouw stuk

**Uitleg**

Een AI-concept is zelden slecht. Het is correct gespeld, logisch opgebouwd en in redelijk Nederlands. Daarom is de verleiding groot om het na een snelle blik te publiceren.
Maar een concept dat niets fout doet, doet ook niets goed. Het heeft geen voorbeeld dat alleen jij kent, geen oordeel waar iemand het mee oneens kan zijn, en het bevat met enige regelmaat een detail dat niet bestaat. Zonder redactie publiceer je het gemiddelde met jouw naam erboven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 560 | van below |
| 90 | enter | `stuk` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, stuk |
| 398 | state | `concept` | 0 | ok |
| 398 | state | `stuk` | 0 | warn |

**Tekstalternatief:** Een concept dat niets fout doet. Verschijnt: AI-concept, Jouw stuk. AI-concept wordt gelukt. Jouw stuk wordt een waarschuwing.

### 2. Ervaring, voorbeelden, mening

**Soort:** Techniek · **duur tijdlijn:** 5284 ms · **wat verandert:** Jij, AI-concept → Jij, Jij → Jouw stuk

**Uitleg**

Je voegt vier dingen toe, in deze volgorde: de eerste drie maken het stuk beter, de vierde voorkomt dat het je schaadt.
Ervaring: overal waar het concept iets algemeens zegt, vraag je jezelf wat jij hier hebt zien gebeuren. Voorbeelden: vervang een bedacht voorbeeld door één echte situatie, geanonimiseerd. Mening: een model schrijft "het hangt ervan af"; jij mag zeggen waar het van afhangt en wat jij zou doen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, stuk, jij |
| 308 | highlight | `jij` | 260 | aan |
| 308 | draw | `concept>jij` | 528 |  |
| 836 | travel | `concept>jij` | 1300 | 1× response |
| 2216 | draw | `jij>stuk` | 528 |  |
| 2744 | travel | `jij>stuk` | 1300 | 1× request |
| 4124 | state | `jij` | 0 | ok |
| 4124 | state | `stuk` | 0 | busy |
| 5024 | highlight | `jij` | 260 | uit |

**Tekstalternatief:** Ervaring, voorbeelden, mening. Verschijnt: Jij. Een antwoord reist van AI-concept naar Jij. Een vraag reist van Jij naar Jouw stuk. Jij wordt gelukt. Jouw stuk wordt bezig.

### 3. Controle: alles buiten je materiaal is verdacht

**Soort:** Probleem · **duur tijdlijn:** 5096 ms · **wat verandert:** Verzonnen cijfer, Controle, Bron, AI-concept · Verzonnen cijfer, Jouw stuk → Controle, Controle → Bron

**Uitleg**

Alles wat het model heeft toegevoegd dat niet uit je materiaal kwam, is verdacht. Er zijn vijf plekken waar een model voorspelbaar verzint: bronnen, precieze cijfers, wetsartikelen, citaten en lokale details. Loop ze één voor één na.
Geen vindbare bron: eruit. Ook als het goed klinkt. Vooral als het goed klinkt.

> **De overtuigende statistiek.** Het concept bevat een cijfer over jouw branche dat precies past bij je betoog. Dat is het gevaarlijkste moment van de redactie. Zoek de bron. Vind je hem niet binnen twee minuten, dan gaat het cijfer eruit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `verzonnen` | 560 | van below |
| 90 | enter | `controle` | 560 | van below |
| 180 | enter | `bron` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, stuk, jij, verzonnen, controle, bron |
| 488 | draw | `concept>verzonnen` | 600 |  |
| 1208 | draw | `stuk>controle` | 528 |  |
| 1736 | travel | `stuk>controle` | 1300 | 1× data |
| 3116 | draw | `controle>bron` | 600 |  |
| 3716 | travel | `controle>bron` | 1300 | 1× request |
| 5096 | state | `verzonnen` | 0 | error |
| 5096 | state | `controle` | 0 | busy |

**Tekstalternatief:** Controle: alles buiten je materiaal is verdacht. Verschijnt: Verzonnen cijfer, Controle, Bron. AI-concept hoort bij Verzonnen cijfer. Een pakketje data reist van Jouw stuk naar Controle. Een vraag reist van Controle naar Bron. Verzonnen cijfer wordt een fout. Controle wordt bezig.

### 4. Een redactiepas in drie rondes

**Soort:** Techniek · **duur tijdlijn:** 6428 ms · **wat verandert:** Stemprofiel, AI-concept → Jij, Jij → Jouw stuk, Jouw stuk → Controle, Jij → Stemprofiel

**Uitleg**

Lees het concept drie keer, elke keer met één vraag. Ronde 1, de lezer: staat de kern in de eerste alinea? Ronde 2, jij: waar staat iets algemeens dat jij concreet kunt maken? Ronde 3, de controle: elk cijfer, elke naam, elke bron. Opzoeken of schrappen.
Noteer tijdens ronde 2 wat je steeds opnieuw aanpast. Komt dezelfde correctie twee keer voor, dan hoort hij niet in de tekst maar in je stemprofiel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `stemprofiel` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, stuk, jij, verzonnen, controle, bron, stemprofiel |
| 308 | travel | `concept>jij` | 1300 | 1× response |
| 1688 | travel | `jij>stuk` | 1300 | 1× request |
| 3068 | travel | `stuk>controle` | 1300 | 1× data |
| 4448 | draw | `jij>stemprofiel` | 600 |  |
| 5048 | travel | `jij>stemprofiel` | 1300 | 1× data |
| 6428 | state | `controle` | 0 | ok |
| 6428 | state | `stemprofiel` | 0 | ok |
| 6428 | state | `stuk` | 0 | ok |

**Tekstalternatief:** Een redactiepas in drie rondes. Verschijnt: Stemprofiel. Een antwoord reist van AI-concept naar Jij. Een vraag reist van Jij naar Jouw stuk. Een pakketje data reist van Jouw stuk naar Controle. Een pakketje data reist van Jij naar Stemprofiel. Controle wordt gelukt. Stemprofiel wordt gelukt. Jouw stuk wordt gelukt.

### 5. Mira: drie rondes op één concept

**Soort:** Voorbeeld · **duur tijdlijn:** 2660 ms · **wat verandert:** Controle → Bron

**Uitleg**

Mira laat een concept maken over waarom een eerste leidinggevende rol zwaarder voelt dan hij is. Ronde 1: de kern staat pas in alinea vier; ze zet hem bovenaan. Ronde 2: ze vervangt de inleiding door de situatie van een cliënt die na drie maanden dacht dat ze ongeschikt was.
Ronde 3: het cijfer. Ze zoekt vijf minuten en vindt geen onderzoek dat dit zegt. Het cijfer gaat eruit; de zin wordt "bijna iedereen die ik begeleid herkent dit". Dat is waar, controleerbaar en van haar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concept, stuk, jij, verzonnen, controle, bron, stemprofiel |
| 120 | highlight | `stuk` | 260 | aan |
| 120 | travel | `controle>bron` | 1300 | 1× request |
| 1500 | state | `bron` | 0 | error |
| 1500 | state | `stuk` | 0 | ok |
| 1500 | state | `jij` | 0 | ok |
| 1500 | state | `verzonnen` | 0 | waiting |
| 2400 | highlight | `stuk` | 260 | uit |

**Tekstalternatief:** Mira: drie rondes op één concept. Een vraag reist van Controle naar Bron. Bron wordt een fout. Jouw stuk wordt gelukt. Jij wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het concept bevat een treffend cijfer zonder bron. Wat zijn je opties?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concept, stuk, jij, verzonnen, controle, bron, stemprofiel |

**Keuze:** Een cijfer zonder bron. Wat doe je?

- **De bron zoeken en vermelden, of het cijfer schrappen** ✓ — Vind je de bron niet binnen twee minuten, dan gaat het cijfer eruit. Ook als het goed klinkt. Vooral als het goed klinkt. *(speelt 6 gebeurtenissen)*
- **"Ongeveer" ervoor zetten, dan klopt het altijd** ✗ — "Ongeveer" ervoor zetten maakt een verzonnen cijfer niet minder verzonnen. Jouw naam staat erboven. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI-concept, Jouw stuk, Jij, Verzonnen cijfer, Controle, Bron, Stemprofiel.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** AI-concept → Jij, Jij → Jouw stuk, Jouw stuk → Controle, Controle → Bron, Jij → Stemprofiel

**Uitleg**

Jij voegt vier dingen toe die geen model heeft: ervaring, voorbeelden, mening en controle. Lees in drie rondes met één vraag per ronde: de lezer, jij, de controle. Alles wat het model heeft toegevoegd buiten je materiaal is verdacht; loop de vijf plekken na en schrap wat je niet kunt vinden. Terugkerende correcties horen in het stemprofiel, niet in de tekst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concept, stuk, jij, verzonnen, controle, bron, stemprofiel |
| 120 | travel | `concept>jij` | 1300 | 1× request |
| 380 | travel | `jij>stuk` | 1300 | 1× request |
| 640 | travel | `stuk>controle` | 1300 | 1× request |
| 900 | travel | `controle>bron` | 1300 | 1× request |
| 1160 | travel | `jij>stemprofiel` | 1300 | 1× request |
| 1420 | state | `concept` | 0 | idle |
| 1420 | state | `jij` | 0 | ok |
| 1420 | state | `stuk` | 0 | ok |
| 1420 | state | `controle` | 0 | ok |
| 1420 | state | `bron` | 0 | ok |
| 1420 | state | `stemprofiel` | 0 | ok |
| 1420 | state | `verzonnen` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van AI-concept naar Jij. Een vraag reist van Jij naar Jouw stuk. Een vraag reist van Jouw stuk naar Controle. Een vraag reist van Controle naar Bron. Een vraag reist van Jij naar Stemprofiel. AI-concept wordt rustig. Jij wordt gelukt. Jouw stuk wordt gelukt. Controle wordt gelukt. Bron wordt gelukt. Stemprofiel wordt gelukt.
