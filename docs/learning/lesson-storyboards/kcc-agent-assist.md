# Storyboard — Agent-assist: de assistent stelt voor, de medewerker beslist

Scène `kcc-agent-assist` · versie 1 · les: ai-klantcontact/antwoordsjablonen-die-meebewegen · AI voor klantcontact & KCC · module "Toon en klantervaring"

Gegenereerd uit `src/content/scenes/kcc-agent-assist.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe één sjabloon per onderwerp werkt: een vaste kern uit de kennisbank en een schil die meebeweegt met de klant.
- Waarom de kern wordt herformuleerd en nooit aangevuld, en wie dat bewaakt.
- Waar de assistent stopt (escalatie) en waar de medewerker altijd zelf beslist.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klantvraag | Klant belt | wanneer komt de monteur? | (-8.16, 2.14) | — |
| `lijn` | Telefoon | Telefoonlijn | het gesprek loopt | (-4.72, -1.29) | — |
| `transcript` | Transcript | Live transcript | het gesprek als tekst | (-1.29, -4.72) | — |
| `triage` | Triage | Triage | neutraal, wachtend, teleurgesteld, of escaleren | (2.14, -8.16) | — |
| `kennis` | Kennisbank | Kennisbank | vaste kern per vraag | (8.16, -2.14) | — |
| `assist` | AI-assistent | Agent-assist | stelt een concept voor | (4.72, 1.29) | — |
| `medewerker` | KCC-medewerker | KCC-medewerker | leest, past aan, beslist | (1.29, 4.72) | — |
| `crm` | CRM | CRM | gesprek plus samenvatting | (-2.14, 8.16) | — |

## Verbindingen

`klant` → `lijn` · `lijn` → `transcript` · `transcript` → `triage` · `triage` → `assist` · `kennis` → `assist` · `assist` → `medewerker` · `medewerker` → `klant` · `medewerker` → `crm`

## Stappen

### 1. Tien standaardmails, en toch typt iedereen het opnieuw

**Soort:** Probleem · **duur tijdlijn:** 3593 ms · **wat verandert:** Klant belt, Telefoonlijn, KCC-medewerker, Klant belt → Telefoonlijn

**Uitleg**

Tien standaardmails per onderwerp, voor elke stemming een andere, en na een beleidswijziging mag je ze alle tien aanpassen. Zo gebruiken de meeste bedrijven sjablonen, en daarom kloppen ze na een jaar niet meer. Aan de telefoon is het erger: voor 'wanneer komt de monteur' bestaat geen standaardantwoord, iedereen zegt het elke keer opnieuw, en elke keer net anders.
In deze scène volgt één gesprek de hele keten: van de klant die belt tot de samenvatting in het CRM. De assistent helpt onderweg; de medewerker beslist.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `lijn` | 560 | van below |
| 180 | enter | `medewerker` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, lijn, medewerker |
| 488 | draw | `klant>lijn` | 571 |  |
| 1059 | travel | `klant>lijn` | 2454 | 1× request |
| 3593 | state | `medewerker` | 0 | warn |

**Tekstalternatief:** Tien standaardmails, en toch typt iedereen het opnieuw. Verschijnt: Klant belt, Telefoonlijn, KCC-medewerker. Een vraag reist van Klant belt naar Telefoonlijn. KCC-medewerker wordt een waarschuwing.

### 2. Live transcript: het gesprek wordt tekst

**Soort:** Techniek · **duur tijdlijn:** 3409 ms · **wat verandert:** Live transcript, Telefoonlijn → Live transcript

**Uitleg**

Wat de klant zegt, wordt meteen tekst. Dat is het klantbericht waar de rest van de keten mee werkt, net als een mail of een chatbericht. Haal er wat niet nodig is uit: de vraag 'wanneer komt de monteur' is genoeg, wie het vroeg doet er voor het systeem niet toe.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `transcript` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, lijn, medewerker, transcript |
| 308 | draw | `lijn>transcript` | 571 |  |
| 879 | travel | `lijn>transcript` | 2450 | 1× data |
| 3409 | state | `transcript` | 0 | busy |
| 3409 | state | `medewerker` | 0 | idle |

**Tekstalternatief:** Live transcript: het gesprek wordt tekst. Verschijnt: Live transcript. Een pakketje data reist van Telefoonlijn naar Live transcript. Live transcript wordt bezig. KCC-medewerker wordt rustig.

### 3. Triage: toonstand of escalatie

**Soort:** Techniek · **duur tijdlijn:** 4573 ms · **wat verandert:** Triage, Live transcript → Triage

**Uitleg**

De eerste stap van het sjabloon: lees het klantbericht en bepaal de toonstand. Neutraal (een gewone vraag), wachtend (de klant wacht al op iets), of teleurgesteld (ontevreden, maar binnen de grens). Drie standen, niet meer; bij vijf kiest niemand meer bewust.
Bevat het bericht boosheid, een herhaalde klacht, een gevoelige situatie, een verzoek om geld of een juridische vraag, dan schrijft het systeem geen antwoord maar alleen: escaleren, met de reden. Dan komt er geen sjabloon aan te pas.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `triage` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, lijn, medewerker, transcript, triage |
| 308 | highlight | `triage` | 260 | aan |
| 308 | draw | `transcript>triage` | 571 |  |
| 879 | travel | `transcript>triage` | 2454 | 1× data |
| 3413 | state | `transcript` | 0 | ok |
| 3413 | state | `triage` | 0 | ok |
| 4313 | highlight | `triage` | 260 | uit |

**Tekstalternatief:** Triage: toonstand of escalatie. Verschijnt: Triage. Een pakketje data reist van Live transcript naar Triage. Live transcript wordt gelukt. Triage wordt gelukt.

### 4. Kern uit de kennisbank, concept van de assistent

**Soort:** Techniek · **duur tijdlijn:** 11665 ms · **wat verandert:** Agent-assist, Kennisbank, Triage → Agent-assist, Kennisbank → Agent-assist, Agent-assist → KCC-medewerker

**Uitleg**

De assistent haalt de vaste kern op: het antwoord uit de kennisbank, letterlijk, inclusief voorwaarden en grens. Daaromheen komt de schil die bij de toonstand hoort: bij wachtend één zin die het wachten erkent, het antwoord, en een concrete verwachting met tijdstip.
De kern wordt alleen in formulering aangepast, zodat hij aansluit op de vraag. Geen feiten, termijnen, bedragen of voorwaarden erbij. Het resultaat is een voorstel op het scherm van de medewerker, geen antwoord aan de klant.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assist` | 560 | van below |
| 90 | enter | `kennis` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, lijn, medewerker, transcript, triage, assist, kennis |
| 398 | draw | `triage>assist` | 685 |  |
| 1083 | travel | `triage>assist` | 4296 | 1× event |
| 5459 | draw | `kennis>assist` | 571 |  |
| 6030 | travel | `kennis>assist` | 2454 | 1× data |
| 8564 | draw | `assist>medewerker` | 571 |  |
| 9135 | travel | `assist>medewerker` | 2450 | 1× response |
| 11665 | state | `kennis` | 0 | ok |
| 11665 | state | `assist` | 0 | ok |
| 11665 | state | `medewerker` | 0 | busy |

