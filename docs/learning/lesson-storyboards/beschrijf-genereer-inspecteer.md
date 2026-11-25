# Storyboard — Beschrijf, genereer, inspecteer, itereer, test

Scène `beschrijf-genereer-inspecteer` · versie 1 · les: bouwen-met-ai/beschrijf-genereer-inspecteer-itereer-test · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "Apps bouwen in Lovable-stijl"

Gegenereerd uit `src/content/scenes/beschrijf-genereer-inspecteer.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf stappen die bij Lovable, Bolt, v0 en elke volgende tool hetzelfde zijn.
- Waarom beschrijven en inspecteren de kwaliteit bepalen, niet de generatie.
- Eén wijziging per ronde en een testaccount per rol.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `opdracht` | Prompt | Beschrijving | gebruikers, taken, data, rechten | (-9.66, 0.63) | — |
| `tool` | AI-assistent | Bouwtool | genereert in minuten | (-4.51, -4.51) | — |
| `app` | Website | Eerste versie |  | (0.63, -9.66) | — |
| `db` | Database | Database | wie ziet welke rijen? | (9.66, -0.63) | — |
| `inspectie` | Test | Inspectie | tabellen, sleutels, toegangsregels | (4.51, 4.51) | — |
| `test` | Team | Testaccounts | één per rol | (-0.63, 9.66) | — |

## Verbindingen

`opdracht` → `tool` · `tool` → `app` · `tool` → `db` · `app` → `inspectie` · `inspectie` → `db` · `db` → `inspectie` · `inspectie` → `tool` · `test` → `app` · `app` → `test`

## Stappen

### 1. Vijf stappen, bij elke tool gelijk

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Beschrijving, Bouwtool, Eerste versie

**Uitleg**

Beschrijf, genereer, inspecteer, itereer, test. De tools veranderen elk kwartaal; de werkwijze niet. Twee van de vijf stappen bepalen of je straks iets hebt dat je kunt vertrouwen, en dat zijn precies de minst spectaculaire.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `opdracht` | 560 | van below |
| 90 | enter | `tool` | 560 | van below |
| 180 | enter | `app` | 560 | van below |
| 0 | focus | `camera` | 900 | op opdracht, tool, app |

**Tekstalternatief:** Vijf stappen, bij elke tool gelijk. Verschijnt: Beschrijving, Bouwtool, Eerste versie.

### 2. Beschrijf in drie lagen plus rechten

**Soort:** Techniek · **duur tijdlijn:** 2028 ms · **wat verandert:** Beschrijving → Bouwtool

**Uitleg**

Wie gebruikt het en in welke rol, wat moeten ze kunnen doen, welke gegevens zitten erin en hoe hangen die samen. Plus de regel die bijna iedereen vergeet: wie mag wat zien en doen. Schermen en knoppen volgen hieruit. Begin je bij knoppen, dan krijg je knoppen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opdracht, tool, app |
| 120 | draw | `opdracht>tool` | 528 |  |
| 648 | travel | `opdracht>tool` | 1300 | 1× data |
| 2028 | state | `opdracht` | 0 | ok |

**Tekstalternatief:** Beschrijf in drie lagen plus rechten. Een pakketje data reist van Beschrijving naar Bouwtool. Beschrijving wordt gelukt.

### 3. Genereren voelt als het belangrijkste moment

**Soort:** Probleem · **duur tijdlijn:** 4196 ms · **wat verandert:** Database, Bouwtool → Eerste versie, Bouwtool → Database

**Uitleg**

De tool bouwt een eerste versie, met tabellen en al. Het duurt minuten en vraagt niets van jou. Precies daarom voelt het als het belangrijkste moment. Dat is het niet: een app die werkt en onveilig is, ziet er precies hetzelfde uit als een app die werkt en veilig is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `db` | 560 | van below |
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db |
| 308 | draw | `tool>app` | 528 |  |
| 836 | travel | `tool>app` | 1300 | 1× response |
| 2216 | draw | `tool>db` | 600 |  |
| 2816 | travel | `tool>db` | 1300 | 1× data |
| 4196 | state | `app` | 0 | ok |
| 4196 | state | `db` | 0 | warn |

**Tekstalternatief:** Genereren voelt als het belangrijkste moment. Verschijnt: Database. Een antwoord reist van Bouwtool naar Eerste versie. Een pakketje data reist van Bouwtool naar Database. Eerste versie wordt gelukt. Database wordt een waarschuwing.

### 4. Inspecteer: wat is er gebouwd

**Soort:** Techniek · **duur tijdlijn:** 6104 ms · **wat verandert:** Inspectie, Eerste versie → Inspectie, Inspectie → Database, Database → Inspectie

**Uitleg**

Niet alleen of de schermen werken, maar: welke tabellen zijn aangemaakt, welke externe diensten worden gebruikt, waar staan sleutels, is er een toegangsregel per tabel. Je leest geen code. Je stelt de tool drie vragen en beoordeelt of de antwoorden concreet zijn. Vaag antwoord? Dat is een open punt, geen detail.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inspectie` | 560 | van below |
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db, inspectie |
| 308 | draw | `app>inspectie` | 600 |  |
| 908 | travel | `app>inspectie` | 1300 | 1× data |
| 2288 | draw | `inspectie>db` | 528 |  |
| 2816 | travel | `inspectie>db` | 1300 | 1× request |
| 4196 | draw | `db>inspectie` | 528 |  |
| 4724 | travel | `db>inspectie` | 1300 | 1× response |
| 6104 | state | `inspectie` | 0 | ok |

