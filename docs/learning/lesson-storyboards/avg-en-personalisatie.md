# Storyboard — AVG en personalisatie

Scène `avg-en-personalisatie` · versie 1 · les: ai-marketing/avg-en-personalisatie · AI Marketing · module "Personalisatie"

Gegenereerd uit `src/content/scenes/avg-en-personalisatie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Drie begrippen uit de AVG die bepalen wat je met klantgegevens mag doen: grondslag, doelbinding, dataminimalisatie.
- Hoe je je personalisatieregels daaraan toetst, in gewone taal.
- Wat er verandert als je AI-tools inzet op klantgegevens, en waar je de verantwoordelijkheid houdt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `regel` | Trigger | Regel | wie een berekening aanvroeg, krijgt mail 2 | (-15.4, 2.52) | — |
| `grondslag` | Goedkeuring | Grondslag | waarom mag ik dit verwerken? | (-9.52, -3.36) | — |
| `doel` | Kluis | Doelbinding | is dit waarvoor ik het kreeg? | (-3.64, -9.24) | — |
| `minimaal` | Grens | Minimalisatie | heb ik dit echt nodig? | (2.24, -15.12) | — |
| `gegevens` | Database | Gegevens | aanvraagdatum, e-mailadres | (9.24, 3.64) | — |
| `klant` | Klant | Klant | kon dit redelijkerwijs verwachten? | (3.36, 9.52) | — |
| `tool` | AI-assistent | AI-tool | verwerker; jij blijft verantwoordelijk | (15.12, -2.24) | — |

## Verbindingen

`regel` → `grondslag` · `grondslag` → `doel` · `doel` → `minimaal` · `klant` → `grondslag` · `gegevens` → `regel` · `gegevens` → `tool`

## Stappen

### 1. Drie vragen per gegevensgebruik

**Soort:** Idee · **duur tijdlijn:** 2618 ms · **wat verandert:** Regel, Grondslag, Doelbinding, Minimalisatie, Regel → Grondslag, Grondslag → Doelbinding, Doelbinding → Minimalisatie

**Uitleg**

Dit is geen juridisch advies; bij twijfel vraag je een specialist of raadpleeg je de Autoriteit Persoonsgegevens. De meeste marketingvragen rond de AVG zijn niet ingewikkeld, wel ongemakkelijk: het eerlijke antwoord is vaak dat het niet mag met wat je hebt.
Elke personalisatieregel moet drie vragen doorstaan: grondslag, doelbinding, dataminimalisatie. Eén nee is genoeg om de regel te schrappen of anders in te richten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 90 | enter | `grondslag` | 560 | van below |
| 180 | enter | `doel` | 560 | van below |
| 270 | enter | `minimaal` | 560 | van below |
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal |
| 578 | draw | `regel>grondslag` | 600 |  |
| 1298 | draw | `grondslag>doel` | 600 |  |
| 2018 | draw | `doel>minimaal` | 600 |  |

**Tekstalternatief:** Drie vragen per gegevensgebruik. Verschijnt: Regel, Grondslag, Doelbinding, Minimalisatie. Regel leidt naar Grondslag. Grondslag leidt naar Doelbinding. Doelbinding leidt naar Minimalisatie.

### 2. Grondslag: toestemming of gerechtvaardigd belang

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Klant, Klant · Grondslag

**Uitleg**

Toestemming: de klant zei actief ja tegen precies dit gebruik, en kan dat even makkelijk intrekken. Gerechtvaardigd belang: jouw redelijke belang weegt op tegen de privacy, en de klant kon dit redelijkerwijs verwachten. Een klant mailen over een onderhoudsbeurt: verwachtbaar. Op basis van wat je op zijn LinkedIn zag: niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal, klant |
| 308 | highlight | `grondslag` | 260 | aan |
| 308 | draw | `klant>grondslag` | 600 |  |
| 1028 | state | `grondslag` | 0 | ok |
| 1928 | highlight | `grondslag` | 260 | uit |

**Tekstalternatief:** Grondslag: toestemming of gerechtvaardigd belang. Verschijnt: Klant. Klant hoort bij Grondslag. Grondslag wordt gelukt.

### 3. Doelbinding: waarvoor je het kreeg

**Soort:** Probleem · **duur tijdlijn:** 3448 ms · **wat verandert:** Gegevens, Gegevens → Regel

**Uitleg**

Gegevens die je voor doel A kreeg, mag je niet zomaar voor doel B gebruiken. Een adres voor een offerte heb je gekregen voor die offerte; de nieuwsbrief is een ander doel, met een eigen grondslag. Dit is de regel die de meeste personalisatie-ideeën stopt: 'we hebben die data toch al' is geen grondslag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gegevens` | 560 | van below |
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal, klant, gegevens |
| 308 | highlight | `doel` | 260 | aan |
| 308 | draw | `gegevens>regel` | 600 |  |
| 908 | travel | `gegevens>regel` | 1300 | 1× data |
| 2288 | state | `doel` | 0 | warn |
| 3188 | highlight | `doel` | 260 | uit |

**Tekstalternatief:** Doelbinding: waarvoor je het kreeg. Verschijnt: Gegevens. Een pakketje data reist van Gegevens naar Regel. Doelbinding wordt een waarschuwing.

### 4. Dataminimalisatie: alleen wat nodig is

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Voor het segment 'heeft een berekening aangevraagd en is stil' heb je nodig: dat de aanvraag er was en de datum. Geen leeftijd, geen gezinssituatie, geen woonwijk. Minder data is minder risico en minder uitleg.

