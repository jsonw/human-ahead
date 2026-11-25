# Storyboard — Empathie, helderheid, transparantie, bevestiging

Scène `toon-vier-elementen` · versie 1 · les: ai-klantcontact/empathie-helderheid-transparantie-bevestiging · AI voor klantcontact & KCC · module "Toon en klantervaring"

Gegenereerd uit `src/content/scenes/toon-vier-elementen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier eigenschappen van een goed klantantwoord, in deze volgorde.
- Waar transparantie verplicht is en waar het een interne werkwijze is.
- Wat er op de ene pagina van een toonprofiel staat.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klant | Klant |  | (-7.28, 1.91) | — |
| `antwoord` | E-mail | Antwoord | klopt, en klinkt als het bedrijf | (-4.22, -1.16) | — |
| `empathie` | Prompt | Empathie | erken, één zin | (-1.16, -4.22) | — |
| `helderheid` | Antwoord | Helderheid | één antwoord, concrete stap | (1.91, -7.28) | — |
| `transparantie` | AI-assistent | Transparantie | eerlijk over wat je weet en wie er praat | (5.75, -0.37) | — |
| `bevestiging` | Samenvatting | Bevestiging | wat gebeurt er nu | (2.69, 2.69) | — |
| `profiel` | Document | Toonprofiel | één pagina | (-0.37, 5.75) | — |

## Verbindingen

`antwoord` → `klant` · `empathie` → `antwoord` · `helderheid` → `antwoord` · `transparantie` → `antwoord` · `bevestiging` → `antwoord` · `profiel` → `antwoord`

## Stappen

### 1. Klopt, en valt toch verkeerd

**Soort:** Probleem · **duur tijdlijn:** 2306 ms · **wat verandert:** Klant, Antwoord, Antwoord → Klant

**Uitleg**

Te kort, en de klant voelt zich afgeserveerd. Te lang, en hij vindt het antwoord niet. Te warm, en het klinkt nep. Zodra AI concepten schrijft, gebeurt dit op schaal: tien medewerkers die elk een eigen toon hadden, krijgen hetzelfde concept, en dat klinkt als het model, niet als jullie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, antwoord |
| 398 | draw | `antwoord>klant` | 528 |  |
| 926 | travel | `antwoord>klant` | 1300 | 1× response |
| 2306 | state | `antwoord` | 0 | warn |
| 2306 | state | `klant` | 0 | warn |

**Tekstalternatief:** Klopt, en valt toch verkeerd. Verschijnt: Klant, Antwoord. Een antwoord reist van Antwoord naar Klant. Antwoord wordt een waarschuwing. Klant wordt een waarschuwing.

### 2. Empathie en helderheid

**Soort:** Techniek · **duur tijdlijn:** 1766 ms · **wat verandert:** Empathie, Helderheid, Empathie · Antwoord, Helderheid · Antwoord

**Uitleg**

Empathie is erkennen, niet meeleven: 'Ik begrijp dat je hierop zit te wachten' is genoeg, en bij een neutrale vraag mag het weg. Bij een systeem is uitgebreid meeleven pijnlijk, omdat iedereen weet dat het niets voelt. Helderheid: na het lezen weet de klant het antwoord en wat hij nu doet. De concrete stap vooraan, geen interne woorden als 'tweede lijn'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `empathie` | 560 | van below |
| 90 | enter | `helderheid` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, antwoord, empathie, helderheid |
| 398 | draw | `empathie>antwoord` | 528 |  |
| 1046 | draw | `helderheid>antwoord` | 600 |  |
| 1766 | state | `empathie` | 0 | ok |
| 1766 | state | `helderheid` | 0 | ok |

**Tekstalternatief:** Empathie en helderheid. Verschijnt: Empathie, Helderheid. Empathie hoort bij Antwoord. Helderheid hoort bij Antwoord. Empathie wordt gelukt. Helderheid wordt gelukt.

### 3. Transparantie: wat je weet, en wie er praat

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Transparantie, Transparantie · Antwoord

**Uitleg**

'Dat weet ik niet zeker, ik kom erop terug' is een volwaardig antwoord. En: praat een assistent rechtstreeks met de klant, dan zegt het eerste bericht dat, met de weg naar een mens ernaast. Nooit een mensennaam, en op 'praat ik met een robot?' is het antwoord ja. Een concept dat een medewerker heeft gelezen en verstuurd, is een interne werkwijze: wees eerlijk als ernaar wordt gevraagd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `transparantie` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, antwoord, empathie, helderheid, transparantie |
| 308 | draw | `transparantie>antwoord` | 600 |  |
| 1028 | state | `transparantie` | 0 | ok |

**Tekstalternatief:** Transparantie: wat je weet, en wie er praat. Verschijnt: Transparantie. Transparantie hoort bij Antwoord. Transparantie wordt gelukt.

### 4. Bevestiging, en het toonprofiel

**Soort:** Techniek · **duur tijdlijn:** 3218 ms · **wat verandert:** Bevestiging, Toonprofiel, Bevestiging · Antwoord, Toonprofiel · Antwoord, Antwoord → Klant

**Uitleg**

Wat gebeurt er nu, wie doet wat, wanneer hoort de klant iets. Geen 'kan ik nog iets anders voor je doen?' als reflex. Het toonprofiel legt dit vast op één pagina: wie we zijn in één zin, je of u, twee voorbeeldzinnen per eigenschap, de nooit-lijst, hoe we niet-weten zeggen, hoe we zeggen wie er praat. Het gaat als vaste instructie mee bij elk concept.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bevestiging` | 560 | van below |
| 90 | enter | `profiel` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, antwoord, empathie, helderheid, transparantie, bevestiging, profiel |
| 398 | draw | `bevestiging>antwoord` | 600 |  |
| 1118 | draw | `profiel>antwoord` | 600 |  |
| 1838 | travel | `antwoord>klant` | 1300 | 1× response |
| 3218 | state | `bevestiging` | 0 | ok |
| 3218 | state | `profiel` | 0 | ok |
| 3218 | state | `antwoord` | 0 | ok |
| 3218 | state | `klant` | 0 | ok |

