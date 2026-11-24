# Storyboard — Tijd, omzet, vermeden kosten, kwaliteit, risico

Scène `roi-vijf-bronnen` · versie 1 · les: ai-operating-system/tijd-omzet-vermeden-kosten-kwaliteit-risico · AI Operating System voor je bedrijf · module "ROI"

Gegenereerd uit `src/content/scenes/roi-vijf-bronnen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf soorten opbrengst van AI en hoe je elk meet.
- Waarom tijdwinst alleen geen waarde is, en wat je ervan maakt.
- Wat er aan de kostenkant hoort, inclusief de post die iedereen vergeet.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `nulmeting` | Rapport | Nulmeting | een representatieve week | (-7.28, 1.91) | — |
| `tijd` | Geheugen | Tijd | pas waarde met een bestemming | (-4.22, -1.16) | — |
| `omzet` | CRM | Omzet | het getal dat je al bijhoudt | (-1.16, -4.22) | — |
| `vermeden` | Archiefdoos | Vermeden kosten | aanname of feit | (1.91, -7.28) | — |
| `kwaliteit` | Goedkeuring | Kwaliteit | tel correcties, vóór en ná | (5.75, -0.37) | — |
| `risico` | Kluis | Risico | in woorden, niet in euro's | (2.69, 2.69) | — |
| `kosten` | Spreadsheet | Kostenkant | zes posten | (-0.37, 5.75) | — |

## Verbindingen

`nulmeting` → `tijd` · `tijd` → `omzet` · `tijd` → `vermeden`

## Stappen

### 1. Een claim die niemand kan controleren

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Tijd

**Uitleg**

'Het scheelt elke medewerker een uur per dag.' Geen nulmeting, geen meting erna, en niemand weet wat er met dat uur is gebeurd. Een directie knikt en gelooft het niet; een bank al helemaal niet. Dit raamwerk onderbouwt wat AI oplevert in cijfers die standhouden, en zegt eerlijk wanneer het niet loont.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tijd` | 560 | van below |
| 0 | focus | `camera` | 900 | op tijd |
| 308 | state | `tijd` | 0 | warn |

**Tekstalternatief:** Een claim die niemand kan controleren. Verschijnt: Tijd. Tijd wordt een waarschuwing.

### 2. Tijd: pas waarde met een bestemming

**Soort:** Techniek · **duur tijdlijn:** 3132 ms · **wat verandert:** Nulmeting, Nulmeting → Tijd

**Uitleg**

Nulmeting vooraf, meting erna op dezelfde manier, maal frequentie, min de controletijd. Dan de vraag: waar is het uur heen? Drie extra klantgesprekken per week is omzet; een vacature die niet nodig was is vermeden kosten; minder overwerk is behoud van mensen. Zonder bestemming is tijdwinst een pauze.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nulmeting` | 560 | van below |
| 0 | focus | `camera` | 900 | op tijd, nulmeting |
| 308 | draw | `nulmeting>tijd` | 555 |  |
| 863 | travel | `nulmeting>tijd` | 2189 | 1× data |
| 3132 | state | `nulmeting` | 0 | ok |
| 3132 | state | `tijd` | 0 | ok |

**Tekstalternatief:** Tijd: pas waarde met een bestemming. Verschijnt: Nulmeting. Een pakketje data reist van Nulmeting naar Tijd. Nulmeting wordt gelukt. Tijd wordt gelukt.

### 3. Omzet en vermeden kosten

**Soort:** Techniek · **duur tijdlijn:** 8364 ms · **wat verandert:** Omzet, Vermeden kosten, Tijd → Omzet, Tijd → Vermeden kosten

**Uitleg**

Omzet meet je met het getal dat je toch al bijhoudt: aantal offertes, doorlooptijd, conversie. Omzet heeft meestal meer oorzaken dan AI alleen; schrijf dat op. Vermeden kosten is vaak de grootste en meest onderschatte post: de fte die je niet aannam, het bureau dat je niet inhuurde, de abonnementen die je opzegde. Een aanname markeer je als aanname; een bankafschrift is een feit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `omzet` | 560 | van below |
| 90 | enter | `vermeden` | 560 | van below |
| 0 | focus | `camera` | 900 | op tijd, nulmeting, omzet, vermeden |
| 398 | draw | `tijd>omzet` | 555 |  |
| 953 | travel | `tijd>omzet` | 2186 | 1× data |
| 3219 | draw | `tijd>vermeden` | 690 |  |
| 3909 | travel | `tijd>vermeden` | 4375 | 1× data |
| 8364 | state | `omzet` | 0 | ok |
| 8364 | state | `vermeden` | 0 | ok |

**Tekstalternatief:** Omzet en vermeden kosten. Verschijnt: Omzet, Vermeden kosten. Een pakketje data reist van Tijd naar Omzet. Een pakketje data reist van Tijd naar Vermeden kosten. Omzet wordt gelukt. Vermeden kosten wordt gelukt.

### 4. Kwaliteit en risico

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Kwaliteit, Risico

**Uitleg**

Kwaliteit: tel correcties achteraf, klantvragen over een onduidelijke offerte, werk dat opnieuw moest. Vóór en ná. Kwaliteit kan ook dalen; schrijf dat eerlijk op. Risico telt bijna niemand mee en is een echte opbrengst: lagere kans op een datalek, aantoonbare geletterdheid, minder kans op een verzonnen cijfer. Niet in euro's; wel concreet beschrijven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kwaliteit` | 560 | van below |
| 90 | enter | `risico` | 560 | van below |
| 0 | focus | `camera` | 900 | op tijd, nulmeting, omzet, vermeden, kwaliteit, risico |
| 398 | state | `kwaliteit` | 0 | ok |
| 398 | state | `risico` | 0 | ok |

