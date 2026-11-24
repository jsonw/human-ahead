# Storyboard — Aanvulling, controle, vaardigheden, verandering

Scène `mensen-en-ai-vier-thema` · versie 1 · les: ai-operating-system/aanvulling-controle-vaardigheden-verandering · AI Operating System voor je bedrijf · module "Mensen en AI"

Gegenereerd uit `src/content/scenes/mensen-en-ai-vier-thema.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom AI taken verandert en geen banen vervangt, en wat dat per rol betekent.
- Hoe controle een normaal onderdeel van het werk wordt, met tijd en zonder afstempelen.
- Wat de AI-geletterdheidsplicht vraagt, en hoe je weerstand behandelt als informatie.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `ai` | AI-assistent | Assistent | concept, samenvatting, opzoeken | (-8.16, 2.14) | — |
| `concept` | Antwoord | Concept |  | (-4.72, -1.29) | — |
| `medewerker` | Medewerker | Medewerker | oordeel en relatie worden zwaarder | (-1.29, -4.72) | — |
| `leestijd` | Agenda | Leestijd | ingepland, geen extraatje | (2.14, -8.16) | — |
| `fouten` | Archiefdoos | Plek voor fouten | bij de eigenaar van het beleid | (6.44, -0.42) | — |
| `leerplan` | Deelnemer | Leerplan per rol | aantoonbaar | (3.01, 3.01) | — |
| `scepticus` | Mens | Collega die niet wil | baan, fouten of tijd? | (-0.42, 6.44) | — |

## Verbindingen

`ai` → `concept` · `concept` → `medewerker` · `leestijd` → `medewerker` · `medewerker` → `fouten` · `leerplan` → `medewerker` · `medewerker` → `scepticus`

## Stappen

### 1. Aanvulling: taken verschuiven, niet banen

**Soort:** Idee · **duur tijdlijn:** 6694 ms · **wat verandert:** Assistent, Concept, Medewerker, Assistent → Concept, Concept → Medewerker

**Uitleg**

AI neemt het deel over dat uit taal, structuur en herhaling bestaat: het eerste concept, de samenvatting, het opzoeken. Wat overblijft wordt zwaarder: het oordeel, de relatie, de verantwoordelijkheid voor wat naar buiten gaat. Per rol één zin, besproken met de persoon zelf: dit deel wordt conceptwerk, dit deel wordt belangrijker.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 90 | enter | `concept` | 560 | van below |
| 180 | enter | `medewerker` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, concept, medewerker |
| 488 | draw | `ai>concept` | 571 |  |
| 1059 | travel | `ai>concept` | 2454 | 1× response |
| 3593 | draw | `concept>medewerker` | 571 |  |
| 4164 | travel | `concept>medewerker` | 2450 | 1× data |
| 6694 | state | `ai` | 0 | ok |

**Tekstalternatief:** Aanvulling: taken verschuiven, niet banen. Verschijnt: Assistent, Concept, Medewerker. Een antwoord reist van Assistent naar Concept. Een pakketje data reist van Concept naar Medewerker. Assistent wordt gelukt.

### 2. Controle: lezen is werk

**Soort:** Techniek · **duur tijdlijn:** 3413 ms · **wat verandert:** Leestijd, Leestijd → Medewerker

**Uitleg**

Als een offerte vroeger een uur kostte en nu twintig minuten, is vijf minuten lezen geen verlies maar onderdeel van de winst. Plan het in. Wie honderd goede concepten heeft gelezen, leest de honderdeerste niet meer echt; dus de vijf aandachtspunten als korte checklist naast het scherm, en bij midden-risico af en toe een tweede lezer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `leestijd` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, concept, medewerker, leestijd |
| 308 | draw | `leestijd>medewerker` | 571 |  |
| 879 | travel | `leestijd>medewerker` | 2454 | 1× data |
| 3413 | state | `leestijd` | 0 | ok |
| 3413 | state | `medewerker` | 0 | busy |

**Tekstalternatief:** Controle: lezen is werk. Verschijnt: Leestijd. Een pakketje data reist van Leestijd naar Medewerker. Leestijd wordt gelukt. Medewerker wordt bezig.

### 3. Een plek voor gevonden fouten

**Soort:** Techniek · **duur tijdlijn:** 5369 ms · **wat verandert:** Plek voor fouten, Medewerker → Plek voor fouten

**Uitleg**

Als iemand een fout ontdekt in AI-output die bijna naar buiten ging, moet dat ergens heen: een kanaal of een lijstje bij de eigenaar van het beleid. Niet om te straffen, maar omdat elke gevonden fout de briefing verbetert.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `fouten` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, concept, medewerker, leestijd, fouten |
| 308 | draw | `medewerker>fouten` | 685 |  |
| 993 | travel | `medewerker>fouten` | 4296 | 1× event |
| 5369 | state | `fouten` | 0 | ok |
| 5369 | state | `medewerker` | 0 | ok |

**Tekstalternatief:** Een plek voor gevonden fouten. Verschijnt: Plek voor fouten. Een gebeurtenis reist van Medewerker naar Plek voor fouten. Plek voor fouten wordt gelukt. Medewerker wordt gelukt.

### 4. Vaardigheden: passend bij de rol

**Soort:** Techniek · **duur tijdlijn:** 5369 ms · **wat verandert:** Leerplan per rol, Leerplan per rol → Medewerker

**Uitleg**

AI-geletterdheid geldt sinds februari 2025: geen verplicht certificaat, wel aantoonbaar. Eén training voor iedereen is te veel voor de monteur die alleen storingscodes opzoekt en te weinig voor wie de workflow beheert. Een basis voor iedereen die met AI werkt, een verdieping per rol, en een registratie van wie wat heeft afgerond.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `leerplan` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, concept, medewerker, leestijd, fouten, leerplan |
| 308 | draw | `leerplan>medewerker` | 685 |  |
| 993 | travel | `leerplan>medewerker` | 4296 | 1× data |
| 5369 | state | `leerplan` | 0 | ok |

**Tekstalternatief:** Vaardigheden: passend bij de rol. Verschijnt: Leerplan per rol. Een pakketje data reist van Leerplan per rol naar Medewerker. Leerplan per rol wordt gelukt.

### 5. Verandering: weerstand is informatie

**Soort:** Voorbeeld · **duur tijdlijn:** 5369 ms · **wat verandert:** Collega die niet wil, Medewerker → Collega die niet wil

**Uitleg**

Angst voor de baan: een eerlijk gesprek, klein beginnen. Angst voor fouten: maak van de scepticus de kwaliteitsbewaker. Geen tijd: leertijd is werktijd. De monteur bij Van Dijk wilde zijn naam niet onder een bericht met een verkeerde datum; hij werd degene die de briefing controleert en fouten verzamelt. En de collega die het al deed, vertelt het in het teamoverleg, zonder slides.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `scepticus` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, concept, medewerker, leestijd, fouten, leerplan, scepticus |
| 308 | draw | `medewerker>scepticus` | 685 |  |
| 993 | travel | `medewerker>scepticus` | 4296 | 1× data |
| 5369 | state | `scepticus` | 0 | ok |

**Tekstalternatief:** Verandering: weerstand is informatie. Verschijnt: Collega die niet wil. Een pakketje data reist van Medewerker naar Collega die niet wil. Collega die niet wil wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een medewerker weigert AI te gebruiken uit angst voor zijn baan. Wat is de beste reactie?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, concept, medewerker, leestijd, fouten, leerplan, scepticus |

**Keuze:** Wat doe je?

- **Het gesprek aangaan, laten zien welk werk verschuift en welk werk belangrijker wordt, klein beginnen** ✓ — Weerstand is informatie. Een kleine taak die de persoon zelf als last ervaart, gekozen door de persoon zelf. *(speelt 3 gebeurtenissen)*
- **Verplichten; het staat in het beleid** ✗ — Verplichting zonder gesprek levert sabotage of stiekem gebruik op. Verandermanagement is onderdeel van de strategie, geen bijzaak. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Assistent, Concept, Medewerker, Leestijd, Plek voor fouten, Leerplan per rol, Collega die niet wil.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5716 ms · **wat verandert:** Assistent → Concept, Concept → Medewerker, Leestijd → Medewerker, Medewerker → Plek voor fouten, Leerplan per rol → Medewerker, Medewerker → Collega die niet wil

**Uitleg**

AI verandert taken, niet banen: conceptwerk verschuift, oordeel en relatie worden belangrijker. Controle is werk: ingeplande leestijd, een korte checklist, een plek voor gevonden fouten. AI-geletterdheid is verplicht en passend bij de rol. Weerstand is informatie over baan, fouten of tijd: gesprek eerst, dan klein beginnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, concept, medewerker, leestijd, fouten, leerplan, scepticus |
| 120 | travel | `ai>concept` | 2454 | 1× request |
| 380 | travel | `concept>medewerker` | 2450 | 1× request |
| 640 | travel | `leestijd>medewerker` | 2454 | 1× request |
| 900 | travel | `medewerker>fouten` | 4296 | 1× request |
| 1160 | travel | `leerplan>medewerker` | 4296 | 1× request |
| 1420 | travel | `medewerker>scepticus` | 4296 | 1× request |
| 1680 | state | `medewerker` | 0 | ok |
| 1680 | state | `scepticus` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Assistent naar Concept. Een vraag reist van Concept naar Medewerker. Een vraag reist van Leestijd naar Medewerker. Een vraag reist van Medewerker naar Plek voor fouten. Een vraag reist van Leerplan per rol naar Medewerker. Een vraag reist van Medewerker naar Collega die niet wil. Medewerker wordt gelukt. Collega die niet wil wordt gelukt.
