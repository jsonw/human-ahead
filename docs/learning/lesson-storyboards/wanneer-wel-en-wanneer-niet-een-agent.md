# Storyboard — Agent: vijf vragen

Scène `wanneer-wel-en-wanneer-niet-een-agent` · versie 1 · les: ai-automatiseren/wanneer-wel-en-wanneer-niet-een-agent · Automatiseren met AI, n8n & Make · module "Agents versus workflows"

Gegenereerd uit `src/content/scenes/wanneer-wel-en-wanneer-niet-een-agent.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf vragen die bepalen of een agent in een proces zinvol is.
- Waarom 'nog niet' het meest voorkomende goede antwoord is.
- Hoe je een agent klein begint als het antwoord wél ja is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `taak` | Document | Taak | intake voorbereiden (Mira) | (-9.07, 9.07) | — |
| `workflow` | Workflow | Workflow | vraag 1: regels op te schrijven | (-11.35, -3.77) | — |
| `agent` | AI-agent | Agent-stap | binnen een gewone workflow | (1.51, -1.51) | — |
| `mens` | Medewerker | Mens leest | vraag 2 en 3: vóór de actie | (8.32, -8.32) | — |
| `leestools` | Ophalen | Alleen leestools | vraag 4: zoeken, lezen | (-2.64, -12.48) | — |
| `log` | Dashboard | Log + plafond | vraag 5: tien stappen per run | (11.79, 1.2) | — |
| `nognie` | Agenda | Nog niet | huiswerk voor module 6 | (16.8, -3.81) | — |

## Verbindingen

`taak` → `workflow` · `agent` → `mens` · `leestools` → `agent` · `log` → `agent` · `log` → `nognie` · `taak` → `agent`

## Stappen

### 1. Vier voorwaarden en een vraag over jou

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Taak, Agent-stap

**Uitleg**

Een agent is zinvol bij open, variabele taken met lage foutkosten, waar een mens het resultaat leest voordat er iets mee gebeurt. Elk van die vier voorwaarden is een vraag. De vijfde gaat over of je er klaar voor bent.
Elke vraag kan de boom afsluiten. Alleen wie alle vijf passeert, bouwt een agent-stap.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `taak` | 560 | van below |
| 90 | enter | `agent` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, agent |

**Tekstalternatief:** Vier voorwaarden en een vraag over jou. Verschijnt: Taak, Agent-stap.

### 2. Vraag 1: vaste regels?

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Workflow, Taak → Workflow

**Uitleg**

Lead naar collega A of B op drie criteria. Factuur klaarzetten. Retour verwerken. Als jij de stappen kunt opschrijven, kan een workflow ze uitvoeren, en die is goedkoper en voorspelbaarder. 'Het hangt ervan af' is pas een argument voor een agent als je ook na een uur nadenken de regels niet kunt opschrijven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `workflow` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, agent, workflow |
| 308 | highlight | `workflow` | 260 | aan |
| 308 | draw | `taak>workflow` | 600 |  |
| 1028 | state | `workflow` | 0 | ok |
| 1928 | highlight | `workflow` | 260 | uit |

**Tekstalternatief:** Vraag 1: vaste regels?. Verschijnt: Workflow. Taak leidt naar Workflow. Workflow wordt gelukt.

### 3. Vraag 2 en 3: foutkosten, en wie leest het

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Mens leest, Agent-stap → Mens leest

**Uitleg**

Bereikt een fout een klant, de boekhouding of iets dat niet terug te draaien is? Dan hoort er een mens vóór die actie. De agent mag onderzoeken en voorstellen; een mens verstuurt, boekt of verwijdert.
Leest een mens het resultaat voordat er iets mee gebeurt? Een voorbereiding, een eerste concept, een analyse. Zet het resultaat direct een vervolgactie in gang zonder dat iemand kijkt, dan zit je bij vraag 2.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mens` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, agent, workflow, mens |
| 308 | draw | `agent>mens` | 600 |  |
| 908 | travel | `agent>mens` | 1300 | 1× response |
| 2288 | state | `mens` | 0 | ok |

**Tekstalternatief:** Vraag 2 en 3: foutkosten, en wie leest het. Verschijnt: Mens leest. Een antwoord reist van Agent-stap naar Mens leest. Mens leest wordt gelukt.

### 4. Vraag 4: alleen leestools?

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Alleen leestools, Alleen leestools · Agent-stap

**Uitleg**

Zoeken, lezen, samenvatten. Kan de agent zijn werk daarmee doen, begin daar en blijf daar tot maanden aan logs laten zien dat het goed gaat. Moet hij ook kunnen aanmaken, bouw dan eerst de leesversie en voeg schrijven toe als voorstel met bevestiging.
Zinvolle agent-stappen: onderzoek vóór een beslissing, een eerste concept waarvan je de vorm niet kent, verkenning van een probleem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `leestools` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, agent, workflow, mens, leestools |
| 308 | draw | `leestools>agent` | 600 |  |
| 1028 | state | `leestools` | 0 | ok |

**Tekstalternatief:** Vraag 4: alleen leestools?. Verschijnt: Alleen leestools. Alleen leestools hoort bij Agent-stap. Alleen leestools wordt gelukt.

### 5. Vraag 5: logging en een plafond

**Soort:** Probleem · **duur tijdlijn:** 1838 ms · **wat verandert:** Log + plafond, Nog niet, Log + plafond · Agent-stap, Log + plafond → Nog niet

**Uitleg**

