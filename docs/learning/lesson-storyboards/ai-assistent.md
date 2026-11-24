# Storyboard — Hoe werkt een AI-assistent?

Scène `ai-assistent` · versie 1 · les: ai-assistenten/hoe-werkt-een-ai-assistent · Werken met ChatGPT, Claude & AI-assistenten · module "Goede instructies geven"

Gegenereerd uit `src/content/scenes/ai-assistent.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat er gebeurt tussen jouw vraag en het antwoord.
- Waarom het model niets van je bedrijf weet tot jij het vertelt.
- Waarom een nieuw gesprek blanco begint, en wat je daaraan doet.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Ondernemer | Jij | ondernemer | (-5.76, 3.84) | zichtbaar |
| `chat` | Chat | Assistent | chatvenster | (-1.44, 1.44) | zichtbaar |
| `model` | Taalmodel | Taalmodel | voorspelt tekst | (4.32, -1.44) | — |
| `venster` | Contextvenster | Contextvenster | wat het model ziet | (4.8, 4.32) | — |
| `briefing` | Document | Briefing | doel, toon, grenzen | (0.48, 7.68) | — |
| `kennis` | Kennisbank | Bedrijfscontext | 3 documenten | (10.08, 4.8) | — |
| `antwoord` | Antwoord | Antwoord |  | (-8.64, -3.84) | — |

## Verbindingen

`jij` → `chat` · `chat` → `model` · `model` → `venster` · `briefing` → `venster` · `kennis` → `venster` · `chat` → `antwoord`

## Stappen

### 1. Je typt een vraag en drukt op enter

**Soort:** Probleem · **duur tijdlijn:** 1800 ms · **wat verandert:** Jij en het chatvenster

**Uitleg**

Je vraagt de assistent om een offertemail te schrijven. Een paar seconden later staat er een nette tekst. Maar wat is er in die seconden eigenlijk gebeurd?
Wie dat niet weet, kan ook niet beoordelen wanneer het antwoord te vertrouwen is. Daarom lopen we één vraag van begin tot eind na.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 600 | op jij, chat |
| 200 | highlight | `jij` | 300 | aan |
| 450 | draw | `jij-chat` | 420 |  |
| 900 | travel | `jij-chat` | 700 | 1× request |
| 1550 | state | `chat` | 0 | busy |
| 1500 | highlight | `jij` | 300 | uit |

**Tekstalternatief:** Een persoon staat links, een chatvenster rechts ervan. Een lijn tussen beide tekent zich en een blauw pakketje reist van de persoon naar het chatvenster.

### 2. Achter het venster zit een taalmodel

**Soort:** Idee · **duur tijdlijn:** 2850 ms · **wat verandert:** Taalmodel, Verbinding chat → model

**Uitleg**

Het chatvenster is alleen de voordeur. Je bericht gaat door naar een taalmodel: een systeem dat op basis van enorm veel tekst heeft geleerd welk woord waarschijnlijk op het vorige volgt.
Het zoekt niets op en het begrijpt je bedrijf niet. Het voorspelt tekst die past bij wat het binnenkrijgt.

> **Geen zoekmachine.** Een taalmodel slaat geen feiten op zoals een database. Het heeft patronen geleerd. Dat verklaart waarom het soms overtuigend iets verzint.

**Meetwaarden:** Stappen = vraag → model

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `model` | 520 | van below |
| 0 | focus | `camera` | 700 | op jij, chat, model |
| 500 | draw | `chat-model` | 440 |  |
| 950 | travel | `chat-model` | 750 | 1× request |
| 950 | state | `chat` | 0 | idle |
| 1650 | state | `model` | 0 | busy |
| 1650 | pulse | `model` | 1200 |  |

**Tekstalternatief:** Rechts van het chatvenster verschijnt een bol met een ster: het taalmodel. Het pakketje reist van het chatvenster naar het model, dat begint te werken.

### 3. Alles wat het model ziet, zit in één venster

**Soort:** Techniek · **duur tijdlijn:** 1850 ms · **wat verandert:** Contextvenster, Inhoud: 1 bericht

**Uitleg**

Het model kijkt niet naar jou, je bedrijf of je vorige gesprekken. Het kijkt naar één ding: het contextvenster. Dat is de tekst die op dit moment is meegegeven.
Nu zit daar precies één regel in: je vraag. Alles wat het model niet in dat venster ziet, bestaat voor het model niet.

**Meetwaarden:** In het venster = 1 bericht

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `venster` | 520 | van below |
| 0 | focus | `camera` | 700 | op chat, model, venster |
| 480 | draw | `model-venster` | 400 |  |
| 900 | travel | `model-venster` | 650 | 1× request |
| 1500 | highlight | `venster` | 350 | aan |
| 1500 | state | `model` | 0 | waiting |

**Tekstalternatief:** Onder het model verschijnt een geheugenblok: het contextvenster. Je bericht reist van het model naar het venster en het model leest eruit.

### 4. Context erbij: een briefing en je bedrijfsdocumenten

**Soort:** Techniek · **duur tijdlijn:** 3100 ms · **wat verandert:** Briefing, Bedrijfscontext, Inhoud venster: bericht + briefing + 3 documenten

**Uitleg**

Wil je een antwoord dat bij jouw bedrijf past, dan moet jouw bedrijf in het venster. Een briefing met doel, toon en grenzen. En de documenten waar het antwoord op moet leunen: je prijslijst, je voorwaarden, een eerdere offerte.
Dat is geen truc. Het is het hele werk.

> **Twee goede voorbeelden.** Twee echte voorbeelden van wat je wilt doen meer dan tien regels uitleg. Het model leert van patronen, ook van jouw patronen.

**Meetwaarden:** In het venster = bericht + briefing + 3 documenten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `briefing` | 480 | van below |
| 180 | enter | `kennis` | 480 | van below |
| 0 | focus | `camera` | 750 | op model, venster, briefing, kennis |
| 600 | draw | `briefing-venster` | 420 |  |
| 760 | draw | `kennis-venster` | 420 |  |
| 1050 | travel | `briefing-venster` | 700 | 1× request |
| 1250 | travel | `kennis-venster` | 750 | 3× request |
| 1800 | highlight | `venster` | 400 | aan |
| 2000 | state | `venster` | 0 | ok |
| 2100 | state | `model` | 0 | busy |
| 2100 | pulse | `model` | 1000 |  |

**Tekstalternatief:** Onderaan verschijnen een document (de briefing) en een kennisbank met bedrijfsdocumenten. Beide sturen pakketjes via een boog naar het contextvenster, dat zich vult.

### 5. Het antwoord komt terug — op basis van wat er in het venster zat

**Soort:** Voorbeeld · **duur tijdlijn:** 2200 ms · **wat verandert:** Antwoord terug naar het chatvenster, Resultaat

**Uitleg**

Het model leest het hele venster en voorspelt, woord voor woord, een antwoord dat daarbij past. Omdat je prijslijst en je toon erin zaten, klinkt de offertemail als jouw bedrijf en kloppen de bedragen.
Het antwoord is dus niet slimmer dan het venster. Dat is de regel om te onthouden.

**Meetwaarden:** Antwoord leunt op = 5 stukken context

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op jij, chat, model, antwoord |
| 200 | travel | `chat-model` | 750 | 1× response, terug |
| 950 | state | `model` | 0 | ok |
| 900 | enter | `antwoord` | 480 | van below |
| 950 | draw | `chat-antwoord` | 380 |  |
| 1300 | travel | `chat-antwoord` | 600 | 1× response |
| 1850 | highlight | `antwoord` | 350 | aan |
| 1900 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Een groen pakketje reist terug van het model naar het chatvenster, en van daar naar een resultaatblok naast de persoon. Het resultaat licht op.

### 6. Een nieuw gesprek begint blanco

**Soort:** Voorbeeld · **duur tijdlijn:** 3400 ms · **wat verandert:** Venster leeg, Briefing en documenten niet meer in beeld, Antwoord: waarschuwing

**Uitleg**

Morgen open je een nieuw gesprek en vraagt om nog zo'n offertemail. Het venster is leeg. De briefing en je documenten zijn weg, tenzij je tool ze expliciet bewaart of jij ze opnieuw meegeeft.
Het model antwoordt dan net zo gewillig, maar nu op basis van niets. De mail klinkt als iedereen en de bedragen zijn verzonnen.

> **Projectkennis.** Tools als ChatGPT en Claude hebben 'projecten' waarin je briefing en documenten bewaard blijven. Dat lost precies dit op. Losse chats niet.

**Meetwaarden:** In het venster = 1 bericht

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op jij, chat, model, venster, antwoord |
| 0 | undraw | `briefing-venster` | 300 |  |
| 0 | undraw | `kennis-venster` | 300 |  |
| 100 | exit | `briefing` | 420 |  |
| 200 | exit | `kennis` | 420 |  |
| 450 | state | `venster` | 0 | warn |
| 450 | state | `antwoord` | 0 | idle |
| 700 | travel | `jij-chat` | 600 | 1× request |
| 1300 | travel | `chat-model` | 600 | 1× request |
| 1900 | state | `model` | 0 | busy |
| 2300 | travel | `chat-model` | 600 | 1× error, terug |
| 2900 | travel | `chat-antwoord` | 500 | 1× error |
| 3400 | state | `antwoord` | 0 | warn |
| 2900 | state | `model` | 0 | idle |

**Tekstalternatief:** De briefing en de kennisbank vervagen, het contextvenster krijgt een waarschuwing. Een nieuw pakketje gaat van de persoon naar het model, en het antwoord dat terugkomt krijgt een waarschuwingsmarkering.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 2200 ms · **wat verandert:** Nadruk op het contextvenster

**Uitleg**

Je plakt een rapport van tachtig pagina's in een gesprek en vraagt om een samenvatting van pagina drie. Het antwoord klopt niet. Wat is de waarschijnlijkste oorzaak?
Denk aan het venster. Lange invoer wordt niet gelijkmatig gelezen: het begin kan eruit vallen of minder aandacht krijgen. Deel op, of geef alleen pagina drie mee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op model, venster |
| 400 | highlight | `venster` | 400 | aan |
| 400 | state | `venster` | 0 | warn |
| 800 | pulse | `venster` | 1400 |  |

**Tekstalternatief:** De camera zoomt in op het contextvenster, dat oplicht. De andere objecten blijven zichtbaar maar staan op de achtergrond.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2900 ms · **wat verandert:** Overzicht van de hele keten

**Uitleg**

Jouw vraag gaat naar een taalmodel dat tekst voorspelt. Het model ziet alleen het contextvenster. Wat jij daarin zet — briefing, documenten, voorbeelden — bepaalt de kwaliteit van het antwoord. Een nieuw gesprek begint leeg.
In de volgende les bouw je de briefing die in elk venster thuishoort.

**Meetwaarden:** In het venster = wat jij erin zet

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `briefing` | 420 | van below |
| 120 | enter | `kennis` | 420 | van below |
| 400 | draw | `briefing-venster` | 360 |  |
| 520 | draw | `kennis-venster` | 360 |  |
| 600 | state | `venster` | 0 | ok |
| 600 | state | `antwoord` | 0 | ok |
| 600 | state | `model` | 0 | idle |
| 0 | focus | `camera` | 800 | op jij, chat, model, venster, briefing, kennis, antwoord |
| 900 | travel | `jij-chat` | 500 | 1× request |
| 1350 | travel | `chat-model` | 500 | 1× request |
| 2000 | travel | `chat-model` | 500 | 1× response, terug |
| 2450 | travel | `chat-antwoord` | 450 | 1× response |

**Tekstalternatief:** Alle objecten staan weer in beeld: persoon, chatvenster, model, contextvenster, briefing, bedrijfscontext en antwoord, met alle verbindingen getekend.
