# Storyboard — Agenda, CRM, documentatie

Scène `praktische-scenarios-voor-een-klein-bedrijf` · versie 1 · les: bouwen-met-ai/praktische-scenarios-voor-een-klein-bedrijf · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "MCP: Model Context Protocol"

Gegenereerd uit `src/content/scenes/praktische-scenarios-voor-een-klein-bedrijf.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Drie koppelingen die voor een klein bedrijf het meest opleveren: agenda, CRM, documentatie.
- Per scenario wat het concreet oplevert, waar het risico zit en wat je eerst regelt.
- Hoe je je eerste koppeling kiest, en waarom dat bijna altijd de documentatie is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `agenda` | Agenda | Agenda | Mira: alleen beschikbaarheid | (-9.32, 2.44) | — |
| `crm` | CRM | CRM | Studio Noord: klantkaart | (-5.4, -1.48) | — |
| `docs` | Kennisbank | Documentatie | Van Dijk: één versie per onderwerp | (-1.48, -5.4) | — |
| `assistent` | AI-assistent | Assistent | kijkt zelf, alleen lezen | (2.44, -9.32) | — |
| `concept` | Antwoord | Concept | voorstel, mail of antwoord | (7.36, -0.48) | — |
| `jij` | Ondernemer | Jij | controleert en verstuurt | (3.44, 3.44) | — |
| `klant` | Klant | Klant | krijgt alleen wat jij stuurt | (-0.48, 7.36) | — |

## Verbindingen

`agenda` → `assistent` · `assistent` → `concept` · `concept` → `jij` · `jij` → `klant` · `crm` → `assistent` · `docs` → `assistent`

## Stappen

### 1. Drie koppelingen, alle drie beginnen met lezen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Agenda, CRM, Documentatie, Assistent

**Uitleg**

Je sleept elke dag informatie uit drie of vier systemen bij elkaar om een vraag te beantwoorden die in één zin past. Met een assistent die zelf kan kijken, verandert dat.
Let op het patroon: in alle drie de scenario's begint het met lezen, en in alle drie is de voorbereiding belangrijker dan de koppeling.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agenda` | 560 | van below |
| 90 | enter | `crm` | 560 | van below |
| 180 | enter | `docs` | 560 | van below |
| 270 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op agenda, crm, docs, assistent |

**Tekstalternatief:** Drie koppelingen, alle drie beginnen met lezen. Verschijnt: Agenda, CRM, Documentatie, Assistent.

### 2. Scenario 1: de agenda

**Soort:** Voorbeeld · **duur tijdlijn:** 9424 ms · **wat verandert:** Concept, Jij, Klant, Agenda → Assistent, Assistent → Concept, Concept → Jij, Jij → Klant

**Uitleg**

Een aanmelder mailt Mira: 'Kan het ergens volgende week in de ochtend?' Met een leeskoppeling vraagt ze de assistent welke ochtenden ze anderhalf uur vrij heeft, met een halfuur marge na een sessie. Ze krijgt drie opties en een conceptmail. Zij controleert en verstuurt.
Eerst regelen: een apart account met leesrechten, alleen beschikbaarheid en titels waar dat kan. Afspraken aanmaken komt later, als voorstel dat Mira bevestigt.

> **Oordeel.** Lezen plus voorstellen. Definitief maken doe jij. Een dubbele afspraak met een cliënt is geen klein ongemak.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 560 | van below |
| 90 | enter | `jij` | 560 | van below |
| 180 | enter | `klant` | 560 | van below |
| 0 | focus | `camera` | 900 | op agenda, crm, docs, assistent, concept, jij, klant |
| 488 | highlight | `agenda` | 260 | aan |
| 488 | draw | `agenda>assistent` | 600 |  |
| 1088 | travel | `agenda>assistent` | 1300 | 1× data |
| 2468 | draw | `assistent>concept` | 600 |  |
| 3068 | travel | `assistent>concept` | 1300 | 1× response |
| 4448 | draw | `concept>jij` | 528 |  |
| 4976 | travel | `concept>jij` | 1300 | 1× response |
| 6356 | draw | `jij>klant` | 528 |  |
| 6884 | travel | `jij>klant` | 1300 | 1× request |
| 8264 | state | `agenda` | 0 | ok |
| 8264 | state | `concept` | 0 | ok |
| 8264 | state | `jij` | 0 | ok |
| 9164 | highlight | `agenda` | 260 | uit |

