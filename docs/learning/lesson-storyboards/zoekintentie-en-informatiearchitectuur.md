# Storyboard — Van zoekterm naar één plek

Scène `zoekintentie-en-informatiearchitectuur` · versie 1 · les: seo-geo-ai-search/zoekintentie-en-informatiearchitectuur · SEO + GEO: gevonden worden in Google én AI · module "SEO-fundamenten blijven belangrijk"

Gegenereerd uit `src/content/scenes/zoekintentie-en-informatiearchitectuur.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe je de vraag achter een zoekterm herkent, en waarom die vraag je pagina bepaalt.
- De vier intentietypes en wat elk vraagt van een pagina.
- Hoe je je site indeelt zodat elke vraag één duidelijke plek heeft.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `zoekterm` | Prompt | Zoekterm |  | (-11, -2.6) | — |
| `intentie` | Beslissing | Intentie | begrijpen, vergelijken, regelen | (-6.8, -6.8) | — |
| `systeem` | AI-assistent | Antwoordmachine | zoekt het beste antwoord | (-2.6, -11) | — |
| `uitleg` | Artikel | Uitlegpagina | informationeel | (4.2, -4.2) | — |
| `vergelijking` | Spreadsheet | Vergelijking | vergelijkend | (0, 0) | — |
| `dienst` | Website | Dienstpagina | transactioneel | (-4.2, 4.2) | — |
| `overzicht` | Componenten | Overzicht |  | (6.8, 6.8) | — |

## Verbindingen

`zoekterm` → `systeem` · `zoekterm` → `intentie` · `intentie` → `uitleg` · `intentie` → `vergelijking` · `intentie` → `dienst` · `uitleg` → `systeem` · `overzicht` → `uitleg` · `overzicht` → `vergelijking` · `overzicht` → `dienst`

## Stappen

### 1. Een pagina die "Diensten" heet

**Soort:** Probleem · **duur tijdlijn:** 2468 ms · **wat verandert:** Zoekterm, Antwoordmachine, Overzicht, Zoekterm → Antwoordmachine

**Uitleg**

De meeste MKB-websites zijn ingedeeld naar hoe het bedrijf over zichzelf denkt: Home, Over ons, Diensten, Projecten, Contact. Klanten zoeken niet zo. Voor antwoordmachines is dat een uitsluiting: een systeem dat zoekt naar het beste antwoord op een specifieke vraag, slaat een pagina die "Diensten" heet over.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zoekterm` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 180 | enter | `overzicht` | 560 | van below |
| 0 | focus | `camera` | 900 | op zoekterm, systeem, overzicht |
| 488 | draw | `zoekterm>systeem` | 600 |  |
| 1088 | travel | `zoekterm>systeem` | 1300 | 1× request |
| 2468 | state | `overzicht` | 0 | warn |

**Tekstalternatief:** Een pagina die "Diensten" heet. Verschijnt: Zoekterm, Antwoordmachine, Overzicht. Een vraag reist van Zoekterm naar Antwoordmachine. Overzicht wordt een waarschuwing.

### 2. Zoekintentie: het doel achter de woorden

**Soort:** Idee · **duur tijdlijn:** 1028 ms · **wat verandert:** Intentie, Zoekterm → Intentie

**Uitleg**

Zoekintentie is het doel dat iemand heeft wanneer hij zoekt of een vraag stelt: iets begrijpen, iets vergelijken, iets kopen of iemand vinden. "Warmtepomp" kan zijn: wat is het, wat kost het, welke past bij mij, wie installeert hem bij mij in de buurt. Vier vragen, vier verschillende antwoorden, en dus vier verschillende pagina's.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `intentie` | 560 | van below |
| 0 | focus | `camera` | 900 | op zoekterm, intentie, systeem |
| 308 | draw | `zoekterm>intentie` | 600 |  |
| 1028 | state | `intentie` | 0 | busy |
| 1028 | state | `overzicht` | 0 | idle |

**Tekstalternatief:** Zoekintentie: het doel achter de woorden. Verschijnt: Intentie. Zoekterm leidt naar Intentie. Intentie wordt bezig. Overzicht wordt rustig.

### 3. Elke intentie vraagt een andere pagina

**Soort:** Techniek · **duur tijdlijn:** 2648 ms · **wat verandert:** Uitlegpagina, Vergelijking, Dienstpagina, Intentie → Uitlegpagina, Intentie → Vergelijking, Intentie → Dienstpagina

**Uitleg**

