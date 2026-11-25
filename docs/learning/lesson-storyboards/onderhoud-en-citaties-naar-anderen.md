# Storyboard — Onderhoud en citaties naar anderen

Scène `onderhoud-en-citaties-naar-anderen` · versie 1 · les: seo-geo-ai-search/onderhoud-en-citaties-naar-anderen · SEO + GEO: gevonden worden in Google én AI · module "Content die wordt gebruikt als bron"

Gegenereerd uit `src/content/scenes/onderhoud-en-citaties-naar-anderen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom zichtbaar onderhoud een signaal is voor systemen én mensen, en hoe je het in een kwartier per kwartaal bijhoudt.
- Waarom verwijzen naar betrouwbare bronnen je positie versterkt in plaats van verzwakt.
- Hoe je citeert zonder je pagina in een literatuurlijst te veranderen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `pagina` | Artikel | Bronpagina | Mira: artikel over feedback | (-13.68, 1.68) | — |
| `datum` | Agenda | Controledatum | plus wat er veranderde | (-8.56, -3.44) | — |
| `markup` | Fragmenten | dateModified | gelijk aan de zichtbare datum | (-3.44, -8.56) | — |
| `eigen` | Spreadsheet | Eigen cijfers | van 48 naar 60 trajecten | (1.68, -13.68) | — |
| `extern` | Document | Externe bron | naam, jaar en link | (11.12, 0.88) | — |
| `ronde` | Workflow | Kwartaalronde | een kwartier per bronpagina | (6, 6) | — |
| `systeem` | Ophalen | AI-systeem | ziet het verschil | (0.88, 11.12) | — |

## Verbindingen

`pagina` → `systeem` · `datum` → `pagina` · `markup` → `datum` · `eigen` → `pagina` · `pagina` → `extern` · `ronde` → `pagina`

## Stappen

### 1. Zonder datum, zonder bron

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** Bronpagina, AI-systeem, Bronpagina → AI-systeem

**Uitleg**

Een pagina zonder datum kan drie jaar oud zijn; een systeem weet dat niet en een klant ook niet. Een pagina die beweert zonder te verwijzen, vraagt om vertrouwen zonder het te verdienen. Beide zijn in een uur te repareren, en beide worden door bijna elk MKB-bedrijf overgeslagen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem |
| 398 | draw | `pagina>systeem` | 600 |  |
| 998 | travel | `pagina>systeem` | 1300 | 1× data |
| 2378 | state | `systeem` | 0 | warn |

**Tekstalternatief:** Zonder datum, zonder bron. Verschijnt: Bronpagina, AI-systeem. Een pakketje data reist van Bronpagina naar AI-systeem. AI-systeem wordt een waarschuwing.

### 2. Twee signalen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Controledatum, Externe bron

**Uitleg**

Een bron is pas een bron als hij actueel is en op iets rust. Dat zijn twee aparte signalen: versheid (zichtbaar bijgewerkt, met datum) en verwijzingen (rust op bronnen die je noemt).

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `datum` | 560 | van below |
| 90 | enter | `extern` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, datum, extern |
| 398 | state | `systeem` | 0 | idle |

**Tekstalternatief:** Twee signalen. Verschijnt: Controledatum, Externe bron. AI-systeem wordt rustig.

### 3. Versheid: datum, markup, wijzigingsregel

**Soort:** Techniek · **duur tijdlijn:** 1670 ms · **wat verandert:** dateModified, Controledatum · Bronpagina, dateModified · Controledatum

**Uitleg**

Versheid is niet 'elke week iets nieuws publiceren'. Het is laten zien dat wat er staat nog klopt. Een zichtbare controledatum, niet alleen de publicatiedatum. Dezelfde datum als dateModified in de markup. En één regel wat er veranderd is, zodat de datum niet automatisch opgehoogd lijkt.

> **Niet de datum aanpassen zonder iets te veranderen.** Een script dat elke maand de datum ophoogt terwijl de inhoud gelijk blijft, is precies het soort truc dat systemen leren herkennen. Als er niets veranderde, is 'gecontroleerd, nog actueel' ook een eerlijke regel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `markup` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, datum, extern, markup |
| 308 | draw | `datum>pagina` | 561 |  |
| 989 | draw | `markup>datum` | 561 |  |
| 1670 | state | `datum` | 0 | ok |
| 1670 | state | `markup` | 0 | ok |

**Tekstalternatief:** Versheid: datum, markup, wijzigingsregel. Verschijnt: dateModified. Controledatum hoort bij Bronpagina. dateModified hoort bij Controledatum. Controledatum wordt gelukt. dateModified wordt gelukt.

### 4. Verwijzen naar anderen

**Soort:** Techniek · **duur tijdlijn:** 3008 ms · **wat verandert:** Eigen cijfers, Eigen cijfers → Bronpagina, Bronpagina → Externe bron

**Uitleg**

Een bewering met een bron is controleerbaar; een bewering zonder bron is een mening. Citeer publieke instanties, onderzoeksinstellingen, branchenormen, de fabrikant voor specificaties. Niet: pagina's van concurrenten, blogs zonder auteur, of 'onderzoek toont aan' zonder te zeggen welk.
Citeer in de tekst, met naam en jaar, en waar mogelijk een link naar de precieze pagina.

> **Mira: eigen cijfer naast een externe bron.** 'In mijn praktijk kwam 34 van de 60 startende leidinggevenden met feedback geven als eerste vraag.' Daarnaast een rapport met naam en jaar, en eerlijk over het verschil. Eigen bewijs, externe bron, en de grens ertussen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eigen` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, datum, extern, markup, eigen |
| 308 | draw | `eigen>pagina` | 600 |  |
| 908 | travel | `eigen>pagina` | 1300 | 1× data |
| 2288 | draw | `pagina>extern` | 600 |  |
| 3008 | state | `eigen` | 0 | ok |
| 3008 | state | `extern` | 0 | ok |