**Tekstalternatief:** Scenario 1: de agenda. Verschijnt: Concept, Jij, Klant. Een pakketje data reist van Agenda naar Assistent. Een antwoord reist van Assistent naar Concept. Een antwoord reist van Concept naar Jij. Een vraag reist van Jij naar Klant. Agenda wordt gelukt. Concept wordt gelukt. Jij wordt gelukt.

### 3. Scenario 2: het CRM

**Soort:** Voorbeeld · **duur tijdlijn:** 7400 ms · **wat verandert:** CRM → Assistent, Assistent → Concept, Concept → Jij, Jij → Klant

**Uitleg**

Een bestaande klant van Studio Noord vraagt een voorstel voor een tweede vestiging. Sam vraagt de assistent om een conceptvoorstel in de stijl van het vorige, met wat ze toen hebben geleerd. De assistent leest de klantkaart via de server en schrijft het concept. Sam leest, schrapt een alinea en verstuurt.
Eerst regelen: een CRM is een verzameling persoonsgegevens. De AVG geldt onverminderd; vraag naar de verwerkersovereenkomst en de opslaglocatie. Versturen naar de klant doet de assistent nooit zelf.

> **Oordeel.** Lezen eerst. Notities als voorstel. Versturen nooit zelf: dat is onomkeerbaar en raakt de relatie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, crm, docs, assistent, concept, jij, klant |
| 120 | highlight | `crm` | 260 | aan |
| 120 | draw | `crm>assistent` | 600 |  |
| 720 | travel | `crm>assistent` | 1300 | 1× data |
| 2100 | travel | `assistent>concept` | 1300 | 1× response |
| 3480 | travel | `concept>jij` | 1300 | 1× response |
| 4860 | travel | `jij>klant` | 1300 | 1× request |
| 6240 | state | `crm` | 0 | warn |
| 6240 | state | `agenda` | 0 | idle |
| 6240 | state | `klant` | 0 | ok |
| 7140 | highlight | `crm` | 260 | uit |

**Tekstalternatief:** Scenario 2: het CRM. Een pakketje data reist van CRM naar Assistent. Een antwoord reist van Assistent naar Concept. Een antwoord reist van Concept naar Jij. Een vraag reist van Jij naar Klant. CRM wordt een waarschuwing. Agenda wordt rustig. Klant wordt gelukt.

### 4. Scenario 3: de documentatie

**Soort:** Voorbeeld · **duur tijdlijn:** 5948 ms · **wat verandert:** Documentatie → Assistent, Assistent → Concept, Concept → Jij

**Uitleg**

Een nieuwe monteur bij Van Dijk vraagt hoe ze een garantiegeval op een warmtepomp afhandelen. Het antwoord staat in een procedure die drie keer is bijgewerkt en in twee mappen staat. Met een leeskoppeling krijgt hij de stappen en de link naar het document.
Eerst regelen: niet de koppeling, maar de bron. Drie versies van de procedure geven drie antwoorden. Besteed de eerste dag aan opschonen: één versie per onderwerp, een datum erop, oude versies weg.

> **De regel voor je eerste koppeling.** Begin met het systeem dat de minste persoonsgegevens bevat en waar je het vaakst dezelfde vraag beantwoordt. Voor de meeste kleine bedrijven is dat de documentatie. Eén server, alleen lezen, een week testen met vragen waarvan je het antwoord al weet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, crm, docs, assistent, concept, jij, klant |
| 120 | highlight | `docs` | 260 | aan |
| 120 | draw | `docs>assistent` | 528 |  |
| 648 | travel | `docs>assistent` | 1300 | 1× data |
| 2028 | travel | `assistent>concept` | 1300 | 1× response |
| 3408 | travel | `concept>jij` | 1300 | 1× response |
| 4788 | state | `docs` | 0 | ok |
| 4788 | state | `crm` | 0 | idle |
| 5688 | highlight | `docs` | 260 | uit |