**Tekstalternatief:** Bevestiging, en het toonprofiel. Verschijnt: Bevestiging, Toonprofiel. Bevestiging hoort bij Antwoord. Toonprofiel hoort bij Antwoord. Een antwoord reist van Antwoord naar Klant. Bevestiging wordt gelukt. Toonprofiel wordt gelukt. Antwoord wordt gelukt. Klant wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een medewerker leest een AI-concept, past twee zinnen aan en verstuurt het. Moet in dat bericht staan dat het met AI is voorbereid?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, antwoord, empathie, helderheid, transparantie, bevestiging, profiel |

**Keuze:** Wat is juist?

- **Nee: de medewerker staat ervoor; wel eerlijk zijn als ernaar wordt gevraagd** ✓ — De klant praat met een mens die het antwoord heeft gelezen. Noem AI-hulpmiddelen in je voorwaarden of privacyverklaring, en verstuur niets wat je niet zelf zou zeggen. *(speelt 3 gebeurtenissen)*
- **Ja, elk bericht begint met een AI-disclaimer** ✗ — Transparantie waar het de ervaring beïnvloedt. Bij een bot zonder mens erachter altijd, in het eerste bericht. Bij een gecontroleerd concept is het een interne werkwijze, net als een sjabloon. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klant, Antwoord, Empathie, Helderheid, Transparantie, Bevestiging, Toonprofiel.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1420 ms · **wat verandert:** Antwoord → Klant, Empathie · Antwoord, Helderheid · Antwoord, Transparantie · Antwoord, Bevestiging · Antwoord, Toonprofiel · Antwoord

**Uitleg**

Empathie (één zin), helderheid (één antwoord, concrete stap), transparantie, bevestiging, in deze volgorde. Een assistent die rechtstreeks met klanten praat, zegt in het eerste bericht dat het een AI-systeem is. Een toonprofiel is één pagina, gaat mee bij elk concept en naar elke nieuwe collega.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, antwoord, empathie, helderheid, transparantie, bevestiging, profiel |
| 120 | travel | `antwoord>klant` | 1300 | 1× request |
| 380 | state | `antwoord` | 0 | ok |
| 380 | state | `klant` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Antwoord naar Klant. Empathie hoort bij Antwoord. Helderheid hoort bij Antwoord. Transparantie hoort bij Antwoord. Bevestiging hoort bij Antwoord. Toonprofiel hoort bij Antwoord. Antwoord wordt gelukt. Klant wordt gelukt.