**Tekstalternatief:** Inspecteer: wat is er gebouwd. Verschijnt: Inspectie. Een pakketje data reist van Eerste versie naar Inspectie. Een vraag reist van Inspectie naar Database. Een antwoord reist van Database naar Inspectie. Inspectie wordt gelukt.

### 5. Itereer en test

**Soort:** Techniek · **duur tijdlijn:** 7628 ms · **wat verandert:** Testaccounts, Inspectie → Bouwtool, Bouwtool → Database, Testaccounts → Eerste versie, Eerste versie → Testaccounts

**Uitleg**

Eén aanpassing per ronde, dan opnieuw door de schermen die de wijziging raakt, want een aanpassing hier breekt soms iets daar. Daarna een testaccount per rol: log in als elke rol en probeer wat die rol niet mag, ook door de URL aan te passen. Pas als dat goed gaat met nepgegevens, denk je over echte gegevens na.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `test` | 560 | van below |
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db, inspectie, test |
| 308 | draw | `inspectie>tool` | 600 |  |
| 908 | travel | `inspectie>tool` | 1300 | 1× request |
| 2288 | travel | `tool>db` | 1300 | 1× data |
| 3668 | draw | `test>app` | 600 |  |
| 4268 | travel | `test>app` | 1300 | 1× request |
| 5648 | draw | `app>test` | 600 |  |
| 6248 | travel | `app>test` | 1300 | 1× ok |
| 7628 | state | `db` | 0 | ok |
| 7628 | state | `test` | 0 | ok |

**Tekstalternatief:** Itereer en test. Verschijnt: Testaccounts. Een vraag reist van Inspectie naar Bouwtool. Een pakketje data reist van Bouwtool naar Database. Een vraag reist van Testaccounts naar Eerste versie. Een bevestiging reist van Eerste versie naar Testaccounts. Database wordt gelukt. Testaccounts wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De eerste versie werkt. Bij Studio Noord kan elke ontwerper via de URL het project van een collega openen. Welke stap had dit gevangen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db, inspectie, test |

**Keuze:** Welke stap?

- **Inspecteren: is er een toegangsregel per tabel?** ✓ — Testen zegt of het werkt; inspecteren zegt wat er is gebouwd. De rechten waren niet ingesteld, en dat zie je niet aan de schermen. *(speelt 3 gebeurtenissen)*
- **Meer functies in de beschrijving zetten** ✗ — Meer wensen verbergen het probleem. Eén regel over rechten in de beschrijving, en daarna inspecteren of de tool hem heeft afgedwongen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Beschrijving, Bouwtool, Eerste versie, Database, Inspectie, Testaccounts.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3500 ms · **wat verandert:** Beschrijving → Bouwtool, Bouwtool → Eerste versie, Bouwtool → Database, Eerste versie → Inspectie, Inspectie → Database, Database → Inspectie, Inspectie → Bouwtool, Testaccounts → Eerste versie, Eerste versie → Testaccounts

**Uitleg**

Vijf stappen die bij elke tool gelijk zijn. Beschrijf in drie lagen plus rechten. Inspecteren is de stap die beginners overslaan: welke tabellen, welke sleutels, welke toegangsregels. Eén wijziging per ronde, testaccounts per rol, documentatie na elke grote ronde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db, inspectie, test |
| 120 | travel | `opdracht>tool` | 1300 | 1× request |
| 380 | travel | `tool>app` | 1300 | 1× request |
| 640 | travel | `tool>db` | 1300 | 1× request |
| 900 | travel | `app>inspectie` | 1300 | 1× request |
| 1160 | travel | `inspectie>db` | 1300 | 1× request |
| 1420 | travel | `db>inspectie` | 1300 | 1× request |
| 1680 | travel | `inspectie>tool` | 1300 | 1× request |
| 1940 | travel | `test>app` | 1300 | 1× request |
| 2200 | travel | `app>test` | 1300 | 1× request |
| 2460 | state | `app` | 0 | ok |
| 2460 | state | `db` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Beschrijving naar Bouwtool. Een vraag reist van Bouwtool naar Eerste versie. Een vraag reist van Bouwtool naar Database. Een vraag reist van Eerste versie naar Inspectie. Een vraag reist van Inspectie naar Database. Een vraag reist van Database naar Inspectie. Een vraag reist van Inspectie naar Bouwtool. Een vraag reist van Testaccounts naar Eerste versie. Een vraag reist van Eerste versie naar Testaccounts. Eerste versie wordt gelukt. Database wordt gelukt.
