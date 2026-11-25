# Storyboard — Het contextvenster uitgelegd

Scène `het-contextvenster-uitgelegd` · versie 1 · les: ai-assistenten/het-contextvenster-uitgelegd · Werken met ChatGPT, Claude & AI-assistenten · module "Context is belangrijker dan trucs"

Gegenereerd uit `src/content/scenes/het-contextvenster-uitgelegd.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat het contextvenster is en waarom alles wat erbuiten valt voor het model niet bestaat.
- Waarom lange gesprekken afdwalen en lange documenten ongelijk worden gelezen.
- Drie werkregels die daaruit volgen voor je dagelijkse werk.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `instructies` | Document | Vaste instructies | Sams projectdocument, een halve pagina | (-8.16, 2.14) | — |
| `bijlagen` | Documenten | Bijlagen | een rapport van tachtig pagina's | (-4.72, -1.29) | — |
| `gesprek` | Chat | Gesprek tot nu toe | dag één tot dag drie | (-1.29, -4.72) | — |
| `vraag` | Prompt | Laatste vraag | krijgt de meeste aandacht | (2.14, -8.16) | — |
| `venster` | Contextvenster | Contextvenster | het hele universum van het model | (6.44, -0.42) | — |
| `model` | Taalmodel | Taalmodel | kijkt bij elk antwoord opnieuw | (3.01, 3.01) | — |
| `antwoord` | Antwoord | Antwoord | telt ook mee | (-0.42, 6.44) | — |

## Verbindingen

`venster` → `model` · `instructies` → `venster` · `bijlagen` → `venster` · `gesprek` → `venster` · `vraag` → `venster` · `model` → `antwoord` · `antwoord` → `gesprek`

## Stappen

### 1. Geen geheugen, maar een venster

**Soort:** Idee · **duur tijdlijn:** 2306 ms · **wat verandert:** Contextvenster, Taalmodel, Contextvenster → Taalmodel

**Uitleg**

Het contextvenster is de totale hoeveelheid tekst die een model op één moment kan zien. Het model heeft geen geheugen in de zin waarin jij dat hebt. Het heeft een venster. Bij elk antwoord kijkt het opnieuw naar alles wat in dat venster staat en maakt daar het waarschijnlijkste vervolg op. Alles wat daarbuiten valt, bestaat voor het model niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `venster` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 0 | focus | `camera` | 900 | op venster, model |
| 398 | draw | `venster>model` | 528 |  |
| 926 | travel | `venster>model` | 1300 | 1× data |
| 2306 | state | `venster` | 0 | ok |

**Tekstalternatief:** Geen geheugen, maar een venster. Verschijnt: Contextvenster, Taalmodel. Een pakketje data reist van Contextvenster naar Taalmodel. Contextvenster wordt gelukt.

### 2. Wat er in het venster zit

**Soort:** Techniek · **duur tijdlijn:** 13856 ms · **wat verandert:** Vaste instructies, Bijlagen, Gesprek tot nu toe, Laatste vraag, Antwoord, Vaste instructies → Contextvenster, Bijlagen → Contextvenster, Gesprek tot nu toe → Contextvenster, Laatste vraag → Contextvenster, Contextvenster → Taalmodel, Taalmodel → Antwoord, Antwoord → Gesprek tot nu toe

**Uitleg**

Je instructies, alles wat je hebt geplakt of bijgevoegd, het hele gesprek tot nu toe en het antwoord dat het model aan het schrijven is. Het gesprek groeit bij elke beurt. Als het venster vol is, verdwijnt het oudste deel uit zicht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `instructies` | 560 | van below |
| 90 | enter | `bijlagen` | 560 | van below |
| 180 | enter | `gesprek` | 560 | van below |
| 270 | enter | `vraag` | 560 | van below |
| 360 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op venster, model, instructies, bijlagen, gesprek, vraag, antwoord |
| 668 | draw | `instructies>venster` | 600 |  |
| 1268 | travel | `instructies>venster` | 1300 | 1× data |
| 2648 | draw | `bijlagen>venster` | 600 |  |
| 3248 | travel | `bijlagen>venster` | 1300 | 1× data |
| 4628 | draw | `gesprek>venster` | 600 |  |
| 5228 | travel | `gesprek>venster` | 1300 | 1× data |
| 6608 | draw | `vraag>venster` | 600 |  |
| 7208 | travel | `vraag>venster` | 1300 | 1× request |
| 8588 | travel | `venster>model` | 1300 | 1× data |
| 9968 | draw | `model>antwoord` | 528 |  |
| 10496 | travel | `model>antwoord` | 1300 | 1× response |
| 11876 | draw | `antwoord>gesprek` | 600 |  |
| 12476 | travel | `antwoord>gesprek` | 1300 | 1× response |
| 13856 | state | `model` | 0 | busy |
| 13856 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Wat er in het venster zit. Verschijnt: Vaste instructies, Bijlagen, Gesprek tot nu toe, Laatste vraag, Antwoord. Een pakketje data reist van Vaste instructies naar Contextvenster. Een pakketje data reist van Bijlagen naar Contextvenster. Een pakketje data reist van Gesprek tot nu toe naar Contextvenster. Een vraag reist van Laatste vraag naar Contextvenster. Een pakketje data reist van Contextvenster naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoord. Een antwoord reist van Antwoord naar Gesprek tot nu toe. Taalmodel wordt bezig. Antwoord wordt gelukt.

### 3. Blanco, en het begin valt eraf

**Soort:** Probleem · **duur tijdlijn:** 1500 ms · **wat verandert:** Gesprek tot nu toe → Contextvenster

**Uitleg**

Een nieuw gesprek is blanco. Wat je gisteren hebt uitgelegd, staat niet in het venster van vandaag. Tenzij de tool het expliciet bewaart, begint het model elke keer zonder jou te kennen.
Een lang gesprek verliest het begin. Als een gesprek te lang wordt, valt het oudste deel eraf of wordt het samengevat. Je instructie van het begin ('nooit uitroeptekens') verdwijnt dan uit zicht, en het model gaat precies dat weer doen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, instructies, bijlagen, gesprek, vraag, antwoord |
| 120 | travel | `gesprek>venster` | 1300 | 1× data |
| 1500 | state | `gesprek` | 0 | busy |
| 1500 | state | `instructies` | 0 | error |
| 1500 | state | `antwoord` | 0 | warn |
| 1500 | state | `model` | 0 | idle |

**Tekstalternatief:** Blanco, en het begin valt eraf. Een pakketje data reist van Gesprek tot nu toe naar Contextvenster. Gesprek tot nu toe wordt bezig. Vaste instructies wordt een fout. Antwoord wordt een waarschuwing. Taalmodel wordt rustig.

### 4. Lang is niet gelijkmatig

**Soort:** Probleem · **duur tijdlijn:** 4040 ms · **wat verandert:** Bijlagen → Contextvenster, Laatste vraag → Contextvenster

**Uitleg**

Ook binnen het venster krijgt niet alles even veel aandacht. Wat helemaal aan het begin of helemaal aan het eind staat, weegt doorgaans zwaarder dan wat in het midden zit. Een rapport van tachtig pagina's inplakken en vragen naar pagina 3 werkt daarom slechter dan pagina 3 inplakken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, instructies, bijlagen, gesprek, vraag, antwoord |
| 120 | highlight | `vraag` | 260 | aan |
| 120 | travel | `bijlagen>venster` | 1300 | 1× data |
| 1500 | travel | `vraag>venster` | 1300 | 1× request |
| 2880 | state | `bijlagen` | 0 | warn |
| 2880 | state | `vraag` | 0 | ok |
| 3780 | highlight | `vraag` | 260 | uit |

**Tekstalternatief:** Lang is niet gelijkmatig. Een pakketje data reist van Bijlagen naar Contextvenster. Een vraag reist van Laatste vraag naar Contextvenster. Bijlagen wordt een waarschuwing. Laatste vraag wordt gelukt.

### 5. Drie werkregels

**Soort:** Techniek · **duur tijdlijn:** 2880 ms · **wat verandert:** Vaste instructies → Contextvenster, Laatste vraag → Contextvenster

**Uitleg**

Eén taak per gesprek. Je verliest niets door opnieuw te beginnen, zolang je de context opnieuw meegeeft. Herhaal wat moet blijven gelden: 'Nog steeds: maximaal 100 woorden, geen uitroeptekens.' Dat voelt overbodig. Het is het niet.
Geef alleen mee wat ertoe doet. Niet het hele rapport, maar de twee relevante secties. Minder tekst in het venster betekent meer aandacht per zin.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, instructies, bijlagen, gesprek, vraag, antwoord |
| 120 | travel | `instructies>venster` | 1300 | 1× data |
| 1500 | travel | `vraag>venster` | 1300 | 1× request |
| 2880 | state | `instructies` | 0 | ok |
| 2880 | state | `bijlagen` | 0 | ok |
| 2880 | state | `gesprek` | 0 | idle |
| 2880 | state | `antwoord` | 0 | idle |

**Tekstalternatief:** Drie werkregels. Een pakketje data reist van Vaste instructies naar Contextvenster. Een vraag reist van Laatste vraag naar Contextvenster. Vaste instructies wordt gelukt. Bijlagen wordt gelukt. Gesprek tot nu toe wordt rustig. Antwoord wordt rustig.

### 6. Studio Noord: het materiaal van dag één

**Soort:** Voorbeeld · **duur tijdlijn:** 5420 ms · **wat verandert:** Vaste instructies → Contextvenster, Contextvenster → Taalmodel, Taalmodel → Antwoord

**Uitleg**

Sam gebruikt één lang gesprek als projectgesprek voor een kantoorinrichting. Dag drie: de assistent stelt een materiaal voor dat op dag één expliciet was uitgesloten omdat de klant er allergisch voor was. Niemand heeft een fout gemaakt. De uitsluiting van dag één was uit het venster verdwenen.
Sam zette de vaste feiten van het project (klant, budget, uitgesloten materialen, stijlrichting) in één document van een halve pagina en plakt dat nu aan het begin van elk nieuw gesprek. Elk gesprek doet één ding.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, instructies, bijlagen, gesprek, vraag, antwoord |
| 120 | highlight | `instructies` | 260 | aan |
| 120 | travel | `instructies>venster` | 1300 | 1× data |
| 1500 | travel | `venster>model` | 1300 | 1× data |
| 2880 | travel | `model>antwoord` | 1300 | 1× response |
| 4260 | state | `instructies` | 0 | ok |
| 4260 | state | `antwoord` | 0 | ok |
| 5160 | highlight | `instructies` | 260 | uit |

**Tekstalternatief:** Studio Noord: het materiaal van dag één. Een pakketje data reist van Vaste instructies naar Contextvenster. Een pakketje data reist van Contextvenster naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoord. Vaste instructies wordt gelukt. Antwoord wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je begint een nieuw gesprek met dezelfde assistent als gisteren. Wat weet het model nog van gisteren?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, instructies, bijlagen, gesprek, vraag, antwoord |

**Keuze:** Nieuw gesprek, zelfde assistent. Wat staat er in het venster?

- **Niets, tenzij de tool het expliciet bewaart of jij het meegeeft** ✓ — Het gesprek van gisteren staat niet in het venster van vandaag. Vaste bedrijfscontext hoort in een document dat je bewust meegeeft. *(speelt 5 gebeurtenissen)*
- **De hoofdlijnen van gisteren** ✗ — Het model heeft geen geheugen maar een venster. Wat je gisteren hebt uitgelegd, staat niet in het venster van vandaag; het model begint zonder jou te kennen. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Contextvenster, Taalmodel, Vaste instructies, Bijlagen, Gesprek tot nu toe, Laatste vraag, Antwoord.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Contextvenster → Taalmodel, Vaste instructies → Contextvenster, Bijlagen → Contextvenster, Gesprek tot nu toe → Contextvenster, Laatste vraag → Contextvenster, Taalmodel → Antwoord, Antwoord → Gesprek tot nu toe

**Uitleg**

Het model heeft geen geheugen maar een venster: alles wat het ziet, en niets daarbuiten. Elk nieuw gesprek begint blanco. Lange gesprekken verliezen het begin. Lange invoer wordt ongelijk gelezen. Werkregels: één taak per gesprek, herhaal grenzen, geef alleen het relevante mee. Vaste bedrijfscontext hoort in een document dat je bewust meegeeft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, instructies, bijlagen, gesprek, vraag, antwoord |
| 120 | travel | `venster>model` | 1300 | 1× request |
| 380 | travel | `instructies>venster` | 1300 | 1× request |
| 640 | travel | `bijlagen>venster` | 1300 | 1× request |
| 900 | travel | `gesprek>venster` | 1300 | 1× request |
| 1160 | travel | `vraag>venster` | 1300 | 1× request |
| 1420 | travel | `model>antwoord` | 1300 | 1× request |
| 1680 | travel | `antwoord>gesprek` | 1300 | 1× request |
| 1940 | state | `instructies` | 0 | ok |
| 1940 | state | `bijlagen` | 0 | ok |
| 1940 | state | `gesprek` | 0 | ok |
| 1940 | state | `vraag` | 0 | ok |
| 1940 | state | `venster` | 0 | ok |
| 1940 | state | `model` | 0 | idle |
| 1940 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Contextvenster naar Taalmodel. Een vraag reist van Vaste instructies naar Contextvenster. Een vraag reist van Bijlagen naar Contextvenster. Een vraag reist van Gesprek tot nu toe naar Contextvenster. Een vraag reist van Laatste vraag naar Contextvenster. Een vraag reist van Taalmodel naar Antwoord. Een vraag reist van Antwoord naar Gesprek tot nu toe. Vaste instructies wordt gelukt. Bijlagen wordt gelukt. Gesprek tot nu toe wordt gelukt. Laatste vraag wordt gelukt. Contextvenster wordt gelukt. Taalmodel wordt rustig. Antwoord wordt gelukt.