**Tekstalternatief:** Kwaliteit en risico. Verschijnt: Kwaliteit, Risico. Kwaliteit wordt gelukt. Risico wordt gelukt.

### 5. De kostenkant, volledig

**Soort:** Techniek · **duur tijdlijn:** 1468 ms · **wat verandert:** Kostenkant

**Uitleg**

Licenties, opzetten, leren, controleren, fouten, beheer. Controletijd is structureel: de leesronde hoort bij elke taak, elke keer, zolang de taak bestaat. Reken elke opbrengst twee keer, conservatief en realistisch, en presenteer beide. Een case die ook conservatief positief is, hoeft niemand te verdedigen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kosten` | 560 | van below |
| 0 | focus | `camera` | 900 | op tijd, nulmeting, omzet, vermeden, kwaliteit, risico, kosten |
| 308 | highlight | `kosten` | 260 | aan |
| 308 | state | `kosten` | 0 | warn |
| 1208 | highlight | `kosten` | 260 | uit |

**Tekstalternatief:** De kostenkant, volledig. Verschijnt: Kostenkant. Kostenkant wordt een waarschuwing.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

'Het scheelt elke medewerker een uur per dag.' Wat ontbreekt aan deze claim?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tijd, nulmeting, omzet, vermeden, kwaliteit, risico, kosten |

**Keuze:** Wat ontbreekt?

- **Een nulmeting, een meting erna, en een bestemming voor dat uur** ✓ — Zonder meting is het een gevoel, zonder bestemming een pauze. Alleen gemeten tijd telt, bij taken die echt zijn veranderd, min controletijd. *(speelt 3 gebeurtenissen)*
- **Een percentage** ✗ — Een percentage dat je niet kunt toewijzen maakt de claim niet sterker. Tijdwinst maal medewerkers maal uurtarief als jaarbesparing is precies de fout. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Tijd, Nulmeting, Omzet, Vermeden kosten, Kwaliteit, Risico, Kostenkant.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5015 ms · **wat verandert:** Nulmeting → Tijd, Tijd → Omzet, Tijd → Vermeden kosten

**Uitleg**

Vijf soorten opbrengst: tijd, omzet, vermeden kosten, kwaliteit, risico. Nooit alleen tijd. Tijdwinst is pas waarde met een bestemming. De kostenkant heeft zes posten; controletijd is structureel. Aannames apart, twee varianten, geen percentages die je niet kunt toewijzen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tijd, nulmeting, omzet, vermeden, kwaliteit, risico, kosten |
| 120 | travel | `nulmeting>tijd` | 2189 | 1× request |
| 380 | travel | `tijd>omzet` | 2186 | 1× request |
| 640 | travel | `tijd>vermeden` | 4375 | 1× request |
| 900 | state | `kosten` | 0 | ok |
| 900 | state | `tijd` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Nulmeting naar Tijd. Een vraag reist van Tijd naar Omzet. Een vraag reist van Tijd naar Vermeden kosten. Kostenkant wordt gelukt. Tijd wordt gelukt.
