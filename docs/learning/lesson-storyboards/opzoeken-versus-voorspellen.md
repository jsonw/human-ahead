# Storyboard — Opzoeken versus voorspellen

Scène `opzoeken-versus-voorspellen` · versie 2 · les: ai-voor-ondernemers/waarom-ai-geen-database-of-zoekmachine-is · AI voor ondernemers · module "Wat AI eigenlijk is"

Gegenereerd uit `src/content/scenes/opzoeken-versus-voorspellen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Het verschil tussen opzoeken (database, zoekmachine) en voorspellen (taalmodel).
- Waarom een model bijna nooit 'dat weet ik niet' zegt.
- Hoe je dat verschil gebruikt om te bepalen welke tool je voor welke vraag pakt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `ondernemer` | Ondernemer | Ondernemer | vraagt het nummer van Jansen | (-5.82, 1.53) | — |
| `database` | Database | Database | bewaart: exact, of niets | (-3.37, -0.92) | — |
| `zoekmachine` | Ophalen | Zoekmachine | vindt, wijst naar bronnen | (-0.92, -3.37) | — |
| `model` | Taalmodel | Taalmodel | voorspelt het vervolg | (1.53, -5.82) | — |
| `bron` | Document | Bron | de lijst van de toezichthouder | (4.6, -0.3) | — |
| `antwoord` | Antwoord | Antwoord | klinkt altijd even zeker | (2.15, 2.15) | — |
| `verzonnen` | Waarschuwing | Verzonnen | past, maar bestaat niet | (-0.3, 4.6) | — |

## Verbindingen

`ondernemer` → `database` · `database` → `ondernemer` · `ondernemer` → `zoekmachine` · `zoekmachine` → `bron` · `ondernemer` → `model` · `model` → `antwoord` · `antwoord` → `verzonnen` · `model` → `zoekmachine` · `bron` → `model` · `ondernemer` → `bron` · `bron` → `ondernemer`

## Stappen

### 1. Drie dingen die op elkaar lijken

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Ondernemer, Database, Zoekmachine, Taalmodel

**Uitleg**

Drie dingen die op elkaar lijken en totaal verschillend werken. Een database bewaart, een zoekmachine vindt, een taalmodel voorspelt. Je stelt alle drie dezelfde vraag en kijkt wat er terugkomt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ondernemer` | 560 | van below |
| 90 | enter | `database` | 560 | van below |
| 180 | enter | `zoekmachine` | 560 | van below |
| 270 | enter | `model` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model |

**Tekstalternatief:** Drie dingen die op elkaar lijken. Verschijnt: Ondernemer, Database, Zoekmachine, Taalmodel.

### 2. Een database bewaart

**Soort:** Techniek · **duur tijdlijn:** 4836 ms · **wat verandert:** Ondernemer → Database, Database → Ondernemer

**Uitleg**

Een database bewaart. Je vraagt het telefoonnummer van klant Jansen, en je krijgt het nummer dat iemand ooit heeft ingevoerd. Staat het er niet, dan krijg je niets. Een database verzint nooit, maar weet ook alleen wat erin is gezet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model |
| 120 | draw | `ondernemer>database` | 528 |  |
| 648 | travel | `ondernemer>database` | 1750 | 1× request |
| 2478 | draw | `database>ondernemer` | 528 |  |
| 3006 | travel | `database>ondernemer` | 1750 | 1× data |
| 4836 | state | `database` | 0 | ok |

**Tekstalternatief:** Een database bewaart. Een vraag reist van Ondernemer naar Database. Een pakketje data reist van Database naar Ondernemer. Database wordt gelukt.

### 3. Een zoekmachine vindt

**Soort:** Techniek · **duur tijdlijn:** 5253 ms · **wat verandert:** Bron, Ondernemer → Zoekmachine, Zoekmachine → Bron

**Uitleg**

Een zoekmachine vindt. Je typt 'loodgieter Amersfoort' en krijgt pagina's die iemand anders heeft geschreven, gerangschikt op relevantie. De zoekmachine beweert niets zelf; hij wijst naar bronnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bron` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model, bron |
| 308 | draw | `ondernemer>zoekmachine` | 636 |  |
| 944 | travel | `ondernemer>zoekmachine` | 3500 | 1× request |
| 4524 | draw | `zoekmachine>bron` | 609 |  |
| 5253 | state | `zoekmachine` | 0 | ok |
| 5253 | state | `bron` | 0 | ok |

**Tekstalternatief:** Een zoekmachine vindt. Verschijnt: Bron. Een vraag reist van Ondernemer naar Zoekmachine. Zoekmachine leidt naar Bron. Zoekmachine wordt gelukt. Bron wordt gelukt.

### 4. Een taalmodel voorspelt

