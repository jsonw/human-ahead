# Storyboard — Script, storyboard, stem

Scène `script-storyboard-stem` · versie 1 · les: ai-content/scripts-storyboards-en-stem · AI Content Engine · module "Video en audio"

Gegenereerd uit `src/content/scenes/script-storyboard-stem.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie lagen van een korte video en in welke volgorde je ze maakt.
- Waar AI de meeste tijd scheelt en waar jij zelf voor de camera moet.
- Hoe een kernstuk een script wordt dat klinkt als spreken, niet als voorlezen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kernstuk` | Artikel | Kernstuk | artikel of lange opname | (-8.16, 2.14) | — |
| `model` | AI-assistent | AI-assistent |  | (-4.72, -1.29) | — |
| `script` | Document | Script | spreektaal, één inzicht | (-1.29, -4.72) | — |
| `storyboard` | Canvas | Storyboard | wat je ziet, per zin | (2.14, -8.16) | — |
| `jij` | Ondernemer | Jij | voor de camera | (6.44, -0.42) | — |
| `opname` | Video | Opname | telefoon, daglicht, drie takes | (3.01, 3.01) | — |
| `avatar` | Waarschuwing | Gegenereerde jij |  | (-0.42, 6.44) | — |

## Verbindingen

`kernstuk` → `model` · `model` → `script` · `script` → `jij` · `script` → `model` · `model` → `storyboard` · `storyboard` → `jij` · `jij` → `opname` · `model` → `avatar`

## Stappen

### 1. Drie lagen, in deze volgorde

**Soort:** Idee · **duur tijdlijn:** 3603 ms · **wat verandert:** Kernstuk, AI-assistent, Script, Storyboard, Kernstuk → AI-assistent

**Uitleg**

