# Storyboard — Retries, logging, timeouts en ontdubbeling

Scène `retries-logging-timeouts-ontdubbeling` · versie 1 · les: ai-automatiseren/retries-logging-timeouts-en-ontdubbeling · Automatiseren met AI, n8n & Make · module "Betrouwbaarheid"

Gegenereerd uit `src/content/scenes/retries-logging-timeouts-ontdubbeling.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier dingen die je aan elke workflow toevoegt voordat hij in productie gaat.
- Waarom ze bij elkaar horen: samen vangen ze de storingen op die altijd komen.
- Waar in de workflow elk van de vier zit, zodat je ze kunt tekenen vóór je bouwt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `trigger` | Trigger | Webhook | formulier verstuurd | (-7.36, 0.48) | — |
| `ontdubbel` | Grens | Ontdubbeling | id al gezien? stop | (-3.44, -3.44) | — |
| `log` | Spreadsheet | Log | één rij per run | (0.48, -7.36) | — |
| `crm` | CRM | CRM-aanroep | timeout 15 s, 3 retries | (7.36, -0.48) | — |
| `wachtrij` | Wachtrij | Wachtrij | niet in het niets | (3.44, 3.44) | — |
| `beheerder` | Medewerker | Beheerder | krijgt een melding | (-0.48, 7.36) | — |

## Verbindingen

`trigger` → `crm` · `trigger` → `ontdubbel` · `ontdubbel` → `crm` · `ontdubbel` → `log` · `crm` → `log` · `crm` → `wachtrij` · `crm` → `beheerder`

## Stappen

### 1. Drie soorten storingen

**Soort:** Idee · **duur tijdlijn:** 2298 ms · **wat verandert:** Webhook, CRM-aanroep, Webhook → CRM-aanroep

**Uitleg**

In de editor werkt alles: één inzending tegelijk, alle systemen bereikbaar, nette input. Productie is anders. Elke storing valt in een van drie soorten: iets antwoordt tijdelijk niet, iets antwoordt nooit, of iets komt twee keer binnen. Retries vangen de eerste op, timeouts de tweede, ontdubbeling de derde. Logging vertelt achteraf welke het was.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `trigger` | 560 | van below |
| 90 | enter | `crm` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, crm |
| 398 | draw | `trigger>crm` | 600 |  |
| 998 | travel | `trigger>crm` | 1300 | 1× data |

**Tekstalternatief:** Drie soorten storingen. Verschijnt: Webhook, CRM-aanroep. Een pakketje data reist van Webhook naar CRM-aanroep.

### 2. Ontdubbeling: direct na de trigger

**Soort:** Techniek · **duur tijdlijn:** 2356 ms · **wat verandert:** Ontdubbeling, Webhook → Ontdubbeling

**Uitleg**

De meest voorkomende productiefout. Kies een uniek kenmerk (inzending-id, ordernummer, bericht-id), bewaar wat je hebt gezien, en controleer vóór je iets doet. Schrijf het kenmerk weg vóór de acties, niet erna: anders zijn twee runs vlak na elkaar allebei nieuw. Ontdubbel niet op e-mailadres alleen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ontdubbel` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, crm, ontdubbel |
| 308 | draw | `trigger>ontdubbel` | 528 |  |
| 836 | travel | `trigger>ontdubbel` | 1300 | 2× event |
| 2356 | state | `ontdubbel` | 0 | ok |

**Tekstalternatief:** Ontdubbeling: direct na de trigger. Verschijnt: Ontdubbeling. Een gebeurtenis reist van Webhook naar Ontdubbeling. Ontdubbeling wordt gelukt.

### 3. Retries en timeouts: tijdelijk of nooit

**Soort:** Techniek · **duur tijdlijn:** 2380 ms · **wat verandert:** Ontdubbeling → CRM-aanroep

**Uitleg**

Een 500 of 429 werkt over tien seconden vaak weer: opnieuw proberen, met oplopende wachttijd (10, 30, 90 seconden), maximaal drie keer. Een 401 of 404 krijgt geen retry; opnieuw proberen verandert daar niets aan. Zonder timeout wacht een node oneindig op een systeem dat niet antwoordt. Een CRM-aanroep: 15 tot 30 seconden. Een timeout telt als tijdelijke fout en mag een retry krijgen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, crm, ontdubbel |
| 120 | draw | `ontdubbel>crm` | 600 |  |
| 720 | travel | `ontdubbel>crm` | 1300 | 3× request |
| 2380 | state | `crm` | 0 | warn |

**Tekstalternatief:** Retries en timeouts: tijdelijk of nooit. Een vraag reist van Ontdubbeling naar CRM-aanroep. CRM-aanroep wordt een waarschuwing.

### 4. Logging: weten wat er gebeurde

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** Log, Ontdubbeling → Log, CRM-aanroep → Log

**Uitleg**

