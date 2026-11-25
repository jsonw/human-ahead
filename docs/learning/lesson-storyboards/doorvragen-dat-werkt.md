# Storyboard — Doorvragen dat werkt

Scène `doorvragen-dat-werkt` · versie 1 · les: ai-assistenten/doorvragen-dat-werkt · Werken met ChatGPT, Claude & AI-assistenten · module "AI als sparringpartner"

Gegenereerd uit `src/content/scenes/doorvragen-dat-werkt.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waaruit een vervolgvraag bestaat die het model echt kan gebruiken.
- Zes zinnen die vrijwel altijd verbetering opleveren.
- Twee zinnen die het slechter maken, en waarom.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `zucht` | Waarschuwing | Maak het beter | geen Wat, geen Waarom, geen Voorbeeld | (-16.31, 4.27) | — |
| `wat` | Fragmenten | Wat | welke zin, welk deel, welk aspect | (-9.45, -2.59) | — |
| `waarom` | Test | Waarom | het criterium dat niet is gehaald | (-2.59, -9.45) | — |
| `voorbeeld` | Document | Voorbeeld | hoe het er wel uit moet zien | (4.27, -16.31) | — |
| `vraag` | Prompt | Vervolgvraag | Sam: 'wat heb je aangenomen?' | (12.88, -0.84) | — |
| `assistent` | AI-assistent | Assistent | verandert alleen wat je aanwijst | (6.02, 6.02) | — |
| `concept` | Antwoord | Concept | Sams alinea voor een voorstel | (-0.84, 12.88) | — |

## Verbindingen

`zucht` → `assistent` · `assistent` → `concept` · `wat` → `vraag` · `waarom` → `vraag` · `voorbeeld` → `vraag` · `vraag` → `assistent`

## Stappen

### 1. 'Maak het beter' is een zucht

**Soort:** Probleem · **duur tijdlijn:** 4376 ms · **wat verandert:** Maak het beter, Assistent, Concept, Maak het beter → Assistent, Assistent → Concept

**Uitleg**

Een ronde is alleen zo goed als de vraag waarmee je hem begint. 'Maak het beter' is geen vraag, het is een zucht. Het model kan er niets mee en doet dan wat het altijd doet bij een vaag verzoek: een beetje van alles veranderen.

> **Vermijd deze twee.** 'Maak het beter': het model raadt een richting en verandert dingen die goed waren. 'Nee, dat is het niet. Probeer nog eens': het model weet nu alleen wat het níet moet doen. Na drie keer heb je vier versies die geen van alle kloppen en geen idee waarom.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zucht` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 180 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op zucht, assistent, concept |
| 488 | draw | `zucht>assistent` | 600 |  |
| 1088 | travel | `zucht>assistent` | 1300 | 1× request |
| 2468 | draw | `assistent>concept` | 528 |  |
| 2996 | travel | `assistent>concept` | 1300 | 1× response |
| 4376 | state | `zucht` | 0 | error |
| 4376 | state | `concept` | 0 | warn |

**Tekstalternatief:** 'Maak het beter' is een zucht. Verschijnt: Maak het beter, Assistent, Concept. Een vraag reist van Maak het beter naar Assistent. Een antwoord reist van Assistent naar Concept. Maak het beter wordt een fout. Concept wordt een waarschuwing.

### 2. Wat, Waarom, Voorbeeld

**Soort:** Idee · **duur tijdlijn:** 3898 ms · **wat verandert:** Wat, Vervolgvraag, Waarom, Voorbeeld, Wat · Vervolgvraag, Waarom · Vervolgvraag, Voorbeeld · Vervolgvraag

**Uitleg**

