# Storyboard — Ontwerp je escalatieregels

Scène `ontwerp-je-escalatieregels` · versie 1 · les: ai-klantcontact/ontwerp-je-escalatieregels · AI voor klantcontact & KCC · module "Escalatie"

Gegenereerd uit `src/content/scenes/ontwerp-je-escalatieregels.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Per trigger vier velden: herkenning, regel, overdracht, klantbericht. Vijf triggers als basis, plus wat jouw bedrijf nodig heeft.
- AI laten helpen met variatie in formuleringen; de beslissing wat escaleert blijft van jou.
- Een klantbericht dat erkent, zegt wat er gebeurt en alleen belooft wat je kunt nakomen.
- Testen met berichten die het kernwoord niet bevatten.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `nooit` | Grens | Nooit-lijst | uit module 1 | (-14.11, -5.15) | — |
| `triggers` | Triage | Triggers | vijf, plus veiligheid | (-9.63, -9.63) | — |
| `herkenning` | Fragmenten | Herkenning | 'gaslucht', 'klaar mee' | (-5.15, -14.11) | — |
| `testset` | Test | Testset | vijftien plus drie gewone | (4.48, -4.48) | — |
| `regel` | Document | Regel | begint met 'Het systeem' | (0, 0) | — |
| `bericht` | Chat | Klantbericht | hoogstens drie zinnen | (-4.48, 4.48) | — |
| `ontvanger` | KCC-medewerker | Ontvanger | storingsdienst, ook 's nachts | (9.63, 9.63) | — |

## Verbindingen

`nooit` → `triggers` · `triggers` → `herkenning` · `herkenning` → `testset` · `triggers` → `regel` · `regel` → `ontvanger` · `regel` → `bericht` · `testset` → `triggers`

## Stappen

### 1. Vijf triggers, vier velden

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Triggers, Herkenning, Regel, Ontvanger, Klantbericht

**Uitleg**

Je weet wanneer een assistent moet overdragen. Nu schrijf je het op, zo precies dat iemand het kan bouwen en een medewerker het kan uitvoeren. Vijf triggers, per trigger vier velden: de herkenning, de regel, de overdracht en het klantbericht. Plus een set testberichten waarmee je de regels controleert.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `triggers` | 560 | van below |
| 90 | enter | `herkenning` | 560 | van below |
| 180 | enter | `regel` | 560 | van below |
| 270 | enter | `ontvanger` | 560 | van below |
| 360 | enter | `bericht` | 560 | van below |
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht |

**Tekstalternatief:** Vijf triggers, vier velden. Verschijnt: Triggers, Herkenning, Regel, Ontvanger, Klantbericht.

### 2. Stap 1 en 2: nooit-lijst en herkenning

**Soort:** Techniek · **duur tijdlijn:** 5070 ms · **wat verandert:** Nooit-lijst, Testset, Nooit-lijst → Triggers, Triggers · Herkenning, Herkenning → Testset

**Uitleg**

Zet elke vraag van je nooit-lijst onder een van de vijf triggers. Past iets nergens onder, dan heb je waarschijnlijk een zesde trigger die specifiek is voor jouw bedrijf. Vijf is de basis, geen maximum.
Schrijf per trigger minstens vijf woorden of patronen in de taal van jouw klanten. Niet 'negatief sentiment' maar 'belachelijk', 'klaar mee', drie uitroeptekens. Laat AI helpen met de variatie, niet met de beslissing; de twintig berichten die het maakt, bewaar je als testset.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nooit` | 560 | van below |
| 90 | enter | `testset` | 560 | van below |
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht, nooit, testset |
| 398 | draw | `nooit>triggers` | 596 |  |
| 994 | travel | `nooit>triggers` | 1300 | 1× data |
| 2374 | draw | `triggers>herkenning` | 596 |  |
| 3090 | draw | `herkenning>testset` | 600 |  |
| 3690 | travel | `herkenning>testset` | 1300 | 1× data |
| 5070 | state | `triggers` | 0 | ok |
| 5070 | state | `herkenning` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: nooit-lijst en herkenning. Verschijnt: Nooit-lijst, Testset. Een pakketje data reist van Nooit-lijst naar Triggers. Triggers hoort bij Herkenning. Een pakketje data reist van Herkenning naar Testset. Triggers wordt gelukt. Herkenning wordt gelukt.

