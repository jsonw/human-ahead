# Storyboard — Van werkend naar overdraagbaar

Scène `eindproject-my-first-ai-automation` · versie 1 · les: ai-automatiseren/eindproject-my-first-ai-automation · Automatiseren met AI, n8n & Make · module "Bouwen"

Gegenereerd uit `src/content/scenes/eindproject-my-first-ai-automation.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een architectuurcanvas en een werkende workflow, met de uitzonderingen aantoonbaar getest.
- Een betrouwbaarheidschecklist waarin elk punt één regel bewijs heeft.
- Documentatie op één pagina en een noodstop die een tweede persoon zelf heeft bediend.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `workflow` | Workflow | Werkende workflow | minstens een week in productie | (0, 0) | — |
| `canvas` | Canvas | Architectuurcanvas | zes blokken, echte veldnamen | (-12.32, 0.28) | — |
| `bewijs` | Map | Zes schermafbeeldingen | je regressietest | (-6.02, -6.02) | — |
| `checklist` | Test | Betrouwbaarheid | acht punten, elk met bewijs | (0.28, -12.32) | — |
| `doc` | Document | Documentatie | één pagina voor een collega | (0.98, 13.58) | — |
| `collega` | Medewerker | Tweede persoon | heeft de noodstop geoefend | (8.96, 8.96) | — |
| `noodstop` | Grens | Noodstop | zonder platformtoegang | (13.58, 0.98) | — |

## Verbindingen

`canvas` → `workflow` · `bewijs` → `workflow` · `checklist` → `workflow` · `bewijs` → `checklist` · `canvas` → `doc` · `doc` → `collega` · `noodstop` → `workflow` · `collega` → `noodstop`

## Stappen

### 1. Hobbyproject of productie

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Werkende workflow, Tweede persoon

**Uitleg**

Een workflow die werkt op jouw laptop, in jouw hoofd, met jouw kennis van waar alles staat, is een hobbyproject. Een workflow die een collega kan uitleggen, stopzetten en herstarten zonder jou te bellen, is in productie. Het eindproject is die stap: vijf dingen, en ze horen bij elkaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `workflow` | 560 | van below |
| 90 | enter | `collega` | 560 | van below |
| 0 | focus | `camera` | 900 | op workflow, collega |
| 398 | state | `workflow` | 0 | ok |

**Tekstalternatief:** Hobbyproject of productie. Verschijnt: Werkende workflow, Tweede persoon. Werkende workflow wordt gelukt.

### 2. Het architectuurcanvas

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Architectuurcanvas, Architectuurcanvas · Werkende workflow

**Uitleg**

Vul het canvas in vanuit je werkende flow, niet vanuit je plan van module 1. De trigger precies, de velden met hun echte veldnamen, de beslissingen en categorieën, de acties in volgorde, de output, en alle uitzonderingspaden die je hebt gebouwd.
Leg het naast je tekening uit module 1. De verschillen zijn de dingen die je tijdens het bouwen hebt ontdekt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `canvas` | 560 | van below |
| 0 | focus | `camera` | 900 | op workflow, collega, canvas |
| 308 | draw | `canvas>workflow` | 600 |  |
| 1028 | state | `canvas` | 0 | ok |

**Tekstalternatief:** Het architectuurcanvas. Verschijnt: Architectuurcanvas. Architectuurcanvas hoort bij Werkende workflow. Architectuurcanvas wordt gelukt.

### 3. Bewijs van het uitzonderingspad

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Zes schermafbeeldingen, Zes schermafbeeldingen · Werkende workflow

**Uitleg**

Veroorzaak de uitzonderingen één voor één en maak van elk een schermafbeelding van de logregel: dubbele inzending, noodstop UIT, ongeldig e-mailadres, ONZEKER, CRM onbereikbaar, AI-stap onbereikbaar.
Dit is geen bureaucratie. Wie over een half jaar iets wijzigt, kan deze zes opnieuw veroorzaken en zien of alles nog werkt.

**Meetwaarden:** Uitzonderingen veroorzaakt = zes, elk met een logregel

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bewijs` | 560 | van below |
| 0 | focus | `camera` | 900 | op workflow, collega, canvas, bewijs |
| 308 | draw | `bewijs>workflow` | 600 |  |
| 1028 | state | `bewijs` | 0 | ok |

**Tekstalternatief:** Bewijs van het uitzonderingspad. Verschijnt: Zes schermafbeeldingen. Zes schermafbeeldingen hoort bij Werkende workflow. Zes schermafbeeldingen wordt gelukt.

### 4. De checklist, elk punt met bewijs

**Soort:** Techniek · **duur tijdlijn:** 1748 ms · **wat verandert:** Betrouwbaarheid, Betrouwbaarheid · Werkende workflow, Zes schermafbeeldingen · Betrouwbaarheid

**Uitleg**

Retries, logging, timeouts, ontdubbeling, goedkeuring, fallback, kosten, noodstop. Zet bij elk punt één regel bewijs: waar het zit en hoe je het hebt getest. Bijvoorbeeld: 'Retries: CRM-node, 3x, getest met ongeldige sleutel op 3 oktober.'
Een punt dat je niet kunt onderbouwen, is niet afgevinkt. Dat is geen falen; het is je takenlijst voor volgende week.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `checklist` | 560 | van below |
| 0 | focus | `camera` | 900 | op workflow, collega, canvas, bewijs, checklist |
| 308 | draw | `checklist>workflow` | 600 |  |
| 1028 | draw | `bewijs>checklist` | 600 |  |
| 1748 | state | `checklist` | 0 | ok |

**Tekstalternatief:** De checklist, elk punt met bewijs. Verschijnt: Betrouwbaarheid. Betrouwbaarheid hoort bij Werkende workflow. Zes schermafbeeldingen hoort bij Betrouwbaarheid. Betrouwbaarheid wordt gelukt.

