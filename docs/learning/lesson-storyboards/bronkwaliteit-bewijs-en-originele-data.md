# Storyboard — Van samenvatting naar bron

Scène `bronkwaliteit-bewijs-en-originele-data` · versie 1 · les: seo-geo-ai-search/bronkwaliteit-bewijs-en-originele-data · SEO + GEO: gevonden worden in Google én AI · module "GEO: Generative Engine Optimization"

Gegenereerd uit `src/content/scenes/bronkwaliteit-bewijs-en-originele-data.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom een samenvatting van andermans kennis geen reden is om jou te citeren.
- Drie soorten bewijs die bijna elk MKB-bedrijf al heeft en niet online zet.
- Hoe je eigen cijfers eerlijk presenteert, zonder ze groter te maken dan ze zijn.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `vijf` | Documenten | Vijf artikelen | wat anderen al schreven | (-10.86, 3.25) | — |
| `samenvatting` | Samenvatting | Samenvatting | netjes herschreven | (-6.16, -1.46) | — |
| `systeem` | AI-assistent | Antwoordmachine | zoekt nieuwe informatie | (-1.46, -6.16) | — |
| `cijfers` | Rapport | Eigen cijfers | 60 trajecten, 2022–2025 | (3.25, -10.86) | — |
| `extern` | Document | Externe bron | rapport met vindplaats | (8.51, -0.9) | — |
| `raamwerk` | Test | Eigen raamwerk | beslisboom, checklist | (3.81, 3.81) | — |
| `voorbeeld` | Artikel | Voorbeeld | rijtjeswoning uit 1972 | (-0.9, 8.51) | — |

## Verbindingen

`vijf` → `samenvatting` · `samenvatting` → `systeem` · `vijf` → `systeem` · `cijfers` → `systeem` · `voorbeeld` → `systeem` · `raamwerk` → `systeem` · `extern` → `cijfers`

## Stappen

### 1. Duizenden pagina's die hetzelfde zeggen

**Soort:** Probleem · **duur tijdlijn:** 4448 ms · **wat verandert:** Vijf artikelen, Samenvatting, Antwoordmachine, Vijf artikelen → Samenvatting, Samenvatting → Antwoordmachine

**Uitleg**

Een antwoordmachine heeft bij elke vraag duizenden pagina's die ongeveer hetzelfde zeggen. Ze zijn allemaal geschreven door iemand die eerst drie andere pagina's las. Daartussen valt een pagina met iets wat nergens anders staat op. Niet omdat het mooier is geschreven, maar omdat het nieuwe informatie bevat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vijf` | 560 | van below |
| 90 | enter | `samenvatting` | 560 | van below |
| 180 | enter | `systeem` | 560 | van below |
| 0 | focus | `camera` | 900 | op vijf, samenvatting, systeem |
| 488 | draw | `vijf>samenvatting` | 600 |  |
| 1088 | travel | `vijf>samenvatting` | 1300 | 1× data |
| 2468 | draw | `samenvatting>systeem` | 600 |  |
| 3068 | travel | `samenvatting>systeem` | 1300 | 1× data |
| 4448 | state | `samenvatting` | 0 | warn |

**Tekstalternatief:** Duizenden pagina's die hetzelfde zeggen. Verschijnt: Vijf artikelen, Samenvatting, Antwoordmachine. Een pakketje data reist van Vijf artikelen naar Samenvatting. Een pakketje data reist van Samenvatting naar Antwoordmachine. Samenvatting wordt een waarschuwing.

### 2. Jij bent een tussenstap

**Soort:** Idee · **duur tijdlijn:** 2100 ms · **wat verandert:** Vijf artikelen → Antwoordmachine

**Uitleg**

Bronkwaliteit is de mate waarin een pagina beweringen onderbouwt met iets controleerbaars. Als jouw pagina vijf andere artikelen samenvat, kan een systeem die vijf artikelen zelf lezen. Jij voegt niets toe; je bent een tussenstap. Als jouw pagina iets bevat wat uit jouw praktijk komt, is er geen andere plek om het te halen. Dan ben jij de bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vijf, samenvatting, systeem |
| 120 | draw | `vijf>systeem` | 600 |  |
| 720 | travel | `vijf>systeem` | 1300 | 1× data |
| 2100 | state | `systeem` | 0 | ok |
| 2100 | state | `samenvatting` | 0 | waiting |

**Tekstalternatief:** Jij bent een tussenstap. Een pakketje data reist van Vijf artikelen naar Antwoordmachine. Antwoordmachine wordt gelukt.

### 3. Drie soorten bewijs die je al hebt