Informationeel: "Hoe werkt een hybride warmtepomp?" Vraagt om uitleg, zonder verkooppraat. Vergelijkend: "Hybride of volledig elektrisch bij een woning uit 1985?" Vraagt om criteria, voorbeelden, een eerlijk oordeel. Transactioneel: "Warmtepomp laten installeren Amersfoort offerte." Vraagt om prijsindicatie, werkwijze en een duidelijke volgende stap.
Navigationeel: "Van Dijk Installatie openingstijden." Vraagt om een vindbare, correcte bedrijfspagina. Eén pagina die alles een beetje doet, beantwoordt geen van de vier goed.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitleg` | 560 | van below |
| 90 | enter | `vergelijking` | 560 | van below |
| 180 | enter | `dienst` | 560 | van below |
| 0 | focus | `camera` | 900 | op zoekterm, systeem, overzicht, intentie, uitleg, vergelijking, dienst |
| 488 | draw | `intentie>uitleg` | 600 |  |
| 1208 | draw | `intentie>vergelijking` | 600 |  |
| 1928 | draw | `intentie>dienst` | 600 |  |
| 2648 | state | `intentie` | 0 | ok |
| 2648 | state | `uitleg` | 0 | ok |
| 2648 | state | `vergelijking` | 0 | ok |
| 2648 | state | `dienst` | 0 | ok |

**Tekstalternatief:** Elke intentie vraagt een andere pagina. Verschijnt: Uitlegpagina, Vergelijking, Dienstpagina. Intentie leidt naar Uitlegpagina. Intentie leidt naar Vergelijking. Intentie leidt naar Dienstpagina. Intentie wordt gelukt. Uitlegpagina wordt gelukt. Vergelijking wordt gelukt. Dienstpagina wordt gelukt.

### 4. Antwoordmachines matchen ook

**Soort:** Techniek · **duur tijdlijn:** 4640 ms · **wat verandert:** Zoekterm → Antwoordmachine, Uitlegpagina → Antwoordmachine

**Uitleg**

Antwoordmachines maken dit onderscheid ook, impliciet. Een informatieve vraag krijgt een uitleg met bronnen die uitleggen. Een vraag naar een aanbieder krijgt namen van aanbieders. Een pagina die de intentie niet matcht, komt in geen van beide antwoorden terecht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zoekterm, systeem, overzicht, intentie, uitleg, vergelijking, dienst |
| 120 | highlight | `uitleg` | 260 | aan |
| 120 | travel | `zoekterm>systeem` | 1300 | 1× request |
| 1500 | draw | `uitleg>systeem` | 600 |  |
| 2100 | travel | `uitleg>systeem` | 1300 | 1× data |
| 3480 | state | `systeem` | 0 | ok |
| 3480 | state | `vergelijking` | 0 | waiting |
| 3480 | state | `dienst` | 0 | waiting |
| 4380 | highlight | `uitleg` | 260 | uit |

**Tekstalternatief:** Antwoordmachines matchen ook. Een vraag reist van Zoekterm naar Antwoordmachine. Een pakketje data reist van Uitlegpagina naar Antwoordmachine. Antwoordmachine wordt gelukt.

### 5. Elke vraag één plek

**Soort:** Techniek · **duur tijdlijn:** 2280 ms · **wat verandert:** Overzicht · Uitlegpagina, Overzicht · Vergelijking, Overzicht · Dienstpagina

**Uitleg**

Eén onderwerp per pagina, één pagina per onderwerp. Als twee pagina's dezelfde vraag beantwoorden, concurreren ze met elkaar en wint er meestal geen.
Structuur volgt vragen, niet afdelingen. Je mag een overzichtspagina hebben, maar de pagina's eronder heten naar wat klanten zoeken. De hiërarchie is zichtbaar in URL's, broodkruimels en interne links.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op overzicht, uitleg, vergelijking, dienst |
| 120 | draw | `overzicht>uitleg` | 600 |  |
| 840 | draw | `overzicht>vergelijking` | 600 |  |
| 1560 | draw | `overzicht>dienst` | 600 |  |
| 2280 | state | `overzicht` | 0 | ok |
| 2280 | state | `vergelijking` | 0 | ok |
| 2280 | state | `dienst` | 0 | ok |

**Tekstalternatief:** Elke vraag één plek. Overzicht hoort bij Uitlegpagina. Overzicht hoort bij Vergelijking. Overzicht hoort bij Dienstpagina. Overzicht wordt gelukt. Vergelijking wordt gelukt. Dienstpagina wordt gelukt.

### 6. Mira: drie vragen, drie pagina's

**Soort:** Voorbeeld · **duur tijdlijn:** 1640 ms · **wat verandert:** Intentie → Uitlegpagina, Intentie → Vergelijking, Intentie → Dienstpagina

**Uitleg**

Mira's pagina Coaching beschreef haar aanpak in zes alinea's. Nette tekst, maar welke vraag beantwoordde hij? Geen enkele specifiek. Ze schreef op welke vragen haar klanten stellen vóór ze bellen.
Drie vragen, drie pagina's, elk met de vraag als uitgangspunt. De pagina Coaching bleef bestaan als overzicht met links naar de drie. Geen nieuwe dienst, geen nieuwe tekst over haarzelf.

> **De drie vragen van Mira.** "Ik ben net leidinggevende en loop vast, is coaching dan zinvol?" (informationeel). "Wat is het verschil tussen loopbaancoaching en een leiderschapstraining?" (vergelijkend). "Wat kost een coachingstraject en hoe lang duurt het?" (transactioneel).

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zoekterm, systeem, overzicht, intentie, uitleg, vergelijking, dienst |
| 120 | highlight | `overzicht` | 260 | aan |
| 480 | state | `uitleg` | 0 | ok |
| 480 | state | `vergelijking` | 0 | ok |
| 480 | state | `dienst` | 0 | ok |
| 480 | state | `overzicht` | 0 | ok |
| 1380 | highlight | `overzicht` | 260 | uit |

**Tekstalternatief:** Mira: drie vragen, drie pagina's. Intentie leidt naar Uitlegpagina. Intentie leidt naar Vergelijking. Intentie leidt naar Dienstpagina. Uitlegpagina wordt gelukt. Vergelijking wordt gelukt. Dienstpagina wordt gelukt. Overzicht wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Twee pagina's op je site beantwoorden dezelfde vraag. Wat is het probleem?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zoekterm, systeem, overzicht, intentie, uitleg, vergelijking, dienst |

**Keuze:** Twee pagina's, één vraag. Wat gebeurt er?

- **Ze concurreren met elkaar en geen van beide beantwoordt de vraag volledig** ✓ — Crawlers en systemen weten niet welke de bron moet zijn. Samenvoegen of kiezen: één onderwerp per pagina, één pagina per onderwerp. *(speelt 4 gebeurtenissen)*
- **Niets: twee pagina's geven dubbel zoveel kans om gekozen te worden** ✗ — Als twee pagina's dezelfde vraag beantwoorden, wint er meestal geen. Het systeem weet niet welke de bron moet zijn. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Zoekterm, Antwoordmachine, Overzicht, Intentie, Uitlegpagina, Vergelijking, Dienstpagina.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Zoekterm → Antwoordmachine, Zoekterm → Intentie, Intentie → Uitlegpagina, Intentie → Vergelijking, Intentie → Dienstpagina, Uitlegpagina → Antwoordmachine, Overzicht · Uitlegpagina, Overzicht · Vergelijking, Overzicht · Dienstpagina

**Uitleg**

Zoekintentie is het doel achter de woorden: begrijpen, vergelijken, regelen of vinden. Elke intentie vraagt om een ander soort pagina; één pagina voor alles beantwoordt niets goed. Deel je site in naar vragen van klanten, niet naar afdelingen van het bedrijf. Eén onderwerp per pagina, één pagina per onderwerp, en een zichtbare hiërarchie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op zoekterm, systeem, overzicht, intentie, uitleg, vergelijking, dienst |
| 120 | travel | `zoekterm>systeem` | 1300 | 1× request |
| 380 | travel | `uitleg>systeem` | 1300 | 1× request |
| 640 | state | `zoekterm` | 0 | ok |
| 640 | state | `intentie` | 0 | ok |
| 640 | state | `systeem` | 0 | ok |
| 640 | state | `uitleg` | 0 | ok |
| 640 | state | `vergelijking` | 0 | ok |
| 640 | state | `dienst` | 0 | ok |
| 640 | state | `overzicht` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Zoekterm naar Antwoordmachine. Zoekterm leidt naar Intentie. Intentie leidt naar Uitlegpagina. Intentie leidt naar Vergelijking. Intentie leidt naar Dienstpagina. Een vraag reist van Uitlegpagina naar Antwoordmachine. Overzicht hoort bij Uitlegpagina. Overzicht hoort bij Vergelijking. Overzicht hoort bij Dienstpagina. Zoekterm wordt gelukt. Intentie wordt gelukt. Antwoordmachine wordt gelukt. Uitlegpagina wordt gelukt. Vergelijking wordt gelukt. Dienstpagina wordt gelukt. Overzicht wordt gelukt.