Script is wat je zegt, storyboard is wat je ziet, stem is wie het zegt. De reden dat ondernemers wachten met video is zelden de camera; het is het lege scherm ervoor. Dat deel kan AI, mits je het de juiste bron geeft: één inzicht uit je kernstuk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kernstuk` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 180 | enter | `script` | 560 | van below |
| 270 | enter | `storyboard` | 560 | van below |
| 0 | focus | `camera` | 900 | op kernstuk, model, script, storyboard |
| 578 | draw | `kernstuk>model` | 571 |  |
| 1149 | travel | `kernstuk>model` | 2454 | 1× data |

**Tekstalternatief:** Drie lagen, in deze volgorde. Verschijnt: Kernstuk, AI-assistent, Script, Storyboard. Een pakketje data reist van Kernstuk naar AI-assistent.

### 2. Script: één inzicht, conclusie vooraan

**Soort:** Techniek · **duur tijdlijn:** 8470 ms · **wat verandert:** Jij, AI-assistent → Script, Script → Jij

**Uitleg**

Geen artikel dat je voorleest, maar wat je zou zeggen als een klant het aan de keukentafel vroeg. Maximaal 200 woorden voor anderhalve minuut, korte zinnen, geen inleiding. Een artikel van 1.000 woorden wordt geen video van zeven minuten, maar drie video's van anderhalve minuut. Lees het hardop en streep wat je nooit zo zou zeggen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 0 | focus | `camera` | 900 | op kernstuk, model, script, storyboard, jij |
| 308 | draw | `model>script` | 571 |  |
| 879 | travel | `model>script` | 2450 | 1× response |
| 3409 | draw | `script>jij` | 685 |  |
| 4094 | travel | `script>jij` | 4296 | 1× response |
| 8470 | state | `script` | 0 | ok |

**Tekstalternatief:** Script: één inzicht, conclusie vooraan. Verschijnt: Jij. Een antwoord reist van AI-assistent naar Script. Een antwoord reist van Script naar Jij. Script wordt gelukt.

### 3. Storyboard: per zin wat de kijker ziet

**Soort:** Techniek · **duur tijdlijn:** 8927 ms · **wat verandert:** Script → AI-assistent, AI-assistent → Storyboard

**Uitleg**

Jouw gezicht, een foto van het project, een getal op het scherm, je handen bij een installatie. Alleen wat je echt hebt. Het storyboard voorkomt zes minuten pratend hoofd en is je boodschappenlijst voor de opname.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kernstuk, model, script, storyboard, jij |
| 120 | draw | `script>model` | 571 |  |
| 691 | travel | `script>model` | 2450 | 1× data |
| 3221 | draw | `model>storyboard` | 722 |  |
| 3943 | travel | `model>storyboard` | 4904 | 1× response |
| 8927 | state | `storyboard` | 0 | ok |

**Tekstalternatief:** Storyboard: per zin wat de kijker ziet. Een pakketje data reist van Script naar AI-assistent. Een antwoord reist van AI-assistent naar Storyboard. Storyboard wordt gelukt.

### 4. Stem en opname: van jou

**Soort:** Techniek · **duur tijdlijn:** 8474 ms · **wat verandert:** Opname, Storyboard → Jij, Jij → Opname

**Uitleg**

Bij een klein bedrijf is vertrouwen bijna altijd het punt, en vertrouwen komt van een echt gezicht en een echte stem. Telefoon, daglicht, script naast de lens, drie takes, kies de beste. Perfectie is hier een nadeel. Een synthetische stem alleen als het je eigen stem is, met toestemming vastgelegd en vermeld.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `opname` | 560 | van below |
| 0 | focus | `camera` | 900 | op kernstuk, model, script, storyboard, jij, opname |
| 308 | draw | `storyboard>jij` | 685 |  |
| 993 | travel | `storyboard>jij` | 4300 | 1× data |
| 5373 | draw | `jij>opname` | 571 |  |
| 5944 | travel | `jij>opname` | 2450 | 1× data |
| 8474 | state | `opname` | 0 | ok |
| 8474 | state | `jij` | 0 | ok |

**Tekstalternatief:** Stem en opname: van jou. Verschijnt: Opname. Een pakketje data reist van Storyboard naar Jij. Een pakketje data reist van Jij naar Opname. Opname wordt gelukt. Jij wordt gelukt.

### 5. Geen gegenereerde versie van jou

**Soort:** Probleem · **duur tijdlijn:** 5369 ms · **wat verandert:** Gegenereerde jij, AI-assistent → Gegenereerde jij

**Uitleg**

Een avatar of volledig gegenereerde video is technisch mogelijk en haalt precies weg wat de kijker zoekt: of hij jou vertrouwt. Gebruik AI voor script, storyboard, ondertitels en knippen. Een iets onhandige echte opname wint het van een gladde gegenereerde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `avatar` | 560 | van below |
| 0 | focus | `camera` | 900 | op kernstuk, model, script, storyboard, jij, opname, avatar |
| 308 | draw | `model>avatar` | 685 |  |
| 993 | travel | `model>avatar` | 4296 | 1× error |
| 5369 | state | `avatar` | 0 | error |

**Tekstalternatief:** Geen gegenereerde versie van jou. Verschijnt: Gegenereerde jij. Een fout reist van AI-assistent naar Gegenereerde jij. Gegenereerde jij wordt een fout.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt een artikel van 1.000 woorden met drie inzichten. Wat wordt het?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kernstuk, model, script, storyboard, jij, opname, avatar |

**Keuze:** Hoeveel video's?

- **Drie video's van anderhalve minuut, elk over één inzicht** ✓ — Eén idee per video, conclusie in de eerste zin. Een artikel bevat er meerdere en wordt dus meerdere korte video's. *(speelt 3 gebeurtenissen)*
- **Eén video van zeven minuten met het hele artikel** ✗ — Dat klinkt als een nieuwslezer die je tekst voorleest; kijkers haken af bij de tweede zin. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Kernstuk, AI-assistent, Script, Storyboard, Jij, Opname, Gegenereerde jij.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6236 ms · **wat verandert:** Kernstuk → AI-assistent, AI-assistent → Script, Script → Jij, Script → AI-assistent, AI-assistent → Storyboard, Storyboard → Jij, Jij → Opname, AI-assistent → Gegenereerde jij

**Uitleg**

Script, storyboard, stem, in die volgorde. Eén inzicht per video, conclusie vooraan, hardop lezen als redactieronde. AI doet script, storyboard, knippen en ondertitels. Jij doet de opname.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kernstuk, model, script, storyboard, jij, opname, avatar |
| 120 | travel | `kernstuk>model` | 2454 | 1× request |
| 380 | travel | `model>script` | 2450 | 1× request |
| 640 | travel | `script>jij` | 4296 | 1× request |
| 900 | travel | `script>model` | 2450 | 1× request |
| 1160 | travel | `model>storyboard` | 4904 | 1× request |
| 1420 | travel | `storyboard>jij` | 4300 | 1× request |
| 1680 | travel | `jij>opname` | 2450 | 1× request |
| 1940 | travel | `model>avatar` | 4296 | 1× request |
| 2200 | state | `opname` | 0 | ok |
| 2200 | state | `avatar` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Kernstuk naar AI-assistent. Een vraag reist van AI-assistent naar Script. Een vraag reist van Script naar Jij. Een vraag reist van Script naar AI-assistent. Een vraag reist van AI-assistent naar Storyboard. Een vraag reist van Storyboard naar Jij. Een vraag reist van Jij naar Opname. Een vraag reist van AI-assistent naar Gegenereerde jij. Opname wordt gelukt.