**Tekstalternatief:** Verwijzen naar anderen. Verschijnt: Eigen cijfers. Een pakketje data reist van Eigen cijfers naar Bronpagina. Bronpagina leidt naar Externe bron. Eigen cijfers wordt gelukt. Externe bron wordt gelukt.

### 5. Een kwartier per kwartaal

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Kwartaalronde, Kwartaalronde → Bronpagina

**Uitleg**

Per bronpagina, bij de meeste bedrijven drie tot vijf: lees hem als een klant, controleer elke externe link, voeg nieuwe eigen cijfers toe, pas de zichtbare datum en dateModified aan met de wijzigingsregel, en noteer de datum in je maandafspraak. Van Dijk voegt elk kwartaal de nieuwe opleveringen aan de tabel toe.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ronde` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, datum, extern, markup, eigen, ronde |
| 308 | highlight | `ronde` | 260 | aan |
| 308 | draw | `ronde>pagina` | 600 |  |
| 1028 | state | `ronde` | 0 | ok |
| 1028 | state | `pagina` | 0 | ok |
| 1928 | highlight | `ronde` | 260 | uit |

**Tekstalternatief:** Een kwartier per kwartaal. Verschijnt: Kwartaalronde. Kwartaalronde leidt naar Bronpagina. Kwartaalronde wordt gelukt. Bronpagina wordt gelukt.

### 6. Mira's artikel

**Soort:** Voorbeeld · **duur tijdlijn:** 2660 ms · **wat verandert:** Bronpagina → AI-systeem

**Uitleg**

Mira's artikel over feedback geven stond anderhalf jaar online zonder datum en zonder verwijzing. Ze schreef eronder: 'Laatst gecontroleerd: maart 2026. Cijfers bijgewerkt van 48 naar 60 trajecten.' In de tekst voegde ze één verwijzing toe naar een publiek rapport, met jaar en link. Een half uur werk.

> **Mira Coaching.** In de meetronde twee maanden later werd het artikel voor het eerst geciteerd; of dat hierdoor kwam, kan ze niet bewijzen. Dat het niet eerder gebeurde, weet ze wel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, datum, extern, markup, eigen, ronde |
| 120 | highlight | `pagina` | 260 | aan |
| 120 | travel | `pagina>systeem` | 1300 | 1× data |
| 1500 | state | `pagina` | 0 | ok |
| 1500 | state | `systeem` | 0 | ok |
| 2400 | highlight | `pagina` | 260 | uit |

**Tekstalternatief:** Mira's artikel. Een pakketje data reist van Bronpagina naar AI-systeem. Bronpagina wordt gelukt. AI-systeem wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een pagina toont 'Gepubliceerd: 2021'. Wat zegt dat over actualiteit?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, datum, extern, markup, eigen, ronde |

**Keuze:** Wat doe je met die pagina?

- **Niets: voeg een controledatum met wijzigingsregel toe en houd dateModified gelijk** ✓ — De pagina kan daarna tien keer gecontroleerd zijn, of nooit. De controledatum zegt het, de wijzigingsregel bewijst het, en de markup zegt hetzelfde. *(speelt 3 gebeurtenissen)*
- **Dat hij oud is: zet er de datum van vandaag op** ✗ — De datum aanpassen zonder te controleren is precies het soort truc dat systemen leren herkennen en dat lezers verliest. Pas hem aan als je echt hebt gecontroleerd. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Bronpagina, AI-systeem, Controledatum, Externe bron, dateModified, Eigen cijfers, Kwartaalronde.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Bronpagina → AI-systeem, Controledatum · Bronpagina, dateModified · Controledatum, Eigen cijfers → Bronpagina, Bronpagina → Externe bron, Kwartaalronde → Bronpagina

**Uitleg**

Versheid is zichtbaar onderhoud: controledatum, dateModified gelijk, één regel wat er veranderde. Nooit de datum ophogen zonder controle. Verwijzen naar betrouwbare bronnen maakt je beweringen controleerbaar en versterkt je positie. Citeer met naam, jaar en link, in de tekst. Een kwartier per kwartaal per bronpagina, genoteerd in je maandafspraak.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, datum, extern, markup, eigen, ronde |
| 120 | travel | `pagina>systeem` | 1300 | 1× request |
| 380 | travel | `eigen>pagina` | 1300 | 1× request |
| 640 | state | `pagina` | 0 | ok |
| 640 | state | `datum` | 0 | ok |
| 640 | state | `markup` | 0 | ok |
| 640 | state | `eigen` | 0 | ok |
| 640 | state | `extern` | 0 | ok |
| 640 | state | `ronde` | 0 | ok |
| 640 | state | `systeem` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Bronpagina naar AI-systeem. Controledatum hoort bij Bronpagina. dateModified hoort bij Controledatum. Een vraag reist van Eigen cijfers naar Bronpagina. Bronpagina leidt naar Externe bron. Kwartaalronde leidt naar Bronpagina. Bronpagina wordt gelukt. Controledatum wordt gelukt. dateModified wordt gelukt. Eigen cijfers wordt gelukt. Externe bron wordt gelukt. Kwartaalronde wordt gelukt. AI-systeem wordt gelukt.