Eén regel per run: wanneer, welk uniek kenmerk, wat kwam binnen, wat werd besloten, wat werd gedaan, en of het lukte. Op drie plekken: direct na ontvangst, na elke beslissing, na elke externe actie. Een rij in een spreadsheet volstaat. Log niet meer persoonsgegevens dan nodig en bepaal een bewaartermijn.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `log` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, crm, ontdubbel, log |
| 308 | draw | `ontdubbel>log` | 528 |  |
| 836 | travel | `ontdubbel>log` | 1300 | 1× data |
| 2216 | draw | `crm>log` | 600 |  |
| 2816 | travel | `crm>log` | 1300 | 1× data |
| 4196 | state | `log` | 0 | ok |
| 4196 | state | `crm` | 0 | ok |

**Tekstalternatief:** Logging: weten wat er gebeurde. Verschijnt: Log. Een pakketje data reist van Ontdubbeling naar Log. Een pakketje data reist van CRM-aanroep naar Log. Log wordt gelukt. CRM-aanroep wordt gelukt.

### 5. Wat na drie retries faalt

**Soort:** Probleem · **duur tijdlijn:** 4286 ms · **wat verandert:** Wachtrij, Beheerder, CRM-aanroep → Wachtrij, CRM-aanroep → Beheerder

**Uitleg**

Bij Studio Noord was het CRM een avond in onderhoud. Zeven leads, zeven mislukte aanroepen, en de workflow ging door met een lege CRM-link. Niemand merkte het tot een klant navroeg. Sinds de ombouw: melding naar de beheerder met het kenmerk en de laatste foutmelding, en de inzending in een wachtrij zodat hij niet verloren gaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `wachtrij` | 560 | van below |
| 90 | enter | `beheerder` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, crm, ontdubbel, log, wachtrij, beheerder |
| 398 | draw | `crm>wachtrij` | 528 |  |
| 926 | travel | `crm>wachtrij` | 1300 | 1× error |
| 2306 | draw | `crm>beheerder` | 600 |  |
| 2906 | travel | `crm>beheerder` | 1300 | 1× event |
| 4286 | state | `wachtrij` | 0 | ok |
| 4286 | state | `beheerder` | 0 | warn |

**Tekstalternatief:** Wat na drie retries faalt. Verschijnt: Wachtrij, Beheerder. Een fout reist van CRM-aanroep naar Wachtrij. Een gebeurtenis reist van CRM-aanroep naar Beheerder. Wachtrij wordt gelukt. Beheerder wordt een waarschuwing.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De CRM-aanroep geeft 401 terug: de sleutel klopt niet. Retry?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, crm, ontdubbel, log, wachtrij, beheerder |

**Keuze:** Opnieuw proberen?

- **Nee: direct naar het uitzonderingspad** ✓ — Opnieuw proberen verandert niets aan een verkeerde sleutel en vervuilt je logs. Retries zijn voor tijdelijke fouten: 500, 429, timeout. *(speelt 3 gebeurtenissen)*
- **Ja, drie keer met oplopende wachttijd** ✗ — Dat is het recept voor een 500 of 429. Een 401 is geen tijdelijke storing; de beheerder moet het weten, nu. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Webhook, CRM-aanroep, Ontdubbeling, Log, Wachtrij, Beheerder.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Webhook → CRM-aanroep, Webhook → Ontdubbeling, Ontdubbeling → CRM-aanroep, Ontdubbeling → Log, CRM-aanroep → Log, CRM-aanroep → Wachtrij, CRM-aanroep → Beheerder

**Uitleg**

Tijdelijk niet bereikbaar: retries. Nooit antwoord: timeouts. Twee keer binnen: ontdubbeling. Logging vertelt achteraf welke. Ontdubbeling direct na de trigger, weggeschreven vóór je handelt; retries alleen bij tijdelijke fouten, maximaal drie; wat daarna faalt, geeft een melding en komt in een wachtrij.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, crm, ontdubbel, log, wachtrij, beheerder |
| 120 | travel | `trigger>crm` | 1300 | 1× request |
| 380 | travel | `trigger>ontdubbel` | 1300 | 1× request |
| 640 | travel | `ontdubbel>crm` | 1300 | 1× request |
| 900 | travel | `ontdubbel>log` | 1300 | 1× request |
| 1160 | travel | `crm>log` | 1300 | 1× request |
| 1420 | travel | `crm>wachtrij` | 1300 | 1× request |
| 1680 | travel | `crm>beheerder` | 1300 | 1× request |
| 1940 | state | `crm` | 0 | ok |
| 1940 | state | `log` | 0 | ok |
| 1940 | state | `beheerder` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Webhook naar CRM-aanroep. Een vraag reist van Webhook naar Ontdubbeling. Een vraag reist van Ontdubbeling naar CRM-aanroep. Een vraag reist van Ontdubbeling naar Log. Een vraag reist van CRM-aanroep naar Log. Een vraag reist van CRM-aanroep naar Wachtrij. Een vraag reist van CRM-aanroep naar Beheerder. CRM-aanroep wordt gelukt. Log wordt gelukt. Beheerder wordt rustig.
