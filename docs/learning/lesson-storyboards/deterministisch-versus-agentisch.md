# Storyboard — Deterministisch versus agentisch

Scène `deterministisch-versus-agentisch` · versie 1 · les: ai-automatiseren/deterministisch-versus-agentisch · Automatiseren met AI, n8n & Make · module "Agents versus workflows"

Gegenereerd uit `src/content/scenes/deterministisch-versus-agentisch.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Het verschil tussen een workflow die elke keer hetzelfde doet en een agent die zelf de stappen kiest.
- Wat dat betekent voor voorspelbaarheid, testen en kosten.
- Waarom de toollijst het belangrijkste ontwerpdocument van een agent is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `input` | Document | Input | dezelfde lead | (-16.31, 4.27) | — |
| `workflow` | Workflow | Workflow | jij bepaalt de stappen vooraf | (-9.45, -2.59) | — |
| `agent` | AI-agent | Agent | het model kiest tijdens het draaien | (-2.59, -9.45) | — |
| `tools` | Integratiehub | Toollijst | zoek, lees, maak aan, verstuur | (4.27, -16.31) | — |
| `uitkomst` | Antwoord | Uitkomst |  | (12.88, -0.84) | — |
| `plafond` | Grens | Plafond | stappen, tokens, euro's | (6.02, 6.02) | — |
| `log` | Dashboard | Log | elke keuze leesbaar | (-0.84, 12.88) | — |

## Verbindingen

`input` → `workflow` · `input` → `agent` · `workflow` → `uitkomst` · `agent` → `tools` · `tools` → `agent` · `agent` → `uitkomst` · `plafond` → `agent` · `agent` → `log`

## Stappen

### 1. Het verschil is wie de volgorde bepaalt

**Soort:** Idee · **duur tijdlijn:** 4296 ms · **wat verandert:** Input, Workflow, Agent, Input → Workflow, Input → Agent

**Uitleg**

Beide gebruiken een model. In een workflow vult het model één stap in en bepaalt de workflow wat daarna gebeurt. Een agent krijgt een doel en bepaalt zelf welke stappen nodig zijn, in welke volgorde, en wanneer hij klaar is. Jij bij het bouwen, of het model tijdens het draaien.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `input` | 560 | van below |
| 90 | enter | `workflow` | 560 | van below |
| 180 | enter | `agent` | 560 | van below |
| 0 | focus | `camera` | 900 | op input, workflow, agent |
| 488 | draw | `input>workflow` | 528 |  |
| 1016 | travel | `input>workflow` | 1300 | 1× data |
| 2396 | draw | `input>agent` | 600 |  |
| 2996 | travel | `input>agent` | 1300 | 1× data |

**Tekstalternatief:** Het verschil is wie de volgorde bepaalt. Verschijnt: Input, Workflow, Agent. Een pakketje data reist van Input naar Workflow. Een pakketje data reist van Input naar Agent.

### 2. Workflow: dezelfde input, dezelfde route

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Uitkomst, Workflow → Uitkomst

**Uitleg**

Voorspelbaar, testbaar met twintig gevallen en twintig verwachte uitkomsten, kosten per run bekend en constant. Een fout gaat elke keer op dezelfde manier fout, dus je vindt hem. Voor alles met vaste regels, en dat zijn de meeste bedrijfsprocessen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitkomst` | 560 | van below |
| 0 | focus | `camera` | 900 | op input, workflow, agent, uitkomst |
| 308 | draw | `workflow>uitkomst` | 600 |  |
| 908 | travel | `workflow>uitkomst` | 1300 | 1× response |
| 2288 | state | `workflow` | 0 | ok |
| 2288 | state | `uitkomst` | 0 | ok |

**Tekstalternatief:** Workflow: dezelfde input, dezelfde route. Verschijnt: Uitkomst. Een antwoord reist van Workflow naar Uitkomst. Workflow wordt gelukt. Uitkomst wordt gelukt.

### 3. Agent: elke ronde kiest het model

**Soort:** Techniek · **duur tijdlijn:** 6664 ms · **wat verandert:** Toollijst, Agent → Toollijst, Toollijst → Agent, Agent → Uitkomst

**Uitleg**

