# Storyboard — Van tool-first naar probleem-first

Scène `probleem-first` · versie 1 · les: ai-operating-system/van-tool-first-naar-probleem-first · AI Operating System voor je bedrijf · module "Stop met losse tools"

Gegenereerd uit `src/content/scenes/probleem-first.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Het verschil tussen tool-first en probleem-first, en waarom het eerste zo verleidelijk is.
- De drie vragen waarmee een probleem-first aanpak begint.
- Hoe je losse experimenten omzet in een manier van werken.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `tool` | App | Nieuwe tool | licentie, en dan? | (-10.78, 2.82) | — |
| `team` | Team | Drie collega's | in hun woorden | (-6.24, -1.71) | — |
| `verlies` | Rapport | Tijdverlies | welk proces, hoe vaak, hoeveel | (-1.71, -6.24) | — |
| `herhalend` | Workflow | Herhalend? | voorspelbaar, elke week | (2.82, -10.78) | — |
| `experiment` | Test | Kleinste experiment | één taak, één week, één meting | (8.51, -0.56) | — |
| `bestaand` | Services | Wat je al hebt | vaak heb je de tool al | (3.98, 3.98) | — |
| `afspraak` | Overleg | Betere afspraak | geen AI-probleem | (-0.56, 8.51) | — |

## Verbindingen

`team` → `verlies` · `verlies` → `herhalend` · `herhalend` → `experiment` · `experiment` → `bestaand` · `experiment` → `afspraak`

## Stappen

### 1. Tool-first: natuurlijk, maar het schaalt niet

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Nieuwe tool

**Uitleg**

Er verschijnt een tool, iemand is enthousiast, er komt een licentie, en daarna zoekt men wat je ermee kunt. Niet dom; nieuwsgierigheid. Maar na een jaar heb je vijf tools, drie overlappen, en de directie vraagt wat het heeft opgeleverd. 'We hebben nu Copilot' is een aankoop, geen antwoord op een vraag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tool` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool |
| 308 | state | `tool` | 0 | warn |

**Tekstalternatief:** Tool-first: natuurlijk, maar het schaalt niet. Verschijnt: Nieuwe tool. Nieuwe tool wordt een waarschuwing.

### 2. Vraag 1: waar verliezen we tijd, geld of kwaliteit?

**Soort:** Techniek · **duur tijdlijn:** 2306 ms · **wat verandert:** Drie collega's, Tijdverlies, Drie collega's → Tijdverlies

**Uitleg**

Niet in het algemeen, maar concreet: welk proces, welke taak, hoe vaak, hoeveel. Vraag drie mensen uit verschillende rollen waar ze elke week de meeste tijd verliezen aan iets dat elke keer hetzelfde is. Schrijf het op in hun woorden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `team` | 560 | van below |
| 90 | enter | `verlies` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, team, verlies |
| 398 | draw | `team>verlies` | 528 |  |
| 926 | travel | `team>verlies` | 1300 | 1× data |
| 2306 | state | `team` | 0 | ok |
| 2306 | state | `verlies` | 0 | ok |
| 2306 | state | `tool` | 0 | waiting |

**Tekstalternatief:** Vraag 1: waar verliezen we tijd, geld of kwaliteit?. Verschijnt: Drie collega's, Tijdverlies. Een pakketje data reist van Drie collega's naar Tijdverlies. Drie collega's wordt gelukt. Tijdverlies wordt gelukt.

### 3. Vraag 2: is het herhalend en voorspelbaar?

**Soort:** Techniek · **duur tijdlijn:** 956 ms · **wat verandert:** Herhalend?, Tijdverlies → Herhalend?

**Uitleg**

Alleen dan loont automatiseren of standaardiseren. Eenmalige problemen los je anders op. Problemen zijn vaag en ongemakkelijk; tools zijn concreet en opwindend. Daarom begint dit bij het ongemakkelijke deel: het is het enige deel dat werkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `herhalend` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, team, verlies, herhalend |
| 308 | draw | `verlies>herhalend` | 528 |  |
| 956 | state | `herhalend` | 0 | ok |

**Tekstalternatief:** Vraag 2: is het herhalend en voorspelbaar?. Verschijnt: Herhalend?. Tijdverlies leidt naar Herhalend?. Herhalend? wordt gelukt.

