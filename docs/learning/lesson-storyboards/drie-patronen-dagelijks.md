# Storyboard — Herschrijven, samenvatten, analyseren

Scène `drie-patronen-dagelijks` · versie 1 · les: ai-assistenten/herschrijven-samenvatten-en-analyseren · Werken met ChatGPT, Claude & AI-assistenten · module "Promptpatronen"

Gegenereerd uit `src/content/scenes/drie-patronen-dagelijks.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een patroon is: een terugkerende opdracht met een vaste set informatie.
- Per patroon de ene vraag die een zwakke opdracht sterk maakt.
- Kies het patroon op wat je met het resultaat gaat doen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `tekst` | Document | Brontekst | wat erin gaat | (-9.07, 9.07) | — |
| `herschrijven` | AI-assistent | Herschrijven | wat blijft behouden? | (-4.53, 4.53) | — |
| `samenvatten` | Samenvatting | Samenvatten | welke beslissing volgt? | (0, 0) | — |
| `analyseren` | Triage | Analyseren | met welk kader? | (4.53, -4.53) | — |
| `resultaat` | Antwoord | Resultaat | controleerbaar met een getal | (9.07, -9.07) | — |

## Verbindingen

`tekst` → `herschrijven` · `herschrijven` → `resultaat` · `tekst` → `samenvatten` · `samenvatten` → `resultaat` · `tekst` → `analyseren` · `analyseren` → `resultaat`

## Stappen

### 1. Een patroon is een vaste set informatie

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Brontekst, Herschrijven, Samenvatten, Analyseren

**Uitleg**

Herschrijven heeft altijd een brontekst, een doel en iets dat behouden moet blijven. Wie het patroon kent, vergeet die drie niet. Drie patronen gebruik je dagelijks.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tekst` | 560 | van below |
| 90 | enter | `herschrijven` | 560 | van below |
| 180 | enter | `samenvatten` | 560 | van below |
| 270 | enter | `analyseren` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, herschrijven, samenvatten, analyseren |

**Tekstalternatief:** Een patroon is een vaste set informatie. Verschijnt: Brontekst, Herschrijven, Samenvatten, Analyseren.

### 2. Herschrijven: zeg wat behouden blijft

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** Resultaat, Brontekst → Herschrijven, Herschrijven → Resultaat

**Uitleg**

"Maak dit korter" is zwak. "Maak dit korter, de prijsafspraak en de datum blijven letterlijk staan" is sterk. Het stuk informatie dat mensen weglaten, maakt de opdracht zwak.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `resultaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, herschrijven, samenvatten, analyseren, resultaat |
| 308 | draw | `tekst>herschrijven` | 528 |  |
| 836 | travel | `tekst>herschrijven` | 1300 | 1× data |
| 2216 | draw | `herschrijven>resultaat` | 600 |  |
| 2816 | travel | `herschrijven>resultaat` | 1300 | 1× response |
| 4196 | state | `herschrijven` | 0 | ok |

**Tekstalternatief:** Herschrijven: zeg wat behouden blijft. Verschijnt: Resultaat. Een pakketje data reist van Brontekst naar Herschrijven. Een antwoord reist van Herschrijven naar Resultaat. Herschrijven wordt gelukt.

### 3. Samenvatten: zeg welke beslissing eruit volgt

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Brontekst → Samenvatten, Samenvatten → Resultaat

**Uitleg**

"Vat samen" middelt uit. "Vat samen voor de eigenaar die morgen beslist of we dit project aannemen" geeft het model een kompas.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, herschrijven, samenvatten, analyseren, resultaat |
| 120 | draw | `tekst>samenvatten` | 600 |  |
| 720 | travel | `tekst>samenvatten` | 1300 | 1× data |
| 2100 | draw | `samenvatten>resultaat` | 600 |  |
| 2700 | travel | `samenvatten>resultaat` | 1300 | 1× response |
| 4080 | state | `samenvatten` | 0 | ok |

**Tekstalternatief:** Samenvatten: zeg welke beslissing eruit volgt. Een pakketje data reist van Brontekst naar Samenvatten. Een antwoord reist van Samenvatten naar Resultaat. Samenvatten wordt gelukt.

### 4. Analyseren: zeg met welk kader je kijkt

**Soort:** Techniek · **duur tijdlijn:** 4008 ms · **wat verandert:** Brontekst → Analyseren, Analyseren → Resultaat

**Uitleg**

"Wat vind je hiervan" levert een mening. "Beoordeel dit contract op betaaltermijn, aansprakelijkheid en opzegging" levert een analyse.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, herschrijven, samenvatten, analyseren, resultaat |
| 120 | draw | `tekst>analyseren` | 600 |  |
| 720 | travel | `tekst>analyseren` | 1300 | 1× data |
| 2100 | draw | `analyseren>resultaat` | 528 |  |
| 2628 | travel | `analyseren>resultaat` | 1300 | 1× response |
| 4008 | state | `analyseren` | 0 | ok |

**Tekstalternatief:** Analyseren: zeg met welk kader je kijkt. Een pakketje data reist van Brontekst naar Analyseren. Een antwoord reist van Analyseren naar Resultaat. Analyseren wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt weten of een offerte van een leverancier compleet is. Welk patroon?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, herschrijven, samenvatten, analyseren, resultaat |

**Keuze:** Welk patroon past?

- **Analyseren, met jouw checklist als kader** ✓ — Je zoekt wat er in de tekst gebeurt of ontbreekt. Het kader (jouw checklist) maakt het controleerbaar. *(speelt 3 gebeurtenissen)*
- **Samenvatten** ✗ — Een samenvatting zegt wat erin staat, niet wat ontbreekt. Kies het patroon op wat je met het resultaat doet. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Brontekst, Herschrijven, Samenvatten, Analyseren, Resultaat.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Brontekst → Herschrijven, Herschrijven → Resultaat, Brontekst → Samenvatten, Samenvatten → Resultaat, Brontekst → Analyseren, Analyseren → Resultaat

**Uitleg**

Herschrijven: wat blijft behouden. Samenvatten: welke beslissing volgt. Analyseren: met welk kader. En een getal in de vorm (woorden, regels, vragen) maakt elk resultaat controleerbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, herschrijven, samenvatten, analyseren, resultaat |
| 120 | travel | `tekst>herschrijven` | 1300 | 1× request |
| 380 | travel | `herschrijven>resultaat` | 1300 | 1× request |
| 640 | travel | `tekst>samenvatten` | 1300 | 1× request |
| 900 | travel | `samenvatten>resultaat` | 1300 | 1× request |
| 1160 | travel | `tekst>analyseren` | 1300 | 1× request |
| 1420 | travel | `analyseren>resultaat` | 1300 | 1× request |
| 1680 | state | `resultaat` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Brontekst naar Herschrijven. Een vraag reist van Herschrijven naar Resultaat. Een vraag reist van Brontekst naar Samenvatten. Een vraag reist van Samenvatten naar Resultaat. Een vraag reist van Brontekst naar Analyseren. Een vraag reist van Analyseren naar Resultaat. Resultaat wordt gelukt.
