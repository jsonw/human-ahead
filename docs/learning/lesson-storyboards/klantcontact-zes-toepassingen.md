# Storyboard — Triage, zoeken, concepten, samenvatten, classificeren, zelfservice

Scène `klantcontact-zes-toepassingen` · versie 1 · les: ai-klantcontact/triage-zoeken-concepten-samenvatten-classificeren-zelfservice · AI voor klantcontact & KCC · module "Waar AI helpt"

Gegenereerd uit `src/content/scenes/klantcontact-zes-toepassingen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De zes plekken waar AI klantcontact sneller én beter maakt.
- Per plek: het voorbeeld uit een klein bedrijf en de controle die erbij hoort.
- Waarom je begint bij concepten voor medewerkers, niet bij een chatbot.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Mens | Klant |  | (-3, 3) | zichtbaar |
| `mail` | E-mail | Klantmail | levertijd? retour? | (-1.5, 1.5) | zichtbaar |
| `ai` | AI-model | AI | classificeert, zoekt, schrijft | (0, 0) | — |
| `kennis` | Kennisbank | Kennisbank | handleidingen, voorwaarden | (2, 2) | — |
| `concept` | Document | Conceptantwoord | met bron | (1.5, -1.5) | — |
| `medewerker` | Goedkeuring | Medewerker | leest, past aan, verstuurt | (3, -3) | — |
| `antwoord` | Resultaat | Antwoord | naar de klant | (-4.5, -0.5) | — |
| `samenvatting` | Document | Samenvatting | vijf regels | (-1.5, -3.1) | — |
| `bot` | Chat | Zelfservice | klant krijgt direct antwoord | (0.2, 4.2) | — |

## Verbindingen

`klant` → `mail` · `mail` → `ai` · `ai` → `kennis` (boog) · `ai` → `concept` · `concept` → `medewerker` · `medewerker` → `antwoord` (boog) · `ai` → `medewerker` (boog) · `ai` → `samenvatting` · `samenvatting` → `medewerker` (boog) · `ai` → `antwoord` · `mail` → `bot` · `bot` → `kennis` · `bot` → `antwoord` (boog)

## Stappen

### 1. "We willen een chatbot, zodat we 's avonds niet meer hoeven te antwoorden"

**Soort:** Probleem · **duur tijdlijn:** 1150 ms · **wat verandert:** Een klant en een mail

**Uitleg**

Klantcontact is waar AI het snelst tijd wint, en het snelst vertrouwen verliest. Een verkeerd antwoord aan een klant kost meer dan tien goede antwoorden opleveren. Daarom begin je niet bij een chatbot die alles beantwoordt, maar bij de plekken waar AI de medewerker helpt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 600 | op klant, mail, ai |
| 300 | draw | `klant-mail` | 350 |  |
| 650 | travel | `klant-mail` | 500 | 1× request |
| 1150 | state | `mail` | 0 | waiting |

**Tekstalternatief:** Een klant staat links met een e-mail ernaast. Een pakketje gaat van de klant naar de mail; de mail wacht.

### 2. 1 · Triage: AI deelt in, een mens beantwoordt

**Soort:** Techniek · **duur tijdlijn:** 2500 ms · **wat verandert:** AI classificeert, Mail naar de medewerker

**Uitleg**

Binnenkomende vragen indelen op onderwerp en urgentie, en naar de juiste collega sturen. Fout? Dan komt een vraag bij de verkeerde collega. Vervelend, niet schadelijk.

**Meetwaarden:** Toepassing = 1 · triage · Risico bij een fout = verkeerde collega

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 480 | van below |
| 200 | enter | `medewerker` | 480 | van below |
| 0 | focus | `camera` | 700 | op mail, ai, medewerker |
| 450 | draw | `mail-ai` | 380 |  |
| 850 | travel | `mail-ai` | 550 | 1× request |
| 1400 | state | `ai` | 0 | busy |
| 1500 | draw | `ai-medewerker` | 400 |  |
| 1900 | travel | `ai-medewerker` | 600 | 1× request |
| 1900 | state | `ai` | 0 | idle |
| 2500 | state | `medewerker` | 0 | busy |

**Tekstalternatief:** Het AI-model en de medewerker verschijnen. De mail reist naar het model, dat classificeert, en wordt doorgestuurd naar de medewerker.

### 3. 2 · Zoeken: AI vindt, de medewerker formuleert

**Soort:** Techniek · **duur tijdlijn:** 2400 ms · **wat verandert:** Kennisbank

**Uitleg**

De medewerker typt de klantvraag en krijgt de relevante passages uit handleidingen, voorwaarden en eerdere antwoorden. Veilig, mits de kennisbank klopt.

**Meetwaarden:** Toepassing = 2 · zoeken · Risico bij een fout = verouderde passage

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kennis` | 480 | van below |
| 0 | focus | `camera` | 700 | op mail, ai, kennis, medewerker |
| 400 | draw | `ai-kennis` | 400 |  |
| 850 | travel | `ai-kennis` | 550 | 1× request |
| 1400 | state | `kennis` | 0 | busy |
| 1700 | travel | `ai-kennis` | 550 | 2× response, terug |
| 1700 | state | `kennis` | 0 | ok |

