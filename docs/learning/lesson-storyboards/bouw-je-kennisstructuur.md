# Storyboard — Bouw je kennisstructuur

Scène `bouw-je-kennisstructuur` · versie 1 · les: ai-klantcontact/bouw-je-kennisstructuur · AI voor klantcontact & KCC · module "Kennis komt eerst"

Gegenereerd uit `src/content/scenes/bouw-je-kennisstructuur.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Twintig vragen, één antwoord per vraag, beslist en niet omzeild.
- AI laten helpen met tegenstrijdigheden vinden en een eerste versie; jij keurt goed.
- Per regel een eigenaar met naam, een controledatum van vandaag, een bron en een grens.
- Testen met vraagvarianten voordat je een systeem laat testen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `vragen` | Fragmenten | Twintig vragen | zoals een klant ze stelt | (-12, -4) | — |
| `assistent` | AI-assistent | Assistent | vergelijkt alleen | (-8, -8) | — |
| `bronnen` | Documenten | Wat er al staat | twaalf mails van Mira | (-4, -12) | — |
| `grens` | Grens | Grens | geen korting via een systeem | (6, -6) | — |
| `kb` | Kennisbank | Kennisbank | zes velden per regel | (2, -2) | — |
| `antwoord` | Document | Eén antwoord | met de voorwaarden | (-2, 2) | — |
| `eigenaar` | Ondernemer | Eigenaar | Mira kiest en keurt goed | (8, 8) | — |

## Verbindingen

`vragen` → `assistent` · `bronnen` → `assistent` · `assistent` → `antwoord` · `eigenaar` → `antwoord` · `antwoord` → `kb` · `eigenaar` → `kb` · `grens` → `kb` · `vragen` → `antwoord`

## Stappen

### 1. Versie één: twintig vragen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Twintig vragen, Eén antwoord, Eigenaar, Kennisbank

**Uitleg**

Je bouwt versie één: twintig vragen, twintig antwoorden, elk met een eigenaar en een controledatum. Dit is het saaiste onderdeel van de cursus en het onderdeel dat het meest bepaalt of de rest werkt.
Neem de twintig vragen die het vaakst voorkomen, zoals een klant ze stelt. Vijf varianten van dezelfde vraag zijn één regel; de varianten bewaar je voor het testen. De vragen van je nooit-lijst krijgen wel een regel, met als antwoord alleen: doorverwijzen naar een mens.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 90 | enter | `antwoord` | 560 | van below |
| 180 | enter | `eigenaar` | 560 | van below |
| 270 | enter | `kb` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb |
| 578 | state | `vragen` | 0 | ok |

**Tekstalternatief:** Versie één: twintig vragen. Verschijnt: Twintig vragen, Eén antwoord, Eigenaar, Kennisbank. Twintig vragen wordt gelukt.

### 2. Stap 2: verzamel wat er al staat

**Soort:** Techniek · **duur tijdlijn:** 4350 ms · **wat verandert:** Assistent, Wat er al staat, Twintig vragen → Assistent, Wat er al staat → Assistent

**Uitleg**

Zoek per vraag op waar het antwoord nu staat: website, voorwaarden, een oude mail die je steeds kopieert, een collega. Verschillende versies naast elkaar is precies wat je wilt zien.
Hier mag AI helpen, met één taak: tegenstrijdigheden vinden. Waar spreken de teksten elkaar tegen, wat ontbreekt, welke is het meest compleet. Zelf geen antwoord schrijven en niets aanvullen. Alleen vergelijken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `bronnen` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb, assistent, bronnen |
| 398 | draw | `vragen>assistent` | 596 |  |
| 994 | travel | `vragen>assistent` | 1300 | 1× request |
| 2374 | draw | `bronnen>assistent` | 596 |  |
| 2970 | travel | `bronnen>assistent` | 1300 | 1× data |
| 4350 | state | `assistent` | 0 | busy |
| 4350 | state | `bronnen` | 0 | warn |

**Tekstalternatief:** Stap 2: verzamel wat er al staat. Verschijnt: Assistent, Wat er al staat. Een vraag reist van Twintig vragen naar Assistent. Een pakketje data reist van Wat er al staat naar Assistent. Assistent wordt bezig. Wat er al staat wordt een waarschuwing.

### 3. Stap 3: per vraag één antwoord

**Soort:** Techniek · **duur tijdlijn:** 5240 ms · **wat verandert:** Assistent → Eén antwoord, Eigenaar → Eén antwoord

**Uitleg**

Per vraag één antwoord, in de toon waarin je het een klant aan de telefoon zou zeggen, inclusief de voorwaarden. Beslis bij een tegenstrijdigheid wat het beleid ís. Schrijf wat de klant moet weten, niet wat intern gebeurt. Houd het bij één alinea.
Laat AI hooguit een eerste versie opstellen uit de meest complete brontekst. Jij leest, past aan, keurt goed. Wat je goedkeurt, is wat straks aan klanten wordt gezegd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb, assistent, bronnen |
| 120 | highlight | `eigenaar` | 260 | aan |
| 120 | draw | `assistent>antwoord` | 600 |  |
| 720 | travel | `assistent>antwoord` | 1300 | 1× response |
| 2100 | draw | `eigenaar>antwoord` | 600 |  |
| 2700 | travel | `eigenaar>antwoord` | 1300 | 1× request |
| 4080 | state | `assistent` | 0 | ok |
| 4080 | state | `antwoord` | 0 | ok |
| 4080 | state | `eigenaar` | 0 | ok |
| 4080 | state | `bronnen` | 0 | waiting |
| 4980 | highlight | `eigenaar` | 260 | uit |

**Tekstalternatief:** Stap 3: per vraag één antwoord. Een antwoord reist van Assistent naar Eén antwoord. Een vraag reist van Eigenaar naar Eén antwoord. Assistent wordt gelukt. Eén antwoord wordt gelukt. Eigenaar wordt gelukt.

### 4. Stap 4: eigenaar, controledatum, bron, grens

**Soort:** Techniek · **duur tijdlijn:** 4880 ms · **wat verandert:** Grens, Eén antwoord → Kennisbank, Eigenaar · Kennisbank, Grens · Kennisbank

**Uitleg**

Eigenaar: een naam. Controledatum: vandaag, met een termijn ernaast: maandelijks voor prijzen en levertijden, per kwartaal voor beleid, per half jaar voor uitleg over het product. Bron: waar het antwoord op gebaseerd is.
Grens: wat een systeem hier niet mag doen. Dit is het veld dat mensen overslaan. Voor 'factuur klopt niet': geen bedrag bevestigen of corrigeren, doorverwijzen. Voor de vragen van je nooit-lijst is de grens het hele antwoord.

> **Het veld eigenaar.** De verleiding is groot om overal 'kantoor' of 'team' in te vullen. Dan is niemand eigenaar. Een kennisbank zonder namen is over drie maanden een kennisbank zonder waarheid.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `grens` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb, assistent, bronnen, grens |
| 308 | highlight | `grens` | 260 | aan |
| 308 | draw | `antwoord>kb` | 596 |  |
| 904 | travel | `antwoord>kb` | 1300 | 1× data |
| 2284 | draw | `eigenaar>kb` | 600 |  |
| 3004 | draw | `grens>kb` | 596 |  |
| 3720 | state | `kb` | 0 | ok |
| 3720 | state | `grens` | 0 | ok |
| 3720 | state | `assistent` | 0 | idle |
| 4620 | highlight | `grens` | 260 | uit |

**Tekstalternatief:** Stap 4: eigenaar, controledatum, bron, grens. Verschijnt: Grens. Een pakketje data reist van Eén antwoord naar Kennisbank. Eigenaar hoort bij Kennisbank. Grens hoort bij Kennisbank. Kennisbank wordt gelukt. Grens wordt gelukt. Assistent wordt rustig.

### 5. Stap 5: test met de varianten

**Soort:** Techniek · **duur tijdlijn:** 2240 ms · **wat verandert:** Twintig vragen → Eén antwoord

**Uitleg**

Pak de vraagvarianten uit stap 1. Lees per variant het antwoord en vraag je af: beantwoordt dit ook deze formulering? 'Is mijn pakket al verstuurd' vraagt om een status, 'wanneer krijg ik mijn spullen' om een datum. Dekt het antwoord beide, dan is het goed; zo niet, dan voeg je een zin toe. De goedkoopste test die je ooit op een kennisbank zult doen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb, assistent, bronnen, grens |
| 120 | draw | `vragen>antwoord` | 600 |  |
| 720 | travel | `vragen>antwoord` | 1300 | 2× request |
| 2240 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Stap 5: test met de varianten. Een vraag reist van Twintig vragen naar Eén antwoord. Eén antwoord wordt gelukt.

### 6. Mira: twaalf mails, één beslissing

**Soort:** Voorbeeld · **duur tijdlijn:** 5540 ms · **wat verandert:** Wat er al staat → Assistent, Assistent → Eén antwoord, Eigenaar → Eén antwoord, Grens · Kennisbank

**Uitleg**

Mira's twintig vragen gaan bijna allemaal over hetzelfde: wat kost een traject, hoe lang duurt het, werkt het ook online, wat als ik na twee gesprekken wil stoppen. Haar bronnen waren twaalf mails waarin ze dit net iets anders had uitgelegd.

> **De tegenstrijdigheid die de prompt vond.** In drie mails stond dat stoppen na het tweede gesprek kosteloos kon, in twee mails dat het eerste gesprek gratis was en daarna niet meer. Mira koos, schreef het op, en zette als grens bij alle tariefvragen: geen korting of maatwerkafspraak via een systeem, dat bespreekt zij zelf.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb, assistent, bronnen, grens |
| 120 | highlight | `eigenaar` | 260 | aan |
| 120 | travel | `bronnen>assistent` | 1300 | 1× data |
| 1500 | travel | `assistent>antwoord` | 1300 | 1× response |
| 2880 | travel | `eigenaar>antwoord` | 1300 | 1× request |
| 4380 | state | `bronnen` | 0 | warn |
| 4380 | state | `eigenaar` | 0 | ok |
| 4380 | state | `grens` | 0 | ok |
| 4380 | state | `kb` | 0 | ok |
| 5280 | highlight | `eigenaar` | 260 | uit |

**Tekstalternatief:** Mira: twaalf mails, één beslissing. Een pakketje data reist van Wat er al staat naar Assistent. Een antwoord reist van Assistent naar Eén antwoord. Een vraag reist van Eigenaar naar Eén antwoord. Grens hoort bij Kennisbank. Wat er al staat wordt een waarschuwing. Eigenaar wordt gelukt. Grens wordt gelukt. Kennisbank wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De website zegt iets anders over de retourtermijn dan de voorwaarden. Wat komt er in de kennisbank?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb, assistent, bronnen, grens |

**Keuze:** Twee bronnen spreken elkaar tegen. Wat schrijf je op?

- **Wat het beleid ís, beslist met de eigenaar erbij** ✓ — Elke tegenstrijdigheid tussen bestaande bronnen wordt beslist, niet omzeild. Zoek de eigenaar erbij als je het niet zelf mag beslissen. *(speelt 7 gebeurtenissen)*
- **Beide: 'meestal dertig dagen, soms anders'** ✗ — Een kennisbank met 'meestal dertig dagen' is geen kennisbank. Per vraag één antwoord zonder 'meestal' of 'in principe'. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Twintig vragen, Eén antwoord, Eigenaar, Kennisbank, Assistent, Wat er al staat, Grens.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Twintig vragen → Assistent, Wat er al staat → Assistent, Assistent → Eén antwoord, Eigenaar → Eén antwoord, Eén antwoord → Kennisbank, Eigenaar · Kennisbank, Grens · Kennisbank, Twintig vragen → Eén antwoord

**Uitleg**

Twintig vragen, één antwoord per vraag, beslist en niet omzeild. AI helpt tegenstrijdigheden vinden en een eerste versie opstellen; jij keurt goed. Eigenaar is een naam, controledatum is van vandaag, de grens staat erbij. Test met vraagvarianten voordat je een systeem laat testen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vragen, antwoord, eigenaar, kb, assistent, bronnen, grens |
| 120 | travel | `vragen>assistent` | 1300 | 1× request |
| 380 | travel | `bronnen>assistent` | 1300 | 1× request |
| 640 | travel | `assistent>antwoord` | 1300 | 1× request |
| 900 | travel | `eigenaar>antwoord` | 1300 | 1× request |
| 1160 | travel | `antwoord>kb` | 1300 | 1× request |
| 1420 | travel | `vragen>antwoord` | 1300 | 1× request |
| 1680 | state | `vragen` | 0 | ok |
| 1680 | state | `antwoord` | 0 | ok |
| 1680 | state | `eigenaar` | 0 | ok |
| 1680 | state | `kb` | 0 | ok |
| 1680 | state | `grens` | 0 | ok |
| 1680 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Twintig vragen naar Assistent. Een vraag reist van Wat er al staat naar Assistent. Een vraag reist van Assistent naar Eén antwoord. Een vraag reist van Eigenaar naar Eén antwoord. Een vraag reist van Eén antwoord naar Kennisbank. Eigenaar hoort bij Kennisbank. Grens hoort bij Kennisbank. Een vraag reist van Twintig vragen naar Eén antwoord. Twintig vragen wordt gelukt. Eén antwoord wordt gelukt. Eigenaar wordt gelukt. Kennisbank wordt gelukt. Grens wordt gelukt. Assistent wordt rustig.
