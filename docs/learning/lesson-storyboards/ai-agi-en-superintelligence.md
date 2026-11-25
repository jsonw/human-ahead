# Storyboard — AI, AGI en superintelligentie

Scène `ai-agi-en-superintelligence` · versie 1 · les: ai-voor-ondernemers/ai-agi-en-superintelligence · AI voor ondernemers · module "Het nieuwe AI-landschap"

Gegenereerd uit `src/content/scenes/ai-agi-en-superintelligence.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat AI, AGI en superintelligentie betekenen, en waarom alleen de eerste term iets beschrijft dat je kunt kopen.
- Een manier om elke krantenkop of verkooppitch in drie bakjes te sorteren: aangetoond, in ontwikkeling, speculatie.
- Wat je als ondernemer wél kunt doen met onzekerheid over de toekomst.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `collega` | Medewerker | Collega | eisen in een kwartier | (-8.19, 8.19) | — |
| `test` | Test | Eigen test | Studio Noord: een uur | (-2.73, 2.73) | — |
| `demo` | Video | Demo | interieur uit een plattegrond | (2.73, -2.73) | — |
| `podcast` | Transcript | Podcast | 'binnen vijf jaar overbodig' | (8.19, -8.19) | — |
| `speculatie` | Waarschuwing | Speculatie | meningen over de toekomst | (15.26, 4.34) | — |
| `ontwikkeling` | Dashboard | In ontwikkeling | demo's, onderzoek, omstreden | (9.8, 9.8) | — |
| `aangetoond` | Goedkeuring | Aangetoond | werkt nu, zelf te testen | (4.34, 15.26) | — |

## Verbindingen

`collega` → `test` · `test` → `aangetoond` · `demo` → `ontwikkeling` · `demo` → `test` · `podcast` → `speculatie`

## Stappen

### 1. Drie termen, één om te kopen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Aangetoond, Speculatie

**Uitleg**

AI is de verzamelnaam. Wat er vandaag bestaat is zonder uitzondering smalle AI: heel goed in een afgebakend soort taken, zonder algemeen begrip van de wereld. Dit is wat je koopt, test en inzet.
AGI is een hypothetisch systeem dat vrijwel elke intellectuele taak minstens zo goed kan als een mens. Er is geen algemeen aanvaarde definitie; het is een doelstelling, geen product. Superintelligentie is speculatie over wat er na AGI zou kunnen komen. Er is niets om te kopen, te testen of in te plannen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `aangetoond` | 560 | van below |
| 90 | enter | `speculatie` | 560 | van below |
| 0 | focus | `camera` | 900 | op aangetoond, speculatie |
| 398 | state | `aangetoond` | 0 | ok |
| 398 | state | `speculatie` | 0 | warn |

**Tekstalternatief:** Drie termen, één om te kopen. Verschijnt: Aangetoond, Speculatie. Aangetoond wordt gelukt. Speculatie wordt een waarschuwing.

### 2. Beweringen springen van bakje naar bakje

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Collega, Demo, Podcast, In ontwikkeling

**Uitleg**

Deze termen lopen in gesprekken door elkaar. Een nieuw model dat beter scoort op een test wordt 'een stap naar AGI' genoemd. Een gebrekkige chatbot wordt gebruikt als bewijs dat 'AI overschat is'. Beide redeneringen springen van bakje naar bakje. Daarom sorteer je elke bewering in drie bakjes: aangetoond, in ontwikkeling, speculatie.

> **Studio Noord.** Sam krijgt in één week drie dingen te zien: een aangekondigde functie die complete interieurs genereert, een podcast waarin iemand stelt dat interieurontwerpers binnen vijf jaar overbodig zijn, en een collega die met een assistent in een kwartier een programma van eisen uit een rommelig klantgesprek haalt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `collega` | 560 | van below |
| 90 | enter | `demo` | 560 | van below |
| 180 | enter | `podcast` | 560 | van below |
| 270 | enter | `ontwikkeling` | 560 | van below |
| 0 | focus | `camera` | 900 | op aangetoond, speculatie, collega, demo, podcast, ontwikkeling |
| 578 | state | `aangetoond` | 0 | idle |
| 578 | state | `speculatie` | 0 | idle |

**Tekstalternatief:** Beweringen springen van bakje naar bakje. Verschijnt: Collega, Demo, Podcast, In ontwikkeling. Aangetoond wordt rustig. Speculatie wordt rustig.

### 3. Kun je het vandaag zelf uitproberen?

**Soort:** Techniek · **duur tijdlijn:** 4260 ms · **wat verandert:** Eigen test, Collega → Eigen test, Eigen test → Aangetoond

**Uitleg**

Kun je het vandaag zelf uitproberen op een eigen taak? Dan is het aangetoond, en is de enige relevante vraag of het voor jóuw taak werkt. Testen kost een uur.
Het programma van eisen uit het klantgesprek is aangetoond: Sam probeert het dezelfde dag en het werkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `test` | 560 | van below |
| 0 | focus | `camera` | 900 | op aangetoond, speculatie, collega, demo, podcast, ontwikkeling, test |
| 308 | draw | `collega>test` | 592 |  |
| 900 | travel | `collega>test` | 1300 | 1× request |
| 2280 | draw | `test>aangetoond` | 600 |  |
| 2880 | travel | `test>aangetoond` | 1300 | 1× ok |
| 4260 | state | `test` | 0 | ok |
| 4260 | state | `aangetoond` | 0 | ok |

**Tekstalternatief:** Kun je het vandaag zelf uitproberen?. Verschijnt: Eigen test. Een vraag reist van Collega naar Eigen test. Een bevestiging reist van Eigen test naar Aangetoond. Eigen test wordt gelukt. Aangetoond wordt gelukt.

### 4. Een demo is nog geen gereedschap

**Soort:** Techniek · **duur tijdlijn:** 2812 ms · **wat verandert:** Demo · In ontwikkeling, Demo → Eigen test

**Uitleg**

Bestaat het als demo, onderzoeksresultaat of aankondiging, maar nog niet als iets wat jij kunt gebruiken? In ontwikkeling. Interessant om te volgen, niet om op te plannen. Demo's laten het beste geval zien.
De aangekondigde functie is in ontwikkeling: de voorbeelden zijn demo's. Sam vraagt een proefperiode aan en oordeelt op haar eigen plattegronden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op aangetoond, speculatie, collega, demo, podcast, ontwikkeling, test |
| 120 | draw | `demo>ontwikkeling` | 600 |  |
| 840 | draw | `demo>test` | 592 |  |
| 1432 | travel | `demo>test` | 1300 | 1× data |
| 2812 | state | `demo` | 0 | warn |
| 2812 | state | `test` | 0 | busy |

**Tekstalternatief:** Een demo is nog geen gereedschap. Demo hoort bij In ontwikkeling. Een pakketje data reist van Demo naar Eigen test. Demo wordt een waarschuwing. Eigen test wordt bezig.

### 5. 'Binnen een paar jaar' is speculatie

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Podcast · Speculatie

**Uitleg**

Gaat het over wat AI 'binnen een paar jaar' zal kunnen, of over wat het voor de wereld betekent? Speculatie, ook als het van een bekende naam komt. Experts verschillen hier sterk van mening, en dat is een signaal: er is geen feit om te kennen.
Twee woorden die bijna altijd op bakje drie wijzen: 'onvermijdelijk' en 'nooit'. De podcast krijgt geen plek in de planning, wel in een goed gesprek met het team over wat hun vak onderscheidt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op aangetoond, speculatie, collega, demo, podcast, ontwikkeling, test |
| 120 | draw | `podcast>speculatie` | 600 |  |
| 840 | state | `podcast` | 0 | warn |
| 840 | state | `speculatie` | 0 | warn |

**Tekstalternatief:** 'Binnen een paar jaar' is speculatie. Podcast hoort bij Speculatie. Podcast wordt een waarschuwing. Speculatie wordt een waarschuwing.

### 6. Beslis op bakje één

**Soort:** Idee · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Je beslist op bakje één. Je volgt bakje twee. Bakje drie is interessant, maar geen basis voor een investering. Je hoeft niet te weten waar AI over tien jaar staat om te weten wat je er volgende maand mee doet.
Kies op criteria, niet op namen. Vermijd lock-in waar het kan. Herbeoordeel op een vaste datum: elk half jaar een uur. Bouw je oordeel op eigen tests: een uur zelf proberen zegt meer dan tien artikelen.

> **Wat wél een feit is.** Dat modellen de afgelopen jaren snel beter zijn geworden, is aangetoond. Dat die ontwikkeling in hetzelfde tempo doorgaat, is een verwachting. Dat ze ergens uitkomt wat we AGI zouden noemen, is speculatie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op aangetoond, speculatie, collega, demo, podcast, ontwikkeling, test |
| 120 | highlight | `aangetoond` | 260 | aan |
| 120 | state | `aangetoond` | 0 | ok |
| 120 | state | `test` | 0 | ok |
| 120 | state | `podcast` | 0 | waiting |
| 120 | state | `speculatie` | 0 | waiting |
| 1020 | highlight | `aangetoond` | 260 | uit |

**Tekstalternatief:** Beslis op bakje één. Aangetoond wordt gelukt. Eigen test wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een aanbieder zegt dat zijn product 'AGI-niveau' presteert op klantenservice. In welk bakje hoort die claim, en wat vraag je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op aangetoond, speculatie, collega, demo, podcast, ontwikkeling, test |

**Keuze:** Een claim van 'AGI-niveau'. Welk bakje?

- **Speculatie; je vraagt een proef op je eigen klantvragen** ✓ — De term AGI heeft geen aanvaarde definitie, dus de claim zelf is speculatie. Je vraagt om een proef op je eigen klantvragen, want alleen bakje één telt. *(speelt 4 gebeurtenissen)*
- **Aangetoond; het is een product dat je kunt kopen** ✗ — Aangetoond is wat je vandaag zelf kunt uitproberen op een eigen taak. Een claim over 'AGI-niveau' heeft geen aanvaarde definitie; alleen een proef op je eigen klantvragen zegt iets. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Aangetoond, Speculatie, Collega, Demo, Podcast, In ontwikkeling, Eigen test.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Collega → Eigen test, Eigen test → Aangetoond, Demo · In ontwikkeling, Demo → Eigen test, Podcast · Speculatie

**Uitleg**

AI bestaat en is smal; AGI is een hypothetisch doel zonder aanvaarde definitie; superintelligentie is speculatie over wat daarna zou komen. Sorteer elke bewering in drie bakjes: aangetoond (zelf te testen), in ontwikkeling (demo's), speculatie (meningen). Beslis op bakje één, volg bakje twee, laat bakje drie buiten je planning. Omgaan met onzekerheid: criteria boven namen, geen lock-in, vaste herbeoordelingsdatum, eigen tests.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op aangetoond, speculatie, collega, demo, podcast, ontwikkeling, test |
| 120 | travel | `collega>test` | 1300 | 1× request |
| 380 | travel | `test>aangetoond` | 1300 | 1× request |
| 640 | travel | `demo>test` | 1300 | 1× request |
| 900 | state | `collega` | 0 | idle |
| 900 | state | `demo` | 0 | idle |
| 900 | state | `podcast` | 0 | idle |
| 900 | state | `test` | 0 | ok |
| 900 | state | `aangetoond` | 0 | ok |
| 900 | state | `ontwikkeling` | 0 | idle |
| 900 | state | `speculatie` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Collega naar Eigen test. Een vraag reist van Eigen test naar Aangetoond. Demo hoort bij In ontwikkeling. Een vraag reist van Demo naar Eigen test. Podcast hoort bij Speculatie. Collega wordt rustig. Demo wordt rustig. Podcast wordt rustig. Eigen test wordt gelukt. Aangetoond wordt gelukt. In ontwikkeling wordt rustig. Speculatie wordt rustig.