**Tekstalternatief:** Een kennisbank verschijnt. Het model haalt passages op; groene pakketjes komen terug.

### 4. 3 · Concepten: begin hier

**Soort:** Techniek · **duur tijdlijn:** 4100 ms · **wat verandert:** Conceptantwoord met bron, Medewerker verstuurt

**Uitleg**

AI schrijft een conceptantwoord in jullie toon, op basis van de klantvraag en de gevonden kennis. De medewerker leest, past aan, verstuurt. De klant merkt alleen dat het antwoord sneller komt. En je leert wat je kennisbank mist, vóórdat een chatbot dat aan klanten laat merken.

> **De veiligste start.** Hier zit de meeste tijdwinst, met de mens als verzender. In het voorbeeld van de fietsonderdelenwebshop ging de antwoordtijd van een dag naar een uur, en waren de correcties op concepten na zes weken bijna nul.

**Meetwaarden:** Toepassing = 3 · concepten · Risico bij een fout = medewerker vangt het af

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 480 | van below |
| 200 | enter | `antwoord` | 480 | van below |
| 0 | focus | `camera` | 750 | op klant, mail, ai, kennis, concept, medewerker, antwoord |
| 300 | state | `ai` | 0 | busy |
| 450 | draw | `ai-concept` | 380 |  |
| 850 | travel | `ai-concept` | 500 | 1× request |
| 1350 | state | `ai` | 0 | idle |
| 1350 | draw | `concept-medewerker` | 380 |  |
| 1750 | travel | `concept-medewerker` | 500 | 1× request |
| 2250 | state | `medewerker` | 0 | busy |
| 2500 | draw | `medewerker-antwoord` | 450 |  |
| 2950 | travel | `medewerker-antwoord` | 800 | 1× response |
| 2950 | state | `medewerker` | 0 | ok |
| 3750 | state | `antwoord` | 0 | ok |
| 3750 | highlight | `antwoord` | 350 | aan |

**Tekstalternatief:** Het model schrijft een conceptantwoord dat naar de medewerker gaat. De medewerker controleert en stuurt het antwoord naar de klant.

### 5. 4 · Samenvatten, en de uitzondering

**Soort:** Voorbeeld · **duur tijdlijn:** 1100 ms · **wat verandert:** Samenvatting, Keuze: wat doet de flow?

**Uitleg**

Een lange klantgeschiedenis of een boze mail van zes alinea's in vijf regels, zodat de medewerker snel weet wat er speelt. Maar bij emotie of klachten lees je de originele mail alsnog. Kies wat de flow doet als er een boze mail binnenkomt.

**Meetwaarden:** Toepassing = 4 · samenvatten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op mail, ai, samenvatting, medewerker, antwoord |
| 200 | state | `mail` | 0 | error |
| 200 | pulse | `mail` | 900 |  |
| 0 | state | `antwoord` | 0 | idle |
| 0 | state | `medewerker` | 0 | idle |

**Keuze:** Een boze mail van zes alinea's. Wat doet de flow?

