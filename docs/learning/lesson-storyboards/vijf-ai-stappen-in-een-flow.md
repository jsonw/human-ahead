# Storyboard — Vijf plekken voor een AI-stap

Scène `vijf-ai-stappen-in-een-flow` · versie 1 · les: ai-automatiseren/classificeren-samenvatten-routeren-extraheren-concepten · Automatiseren met AI, n8n & Make · module "AI toevoegen"

Gegenereerd uit `src/content/scenes/vijf-ai-stappen-in-een-flow.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf plekken waar een AI-stap een workflow slimmer maakt, en wat ze gemeen hebben.
- Per plek de controle die erbij hoort, want een model voorspelt en beslist niet.
- Hoe je een AI-stap zó vraagt dat de volgende node het antwoord kan lezen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `formulier` | Trigger | Formulier verstuurd |  | (-8.16, 2.14) | — |
| `classificeer` | Triage | Classificeren | één label, of onzeker | (-4.72, -1.29) | — |
| `extraheer` | Fragmenten | Extraheren | velden, leeg als niet gevonden | (-1.29, -4.72) | — |
| `controle` | Grens | Controle | past het antwoord in de vorm? | (2.14, -8.16) | — |
| `crm` | CRM | CRM |  | (6.44, -0.42) | — |
| `concept` | Antwoord | Concept | nooit automatisch verzenden | (3.01, 3.01) | — |
| `mens` | Medewerker | Collega | leest en verstuurt | (-0.42, 6.44) | — |

## Verbindingen

`formulier` → `classificeer` · `classificeer` → `controle` · `controle` → `crm` · `controle` → `mens` · `formulier` → `extraheer` · `extraheer` → `controle` · `extraheer` → `concept` · `concept` → `mens` · `classificeer` → `crm` · `mens` → `crm`

## Stappen

### 1. Eén node, een vaste antwoordvorm

**Soort:** Idee · **duur tijdlijn:** 9219 ms · **wat verandert:** Formulier verstuurd, Classificeren, Controle, Formulier verstuurd → Classificeren, Classificeren → Controle

**Uitleg**

Vaste regels werken zolang de input gestructureerd is. Zodra er mensentaal binnenkomt, houden regels op; daar komt het model. Maar in een workflow leest geen mens het antwoord voordat de volgende stap het gebruikt. Daarom dwing je de vorm af: een label uit een lijst, een getal, een korte tekst. Vrije tekst is voor een workflow ruis.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 90 | enter | `classificeer` | 560 | van below |
| 180 | enter | `controle` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, classificeer, controle |
| 488 | draw | `formulier>classificeer` | 571 |  |
| 1059 | travel | `formulier>classificeer` | 2454 | 1× data |
| 3593 | draw | `classificeer>controle` | 722 |  |
| 4315 | travel | `classificeer>controle` | 4904 | 1× response |

**Tekstalternatief:** Eén node, een vaste antwoordvorm. Verschijnt: Formulier verstuurd, Classificeren, Controle. Een pakketje data reist van Formulier verstuurd naar Classificeren. Een antwoord reist van Classificeren naar Controle.

### 2. Classificeren en routeren

**Soort:** Techniek · **duur tijdlijn:** 12470 ms · **wat verandert:** CRM, Collega, Controle → CRM, Controle → Collega

**Uitleg**

Begin hier. De vraag is klein: offerteaanvraag, vraag, klacht, factuur of overig? Het antwoord is één woord uit een vaste lijst, plus de categorie onzeker die naar een mens gaat. Routeren is classificeren met een actie eraan: dit gaat naar Sam. Werk met een vaste lijst en een fallback-ontvanger.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `crm` | 560 | van below |
| 90 | enter | `mens` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, classificeer, controle, crm, mens |
| 398 | draw | `controle>crm` | 685 |  |
| 1083 | travel | `controle>crm` | 4300 | 1× ok |
| 5463 | draw | `controle>mens` | 798 |  |
| 6261 | travel | `controle>mens` | 6129 | 1× event |
| 12470 | state | `controle` | 0 | ok |
| 12470 | state | `classificeer` | 0 | ok |

**Tekstalternatief:** Classificeren en routeren. Verschijnt: CRM, Collega. Een bevestiging reist van Controle naar CRM. Een gebeurtenis reist van Controle naar Collega. Controle wordt gelukt. Classificeren wordt gelukt.

### 3. Extraheren: waar het het vaakst misgaat

**Soort:** Probleem · **duur tijdlijn:** 9119 ms · **wat verandert:** Extraheren, Formulier verstuurd → Extraheren, Extraheren → Controle

**Uitleg**

Een bedrag van 1.250,00 ziet er net zo stellig uit als 12.500,00. Een model leest; het rekent niet en het weet niet of het goed las. Bij geld, data en nummers hoort altijd een bevestiging door een mens of een harde controle vóór er iets wordt geboekt. Laat een veld leeg als het er niet staat. Gok niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `extraheer` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, classificeer, controle, crm, mens, extraheer |
| 308 | draw | `formulier>extraheer` | 722 |  |
| 1030 | travel | `formulier>extraheer` | 4904 | 1× data |
| 6014 | draw | `extraheer>controle` | 571 |  |
| 6585 | travel | `extraheer>controle` | 2454 | 1× response |
| 9119 | state | `extraheer` | 0 | warn |

**Tekstalternatief:** Extraheren: waar het het vaakst misgaat. Verschijnt: Extraheren. Een pakketje data reist van Formulier verstuurd naar Extraheren. Een antwoord reist van Extraheren naar Controle. Extraheren wordt een waarschuwing.

### 4. Samenvatten en concepten

**Soort:** Techniek · **duur tijdlijn:** 8470 ms · **wat verandert:** Concept, Extraheren → Concept, Concept → Collega

**Uitleg**

Samenvatten loont bij lange input: drie regels, dan besluiten, dan acties, met de bron erbij. Concepten winnen de meeste tijd: een antwoord dat een medewerker in twintig seconden leest en met één aanpassing verstuurt. De regel is absoluut: het concept komt in de concepten-map, nooit direct bij de klant.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, classificeer, controle, crm, mens, extraheer, concept |
| 308 | draw | `extraheer>concept` | 685 |  |
| 993 | travel | `extraheer>concept` | 4296 | 1× data |
| 5369 | draw | `concept>mens` | 571 |  |
| 5940 | travel | `concept>mens` | 2450 | 1× response |
| 8470 | state | `concept` | 0 | ok |
| 8470 | state | `mens` | 0 | ok |
| 8470 | state | `extraheer` | 0 | ok |

**Tekstalternatief:** Samenvatten en concepten. Verschijnt: Concept. Een pakketje data reist van Extraheren naar Concept. Een antwoord reist van Concept naar Collega. Concept wordt gelukt. Collega wordt gelukt. Extraheren wordt gelukt.

### 5. Mira: drie soorten berichten plus onzeker

**Soort:** Voorbeeld · **duur tijdlijn:** 10883 ms · **wat verandert:** Classificeren → CRM, Collega → CRM

**Uitleg**

Aanmeldingen krijgen een geëxtraheerde samenvatting in haar CRM en een conceptantwoord in haar toon. Vragen krijgen een concept op basis van haar FAQ. Leveranciers krijgen niets. Onzeker gaat ongewijzigd naar haar inbox. Ze leest en verstuurt elk concept zelf; dat is bij haar werk geen beperking maar het product.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, classificeer, controle, crm, mens, extraheer, concept |
| 120 | draw | `classificeer>crm` | 685 |  |
| 805 | travel | `classificeer>crm` | 4296 | 1× data |
| 5181 | draw | `mens>crm` | 722 |  |
| 5903 | travel | `mens>crm` | 4900 | 1× ok |
| 10883 | state | `crm` | 0 | ok |

**Tekstalternatief:** Mira: drie soorten berichten plus onzeker. Een pakketje data reist van Classificeren naar CRM. Een bevestiging reist van Collega naar CRM. CRM wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je laat AI het factuurbedrag uit e-mails halen en direct in je boekhouding zetten. Wat ontbreekt?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, classificeer, controle, crm, mens, extraheer, concept |

**Keuze:** Wat ontbreekt?

- **Een bevestiging door een mens of een harde controle vóór het boeken** ✓ — Extractie is nuttig, maar een model voorspelt. Bij geld en cijfers altijd een controlestap voordat er iets wordt geboekt. *(speelt 3 gebeurtenissen)*
- **Niets, het bedrag ziet er zeker uit** ✗ — Dat is precies het gevaar van extractie: het antwoord ziet er altijd zeker uit, ook als het verkeerd las. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Formulier verstuurd, Classificeren, Controle, CRM, Collega, Extraheren, Concept.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 7360 ms · **wat verandert:** Formulier verstuurd → Classificeren, Classificeren → Controle, Controle → CRM, Controle → Collega, Formulier verstuurd → Extraheren, Extraheren → Controle, Extraheren → Concept, Concept → Collega, Classificeren → CRM, Collega → CRM

**Uitleg**

Vijf plekken: classificeren, samenvatten, routeren, extraheren, concepten. Begin met classificeren. Elke AI-stap krijgt een afgebakende vraag, geeft een antwoord in een vaste vorm, en de volgende node controleert of het past. Twijfel gaat naar een mens; geld wordt bevestigd vóór het boeken; concepten worden gelezen vóór het verzenden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, classificeer, controle, crm, mens, extraheer, concept |
| 120 | travel | `formulier>classificeer` | 2454 | 1× request |
| 380 | travel | `classificeer>controle` | 4904 | 1× request |
| 640 | travel | `controle>crm` | 4300 | 1× request |
| 900 | travel | `controle>mens` | 6129 | 1× request |
| 1160 | travel | `formulier>extraheer` | 4904 | 1× request |
| 1420 | travel | `extraheer>controle` | 2454 | 1× request |
| 1680 | travel | `extraheer>concept` | 4296 | 1× request |
| 1940 | travel | `concept>mens` | 2450 | 1× request |
| 2200 | travel | `classificeer>crm` | 4296 | 1× request |
| 2460 | travel | `mens>crm` | 4900 | 1× request |
| 2720 | state | `controle` | 0 | ok |
| 2720 | state | `mens` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Formulier verstuurd naar Classificeren. Een vraag reist van Classificeren naar Controle. Een vraag reist van Controle naar CRM. Een vraag reist van Controle naar Collega. Een vraag reist van Formulier verstuurd naar Extraheren. Een vraag reist van Extraheren naar Controle. Een vraag reist van Extraheren naar Concept. Een vraag reist van Concept naar Collega. Een vraag reist van Classificeren naar CRM. Een vraag reist van Collega naar CRM. Controle wordt gelukt. Collega wordt gelukt.
