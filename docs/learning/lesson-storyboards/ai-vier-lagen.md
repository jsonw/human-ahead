# Storyboard — AI zonder jargon: vier lagen

Scène `ai-vier-lagen` · versie 1 · les: ai-voor-ondernemers/ai-zonder-jargon · AI voor ondernemers · module "Wat AI eigenlijk is"

Gegenereerd uit `src/content/scenes/ai-vier-lagen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat mensen bedoelen als ze "AI" zeggen: vier lagen die op elkaar bouwen.
- Welke laag jij als ondernemer gebruikt.
- De weegzin: wat gebeurt er als het fout gaat, en wie controleert?

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `regels` | Workflow | Regels | als dit, dan dat | (-3.67, 3.68) | — |
| `ml` | Triage | Machine learning | patronen uit voorbeelden | (-1.23, 1.23) | — |
| `genai` | Taalmodel | Generatieve AI | maakt iets nieuws | (1.23, -1.23) | — |
| `agent` | AI-agent | Agent | handelt in systemen | (3.68, -3.67) | — |
| `jij` | Ondernemer | Jij | controleert | (4.2, 8.6) | — |

## Verbindingen

`regels` → `ml` · `ml` → `genai` · `genai` → `agent` · `agent` → `jij`

## Stappen

### 1. "AI" is geen ding

**Soort:** Probleem · **duur tijdlijn:** 1468 ms · **wat verandert:** Regels

**Uitleg**

Een leverancier zegt "wij doen AI". Je spamfilter doet dat ook, net als ChatGPT. Dat zijn niet dezelfde dingen, en ze vragen niet dezelfde controle.
Daarom zetten we de vier lagen naast elkaar, in de volgorde waarin ze zijn ontstaan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regels` | 560 | van below |
| 0 | focus | `camera` | 900 | op regels |
| 308 | highlight | `regels` | 260 | aan |
| 1208 | highlight | `regels` | 260 | uit |

**Tekstalternatief:** "AI" is geen ding. Verschijnt: Regels.

### 2. Laag 1: regels

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Iemand schrijft op: als dit, dan dat. De routeplanner, de thermostaat, het spamfilter van tien jaar geleden. Nuttig, maar niet wat mensen vandaag bedoelen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op regels |
| 120 | state | `regels` | 0 | ok |

**Tekstalternatief:** Laag 1: regels. Regels wordt gelukt.

### 3. Laag 2: machine learning

**Soort:** Techniek · **duur tijdlijn:** 2662 ms · **wat verandert:** Machine learning, Regels → Machine learning

**Uitleg**

In plaats van regels te schrijven geef je het systeem duizenden voorbeelden; het vindt zelf de patronen. Je bank herkent zo een verdachte transactie. Dit draait al jaren onzichtbaar in je software.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ml` | 560 | van below |
| 0 | focus | `camera` | 900 | op regels, ml |
| 308 | draw | `regels>ml` | 528 |  |
| 836 | travel | `regels>ml` | 1746 | 1× data |
| 2662 | state | `ml` | 0 | ok |

**Tekstalternatief:** Laag 2: machine learning. Verschijnt: Machine learning. Een pakketje data reist van Regels naar Machine learning. Machine learning wordt gelukt.

### 4. Laag 3: generatieve AI

**Soort:** Techniek · **duur tijdlijn:** 2673 ms · **wat verandert:** Generatieve AI, Machine learning → Generatieve AI

**Uitleg**

De sprong van de laatste jaren: het systeem herkent niet alleen patronen, het maakt iets nieuws. Tekst, beeld, code. Dit bedoelt vrijwel iedereen als ze nu "AI" zeggen, en dit is de laag die jij gebruikt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `genai` | 560 | van below |
| 0 | focus | `camera` | 900 | op regels, ml, genai |
| 308 | draw | `ml>genai` | 528 |  |
| 836 | travel | `ml>genai` | 1757 | 1× data |
| 2673 | state | `genai` | 0 | ok |

**Tekstalternatief:** Laag 3: generatieve AI. Verschijnt: Generatieve AI. Een pakketje data reist van Machine learning naar Generatieve AI. Generatieve AI wordt gelukt.

### 5. Laag 4: agents

**Soort:** Techniek · **duur tijdlijn:** 2662 ms · **wat verandert:** Agent, Generatieve AI → Agent

**Uitleg**

Generatieve AI die zelf stappen zet in andere systemen: mail versturen, een record wijzigen. Hoe hoger de laag, hoe belangrijker de vraag wie er controleert.

> **De weegzin.** Plaats elk aanbod in een laag en vraag: wat gebeurt er als het fout gaat, en wie merkt dat als eerste?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agent` | 560 | van below |
| 0 | focus | `camera` | 900 | op regels, ml, genai, agent |
| 308 | draw | `genai>agent` | 528 |  |
| 836 | travel | `genai>agent` | 1746 | 1× response |
| 2662 | state | `agent` | 0 | warn |

**Tekstalternatief:** Laag 4: agents. Verschijnt: Agent. Een antwoord reist van Generatieve AI naar Agent. Agent wordt een waarschuwing.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een webshop stelt producten voor op basis van wat anderen kochten. Welke laag is dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op regels, ml, genai, agent |

**Keuze:** Welke laag?

- **Machine learning** ✓ — Patronen uit duizenden voorbeelden, zonder dat iemand de regels schreef. Laag twee zit al in je software. *(speelt 3 gebeurtenissen)*
- **Generatieve AI** ✗ — Generatieve AI maakt iets nieuws (tekst, beeld). Een aanbeveling kiest uit wat er al is: laag twee. *(speelt 3 gebeurtenissen)*
- **Een agent** ✗ — Een agent handelt zelf in systemen. De webshop doet een voorstel; jij of de klant beslist. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Regels, Machine learning, Generatieve AI, Agent.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5657 ms · **wat verandert:** Jij, Agent → Jij

**Uitleg**

Vier lagen: regels, machine learning, generatieve AI, agents. Jij gebruikt laag drie; laag twee zit al in je software. Hoe hoger de laag, hoe belangrijker wie er controleert, en dat ben jij.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 0 | focus | `camera` | 900 | op regels, ml, genai, agent, jij |
| 308 | draw | `agent>jij` | 701 |  |
| 1009 | travel | `agent>jij` | 4568 | 1× response |
| 5657 | state | `jij` | 0 | ok |

**Tekstalternatief:** Samengevat. Verschijnt: Jij. Een antwoord reist van Agent naar Jij. Jij wordt gelukt.
