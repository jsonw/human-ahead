# Storyboard — Van formulier naar leadflow

Scène `formulier-naar-leadflow` · versie 1 · les: ai-automatiseren/van-formulier-naar-automatische-leadflow · Automatiseren met AI, n8n & Make · module "Bouwen"

Gegenereerd uit `src/content/scenes/formulier-naar-leadflow.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe alle onderdelen uit de cursus samenkomen in één werkende leadflow.
- Waar in de bouw de keuzes zitten tussen een demo en productie.
- Waarom de mens vlak vóór het verzenden staat en de noodstop vooraan.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `formulier` | Trigger | Contactformulier | webhook | (-8.16, 2.14) | — |
| `noodstop` | Grens | Noodstop + ontdubbeling | AAN? id nieuw? | (-4.72, -1.29) | — |
| `kwalificatie` | Triage | Kwalificatie | één AI-stap, vijf regels | (-1.29, -4.72) | — |
| `crm` | CRM | CRM | zoek of maak contact | (2.14, -8.16) | — |
| `concept` | Antwoord | Concept | toon van Sam | (6.44, -0.42) | — |
| `team` | Chat | Melding + taak |  | (3.01, 3.01) | — |
| `sam` | Ondernemer | Sam | leest, past aan, verstuurt | (-0.42, 6.44) | — |

## Verbindingen

`formulier` → `noodstop` · `noodstop` → `kwalificatie` · `kwalificatie` → `crm` · `crm` → `concept` · `concept` → `sam` · `crm` → `team` · `team` → `sam`

## Stappen

### 1. Wat we bouwen

**Soort:** Idee · **duur tijdlijn:** 1558 ms · **wat verandert:** Contactformulier, Sam

**Uitleg**

Studio Noord krijgt vijftien tot twintig aanvragen per week. Nu beoordeelt Sam elke aanvraag zelf: tien minuten per lead. Doel: twee minuten per lead, nul leads die kwijtraken, en geen enkel bericht naar een klant dat Sam niet heeft gelezen. Zes modules aan losse onderdelen, in dertig minuten aaneen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 90 | enter | `sam` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam |
| 398 | highlight | `sam` | 260 | aan |
| 1298 | highlight | `sam` | 260 | uit |

**Tekstalternatief:** Wat we bouwen. Verschijnt: Contactformulier, Sam.

### 2. Stap 1: trigger, noodstop, ontdubbeling

**Soort:** Techniek · **duur tijdlijn:** 3413 ms · **wat verandert:** Noodstop + ontdubbeling, Contactformulier → Noodstop + ontdubbeling

**Uitleg**

De webhook-trigger krijgt het productieadres van het formulier. Direct daarna twee logica-nodes: is de cel Leadflow actief op AAN, en is het inzending-id nieuw? Het id wordt weggeschreven vóórdat er verder iets gebeurt; twee inzendingen binnen een seconde, de tweede stopt. Dan de eerste logregel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `noodstop` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop |
| 308 | draw | `formulier>noodstop` | 571 |  |
| 879 | travel | `formulier>noodstop` | 2454 | 1× event |
| 3413 | state | `noodstop` | 0 | ok |

**Tekstalternatief:** Stap 1: trigger, noodstop, ontdubbeling. Verschijnt: Noodstop + ontdubbeling. Een gebeurtenis reist van Contactformulier naar Noodstop + ontdubbeling. Noodstop + ontdubbeling wordt gelukt.

### 3. Stap 2 en 3: kwalificeren en routeren

**Soort:** Techniek · **duur tijdlijn:** 6604 ms · **wat verandert:** Kwalificatie, CRM, Noodstop + ontdubbeling → Kwalificatie, Kwalificatie → CRM

**Uitleg**

Eén AI-node classificeert en extraheert tegelijk, in precies vijf regels: categorie, type ruimte, locatie, omvang, urgentie. De node erna controleert of de categorie bestaat; anders wordt het ONZEKER. Leverancier: stop. Particulier: standaardconcept. Onzeker: melding, lees zelf. Offerte en vraag gaan door naar het CRM, met timeout 20 seconden en drie retries.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kwalificatie` | 560 | van below |
| 90 | enter | `crm` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm |
| 398 | draw | `noodstop>kwalificatie` | 571 |  |
| 969 | travel | `noodstop>kwalificatie` | 2450 | 1× data |
| 3499 | draw | `kwalificatie>crm` | 571 |  |
| 4070 | travel | `kwalificatie>crm` | 2454 | 1× response |
| 6604 | state | `kwalificatie` | 0 | ok |
| 6604 | state | `crm` | 0 | ok |

**Tekstalternatief:** Stap 2 en 3: kwalificeren en routeren. Verschijnt: Kwalificatie, CRM. Een pakketje data reist van Noodstop + ontdubbeling naar Kwalificatie. Een antwoord reist van Kwalificatie naar CRM. Kwalificatie wordt gelukt. CRM wordt gelukt.

