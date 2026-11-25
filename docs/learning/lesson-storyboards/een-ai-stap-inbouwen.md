# Storyboard — Een AI-stap inbouwen

Scène `een-ai-stap-inbouwen` · versie 1 · les: ai-automatiseren/een-ai-stap-inbouwen · Automatiseren met AI, n8n & Make · module "AI toevoegen"

Gegenereerd uit `src/content/scenes/een-ai-stap-inbouwen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een AI-stap die elk bericht indeelt in een vaste lijst categorieën, met ONZEKER als uitweg.
- Een controlestap die alles wat niet in de lijst staat omzet naar ONZEKER, en een routering per categorie.
- Een testlog van twintig echte berichten: hoe vaak goed, fout en onzeker.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `testset` | Spreadsheet | Twintig berichten | jouw label als antwoordsleutel | (-4.86, 11.34) | — |
| `formulier` | Trigger | Formulier | de workflow uit module 2 | (-11.07, 5.13) | — |
| `ainode` | Triage | AI-node | precies één woord, lage temperatuur | (-5, -0.94) | — |
| `controle` | Grens | Controle-node | niet in de lijst? ONZEKER | (1.08, -7.02) | — |
| `route` | Gateway | Routering | per categorie een route | (7.15, -13.09) | — |
| `chat` | Chat | Chatkanaal | label vooraan in het bericht | (13.36, -6.88) | — |
| `score` | Rapport | Score | goed, fout, onzeker | (7.29, -0.81) | — |

## Verbindingen

`formulier` → `ainode` · `ainode` → `controle` · `controle` → `route` · `route` → `chat` · `testset` → `formulier` · `route` → `score` · `testset` → `score`

## Stappen

### 1. Het verschil leren zien

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Formulier, AI-node, Controle-node, Routering, Chatkanaal

**Uitleg**

Je formulier-naar-chat-workflow behandelt elk bericht hetzelfde. Vandaag leer je hem het verschil zien tussen een offerteaanvraag, een vraag en spam, en test je of dat klopt op twintig echte berichten. Niet op drie zelfgemaakte voorbeelden; op twintig echte.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 90 | enter | `ainode` | 560 | van below |
| 180 | enter | `controle` | 560 | van below |
| 270 | enter | `route` | 560 | van below |
| 360 | enter | `chat` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat |

**Tekstalternatief:** Het verschil leren zien. Verschijnt: Formulier, AI-node, Controle-node, Routering, Chatkanaal.

### 2. Stap 1: twintig echte berichten, zelf gelabeld

**Soort:** Techniek · **duur tijdlijn:** 1468 ms · **wat verandert:** Twintig berichten

**Uitleg**

Zet de laatste twintig berichten in een spreadsheet: kolom A de tekst, kolom B jouw eigen label. Dit is je antwoordsleutel.
Bepaal nu pas je categorieën, drie tot vijf plus altijd ONZEKER. Bijvoorbeeld OFFERTE, VRAAG, LEVERANCIER, OVERIG, ONZEKER. Twijfel je zelf bij een bericht, dan is dat je eerste bevinding: dat bericht gaat het model ook niet goed doen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `testset` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat, testset |
| 308 | highlight | `testset` | 260 | aan |
| 308 | state | `testset` | 0 | ok |
| 1208 | highlight | `testset` | 260 | uit |

**Tekstalternatief:** Stap 1: twintig echte berichten, zelf gelabeld. Verschijnt: Twintig berichten. Twintig berichten wordt gelukt.

### 3. Stap 2: een vaste antwoordvorm

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Formulier → AI-node

**Uitleg**

Voeg na de trigger een AI-node toe, met de sleutel uit de credential-opslag en de temperatuur zo laag mogelijk. De kern van de instructie: antwoord met precies één categorienaam uit de lijst, in hoofdletters, zonder uitleg. Bij twijfel: ONZEKER.
Alles wat je daarna bouwt, leunt op die vorm.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat, testset |
| 120 | draw | `formulier>ainode` | 600 |  |
| 720 | travel | `formulier>ainode` | 1300 | 1× request |
| 2100 | state | `ainode` | 0 | busy |

**Tekstalternatief:** Stap 2: een vaste antwoordvorm. Een vraag reist van Formulier naar AI-node. AI-node wordt bezig.

### 4. Stap 3: controleer vóór je het gebruikt

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** AI-node → Controle-node

**Uitleg**

Een logica-node verwijdert witruimte en controleert: staat het antwoord letterlijk in je lijst? Ja: ga door met dat label. Nee: zet het op ONZEKER. Zo is het label altijd één van je eigen woorden, wat het model ook teruggaf.
Dit ene blokje voorkomt de meest voorkomende storing in AI-workflows: een antwoord als 'Dit lijkt een OFFERTE-aanvraag' dat nergens op past.

> **Kijk naar de ruwe tekst.** Staat er in de eerste testrun regelmatig meer dan één woord vóór je controle, dan is je instructie niet strak genoeg. Een controlestap is een vangnet, geen excuus voor een slordige instructie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat, testset |
| 120 | draw | `ainode>controle` | 600 |  |
| 720 | travel | `ainode>controle` | 1300 | 1× response |
| 2100 | state | `ainode` | 0 | idle |
| 2100 | state | `controle` | 0 | ok |

**Tekstalternatief:** Stap 3: controleer vóór je het gebruikt. Een antwoord reist van AI-node naar Controle-node. AI-node wordt rustig. Controle-node wordt gelukt.

### 5. Stap 4: routeer per categorie

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Controle-node → Routering, Routering → Chatkanaal

**Uitleg**

OFFERTE en VRAAG gaan naar je chatkanaal, met het label vooraan. LEVERANCIER gaat nergens heen, of naar een apart kanaal. ONZEKER gaat naar het chatkanaal met 'niet ingedeeld, lees zelf'.
Let op wat hier níet gebeurt: geen antwoord naar de inzender, niets wat een klant raakt. Vandaag doet het model alleen iets wat jij ziet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat, testset |
| 120 | draw | `controle>route` | 600 |  |
| 720 | travel | `controle>route` | 1300 | 1× data |
| 2100 | draw | `route>chat` | 600 |  |
| 2700 | travel | `route>chat` | 1300 | 1× data |
| 4080 | state | `route` | 0 | ok |
| 4080 | state | `chat` | 0 | ok |

**Tekstalternatief:** Stap 4: routeer per categorie. Een pakketje data reist van Controle-node naar Routering. Een pakketje data reist van Routering naar Chatkanaal. Routering wordt gelukt. Chatkanaal wordt gelukt.

### 6. Stap 5: draai de twintig en tel

**Soort:** Techniek · **duur tijdlijn:** 5268 ms · **wat verandert:** Score, Twintig berichten → Formulier, Routering → Score, Twintig berichten · Score

**Uitleg**

Stuur de twintig berichten door de workflow en noteer per bericht het label dat hij gaf. Tel drie getallen: goed, fout, ONZEKER. Bekijk elke fout: was het bericht dubbelzinnig, of is je omschrijving onduidelijk? Pas de omschrijvingen aan, niet het model.
Een goede eerste score voor vijf categorieën: zestien of meer goed. Is ONZEKER meer dan een kwart, dan zijn je categorieën te fijn of overlappen ze.

> **Het model is nooit de laatste stap.** Er staat een controle achter die het antwoord in een vaste vorm dwingt, en een mens aan het eind die het bericht alsnog leest. Eerst meten.

**Meetwaarden:** Goede eerste score = 16 of meer van 20 · ONZEKER = hooguit een kwart

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `score` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat, testset, score |
| 308 | draw | `testset>formulier` | 600 |  |
| 908 | travel | `testset>formulier` | 1300 | 3× data |
| 2568 | draw | `route>score` | 600 |  |
| 3168 | travel | `route>score` | 1300 | 1× data |
| 4548 | draw | `testset>score` | 600 |  |
| 5268 | state | `score` | 0 | ok |

**Tekstalternatief:** Stap 5: draai de twintig en tel. Verschijnt: Score. Een pakketje data reist van Twintig berichten naar Formulier. Een pakketje data reist van Routering naar Score. Twintig berichten hoort bij Score. Score wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Vier van de twintig berichten krijgen het verkeerde label, en het zijn geen twijfelgevallen. Wat pas je aan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat, testset, score |

**Keuze:** Vier fouten op twintig. Wat verander je?

- **De categorieomschrijving, en dan dezelfde twintig opnieuw** ✓ — Fouten los je op in de categorieomschrijving, niet door een ander model te proberen. Met dezelfde testset zie je of de aanpassing iets verbeterde. *(speelt 4 gebeurtenissen)*
- **Een ander model proberen** ✗ — Zonder scherpere omschrijving weet je niet of een ander model iets verbetert of alleen iets anders maakt. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Formulier, AI-node, Controle-node, Routering, Chatkanaal, Twintig berichten, Score.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Formulier → AI-node, AI-node → Controle-node, Controle-node → Routering, Routering → Chatkanaal, Twintig berichten → Formulier, Routering → Score, Twintig berichten · Score

**Uitleg**

Een AI-stap in een workflow is een afgebakende vraag met een antwoord in een vaste vorm, gevolgd door een controle. Test op twintig echte berichten, met je eigen label als antwoordsleutel. Fouten los je op in de categorieomschrijving. Het model doet vandaag alleen iets dat jij ziet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, ainode, controle, route, chat, testset, score |
| 120 | travel | `formulier>ainode` | 1300 | 1× request |
| 380 | travel | `ainode>controle` | 1300 | 1× request |
| 640 | travel | `controle>route` | 1300 | 1× request |
| 900 | travel | `route>chat` | 1300 | 1× request |
| 1160 | travel | `testset>formulier` | 1300 | 1× request |
| 1420 | travel | `route>score` | 1300 | 1× request |
| 1680 | state | `testset` | 0 | ok |
| 1680 | state | `formulier` | 0 | ok |
| 1680 | state | `ainode` | 0 | idle |
| 1680 | state | `controle` | 0 | ok |
| 1680 | state | `route` | 0 | ok |
| 1680 | state | `chat` | 0 | ok |
| 1680 | state | `score` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Formulier naar AI-node. Een vraag reist van AI-node naar Controle-node. Een vraag reist van Controle-node naar Routering. Een vraag reist van Routering naar Chatkanaal. Een vraag reist van Twintig berichten naar Formulier. Een vraag reist van Routering naar Score. Twintig berichten hoort bij Score. Twintig berichten wordt gelukt. Formulier wordt gelukt. AI-node wordt rustig. Controle-node wordt gelukt. Routering wordt gelukt. Chatkanaal wordt gelukt. Score wordt gelukt.