### 3. Stap 3: regel en overdracht

**Soort:** Techniek · **duur tijdlijn:** 3980 ms · **wat verandert:** Triggers · Regel, Regel → Ontvanger

**Uitleg**

De regel: wat doet het systeem? Meestal stopt het met inhoudelijk antwoorden en draagt over. Bij geld mag het het beleid noemen, maar geen uitzondering toezeggen. Schrijf de regel als één zin die begint met 'Het systeem'.
De overdracht: naar wie, via welk kanaal, binnen welke tijd, met wat erbij. Altijd: het volledige gesprek plus een samenvatting van drie regels.

> **Buiten openingstijden.** Schrijf op wat er dan gebeurt. Een klant die om 22:00 een klacht stuurt en 'een collega neemt direct contact op' leest, is om 22:30 nog bozer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht, nooit, testset |
| 120 | highlight | `ontvanger` | 260 | aan |
| 120 | draw | `triggers>regel` | 600 |  |
| 840 | draw | `regel>ontvanger` | 600 |  |
| 1440 | travel | `regel>ontvanger` | 1300 | 1× data |
| 2820 | state | `regel` | 0 | ok |
| 2820 | state | `ontvanger` | 0 | ok |
| 3720 | highlight | `ontvanger` | 260 | uit |

**Tekstalternatief:** Stap 3: regel en overdracht. Triggers hoort bij Regel. Een pakketje data reist van Regel naar Ontvanger. Regel wordt gelukt. Ontvanger wordt gelukt.

### 4. Stap 4: het klantbericht

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Regel → Klantbericht

**Uitleg**

Dit krijgt de klant letterlijk te zien op het moment van overdracht. Per trigger één bericht, hoogstens drie zinnen. Zin één erkent, zonder excuses namens het bedrijf die het systeem niet mag maken. Zin twee zegt wat er nu gebeurt. Zin drie geeft de verwachting: wie, wanneer.

> **Eerlijk en kort.** 'Ik lees dat dit niet de eerste keer is dat je dit meldt. Ik geef je bericht en dit gesprek nu door aan een collega, zodat je het niet opnieuw hoeft uit te leggen. Je hoort vandaag vóór 17:00 van ons; buiten kantoortijden morgen vanaf 8:30.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht, nooit, testset |
| 120 | draw | `regel>bericht` | 596 |  |
| 836 | state | `bericht` | 0 | ok |

**Tekstalternatief:** Stap 4: het klantbericht. Regel leidt naar Klantbericht. Klantbericht wordt gelukt.

### 5. Stap 5: test met vijftien berichten

**Soort:** Techniek · **duur tijdlijn:** 3540 ms · **wat verandert:** Testset → Triggers

**Uitleg**

Kies vijftien berichten uit je testset, verdeeld over de triggers, waarvan minstens vijf zonder het voor de hand liggende kernwoord. Voeg drie gewone vragen toe die níet moeten escaleren. Elke gemiste trigger is een regel die je aanscherpt. Escaleert meer dan één op drie gewone vragen, dan zijn je regels te breed.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht, nooit, testset |
| 120 | highlight | `testset` | 260 | aan |
| 120 | draw | `testset>triggers` | 600 |  |
| 720 | travel | `testset>triggers` | 1300 | 3× request |
| 2380 | state | `testset` | 0 | ok |
| 2380 | state | `triggers` | 0 | busy |
| 3280 | highlight | `testset` | 260 | uit |

**Tekstalternatief:** Stap 5: test met vijftien berichten. Een vraag reist van Testset naar Triggers. Testset wordt gelukt. Triggers wordt bezig.

### 6. Van Dijk: een zesde trigger, veiligheid

**Soort:** Voorbeeld · **duur tijdlijn:** 2900 ms · **wat verandert:** Triggers · Herkenning, Regel → Ontvanger, Regel → Klantbericht