Elke tool-aanroep en elke keuze zichtbaar, en een maximum aan stappen en kosten per run. Zonder die twee is het antwoord 'nog niet', ongeacht hoe geschikt de taak is.

> **Nog niet is een volwaardig antwoord.** De meeste processen in een klein bedrijf eindigen bij vraag 1 (workflow) of vraag 5 (nog niet). Dat is geen gebrek aan ambitie. Je weet wat je bouwt, en je bewaart de agent voor de plek waar hij echt iets toevoegt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `log` | 560 | van below |
| 90 | enter | `nognie` | 560 | van below |
| 0 | focus | `camera` | 900 | op agent, log, nognie |
| 398 | draw | `log>agent` | 600 |  |
| 1118 | draw | `log>nognie` | 600 |  |
| 1838 | state | `log` | 0 | warn |
| 1838 | state | `nognie` | 0 | warn |

**Tekstalternatief:** Vraag 5: logging en een plafond. Verschijnt: Log + plafond, Nog niet. Log + plafond hoort bij Agent-stap. Log + plafond leidt naar Nog niet. Log + plafond wordt een waarschuwing. Nog niet wordt een waarschuwing.

### 6. Mira zegt ja, Van Dijk zegt workflow

**Soort:** Voorbeeld · **duur tijdlijn:** 4640 ms · **wat verandert:** Taak → Agent-stap, Agent-stap → Mens leest

**Uitleg**

Mira's intakevoorbereiding: de stappen variëren per cliënt, een fout is een scheve voorbereiding die zij leest, alleen zoeken en lezen, en haar platform logt elke tool-aanroep met een plafond van tien stappen per run. Ja, als agent-stap met alleen leestools. De bevestigingsmail stuurt ze zelf.
Van Dijk wilde een agent die storingsmeldingen volledig afhandelt. De regels voor monteurkeuze zijn opschrijfbaar en inplannen en mailen raken de klant. Antwoord: workflow met een AI-stap, en de kantoormedewerker bevestigt de afspraak.

**Meetwaarden:** Mira = agent-stap, alleen lezen · Van Dijk = workflow met AI-stap

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, agent, workflow, mens, leestools, log, nognie |
| 120 | highlight | `agent` | 260 | aan |
| 120 | draw | `taak>agent` | 600 |  |
| 720 | travel | `taak>agent` | 1300 | 1× request |
| 2100 | travel | `agent>mens` | 1300 | 1× response |
| 3480 | state | `log` | 0 | ok |
| 3480 | state | `nognie` | 0 | idle |
| 3480 | state | `agent` | 0 | ok |
| 3480 | state | `workflow` | 0 | ok |
| 4380 | highlight | `agent` | 260 | uit |

**Tekstalternatief:** Mira zegt ja, Van Dijk zegt workflow. Een vraag reist van Taak naar Agent-stap. Een antwoord reist van Agent-stap naar Mens leest. Log + plafond wordt gelukt. Nog niet wordt rustig. Agent-stap wordt gelukt. Workflow wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een taak is heel variabel, maar een fout kost een klant. Agent?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, agent, workflow, mens, leestools, log, nognie |

**Keuze:** Variabel, maar een fout raakt de klant. Wat bouw je?

- **Een agent-stap die onderzoekt of voorstelt, met een mens vóór de actie** ✓ — Dat is geen nee tegen de agent, maar een nee tegen de agent als laatste stap. Een mens verstuurt, boekt of verwijdert. *(speelt 4 gebeurtenissen)*
- **Een agent die het afhandelt; de taak is variabel genoeg** ✗ — Variabel is niet genoeg. Bereikt een fout de klant, dan hoort er een mens vóór die actie, en is de agent nooit de laatste stap. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Taak, Agent-stap, Workflow, Mens leest, Alleen leestools, Log + plafond, Nog niet.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Taak → Workflow, Agent-stap → Mens leest, Alleen leestools · Agent-stap, Log + plafond · Agent-stap, Log + plafond → Nog niet, Taak → Agent-stap

**Uitleg**

Vijf vragen in vaste volgorde: vaste regels, foutkosten, leest een mens het, alleen leestools, logging en plafond. De meeste processen eindigen bij vraag 1 (workflow) of 5 (nog niet). Zinvolle agent-stappen zitten altijd binnen een workflow, met een mens die leest. Begin met lezen. Schrijven als voorstel. Verwijderen niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, agent, workflow, mens, leestools, log, nognie |
| 120 | travel | `agent>mens` | 1300 | 1× request |
| 380 | travel | `taak>agent` | 1300 | 1× request |
| 640 | state | `taak` | 0 | ok |
| 640 | state | `workflow` | 0 | ok |
| 640 | state | `agent` | 0 | ok |
| 640 | state | `mens` | 0 | ok |
| 640 | state | `leestools` | 0 | ok |
| 640 | state | `log` | 0 | ok |
| 640 | state | `nognie` | 0 | idle |

**Tekstalternatief:** Samengevat. Taak leidt naar Workflow. Een vraag reist van Agent-stap naar Mens leest. Alleen leestools hoort bij Agent-stap. Log + plafond hoort bij Agent-stap. Log + plafond leidt naar Nog niet. Een vraag reist van Taak naar Agent-stap. Taak wordt gelukt. Workflow wordt gelukt. Agent-stap wordt gelukt. Mens leest wordt gelukt. Alleen leestools wordt gelukt. Log + plafond wordt gelukt. Nog niet wordt rustig.
