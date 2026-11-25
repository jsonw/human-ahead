# Storyboard — Assistent of agent: het verschil is rechten

Scène `assistent-of-agent` · versie 1 · les: ai-voor-ondernemers/ai-agents · AI voor ondernemers · module "Het nieuwe AI-landschap"

Gegenereerd uit `src/content/scenes/assistent-of-agent.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een agent onderscheidt van een assistent: handelen in plaats van antwoorden.
- Waarom een fout van een agent al iets gedaan heeft.
- De vraag die je stelt vóór je een agent iets laat doen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Ondernemer | Jij | geeft een doel | (-7.36, 0.48) | — |
| `assistent` | AI-assistent | Assistent | antwoordt | (-3.44, -3.44) | — |
| `agent` | AI-agent | Agent | handelt | (0.48, -7.36) | — |
| `crm` | CRM | CRM | klantgegevens | (7.36, -0.48) | — |
| `mail` | E-mail | E-mail | gaat de deur uit | (3.44, 3.44) | — |
| `mens` | Goedkeuring | Mens | vóór elke onomkeerbare actie | (-0.48, 7.36) | — |

## Verbindingen

`jij` → `assistent` · `assistent` → `jij` · `jij` → `agent` · `agent` → `crm` · `crm` → `agent` · `agent` → `mail` · `agent` → `mens` · `mens` → `mail`

## Stappen

### 1. Een assistent antwoordt

**Soort:** Idee · **duur tijdlijn:** 4134 ms · **wat verandert:** Jij, Assistent, Jij → Assistent, Assistent → Jij

**Uitleg**

Jij vraagt, de assistent geeft tekst terug. Jij beslist wat ermee gebeurt. Een fout levert een verkeerde tekst op; jij ziet het, jij corrigeert het.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent |
| 398 | draw | `jij>assistent` | 528 |  |
| 926 | travel | `jij>assistent` | 1300 | 1× request |
| 2306 | draw | `assistent>jij` | 528 |  |
| 2834 | travel | `assistent>jij` | 1300 | 1× response |

**Tekstalternatief:** Een assistent antwoordt. Verschijnt: Jij, Assistent. Een vraag reist van Jij naar Assistent. Een antwoord reist van Assistent naar Jij.

### 2. Een agent handelt

**Soort:** Techniek · **duur tijdlijn:** 8408 ms · **wat verandert:** Agent, CRM, E-mail, Jij → Agent, Agent → CRM, CRM → Agent, Agent → E-mail

**Uitleg**

Je geeft een doel: "zorg dat deze lead wordt opgevolgd". De agent bepaalt zelf de stappen: opzoeken in het CRM, een mail schrijven, versturen, een taak aanmaken. Hetzelfde model, andere rechten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agent` | 560 | van below |
| 90 | enter | `crm` | 560 | van below |
| 180 | enter | `mail` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent, agent, crm, mail |
| 488 | draw | `jij>agent` | 600 |  |
| 1088 | travel | `jij>agent` | 1300 | 1× request |
| 2468 | draw | `agent>crm` | 600 |  |
| 3068 | travel | `agent>crm` | 1300 | 1× data |
| 4448 | draw | `crm>agent` | 600 |  |
| 5048 | travel | `crm>agent` | 1300 | 1× data |
| 6428 | draw | `agent>mail` | 600 |  |
| 7028 | travel | `agent>mail` | 1300 | 1× response |
| 8408 | state | `mail` | 0 | ok |

**Tekstalternatief:** Een agent handelt. Verschijnt: Agent, CRM, E-mail. Een vraag reist van Jij naar Agent. Een pakketje data reist van Agent naar CRM. Een pakketje data reist van CRM naar Agent. Een antwoord reist van Agent naar E-mail. E-mail wordt gelukt.

### 3. Een fout heeft al iets gedaan

**Soort:** Probleem · **duur tijdlijn:** 1500 ms · **wat verandert:** Agent → E-mail

**Uitleg**

Een agent die een fout maakt, heeft al gemaild, geboekt of gewijzigd. Vaak zie je het pas als de klant het ziet. Daarom zit het risico niet in slimheid, maar in rechten.

> **Stel altijd.** Wat gebeurt er als het fout gaat, en wie merkt dat als eerste?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, assistent, agent, crm, mail |
| 120 | travel | `agent>mail` | 1300 | 1× error |
| 1500 | state | `mail` | 0 | error |
| 1500 | state | `agent` | 0 | warn |

**Tekstalternatief:** Een fout heeft al iets gedaan. Een fout reist van Agent naar E-mail. E-mail wordt een fout. Agent wordt een waarschuwing.

### 4. Workflow of agent?

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Elke maandag een rapport uit dezelfde drie bronnen, in hetzelfde formaat. Wat kies je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, assistent, agent, crm, mail |

**Keuze:** Wat past hier?

- **Een vaste workflow** ✓ — Vaste regels, hetzelfde elke keer: een workflow is goedkoper, voorspelbaar en zonder verrassingen. *(speelt 2 gebeurtenissen)*
- **Een agent** ✗ — Een agent loont bij open, variabele taken met lage foutkosten. Hier zijn de stappen bekend; dan is vrijheid alleen risico. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Workflow of agent?. In beeld: Jij, Assistent, Agent, CRM, E-mail.

### 5. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4196 ms · **wat verandert:** Mens, Agent → Mens, Mens → E-mail

**Uitleg**

Assistent: antwoordt. Agent: handelt. Lezen vóór schrijven, en een mens vóór elke onomkeerbare actie. Vaste regels → workflow; open en variabel met lage foutkosten → eventueel een agent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mens` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent, agent, crm, mail, mens |
| 308 | draw | `agent>mens` | 600 |  |
| 908 | travel | `agent>mens` | 1300 | 1× response |
| 2288 | draw | `mens>mail` | 528 |  |
| 2816 | travel | `mens>mail` | 1300 | 1× ok |
| 4196 | state | `mail` | 0 | ok |
| 4196 | state | `agent` | 0 | idle |
| 4196 | state | `mens` | 0 | ok |

**Tekstalternatief:** Samengevat. Verschijnt: Mens. Een antwoord reist van Agent naar Mens. Een bevestiging reist van Mens naar E-mail. E-mail wordt gelukt. Agent wordt rustig. Mens wordt gelukt.
