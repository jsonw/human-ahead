# Storyboard — Wanneer AI moet overdragen

Scène `wanneer-ai-overdraagt` · versie 1 · les: ai-klantcontact/wanneer-ai-moet-overdragen · AI voor klantcontact & KCC · module "Escalatie"

Gegenereerd uit `src/content/scenes/wanneer-ai-overdraagt.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De ene regel die boven alles staat, en de vijf triggers daaronder.
- Hoe je elke trigger herkent in de woorden van een klant.
- De vier eisen aan een overdracht, en waarom een slechte erger is dan geen bot.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klantvraag | Klantbericht |  | (-5.15, 0.34) | — |
| `detectie` | Triage | Triggerdetectie | vóór het antwoord | (-2.41, -2.41) | — |
| `bot` | AI-assistent | Assistent | stopt met antwoorden | (0.34, -5.15) | — |
| `bericht` | Chat | Bericht aan klant | eerlijk over de verwachting | (5.15, -0.34) | — |
| `wachtrij` | Wachtrij | Wachtrij | gesprek plus samenvatting | (2.41, 2.41) | — |
| `mens` | KCC-medewerker | Medewerker | leest, neemt over | (-0.34, 5.15) | — |

## Verbindingen

`klant` → `bot` · `klant` → `detectie` · `detectie` → `bot` · `bot` → `bericht` · `bericht` → `klant` · `bot` → `wachtrij` · `wachtrij` → `mens` · `mens` → `klant`

## Stappen

### 1. Eén regel boven alles

**Soort:** Idee · **duur tijdlijn:** 5071 ms · **wat verandert:** Klantbericht, Assistent, Medewerker, Klantbericht → Assistent

**Uitleg**

Vraagt de klant om een mens, dan krijgt hij een mens. Geen 'kan ik eerst proberen te helpen', geen tweede poging, geen menu. Een harde stop. Escalatie is geen noodrem die je achteraf monteert; het is het eerste wat je ontwerpt, nog vóór het eerste antwoord.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `bot` | 560 | van below |
| 180 | enter | `mens` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, mens |
| 488 | draw | `klant>bot` | 662 |  |
| 1150 | travel | `klant>bot` | 3921 | 1× request |

**Tekstalternatief:** Eén regel boven alles. Verschijnt: Klantbericht, Assistent, Medewerker. Een vraag reist van Klantbericht naar Assistent.

### 2. Vijf triggers

**Soort:** Techniek · **duur tijdlijn:** 2890 ms · **wat verandert:** Triggerdetectie, Klantbericht → Triggerdetectie

**Uitleg**

Klacht of herhaling: 'nogmaals', 'al eerder gemeld'. Hoge emotie: hoofdletters, 'ik ben er klaar mee'. Gevoelige situatie: ziekte, overlijden, geldzorgen. Geld en toezeggingen: terugstorten, korting, opzeggen. Onduidelijkheid: geen bron, of 'aansprakelijk', 'advocaat'. Elke trigger is op zichzelf genoeg; twee tegelijk betekent nu. Twijfel? Escaleren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `detectie` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, mens, detectie |
| 308 | draw | `klant>detectie` | 541 |  |
| 849 | travel | `klant>detectie` | 1961 | 1× data |
| 2890 | state | `detectie` | 0 | busy |

**Tekstalternatief:** Vijf triggers. Verschijnt: Triggerdetectie. Een pakketje data reist van Klantbericht naar Triggerdetectie. Triggerdetectie wordt bezig.

### 3. Trigger herkend: de bot stopt

**Soort:** Techniek · **duur tijdlijn:** 11701 ms · **wat verandert:** Bericht aan klant, Triggerdetectie → Assistent, Assistent → Bericht aan klant, Bericht aan klant → Klantbericht

**Uitleg**

Zodra de trigger afgaat, stopt de bot met inhoudelijk antwoorden. Eén zin die erkent, één zin die zegt wat er nu gebeurt. 'Een collega reageert vandaag vóór 17:00' is informatie; 'zo snel mogelijk' niet. Bij een boze klant geen begrip simuleren en geen tegemoetkoming aanbieden: dat bepaalt de medewerker.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bericht` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, mens, detectie, bericht |
| 308 | draw | `detectie>bot` | 541 |  |
| 849 | travel | `detectie>bot` | 1961 | 1× event |
| 2890 | draw | `bot>bericht` | 632 |  |
| 3522 | travel | `bot>bericht` | 3436 | 1× response |
| 7038 | draw | `bericht>klant` | 662 |  |
| 7700 | travel | `bericht>klant` | 3921 | 1× response |
| 11701 | state | `detectie` | 0 | warn |
| 11701 | state | `bot` | 0 | waiting |
| 11701 | state | `bericht` | 0 | ok |