### 5. Documentatie voor een collega

**Soort:** Techniek · **duur tijdlijn:** 3008 ms · **wat verandert:** Documentatie, Architectuurcanvas → Documentatie, Documentatie → Tweede persoon

**Uitleg**

Eén pagina, voor iemand die de cursus niet heeft gedaan: wat doet het in drie zinnen, waar staat alles, de normale dag, wat te doen bij elke soort melding, de noodstop, en wat je nooit doet.
Laat de pagina lezen door de collega die hem moet kunnen gebruiken. Elke vraag die diegene stelt, is een zin die ontbreekt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `doc` | 560 | van below |
| 0 | focus | `camera` | 900 | op workflow, collega, canvas, bewijs, checklist, doc |
| 308 | draw | `canvas>doc` | 600 |  |
| 1028 | draw | `doc>collega` | 600 |  |
| 1628 | travel | `doc>collega` | 1300 | 1× data |
| 3008 | state | `doc` | 0 | ok |

**Tekstalternatief:** Documentatie voor een collega. Verschijnt: Documentatie. Architectuurcanvas leidt naar Documentatie. Een pakketje data reist van Documentatie naar Tweede persoon. Documentatie wordt gelukt.

### 6. De noodstop overdragen

**Soort:** Techniek · **duur tijdlijn:** 4168 ms · **wat verandert:** Noodstop, Noodstop · Werkende workflow, Tweede persoon → Noodstop

**Uitleg**

Loop met een collega naar de plek waar de noodstop staat. Laat diegene de schakelaar zelf op UIT zetten, een testinzending sturen, de logregel 'gestopt' zien, en hem terugzetten.
Noteer onder de documentatie de naam van de tweede persoon en de datum waarop die het heeft geoefend.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `noodstop` | 560 | van below |
| 0 | focus | `camera` | 900 | op workflow, collega, canvas, bewijs, checklist, doc, noodstop |
| 308 | highlight | `collega` | 260 | aan |
| 308 | draw | `noodstop>workflow` | 600 |  |
| 1028 | draw | `collega>noodstop` | 600 |  |
| 1628 | travel | `collega>noodstop` | 1300 | 1× request |
| 3008 | state | `noodstop` | 0 | ok |
| 3008 | state | `collega` | 0 | ok |
| 3908 | highlight | `collega` | 260 | uit |

**Tekstalternatief:** De noodstop overdragen. Verschijnt: Noodstop. Noodstop hoort bij Werkende workflow. Een vraag reist van Tweede persoon naar Noodstop. Noodstop wordt gelukt. Tweede persoon wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Morgenochtend belt een klant dat hij twee mails kreeg, en jij bent niet bereikbaar. Wat moet je collega dan doen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op workflow, collega, canvas, bewijs, checklist, doc, noodstop |

**Keuze:** Twee mails bij een klant, jij bent weg. Wat doet je collega?

- **Noodstop om, melding in het storingskanaal, en wachten** ✓ — Dat is het antwoord dat het moet zijn. Bij dubbele berichten naar klanten gebruik je de noodstop zonder eerst te overleggen. *(speelt 6 gebeurtenissen)*
- **Jou blijven proberen te bereiken voordat er iets gebeurt** ✗ — Als er twijfel is, is de documentatie nog niet af of staat de schakelaar op de verkeerde plek. De flow moet stoppen zonder jou. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Werkende workflow, Tweede persoon, Architectuurcanvas, Zes schermafbeeldingen, Betrouwbaarheid, Documentatie, Noodstop.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Architectuurcanvas · Werkende workflow, Zes schermafbeeldingen · Werkende workflow, Betrouwbaarheid · Werkende workflow, Zes schermafbeeldingen · Betrouwbaarheid, Architectuurcanvas → Documentatie, Documentatie → Tweede persoon, Noodstop · Werkende workflow, Tweede persoon → Noodstop

**Uitleg**

Van werkend naar overdraagbaar: canvas, bewijs van de uitzonderingen, checklist met bewijs, documentatie op één pagina, een noodstop die iemand anders heeft geoefend. Kijk na een week terug in de log met vier vragen: juiste labels, concepten zonder aanpassing, onvoorziene uitzonderingen, tijd per lead tegenover je nulmeting. Daarna elke maand een half uur.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op workflow, collega, canvas, bewijs, checklist, doc, noodstop |
| 120 | travel | `doc>collega` | 1300 | 1× request |
| 380 | travel | `collega>noodstop` | 1300 | 1× request |
| 640 | state | `workflow` | 0 | ok |
| 640 | state | `canvas` | 0 | ok |
| 640 | state | `bewijs` | 0 | ok |
| 640 | state | `checklist` | 0 | ok |
| 640 | state | `doc` | 0 | ok |
| 640 | state | `noodstop` | 0 | ok |
| 640 | state | `collega` | 0 | ok |

**Tekstalternatief:** Samengevat. Architectuurcanvas hoort bij Werkende workflow. Zes schermafbeeldingen hoort bij Werkende workflow. Betrouwbaarheid hoort bij Werkende workflow. Zes schermafbeeldingen hoort bij Betrouwbaarheid. Architectuurcanvas leidt naar Documentatie. Een vraag reist van Documentatie naar Tweede persoon. Noodstop hoort bij Werkende workflow. Een vraag reist van Tweede persoon naar Noodstop. Werkende workflow wordt gelukt. Architectuurcanvas wordt gelukt. Zes schermafbeeldingen wordt gelukt. Betrouwbaarheid wordt gelukt. Documentatie wordt gelukt. Noodstop wordt gelukt. Tweede persoon wordt gelukt.
