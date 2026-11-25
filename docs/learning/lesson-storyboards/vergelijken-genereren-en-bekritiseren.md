# Storyboard — Vergelijken, genereren en bekritiseren

Scène `vergelijken-genereren-en-bekritiseren` · versie 1 · les: ai-assistenten/vergelijken-genereren-en-bekritiseren · Werken met ChatGPT, Claude & AI-assistenten · module "Promptpatronen"

Gegenereerd uit `src/content/scenes/vergelijken-genereren-en-bekritiseren.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Drie patronen voor keuzes maken en werk beoordelen: vergelijken, genereren en bekritiseren.
- Wanneer je welk van de drie inzet, aan de hand van twee vragen.
- Waarom het model laten lezen vaak meer oplevert dan het model laten schrijven.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `sam` | Ondernemer | Sam | Studio Noord, tandartspraktijk | (-12.23, 3.2) | — |
| `assistent` | AI-assistent | Assistent | variatie goed, kiezen matig | (-7.09, -1.94) | — |
| `varianten` | Fragmenten | Varianten | twaalf openingsalinea's | (-1.94, -7.09) | — |
| `criteria` | Test | Jouw criteria | eigen praktijk, in één adem | (3.2, -12.23) | — |
| `tabel` | Spreadsheet | Vergelijking | drie opties naast elkaar | (9.66, -0.63) | — |
| `winnaar` | Antwoord | Winnaar | de gekozen openingsalinea | (4.51, 4.51) | — |
| `kritiek` | Waarschuwing | Kritiek | een belofte over akoestiek | (-0.63, 9.66) | — |

## Verbindingen

`sam` → `assistent` · `assistent` → `varianten` · `criteria` → `tabel` · `varianten` → `tabel` · `tabel` → `winnaar` · `winnaar` → `assistent` · `assistent` → `kritiek` · `kritiek` → `winnaar`

## Stappen

### 1. Drie patronen, drie vragen

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Sam, Assistent, Varianten, Vergelijking, Kritiek

**Uitleg**

Vergelijken beantwoordt: welke van deze opties past het beste? Genereren beantwoordt: wat zijn mogelijke opties? Bekritiseren beantwoordt: wat is er mis met dit?
Welke je nodig hebt, volgt uit twee vragen: heb je al opties, en weet je al waarop je beoordeelt?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `sam` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 180 | enter | `varianten` | 560 | van below |
| 270 | enter | `tabel` | 560 | van below |
| 360 | enter | `kritiek` | 560 | van below |
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek |

**Tekstalternatief:** Drie patronen, drie vragen. Verschijnt: Sam, Assistent, Varianten, Vergelijking, Kritiek.

### 2. Genereren: vraag te veel en kies zelf

**Soort:** Techniek · **duur tijdlijn:** 5376 ms · **wat verandert:** Sam → Assistent, Assistent → Varianten

**Uitleg**

Vraag twintig koppen in plaats van drie. Het meeste is onbruikbaar. Dat is de bedoeling: je wilt variatie om uit te kiezen, en het model is goed in variatie en matig in kiezen. Zeg wat de varianten van elkaar moeten laten verschillen, anders krijg je tien keer dezelfde kop met een ander werkwoord.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek |
| 120 | highlight | `sam` | 260 | aan |
| 120 | draw | `sam>assistent` | 528 |  |
| 648 | travel | `sam>assistent` | 1300 | 1× request |
| 2028 | draw | `assistent>varianten` | 528 |  |
| 2556 | travel | `assistent>varianten` | 1300 | 3× response |
| 4216 | state | `varianten` | 0 | ok |
| 5116 | highlight | `sam` | 260 | uit |

**Tekstalternatief:** Genereren: vraag te veel en kies zelf. Een vraag reist van Sam naar Assistent. Een antwoord reist van Assistent naar Varianten. Varianten wordt gelukt.

### 3. Vergelijken: jij bepaalt de criteria

**Soort:** Techniek · **duur tijdlijn:** 3746 ms · **wat verandert:** Jouw criteria, Winnaar, Jouw criteria · Vergelijking, Varianten → Vergelijking, Vergelijking → Winnaar

**Uitleg**

'Wat is beter, A of B?' levert een mening op van het model, gebaseerd op criteria die het zelf heeft gekozen. De sterke versie geeft de criteria mee en vraagt om een tabel, zodat je zelf kunt wegen. Laat het model gerust een aanbeveling doen, maar pas na de tabel en met de weging erbij die het heeft gebruikt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `criteria` | 560 | van below |
| 90 | enter | `winnaar` | 560 | van below |
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek, criteria, winnaar |
| 398 | draw | `criteria>tabel` | 600 |  |
| 1118 | draw | `varianten>tabel` | 600 |  |
| 1718 | travel | `varianten>tabel` | 1300 | 1× data |
| 3098 | draw | `tabel>winnaar` | 528 |  |
| 3746 | state | `criteria` | 0 | ok |
| 3746 | state | `tabel` | 0 | ok |
| 3746 | state | `winnaar` | 0 | ok |

**Tekstalternatief:** Vergelijken: jij bepaalt de criteria. Verschijnt: Jouw criteria, Winnaar. Jouw criteria hoort bij Vergelijking. Een pakketje data reist van Varianten naar Vergelijking. Vergelijking leidt naar Winnaar. Jouw criteria wordt gelukt. Vergelijking wordt gelukt. Winnaar wordt gelukt.

### 4. Bekritiseren: laat het model lezen

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Winnaar → Assistent, Assistent → Kritiek

**Uitleg**

Je hebt een concept en voordat je het verstuurt vraag je: wat is hier onduidelijk, wat klopt niet, waar zou de lezer afhaken? Een model is een opmerkelijk goede lezer. Maar alleen als je het daarom vraagt. Ongevraagd is een model beleefd.

> **Als de kritiek te aardig is.** Verbied complimenten, geef een getal (precies drie punten), geef een perspectief (een sceptische klant, een drukke inkoper) en vraag om citaten. Het model wordt dan scherper dan de meeste collega's durven te zijn.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek, criteria, winnaar |
| 120 | draw | `winnaar>assistent` | 600 |  |
| 720 | travel | `winnaar>assistent` | 1300 | 1× data |
| 2100 | draw | `assistent>kritiek` | 600 |  |
| 2700 | travel | `assistent>kritiek` | 1300 | 1× response |
| 4080 | state | `assistent` | 0 | busy |
| 4080 | state | `kritiek` | 0 | warn |

**Tekstalternatief:** Bekritiseren: laat het model lezen. Een pakketje data reist van Winnaar naar Assistent. Een antwoord reist van Assistent naar Kritiek. Assistent wordt bezig. Kritiek wordt een waarschuwing.

### 5. Vier opdrachten, een kwartier

**Soort:** Techniek · **duur tijdlijn:** 1928 ms · **wat verandert:** Kritiek → Winnaar

**Uitleg**

Genereer breed: twintig varianten, bewust verschillend, en kies er drie. Vergelijk de drie op jouw criteria en kies er één. Bekritiseer de winnaar: drie punten, geen complimenten, met citaten. Verwerk wat terecht is. Bekritiseer nog een keer vanuit een ander perspectief. Kritiek en verbetering altijd in aparte rondes: eerst lezen, dan pas schrijven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek, criteria, winnaar |
| 120 | highlight | `winnaar` | 260 | aan |
| 120 | draw | `kritiek>winnaar` | 528 |  |
| 768 | state | `assistent` | 0 | idle |
| 768 | state | `kritiek` | 0 | ok |
| 768 | state | `winnaar` | 0 | ok |
| 1668 | highlight | `winnaar` | 260 | uit |

**Tekstalternatief:** Vier opdrachten, een kwartier. Kritiek leidt naar Winnaar. Assistent wordt rustig. Kritiek wordt gelukt. Winnaar wordt gelukt.

### 6. Studio Noord: twaalf openingen, één belofte eruit

**Soort:** Voorbeeld · **duur tijdlijn:** 7020 ms · **wat verandert:** Sam → Assistent, Assistent → Varianten, Varianten → Vergelijking, Winnaar → Assistent, Assistent → Kritiek

**Uitleg**

Sam liet twaalf openingsalinea's genereren voor een tandartspraktijk, elk vanuit een ander aspect: de wachtkamer, het personeel, de patiënt die zenuwachtig is, het licht, het geluid. Drie waren bruikbaar. Hij vergeleek ze op twee criteria: zegt het iets wat alleen over deze praktijk kan gaan, en kan het in één adem worden voorgelezen. Daarna liet hij de winnaar afbreken door een 'tandarts die dertig voorstellen van inrichters heeft gezien'. Een belofte over akoestiek die pas na een meting kon worden gedaan, ging eruit voordat de klant hem zag.

**Meetwaarden:** Bruikbaar = 3 van 12

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek, criteria, winnaar |
| 120 | travel | `sam>assistent` | 1300 | 1× request |
| 1500 | travel | `assistent>varianten` | 1300 | 1× response |
| 2880 | travel | `varianten>tabel` | 1300 | 1× data |
| 4260 | travel | `winnaar>assistent` | 1300 | 1× data |
| 5640 | travel | `assistent>kritiek` | 1300 | 1× response |
| 7020 | state | `tabel` | 0 | ok |
| 7020 | state | `kritiek` | 0 | warn |
| 7020 | state | `winnaar` | 0 | ok |

**Tekstalternatief:** Studio Noord: twaalf openingen, één belofte eruit. Een vraag reist van Sam naar Assistent. Een antwoord reist van Assistent naar Varianten. Een pakketje data reist van Varianten naar Vergelijking. Een pakketje data reist van Winnaar naar Assistent. Een antwoord reist van Assistent naar Kritiek. Vergelijking wordt gelukt. Kritiek wordt een waarschuwing. Winnaar wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt drie offertevarianten en wilt kiezen. Welk patroon, en wat moet je zelf aanleveren?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek, criteria, winnaar |

**Keuze:** Drie varianten liggen er al. Hoe kies je?

- **Vergelijken: jij levert de criteria en de weging, het model de tabel** ✓ — Je hebt al opties en wilt ze naast elkaar zien op criteria die jij bepaalt. Het model maakt de tabel; jij weegt. *(speelt 6 gebeurtenissen)*
- **Het model vragen: 'wat is beter, A, B of C?'** ✗ — Dat levert een mening op van het model, gebaseerd op criteria die het zelf heeft gekozen. Dat is zelden wat je wilt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Sam, Assistent, Varianten, Vergelijking, Kritiek, Jouw criteria, Winnaar.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Sam → Assistent, Assistent → Varianten, Jouw criteria · Vergelijking, Varianten → Vergelijking, Vergelijking → Winnaar, Winnaar → Assistent, Assistent → Kritiek, Kritiek → Winnaar

**Uitleg**

Vergelijken: jij geeft de criteria, het model maakt de tabel. Genereren: vraag te veel, bewust verschillend, en kies zelf. Bekritiseren: geen complimenten, drie punten, een perspectief, citaten. Twee vragen bepalen het patroon: heb je al opties, en weet je al waarop je beoordeelt? De grootste sprong zit in bekritiseren: het model laten lezen in plaats van schrijven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sam, assistent, varianten, tabel, kritiek, criteria, winnaar |
| 120 | travel | `sam>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>varianten` | 1300 | 1× request |
| 640 | travel | `varianten>tabel` | 1300 | 1× request |
| 900 | travel | `winnaar>assistent` | 1300 | 1× request |
| 1160 | travel | `assistent>kritiek` | 1300 | 1× request |
| 1420 | state | `sam` | 0 | ok |
| 1420 | state | `varianten` | 0 | ok |
| 1420 | state | `criteria` | 0 | ok |
| 1420 | state | `tabel` | 0 | ok |
| 1420 | state | `winnaar` | 0 | ok |
| 1420 | state | `kritiek` | 0 | ok |
| 1420 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Sam naar Assistent. Een vraag reist van Assistent naar Varianten. Jouw criteria hoort bij Vergelijking. Een vraag reist van Varianten naar Vergelijking. Vergelijking leidt naar Winnaar. Een vraag reist van Winnaar naar Assistent. Een vraag reist van Assistent naar Kritiek. Kritiek leidt naar Winnaar. Sam wordt gelukt. Varianten wordt gelukt. Jouw criteria wordt gelukt. Vergelijking wordt gelukt. Winnaar wordt gelukt. Kritiek wordt gelukt. Assistent wordt rustig.