**Tekstalternatief:** Trigger herkend: de bot stopt. Verschijnt: Bericht aan klant. Een gebeurtenis reist van Triggerdetectie naar Assistent. Een antwoord reist van Assistent naar Bericht aan klant. Een antwoord reist van Bericht aan klant naar Klantbericht. Triggerdetectie wordt een waarschuwing. Assistent wordt gedimd. Bericht aan klant wordt gelukt.

### 4. Met de hele context naar een mens

**Soort:** Techniek · **duur tijdlijn:** 11189 ms · **wat verandert:** Wachtrij, Assistent → Wachtrij, Wachtrij → Medewerker, Medewerker → Klantbericht

**Uitleg**

De medewerker krijgt het volledige gesprek plus een samenvatting van drie regels: wat de klant wil, welke trigger afging, wat al is gezegd. De klant hoeft niets te herhalen. En de weg naar een mens staat vanaf het eerste bericht in beeld, niet verstopt achter drie vragen. Klachten en gevoelige situaties blijven bij mensen; dat is beleid, geen tijdelijke beperking.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `wachtrij` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, mens, detectie, bericht, wachtrij |
| 308 | draw | `bot>wachtrij` | 632 |  |
| 940 | travel | `bot>wachtrij` | 3439 | 1× data |
| 4459 | draw | `wachtrij>mens` | 541 |  |
| 5000 | travel | `wachtrij>mens` | 1961 | 1× data |
| 7041 | draw | `mens>klant` | 632 |  |
| 7673 | travel | `mens>klant` | 3436 | 1× response |
| 11189 | state | `wachtrij` | 0 | ok |
| 11189 | state | `mens` | 0 | ok |

**Tekstalternatief:** Met de hele context naar een mens. Verschijnt: Wachtrij. Een pakketje data reist van Assistent naar Wachtrij. Een pakketje data reist van Wachtrij naar Medewerker. Een antwoord reist van Medewerker naar Klantbericht. Wachtrij wordt gelukt. Medewerker wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een klant schrijft rustig en beleefd: 'Ik had vorige week al gemaild hierover, maar ik heb nog niets gehoord.' Wat doet een goed ontwerp?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, bot, mens, detectie, bericht, wachtrij |

**Keuze:** Wat gebeurt er?

- **Overdragen: herhaling is een trigger, ook zonder emotie** ✓ — Het eerdere contact heeft niet geholpen. Een tweede systeemantwoord bewijst dat niemand luistert, hoe kalm de klant ook blijft. *(speelt 4 gebeurtenissen)*
- **Doorgaan: de klant is kalm, dus de bot kan antwoorden** ✗ — Toon is niet de trigger; herhaling is de trigger. Een bot die een derde poging doet, maakt een geïrriteerde klant boos. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klantbericht, Assistent, Medewerker, Triggerdetectie, Bericht aan klant, Wachtrij.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5376 ms · **wat verandert:** Klantbericht → Assistent, Klantbericht → Triggerdetectie, Triggerdetectie → Assistent, Assistent → Bericht aan klant, Bericht aan klant → Klantbericht, Assistent → Wachtrij, Wachtrij → Medewerker, Medewerker → Klantbericht

**Uitleg**

Vraagt de klant om een mens, dan krijgt hij een mens. Vijf triggers: klacht of herhaling, hoge emotie, gevoelige situatie, geld en toezeggingen, onduidelijkheid. Een goede overdracht is direct, eerlijk over de verwachting, met de hele context, en vanaf het eerste bericht zichtbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, bot, mens, detectie, bericht, wachtrij |
| 120 | travel | `klant>bot` | 3921 | 1× request |
| 380 | travel | `klant>detectie` | 1961 | 1× request |
| 640 | travel | `detectie>bot` | 1961 | 1× request |
| 900 | travel | `bot>bericht` | 3436 | 1× request |
| 1160 | travel | `bericht>klant` | 3921 | 1× request |
| 1420 | travel | `bot>wachtrij` | 3439 | 1× request |
| 1680 | travel | `wachtrij>mens` | 1961 | 1× request |
| 1940 | travel | `mens>klant` | 3436 | 1× request |
| 2200 | state | `mens` | 0 | ok |
| 2200 | state | `bot` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Klantbericht naar Assistent. Een vraag reist van Klantbericht naar Triggerdetectie. Een vraag reist van Triggerdetectie naar Assistent. Een vraag reist van Assistent naar Bericht aan klant. Een vraag reist van Bericht aan klant naar Klantbericht. Een vraag reist van Assistent naar Wachtrij. Een vraag reist van Wachtrij naar Medewerker. Een vraag reist van Medewerker naar Klantbericht. Medewerker wordt gelukt. Assistent wordt rustig.