Een vervolgvraag die werkt, heeft drie onderdelen. Niet altijd alle drie, maar nooit nul. Wat: waar in de tekst zit het? Hoe preciezer je dit aanwijst, hoe minder het model elders aanraakt. Waarom: welk criterium is niet gehaald? Voorbeeld: hoe moet het er wel uitzien? Het Wat is het minimum. Zonder Wat verandert het model willekeurig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `wat` | 560 | van below |
| 90 | enter | `vraag` | 560 | van below |
| 180 | enter | `waarom` | 560 | van below |
| 270 | enter | `voorbeeld` | 560 | van below |
| 0 | focus | `camera` | 900 | op zucht, assistent, concept, wat, vraag, waarom, voorbeeld |
| 578 | highlight | `wat` | 260 | aan |
| 578 | draw | `wat>vraag` | 600 |  |
| 1298 | draw | `waarom>vraag` | 600 |  |
| 2018 | draw | `voorbeeld>vraag` | 600 |  |
| 2738 | state | `wat` | 0 | ok |
| 2738 | state | `vraag` | 0 | ok |
| 2738 | state | `zucht` | 0 | waiting |
| 3638 | highlight | `wat` | 260 | uit |

**Tekstalternatief:** Wat, Waarom, Voorbeeld. Verschijnt: Wat, Vervolgvraag, Waarom, Voorbeeld. Wat hoort bij Vervolgvraag. Waarom hoort bij Vervolgvraag. Voorbeeld hoort bij Vervolgvraag. Wat wordt gelukt. Vervolgvraag wordt gelukt.

### 3. Zinnen die aanwijzen

**Soort:** Techniek · **duur tijdlijn:** 3408 ms · **wat verandert:** Vervolgvraag → Assistent, Assistent → Concept

**Uitleg**

'Korter, en begin met de conclusie.' Twee criteria, concreet genoeg om op te sturen. 'Deze zin klopt niet: [citaat]. Het moet [dit] worden, omdat [reden].' De sterkste vorm die er is. 'Houd alles, verander alleen de tweede alinea.' Beschermt wat goed is. 'Geef drie varianten van alleen de openingszin.' Smal en veel: je isoleert het probleem en krijgt keuze.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zucht, assistent, concept, wat, vraag, waarom, voorbeeld |
| 120 | draw | `vraag>assistent` | 528 |  |
| 648 | travel | `vraag>assistent` | 1300 | 1× request |
| 2028 | travel | `assistent>concept` | 1300 | 1× response |
| 3408 | state | `concept` | 0 | ok |

**Tekstalternatief:** Zinnen die aanwijzen. Een vraag reist van Vervolgvraag naar Assistent. Een antwoord reist van Assistent naar Concept. Concept wordt gelukt.

### 4. Weet je niet wat er mis is? Laat eerst lezen

**Soort:** Techniek · **duur tijdlijn:** 2660 ms · **wat verandert:** Vervolgvraag → Assistent

**Uitleg**

'Wat heb je aangenomen dat ik niet heb gezegd?' Geen correctie maar een vraag. Haalt de gaten in je briefing naar boven. 'Lees het nu als [de ontvanger] en noem de zin waar je zou afhaken.' Je vraagt het model niet om te schrijven maar om te lezen.
Een vage vervolgvraag heeft één oorzaak: jij weet nog niet wat er mis is. Laat het model je helpen ontdekken wat er mis is, en corrigeer dan gericht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zucht, assistent, concept, wat, vraag, waarom, voorbeeld |
| 120 | highlight | `vraag` | 260 | aan |
| 120 | travel | `vraag>assistent` | 1300 | 1× request |
| 1500 | state | `assistent` | 0 | busy |
| 2400 | highlight | `vraag` | 260 | uit |

**Tekstalternatief:** Weet je niet wat er mis is? Laat eerst lezen. Een vraag reist van Vervolgvraag naar Assistent. Assistent wordt bezig.

### 5. Studio Noord: de aanname die de kern was

**Soort:** Voorbeeld · **duur tijdlijn:** 4260 ms · **wat verandert:** Maak het beter → Assistent, Vervolgvraag → Assistent, Assistent → Concept

**Uitleg**

