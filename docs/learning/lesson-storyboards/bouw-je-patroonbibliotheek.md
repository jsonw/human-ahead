# Storyboard — Bouw je patroonbibliotheek

Scène `bouw-je-patroonbibliotheek` · versie 1 · les: ai-assistenten/bouw-je-patroonbibliotheek · Werken met ChatGPT, Claude & AI-assistenten · module "Promptpatronen"

Gegenereerd uit `src/content/scenes/bouw-je-patroonbibliotheek.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf patronen kiezen op basis van een telling van je echte werkweek, niet op gevoel.
- Een kaart van vijf regels per patroon, met het ontbrekende stuk uit de les in jouw woorden.
- Twee kaarten testen tot de sterke versie één keer zonder aanpassing werkt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `week` | Agenda | Je werkweek | elke taak met tekst, één regel | (-12.23, 3.2) | — |
| `telling` | Rapport | Telling | Mira: analyseren op één | (-7.09, -1.94) | — |
| `kaarten` | Fragmenten | Vijf kaarten | vijf regels per kaart | (-1.94, -7.09) | — |
| `context` | Document | Bedrijfscontext | uit module 2, vooraan | (3.2, -12.23) | — |
| `assistent` | AI-assistent | Nieuw gesprek | echt werk van deze week | (9.66, -0.63) | — |
| `resultaat` | Antwoord | Resultaat | bruikbaar zonder aanpassen? | (4.51, 4.51) | — |
| `bibliotheek` | Map | Patroonbibliotheek | naast je bedrijfscontext | (-0.63, 9.66) | — |

## Verbindingen

`week` → `telling` · `telling` → `kaarten` · `context` → `assistent` · `kaarten` → `assistent` · `assistent` → `resultaat` · `resultaat` → `kaarten` · `kaarten` → `bibliotheek`

## Stappen

### 1. Vijf patronen die je echt gebruikt

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Je werkweek, Vijf kaarten, Patroonbibliotheek

**Uitleg**

Tien patronen onthouden is niet het doel. Het doel is dat je bij een taak binnen een seconde weet welk patroon het is en welke informatie het model nodig heeft. Dat gaat alleen met de patronen die je echt gebruikt. Je kiest er vijf en schrijft ze uit op een manier die bij jouw werk past.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `week` | 560 | van below |
| 90 | enter | `kaarten` | 560 | van below |
| 180 | enter | `bibliotheek` | 560 | van below |
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek |

**Tekstalternatief:** Vijf patronen die je echt gebruikt. Verschijnt: Je werkweek, Vijf kaarten, Patroonbibliotheek.

### 2. Tel je week

**Soort:** Techniek · **duur tijdlijn:** 2864 ms · **wat verandert:** Telling, Je werkweek → Telling, Telling → Vijf kaarten

**Uitleg**

Loop de afgelopen werkweek door en schrijf elke taak op waarbij je tekst hebt bewerkt, gemaakt, beoordeeld of geordend. Zet achter elke taak het patroon dat erbij hoort, uit de tien. Tel. De vijf die het vaakst voorkomen, zijn je bibliotheek. Staan twee gelijk, kies dan het patroon waar je de laatste keer het meest mee hebt geworsteld.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `telling` | 560 | van below |
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek, telling |
| 308 | draw | `week>telling` | 528 |  |
| 836 | travel | `week>telling` | 1300 | 1× data |
| 2216 | draw | `telling>kaarten` | 528 |  |
| 2864 | state | `telling` | 0 | ok |

**Tekstalternatief:** Tel je week. Verschijnt: Telling. Een pakketje data reist van Je werkweek naar Telling. Telling leidt naar Vijf kaarten. Telling wordt gelukt.

### 3. Schrijf per patroon een kaart

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Elke kaart heeft vijf regels: de naam in jouw woorden, wanneer je het gebruikt, wat het model van jou nodig heeft, je sterke versie met variabelen tussen rechte haken, en een voorbeeld uit je werk in twee regels. Houd ze kort; dit is een spiekbriefje, geen handboek.

> **Korter dan drie regels?.** Als je sterke versie korter is dan drie regels, mis je waarschijnlijk het ontbrekende stuk. Kijk terug naar de les van dat patroon: elke les benoemt precies wat mensen weglaten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek, telling |
| 120 | highlight | `kaarten` | 260 | aan |
| 120 | state | `kaarten` | 0 | busy |
| 1020 | highlight | `kaarten` | 260 | uit |

**Tekstalternatief:** Schrijf per patroon een kaart. Vijf kaarten wordt bezig.

### 4. Test er twee

**Soort:** Techniek · **duur tijdlijn:** 7076 ms · **wat verandert:** Bedrijfscontext, Nieuw gesprek, Resultaat, Bedrijfscontext → Nieuw gesprek, Vijf kaarten → Nieuw gesprek, Nieuw gesprek → Resultaat, Resultaat → Vijf kaarten

**Uitleg**

Kies de twee kaarten waar je het minst zeker over bent. Voer de sterke versie uit op een echt stuk werk van deze week, in een nieuw gesprek, met je bedrijfscontext vooraan. Kan ik dit gebruiken zonder de opdracht opnieuw te formuleren? Zo nee, dan wordt wat je in de tweede poging toevoegde de nieuwe sterke versie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `context` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 180 | enter | `resultaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek, telling, context, assistent, resultaat |
| 488 | draw | `context>assistent` | 600 |  |
| 1088 | travel | `context>assistent` | 1300 | 1× data |
| 2468 | draw | `kaarten>assistent` | 600 |  |
| 3068 | travel | `kaarten>assistent` | 1300 | 1× request |
| 4448 | draw | `assistent>resultaat` | 528 |  |
| 4976 | travel | `assistent>resultaat` | 1300 | 1× response |
| 6356 | draw | `resultaat>kaarten` | 600 |  |
| 7076 | state | `resultaat` | 0 | warn |
| 7076 | state | `kaarten` | 0 | ok |