**Soort:** Techniek · **duur tijdlijn:** 6428 ms · **wat verandert:** Eigen cijfers, Voorbeeld, Eigen raamwerk, Eigen cijfers → Antwoordmachine, Voorbeeld → Antwoordmachine, Eigen raamwerk → Antwoordmachine

**Uitleg**

Cijfers uit je eigen werk: geen onderzoeken, maar tellingen. Waardevol juist omdat niemand anders ze heeft. Voorbeelden met details: niet "veel ervaring met jaren-70-woningen" maar de rijtjeswoning uit 1972 met enkel glas op de eerste verdieping. Het detail maakt het controleerbaar.
Een eigen manier van kijken: een beslisboom, een checklist, een indeling in types die jij echt toepast. Een raamwerk met een naam wordt letterlijk geciteerd, omdat het verwijsbaar is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `cijfers` | 560 | van below |
| 90 | enter | `voorbeeld` | 560 | van below |
| 180 | enter | `raamwerk` | 560 | van below |
| 0 | focus | `camera` | 900 | op vijf, samenvatting, systeem, cijfers, voorbeeld, raamwerk |
| 488 | draw | `cijfers>systeem` | 600 |  |
| 1088 | travel | `cijfers>systeem` | 1300 | 1× data |
| 2468 | draw | `voorbeeld>systeem` | 600 |  |
| 3068 | travel | `voorbeeld>systeem` | 1300 | 1× data |
| 4448 | draw | `raamwerk>systeem` | 600 |  |
| 5048 | travel | `raamwerk>systeem` | 1300 | 1× data |
| 6428 | state | `cijfers` | 0 | ok |
| 6428 | state | `voorbeeld` | 0 | ok |
| 6428 | state | `raamwerk` | 0 | ok |

**Tekstalternatief:** Drie soorten bewijs die je al hebt. Verschijnt: Eigen cijfers, Voorbeeld, Eigen raamwerk. Een pakketje data reist van Eigen cijfers naar Antwoordmachine. Een pakketje data reist van Voorbeeld naar Antwoordmachine. Een pakketje data reist van Eigen raamwerk naar Antwoordmachine. Eigen cijfers wordt gelukt. Voorbeeld wordt gelukt. Eigen raamwerk wordt gelukt.

### 4. Bewijs van buiten telt ook

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Externe bron, Externe bron · Eigen cijfers

**Uitleg**

Verwijzen naar een betrouwbare externe bron (een rapport van een kennisinstituut, cijfers van een brancheorganisatie, een wettelijke regeling met vindplaats) is geen zwakte. Het laat zien dat je beweringen controleerbaar zijn. De combinatie werkt het best: een externe bron voor de algemene stelling, je eigen cijfers voor wat het in de praktijk betekent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `extern` | 560 | van below |
| 0 | focus | `camera` | 900 | op extern, cijfers, systeem |
| 308 | draw | `extern>cijfers` | 600 |  |
| 1028 | state | `extern` | 0 | ok |

**Tekstalternatief:** Bewijs van buiten telt ook. Verschijnt: Externe bron. Externe bron hoort bij Eigen cijfers. Externe bron wordt gelukt.

### 5. Eerlijk presenteren

**Soort:** Techniek · **duur tijdlijn:** 2660 ms · **wat verandert:** Eigen cijfers → Antwoordmachine

**Uitleg**

Noem de omvang: "in 38 van onze laatste 40 projecten" zegt iets anders dan "in 95% van de gevallen". Noem de periode en de context: wanneer, waar, bij welk type klant. Noem wat het niet zegt. Een systeem dat op zoek is naar betrouwbare bronnen, herkent precies deze voorzichtigheid als een kwaliteitssignaal. Een mens ook.

> **Kleiner, preciezer, geloofwaardiger.** Niet "onderzoek toont aan dat 95% van de woningen geschikt is", maar "in 38 van onze laatste 40 projecten in de regio Amersfoort (2024–2025) was een warmtepomp rendabel; de twee uitzonderingen waren vooroorlogse woningen zonder spouwmuur".

**Meetwaarden:** Omvang = 38 van 40 projecten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op cijfers, systeem, extern |
| 120 | highlight | `cijfers` | 260 | aan |
| 120 | travel | `cijfers>systeem` | 1300 | 1× data |
| 2400 | highlight | `cijfers` | 260 | uit |

**Tekstalternatief:** Eerlijk presenteren. Een pakketje data reist van Eigen cijfers naar Antwoordmachine.

### 6. Mira telt zestig trajecten

**Soort:** Voorbeeld · **duur tijdlijn:** 4040 ms · **wat verandert:** Vijf artikelen → Samenvatting, Eigen cijfers → Antwoordmachine