**Tekstalternatief:** Scenario 3: de documentatie. Een pakketje data reist van Documentatie naar Assistent. Een antwoord reist van Assistent naar Concept. Een antwoord reist van Concept naar Jij. Documentatie wordt gelukt. CRM wordt rustig.

### 5. Wat MCP niet voor je doet

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Een standaard voor koppelen zegt niets over wát je koppelt. Drie dingen blijven jouw werk: de kennis op orde brengen (een rommelige kennisbank geeft rommelige antwoorden), beslissen wie wat mag (MCP maakt rechten instelbaar, het stelt ze niet in), en het proces zelf verbeteren. Een slecht proces dat sneller gaat, is nog steeds een slecht proces.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, crm, docs, assistent, concept, jij, klant |
| 120 | highlight | `jij` | 260 | aan |
| 120 | state | `agenda` | 0 | idle |
| 120 | state | `crm` | 0 | idle |
| 120 | state | `docs` | 0 | warn |
| 120 | state | `assistent` | 0 | idle |
| 1020 | highlight | `jij` | 260 | uit |

**Tekstalternatief:** Wat MCP niet voor je doet. Agenda wordt rustig. CRM wordt rustig. Documentatie wordt een waarschuwing. Assistent wordt rustig.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt je eerste koppeling maken. Waarom begin je bij de documentatie en niet bij het CRM?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, crm, docs, assistent, concept, jij, klant |

**Keuze:** Waar begin je, en waarom?

- **Documentatie: minste persoonsgegevens, laagste risico, de meeste herhaalde vragen** ✓ — Het systeem met de minste persoonsgegevens en de meeste herhaalde vragen is je eerste koppeling. Alleen lezen. Als de bron niet schoon is, is opschonen stap één. Het CRM vraagt eerst AVG-afspraken. *(speelt 5 gebeurtenissen)*
- **CRM: daar zit de meeste waarde, dus daar begin je** ✗ — Een CRM is een verzameling persoonsgegevens; de assistent is dan een verwerking en je moet weten waar de gegevens heen gaan. Dat regel je eerst, en dat kost meer dan een eerste koppeling. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Agenda, CRM, Documentatie, Assistent, Concept, Jij, Klant.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Agenda → Assistent, Assistent → Concept, Concept → Jij, Jij → Klant, CRM → Assistent, Documentatie → Assistent

**Uitleg**

Drie koppelingen met de meeste waarde: agenda, CRM, documentatie. Alle drie beginnen met lezen. Documentatie eerst: laagste risico, snelste resultaat, en de bron opschonen is stap één. CRM en agenda bevatten persoonsgegevens: apart leesaccount, AVG-afspraken, voorstellen in plaats van acties. MCP koppelt. Wat je koppelt, wie wat mag en of het proces goed is, blijft jouw werk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op agenda, crm, docs, assistent, concept, jij, klant |
| 120 | travel | `agenda>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>concept` | 1300 | 1× request |
| 640 | travel | `concept>jij` | 1300 | 1× request |
| 900 | travel | `jij>klant` | 1300 | 1× request |
| 1160 | travel | `crm>assistent` | 1300 | 1× request |
| 1420 | travel | `docs>assistent` | 1300 | 1× request |
| 1680 | state | `agenda` | 0 | ok |
| 1680 | state | `crm` | 0 | ok |
| 1680 | state | `docs` | 0 | ok |
| 1680 | state | `assistent` | 0 | idle |
| 1680 | state | `concept` | 0 | ok |
| 1680 | state | `jij` | 0 | ok |
| 1680 | state | `klant` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Agenda naar Assistent. Een vraag reist van Assistent naar Concept. Een vraag reist van Concept naar Jij. Een vraag reist van Jij naar Klant. Een vraag reist van CRM naar Assistent. Een vraag reist van Documentatie naar Assistent. Agenda wordt gelukt. CRM wordt gelukt. Documentatie wordt gelukt. Assistent wordt rustig. Concept wordt gelukt. Jij wordt gelukt. Klant wordt gelukt.