**Tekstalternatief:** Test er twee. Verschijnt: Bedrijfscontext, Nieuw gesprek, Resultaat. Een pakketje data reist van Bedrijfscontext naar Nieuw gesprek. Een vraag reist van Vijf kaarten naar Nieuw gesprek. Een antwoord reist van Nieuw gesprek naar Resultaat. Resultaat leidt naar Vijf kaarten. Resultaat wordt een waarschuwing. Vijf kaarten wordt gelukt.

### 5. Zet ze in volgorde en bewaar

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Vijf kaarten · Patroonbibliotheek

**Uitleg**

Zet de vijf kaarten in volgorde van hoe vaak je ze gebruikt, de vaakste bovenaan, met één regel bovenaan het document: 'Bij elke taak: eerst het patroon, dan de kaart, dan pas typen.' Sla het op naast je bedrijfscontext. Samen dekken die twee documenten het grootste deel van je dagelijkse AI-werk af.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek, telling, context, assistent, resultaat |
| 120 | highlight | `bibliotheek` | 260 | aan |
| 120 | draw | `kaarten>bibliotheek` | 600 |  |
| 840 | state | `bibliotheek` | 0 | ok |
| 840 | state | `resultaat` | 0 | ok |
| 1740 | highlight | `bibliotheek` | 260 | uit |

**Tekstalternatief:** Zet ze in volgorde en bewaar. Vijf kaarten hoort bij Patroonbibliotheek. Patroonbibliotheek wordt gelukt. Resultaat wordt gelukt.

### 6. Mira: 'Wat zit hieronder?'

**Soort:** Voorbeeld · **duur tijdlijn:** 5420 ms · **wat verandert:** Je werkweek → Telling, Vijf kaarten → Nieuw gesprek, Nieuw gesprek → Resultaat

**Uitleg**

Mira dacht dat genereren haar meest gebruikte patroon was. Het was analyseren: intakeformulieren, sessieverslagen, mails van cliënten die ergens mee zaten. Genereren kwam pas als vijfde. Haar kaart voor analyseren heet 'Wat zit hieronder?' en vraagt altijd vier dingen. Bij de test bleek haar kaart voor bekritiseren te zacht: ze had het verbod op complimenten weggelaten. Na één aanpassing werkte hij.