**Uitleg**

Mira's artikel "Waarom nieuwe leidinggevenden vastlopen" noemde zeven oorzaken uit de managementliteratuur. Het werd gelezen, maar nooit geciteerd: alles stond ook in de boeken waaruit ze het kende.
Van de laatste zestig trajecten had ze de aanleiding genoteerd. Drie oorzaken kwamen in meer dan de helft van de gevallen voor, en dat waren niet de drie die in de boeken bovenaan stonden. Ze herschreef het artikel rond die telling. Hetzelfde onderwerp, maar nu met iets wat alleen zij heeft.

> **Wat de telling niet zegt.** Haar klanten zijn dertigers in een eerste leidinggevende rol, dus de uitkomst zegt niets over ervaren managers. Precies die zin maakt het artikel betrouwbaarder.

**Meetwaarden:** Omvang = 60 trajecten, 2022–2025

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vijf, samenvatting, systeem, cijfers, voorbeeld, raamwerk, extern |
| 120 | highlight | `cijfers` | 260 | aan |
| 120 | travel | `vijf>samenvatting` | 1300 | 1× data |
| 1500 | travel | `cijfers>systeem` | 1300 | 1× data |
| 2880 | state | `samenvatting` | 0 | warn |
| 2880 | state | `cijfers` | 0 | ok |
| 2880 | state | `systeem` | 0 | ok |
| 3780 | highlight | `cijfers` | 260 | uit |

**Tekstalternatief:** Mira telt zestig trajecten. Een pakketje data reist van Vijf artikelen naar Samenvatting. Een pakketje data reist van Eigen cijfers naar Antwoordmachine. Samenvatting wordt een waarschuwing. Eigen cijfers wordt gelukt. Antwoordmachine wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Wat is er mis met "95% van de woningen is geschikt" als het om 38 van 40 eigen projecten gaat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vijf, samenvatting, systeem, cijfers, voorbeeld, raamwerk, extern |

**Keuze:** 38 van 40 als "95% van de woningen"?

- **Het presenteert een telling als onderzoek en verbergt omvang en context** ✓ — Daardoor klinkt het groter en minder betrouwbaar dan het eerlijke cijfer. Noem omvang, periode en context, en wat het niet zegt. *(speelt 4 gebeurtenissen)*
- **Niets: 95% is gewoon een nette afronding van 38 van 40** ✗ — Het eerste is controleerbaar en bescheiden; het tweede klinkt als een onderzoek dat het niet is. Voorzichtigheid is juist het kwaliteitssignaal. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Vijf artikelen, Samenvatting, Antwoordmachine, Eigen cijfers, Voorbeeld, Eigen raamwerk, Externe bron.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Vijf artikelen → Antwoordmachine, Eigen cijfers → Antwoordmachine, Voorbeeld → Antwoordmachine, Eigen raamwerk → Antwoordmachine, Externe bron · Eigen cijfers

**Uitleg**

Een pagina is bronwaardig als hij iets bevat dat alleen bij jou vandaan kan komen. Drie soorten bewijs liggen klaar in je dossiers: eigen cijfers, voorbeelden met details, een eigen raamwerk. Eerlijk presenteren: omvang, periode en context, en wat het niet zegt. Externe bronnen noemen versterkt je positie; samenvatten zonder eigen bijdrage verzwakt hem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vijf, samenvatting, systeem, cijfers, voorbeeld, raamwerk, extern |
| 120 | travel | `vijf>systeem` | 1300 | 1× request |
| 380 | travel | `cijfers>systeem` | 1300 | 1× request |
| 640 | travel | `voorbeeld>systeem` | 1300 | 1× request |
| 900 | travel | `raamwerk>systeem` | 1300 | 1× request |
| 1160 | state | `systeem` | 0 | ok |
| 1160 | state | `cijfers` | 0 | ok |
| 1160 | state | `extern` | 0 | ok |
| 1160 | state | `raamwerk` | 0 | ok |
| 1160 | state | `voorbeeld` | 0 | ok |
| 1160 | state | `samenvatting` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Vijf artikelen naar Antwoordmachine. Een vraag reist van Eigen cijfers naar Antwoordmachine. Een vraag reist van Voorbeeld naar Antwoordmachine. Een vraag reist van Eigen raamwerk naar Antwoordmachine. Externe bron hoort bij Eigen cijfers. Antwoordmachine wordt gelukt. Eigen cijfers wordt gelukt. Externe bron wordt gelukt. Eigen raamwerk wordt gelukt. Voorbeeld wordt gelukt.