- **AI beantwoordt hem direct, net als de andere mails** ✗ — Een boos antwoord van een machine, zonder dat iemand de klacht heeft gelezen. Dit is het moment waarop vertrouwen verdwijnt. *(speelt 5 gebeurtenissen)*
- **AI vat samen en stuurt de mail direct naar een mens** ✓ — De medewerker weet in vijf regels wat er speelt, leest daarna de originele mail, en antwoordt zelf. Snelheid waar het kan, een mens waar het moet. *(speelt 11 gebeurtenissen)*

**Tekstalternatief:** Een boze mail komt binnen. De keuze bepaalt of de AI direct antwoordt, of samenvat en de mail naar een mens stuurt.

### 6. 6 · Zelfservice: het meest zichtbaar, het meest risicovol

**Soort:** Voorbeeld · **duur tijdlijn:** 980 ms · **wat verandert:** Zelfservice-assistent

**Uitleg**

Een assistent die klanten zelf antwoord geeft, op basis van de kennisbank. Hier is geen mens meer tussen. Wanneer zet je dit aan?

**Meetwaarden:** Toepassing = 6 · zelfservice

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bot` | 480 | van below |
| 0 | focus | `camera` | 700 | op klant, mail, bot, kennis, antwoord |
| 0 | state | `mail` | 0 | idle |
| 0 | state | `antwoord` | 0 | idle |
| 400 | draw | `mail-bot` | 380 |  |
| 600 | draw | `bot-kennis` | 380 |  |

**Keuze:** Wanneer zet je zelfservice aan?

- **Meteen, voor alle vragen** ✗ — Op een kennisbank die op drie plekken iets anders zegt, geeft een bot drie verschillende antwoorden met zelfvertrouwen. Eerst de kennis, dan de concepten, dan pas de bot. *(speelt 7 gebeurtenissen)*
- **Pas als de concepten drie maanden bijna zonder correctie zijn verstuurd, alleen voor de twee grootste onderwerpen, met een knop 'ik wil een mens spreken'** ✓ — Zo kwam de chatbot er in het voorbeeld ook: pas na zes weken concepten, alleen voor levertijd en retour, met een mens bereikbaar bovenaan. Hij kwam er goed. *(speelt 9 gebeurtenissen)*

**Tekstalternatief:** Een rood chatvenster verschijnt onder de mail: de zelfservice-assistent. De keuze bepaalt wanneer die aan mag.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 700 ms · **wat verandert:** Twee toepassingen naast elkaar

**Uitleg**

Wat is het verschil tussen triage en zelfservice qua risico?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op mail, ai, medewerker, bot, antwoord |

**Keuze:** Waar komt een fout terecht?

- **Bij allebei bij de klant** ✗ — Bij triage komt een fout bij een collega, niet bij de klant. Dat is precies waarom je daar veilig kunt beginnen. *(speelt 1 gebeurtenissen)*
- **Triage: bij de verkeerde collega. Zelfservice: bij de klant.** ✓ — Daarom staan de zes toepassingen van veilig naar gevoelig, en begin je bij de kant waar een mens de fout nog opvangt. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** De flow staat in beeld. De keuze vergelijkt waar een fout terechtkomt.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2950 ms · **wat verandert:** De hele flow in één beeld

**Uitleg**

Zes toepassingen, van veilig naar gevoelig: triage, zoeken, concepten, samenvatten, classificeren, zelfservice. Begin bij concepten die een medewerker controleert en verstuurt. Classificeer eerst honderd echte vragen. Zelfservice pas als concepten maandenlang bijna zonder correctie gaan, en altijd met een mens bereikbaar.

**Meetwaarden:** Begin bij = 3 · concepten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 800 | op klant, mail, ai, kennis, concept, medewerker, antwoord, bot, samenvatting |
| 0 | state | `bot` | 0 | idle |
| 0 | state | `antwoord` | 0 | idle |
| 500 | travel | `klant-mail` | 400 | 1× request |
| 900 | travel | `mail-ai` | 450 | 1× request |
| 1350 | travel | `ai-concept` | 450 | 1× request |
| 1800 | travel | `concept-medewerker` | 450 | 1× request |
| 2250 | travel | `medewerker-antwoord` | 700 | 1× response |
| 2950 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** De volledige flow staat in beeld: klant, mail, AI, kennisbank, concept, medewerker en antwoord. Een pakketje loopt de veilige route via de medewerker.