### 4. Vraag 3: wat is het kleinste experiment?

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Kleinste experiment, Herhalend? → Kleinste experiment

**Uitleg**

Niet een tool uitrollen, maar één taak, één week, één meting vooraf en achteraf. Pas na die drie vragen komt de tool. En vaak blijkt dan dat je er al een hebt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `experiment` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, team, verlies, herhalend, experiment |
| 308 | draw | `herhalend>experiment` | 600 |  |
| 1028 | state | `experiment` | 0 | ok |

**Tekstalternatief:** Vraag 3: wat is het kleinste experiment?. Verschijnt: Kleinste experiment. Herhalend? leidt naar Kleinste experiment. Kleinste experiment wordt gelukt.

### 5. Koppel tools aan problemen, niet andersom

**Soort:** Voorbeeld · **duur tijdlijn:** 1766 ms · **wat verandert:** Wat je al hebt, Betere afspraak, Kleinste experiment → Wat je al hebt, Kleinste experiment → Betere afspraak

**Uitleg**

De groothandel met drie licenties en een onbekend resultaat: offertes overtypen bleek oplosbaar met de Copilot die ze al hadden, mits iemand een vaste werkwijze opzet. Facturen matchen was geen AI-probleem maar een koppelingsprobleem. Levertijdvragen vroegen om een kennisbank vóór welke tool dan ook. Geen nieuwe tool; wel drie projecten, waarvan één deze week start.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bestaand` | 560 | van below |
| 90 | enter | `afspraak` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, team, verlies, herhalend, experiment, bestaand, afspraak |
| 398 | draw | `experiment>bestaand` | 528 |  |
| 1046 | draw | `experiment>afspraak` | 600 |  |
| 1766 | state | `bestaand` | 0 | ok |
| 1766 | state | `afspraak` | 0 | ok |

**Tekstalternatief:** Koppel tools aan problemen, niet andersom. Verschijnt: Wat je al hebt, Betere afspraak. Kleinste experiment leidt naar Wat je al hebt. Kleinste experiment leidt naar Betere afspraak. Wat je al hebt wordt gelukt. Betere afspraak wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De kennisbank zegt op drie plekken iets anders, en de directeur wil nóg een tool voor 'AI in de klantenservice'. Wat eerst?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tool, team, verlies, herhalend, experiment, bestaand, afspraak |

**Keuze:** Wat doe je eerst?

- **Het probleem: de kennis klopt niet. Een document en een eigenaar** ✓ — Dat los je op met een afspraak, niet met een abonnement. Daarna past elke tool. *(speelt 3 gebeurtenissen)*
- **De tool: dan hebben we tenminste iets** ✗ — Dat is tool-first. Een bot op kennis die niet klopt, geeft foute antwoorden met zelfvertrouwen, en de directie vraagt over een jaar wat het heeft opgeleverd. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Nieuwe tool, Drie collega's, Tijdverlies, Herhalend?, Kleinste experiment, Wat je al hebt, Betere afspraak.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1420 ms · **wat verandert:** Drie collega's → Tijdverlies, Tijdverlies → Herhalend?, Herhalend? → Kleinste experiment, Kleinste experiment → Wat je al hebt, Kleinste experiment → Betere afspraak

**Uitleg**

Tool-first is natuurlijk maar schaalt niet; probleem-first begint bij tijdverlies. Drie vragen: waar verliezen we, is het herhalend, wat is het kleinste experiment? Inventariseer eerlijk wat er al gebruikt wordt, ook onofficieel. Vaak heb je de tool al; vaak is het geen AI-probleem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tool, team, verlies, herhalend, experiment, bestaand, afspraak |
| 120 | travel | `team>verlies` | 1300 | 1× request |
| 380 | state | `experiment` | 0 | ok |
| 380 | state | `tool` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Drie collega's naar Tijdverlies. Tijdverlies leidt naar Herhalend?. Herhalend? leidt naar Kleinste experiment. Kleinste experiment leidt naar Wat je al hebt. Kleinste experiment leidt naar Betere afspraak. Kleinste experiment wordt gelukt. Nieuwe tool wordt rustig.