**Uitleg**

Van Dijk voegde een zesde trigger toe: veiligheid. 'Gaslucht', 'rook', 'geen verwarming en het vriest', 'water uit de meterkast'. Regel: het systeem geeft onmiddellijk het storingsnummer en draagt over, geen vragen vooraf. Overdracht: de storingsdienst, telefonisch, altijd, ook 's nachts.

> **Het klantbericht van Van Dijk.** 'Dit klinkt als een situatie die niet kan wachten. Bel direct ons storingsnummer, dag en nacht bereikbaar. Ik stuur je bericht ook door, zodat de monteur weet wat er speelt.' De kantoormedewerker gebruikt dezelfde regels als ze zelf de mail doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht, nooit, testset |
| 120 | highlight | `triggers` | 260 | aan |
| 240 | travel | `regel>ontvanger` | 1300 | 1× data |
| 1740 | state | `triggers` | 0 | ok |
| 1740 | state | `ontvanger` | 0 | ok |
| 1740 | state | `bericht` | 0 | ok |
| 2640 | highlight | `triggers` | 260 | uit |

**Tekstalternatief:** Van Dijk: een zesde trigger, veiligheid. Triggers hoort bij Herkenning. Een pakketje data reist van Regel naar Ontvanger. Regel leidt naar Klantbericht. Triggers wordt gelukt. Ontvanger wordt gelukt. Klantbericht wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Bij één trigger kun je bij 'naar wie' geen naam of rol invullen. Wat betekent dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht, nooit, testset |

**Keuze:** Een regel zonder ontvanger. Wat nu?

- **Een gat in je organisatie: oplossen voordat er iets live gaat** ✓ — Het is geen gat in je tabel maar in je organisatie. Los het op voordat er iets live gaat, ook als het antwoord is: naar de eigenaar, altijd. *(speelt 6 gebeurtenissen)*
- **Laten staan: iemand in het team pakt het wel op** ✗ — Een escalatieregel zonder ontvanger is een klant die in een wachtrij verdwijnt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Triggers, Herkenning, Regel, Ontvanger, Klantbericht, Nooit-lijst, Testset.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Nooit-lijst → Triggers, Triggers · Herkenning, Herkenning → Testset, Triggers · Regel, Regel → Ontvanger, Regel → Klantbericht, Testset → Triggers

**Uitleg**

Per trigger vier velden: herkenning, regel, overdracht, klantbericht. Vijf triggers als basis, plus wat jouw bedrijf nodig heeft. AI helpt met variatie in formuleringen; de beslissing wat escaleert blijft van jou. Een klantbericht erkent, zegt wat er gebeurt en belooft alleen wat je kunt nakomen. Zonder ontvanger is een escalatieregel een wachtrij. Test met berichten die het kernwoord niet bevatten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op triggers, herkenning, regel, ontvanger, bericht, nooit, testset |
| 120 | travel | `nooit>triggers` | 1300 | 1× request |
| 380 | travel | `herkenning>testset` | 1300 | 1× request |
| 640 | travel | `regel>ontvanger` | 1300 | 1× request |
| 900 | travel | `testset>triggers` | 1300 | 1× request |
| 1160 | state | `nooit` | 0 | ok |
| 1160 | state | `triggers` | 0 | ok |
| 1160 | state | `herkenning` | 0 | ok |
| 1160 | state | `regel` | 0 | ok |
| 1160 | state | `ontvanger` | 0 | ok |
| 1160 | state | `bericht` | 0 | ok |
| 1160 | state | `testset` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Nooit-lijst naar Triggers. Triggers hoort bij Herkenning. Een vraag reist van Herkenning naar Testset. Triggers hoort bij Regel. Een vraag reist van Regel naar Ontvanger. Regel leidt naar Klantbericht. Een vraag reist van Testset naar Triggers. Nooit-lijst wordt gelukt. Triggers wordt gelukt. Herkenning wordt gelukt. Regel wordt gelukt. Ontvanger wordt gelukt. Klantbericht wordt gelukt. Testset wordt gelukt.