Sams eerste reflex, 'maak het persoonlijker', levert een alinea op met 'we begrijpen hoe belangrijk uw ruimte voor u is'. Slechter. Dan vraagt hij: 'Wat heb je aangenomen dat ik niet heb gezegd?' Het model noemt onder meer dat de klant een nieuwe ruimte betrekt. Dat klopt niet: de klant blijft zitten en wil het kantoor opnieuw indelen zonder sluiting.
Dan: 'De tweede zin klopt niet. Het moet gaan over doorwerken tijdens de verbouwing, want dat is wat deze klant het meest bezighoudt.' Eén ronde later staat er een alinea die alleen over dit kantoor kan gaan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zucht, assistent, concept, wat, vraag, waarom, voorbeeld |
| 120 | travel | `zucht>assistent` | 1300 | 1× request |
| 1500 | travel | `vraag>assistent` | 1300 | 1× request |
| 2880 | travel | `assistent>concept` | 1300 | 1× response |
| 4260 | state | `zucht` | 0 | error |
| 4260 | state | `assistent` | 0 | idle |
| 4260 | state | `concept` | 0 | ok |

**Tekstalternatief:** Studio Noord: de aanname die de kern was. Een vraag reist van Maak het beter naar Assistent. Een vraag reist van Vervolgvraag naar Assistent. Een antwoord reist van Assistent naar Concept. Maak het beter wordt een fout. Assistent wordt rustig. Concept wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je weet dat het antwoord niet goed is, maar niet waarom. Welke vervolgvraag past?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zucht, assistent, concept, wat, vraag, waarom, voorbeeld |

**Keuze:** Het antwoord deugt niet, en je weet niet waarom.

- **'Wat heb je aangenomen dat ik niet heb gezegd?'** ✓ — Laat het model je helpen het probleem te vinden en corrigeer dan gericht. Het antwoord bevat vrijwel altijd iets dat je moet rechtzetten. *(speelt 5 gebeurtenissen)*
- **'Nee, dat is het niet. Probeer nog eens.'** ✗ — Het model weet alleen wat het niet moet doen, dus het probeert iets willekeurig anders. Na drie keer heb je vier versies zonder richting. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Maak het beter, Assistent, Concept, Wat, Vervolgvraag, Waarom, Voorbeeld.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Assistent → Concept, Wat · Vervolgvraag, Waarom · Vervolgvraag, Voorbeeld · Vervolgvraag, Vervolgvraag → Assistent

**Uitleg**

Een vervolgvraag heeft een Wat, een Waarom en een Voorbeeld. Het Wat is het minimum. Zes zinnen die werken: korter en conclusie eerst; deze zin klopt niet omdat; houd alles behalve; drie varianten van alleen; wat heb je aangenomen; lees als de ontvanger. 'Maak het beter' en 'probeer nog eens' verschuiven de tekst zonder richting. Weet je niet wat er mis is, vraag het model dan eerst om te lezen, niet om te schrijven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zucht, assistent, concept, wat, vraag, waarom, voorbeeld |
| 120 | travel | `assistent>concept` | 1300 | 1× request |
| 380 | travel | `vraag>assistent` | 1300 | 1× request |
| 640 | state | `wat` | 0 | ok |
| 640 | state | `waarom` | 0 | ok |
| 640 | state | `voorbeeld` | 0 | ok |
| 640 | state | `vraag` | 0 | ok |
| 640 | state | `assistent` | 0 | idle |
| 640 | state | `concept` | 0 | ok |
| 640 | state | `zucht` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Assistent naar Concept. Wat hoort bij Vervolgvraag. Waarom hoort bij Vervolgvraag. Voorbeeld hoort bij Vervolgvraag. Een vraag reist van Vervolgvraag naar Assistent. Wat wordt gelukt. Waarom wordt gelukt. Voorbeeld wordt gelukt. Vervolgvraag wordt gelukt. Assistent wordt rustig. Concept wordt gelukt.