**Soort:** Probleem · **duur tijdlijn:** 10876 ms · **wat verandert:** Antwoord, Verzonnen, Ondernemer → Taalmodel, Taalmodel → Antwoord, Antwoord · Verzonnen

**Uitleg**

Een taalmodel voorspelt. Je vraagt het telefoonnummer van Jansen Techniek, en je krijgt een reeks cijfers die eruitziet als een Nederlands telefoonnummer. Het model heeft dat nummer nooit gezien. Het weet alleen hoe telefoonnummers eruitzien en produceert er een die past.
Het laatste is geen storing. Het model kan niet anders. Voor elke vraag bestaat er een waarschijnlijkst vervolg, ook als er geen juist antwoord bestaat. 'Dat weet ik niet' is zelden het waarschijnlijkste vervolg, dus komt het zelden.

> **Waarom het zo overtuigend klinkt.** De toon van een antwoord wordt ook voorspeld. Op een stellige vraag past een stellig antwoord. Het model klinkt dus even zeker bij een verzonnen nummer als bij een juiste hoofdstad. Zelfvertrouwen in de tekst zegt niets over juistheid.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoord` | 560 | van below |
| 90 | enter | `verzonnen` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model, bron, antwoord, verzonnen |
| 398 | draw | `ondernemer>model` | 743 |  |
| 1141 | travel | `ondernemer>model` | 5250 | 1× request |
| 6471 | draw | `model>antwoord` | 609 |  |
| 7080 | travel | `model>antwoord` | 3068 | 1× response |
| 10228 | draw | `antwoord>verzonnen` | 528 |  |
| 10876 | state | `antwoord` | 0 | warn |
| 10876 | state | `verzonnen` | 0 | error |
| 10876 | state | `database` | 0 | waiting |
| 10876 | state | `zoekmachine` | 0 | waiting |

**Tekstalternatief:** Een taalmodel voorspelt. Verschijnt: Antwoord, Verzonnen. Een vraag reist van Ondernemer naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoord. Antwoord hoort bij Verzonnen. Antwoord wordt een waarschuwing. Verzonnen wordt een fout.

### 5. Een model dat een zoekmachine gebruikt

**Soort:** Techniek · **duur tijdlijn:** 9383 ms · **wat verandert:** Taalmodel → Zoekmachine, Bron → Taalmodel, Taalmodel → Antwoord

**Uitleg**

Bestaat het antwoord ergens als vastgelegd feit? Een nummer, een bedrag, een datum, een naam, een wetsartikel. Database of zoekmachine, of een model met die bron erbij. Gaat het om vorm, toon, structuur of variatie? Herschrijven, samenvatten, indelen, bedenken. Taalmodel.
Moderne assistenten kunnen zoeken. ChatGPT Search, Perplexity en Copilot halen eerst webpagina's op en antwoorden dan op basis daarvan. Dat is een model dat een zoekmachine gebruikt: beter dan een model alleen, maar nog steeds een samenvatting van bronnen. Lees de bron als het ertoe doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model, bron, antwoord, verzonnen |
| 120 | draw | `model>zoekmachine` | 528 |  |
| 648 | travel | `model>zoekmachine` | 1750 | 1× request |
| 2478 | draw | `bron>model` | 609 |  |
| 3087 | travel | `bron>model` | 3068 | 1× data |
| 6235 | travel | `model>antwoord` | 3068 | 1× response |
| 9383 | state | `zoekmachine` | 0 | ok |
| 9383 | state | `bron` | 0 | ok |
| 9383 | state | `antwoord` | 0 | ok |
| 9383 | state | `verzonnen` | 0 | waiting |

**Tekstalternatief:** Een model dat een zoekmachine gebruikt. Een vraag reist van Taalmodel naar Zoekmachine. Een pakketje data reist van Bron naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoord. Zoekmachine wordt gelukt. Bron wordt gelukt. Antwoord wordt gelukt.

### 6. Een feitvraag met een officiële bron

**Soort:** Voorbeeld · **duur tijdlijn:** 20048 ms · **wat verandert:** Ondernemer → Taalmodel, Taalmodel → Antwoord, Ondernemer → Bron, Bron → Ondernemer

**Uitleg**

Een webshop in sportvoeding wil weten of een nieuw ingrediënt in Nederland is toegestaan. De eigenaar vraagt het aan een assistent zonder zoekfunctie. Antwoord: 'Ja, dit ingrediënt is toegestaan onder de Europese Novel Food-verordening sinds 2019.' Klinkt goed. Is verzonnen: de verordening bestaat, het jaartal en de goedkeuring niet.
Ze vraagt het opnieuw aan een assistent met zoekfunctie. Antwoord: samenvatting van drie webpagina's, met links. Beter, maar één van de drie bronnen is een blog van een leverancier. Ze pakt uiteindelijk de bron zelf: de openbare lijst van de toezichthouder. Vijf minuten. Zekerheid.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model, bron, antwoord, verzonnen |
| 120 | highlight | `bron` | 260 | aan |
| 120 | travel | `ondernemer>model` | 5250 | 1× request |
| 5450 | travel | `model>antwoord` | 3068 | 1× response |
| 8598 | draw | `ondernemer>bron` | 690 |  |
| 9288 | travel | `ondernemer>bron` | 4375 | 1× request |
| 13743 | draw | `bron>ondernemer` | 690 |  |
| 14433 | travel | `bron>ondernemer` | 4375 | 1× data |
| 18888 | state | `antwoord` | 0 | warn |
| 18888 | state | `bron` | 0 | ok |
| 18888 | state | `ondernemer` | 0 | ok |
| 19788 | highlight | `bron` | 260 | uit |

**Tekstalternatief:** Een feitvraag met een officiële bron. Een vraag reist van Ondernemer naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoord. Een vraag reist van Ondernemer naar Bron. Een pakketje data reist van Bron naar Ondernemer. Antwoord wordt een waarschuwing. Bron wordt gelukt. Ondernemer wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je vraagt een model naar het btw-tarief op een specifiek product. Welk gereedschap had je moeten pakken?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model, bron, antwoord, verzonnen |

**Keuze:** Een feitvraag over een tarief. Waar begin je?

- **Bij de bron (de Belastingdienst), of een assistent met die bron erbij** ✓ — Het is een feitvraag met een officiële bron, en daar begin je. De assistent had wel kunnen helpen om die bron te vinden, of om de tekst daarna in gewone taal uit te leggen. *(speelt 6 gebeurtenissen)*
- **Bij het model alleen; het antwoord klinkt stellig genoeg** ✗ — Voor elke vraag bestaat er een waarschijnlijkst vervolg, ook als er geen juist antwoord bestaat. Zelfvertrouwen in de tekst zegt niets over juistheid. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Ondernemer, Database, Zoekmachine, Taalmodel, Bron, Antwoord, Verzonnen.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6575 ms · **wat verandert:** Ondernemer → Database, Database → Ondernemer, Ondernemer → Zoekmachine, Zoekmachine → Bron, Ondernemer → Taalmodel, Taalmodel → Antwoord, Antwoord · Verzonnen, Taalmodel → Zoekmachine, Bron → Taalmodel, Ondernemer → Bron, Bron → Ondernemer

**Uitleg**

Een database bewaart, een zoekmachine vindt, een taalmodel voorspelt. Een model verzint geen onzin uit kwade wil; het produceert het waarschijnlijkste vervolg, ook als er geen juist antwoord is. Feitvragen: begin bij de bron. Vormvragen: begin bij het model. Assistenten met zoekfunctie zijn beter, maar blijven samenvattingen. Lees de bron als het ertoe doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, database, zoekmachine, model, bron, antwoord, verzonnen |
| 120 | travel | `ondernemer>database` | 1750 | 1× request |
| 380 | travel | `database>ondernemer` | 1750 | 1× request |
| 640 | travel | `ondernemer>zoekmachine` | 3500 | 1× request |
| 900 | travel | `ondernemer>model` | 5250 | 1× request |
| 1160 | travel | `model>antwoord` | 3068 | 1× request |
| 1420 | travel | `model>zoekmachine` | 1750 | 1× request |
| 1680 | travel | `bron>model` | 3068 | 1× request |
| 1940 | travel | `ondernemer>bron` | 4375 | 1× request |
| 2200 | travel | `bron>ondernemer` | 4375 | 1× request |
| 2460 | state | `database` | 0 | ok |
| 2460 | state | `zoekmachine` | 0 | ok |
| 2460 | state | `bron` | 0 | ok |
| 2460 | state | `model` | 0 | idle |
| 2460 | state | `antwoord` | 0 | ok |
| 2460 | state | `verzonnen` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Ondernemer naar Database. Een vraag reist van Database naar Ondernemer. Een vraag reist van Ondernemer naar Zoekmachine. Zoekmachine leidt naar Bron. Een vraag reist van Ondernemer naar Taalmodel. Een vraag reist van Taalmodel naar Antwoord. Antwoord hoort bij Verzonnen. Een vraag reist van Taalmodel naar Zoekmachine. Een vraag reist van Bron naar Taalmodel. Een vraag reist van Ondernemer naar Bron. Een vraag reist van Bron naar Ondernemer. Database wordt gelukt. Zoekmachine wordt gelukt. Bron wordt gelukt. Taalmodel wordt rustig. Antwoord wordt gelukt.