**Tekstalternatief:** Kern uit de kennisbank, concept van de assistent. Verschijnt: Agent-assist, Kennisbank. Een gebeurtenis reist van Triage naar Agent-assist. Een pakketje data reist van Kennisbank naar Agent-assist. Een antwoord reist van Agent-assist naar KCC-medewerker. Kennisbank wordt gelukt. Agent-assist wordt gelukt. KCC-medewerker wordt bezig.

### 5. De medewerker beslist, en het CRM onthoudt

**Soort:** Techniek · **duur tijdlijn:** 9634 ms · **wat verandert:** CRM, KCC-medewerker → Klant belt, KCC-medewerker → CRM

**Uitleg**

De medewerker leest het concept, past het aan en geeft het antwoord aan de klant. Alleen de medewerker praat met de klant; de assistent is nooit de laatste schakel. Elke aanpassing heeft een oorzaak: een ontbrekend feit is een onvolledige kennisbankregel, een verkeerde toon is een openingszin die niet klopt, en die repareer je op één plek.
Na het gesprek gaat het volledige gesprek plus een samenvatting van een paar regels het CRM in, zodat een collega later weet wat er speelde zonder dat de klant het opnieuw hoeft uit te leggen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `crm` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, lijn, medewerker, transcript, triage, assist, kennis, crm |
| 308 | highlight | `medewerker` | 260 | aan |
| 308 | draw | `medewerker>klant` | 685 |  |
| 993 | travel | `medewerker>klant` | 4296 | 1× response |
| 5369 | draw | `medewerker>crm` | 571 |  |
| 5940 | travel | `medewerker>crm` | 2454 | 1× data |
| 8474 | state | `medewerker` | 0 | ok |
| 8474 | state | `crm` | 0 | ok |
| 8474 | state | `assist` | 0 | idle |
| 9374 | highlight | `medewerker` | 260 | uit |

