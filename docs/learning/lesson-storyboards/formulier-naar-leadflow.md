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
| `formulier` | Trigger | Contactformulier | webhook | (-12.23, 3.2) | — |
| `noodstop` | Grens | Noodstop + ontdubbeling | AAN? id nieuw? | (-7.09, -1.94) | — |
| `kwalificatie` | Triage | Kwalificatie | één AI-stap, vijf regels | (-1.94, -7.09) | — |
| `crm` | CRM | CRM | zoek of maak contact | (3.2, -12.23) | — |
| `concept` | Antwoord | Concept | toon van Sam | (9.66, -0.63) | — |
| `team` | Chat | Melding + taak |  | (4.51, 4.51) | — |
| `sam` | Ondernemer | Sam | leest, past aan, verstuurt | (-0.63, 9.66) | — |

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

**Soort:** Techniek · **duur tijdlijn:** 2216 ms · **wat verandert:** Noodstop + ontdubbeling, Contactformulier → Noodstop + ontdubbeling

**Uitleg**

De webhook-trigger krijgt het productieadres van het formulier. Direct daarna twee logica-nodes: is de cel Leadflow actief op AAN, en is het inzending-id nieuw? Het id wordt weggeschreven vóórdat er verder iets gebeurt; twee inzendingen binnen een seconde, de tweede stopt. Dan de eerste logregel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `noodstop` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop |
| 308 | draw | `formulier>noodstop` | 528 |  |
| 836 | travel | `formulier>noodstop` | 1300 | 1× event |
| 2216 | state | `noodstop` | 0 | ok |

**Tekstalternatief:** Stap 1: trigger, noodstop, ontdubbeling. Verschijnt: Noodstop + ontdubbeling. Een gebeurtenis reist van Contactformulier naar Noodstop + ontdubbeling. Noodstop + ontdubbeling wordt gelukt.

### 3. Stap 2 en 3: kwalificeren en routeren

**Soort:** Techniek · **duur tijdlijn:** 4214 ms · **wat verandert:** Kwalificatie, CRM, Noodstop + ontdubbeling → Kwalificatie, Kwalificatie → CRM

**Uitleg**

Eén AI-node classificeert en extraheert tegelijk, in precies vijf regels: categorie, type ruimte, locatie, omvang, urgentie. De node erna controleert of de categorie bestaat; anders wordt het ONZEKER. Leverancier: stop. Particulier: standaardconcept. Onzeker: melding, lees zelf. Offerte en vraag gaan door naar het CRM, met timeout 20 seconden en drie retries.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kwalificatie` | 560 | van below |
| 90 | enter | `crm` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm |
| 398 | draw | `noodstop>kwalificatie` | 528 |  |
| 926 | travel | `noodstop>kwalificatie` | 1300 | 1× data |
| 2306 | draw | `kwalificatie>crm` | 528 |  |
| 2834 | travel | `kwalificatie>crm` | 1300 | 1× response |
| 4214 | state | `kwalificatie` | 0 | ok |
| 4214 | state | `crm` | 0 | ok |

**Tekstalternatief:** Stap 2 en 3: kwalificeren en routeren. Verschijnt: Kwalificatie, CRM. Een pakketje data reist van Noodstop + ontdubbeling naar Kwalificatie. Een antwoord reist van Kwalificatie naar CRM. Kwalificatie wordt gelukt. CRM wordt gelukt.

### 4. Stap 4: het persoonlijke concept

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Concept, CRM → Concept, Concept → Sam

**Uitleg**

De tweede AI-node schrijft een eerste reactie in de toon van Sam: maximaal 120 woorden, begint met iets specifieks uit de aanvraag, stelt één concrete vraag, geen prijzen, geen beloftes. Het concept gaat naar de concepten-map van Sam. Nooit automatisch verzenden. Faalt de AI-node: geen concept, wel een melding, en de workflow gaat door.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm, concept |
| 308 | draw | `crm>concept` | 600 |  |
| 908 | travel | `crm>concept` | 1300 | 1× data |
| 2288 | draw | `concept>sam` | 600 |  |
| 2888 | travel | `concept>sam` | 1300 | 1× response |
| 4268 | state | `concept` | 0 | ok |

**Tekstalternatief:** Stap 4: het persoonlijke concept. Verschijnt: Concept. Een pakketje data reist van CRM naar Concept. Een antwoord reist van Concept naar Sam. Concept wordt gelukt.

### 5. Stap 5: melding, taak, en het uitzonderingspad

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** Melding + taak, CRM → Melding + taak, Melding + taak → Sam

**Uitleg**

Een bericht in het teamkanaal met label, naam en twee links, en een opvolgtaak met deadline de volgende werkdag. Sam opent zijn concepten-map, leest, past een zin aan en verstuurt: zijn eigen mailprogramma is de goedkeuringsstap. Een inzending met een spatie als e-mailadres gaat niet naar het CRM maar naar een melding onvolledige lead.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `team` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm, concept, team |
| 308 | draw | `crm>team` | 600 |  |
| 908 | travel | `crm>team` | 1300 | 1× event |
| 2288 | draw | `team>sam` | 528 |  |
| 2816 | travel | `team>sam` | 1300 | 1× event |
| 4196 | state | `team` | 0 | ok |
| 4196 | state | `sam` | 0 | ok |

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

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Contactformulier → Noodstop + ontdubbeling, Noodstop + ontdubbeling → Kwalificatie, Kwalificatie → CRM, CRM → Concept, Concept → Sam, CRM → Melding + taak, Melding + taak → Sam

**Uitleg**

Een keten van blokken die je elk al kent; de volgorde en de controles maken hem productierijp. Noodstop en ontdubbeling vooraan, één AI-node die kwalificeert in een vaste vorm, een tweede die een concept schrijft dat nooit automatisch wordt verstuurd, de mens vlak vóór het verzenden, en elk extern systeem met timeout, retries en fallback.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, sam, noodstop, kwalificatie, crm, concept, team |
| 120 | travel | `formulier>noodstop` | 1300 | 1× request |
| 380 | travel | `noodstop>kwalificatie` | 1300 | 1× request |
| 640 | travel | `kwalificatie>crm` | 1300 | 1× request |
| 900 | travel | `crm>concept` | 1300 | 1× request |
| 1160 | travel | `concept>sam` | 1300 | 1× request |
| 1420 | travel | `crm>team` | 1300 | 1× request |
| 1680 | travel | `team>sam` | 1300 | 1× request |
| 1940 | state | `sam` | 0 | ok |
| 1940 | state | `concept` | 0 | ok |
| 1940 | state | `crm` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Contactformulier naar Noodstop + ontdubbeling. Een vraag reist van Noodstop + ontdubbeling naar Kwalificatie. Een vraag reist van Kwalificatie naar CRM. Een vraag reist van CRM naar Concept. Een vraag reist van Concept naar Sam. Een vraag reist van CRM naar Melding + taak. Een vraag reist van Melding + taak naar Sam. Sam wordt gelukt. Concept wordt gelukt. CRM wordt gelukt.
