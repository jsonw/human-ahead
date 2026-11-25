# Storyboard — Het speelveld: OpenAI, Anthropic, Google en open modellen

Scène `het-speelveld-openai-anthropic-google-en-open-modellen` · versie 1 · les: ai-voor-ondernemers/het-speelveld-openai-anthropic-google-en-open-modellen · AI voor ondernemers · module "De belangrijkste modellen"

Gegenereerd uit `src/content/scenes/het-speelveld-openai-anthropic-google-en-open-modellen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wie de belangrijkste modellen maakt en waar elke aanbieder zich op richt.
- Het verschil tussen een model, een product en een distributiekanaal, en waarom je dat uit elkaar moet houden.
- Waarom 'welk model is het beste?' geen antwoord heeft, en welke vraag wel.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `openai` | Taalmodel | OpenAI | ChatGPT: breedste allrounder | (-4.5, 4.5) | — |
| `anthropic` | Taalmodel | Anthropic | Claude: tekst en documenten | (-1.5, 1.5) | — |
| `google` | Taalmodel | Google | Gemini: verweven met Workspace | (1.5, -1.5) | — |
| `open` | Server | Open modellen | via een leverancier | (4.5, -4.5) | — |
| `kanaal` | App | Kanaal | Gemini in Gmail, Copilot | (8.6, 2.6) | — |
| `team` | Team | Team | Studio Noord: Workspace | (11.2, 11.2) | — |
| `product` | Chat | Product | de app eromheen | (2.6, 8.6) | — |

## Verbindingen

`openai` → `product` · `anthropic` → `product` · `google` → `product` · `open` → `product` · `openai` → `kanaal` · `google` → `kanaal` · `kanaal` → `team` · `product` → `team`

## Stappen

### 1. Vier groepen, een momentopname

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** OpenAI, Anthropic, Google, Open modellen

**Uitleg**

Op het moment van schrijven zijn er vier groepen die ertoe doen voor een klein bedrijf. OpenAI: de breedste allrounder en het makkelijkste om mee te beginnen. Anthropic: sterk voor wie veel met tekst en documenten werkt. Google: de logische keuze als je bedrijf in Google Workspace leeft. Open modellen: interessant zodra privacy of volume de doorslag geeft, meestal via een leverancier.
Lees dit als een momentopname; de details verschuiven, de indeling blijft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `openai` | 560 | van below |
| 90 | enter | `anthropic` | 560 | van below |
| 180 | enter | `google` | 560 | van below |
| 270 | enter | `open` | 560 | van below |
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open |

**Tekstalternatief:** Vier groepen, een momentopname. Verschijnt: OpenAI, Anthropic, Google, Open modellen.

### 2. Model en product

**Soort:** Techniek · **duur tijdlijn:** 8228 ms · **wat verandert:** Product, OpenAI → Product, Anthropic → Product, Google → Product, Open modellen → Product

**Uitleg**

Het model is de motor: hoe goed het redeneert, schrijft, leest. Het product is de app eromheen: projecten, geheugen, bijlagen, zoekfunctie, delen met collega's. Hetzelfde model kan in meerdere producten en kanalen zitten. Jij kiest meestal op de middelste laag.
'Open' betekent niet altijd vrij te gebruiken: lees de licentie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `product` | 560 | van below |
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open, product |
| 308 | draw | `openai>product` | 600 |  |
| 908 | travel | `openai>product` | 1300 | 1× response |
| 2288 | draw | `anthropic>product` | 600 |  |
| 2888 | travel | `anthropic>product` | 1300 | 1× response |
| 4268 | draw | `google>product` | 600 |  |
| 4868 | travel | `google>product` | 1300 | 1× response |
| 6248 | draw | `open>product` | 600 |  |
| 6848 | travel | `open>product` | 1300 | 1× response |
| 8228 | state | `product` | 0 | ok |

**Tekstalternatief:** Model en product. Verschijnt: Product. Een antwoord reist van OpenAI naar Product. Een antwoord reist van Anthropic naar Product. Een antwoord reist van Google naar Product. Een antwoord reist van Open modellen naar Product. Product wordt gelukt.

### 3. Kanaal: waar het verschijnt

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Kanaal, OpenAI → Kanaal, Google → Kanaal

**Uitleg**

Het kanaal is waar het in je dagelijkse software opduikt. Microsoft Copilot is geen eigen modelmaker in deze zin, maar het kanaal waarmee modellen van OpenAI (en andere) in Word, Outlook, Teams en Windows terechtkomen. Voor veel kantoren is dat de plek waar ze AI voor het eerst tegenkomen, zonder er bewust voor te kiezen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kanaal` | 560 | van below |
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open, product, kanaal |
| 308 | draw | `openai>kanaal` | 600 |  |
| 908 | travel | `openai>kanaal` | 1300 | 1× response |
| 2288 | draw | `google>kanaal` | 600 |  |
| 2888 | travel | `google>kanaal` | 1300 | 1× response |
| 4268 | state | `kanaal` | 0 | ok |