### 4. Stap 4: het persoonlijke concept

**Soort:** Techniek · **duur tijdlijn:** 11075 ms · **wat verandert:** Concept, CRM → Concept, Concept → Sam

**Uitleg**

De tweede AI-node schrijft een eerste reactie in de toon van Sam: maximaal 120 woorden, begint met iets specifieks uit de aanvraag, stelt één concrete vraag, geen prijzen, geen beloftes. Het concept gaat naar de concepten-map van Sam. Nooit automatisch verzenden. Faalt de AI-node: geen concept, wel een melding, en de workflow gaat door.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm, concept |
| 308 | draw | `crm>concept` | 685 |  |
| 993 | travel | `crm>concept` | 4300 | 1× data |
| 5373 | draw | `concept>sam` | 722 |  |
| 6095 | travel | `concept>sam` | 4900 | 1× response |
| 11075 | state | `concept` | 0 | ok |

**Tekstalternatief:** Stap 4: het persoonlijke concept. Verschijnt: Concept. Een pakketje data reist van CRM naar Concept. Een antwoord reist van Concept naar Sam. Concept wordt gelukt.

### 5. Stap 5: melding, taak, en het uitzonderingspad

**Soort:** Techniek · **duur tijdlijn:** 8474 ms · **wat verandert:** Melding + taak, CRM → Melding + taak, Melding + taak → Sam

**Uitleg**

Een bericht in het teamkanaal met label, naam en twee links, en een opvolgtaak met deadline de volgende werkdag. Sam opent zijn concepten-map, leest, past een zin aan en verstuurt: zijn eigen mailprogramma is de goedkeuringsstap. Een inzending met een spatie als e-mailadres gaat niet naar het CRM maar naar een melding onvolledige lead.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `team` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm, concept, team |
| 308 | draw | `crm>team` | 685 |  |
| 993 | travel | `crm>team` | 4300 | 1× event |
| 5373 | draw | `team>sam` | 571 |  |
| 5944 | travel | `team>sam` | 2450 | 1× event |
| 8474 | state | `team` | 0 | ok |
| 8474 | state | `sam` | 0 | ok |

**Tekstalternatief:** Stap 5: melding, taak, en het uitzonderingspad. Verschijnt: Melding + taak. Een gebeurtenis reist van CRM naar Melding + taak. Een gebeurtenis reist van Melding + taak naar Sam. Melding + taak wordt gelukt. Sam wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Test met twintig echte aanvragen: zeventien goed, twee ONZEKER, één keer VRAAG waar het OFFERTE had moeten zijn. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm, concept, team |

**Keuze:** Wat pas je aan?

- **Eén zin in de categorieomschrijving** ✓ — Fouten los je op in de omschrijving, niet in het model. Twee keer onzeker waren aanvragen waar Sam zelf ook over twijfelde; dat is precies de bedoeling. *(speelt 3 gebeurtenissen)*
- **Een ander, sterker model kiezen** ✗ — Eén afwijking op twintig is geen modelprobleem. Een scherpere omschrijving van wat een offerte is, kost één zin. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Contactformulier, Sam, Noodstop + ontdubbeling, Kwalificatie, CRM, Concept, Melding + taak.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6060 ms · **wat verandert:** Contactformulier → Noodstop + ontdubbeling, Noodstop + ontdubbeling → Kwalificatie, Kwalificatie → CRM, CRM → Concept, Concept → Sam, CRM → Melding + taak, Melding + taak → Sam

**Uitleg**

Een keten van blokken die je elk al kent; de volgorde en de controles maken hem productierijp. Noodstop en ontdubbeling vooraan, één AI-node die kwalificeert in een vaste vorm, een tweede die een concept schrijft dat nooit automatisch wordt verstuurd, de mens vlak vóór het verzenden, en elk extern systeem met timeout, retries en fallback.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm, concept, team |
| 120 | travel | `formulier>noodstop` | 2454 | 1× request |
| 380 | travel | `noodstop>kwalificatie` | 2450 | 1× request |
| 640 | travel | `kwalificatie>crm` | 2454 | 1× request |
| 900 | travel | `crm>concept` | 4300 | 1× request |
| 1160 | travel | `concept>sam` | 4900 | 1× request |
| 1420 | travel | `crm>team` | 4300 | 1× request |
| 1680 | travel | `team>sam` | 2450 | 1× request |
| 1940 | state | `sam` | 0 | ok |
| 1940 | state | `concept` | 0 | ok |
| 1940 | state | `crm` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Contactformulier naar Noodstop + ontdubbeling. Een vraag reist van Noodstop + ontdubbeling naar Kwalificatie. Een vraag reist van Kwalificatie naar CRM. Een vraag reist van CRM naar Concept. Een vraag reist van Concept naar Sam. Een vraag reist van CRM naar Melding + taak. Een vraag reist van Melding + taak naar Sam. Sam wordt gelukt. Concept wordt gelukt. CRM wordt gelukt.
