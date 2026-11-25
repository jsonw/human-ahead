# Storyboard — Grenzen, technische schuld en beveiliging

Scène `grenzen-technische-schuld-en-beveiliging` · versie 1 · les: bouwen-met-ai/grenzen-technische-schuld-en-beveiliging · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "AI verandert hoe software wordt gemaakt"

Gegenereerd uit `src/content/scenes/grenzen-technische-schuld-en-beveiliging.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat technische schuld is en waarom AI-gegenereerde apps er in hoog tempo veel van opbouwen.
- De drie plekken waar de rekening later terugkomt: begrip, beveiliging en afhankelijkheid.
- Drie gewoontes vanaf dag één die die rekening klein houden.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `tool` | AI-assistent | Bouwtool | een uur, de schuld van weken | (-13.98, 3.66) | — |
| `app` | Website | App | Van Dijk: materialen per klus | (-8.1, -2.22) | — |
| `docs` | Document | Documentatie | één pagina: wat, waar, wie | (-2.22, -8.1) | — |
| `gegevens` | Database | Gegevens | nep tot de controles klaar zijn | (3.66, -13.98) | — |
| `exit` | Archiefdoos | Exit | gegevens eruit als je stopt | (8.1, 2.22) | — |
| `eigenaar` | Ondernemer | Eigenaar | één persoon in je bedrijf | (2.22, 8.1) | — |

## Verbindingen

`tool` → `app` · `app` → `docs` · `app` → `gegevens` · `eigenaar` → `app` · `tool` → `docs` · `gegevens` → `exit`

## Stappen

### 1. Snel gebouwd voelt gratis

**Soort:** Idee · **duur tijdlijn:** 2306 ms · **wat verandert:** Bouwtool, App, Bouwtool → App

**Uitleg**

Een app die in een middag staat, voelt gratis. Dat is hij niet. Je betaalt alleen later, en in een andere munt: uren van iemand die moet uitzoeken wat er is gebouwd, een datalek dat je had kunnen voorkomen, of een tool waar je niet meer vanaf komt.
Developers bouwen al decennia technische schuld op. Het nieuwe is het tempo: een prompt-to-app-tool genereert in een uur ook de schuld van weken. Jij hebt niets geschreven, dus jij hebt ook niets gezien.

> **Technische schuld.** Alles wat je nu snel oplost en later duurder moet herstellen. Een veld dat 'even' een tekstvak werd in plaats van een keuzelijst. Een toegangsregel die 'later' komt. Net als financiële schuld is het niet per se verkeerd, zolang je weet dat je hem hebt en wat de rente is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tool` | 560 | van below |
| 90 | enter | `app` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, app |
| 398 | draw | `tool>app` | 528 |  |
| 926 | travel | `tool>app` | 1300 | 1× response |
| 2306 | state | `app` | 0 | ok |

**Tekstalternatief:** Snel gebouwd voelt gratis. Verschijnt: Bouwtool, App. Een antwoord reist van Bouwtool naar App. App wordt gelukt.

### 2. Begrip: niemand weet wat er is gebouwd

**Soort:** Probleem · **duur tijdlijn:** 956 ms · **wat verandert:** Documentatie, App · Documentatie

**Uitleg**

De tool heeft honderden bestanden gemaakt. Jij hebt er nul gelezen. Zolang alles werkt, maakt dat niet uit. Zodra iets moet veranderen, de btw, een nieuwe collega met een andere rol, een veld erbij, moet iemand begrijpen hoe het in elkaar zit. Als die iemand er niet is, begin je elke wijziging bij nul, en soms gaat er iets anders stuk dat gisteren nog werkte.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `docs` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, app, docs |
| 308 | draw | `app>docs` | 528 |  |
| 956 | state | `docs` | 0 | warn |

**Tekstalternatief:** Begrip: niemand weet wat er is gebouwd. Verschijnt: Documentatie. App hoort bij Documentatie. Documentatie wordt een waarschuwing.

### 3. Beveiliging: wat ontbreekt, zie je niet in de demo

**Soort:** Probleem · **duur tijdlijn:** 2288 ms · **wat verandert:** Gegevens, App → Gegevens