**Tekstalternatief:** Kanaal: waar het verschijnt. Verschijnt: Kanaal. Een antwoord reist van OpenAI naar Kanaal. Een antwoord reist van Google naar Kanaal. Kanaal wordt gelukt.

### 4. Een beter model in een app die niemand opent

**Soort:** Probleem · **duur tijdlijn:** 4268 ms · **wat verandert:** Team, Kanaal → Team, Product → Team

**Uitleg**

Een 'beter model' in een slechter product levert je minder op dan andersom. En een prima model in een kanaal dat je team al gebruikt, wint het vaak van een beter model in een losse app die niemand opent.

> **Over ranglijsten en benchmarks.** Benchmarks meten prestaties op gestandaardiseerde tests, niet jouw offertes, jouw klantmails of jouw privacy-eisen. Een paar procent verschil op een test merk je in de praktijk niet. Het verschil tussen een product dat je team wél en níet gebruikt, merk je elke dag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `team` | 560 | van below |
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open, product, kanaal, team |
| 308 | draw | `kanaal>team` | 600 |  |
| 908 | travel | `kanaal>team` | 1300 | 1× response |
| 2288 | draw | `product>team` | 600 |  |
| 2888 | travel | `product>team` | 1300 | 1× response |
| 4268 | state | `team` | 0 | ok |
| 4268 | state | `product` | 0 | warn |

**Tekstalternatief:** Een beter model in een app die niemand opent. Verschijnt: Team. Een antwoord reist van Kanaal naar Team. Een antwoord reist van Product naar Team. Team wordt gelukt. Product wordt een waarschuwing.

### 5. Een bericht op de kaart zetten

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Over welke laag gaat het? Een nieuw model, een nieuwe functie of een nieuwe plek waar het verschijnt? Modelnieuws is het minst relevant voor je dagelijkse keuze. Welke groep? Dat zegt meteen iets over wat je mag verwachten.
Wat verandert er voor mijn drie belangrijkste taken? Niets? Dan is het nieuws, geen reden om te wisselen. En schrijf de datum erbij: alles wat je over het speelveld opschrijft is een momentopname.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open, product, kanaal, team |
| 120 | highlight | `product` | 260 | aan |
| 120 | highlight | `kanaal` | 260 | aan |
| 120 | state | `product` | 0 | idle |
| 1020 | highlight | `product` | 260 | uit |
| 1020 | highlight | `kanaal` | 260 | uit |

**Tekstalternatief:** Een bericht op de kaart zetten. Product wordt rustig.

### 6. Studio Noord blijft in Workspace

**Soort:** Voorbeeld · **duur tijdlijn:** 2880 ms · **wat verandert:** Google → Kanaal, Kanaal → Team

**Uitleg**

Studio Noord werkt volledig in Google Workspace. Een ontwerper leest dat een ander model 'beter schrijft' en wil overstappen. Sam legt het op de kaart: het nieuws gaat over de modellaag. Twee van hun drie belangrijkste taken gebeuren in Google-software. Een beter model in een losse app betekent kopiëren en plakken, elke dag.

