# Storyboard — Monitoring en noodstop

Scène `monitoring-en-noodstop` · versie 1 · les: ai-automatiseren/monitoring-en-noodstop · Automatiseren met AI, n8n & Make · module "Betrouwbaarheid"

Gegenereerd uit `src/content/scenes/monitoring-en-noodstop.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een noodstop die iedereen in je bedrijf kan bedienen, als eerste stap in de workflow.
- Een foutmelding die zegt wat er faalde en wat de ontvanger kan doen, in een apart kanaal.
- Een dagelijkse samenvatting van vijf regels en een stilte-alarm voor nul runs.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `trigger` | Trigger | Trigger | inzending van het formulier | (-10.78, 2.82) | — |
| `noodstop` | Spreadsheet | Noodstop | cel 'Leadflow actief': AAN of UIT | (-6.24, -1.71) | — |
| `workflow` | Workflow | Workflow | ontdubbeling, AI-stap, acties | (-1.71, -6.24) | — |
| `log` | Database | Log | ook 'gestopt door noodstop' | (2.82, -10.78) | — |
| `storing` | Chat | Storingskanaal | apart, minstens twee mensen | (8.51, -0.56) | — |
| `samenvatting` | Rapport | Dagsamenvatting | vijf regels om 08:30 | (3.98, 3.98) | — |
| `collega` | Medewerker | Collega | merkt het als eerste | (-0.56, 8.51) | — |

## Verbindingen

`trigger` → `workflow` · `workflow` → `log` · `collega` → `noodstop` · `noodstop` → `workflow` · `workflow` → `storing` · `log` → `samenvatting` · `samenvatting` → `collega` · `samenvatting` → `storing`

## Stappen

### 1. Een automatisering die niemand bekijkt

**Soort:** Idee · **duur tijdlijn:** 4376 ms · **wat verandert:** Trigger, Workflow, Log, Trigger → Workflow, Workflow → Log

**Uitleg**

Een automatisering die niemand bekijkt, is binnen drie maanden stuk zonder dat iemand het weet. En een automatisering die op hol slaat, moet je kunnen stoppen zonder eerst de editor te openen.
Deze oefening bouwt beide: je merkt het vóór je klant, en je stopt het met één handeling.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `trigger` | 560 | van below |
| 90 | enter | `workflow` | 560 | van below |
| 180 | enter | `log` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, workflow, log |
| 488 | draw | `trigger>workflow` | 600 |  |
| 1088 | travel | `trigger>workflow` | 1300 | 1× event |
| 2468 | draw | `workflow>log` | 528 |  |
| 2996 | travel | `workflow>log` | 1300 | 1× data |
| 4376 | state | `workflow` | 0 | ok |
| 4376 | state | `log` | 0 | ok |

**Tekstalternatief:** Een automatisering die niemand bekijkt. Verschijnt: Trigger, Workflow, Log. Een gebeurtenis reist van Trigger naar Workflow. Een pakketje data reist van Workflow naar Log. Workflow wordt gelukt. Log wordt gelukt.

### 2. Stap 1: de noodstop

**Soort:** Techniek · **duur tijdlijn:** 5446 ms · **wat verandert:** Collega, Noodstop, Collega → Noodstop, Noodstop → Workflow

**Uitleg**

Eén schakelaar op een plek die iedereen kan bereiken: een cel in een gedeelde spreadsheet met AAN of UIT. Zet er in gewone taal naast wat hij doet en wie hem mag omzetten. Direct na de trigger, vóór de ontdubbeling, haalt de workflow die waarde op. UIT: log 'gestopt door noodstop' en stop de run.
Waarom niet de workflow uitzetten in het platform? Dat kan alleen wie inlogrechten heeft en weet welke workflow het is. De noodstop is voor de persoon die het als eerste merkt, en dat ben jij meestal niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `collega` | 560 | van below |
| 90 | enter | `noodstop` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, workflow, log, collega, noodstop |
| 398 | highlight | `noodstop` | 260 | aan |
| 398 | draw | `collega>noodstop` | 600 |  |
| 998 | travel | `collega>noodstop` | 1300 | 1× request |
| 2378 | draw | `noodstop>workflow` | 528 |  |
| 2906 | travel | `noodstop>workflow` | 1300 | 1× data |
| 4286 | state | `noodstop` | 0 | ok |
| 4286 | state | `collega` | 0 | ok |
| 5186 | highlight | `noodstop` | 260 | uit |

**Tekstalternatief:** Stap 1: de noodstop. Verschijnt: Collega, Noodstop. Een vraag reist van Collega naar Noodstop. Een pakketje data reist van Noodstop naar Workflow. Noodstop wordt gelukt. Collega wordt gelukt.

### 3. Stap 2: een bruikbare foutmelding

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Storingskanaal, Workflow → Storingskanaal

**Uitleg**

'Workflow mislukt' is waardeloos om drie uur 's nachts. Een bruikbare melding bevat: de naam van de workflow, het unieke kenmerk van de inzending, welke node faalde, de letterlijke foutmelding, het tijdstip en een link naar de log.
Voeg één regel toe: wat de ontvanger kan doen. Die regel is het verschil tussen een melding die paniek geeft en een melding die werk oplevert.

> **Het meldingskanaal.** Stuur storingsmeldingen niet naar het kanaal waar de gewone resultaten komen; ze verdrinken daar. Een apart kanaal, dat minstens twee mensen volgen. Een melding die alleen jij ontvangt, is tijdens jouw vakantie geen melding.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `storing` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, workflow, log, collega, noodstop, storing |
| 308 | draw | `workflow>storing` | 600 |  |
| 908 | travel | `workflow>storing` | 1300 | 1× error |
| 2288 | state | `storing` | 0 | warn |

**Tekstalternatief:** Stap 2: een bruikbare foutmelding. Verschijnt: Storingskanaal. Een fout reist van Workflow naar Storingskanaal. Storingskanaal wordt een waarschuwing.

### 4. Stap 3: de dagelijkse samenvatting

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** Dagsamenvatting, Log → Dagsamenvatting, Dagsamenvatting → Collega

**Uitleg**

Een tweede, kleine workflow met een tijd-trigger leest elke werkdag de log van de afgelopen 24 uur en telt: runs, per label, onzeker, uitzonderingen, wachtrij, dubbel. Vijf regels naar het gewone kanaal.
Na een week weet de lezer wat normaal is en valt elke afwijking op. Vijftig runs op een dinsdag: campagne, of een lus?

**Meetwaarden:** Normaal na een week = vijftien runs, twee onzeker, nul uitzonderingen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `samenvatting` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, workflow, log, collega, noodstop, storing, samenvatting |
| 308 | draw | `log>samenvatting` | 600 |  |
| 908 | travel | `log>samenvatting` | 1300 | 1× data |
| 2288 | draw | `samenvatting>collega` | 528 |  |
| 2816 | travel | `samenvatting>collega` | 1300 | 1× data |
| 4196 | state | `samenvatting` | 0 | ok |
| 4196 | state | `storing` | 0 | idle |

**Tekstalternatief:** Stap 3: de dagelijkse samenvatting. Verschijnt: Dagsamenvatting. Een pakketje data reist van Log naar Dagsamenvatting. Een pakketje data reist van Dagsamenvatting naar Collega. Dagsamenvatting wordt gelukt. Storingskanaal wordt rustig.

### 5. Stap 4: het stilte-alarm

**Soort:** Probleem · **duur tijdlijn:** 2028 ms · **wat verandert:** Dagsamenvatting → Storingskanaal

**Uitleg**

De gevaarlijkste storing is de stille: de webhook is losgekoppeld, de sleutel is verlopen. Er komt niets binnen, er is geen fout, en de samenvatting zegt braaf 'nul runs'. Niemand reageert op nul.
Nul runs op een werkdag terwijl het gemiddelde van de afgelopen twee weken hoger ligt dan drie: aparte melding naar het storingskanaal. Stilte wordt een melding in plaats van een leeg vakje.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, workflow, log, collega, noodstop, storing, samenvatting |
| 120 | draw | `samenvatting>storing` | 528 |  |
| 648 | travel | `samenvatting>storing` | 1300 | 1× event |
| 2028 | state | `samenvatting` | 0 | warn |
| 2028 | state | `storing` | 0 | warn |
| 2028 | state | `trigger` | 0 | waiting |

**Tekstalternatief:** Stap 4: het stilte-alarm. Een gebeurtenis reist van Dagsamenvatting naar Storingskanaal. Dagsamenvatting wordt een waarschuwing. Storingskanaal wordt een waarschuwing.

### 6. Stap 5: test alle vier, en een tweede persoon

**Soort:** Techniek · **duur tijdlijn:** 5420 ms · **wat verandert:** Collega → Noodstop, Noodstop → Workflow, Workflow → Log

**Uitleg**

Zet de noodstop op UIT en stuur een inzending: hij verschijnt in de log als 'gestopt door noodstop'. Maak de sleutel van het CRM tijdelijk ongeldig: de foutmelding komt binnen. Draai de samenvatting handmatig. Zet de drempel van het stilte-alarm tijdelijk hoog.
Loop daarna naar een collega. Laat zien waar de noodstop staat en wat UIT doet. Vraag of die persoon het zonder jou zou durven.

> **Wat de noodstop niet doet.** De noodstop stopt nieuwe runs. Hij draait niets terug. Daarom hoort hij bij een mens vóór elke onomkeerbare actie, niet in plaats daarvan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, workflow, log, collega, noodstop, storing, samenvatting |
| 120 | highlight | `collega` | 260 | aan |
| 120 | travel | `collega>noodstop` | 1300 | 1× request |
| 1500 | travel | `noodstop>workflow` | 1300 | 1× data |
| 2880 | travel | `workflow>log` | 1300 | 1× data |
| 4260 | state | `trigger` | 0 | ok |
| 4260 | state | `samenvatting` | 0 | ok |
| 4260 | state | `storing` | 0 | idle |
| 4260 | state | `collega` | 0 | ok |
| 5160 | highlight | `collega` | 260 | uit |

**Tekstalternatief:** Stap 5: test alle vier, en een tweede persoon. Een vraag reist van Collega naar Noodstop. Een pakketje data reist van Noodstop naar Workflow. Een pakketje data reist van Workflow naar Log. Trigger wordt gelukt. Dagsamenvatting wordt gelukt. Storingskanaal wordt rustig. Collega wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Om acht uur 's ochtends belt de eerste klant over een dubbele mail. Jij bent er niet. Wat moet er dan al staan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, workflow, log, collega, noodstop, storing, samenvatting |

**Keuze:** Wie kan het stoppen, en waar?

- **Een schakelaar zonder platformtoegang, als eerste stap na de trigger** ✓ — Een cel in een spreadsheet kan de kantoormedewerker om acht uur omzetten. De noodstop is voor de persoon die het als eerste merkt. *(speelt 5 gebeurtenissen)*
- **De workflow uitzetten in het platform** ✗ — Dat kan alleen wie inlogrechten op het platform heeft en weet welke workflow het is. Dat ben jij, en jij bent er niet. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Trigger, Workflow, Log, Collega, Noodstop, Storingskanaal, Dagsamenvatting.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3240 ms · **wat verandert:** Trigger → Workflow, Workflow → Log, Collega → Noodstop, Noodstop → Workflow, Workflow → Storingskanaal, Log → Dagsamenvatting, Dagsamenvatting → Collega, Dagsamenvatting → Storingskanaal

**Uitleg**

Een noodstop is een schakelaar voor de persoon die het als eerste merkt: op een plek zonder platformtoegang, als eerste stap in de workflow. Een foutmelding is pas bruikbaar als hij zegt wat er faalde en wat de ontvanger kan doen. Vijf regels per ochtend maken afwijkingen zichtbaar; een stilte-alarm maakt nul runs een melding. De noodstop draait niets terug.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, workflow, log, collega, noodstop, storing, samenvatting |
| 120 | travel | `trigger>workflow` | 1300 | 1× request |
| 380 | travel | `workflow>log` | 1300 | 1× request |
| 640 | travel | `collega>noodstop` | 1300 | 1× request |
| 900 | travel | `noodstop>workflow` | 1300 | 1× request |
| 1160 | travel | `workflow>storing` | 1300 | 1× request |
| 1420 | travel | `log>samenvatting` | 1300 | 1× request |
| 1680 | travel | `samenvatting>collega` | 1300 | 1× request |
| 1940 | travel | `samenvatting>storing` | 1300 | 1× request |
| 2200 | state | `trigger` | 0 | ok |
| 2200 | state | `noodstop` | 0 | ok |
| 2200 | state | `workflow` | 0 | ok |
| 2200 | state | `log` | 0 | ok |
| 2200 | state | `storing` | 0 | ok |
| 2200 | state | `samenvatting` | 0 | ok |
| 2200 | state | `collega` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Trigger naar Workflow. Een vraag reist van Workflow naar Log. Een vraag reist van Collega naar Noodstop. Een vraag reist van Noodstop naar Workflow. Een vraag reist van Workflow naar Storingskanaal. Een vraag reist van Log naar Dagsamenvatting. Een vraag reist van Dagsamenvatting naar Collega. Een vraag reist van Dagsamenvatting naar Storingskanaal. Trigger wordt gelukt. Noodstop wordt gelukt. Workflow wordt gelukt. Log wordt gelukt. Storingskanaal wordt gelukt. Dagsamenvatting wordt gelukt. Collega wordt gelukt.