> **Openbaar is niet vrij.** Dat iets openbaar op internet staat, betekent niet dat jij het mag verzamelen en gebruiken voor marketing. Het blijven persoonsgegevens. Voor AI-tools die 'leads verrijken' met openbare data geldt dat onverminderd. De tool doet het; jij bent verantwoordelijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal, klant, gegevens |
| 120 | highlight | `minimaal` | 260 | aan |
| 120 | state | `doel` | 0 | idle |
| 120 | state | `minimaal` | 0 | ok |
| 120 | state | `gegevens` | 0 | ok |
| 1020 | highlight | `minimaal` | 260 | uit |

**Tekstalternatief:** Dataminimalisatie: alleen wat nodig is. Doelbinding wordt rustig. Minimalisatie wordt gelukt. Gegevens wordt gelukt.

### 5. Wat AI-tools eraan veranderen

**Soort:** Probleem · **duur tijdlijn:** 2288 ms · **wat verandert:** AI-tool, Gegevens → AI-tool

**Uitleg**

Zodra je klantgegevens in een externe AI-tool plakt, is die tool een verwerker. Dan moet je weten wat de leverancier ermee doet, en heb je in de regel een verwerkersovereenkomst nodig. Controleer de actuele voorwaarden van je tool; die veranderen.
Voor klantonderzoek is anonimiseren bijna altijd haalbaar. Voor personalisatie per definitie niet; daar is de persoon het punt. Dus daar gelden de drie vragen volledig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tool` | 560 | van below |
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal, klant, gegevens, tool |
| 308 | draw | `gegevens>tool` | 600 |  |
| 908 | travel | `gegevens>tool` | 1300 | 1× data |
| 2288 | state | `tool` | 0 | warn |

**Tekstalternatief:** Wat AI-tools eraan veranderen. Verschijnt: AI-tool. Een pakketje data reist van Gegevens naar AI-tool. AI-tool wordt een waarschuwing.

### 6. Van Dijk toetst drie regels

**Soort:** Voorbeeld · **duur tijdlijn:** 900 ms · **wat verandert:** Regel → Grondslag, Grondslag → Doelbinding, Doelbinding → Minimalisatie

**Uitleg**

Regel 1: wie een berekening aanvroeg en vijf dagen stil is, krijgt mail 2. Opvolging is wat de klant verwacht; binnen het doel. Regel 2: de onderhoudsmail bij een installatie ouder dan twee jaar, mits over hún installatie. Regel 3: offerteaanvragers na een jaar in de nieuwsbrief. Ander doel, geen toestemming: geschrapt. Oplossing: een apart, niet-aangevinkt vinkje.

**Meetwaarden:** Regels die blijven = 1 en 2 · Geschrapt = regel 3

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal, klant, gegevens, tool |
| 480 | state | `grondslag` | 0 | ok |
| 480 | state | `doel` | 0 | ok |
| 480 | state | `minimaal` | 0 | ok |
| 480 | state | `tool` | 0 | idle |

**Tekstalternatief:** Van Dijk toetst drie regels. Regel leidt naar Grondslag. Grondslag leidt naar Doelbinding. Doelbinding leidt naar Minimalisatie. Grondslag wordt gelukt. Doelbinding wordt gelukt. Minimalisatie wordt gelukt. AI-tool wordt rustig.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Iemand vulde zijn mailadres in voor een offerte. Mag je hem daarna de nieuwsbrief sturen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal, klant, gegevens, tool |

**Keuze:** Offerteadres in de nieuwsbrief?

- **Niet zonder eigen grondslag; een apart, niet-aangevinkt vinkje regelt het** ✓ — Het adres kreeg je voor de offerte: dat is doelbinding. Wie het vinkje aanvinkt, mag erin. Wie niet, niet. *(speelt 5 gebeurtenissen)*
- **Ja, we hebben het adres toch al** ✗ — 'We hebben die data toch al' is geen grondslag. Gegevens voor doel A gebruik je niet zomaar voor doel B. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Regel, Grondslag, Doelbinding, Minimalisatie, Klant, Gegevens, AI-tool.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Regel → Grondslag, Grondslag → Doelbinding, Doelbinding → Minimalisatie, Klant · Grondslag, Gegevens → Regel, Gegevens → AI-tool

**Uitleg**

Drie vragen per gegevensgebruik: grondslag, doelbinding, dataminimalisatie. Eén nee is genoeg. 'We hebben die data toch al' en 'het staat openbaar' zijn geen grondslag. Een AI-tool die klantgegevens verwerkt is een verwerker; jij blijft verantwoordelijk. Controleer de voorwaarden. Dit is geen juridisch advies: bij twijfel vraag je het, in plaats van het weg te redeneren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op regel, grondslag, doel, minimaal, klant, gegevens, tool |
| 120 | travel | `gegevens>regel` | 1300 | 1× request |
| 380 | travel | `gegevens>tool` | 1300 | 1× request |
| 640 | state | `grondslag` | 0 | ok |
| 640 | state | `doel` | 0 | ok |
| 640 | state | `minimaal` | 0 | ok |
| 640 | state | `regel` | 0 | ok |
| 640 | state | `tool` | 0 | idle |

**Tekstalternatief:** Samengevat. Regel leidt naar Grondslag. Grondslag leidt naar Doelbinding. Doelbinding leidt naar Minimalisatie. Klant hoort bij Grondslag. Een vraag reist van Gegevens naar Regel. Een vraag reist van Gegevens naar AI-tool. Grondslag wordt gelukt. Doelbinding wordt gelukt. Minimalisatie wordt gelukt. Regel wordt gelukt. AI-tool wordt rustig.
