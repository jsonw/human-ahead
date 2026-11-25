# Storyboard — Merkconsistentie in beeld

Scène `merkconsistentie-in-beeld` · versie 1 · les: ai-content/merkconsistentie-in-beeld · AI Content Engine · module "Beeld"

Gegenereerd uit `src/content/scenes/merkconsistentie-in-beeld.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een beeldstijlgids van vijf regels (kleur, licht, compositie, onderwerp, nooit), elk één zin die iets uitsluit.
- Een vaste briefingkop waarin per beeld alleen onderwerp en compositie wisselen.
- De lijntest: een buitenstaander mag de gegenereerde beelden niet zomaar kunnen aanwijzen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `referenties` | Beeld | Referenties | tien goede, vijf foute | (-10.78, 2.82) | — |
| `regels` | Palet | Beeldstijlgids | Van Dijk: gedempt, koel | (-6.24, -1.71) | — |
| `kop` | Prompt | Vaste briefingkop | alleen het beeld wisselt | (-1.71, -6.24) | — |
| `generator` | Taalmodel | Beeldgenerator | maximaal drie rondes | (2.82, -10.78) | — |
| `beelden` | Canvas | Drie beelden | kopbeeld, quote, nieuwsbrief | (6.24, 1.71) | — |
| `lijntest` | Test | Lijntest | wie wijst ze aan? | (1.71, 6.24) | — |

## Verbindingen

`generator` → `beelden` · `referenties` → `regels` · `regels` → `kop` · `kop` → `generator` · `beelden` → `lijntest` · `referenties` → `lijntest` · `lijntest` → `regels`

## Stappen

### 1. Tien beelden die bij elkaar horen

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** Beeldgenerator, Drie beelden, Beeldgenerator → Drie beelden

**Uitleg**

Eén goed beeld is geen probleem. Tien beelden die bij elkaar horen wel. Zonder vaste regels krijgt elk beeld een ander licht, een andere kleur en een andere sfeer, en ziet je feed eruit als een moodboard van tien verschillende bedrijven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `generator` | 560 | van below |
| 90 | enter | `beelden` | 560 | van below |
| 0 | focus | `camera` | 900 | op generator, beelden |
| 398 | draw | `generator>beelden` | 600 |  |
| 998 | travel | `generator>beelden` | 1300 | 1× response |
| 2378 | state | `beelden` | 0 | warn |

**Tekstalternatief:** Tien beelden die bij elkaar horen. Verschijnt: Beeldgenerator, Drie beelden. Een antwoord reist van Beeldgenerator naar Drie beelden. Drie beelden wordt een waarschuwing.

### 2. Stap 1: verzamel wat je al hebt

**Soort:** Techniek · **duur tijdlijn:** 1468 ms · **wat verandert:** Referenties

**Uitleg**

Zoek tien beelden die nu al bij je merk horen en die je goed vindt, en zet ze in één raster. Zoek ook vijf die je hebt gebruikt maar eigenlijk niet bij je vindt passen.
Wat hebben de tien goede gemeen? Daglicht of kunstlicht, veel of weinig kleur, mensen of geen mensen, dichtbij of overzicht. En wat maakt dat de vijf foute niet passen? Meestal is dat de snelste weg naar je "nooit"-regel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `referenties` | 560 | van below |
| 0 | focus | `camera` | 900 | op generator, beelden, referenties |
| 308 | highlight | `referenties` | 260 | aan |
| 308 | state | `referenties` | 0 | ok |
| 308 | state | `beelden` | 0 | idle |
| 1208 | highlight | `referenties` | 260 | uit |

**Tekstalternatief:** Stap 1: verzamel wat je al hebt. Verschijnt: Referenties. Referenties wordt gelukt. Drie beelden wordt rustig.

### 3. Stap 2: vijf regels die iets uitsluiten

**Soort:** Techniek · **duur tijdlijn:** 2216 ms · **wat verandert:** Beeldstijlgids, Referenties → Beeldstijlgids

**Uitleg**

Eén regel per onderdeel, elk één zin: kleur, licht, compositie, onderwerp en nooit. Bijvoorbeeld: "Daglicht, bij voorkeur bewolkt of vroege ochtend. Geen gouden avondgloed, geen flits."
Test elke regel tegen je tien goede beelden. Als drie van de tien de regel breken, is de regel niet van jou; pas hem aan of kies andere referentiebeelden.

> **"Warm en professioneel" is geen regel.** Elke regel moet iets uitsluiten dat je anders wél zou krijgen. Een goede test: kun je van een willekeurig beeld in tien seconden zeggen of het de regel haalt? Zo niet, dan is de regel te vaag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regels` | 560 | van below |
| 0 | focus | `camera` | 900 | op generator, beelden, referenties, regels |
| 308 | draw | `referenties>regels` | 528 |  |
| 836 | travel | `referenties>regels` | 1300 | 1× data |
| 2216 | state | `regels` | 0 | ok |

