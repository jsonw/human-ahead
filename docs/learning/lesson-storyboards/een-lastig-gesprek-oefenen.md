# Storyboard — Een lastig gesprek oefenen

Scène `een-lastig-gesprek-oefenen` · versie 1 · les: ai-assistenten/een-lastig-gesprek-oefenen · Werken met ChatGPT, Claude & AI-assistenten · module "AI als sparringpartner"

Gegenereerd uit `src/content/scenes/een-lastig-gesprek-oefenen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een rolinstructie die de ander beschrijft als rol, zonder naam of herleidbare details.
- Een tegenspeler die niet snel toegeeft en in korte beurten praat.
- Een nabespreking en drie zinnen in je eigen woorden: opening, antwoord op het gevreesde bezwaar, afsluiting.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Ondernemer | Jij | Mira, stelt het gesprek drie weken uit | (-13.98, 3.66) | — |
| `doel` | Document | Doel | controleerbaar, in één zin | (-8.1, -2.22) | — |
| `rol` | Prompt | Rolinstructie | vriendelijk maar ontwijkend, voelt zich snel afgewezen | (-2.22, -8.1) | — |
| `grens` | Grens | Geen naam | een rol, geen herleidbare details | (3.66, -13.98) | — |
| `tegenspeler` | AI-assistent | Tegenspeler | geeft niet snel toe | (11.04, -0.72) | — |
| `nabespreking` | Samenvatting | Nabespreking | 'eindelijk zegt iemand het hardop' | (5.16, 5.16) | — |
| `zinnen` | Fragmenten | Drie zinnen | opening, bezwaar, afsluiting | (-0.72, 11.04) | — |

## Verbindingen

`doel` → `jij` · `grens` → `rol` · `rol` → `tegenspeler` · `jij` → `tegenspeler` · `tegenspeler` → `nabespreking` · `nabespreking` → `zinnen`

## Stappen

### 1. Een tegenspeler die niets kost

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Jij, Tegenspeler

**Uitleg**

Er is een gesprek dat je uitstelt. Je weet ongeveer wat je wilt zeggen en je hebt geen idee hoe de ander reageert. Een assistent kan die ander spelen, zo vaak als je wilt, zonder dat het iets kost als het misgaat. Rollenspel met een assistent is veilig, herhaalbaar en verrassend realistisch, zolang je de rol goed instrueert.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `tegenspeler` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, tegenspeler |

**Tekstalternatief:** Een tegenspeler die niets kost. Verschijnt: Jij, Tegenspeler.

### 2. Kies het gesprek en je doel

**Soort:** Techniek · **duur tijdlijn:** 2116 ms · **wat verandert:** Doel, Doel · Jij

**Uitleg**

Kies het gesprek waar je het meest tegenop ziet. Schrijf in één zin op wat je aan het eind wilt hebben. Niet 'dat het goed gaat' maar iets controleerbaars: 'de klant zegt toe het openstaande bedrag binnen twee weken te betalen'. Schrijf ook op wat je het meest vreest dat de ander zegt. Dat moment komt in het rollenspel, en dan ben je er klaar voor.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `doel` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, tegenspeler, doel |
| 308 | highlight | `doel` | 260 | aan |
| 308 | draw | `doel>jij` | 528 |  |
| 956 | state | `doel` | 0 | ok |
| 1856 | highlight | `doel` | 260 | uit |

**Tekstalternatief:** Kies het gesprek en je doel. Verschijnt: Doel. Doel hoort bij Jij. Doel wordt gelukt.

### 3. Schrijf de rolinstructie

**Soort:** Techniek · **duur tijdlijn:** 3026 ms · **wat verandert:** Geen naam, Rolinstructie, Geen naam · Rolinstructie, Rolinstructie → Tegenspeler

**Uitleg**

Een goede tegenspeler heeft vier dingen nodig: wie hij is, wat hij wil, waar hij geïrriteerd over is, en hoe hij zich gedraagt. Twee instructies maken het verschil tussen een oefening en een theaterstuk. Het model mag niet te snel toegeven. En één reactie per beurt, van realistische lengte: mensen praten in twee of drie zinnen, niet in alinea's.

> **Beschrijf de ander, noem hem niet.** Geen naam, geen bedrijfsnaam, geen details die naar iemand te herleiden zijn. Beschrijf de rol. Dat is genoeg voor een realistisch gesprek en het houdt persoonsgegevens buiten een tool waar ze niet horen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `grens` | 560 | van below |
| 90 | enter | `rol` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, tegenspeler, doel, grens, rol |
| 398 | draw | `grens>rol` | 528 |  |
| 1046 | draw | `rol>tegenspeler` | 600 |  |
| 1646 | travel | `rol>tegenspeler` | 1300 | 1× request |
| 3026 | state | `rol` | 0 | ok |
| 3026 | state | `grens` | 0 | ok |

**Tekstalternatief:** Schrijf de rolinstructie. Verschijnt: Geen naam, Rolinstructie. Geen naam hoort bij Rolinstructie. Een vraag reist van Rolinstructie naar Tegenspeler. Rolinstructie wordt gelukt. Geen naam wordt gelukt.

### 4. Voer het gesprek, twee keer

**Soort:** Techniek · **duur tijdlijn:** 2380 ms · **wat verandert:** Jij → Tegenspeler

**Uitleg**

Typ wat je echt zou zeggen. Niet de nette versie; de versie die je onder spanning zou zeggen. Stop pas als je je doel hebt bereikt, of als het gesprek vastloopt. Allebei is goed. Doe het daarna nog een keer, in een nieuw gesprek, met dezelfde rolinstructie en één ding anders.

> **Als de tegenspeler boos of stil wordt.** Dit is het moment waarvoor je oefent. Let op wat je eerste reflex is: verdedigen, toegeven, uitleggen, van onderwerp veranderen. Schrijf die reflex na het gesprek op.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, tegenspeler, doel, grens, rol |
| 120 | draw | `jij>tegenspeler` | 600 |  |
| 720 | travel | `jij>tegenspeler` | 1300 | 3× request |
| 2380 | state | `tegenspeler` | 0 | busy |
| 2380 | state | `jij` | 0 | busy |

**Tekstalternatief:** Voer het gesprek, twee keer. Een vraag reist van Jij naar Tegenspeler. Tegenspeler wordt bezig. Jij wordt bezig.

### 5. Vraag een nabespreking

**Soort:** Techniek · **duur tijdlijn:** 3376 ms · **wat verandert:** Nabespreking, Tegenspeler → Nabespreking

**Uitleg**

Zeg 'stop' en laat het model uit zijn rol stappen. Vraag: op welk moment was ik het overtuigendst? Op welk moment verloor ik je? Wat dacht je als tegenspeler maar zei je niet? Welke ene zin van mij zou de echte persoon zich morgen nog herinneren? Vraag drie is de belangrijkste. Een echte klant vertelt je nooit wat hij dacht maar niet zei. De assistent wel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nabespreking` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, tegenspeler, doel, grens, rol, nabespreking |
| 308 | highlight | `nabespreking` | 260 | aan |
| 308 | draw | `tegenspeler>nabespreking` | 528 |  |
| 836 | travel | `tegenspeler>nabespreking` | 1300 | 1× response |
| 2216 | state | `jij` | 0 | idle |
| 2216 | state | `tegenspeler` | 0 | ok |
| 2216 | state | `nabespreking` | 0 | ok |
| 3116 | highlight | `nabespreking` | 260 | uit |