> **Vijf is genoeg.** Een bibliotheek van vijf kaarten die je uit je hoofd kent, is meer waard dan tien kaarten die je moet opzoeken. De andere vijf kun je altijd nog toevoegen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek, telling, context, assistent, resultaat |
| 120 | highlight | `telling` | 260 | aan |
| 120 | travel | `week>telling` | 1300 | 1× data |
| 1500 | travel | `kaarten>assistent` | 1300 | 1× request |
| 2880 | travel | `assistent>resultaat` | 1300 | 1× response |
| 4260 | state | `telling` | 0 | ok |
| 4260 | state | `resultaat` | 0 | ok |
| 5160 | highlight | `telling` | 260 | uit |

**Tekstalternatief:** Mira: 'Wat zit hieronder?'. Een pakketje data reist van Je werkweek naar Telling. Een vraag reist van Vijf kaarten naar Nieuw gesprek. Een antwoord reist van Nieuw gesprek naar Resultaat. Telling wordt gelukt. Resultaat wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt alle vijf regels van een kaart ingevuld. Wanneer is die kaart af?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek, telling, context, assistent, resultaat |

**Keuze:** Wanneer is een kaart af?

- **Als de sterke versie één keer zonder aanpassing heeft gewerkt op echt werk** ✓ — Een kaart is pas af als hij één keer zonder aanpassing heeft gewerkt. Lukt dat niet, dan wordt wat je toevoegde de nieuwe sterke versie. *(speelt 6 gebeurtenissen)*
- **Zodra alle vijf regels zijn ingevuld** ✗ — Ingevuld is nog niet getest. Pas op echt werk zie je of het ontbrekende stuk erin staat. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Je werkweek, Vijf kaarten, Patroonbibliotheek, Telling, Bedrijfscontext, Nieuw gesprek, Resultaat.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Je werkweek → Telling, Telling → Vijf kaarten, Bedrijfscontext → Nieuw gesprek, Vijf kaarten → Nieuw gesprek, Nieuw gesprek → Resultaat, Resultaat → Vijf kaarten, Vijf kaarten · Patroonbibliotheek

**Uitleg**

Kies vijf patronen op basis van een telling van je echte werkweek, niet op gevoel. Een kaart heeft vijf regels en is pas af als de sterke versie één keer zonder aanpassing heeft gewerkt. Het ontbrekende stuk per patroon moet in je kaart staan, in jouw woorden. Vijf kaarten uit je hoofd zijn meer waard dan tien die je moet opzoeken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op week, kaarten, bibliotheek, telling, context, assistent, resultaat |
| 120 | travel | `week>telling` | 1300 | 1× request |
| 380 | travel | `context>assistent` | 1300 | 1× request |
| 640 | travel | `kaarten>assistent` | 1300 | 1× request |
| 900 | travel | `assistent>resultaat` | 1300 | 1× request |
| 1160 | state | `week` | 0 | ok |
| 1160 | state | `telling` | 0 | ok |
| 1160 | state | `kaarten` | 0 | ok |
| 1160 | state | `context` | 0 | ok |
| 1160 | state | `assistent` | 0 | idle |
| 1160 | state | `resultaat` | 0 | ok |
| 1160 | state | `bibliotheek` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Je werkweek naar Telling. Telling leidt naar Vijf kaarten. Een vraag reist van Bedrijfscontext naar Nieuw gesprek. Een vraag reist van Vijf kaarten naar Nieuw gesprek. Een vraag reist van Nieuw gesprek naar Resultaat. Resultaat leidt naar Vijf kaarten. Vijf kaarten hoort bij Patroonbibliotheek. Je werkweek wordt gelukt. Telling wordt gelukt. Vijf kaarten wordt gelukt. Bedrijfscontext wordt gelukt. Nieuw gesprek wordt rustig. Resultaat wordt gelukt. Patroonbibliotheek wordt gelukt.