**Uitleg**

Dit is de duurste categorie, omdat je de schuld niet voelt tot hij wordt geïnd. Een app zonder goede toegangsregels werkt precies hetzelfde als een app mét toegangsregels, tot iemand een URL aanpast en de gegevens van een ander ziet. Een API-sleutel in de browsercode werkt perfect, tot iemand hem kopieert en op jouw kosten gebruikt. De demo laat geen van beide zien.

> **Geen functie die je later toevoegt.** Een ontbrekende knop voeg je later toe. Een ontbrekende toegangsregel is anders: alle gegevens die er in de tussentijd in stonden, waren in die periode voor iedereen zichtbaar die wist waar hij moest kijken. Dat draai je niet terug.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gegevens` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, app, docs, gegevens |
| 308 | draw | `app>gegevens` | 600 |  |
| 908 | travel | `app>gegevens` | 1300 | 1× data |
| 2288 | state | `gegevens` | 0 | error |
| 2288 | state | `app` | 0 | ok |

**Tekstalternatief:** Beveiliging: wat ontbreekt, zie je niet in de demo. Verschijnt: Gegevens. Een pakketje data reist van App naar Gegevens. Gegevens wordt een fout. App wordt gelukt.

### 4. Afhankelijkheid: niet weg, of niet verder

**Soort:** Probleem · **duur tijdlijn:** 1118 ms · **wat verandert:** Exit, Eigenaar, Eigenaar · App

**Uitleg**

Twee richtingen. Je raakt afhankelijk van de tool: als de prijs verandert of de dienst stopt, moet je weten of je de code en de gegevens kunt meenemen. En je raakt afhankelijk van de ene persoon die de app 'snapt'. Als die vertrekt, vertrekt het begrip mee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `exit` | 560 | van below |
| 90 | enter | `eigenaar` | 560 | van below |
| 0 | focus | `camera` | 900 | op tool, app, docs, gegevens, exit, eigenaar |
| 398 | draw | `eigenaar>app` | 600 |  |
| 1118 | state | `eigenaar` | 0 | warn |
| 1118 | state | `exit` | 0 | warn |

**Tekstalternatief:** Afhankelijkheid: niet weg, of niet verder. Verschijnt: Exit, Eigenaar. Eigenaar hoort bij App. Eigenaar wordt een waarschuwing. Exit wordt een waarschuwing.

### 5. Van Dijk: één veld erbij, de totalen weg

**Soort:** Voorbeeld · **duur tijdlijn:** 2660 ms · **wat verandert:** Bouwtool → App

**Uitleg**

Van Dijk Installatie bouwt in een middag een app waarin monteurs per klus de gebruikte materialen invoeren. Na drie maanden wil de kantoormedewerker een extra veld: kwam het materiaal uit de bus of is het bijbesteld? De tool past het aan. Alleen verdwijnen ook de totalen per maand, die de eigenaar elke eerste van de maand gebruikt. Niemand weet waarom.
De oplossing kost een developer een halve dag: een uur zoeken, een kwartier herstellen, de rest documenteren wat er eigenlijk staat.

> **Waar de schuld zat.** De schuld was niet de app. De schuld was dat niemand één pagina had waarop stond wat de app doet, waar de gegevens staan en hoe de belangrijkste overzichten worden berekend. Die documentatie had de tool in de eerste middag in vijf minuten kunnen genereren.

**Meetwaarden:** Herstel = een halve dag developer

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tool, app, docs, gegevens, exit, eigenaar |
| 120 | highlight | `docs` | 260 | aan |
| 120 | travel | `tool>app` | 1300 | 1× response |
| 1500 | state | `app` | 0 | error |
| 1500 | state | `docs` | 0 | error |
| 2400 | highlight | `docs` | 260 | uit |

**Tekstalternatief:** Van Dijk: één veld erbij, de totalen weg. Een antwoord reist van Bouwtool naar App. App wordt een fout. Documentatie wordt een fout.

### 6. Drie gewoontes vanaf dag één

**Soort:** Techniek · **duur tijdlijn:** 5240 ms · **wat verandert:** Bouwtool → Documentatie, Gegevens → Exit

**Uitleg**

Je hoeft geen developer te worden. Laat documentatie meegenereren na elke grotere ronde, en lees die; begrijp je de pagina niet, dan is dat het signaal. Bouw en test met nepgegevens tot de controles klaar zijn. Benoem een eigenaar en een exit: één persoon is eigenaar van de app, en je weet hoe je de gegevens eruit krijgt als je stopt.
Vraag dat vóór je begint, niet als het nodig is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tool, app, docs, gegevens, exit, eigenaar |
| 120 | highlight | `eigenaar` | 260 | aan |
| 120 | draw | `tool>docs` | 600 |  |
| 720 | travel | `tool>docs` | 1300 | 1× response |
| 2100 | draw | `gegevens>exit` | 600 |  |
| 2700 | travel | `gegevens>exit` | 1300 | 1× data |
| 4080 | state | `app` | 0 | ok |
| 4080 | state | `docs` | 0 | ok |
| 4080 | state | `gegevens` | 0 | ok |
| 4080 | state | `exit` | 0 | ok |
| 4080 | state | `eigenaar` | 0 | ok |
| 4980 | highlight | `eigenaar` | 260 | uit |

**Tekstalternatief:** Drie gewoontes vanaf dag één. Een antwoord reist van Bouwtool naar Documentatie. Een pakketje data reist van Gegevens naar Exit. App wordt gelukt. Documentatie wordt gelukt. Gegevens wordt gelukt. Exit wordt gelukt. Eigenaar wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Welke van de drie categorieën is het duurst, en waarom merk je die niet tijdens de demo?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tool, app, docs, gegevens, exit, eigenaar |

**Keuze:** Welke rekening is het hoogst?

- **Beveiliging: zonder toegangsregels werkt de app identiek, tot iemand misbruik maakt** ✓ — Een app zonder toegangsregels werkt precies hetzelfde als een app mét toegangsregels. Je voelt de schuld pas als hij wordt geïnd, en gegevens die open stonden, draai je niet terug. *(speelt 5 gebeurtenissen)*
- **Begrip: elke wijziging kost een halve dag developer** ✗ — Begrip kost tijd, en die rekening merk je zodra iets moet veranderen. Beveiliging is de duurste, omdat je hem pas voelt als hij wordt geïnd. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Bouwtool, App, Documentatie, Gegevens, Exit, Eigenaar.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Bouwtool → App, App · Documentatie, App → Gegevens, Eigenaar · App, Bouwtool → Documentatie, Gegevens → Exit

**Uitleg**

Technische schuld is uitgestelde kosten. AI-tools maken hem in uren in plaats van weken. De rekening komt terug bij begrip, beveiliging en afhankelijkheid; beveiliging is de duurste, omdat je hem pas voelt als hij wordt geïnd. Drie gewoontes: documentatie meegenereren en lezen, nepgegevens tot de controles klaar zijn, een eigenaar en een exit benoemen. Je hoeft de code niet te kunnen lezen. Je moet weten wat je niet weet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tool, app, docs, gegevens, exit, eigenaar |
| 120 | travel | `tool>app` | 1300 | 1× request |
| 380 | travel | `app>gegevens` | 1300 | 1× request |
| 640 | travel | `tool>docs` | 1300 | 1× request |
| 900 | travel | `gegevens>exit` | 1300 | 1× request |
| 1160 | state | `tool` | 0 | idle |
| 1160 | state | `app` | 0 | ok |
| 1160 | state | `docs` | 0 | ok |
| 1160 | state | `gegevens` | 0 | ok |
| 1160 | state | `exit` | 0 | ok |
| 1160 | state | `eigenaar` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Bouwtool naar App. App hoort bij Documentatie. Een vraag reist van App naar Gegevens. Eigenaar hoort bij App. Een vraag reist van Bouwtool naar Documentatie. Een vraag reist van Gegevens naar Exit. Bouwtool wordt rustig. App wordt gelukt. Documentatie wordt gelukt. Gegevens wordt gelukt. Exit wordt gelukt. Eigenaar wordt gelukt.