**Tekstalternatief:** Vraag een nabespreking. Verschijnt: Nabespreking. Een antwoord reist van Tegenspeler naar Nabespreking. Jij wordt rustig. Tegenspeler wordt gelukt. Nabespreking wordt gelukt.

### 6. Mira: de stilte laten staan

**Soort:** Voorbeeld · **duur tijdlijn:** 3716 ms · **wat verandert:** Drie zinnen, Jij → Tegenspeler, Tegenspeler → Nabespreking, Nabespreking → Drie zinnen

**Uitleg**

Mira moet een cliënt vertellen dat ze het traject beëindigt. In het eerste rollenspel geeft ze binnen vier beurten toe en biedt een pauze aan in plaats van een einde. Haar reflex is bekend. In het tweede gesprek benoemt ze in haar openingszin dat ze stopt en waarom, en laat ze de stilte staan.
De nabespreking op vraag drie: 'Ik dacht: eindelijk zegt iemand het hardop.' Daaruit haalt ze drie zinnen in haar eigen woorden: haar opening, haar antwoord op het gevreesde bezwaar en haar afsluiting.

**Meetwaarden:** Het echte gesprek = twaalf minuten, een week later

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zinnen` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, tegenspeler, doel, grens, rol, nabespreking, zinnen |
| 308 | travel | `jij>tegenspeler` | 1300 | 1× request |
| 1688 | travel | `tegenspeler>nabespreking` | 1300 | 1× response |
| 3068 | draw | `nabespreking>zinnen` | 528 |  |
| 3716 | state | `nabespreking` | 0 | ok |
| 3716 | state | `zinnen` | 0 | ok |
| 3716 | state | `jij` | 0 | ok |

**Tekstalternatief:** Mira: de stilte laten staan. Verschijnt: Drie zinnen. Een vraag reist van Jij naar Tegenspeler. Een antwoord reist van Tegenspeler naar Nabespreking. Nabespreking leidt naar Drie zinnen. Nabespreking wordt gelukt. Drie zinnen wordt gelukt. Jij wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Na twee zinnen zegt de tegenspeler: 'Je hebt gelijk, ik betaal morgen.' Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, tegenspeler, doel, grens, rol, nabespreking, zinnen |

**Keuze:** De tegenspeler geeft meteen toe.

- **De rolinstructie aanscherpen: niet snel toegeven, alleen geleidelijk overtuigd raken** ✓ — Een tegenspeler die na twee zinnen toegeeft, leert je niets. Hij verandert alleen van standpunt als je iets zegt dat voor hem echt overtuigend is, en dan geleidelijk. *(speelt 5 gebeurtenissen)*
- **Stoppen: het doel is bereikt** ✗ — Dit is een theaterstuk, geen oefening. Het moment waarvoor je oefent, als de ander boos of stil wordt, is niet gekomen. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jij, Tegenspeler, Doel, Geen naam, Rolinstructie, Nabespreking, Drie zinnen.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Doel · Jij, Geen naam · Rolinstructie, Rolinstructie → Tegenspeler, Jij → Tegenspeler, Tegenspeler → Nabespreking, Nabespreking → Drie zinnen

**Uitleg**

Een assistent kan je lastigste gesprekspartner spelen, zo vaak als je wilt, zonder gevolgen. De rol werkt als hij wat wil, ergens over geïrriteerd is, niet snel toegeeft en in korte beurten praat. Beschrijf de ander als rol, nooit met naam of herleidbare details. De nabespreking is het leerresultaat, vooral de vraag wat de ander dacht maar niet zei.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, tegenspeler, doel, grens, rol, nabespreking, zinnen |
| 120 | travel | `rol>tegenspeler` | 1300 | 1× request |
| 380 | travel | `jij>tegenspeler` | 1300 | 1× request |
| 640 | travel | `tegenspeler>nabespreking` | 1300 | 1× request |
| 900 | state | `jij` | 0 | ok |
| 900 | state | `doel` | 0 | ok |
| 900 | state | `rol` | 0 | ok |
| 900 | state | `grens` | 0 | ok |
| 900 | state | `tegenspeler` | 0 | idle |
| 900 | state | `nabespreking` | 0 | ok |
| 900 | state | `zinnen` | 0 | ok |

**Tekstalternatief:** Samengevat. Doel hoort bij Jij. Geen naam hoort bij Rolinstructie. Een vraag reist van Rolinstructie naar Tegenspeler. Een vraag reist van Jij naar Tegenspeler. Een vraag reist van Tegenspeler naar Nabespreking. Nabespreking leidt naar Drie zinnen. Jij wordt gelukt. Doel wordt gelukt. Rolinstructie wordt gelukt. Geen naam wordt gelukt. Tegenspeler wordt rustig. Nabespreking wordt gelukt. Drie zinnen wordt gelukt.