> **Besluit, met de datum erbij.** Gemini in Workspace blijft de standaard voor het team. Voor de langere ontwerpvoorstellen test één ontwerper een maand het andere product. Als het verschil groot genoeg is om het kopiëren waard te maken, horen ze het dan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open, product, kanaal, team |
| 120 | travel | `google>kanaal` | 1300 | 1× response |
| 1500 | travel | `kanaal>team` | 1300 | 1× response |
| 2880 | state | `google` | 0 | ok |
| 2880 | state | `kanaal` | 0 | ok |
| 2880 | state | `team` | 0 | ok |
| 2880 | state | `openai` | 0 | waiting |
| 2880 | state | `open` | 0 | waiting |

**Tekstalternatief:** Studio Noord blijft in Workspace. Een antwoord reist van Google naar Kanaal. Een antwoord reist van Kanaal naar Team. Google wordt gelukt. Kanaal wordt gelukt. Team wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een ander model scoort hoger op een benchmark. Is dat een reden om te wisselen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open, product, kanaal, team |

**Keuze:** Een hogere benchmarkscore. Wissel je?

- **Meestal niet: een benchmark meet niet jouw taken** ✓ — Een benchmark meet niet jouw taken, privacy-eisen of integraties. Een klein verschil op een test weegt niet op tegen het gemak van een product dat je team al gebruikt. *(speelt 4 gebeurtenissen)*
- **Ja: een hogere score is een beter resultaat** ✗ — Een paar procent verschil op een test merk je in de praktijk niet. Een beter model in een losse app die niemand opent, levert je minder op. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: OpenAI, Anthropic, Google, Open modellen, Product, Kanaal, Team.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3240 ms · **wat verandert:** OpenAI → Product, Anthropic → Product, Google → Product, Open modellen → Product, OpenAI → Kanaal, Google → Kanaal, Kanaal → Team, Product → Team

**Uitleg**

Vier groepen: OpenAI (breedste allrounder), Anthropic (tekst en documenten), Google (Workspace-ecosysteem), open modellen (controle en volume, via een leverancier). Copilot is het kanaal waarmee veel kantoren AI tegenkomen. Kies op drie lagen: model (motor), product (app), kanaal (waar het verschijnt). Je dagelijkse keuze zit meestal op product en kanaal. Benchmarks meten tests, niet jouw taken. Zet een datum bij elke kaart die je tekent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openai, anthropic, google, open, product, kanaal, team |
| 120 | travel | `openai>product` | 1300 | 1× request |
| 380 | travel | `anthropic>product` | 1300 | 1× request |
| 640 | travel | `google>product` | 1300 | 1× request |
| 900 | travel | `open>product` | 1300 | 1× request |
| 1160 | travel | `openai>kanaal` | 1300 | 1× request |
| 1420 | travel | `google>kanaal` | 1300 | 1× request |
| 1680 | travel | `kanaal>team` | 1300 | 1× request |
| 1940 | travel | `product>team` | 1300 | 1× request |
| 2200 | state | `openai` | 0 | idle |
| 2200 | state | `anthropic` | 0 | idle |
| 2200 | state | `google` | 0 | idle |
| 2200 | state | `open` | 0 | idle |
| 2200 | state | `product` | 0 | ok |
| 2200 | state | `kanaal` | 0 | ok |
| 2200 | state | `team` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van OpenAI naar Product. Een vraag reist van Anthropic naar Product. Een vraag reist van Google naar Product. Een vraag reist van Open modellen naar Product. Een vraag reist van OpenAI naar Kanaal. Een vraag reist van Google naar Kanaal. Een vraag reist van Kanaal naar Team. Een vraag reist van Product naar Team. OpenAI wordt rustig. Anthropic wordt rustig. Google wordt rustig. Open modellen wordt rustig. Product wordt gelukt. Kanaal wordt gelukt. Team wordt gelukt.
