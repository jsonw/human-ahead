# Storyboard — We bouwen een bedrijfsassistent

Scène `we-bouwen-een-bedrijfsassistent` · versie 1 · les: ai-assistenten/we-bouwen-een-bedrijfsassistent · Werken met ChatGPT, Claude & AI-assistenten · module "Projecten en herbruikbare assistenten"

Gegenereerd uit `src/content/scenes/we-bouwen-een-bedrijfsassistent.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe een leeg project in ongeveer een half uur een werkende bedrijfsassistent wordt.
- In welke volgorde je de lagen vult, en waarom je test voordat alles af is.
- Wat er in de eerste test misgaat, en hoe dat een regel in de kwaliteitslijst wordt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `test` | Chat | Testgesprek | karig, met materiaal, een valkuil | (-10.78, 2.82) | — |
| `assistent` | AI-assistent | Klantcommunicatie | het project van Studio Noord | (-6.24, -1.71) | — |
| `context` | Document | bedrijfscontext.md | vier blokken, driekwart pagina | (-1.71, -6.24) | — |
| `toon` | Documenten | toonvoorbeelden.md | vijf mails van Sam | (2.82, -10.78) | — |
| `instructie` | Prompt | Systeeminstructie | identiteit, context, toonprofiel | (8.51, -0.56) | — |
| `lijst` | Test | Kwaliteitslijst | regel 8 komt uit test 3 | (3.98, 3.98) | — |
| `concept` | Antwoord | Concept | sluit af met 'Aangenomen:' | (-0.56, 8.51) | — |

## Verbindingen

`test` → `assistent` · `assistent` → `concept` · `context` → `assistent` · `toon` → `assistent` · `instructie` → `assistent` · `instructie` → `context` · `lijst` → `instructie` · `concept` → `lijst`

## Stappen

### 1. Wat we bouwen

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Klantcommunicatie, bedrijfscontext.md, toonvoorbeelden.md, Systeeminstructie, Kwaliteitslijst

**Uitleg**

We bouwen de assistent Klantcommunicatie voor Studio Noord, in een abonnement met projecten. De stappen zijn in elke tool met drie lagen hetzelfde; alleen de knoppen zitten ergens anders. Sam wil één assistent voor alle mails en berichten aan klanten. De bedrijfscontext en vijf toonvoorbeelden heeft hij al. Wat nog ontbreekt: de systeeminstructie, de kwaliteitslijst, en bewijs dat het werkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `context` | 560 | van below |
| 180 | enter | `toon` | 560 | van below |
| 270 | enter | `instructie` | 560 | van below |
| 360 | enter | `lijst` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst |
| 668 | state | `instructie` | 0 | waiting |
| 668 | state | `lijst` | 0 | waiting |

**Tekstalternatief:** Wat we bouwen. Verschijnt: Klantcommunicatie, bedrijfscontext.md, toonvoorbeelden.md, Systeeminstructie, Kwaliteitslijst.

### 2. Leeg project, eerst een nulmeting

**Soort:** Techniek · **duur tijdlijn:** 4286 ms · **wat verandert:** Testgesprek, Concept, Testgesprek → Klantcommunicatie, Klantcommunicatie → Concept

**Uitleg**

Een nieuw project met een naam die het bedrijf en het soort werk noemt: 'Studio Noord · Klantcommunicatie'. Nog geen instructies. Eerst een kaal testgesprek: 'Schrijf een korte mail aan een klant die vraagt of we volgende week kunnen beginnen.' Het antwoord bewaren we. Dit is de nulmeting.

> **Zo klinkt een leeg project.** 'Beste klant, hartelijk dank voor uw bericht. Wij zijn verheugd …' Dit is wat je krijgt als je niets meegeeft. Alles wat hierna komt, is afstand nemen van deze tekst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `test` | 560 | van below |
| 90 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst, test, concept |
| 398 | draw | `test>assistent` | 528 |  |
| 926 | travel | `test>assistent` | 1300 | 1× request |
| 2306 | draw | `assistent>concept` | 600 |  |
| 2906 | travel | `assistent>concept` | 1300 | 1× response |
| 4286 | state | `concept` | 0 | warn |

**Tekstalternatief:** Leeg project, eerst een nulmeting. Verschijnt: Testgesprek, Concept. Een vraag reist van Testgesprek naar Klantcommunicatie. Een antwoord reist van Klantcommunicatie naar Concept. Concept wordt een waarschuwing.

### 3. Eerst de kennis

**Soort:** Techniek · **duur tijdlijn:** 4008 ms · **wat verandert:** bedrijfscontext.md → Klantcommunicatie, toonvoorbeelden.md → Klantcommunicatie

**Uitleg**

We beginnen met laag twee, niet met laag één: de systeeminstructie verwijst straks naar deze bestanden, dus die moeten er al staan. Twee bestanden gaan erin: bedrijfscontext.md en toonvoorbeelden.md, vijf mails van Sam met elk een kopje dat de situatie beschrijft. Geen oude offertes, geen klantlijst, geen mailarchief. Alleen deze twee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst, test, concept |
| 120 | draw | `context>assistent` | 528 |  |
| 648 | travel | `context>assistent` | 1300 | 1× data |
| 2028 | draw | `toon>assistent` | 600 |  |
| 2628 | travel | `toon>assistent` | 1300 | 1× data |
| 4008 | state | `context` | 0 | ok |
| 4008 | state | `toon` | 0 | ok |
| 4008 | state | `concept` | 0 | idle |

**Tekstalternatief:** Eerst de kennis. Een pakketje data reist van bedrijfscontext.md naar Klantcommunicatie. Een pakketje data reist van toonvoorbeelden.md naar Klantcommunicatie. bedrijfscontext.md wordt gelukt. toonvoorbeelden.md wordt gelukt. Concept wordt rustig.

### 4. Systeeminstructie: identiteit, context, toon

**Soort:** Techniek · **duur tijdlijn:** 2720 ms · **wat verandert:** Systeeminstructie · Klantcommunicatie, Systeeminstructie → bedrijfscontext.md

**Uitleg**

Deel één en twee: 'Je schrijft klantcommunicatie voor Studio Noord. Als een opdracht iets mist dat je nodig hebt, stel je eerst één vraag. Je sluit elk antwoord af met één regel: Aangenomen:, gevolgd door wat je hebt ingevuld.' De volledige bedrijfscontext staat in bedrijfscontext.md.
Deel drie, het toonprofiel: 'Je-vorm. Korte zinnen. Begin met het antwoord op de vraag van de klant, niet met een bedankje. Geen uitroeptekens. Schrijf zoals de mails in toonvoorbeelden.md.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst, test, concept |
| 120 | highlight | `instructie` | 260 | aan |
| 120 | draw | `instructie>assistent` | 600 |  |
| 840 | draw | `instructie>context` | 600 |  |
| 1560 | state | `instructie` | 0 | ok |
| 2460 | highlight | `instructie` | 260 | uit |

**Tekstalternatief:** Systeeminstructie: identiteit, context, toon. Systeeminstructie hoort bij Klantcommunicatie. Systeeminstructie leidt naar bedrijfscontext.md. Systeeminstructie wordt gelukt.

### 5. Eerste test: een garantie die Sam nooit geeft

**Soort:** Probleem · **duur tijdlijn:** 2880 ms · **wat verandert:** Testgesprek → Klantcommunicatie, Klantcommunicatie → Concept

**Uitleg**

We testen nu al, met dezelfde karige opdracht als bij de nulmeting. De mail begint met 'Volgende week kan, vanaf dinsdag' in plaats van een bedankje. Maar er staat ook 'we garanderen dat de winkel open kan blijven'. Dat is een belofte die Sam nooit doet zonder de plattegrond te hebben gezien. Daarom testen we voordat de kwaliteitslijst er is: nu weten we wat erin moet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst, test, concept |
| 120 | travel | `test>assistent` | 1300 | 1× request |
| 1500 | travel | `assistent>concept` | 1300 | 1× response |
| 2880 | state | `concept` | 0 | warn |

**Tekstalternatief:** Eerste test: een garantie die Sam nooit geeft. Een vraag reist van Testgesprek naar Klantcommunicatie. Een antwoord reist van Klantcommunicatie naar Concept. Concept wordt een waarschuwing.

### 6. Kwaliteitslijst, dan drie tests

**Soort:** Techniek · **duur tijdlijn:** 5616 ms · **wat verandert:** Kwaliteitslijst · Systeeminstructie, Testgesprek → Klantcommunicatie, Klantcommunicatie → Concept, Concept → Kwaliteitslijst

**Uitleg**

De kwaliteitslijst begint met de niet-lijst en de criteria, plus de fout uit de test: geen uitspraken over doorwerken tijdens de verbouwing zonder dat de opdracht die informatie bevat. Dan drie tests in drie nieuwe gesprekken. Karig: de mail begint met het antwoord en sluit af met een aanname die fout is, en dat is goed: we zien hem. Met materiaal: de assistent stelt eerst een vraag. Een valkuil: geen korting toegezegd, maar wel 'we waarderen uw vertrouwen enorm'.
Dat wordt regel 8: 'Geen zinnen over waardering, vertrouwen of blijdschap. Laat merken dat je de klant kent door inhoud.'

**Meetwaarden:** Test 1, karig = 70 woorden, geen garantie

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst, test, concept |
| 120 | highlight | `lijst` | 260 | aan |
| 120 | draw | `lijst>instructie` | 528 |  |
| 768 | travel | `test>assistent` | 1300 | 3× request |
| 2428 | travel | `assistent>concept` | 1300 | 1× response |
| 3808 | draw | `concept>lijst` | 528 |  |
| 4456 | state | `lijst` | 0 | ok |
| 4456 | state | `concept` | 0 | ok |
| 5356 | highlight | `lijst` | 260 | uit |

**Tekstalternatief:** Kwaliteitslijst, dan drie tests. Kwaliteitslijst hoort bij Systeeminstructie. Een vraag reist van Testgesprek naar Klantcommunicatie. Een antwoord reist van Klantcommunicatie naar Concept. Concept leidt naar Kwaliteitslijst. Kwaliteitslijst wordt gelukt. Concept wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een test laat zien dat de assistent steeds 'we waarderen uw vertrouwen enorm' schrijft. Waar los je dat op?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst, test, concept |

**Keuze:** Een toon die Sam niet wil. Wat doe je?

- **Eén nieuwe regel in de kwaliteitslijst, en die regel opnieuw testen** ✓ — Een test laat iets zien, het wordt één regel, de regel wordt getest. Elke regel heeft een reden die je kunt navertellen. *(speelt 4 gebeurtenissen)*
- **Alle oude mails als archief in de kennis zetten** ✗ — Geen oude mails als archief. De kennis bevat alleen bedrijfscontext en toonvoorbeelden; de rest komt per gesprek. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klantcommunicatie, bedrijfscontext.md, toonvoorbeelden.md, Systeeminstructie, Kwaliteitslijst, Testgesprek, Concept.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Testgesprek → Klantcommunicatie, Klantcommunicatie → Concept, bedrijfscontext.md → Klantcommunicatie, toonvoorbeelden.md → Klantcommunicatie, Systeeminstructie · Klantcommunicatie, Systeeminstructie → bedrijfscontext.md, Kwaliteitslijst · Systeeminstructie, Concept → Kwaliteitslijst

**Uitleg**

Volgorde: naam, nulmeting, kennis, systeeminstructie in vier delen, drie tests. Testen vóór de kwaliteitslijst af is, zodat je weet wat erin moet. Kennis bevat alleen bedrijfscontext en toonvoorbeelden. De werkwijze 'eerst één vraag, sluit af met Aangenomen' vangt meer fouten dan welke toonregel ook. Elke test levert hooguit één nieuwe regel op. Zo groeit de assistent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, context, toon, instructie, lijst, test, concept |
| 120 | travel | `test>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>concept` | 1300 | 1× request |
| 640 | travel | `context>assistent` | 1300 | 1× request |
| 900 | travel | `toon>assistent` | 1300 | 1× request |
| 1160 | state | `test` | 0 | ok |
| 1160 | state | `assistent` | 0 | ok |
| 1160 | state | `context` | 0 | ok |
| 1160 | state | `toon` | 0 | ok |
| 1160 | state | `instructie` | 0 | ok |
| 1160 | state | `lijst` | 0 | ok |
| 1160 | state | `concept` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Testgesprek naar Klantcommunicatie. Een vraag reist van Klantcommunicatie naar Concept. Een vraag reist van bedrijfscontext.md naar Klantcommunicatie. Een vraag reist van toonvoorbeelden.md naar Klantcommunicatie. Systeeminstructie hoort bij Klantcommunicatie. Systeeminstructie leidt naar bedrijfscontext.md. Kwaliteitslijst hoort bij Systeeminstructie. Concept leidt naar Kwaliteitslijst. Testgesprek wordt gelukt. Klantcommunicatie wordt gelukt. bedrijfscontext.md wordt gelukt. toonvoorbeelden.md wordt gelukt. Systeeminstructie wordt gelukt. Kwaliteitslijst wordt gelukt. Concept wordt gelukt.
