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
| `jij` | Ondernemer | Jij | geeft een doel | (-5.15, 0.34) | — |
| `assistent` | AI-assistent | Assistent | antwoordt | (-2.41, -2.41) | — |
| `agent` | AI-agent | Agent | handelt | (0.34, -5.15) | — |
| `crm` | CRM | CRM | klantgegevens | (5.15, -0.34) | — |
| `mail` | E-mail | E-mail | gaat de deur uit | (2.41, 2.41) | — |
| `mens` | Goedkeuring | Mens | vóór elke onomkeerbare actie | (-0.34, 5.15) | — |

## Verbindingen

`jij` → `assistent` · `assistent` → `jij` · `jij` → `agent` · `agent` → `crm` · `crm` → `agent` · `agent` → `mail` · `agent` → `mens` · `mens` → `mail`

## Stappen

### 1. Een assistent antwoordt

**Soort:** Idee · **duur tijdlijn:** 5482 ms · **wat verandert:** Jij, Assistent, Jij → Assistent, Assistent → Jij

**Uitleg**

Jij vraagt, de assistent geeft tekst terug. Jij beslist wat ermee gebeurt. Een fout levert een verkeerde tekst op; jij ziet het, jij corrigeert het.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent |
| 398 | draw | `jij>assistent` | 541 |  |
| 939 | travel | `jij>assistent` | 1961 | 1× request |
| 2980 | draw | `assistent>jij` | 541 |  |
| 3521 | travel | `assistent>jij` | 1961 | 1× response |

**Tekstalternatief:** Een assistent antwoordt. Verschijnt: Jij, Assistent. Een vraag reist van Jij naar Assistent. Een antwoord reist van Assistent naar Jij.

### 2. Een agent handelt

**Soort:** Techniek · **duur tijdlijn:** 17598 ms · **wat verandert:** Agent, CRM, E-mail, Jij → Agent, Agent → CRM, CRM → Agent, Agent → E-mail

**Uitleg**

Je geeft een doel: "zorg dat deze lead wordt opgevolgd". De agent bepaalt zelf de stappen: opzoeken in het CRM, een mail schrijven, versturen, een taak aanmaken. Hetzelfde model, andere rechten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agent` | 560 | van below |
| 90 | enter | `crm` | 560 | van below |
| 180 | enter | `mail` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent, agent, crm, mail |
| 488 | draw | `jij>agent` | 662 |  |
| 1150 | travel | `jij>agent` | 3921 | 1× request |
| 5151 | draw | `agent>crm` | 632 |  |
| 5783 | travel | `agent>crm` | 3436 | 1× data |
| 9299 | draw | `crm>agent` | 632 |  |
| 9931 | travel | `crm>agent` | 3436 | 1× data |
| 13447 | draw | `agent>mail` | 632 |  |
| 14079 | travel | `agent>mail` | 3439 | 1× response |
| 17598 | state | `mail` | 0 | ok |

**Tekstalternatief:** Een agent handelt. Verschijnt: Agent, CRM, E-mail. Een vraag reist van Jij naar Agent. Een pakketje data reist van Agent naar CRM. Een pakketje data reist van CRM naar Agent. Een antwoord reist van Agent naar E-mail. E-mail wordt gelukt.

### 3. Een fout heeft al iets gedaan

**Soort:** Probleem · **duur tijdlijn:** 3639 ms · **wat verandert:** Agent → E-mail

**Uitleg**

Een agent die een fout maakt, heeft al gemaild, geboekt of gewijzigd. Vaak zie je het pas als de klant het ziet. Daarom zit het risico niet in slimheid, maar in rechten.

> **Stel altijd.** Wat gebeurt er als het fout gaat, en wie merkt dat als eerste?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, assistent, agent, crm, mail |
| 120 | travel | `agent>mail` | 3439 | 1× error |
| 3639 | state | `mail` | 0 | error |
| 3639 | state | `agent` | 0 | warn |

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

**Soort:** Samenvatting · **duur tijdlijn:** 7553 ms · **wat verandert:** Mens, Agent → Mens, Mens → E-mail

**Uitleg**

Assistent: antwoordt. Agent: handelt. Lezen vóór schrijven, en een mens vóór elke onomkeerbare actie. Vaste regels → workflow; open en variabel met lage foutkosten → eventueel een agent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mens` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent, agent, crm, mail, mens |
| 308 | draw | `agent>mens` | 662 |  |
| 970 | travel | `agent>mens` | 3921 | 1× response |
| 4971 | draw | `mens>mail` | 541 |  |
| 5512 | travel | `mens>mail` | 1961 | 1× ok |
| 7553 | state | `mail` | 0 | ok |
| 7553 | state | `agent` | 0 | idle |
| 7553 | state | `mens` | 0 | ok |

**Tekstalternatief:** Samengevat. Verschijnt: Mens. Een antwoord reist van Agent naar Mens. Een bevestiging reist van Mens naar E-mail. E-mail wordt gelukt. Agent wordt rustig. Mens wordt gelukt.
