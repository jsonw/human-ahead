# Storyboard — Je eerste AI-enabled business app

Scène `eindproject-mijn-eerste-ai-enabled-business-app` · versie 1 · les: bouwen-met-ai/eindproject-mijn-eerste-ai-enabled-business-app · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "Beveiliging"

Gegenereerd uit `src/content/scenes/eindproject-mijn-eerste-ai-enabled-business-app.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vier onderdelen: specificatie, datamodel met rechten, werkend prototype, afgevinkte checklist.
- Rechten bepalen het datamodel, het datamodel bepaalt de RLS-regels.
- Bouwen in rondes met inspectie, testen als elke rol op echte taken, en proberen wat niet mag.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `spec` | Document | Specificatie | zes kopjes, één pagina | (-12.23, 3.2) | — |
| `datamodel` | Database | Datamodel | rechten worden RLS-regels | (-7.09, -1.94) | — |
| `prototype` | Website | Prototype | kerntaak, rollen, nepgegevens | (-1.94, -7.09) | — |
| `aistap` | Taalmodel | AI-stap | via de server, gecontroleerd | (3.2, -12.23) | — |
| `checklist` | Test | Checklist | open punten met eigenaar | (7.09, 1.94) | — |
| `testaccounts` | Team | Testaccounts | één per rol, drie echte taken | (1.94, 7.09) | — |

## Verbindingen

`spec` → `datamodel` · `datamodel` → `prototype` · `prototype` → `aistap` · `testaccounts` → `prototype` · `checklist` → `prototype`

## Stappen

### 1. Vier onderdelen, in deze volgorde

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Specificatie, Datamodel, Prototype, Checklist

**Uitleg**

Niet om een product te lanceren, maar om een echt probleem in je bedrijf op te lossen met iets dat je kunt uitleggen, controleren en verdedigen. Specificatie, datamodel met rechten, werkend prototype, beveiligingschecklist.
Het prototype hoeft niet mooi te zijn. Het moet kloppen. Kerntaak eerst: geen meldingen, geen export, geen dashboard tot het hart werkt en klopt.

> **Kies een startproject.** Interne kennisassistent, klantportaal light of offertegenerator. Kies op basis van wat je nu in een spreadsheet, mailbox of notitieblok doet en wat elke week terugkomt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `spec` | 560 | van below |
| 90 | enter | `datamodel` | 560 | van below |
| 180 | enter | `prototype` | 560 | van below |
| 270 | enter | `checklist` | 560 | van below |
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist |

**Tekstalternatief:** Vier onderdelen, in deze volgorde. Verschijnt: Specificatie, Datamodel, Prototype, Checklist.

### 2. Stap 1: de specificatie

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Zes kopjes, maximaal één pagina. Doel, gebruikers, gegevens, rechten, AI-stap en risico's. Rechten schrijf je als zinnen: 'Een klant ziet alleen zijn eigen dossier.' Bij de AI-stap: wat doet het model precies, en welke beslissing blijft bij een mens?
Laat de specificatie lezen met de vraag: welke vraag zou een developer hierover nog stellen?

> **Het kopje rechten.** Als je alleen 'iedereen mag alles' kunt opschrijven, is dat ofwel echt zo, ofwel nog niet doordacht. In het tweede geval ben je niet klaar om te bouwen. Dit kopje bepaalt het datamodel en de RLS-regels. Het is het belangrijkste van de zes.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist |
| 120 | highlight | `spec` | 260 | aan |
| 120 | state | `spec` | 0 | ok |
| 1020 | highlight | `spec` | 260 | uit |

**Tekstalternatief:** Stap 1: de specificatie. Specificatie wordt gelukt.

### 3. Stap 2: datamodel met rechten

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Specificatie → Datamodel

**Uitleg**

Elke tabel met gegevens van een persoon heeft een kolom die naar die persoon verwijst. Namen en adressen staan één keer, in een eigen tabel. Elk veld met vaste opties is een keuzelijst, geen vrij tekstveld.
Schrijf per tabel de rechten uit, per actie: 'Lezen: eigen rijen, of alle rijen voor rol beheerder. Verwijderen: niemand via de app.' Dit zijn straks letterlijk je RLS-regels.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist |
| 120 | draw | `spec>datamodel` | 528 |  |
| 768 | state | `datamodel` | 0 | ok |

**Tekstalternatief:** Stap 2: datamodel met rechten. Specificatie leidt naar Datamodel. Datamodel wordt gelukt.

### 4. Stap 3: het prototype in rondes

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Datamodel · Prototype

**Uitleg**

Genereer, klik door, stel de drie inspectievragen. Keur af wat niet klopt, één wijziging per ronde. Voeg inloggen en rollen toe met de rechten uit stap 2 als letterlijke tekst, afgedwongen met Row Level Security. Vraag om één pagina documentatie.
Alles met nepgegevens. Verzonnen klanten, verzonnen bedragen, verzonnen collega's.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist |
| 120 | draw | `datamodel>prototype` | 528 |  |
| 768 | state | `prototype` | 0 | ok |

**Tekstalternatief:** Stap 3: het prototype in rondes. Datamodel hoort bij Prototype. Prototype wordt gelukt.

### 5. De AI-stap: via de server, gecontroleerd

**Soort:** Probleem · **duur tijdlijn:** 2216 ms · **wat verandert:** AI-stap, Prototype → AI-stap

**Uitleg**

Voeg de AI-stap toe met de eis dat de aanroep via de server loopt, de sleutel in een omgevingsvariabele staat, en het antwoord wordt gecontroleerd vóór het wordt getoond of opgeslagen. Bij een fout: een nette melding, niets verzinnen.

> **Als de AI-stap een bedrag of beslissing oplevert.** Bedragen berekent software; het model mag de toelichting schrijven. Beslissingen over mensen neemt een mens. Stelt het model een status of categorie voor, dan is dat een voorstel dat iemand bevestigt, geen automatische wijziging.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `aistap` | 560 | van below |
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist, aistap |
| 308 | draw | `prototype>aistap` | 528 |  |
| 836 | travel | `prototype>aistap` | 1300 | 1× request |
| 2216 | state | `aistap` | 0 | ok |
| 2216 | state | `prototype` | 0 | busy |

**Tekstalternatief:** De AI-stap: via de server, gecontroleerd. Verschijnt: AI-stap. Een vraag reist van Prototype naar AI-stap. AI-stap wordt gelukt. Prototype wordt bezig.

### 6. Stap 4: testen op echte taken

**Soort:** Techniek · **duur tijdlijn:** 3288 ms · **wat verandert:** Testaccounts, Testaccounts → Prototype, Checklist · Prototype

**Uitleg**

Een testaccount per rol, drie echte taken uit je werkweek. Niet 'werkt de knop' maar 'kan ik hiermee doen wat ik dinsdag moet doen'. Dan de tegentests: via de URL andermans rij openen als de verkeerde rol, onzin invullen, dubbel klikken, de externe dienst onbereikbaar laten zijn.
Vul daarna de beveiligingschecklist in. Eerlijk. Een open punt is geen mislukking; een afgevinkt punt dat niet klopt wel.

> **Een prototype, geen product.** Een afgevinkte checklist betekent dat je er met nepgegevens veilig mee kunt werken en weet wat er nog moet gebeuren. Bij klanten of gevoelige gegevens komt eerst een review door iemand die het kan beoordelen. Je prototype is dan de beste briefing die die persoon ooit kreeg.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `testaccounts` | 560 | van below |
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist, aistap, testaccounts |
| 308 | draw | `testaccounts>prototype` | 600 |  |
| 908 | travel | `testaccounts>prototype` | 1300 | 3× request |
| 2568 | draw | `checklist>prototype` | 600 |  |
| 3288 | state | `testaccounts` | 0 | ok |
| 3288 | state | `prototype` | 0 | ok |
| 3288 | state | `checklist` | 0 | warn |

**Tekstalternatief:** Stap 4: testen op echte taken. Verschijnt: Testaccounts. Een vraag reist van Testaccounts naar Prototype. Checklist hoort bij Prototype. Testaccounts wordt gelukt. Prototype wordt gelukt. Checklist wordt een waarschuwing.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Ingelogd als de verkeerde rol plak je de URL van andermans rij. De pagina laadt. De lijst filterde wel netjes. Wat vink je af?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist, aistap, testaccounts |

**Keuze:** De URL-test faalt. Wat betekent dat?

- **Niet afvinken: de regel zit niet in de database; terug naar de RLS-regels** ✓ — Een URL van andermans gegevens moet als verkeerde rol niets teruggeven. Het is een open punt met een eigenaar en een datum, en een afgevinkt punt dat niet klopt is wel een mislukking. *(speelt 5 gebeurtenissen)*
- **Afvinken: de lijst toont per rol alleen de eigen rijen** ✗ — De lijst filteren is wat de app doet. Alleen wat de database weigert, telt. Een afgevinkt punt dat niet klopt, is de echte mislukking. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Specificatie, Datamodel, Prototype, Checklist, AI-stap, Testaccounts.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Specificatie → Datamodel, Datamodel · Prototype, Prototype → AI-stap, Testaccounts → Prototype, Checklist · Prototype

**Uitleg**

Vier onderdelen: specificatie, datamodel met rechten, werkend prototype, afgevinkte checklist. Rechten bepalen het datamodel, het datamodel bepaalt de RLS-regels. Begin daar. Bouw in rondes met inspectie, test als elke rol op echte taken, en probeer te doen wat niet mag. Nepgegevens tot de checklist eerlijk is afgevinkt. Daarna de beslismatrix, en bij klanten of gevoelige gegevens een review.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op spec, datamodel, prototype, checklist, aistap, testaccounts |
| 120 | travel | `prototype>aistap` | 1300 | 1× request |
| 380 | travel | `testaccounts>prototype` | 1300 | 1× request |
| 640 | state | `spec` | 0 | ok |
| 640 | state | `datamodel` | 0 | ok |
| 640 | state | `prototype` | 0 | ok |
| 640 | state | `aistap` | 0 | idle |
| 640 | state | `checklist` | 0 | ok |
| 640 | state | `testaccounts` | 0 | ok |

**Tekstalternatief:** Samengevat. Specificatie leidt naar Datamodel. Datamodel hoort bij Prototype. Een vraag reist van Prototype naar AI-stap. Een vraag reist van Testaccounts naar Prototype. Checklist hoort bij Prototype. Specificatie wordt gelukt. Datamodel wordt gelukt. Prototype wordt gelukt. AI-stap wordt rustig. Checklist wordt gelukt. Testaccounts wordt gelukt.
