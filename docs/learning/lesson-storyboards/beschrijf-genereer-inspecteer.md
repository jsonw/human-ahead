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
| `opdracht` | Prompt | Beschrijving | gebruikers, taken, data, rechten | (-5.75, 0.38) | — |
| `tool` | AI-assistent | Bouwtool | genereert in minuten | (-2.69, -2.69) | — |
| `app` | Website | Eerste versie |  | (0.38, -5.75) | — |
| `db` | Database | Database | wie ziet welke rijen? | (5.75, -0.37) | — |
| `inspectie` | Test | Inspectie | tabellen, sleutels, toegangsregels | (2.69, 2.69) | — |
| `test` | Team | Testaccounts | één per rol | (-0.37, 5.75) | — |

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

**Soort:** Techniek · **duur tijdlijn:** 2944 ms · **wat verandert:** Beschrijving → Bouwtool

**Uitleg**

Wie gebruikt het en in welke rol, wat moeten ze kunnen doen, welke gegevens zitten erin en hoe hangen die samen. Plus de regel die bijna iedereen vergeet: wie mag wat zien en doen. Schermen en knoppen volgen hieruit. Begin je bij knoppen, dan krijg je knoppen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opdracht, tool, app |
| 120 | draw | `opdracht>tool` | 555 |  |
| 675 | travel | `opdracht>tool` | 2189 | 1× data |
| 2944 | state | `opdracht` | 0 | ok |

**Tekstalternatief:** Beschrijf in drie lagen plus rechten. Een pakketje data reist van Beschrijving naar Bouwtool. Beschrijving wordt gelukt.

### 3. Genereren voelt als het belangrijkste moment

**Soort:** Probleem · **duur tijdlijn:** 7712 ms · **wat verandert:** Database, Bouwtool → Eerste versie, Bouwtool → Database

**Uitleg**

De tool bouwt een eerste versie, met tabellen en al. Het duurt minuten en vraagt niets van jou. Precies daarom voelt het als het belangrijkste moment. Dat is het niet: een app die werkt en onveilig is, ziet er precies hetzelfde uit als een app die werkt en veilig is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `db` | 560 | van below |
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db |
| 308 | draw | `tool>app` | 555 |  |
| 863 | travel | `tool>app` | 2189 | 1× response |
| 3132 | draw | `tool>db` | 657 |  |
| 3789 | travel | `tool>db` | 3843 | 1× data |
| 7712 | state | `app` | 0 | ok |
| 7712 | state | `db` | 0 | warn |

**Tekstalternatief:** Genereren voelt als het belangrijkste moment. Verschijnt: Database. Een antwoord reist van Bouwtool naar Eerste versie. Een pakketje data reist van Bouwtool naar Database. Eerste versie wordt gelukt. Database wordt een waarschuwing.

### 4. Inspecteer: wat is er gebouwd

**Soort:** Techniek · **duur tijdlijn:** 10526 ms · **wat verandert:** Inspectie, Eerste versie → Inspectie, Inspectie → Database, Database → Inspectie

**Uitleg**

Niet alleen of de schermen werken, maar: welke tabellen zijn aangemaakt, welke externe diensten worden gebruikt, waar staan sleutels, is er een toegangsregel per tabel. Je leest geen code. Je stelt de tool drie vragen en beoordeelt of de antwoorden concreet zijn. Vaag antwoord? Dat is een open punt, geen detail.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inspectie` | 560 | van below |
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db, inspectie |
| 308 | draw | `app>inspectie` | 657 |  |
| 965 | travel | `app>inspectie` | 3839 | 1× data |
| 4884 | draw | `inspectie>db` | 555 |  |
| 5439 | travel | `inspectie>db` | 2186 | 1× request |
| 7705 | draw | `db>inspectie` | 555 |  |
| 8260 | travel | `db>inspectie` | 2186 | 1× response |
| 10526 | state | `inspectie` | 0 | ok |

**Tekstalternatief:** Inspecteer: wat is er gebouwd. Verschijnt: Inspectie. Een pakketje data reist van Eerste versie naar Inspectie. Een vraag reist van Inspectie naar Database. Een antwoord reist van Database naar Inspectie. Inspectie wordt gelukt.

### 5. Itereer en test

**Soort:** Techniek · **duur tijdlijn:** 19101 ms · **wat verandert:** Testaccounts, Inspectie → Bouwtool, Bouwtool → Database, Testaccounts → Eerste versie, Eerste versie → Testaccounts

**Uitleg**

Eén aanpassing per ronde, dan opnieuw door de schermen die de wijziging raakt, want een aanpassing hier breekt soms iets daar. Daarna een testaccount per rol: log in als elke rol en probeer wat die rol niet mag, ook door de URL aan te passen. Pas als dat goed gaat met nepgegevens, denk je over echte gegevens na.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `test` | 560 | van below |
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db, inspectie, test |
| 308 | draw | `inspectie>tool` | 657 |  |
| 965 | travel | `inspectie>tool` | 3843 | 1× request |
| 4888 | travel | `tool>db` | 3843 | 1× data |
| 8811 | draw | `test>app` | 690 |  |
| 9501 | travel | `test>app` | 4375 | 1× request |
| 13956 | draw | `app>test` | 690 |  |
| 14646 | travel | `app>test` | 4375 | 1× ok |
| 19101 | state | `db` | 0 | ok |
| 19101 | state | `test` | 0 | ok |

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

**Soort:** Samenvatting · **duur tijdlijn:** 6575 ms · **wat verandert:** Beschrijving → Bouwtool, Bouwtool → Eerste versie, Bouwtool → Database, Eerste versie → Inspectie, Inspectie → Database, Database → Inspectie, Inspectie → Bouwtool, Testaccounts → Eerste versie, Eerste versie → Testaccounts

**Uitleg**

Vijf stappen die bij elke tool gelijk zijn. Beschrijf in drie lagen plus rechten. Inspecteren is de stap die beginners overslaan: welke tabellen, welke sleutels, welke toegangsregels. Eén wijziging per ronde, testaccounts per rol, documentatie na elke grote ronde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opdracht, tool, app, db, inspectie, test |
| 120 | travel | `opdracht>tool` | 2189 | 1× request |
| 380 | travel | `tool>app` | 2189 | 1× request |
| 640 | travel | `tool>db` | 3843 | 1× request |
| 900 | travel | `app>inspectie` | 3839 | 1× request |
| 1160 | travel | `inspectie>db` | 2186 | 1× request |
| 1420 | travel | `db>inspectie` | 2186 | 1× request |
| 1680 | travel | `inspectie>tool` | 3843 | 1× request |
| 1940 | travel | `test>app` | 4375 | 1× request |
| 2200 | travel | `app>test` | 4375 | 1× request |
| 2460 | state | `app` | 0 | ok |
| 2460 | state | `db` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Beschrijving naar Bouwtool. Een vraag reist van Bouwtool naar Eerste versie. Een vraag reist van Bouwtool naar Database. Een vraag reist van Eerste versie naar Inspectie. Een vraag reist van Inspectie naar Database. Een vraag reist van Database naar Inspectie. Een vraag reist van Inspectie naar Bouwtool. Een vraag reist van Testaccounts naar Eerste versie. Een vraag reist van Eerste versie naar Testaccounts. Eerste versie wordt gelukt. Database wordt gelukt.