Het model leest de toollijst, kiest een tool, krijgt het resultaat terug en kiest opnieuw, tot het vindt dat het doel bereikt is. In drie rondes klaar, of in dertig als een tool steeds een foutmelding geeft. Dezelfde input kan een andere route opleveren; een fout gaat elke keer anders fout. Zonder plafond is een agent een rekening met een onbekend bedrag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tools` | 560 | van below |
| 0 | focus | `camera` | 900 | op input, workflow, agent, uitkomst, tools |
| 308 | draw | `agent>tools` | 528 |  |
| 836 | travel | `agent>tools` | 1300 | 3× request |
| 2496 | draw | `tools>agent` | 528 |  |
| 3024 | travel | `tools>agent` | 1300 | 3× response |
| 4684 | draw | `agent>uitkomst` | 600 |  |
| 5284 | travel | `agent>uitkomst` | 1300 | 1× response |
| 6664 | state | `agent` | 0 | busy |
| 6664 | state | `uitkomst` | 0 | warn |

**Tekstalternatief:** Agent: elke ronde kiest het model. Verschijnt: Toollijst. Een vraag reist van Agent naar Toollijst. Een antwoord reist van Toollijst naar Agent. Een antwoord reist van Agent naar Uitkomst. Agent wordt bezig. Uitkomst wordt een waarschuwing.

### 4. De toollijst bepaalt de schade

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Een agent zonder tools is een chatbot. Met alleen leestools maakt hij hooguit een verkeerde samenvatting. Met verstuur mail kan hij een klant mailen. Met verwijder record kan hij je CRM opschonen op een manier die je niet bedoelde. Least privilege: lezen eerst, voorstellen daarna, schrijven alleen met bevestiging per actie, verwijderen niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op input, workflow, agent, uitkomst, tools |
| 120 | highlight | `tools` | 260 | aan |
| 120 | state | `tools` | 0 | warn |
| 120 | state | `agent` | 0 | idle |
| 1020 | highlight | `tools` | 260 | uit |

**Tekstalternatief:** De toollijst bepaalt de schade. Toollijst wordt een waarschuwing. Agent wordt rustig.

### 5. Plafond en log

**Soort:** Techniek · **duur tijdlijn:** 3098 ms · **wat verandert:** Plafond, Log, Plafond · Agent, Agent → Log

**Uitleg**

Een maximum per run op stappen, tokens en euro's. En elke tool-aanroep en elke keuze gelogd, leesbaar voor een niet-technisch persoon; zonder dat kun je niet leren van wat misging. Studio Noord heeft één agent-stap binnen een gewone workflow: voorbereiding van tien regels, twee leestools, Sam leest het vóór het gesprek. Een fout is hooguit een scheve notitie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `plafond` | 560 | van below |
| 90 | enter | `log` | 560 | van below |
| 0 | focus | `camera` | 900 | op input, workflow, agent, uitkomst, tools, plafond, log |
| 398 | draw | `plafond>agent` | 600 |  |
| 1118 | draw | `agent>log` | 600 |  |
| 1718 | travel | `agent>log` | 1300 | 1× data |
| 3098 | state | `plafond` | 0 | ok |
| 3098 | state | `log` | 0 | ok |
| 3098 | state | `tools` | 0 | ok |
| 3098 | state | `uitkomst` | 0 | ok |

**Tekstalternatief:** Plafond en log. Verschijnt: Plafond, Log. Plafond hoort bij Agent. Een pakketje data reist van Agent naar Log. Plafond wordt gelukt. Log wordt gelukt. Toollijst wordt gelukt. Uitkomst wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Elke binnenkomende lead moet naar de juiste collega, op basis van drie vaste criteria. Agent of workflow?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op input, workflow, agent, uitkomst, tools, plafond, log |

**Keuze:** Wat bouw je?

- **Workflow: de regels staan vast, dus je wilt voorspelbaar gedrag** ✓ — Staan de stappen vast vóór het draait, dan is het een workflow, eventueel met een AI-stap. Een agent voegt hier alleen onvoorspelbaarheid en kosten toe. *(speelt 3 gebeurtenissen)*
- **Agent, dat is moderner** ✗ — Drie vaste criteria zijn geen open taak. Je betaalt voor onvoorspelbaarheid die je niet nodig had. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Input, Workflow, Agent, Uitkomst, Toollijst, Plafond, Log.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Input → Workflow, Input → Agent, Workflow → Uitkomst, Agent → Toollijst, Toollijst → Agent, Agent → Uitkomst, Plafond · Agent, Agent → Log

**Uitleg**

Workflow: jij bepaalt de stappen vooraf. Agent: het model kiest tijdens het draaien. Workflows zijn voorspelbaar, testbaar en constant in kosten; agents kunnen improviseren en zijn daarom onvoorspelbaar. Een agent is zo veilig als zijn toollijst, en hoort meestal binnen een workflow, niet in plaats ervan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op input, workflow, agent, uitkomst, tools, plafond, log |
| 120 | travel | `input>workflow` | 1300 | 1× request |
| 380 | travel | `input>agent` | 1300 | 1× request |
| 640 | travel | `workflow>uitkomst` | 1300 | 1× request |
| 900 | travel | `agent>tools` | 1300 | 1× request |
| 1160 | travel | `tools>agent` | 1300 | 1× request |
| 1420 | travel | `agent>uitkomst` | 1300 | 1× request |
| 1680 | travel | `agent>log` | 1300 | 1× request |
| 1940 | state | `workflow` | 0 | ok |
| 1940 | state | `plafond` | 0 | ok |
| 1940 | state | `log` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Input naar Workflow. Een vraag reist van Input naar Agent. Een vraag reist van Workflow naar Uitkomst. Een vraag reist van Agent naar Toollijst. Een vraag reist van Toollijst naar Agent. Een vraag reist van Agent naar Uitkomst. Plafond hoort bij Agent. Een vraag reist van Agent naar Log. Workflow wordt gelukt. Plafond wordt gelukt. Log wordt gelukt.
