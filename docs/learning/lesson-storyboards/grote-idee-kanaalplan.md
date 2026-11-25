# Storyboard — Eén idee, meerdere vormen

Scène `grote-idee-kanaalplan` · versie 1 · les: ai-marketing/het-grote-idee-en-het-kanaalplan · AI Marketing · module "Campagneontwikkeling"

Gegenereerd uit `src/content/scenes/grote-idee-kanaalplan.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een campagne-idee is, en waarom "warmtepompen promoten" er geen is.
- Tien ideeën uit AI, één gekozen met je onderzoek.
- Per kanaal een rol, een deel van de boodschap en een actie.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `bezwaar` | Klantvraag | Grootste bezwaar | "wordt het wel warm genoeg?" | (-11.04, 0.72) | — |
| `idee` | Canvas | Het idee | "wat de thermostaat aangaf in februari" | (-5.16, -5.16) | — |
| `landing` | Website | Landingspagina | rol: overtuigen | (0.72, -11.04) | — |
| `mail` | E-mail | Nieuwsbrief | rol: herinneren | (11.04, -0.72) | — |
| `social` | Beeld | Advertentie | rol: aandacht | (5.16, 5.16) | — |
| `briefing` | Prompt | Eén briefing | de enige input | (-0.72, 11.04) | — |

## Verbindingen

`bezwaar` → `idee` · `idee` → `social` · `idee` → `landing` · `idee` → `mail` · `briefing` → `idee`

## Stappen

### 1. Een idee is een hoek, geen onderwerp

**Soort:** Idee · **duur tijdlijn:** 2306 ms · **wat verandert:** Grootste bezwaar, Het idee, Grootste bezwaar → Het idee

**Uitleg**

"Warmtepompen" is een onderwerp, "meer aanvragen" is een doel. "Wat de thermostaat aangaf in februari" is een idee: het beantwoordt het grootste bezwaar en je kunt het laten zien.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bezwaar` | 560 | van below |
| 90 | enter | `idee` | 560 | van below |
| 0 | focus | `camera` | 900 | op bezwaar, idee |
| 398 | draw | `bezwaar>idee` | 528 |  |
| 926 | travel | `bezwaar>idee` | 1300 | 1× data |
| 2306 | state | `idee` | 0 | ok |

**Tekstalternatief:** Een idee is een hoek, geen onderwerp. Verschijnt: Grootste bezwaar, Het idee. Een pakketje data reist van Grootste bezwaar naar Het idee. Het idee wordt gelukt.

### 2. Drie toetsen

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Hangt het aan je onderzoek? Kun je het laten zien? Kun je het dertig dagen herhalen? Laat AI tien ideeën maken en kies er met je onderzoek één.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bezwaar, idee |
| 120 | highlight | `idee` | 260 | aan |
| 1020 | highlight | `idee` | 260 | uit |

**Tekstalternatief:** Drie toetsen. In beeld: Grootste bezwaar, Het idee.

### 3. Het kanaalplan: elk kanaal een rol

**Soort:** Techniek · **duur tijdlijn:** 6276 ms · **wat verandert:** Advertentie, Landingspagina, Nieuwsbrief, Het idee → Advertentie, Het idee → Landingspagina, Het idee → Nieuwsbrief

**Uitleg**

Niet elk kanaal doet alles. De advertentie trekt aandacht, de landingspagina overtuigt, de nieuwsbrief herinnert. Samen één campagne, geen vijf losse acties.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `social` | 560 | van below |
| 90 | enter | `landing` | 560 | van below |
| 180 | enter | `mail` | 560 | van below |
| 0 | focus | `camera` | 900 | op bezwaar, idee, social, landing, mail |
| 488 | draw | `idee>social` | 600 |  |
| 1088 | travel | `idee>social` | 1300 | 1× response |
| 2468 | draw | `idee>landing` | 528 |  |
| 2996 | travel | `idee>landing` | 1300 | 1× response |
| 4376 | draw | `idee>mail` | 600 |  |
| 4976 | travel | `idee>mail` | 1300 | 1× response |

**Tekstalternatief:** Het kanaalplan: elk kanaal een rol. Verschijnt: Advertentie, Landingspagina, Nieuwsbrief. Een antwoord reist van Het idee naar Advertentie. Een antwoord reist van Het idee naar Landingspagina. Een antwoord reist van Het idee naar Nieuwsbrief.

### 4. Eén briefing voor alle uitingen

**Soort:** Voorbeeld · **duur tijdlijn:** 2288 ms · **wat verandert:** Eén briefing, Eén briefing → Het idee

**Uitleg**

Het idee, de boodschaphiërarchie, het kanaalplan en het stemprofiel in één briefing. Elke uiting die daaruit komt, is familie van de andere.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `briefing` | 560 | van below |
| 0 | focus | `camera` | 900 | op bezwaar, idee, social, landing, mail, briefing |
| 308 | draw | `briefing>idee` | 600 |  |
| 908 | travel | `briefing>idee` | 1300 | 1× data |
| 2288 | state | `briefing` | 0 | ok |
| 2288 | state | `landing` | 0 | ok |
| 2288 | state | `mail` | 0 | ok |
| 2288 | state | `social` | 0 | ok |

**Tekstalternatief:** Eén briefing voor alle uitingen. Verschijnt: Eén briefing. Een pakketje data reist van Eén briefing naar Het idee. Eén briefing wordt gelukt. Landingspagina wordt gelukt. Nieuwsbrief wordt gelukt. Advertentie wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

"Wij gaan onze warmtepompen promoten." Is dit een idee?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bezwaar, idee, social, landing, mail, briefing |

**Keuze:** Idee of niet?

- **Nee: een onderwerp zonder hoek** ✓ — Je kunt er geen landingspagina, mail en advertentie uit maken die duidelijk familie zijn. *(speelt 2 gebeurtenissen)*
- **Ja, het zegt wat we doen** ✗ — Wat je doet is geen idee. Een idee komt uit het grootste pijnpunt of bezwaar en is te laten zien. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Grootste bezwaar, Het idee, Advertentie, Landingspagina, Nieuwsbrief, Eén briefing.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Grootste bezwaar → Het idee, Het idee → Advertentie, Het idee → Landingspagina, Het idee → Nieuwsbrief, Eén briefing → Het idee

**Uitleg**

Eén idee uit je grootste pijnpunt of bezwaar, getoetst op onderzoek, zichtbaarheid en herhaalbaarheid. Elk kanaal een rol; één briefing als input.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bezwaar, idee, social, landing, mail, briefing |
| 120 | travel | `bezwaar>idee` | 1300 | 1× request |
| 380 | travel | `idee>social` | 1300 | 1× request |
| 640 | travel | `idee>landing` | 1300 | 1× request |
| 900 | travel | `idee>mail` | 1300 | 1× request |
| 1160 | travel | `briefing>idee` | 1300 | 1× request |
| 1420 | state | `idee` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Grootste bezwaar naar Het idee. Een vraag reist van Het idee naar Advertentie. Een vraag reist van Het idee naar Landingspagina. Een vraag reist van Het idee naar Nieuwsbrief. Een vraag reist van Eén briefing naar Het idee. Het idee wordt gelukt.