**Tekstalternatief:** Stap 2: vijf regels die iets uitsluiten. Verschijnt: Beeldstijlgids. Een pakketje data reist van Referenties naar Beeldstijlgids. Beeldstijlgids wordt gelukt.

### 4. Stap 3 en 4: vaste kop, drie doelen

**Soort:** Techniek · **duur tijdlijn:** 5784 ms · **wat verandert:** Vaste briefingkop, Beeldstijlgids → Vaste briefingkop, Vaste briefingkop → Beeldgenerator, Beeldgenerator → Drie beelden

**Uitleg**

De vijf regels worden de vaste tekst die je bovenaan elke beeldbriefing plakt. Daaronder komt per beeld alleen nog wat wisselt: onderwerp en compositie voor dit specifieke beeld.
Kies drie toepassingen: een kopbeeld bij een artikel, een achtergrond voor een quote-post en een beeld voor de nieuwsbrief. Drie doelen, één stijl. Per beeld twee tot drie varianten, dan één onderdeel aanpassen, maximaal drie rondes. Vergelijk met je vorige goedgekeurde beeld; dat is strenger.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kop` | 560 | van below |
| 0 | focus | `camera` | 900 | op generator, beelden, referenties, regels, kop |
| 308 | draw | `regels>kop` | 528 |  |
| 836 | travel | `regels>kop` | 1300 | 1× data |
| 2216 | draw | `kop>generator` | 528 |  |
| 2744 | travel | `kop>generator` | 1300 | 1× request |
| 4124 | travel | `generator>beelden` | 1300 | 3× response |
| 5784 | state | `kop` | 0 | ok |
| 5784 | state | `beelden` | 0 | ok |

**Tekstalternatief:** Stap 3 en 4: vaste kop, drie doelen. Verschijnt: Vaste briefingkop. Een pakketje data reist van Beeldstijlgids naar Vaste briefingkop. Een vraag reist van Vaste briefingkop naar Beeldgenerator. Een antwoord reist van Beeldgenerator naar Drie beelden. Vaste briefingkop wordt gelukt. Drie beelden wordt gelukt.

### 5. Stap 5: de lijntest

**Soort:** Techniek · **duur tijdlijn:** 7336 ms · **wat verandert:** Lijntest, Drie beelden → Lijntest, Referenties → Lijntest, Lijntest → Beeldstijlgids

**Uitleg**

Zet de drie gegenereerde beelden in het raster tussen je tien echte beelden. Laat iemand die je merk niet kent aanwijzen welke drie gegenereerd zijn. Lukt dat meteen, dan breken ze een regel die je nog niet hebt opgeschreven. Zoek die regel, voeg hem toe. Vijf regels mogen er zes worden; zeven is te veel om te onthouden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `lijntest` | 560 | van below |
| 0 | focus | `camera` | 900 | op generator, beelden, referenties, regels, kop, lijntest |
| 308 | highlight | `lijntest` | 260 | aan |
| 308 | draw | `beelden>lijntest` | 528 |  |
| 836 | travel | `beelden>lijntest` | 1300 | 1× data |
| 2216 | draw | `referenties>lijntest` | 600 |  |
| 2816 | travel | `referenties>lijntest` | 1300 | 1× data |
| 4196 | draw | `lijntest>regels` | 600 |  |
| 4796 | travel | `lijntest>regels` | 1300 | 1× data |
| 6176 | state | `lijntest` | 0 | ok |
| 7076 | highlight | `lijntest` | 260 | uit |

**Tekstalternatief:** Stap 5: de lijntest. Verschijnt: Lijntest. Een pakketje data reist van Drie beelden naar Lijntest. Een pakketje data reist van Referenties naar Lijntest. Een pakketje data reist van Lijntest naar Beeldstijlgids. Lijntest wordt gelukt.

### 6. Van Dijk: geen glanzend product meer

**Soort:** Voorbeeld · **duur tijdlijn:** 4040 ms · **wat verandert:** Referenties → Lijntest, Drie beelden → Lijntest

**Uitleg**

Van Dijk gebruikte beeld uit de catalogus van de fabrikant: glanzende warmtepompen tegen een witte muur. De stijlgids werd: kleur gedempt en koel, licht bewolkt daglicht of een werklamp, dichtbij op handen en materiaal, een installatie halverwege het werk, nooit een glanzend product op een witte achtergrond en nooit een gegenereerd gezicht.
Drie gegenereerde beelden voor artikelkoppen passen nu naast de eigen telefoonfoto's van de monteurs. De echte foto's blijven het bewijs.

> **Echte foto's volgen dezelfde regels.** Geef de stijlgids aan wie bij jullie foto's maakt met de telefoon: dezelfde vijf regels, dezelfde lijntest. Dan hoort alles bij elkaar, en zie je het verschil tussen echt en gegenereerd alleen nog aan wat erop staat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op generator, beelden, referenties, regels, kop, lijntest |
| 120 | highlight | `regels` | 260 | aan |
| 120 | travel | `referenties>lijntest` | 1300 | 1× data |
| 1500 | travel | `beelden>lijntest` | 1300 | 1× data |
| 2880 | state | `regels` | 0 | ok |
| 2880 | state | `beelden` | 0 | ok |
| 2880 | state | `lijntest` | 0 | ok |
| 3780 | highlight | `regels` | 260 | uit |

**Tekstalternatief:** Van Dijk: geen glanzend product meer. Een pakketje data reist van Referenties naar Lijntest. Een pakketje data reist van Drie beelden naar Lijntest. Beeldstijlgids wordt gelukt. Drie beelden wordt gelukt. Lijntest wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een buitenstaander wijst de drie gegenereerde beelden meteen aan in het raster. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op generator, beelden, referenties, regels, kop, lijntest |

**Keuze:** De lijntest faalt. Wat nu?

- **De regel zoeken die ze breken en hem toevoegen aan de stijlgids** ✓ — Lukt het aanwijzen meteen, dan breken ze een regel die je nog niet hebt opgeschreven. Vijf regels mogen er zes worden; zeven is te veel om te onthouden. *(speelt 5 gebeurtenissen)*
- **Meer varianten genereren tot er een niet meer opvalt** ✗ — Lukt het aanwijzen meteen, dan breken ze een regel die je nog niet hebt opgeschreven. Meer varianten vinden die regel niet; per beeld maximaal drie rondes. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Beeldgenerator, Drie beelden, Referenties, Beeldstijlgids, Vaste briefingkop, Lijntest.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Beeldgenerator → Drie beelden, Referenties → Beeldstijlgids, Beeldstijlgids → Vaste briefingkop, Vaste briefingkop → Beeldgenerator, Drie beelden → Lijntest, Referenties → Lijntest, Lijntest → Beeldstijlgids

**Uitleg**

Consistentie komt uit vijf regels die iets uitsluiten: kleur, licht, compositie, onderwerp, nooit. Leid de regels af uit beelden die je al goed vindt, en test ze ertegen. De regels worden een vaste briefingkop; per beeld wisselt alleen onderwerp en compositie. De lijntest: een buitenstaander mag de gegenereerde beelden niet zomaar kunnen aanwijzen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op generator, beelden, referenties, regels, kop, lijntest |
| 120 | travel | `generator>beelden` | 1300 | 1× request |
| 380 | travel | `referenties>regels` | 1300 | 1× request |
| 640 | travel | `regels>kop` | 1300 | 1× request |
| 900 | travel | `kop>generator` | 1300 | 1× request |
| 1160 | travel | `beelden>lijntest` | 1300 | 1× request |
| 1420 | travel | `referenties>lijntest` | 1300 | 1× request |
| 1680 | travel | `lijntest>regels` | 1300 | 1× request |
| 1940 | state | `referenties` | 0 | ok |
| 1940 | state | `regels` | 0 | ok |
| 1940 | state | `kop` | 0 | ok |
| 1940 | state | `generator` | 0 | idle |
| 1940 | state | `beelden` | 0 | ok |
| 1940 | state | `lijntest` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Beeldgenerator naar Drie beelden. Een vraag reist van Referenties naar Beeldstijlgids. Een vraag reist van Beeldstijlgids naar Vaste briefingkop. Een vraag reist van Vaste briefingkop naar Beeldgenerator. Een vraag reist van Drie beelden naar Lijntest. Een vraag reist van Referenties naar Lijntest. Een vraag reist van Lijntest naar Beeldstijlgids. Referenties wordt gelukt. Beeldstijlgids wordt gelukt. Vaste briefingkop wordt gelukt. Beeldgenerator wordt rustig. Drie beelden wordt gelukt. Lijntest wordt gelukt.
