# Storyboard — Eindproject: Mijn bedrijfs-AI-assistent

Scène `eindproject-mijn-bedrijfs-ai-assistent` · versie 1 · les: ai-assistenten/eindproject-mijn-bedrijfs-ai-assistent · Werken met ChatGPT, Claude & AI-assistenten · module "Projecten en herbruikbare assistenten"

Gegenereerd uit `src/content/scenes/eindproject-mijn-bedrijfs-ai-assistent.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf onderdelen in één assistent: systeeminstructie, bedrijfscontext, toonprofiel, kwaliteitslijst en vijf workflows.
- Een systeeminstructie die als enige naar alle andere onderdelen verwijst.
- Een testverslag van drie echte taken, waarin elke correctie een nieuwe regel wordt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `instructie` | Prompt | Systeeminstructie | bindt alles samen, vier delen | (-16.31, 4.27) | — |
| `context` | Document | Bedrijfscontext | nagelezen en gedateerd | (-9.45, -2.59) | — |
| `toon` | Documenten | Toonprofiel | regels in de instructie, voorbeelden in de kennis | (-2.59, -9.45) | — |
| `lijst` | Test | Kwaliteitslijst | ja/nee-controlevragen | (4.27, -16.31) | — |
| `workflows` | Workflow | Workflows | workflows.md, aanroepbaar | (12.88, -0.84) | — |
| `assistent` | AI-assistent | Bedrijfsassistent | Mira: drie echte taken | (6.02, 6.02) | — |
| `verslag` | Rapport | Testverslag | per taak: welke regel ontbrak | (-0.84, 12.88) | — |

## Verbindingen

`lijst` → `instructie` · `instructie` → `context` · `instructie` → `toon` · `instructie` → `workflows` · `instructie` → `assistent` · `context` → `assistent` · `toon` → `assistent` · `workflows` → `assistent` · `assistent` → `verslag` · `verslag` → `lijst`

## Stappen

### 1. Vijf onderdelen, één assistent

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Systeeminstructie, Bedrijfscontext, Toonprofiel, Kwaliteitslijst, Workflows

**Uitleg**

Je hebt in deze cursus vijf losse dingen gemaakt. Het eindproject zet ze bij elkaar in één assistent die je bedrijf begrijpt, en bewijst dat hij werkt op drie echte taken. Niet op oefenmateriaal. Op werk dat deze week af moet. Het testverslag is het bewijs; de assistent is het product.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `instructie` | 560 | van below |
| 90 | enter | `context` | 560 | van below |
| 180 | enter | `toon` | 560 | van below |
| 270 | enter | `lijst` | 560 | van below |
| 360 | enter | `workflows` | 560 | van below |
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows |

**Tekstalternatief:** Vijf onderdelen, één assistent. Verschijnt: Systeeminstructie, Bedrijfscontext, Toonprofiel, Kwaliteitslijst, Workflows.

### 2. Bedrijfscontext en toonprofiel

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Lees bedrijfscontext.md nog één keer: klopt alles nog, mist er iets dat je steeds moest toevoegen, bevat de niet-lijst alles wat je het model hebt zien doen dat je niet wilt? Zet de datum bovenaan.
Scheid in het toonprofiel regels en bewijs: vier tot zes controleerbare toonregels voor de systeeminstructie, en toonvoorbeelden.md met minimaal drie teksten die je zelf hebt geschreven. Verschillende situaties zijn belangrijker dan veel voorbeelden van dezelfde soort.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows |
| 120 | highlight | `context` | 260 | aan |
| 120 | highlight | `toon` | 260 | aan |
| 120 | state | `context` | 0 | ok |
| 120 | state | `toon` | 0 | ok |
| 1020 | highlight | `context` | 260 | uit |
| 1020 | highlight | `toon` | 260 | uit |

**Tekstalternatief:** Bedrijfscontext en toonprofiel. Bedrijfscontext wordt gelukt. Toonprofiel wordt gelukt.

### 3. Kwaliteitslijst: verzamel wat je corrigeerde

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Kwaliteitslijst · Systeeminstructie

**Uitleg**

Loop je briefings, patroonkaarten en testen door en schrijf elke correctie op die je meer dan één keer hebt gemaakt. Te lang. Bedankje vooraan. Een belofte die niet kon. Elke terugkerende correctie wordt één regel, geformuleerd als controlevraag die het model met ja of nee kan beantwoorden. Zes tot twaalf regels is een goed begin. De lijst is deel vier van de systeeminstructie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows |
| 120 | draw | `lijst>instructie` | 600 |  |
| 840 | state | `lijst` | 0 | ok |

**Tekstalternatief:** Kwaliteitslijst: verzamel wat je corrigeerde. Kwaliteitslijst hoort bij Systeeminstructie. Kwaliteitslijst wordt gelukt.

### 4. De systeeminstructie verwijst naar alles

**Soort:** Techniek · **duur tijdlijn:** 3368 ms · **wat verandert:** Systeeminstructie → Bedrijfscontext, Systeeminstructie → Toonprofiel, Systeeminstructie → Workflows

**Uitleg**

Vul het skelet in met wat je hebt gemaakt: identiteit en werkwijze, bedrijfscontext (verwijzing plus drie feiten), toonprofiel (de regels), kwaliteitslijst. Voeg de aanroepregel voor workflows toe. De systeeminstructie is het enige onderdeel dat naar alle andere verwijst, en ze verwijst naar de drie kennisbestanden bij naam.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows |
| 120 | highlight | `instructie` | 260 | aan |
| 120 | draw | `instructie>context` | 528 |  |
| 768 | draw | `instructie>toon` | 600 |  |
| 1488 | draw | `instructie>workflows` | 600 |  |
| 2208 | state | `instructie` | 0 | ok |
| 3108 | highlight | `instructie` | 260 | uit |

**Tekstalternatief:** De systeeminstructie verwijst naar alles. Systeeminstructie leidt naar Bedrijfscontext. Systeeminstructie leidt naar Toonprofiel. Systeeminstructie leidt naar Workflows. Systeeminstructie wordt gelukt.

### 5. Inrichten en één workflow aanscherpen

**Soort:** Techniek · **duur tijdlijn:** 8156 ms · **wat verandert:** Bedrijfsassistent, Systeeminstructie → Bedrijfsassistent, Bedrijfscontext → Bedrijfsassistent, Toonprofiel → Bedrijfsassistent, Workflows → Bedrijfsassistent

**Uitleg**

Richt je assistent in: een project met een naam die bedrijf en soort werk noemt, de drie kennisbestanden uploaden, de systeeminstructie plakken. Zonder betaald abonnement plak je één tekstbestand als eerste bericht; het kost tien seconden per gesprek. Doe één karige testopdracht: klinkt het als je toonvoorbeelden en sluit het af met 'Aangenomen:', dan staat de basis.
Pak dan de tweede workflow en loop hem na op onvolledige input, een te vage stap en een overgeslagen volgorde. De andere drie scherp je aan als je ze echt gebruikt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows, assistent |
| 308 | draw | `instructie>assistent` | 600 |  |
| 908 | travel | `instructie>assistent` | 1300 | 1× data |
| 2288 | draw | `context>assistent` | 600 |  |
| 2888 | travel | `context>assistent` | 1300 | 1× data |
| 4268 | draw | `toon>assistent` | 600 |  |
| 4868 | travel | `toon>assistent` | 1300 | 1× data |
| 6248 | draw | `workflows>assistent` | 528 |  |
| 6776 | travel | `workflows>assistent` | 1300 | 1× data |
| 8156 | state | `assistent` | 0 | ok |
| 8156 | state | `workflows` | 0 | ok |

**Tekstalternatief:** Inrichten en één workflow aanscherpen. Verschijnt: Bedrijfsassistent. Een pakketje data reist van Systeeminstructie naar Bedrijfsassistent. Een pakketje data reist van Bedrijfscontext naar Bedrijfsassistent. Een pakketje data reist van Toonprofiel naar Bedrijfsassistent. Een pakketje data reist van Workflows naar Bedrijfsassistent. Bedrijfsassistent wordt gelukt. Workflows wordt gelukt.

### 6. Drie echte taken, drie nieuwe regels

**Soort:** Voorbeeld · **duur tijdlijn:** 4096 ms · **wat verandert:** Testverslag, Bedrijfsassistent → Testverslag, Testverslag → Kwaliteitslijst

**Uitleg**

Mira's drie taken: een nieuwsbrief over een nieuw groepstraject, de voorbereiding van een intakegesprek op basis van een geanonimiseerd formulier, en een mail aan een cliënt die een sessie voor de derde keer verzet. De nieuwsbrief kostte twee rondes en één correctie: de assistent noemde een startdatum die nog niet vaststond. Nieuwe regel in de kwaliteitslijst.
De mail over de verzette sessie schreef ze zelf; de workflowkaart kreeg bij Controle: 'Als het de derde keer is, schrijf ik de mail zelf.' Ook dat is een testresultaat.

> **De derde vraag per taak.** Welke regel ontbreekt om dit de volgende keer te voorkomen? Elke correctie die je zelf nog maakte, is een regel die nog niet in je assistent staat. Voeg hem toe.

**Meetwaarden:** Nieuwsbrief = twee rondes, één nieuwe regel

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `verslag` | 560 | van below |
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows, assistent, verslag |
| 308 | highlight | `verslag` | 260 | aan |
| 308 | draw | `assistent>verslag` | 528 |  |
| 836 | travel | `assistent>verslag` | 1300 | 1× response |
| 2216 | draw | `verslag>lijst` | 600 |  |
| 2936 | state | `verslag` | 0 | ok |
| 2936 | state | `lijst` | 0 | ok |
| 3836 | highlight | `verslag` | 260 | uit |

**Tekstalternatief:** Drie echte taken, drie nieuwe regels. Verschijnt: Testverslag. Een antwoord reist van Bedrijfsassistent naar Testverslag. Testverslag leidt naar Kwaliteitslijst. Testverslag wordt gelukt. Kwaliteitslijst wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je kiest de drie taken voor je test. Welke drie?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows, assistent, verslag |

**Keuze:** Waarop test je je assistent?

- **Drie taken die deze week af moeten, bij drie verschillende workflows, minstens één waar het eerder misging** ✓ — Niet de makkelijkste drie. Verstuur of gebruik het resultaat echt; een test waarvan het resultaat in een la verdwijnt, test niets. *(speelt 5 gebeurtenissen)*
- **Drie oefenvoorbeelden waarvan je weet dat ze goed gaan** ✗ — Dan bewijst het verslag niets. Het leerresultaat zit juist in de correcties die je nog moest maken; die worden de nieuwe regels. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Systeeminstructie, Bedrijfscontext, Toonprofiel, Kwaliteitslijst, Workflows, Bedrijfsassistent, Testverslag.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Kwaliteitslijst · Systeeminstructie, Systeeminstructie → Bedrijfscontext, Systeeminstructie → Toonprofiel, Systeeminstructie → Workflows, Systeeminstructie → Bedrijfsassistent, Bedrijfscontext → Bedrijfsassistent, Toonprofiel → Bedrijfsassistent, Workflows → Bedrijfsassistent, Bedrijfsassistent → Testverslag, Testverslag → Kwaliteitslijst

**Uitleg**

Vijf onderdelen, één assistent: bedrijfscontext en toonvoorbeelden als kennis, toonregels en kwaliteitslijst in de systeeminstructie, workflows aanroepbaar. Test op drie echte taken waarvan je het resultaat echt gebruikt. Elke correctie die je zelf nog maakt, wordt een regel. Geen klantgegevens in de assistent. Bewaar de bestanden los van de tool: de map is de assistent, niet het abonnement.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op instructie, context, toon, lijst, workflows, assistent, verslag |
| 120 | travel | `instructie>assistent` | 1300 | 1× request |
| 380 | travel | `context>assistent` | 1300 | 1× request |
| 640 | travel | `toon>assistent` | 1300 | 1× request |
| 900 | travel | `workflows>assistent` | 1300 | 1× request |
| 1160 | travel | `assistent>verslag` | 1300 | 1× request |
| 1420 | state | `instructie` | 0 | ok |
| 1420 | state | `context` | 0 | ok |
| 1420 | state | `toon` | 0 | ok |
| 1420 | state | `lijst` | 0 | ok |
| 1420 | state | `workflows` | 0 | ok |
| 1420 | state | `assistent` | 0 | ok |
| 1420 | state | `verslag` | 0 | ok |

**Tekstalternatief:** Samengevat. Kwaliteitslijst hoort bij Systeeminstructie. Systeeminstructie leidt naar Bedrijfscontext. Systeeminstructie leidt naar Toonprofiel. Systeeminstructie leidt naar Workflows. Een vraag reist van Systeeminstructie naar Bedrijfsassistent. Een vraag reist van Bedrijfscontext naar Bedrijfsassistent. Een vraag reist van Toonprofiel naar Bedrijfsassistent. Een vraag reist van Workflows naar Bedrijfsassistent. Een vraag reist van Bedrijfsassistent naar Testverslag. Testverslag leidt naar Kwaliteitslijst. Systeeminstructie wordt gelukt. Bedrijfscontext wordt gelukt. Toonprofiel wordt gelukt. Kwaliteitslijst wordt gelukt. Workflows wordt gelukt. Bedrijfsassistent wordt gelukt. Testverslag wordt gelukt.