**Tekstalternatief:** De medewerker beslist, en het CRM onthoudt. Verschijnt: CRM. Een antwoord reist van KCC-medewerker naar Klant belt. Een pakketje data reist van KCC-medewerker naar CRM. KCC-medewerker wordt gelukt. CRM wordt gelukt. Agent-assist wordt rustig.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het concept bevat ineens een termijn die niet in de kern staat: 'de monteur komt binnen twee werkdagen'. Wat doet de medewerker?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, lijn, medewerker, transcript, triage, assist, kennis, crm |

**Keuze:** Een termijn die niet in de kern staat. Wat nu?

- **Schrappen, en de eigenaar van de kennisbankregel vragen de kern aan te vullen** ✓ — Een termijn die niet in de kern staat is geen handige aanvulling; het is een toezegging die niemand heeft goedgekeurd. De medewerker beslist wat de klant hoort, en de aanpassing is informatie over de kennisbank. *(speelt 5 gebeurtenissen)*
- **Laten staan: de assistent heeft de kennisbank gelezen, dus de termijn zal kloppen** ✗ — Het sjabloon mag de kern herformuleren, nooit aanvullen. Elke toevoeging is een fout, ook als hij toevallig klopt. Wie dit doorlaat, maakt de assistent de verzender. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klant belt, Telefoonlijn, KCC-medewerker, Live transcript, Triage, Agent-assist, Kennisbank, CRM.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5976 ms · **wat verandert:** Klant belt → Telefoonlijn, Telefoonlijn → Live transcript, Live transcript → Triage, Triage → Agent-assist, Kennisbank → Agent-assist, Agent-assist → KCC-medewerker, KCC-medewerker → Klant belt, KCC-medewerker → CRM

**Uitleg**

Eén sjabloon per onderwerp: vaste kern uit de kennisbank, schil met drie toonstanden, één samenvoeginstructie. Triage kiest de toonstand of escaleert. De assistent stelt een concept voor; de medewerker leest, past aan en beslist, en alleen de medewerker praat met de klant. Het gesprek en de samenvatting landen in het CRM. De kern wordt herformuleerd, nooit aangevuld: elke toevoeging is een toezegging zonder goedkeuring.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, lijn, medewerker, transcript, triage, assist, kennis, crm |
| 120 | highlight | `medewerker` | 260 | aan |
| 120 | travel | `klant>lijn` | 2454 | 1× request |
| 380 | travel | `lijn>transcript` | 2450 | 1× request |
| 640 | travel | `transcript>triage` | 2454 | 1× request |
| 900 | travel | `triage>assist` | 4296 | 1× request |
| 1160 | travel | `kennis>assist` | 2454 | 1× request |
| 1420 | travel | `assist>medewerker` | 2450 | 1× request |
| 1680 | travel | `medewerker>klant` | 4296 | 1× request |
| 1940 | travel | `medewerker>crm` | 2454 | 1× request |
| 2200 | state | `medewerker` | 0 | ok |
| 2200 | state | `crm` | 0 | ok |
| 2200 | state | `assist` | 0 | idle |
| 3100 | highlight | `medewerker` | 260 | uit |

**Tekstalternatief:** Samengevat. Een vraag reist van Klant belt naar Telefoonlijn. Een vraag reist van Telefoonlijn naar Live transcript. Een vraag reist van Live transcript naar Triage. Een vraag reist van Triage naar Agent-assist. Een vraag reist van Kennisbank naar Agent-assist. Een vraag reist van Agent-assist naar KCC-medewerker. Een vraag reist van KCC-medewerker naar Klant belt. Een vraag reist van KCC-medewerker naar CRM. KCC-medewerker wordt gelukt. CRM wordt gelukt. Agent-assist wordt rustig.
