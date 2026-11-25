# Storyboard — Waarom deze pagina wél bronwaardig is

Scène `waarom-deze-pagina-wel-bronwaardig-is` · versie 1 · les: seo-geo-ai-search/waarom-deze-pagina-wel-bronwaardig-is · SEO + GEO: gevonden worden in Google én AI · module "Content die wordt gebruikt als bron"

Gegenereerd uit `src/content/scenes/waarom-deze-pagina-wel-bronwaardig-is.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe een pagina die in AI-antwoorden wordt geciteerd van boven naar beneden is opgebouwd, en waarom elk onderdeel er staat.
- Welke van de vier eigenschappen (directheid, bewijs, expertise, originele bijdrage) elk onderdeel bedient.
- Wat er aan deze pagina nog zwak is, zodat je niet denkt dat 'goed' hetzelfde is als 'af'.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `oud` | Website | Oude pagina | 'Warmtepompen', vakmanschap | (-13.68, 1.68) | — |
| `antwoord` | Document | Kop en antwoord | vraag, dan twee zinnen | (-8.56, -3.44) | — |
| `nieuw` | Artikel | Huidige pagina | Van Dijk, warmtepompen | (-3.44, -8.56) | — |
| `systeem` | Ophalen | AI-systeem | citeert de eerste alinea | (1.68, -13.68) | — |
| `tabel` | Spreadsheet | Tabel | veertig eigen projecten | (11.12, 0.88) | — |
| `auteur` | Medewerker | Auteur | Kees Brouwer, 140 warmtepompen | (6, 6) | — |
| `datum` | Agenda | Datum en stap | gecontroleerd, één knop | (0.88, 11.12) | — |

## Verbindingen

`nieuw` → `systeem` · `oud` → `systeem` · `oud` → `nieuw` · `antwoord` → `nieuw` · `tabel` → `nieuw` · `auteur` → `nieuw` · `datum` → `nieuw`

## Stappen

### 1. Een gewone pagina die geciteerd wordt

**Soort:** Idee · **duur tijdlijn:** 2339 ms · **wat verandert:** Huidige pagina, AI-systeem, Huidige pagina → AI-systeem

**Uitleg**

We nemen de warmtepomppagina van Van Dijk Installatie uit elkaar. Die pagina trekt twee derde van alle AI-verkeer van het bedrijf, en in de nulmeting was het de enige pagina die geciteerd werd. Het is een gewone pagina van een gewoon installatiebedrijf; dat is precies waarom hij geschikt is.

> **Van Dijk Installatie.** De pagina heet 'Is een warmtepomp zinvol voor mijn woning uit de jaren 80?' en is herschreven vanuit een pagina die 'Warmtepompen' heette. Het bedrijf had de cijfers al; ze stonden in een spreadsheet van de monteur.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nieuw` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 0 | focus | `camera` | 900 | op nieuw, systeem |
| 398 | draw | `nieuw>systeem` | 561 |  |
| 959 | travel | `nieuw>systeem` | 1300 | 1× data |
| 2339 | state | `systeem` | 0 | ok |

**Tekstalternatief:** Een gewone pagina die geciteerd wordt. Verschijnt: Huidige pagina, AI-systeem. Een pakketje data reist van Huidige pagina naar AI-systeem. AI-systeem wordt gelukt.

### 2. De oude pagina

**Soort:** Probleem · **duur tijdlijn:** 2288 ms · **wat verandert:** Oude pagina, Oude pagina → AI-systeem

**Uitleg**

Kop: 'Warmtepompen'. Eerste alinea over 25 jaar ervaring en vakmanschap. Opsomming van merken. Contactformulier. Geen auteur, geen cijfers, geen datum.

**Meetwaarden:** Verschil = zelfde kennis, andere volgorde

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `oud` | 560 | van below |
| 0 | focus | `camera` | 900 | op nieuw, systeem, oud |
| 308 | draw | `oud>systeem` | 600 |  |
| 908 | travel | `oud>systeem` | 1300 | 1× data |
| 2288 | state | `oud` | 0 | warn |
| 2288 | state | `systeem` | 0 | warn |
| 2288 | state | `nieuw` | 0 | waiting |

**Tekstalternatief:** De oude pagina. Verschijnt: Oude pagina. Een pakketje data reist van Oude pagina naar AI-systeem. Oude pagina wordt een waarschuwing. AI-systeem wordt een waarschuwing.

### 3. Kop en eerste alinea: directheid

**Soort:** Techniek · **duur tijdlijn:** 1709 ms · **wat verandert:** Kop en antwoord, Oude pagina → Huidige pagina, Kop en antwoord · Huidige pagina

**Uitleg**

De kop is letterlijk een vraag uit de monitorset, in de woorden van de klant. Geen banner, geen slogan, geen 'welkom bij' erboven. Een systeem dat een vraag matcht op een pagina, herkent de vraag.
Daarna twee zinnen antwoord: stellig, met een voorbehoud dat klopt, en met een belofte van wat volgt. Dit is de alinea die in de nulmeting letterlijk werd geciteerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op nieuw, systeem, oud, antwoord |
| 308 | draw | `oud>nieuw` | 600 |  |
| 1028 | draw | `antwoord>nieuw` | 561 |  |
| 1709 | state | `nieuw` | 0 | idle |
| 1709 | state | `oud` | 0 | idle |
| 1709 | state | `antwoord` | 0 | ok |
| 1709 | state | `systeem` | 0 | idle |

**Tekstalternatief:** Kop en eerste alinea: directheid. Verschijnt: Kop en antwoord. Oude pagina leidt naar Huidige pagina. Kop en antwoord hoort bij Huidige pagina. Huidige pagina wordt rustig. Oude pagina wordt rustig. Kop en antwoord wordt gelukt. AI-systeem wordt rustig.

### 4. De tabel: bewijs en originele bijdrage

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Tabel, Tabel · Huidige pagina

**Uitleg**

Veertig projecten, per rij bouwjaar, isolatieniveau, verbruik vooraf berekend en verbruik na een jaar. Geanonimiseerd, maar echt. Deze tabel staat nergens anders op internet. Dit is de reden dat deze pagina de bron is en niet de pagina van de fabrikant.
Boven de tabel staat één zin methode: eigen opleveringen van 2022 tot en met 2024, verbruikscijfers van de klant na twaalf maanden. Dat maakt de tabel controleerbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tabel` | 560 | van below |
| 0 | focus | `camera` | 900 | op nieuw, systeem, oud, antwoord, tabel |
| 308 | highlight | `tabel` | 260 | aan |
| 308 | draw | `tabel>nieuw` | 600 |  |
| 1028 | state | `tabel` | 0 | ok |
| 1928 | highlight | `tabel` | 260 | uit |

**Tekstalternatief:** De tabel: bewijs en originele bijdrage. Verschijnt: Tabel. Tabel hoort bij Huidige pagina. Tabel wordt gelukt.

### 5. Nuance, auteur, vragen, datum

**Soort:** Techniek · **duur tijdlijn:** 3218 ms · **wat verandert:** Auteur, Datum en stap, Auteur · Huidige pagina, Datum en stap · Huidige pagina, Huidige pagina → AI-systeem

**Uitleg**

Drie kopjes nuance per woningtype, drie tot vier zinnen elk. Eén regel auteur: naam, rol, reden. Drie veelgestelde vragen die aan de telefoon gesteld worden, geen twaalf.
Een zichtbare datum 'laatst gecontroleerd', ook als dateModified in de markup. En één knop: 'Plan een beoordeling aan huis'. Een AI-bezoeker komt controleren en wil dan handelen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `auteur` | 560 | van below |
| 90 | enter | `datum` | 560 | van below |
| 0 | focus | `camera` | 900 | op nieuw, systeem, oud, antwoord, tabel, auteur, datum |
| 398 | draw | `auteur>nieuw` | 600 |  |
| 1118 | draw | `datum>nieuw` | 600 |  |
| 1838 | travel | `nieuw>systeem` | 1300 | 1× data |
| 3218 | state | `auteur` | 0 | ok |
| 3218 | state | `datum` | 0 | ok |
| 3218 | state | `nieuw` | 0 | ok |
| 3218 | state | `systeem` | 0 | ok |

**Tekstalternatief:** Nuance, auteur, vragen, datum. Verschijnt: Auteur, Datum en stap. Auteur hoort bij Huidige pagina. Datum en stap hoort bij Huidige pagina. Een pakketje data reist van Huidige pagina naar AI-systeem. Auteur wordt gelukt. Datum en stap wordt gelukt. Huidige pagina wordt gelukt. AI-systeem wordt gelukt.

### 6. Wat er nog zwak is

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

De tabel staat als afbeelding op de pagina, omdat dat er netter uitzag. Voor een systeem is dat een plaatje zonder inhoud; zet hem als echte HTML-tabel neer. De pagina verwijst nergens naar een bron van buiten. En hij noemt 'Amersfoort en omgeving', maar niet de plaatsnamen uit het werkgebied.
'Goed' is niet 'af'. Elke bronpagina heeft zulke punten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op nieuw, systeem, oud, antwoord, tabel, auteur, datum |
| 120 | highlight | `tabel` | 260 | aan |
| 120 | state | `tabel` | 0 | warn |
| 120 | state | `nieuw` | 0 | warn |
| 1020 | highlight | `tabel` | 260 | uit |

**Tekstalternatief:** Wat er nog zwak is. Tabel wordt een waarschuwing. Huidige pagina wordt een waarschuwing.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Van alle onderdelen: welk onderdeel maakt deze pagina tot bron, en niet de pagina van de fabrikant?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op nieuw, systeem, oud, antwoord, tabel, auteur, datum |

**Keuze:** Wat maakt het verschil?

- **De tabel uit veertig eigen projecten** ✓ — Die tabel staat nergens anders, omdat alleen Van Dijk deze veertig woningen heeft gedaan. Alles eromheen maakt de pagina vindbaar en geloofwaardig. *(speelt 5 gebeurtenissen)*
- **De drie veelgestelde vragen onderaan** ✗ — Die bedienen directheid voor de vervolgvragen. Ze helpen, maar zulke vragen kan elke installateur schrijven. De eigen cijfers niet. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Huidige pagina, AI-systeem, Oude pagina, Kop en antwoord, Tabel, Auteur, Datum en stap.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Huidige pagina → AI-systeem, Oude pagina → AI-systeem, Oude pagina → Huidige pagina, Kop en antwoord · Huidige pagina, Tabel · Huidige pagina, Auteur · Huidige pagina, Datum en stap · Huidige pagina

**Uitleg**

Een bronwaardige pagina is een gewone pagina met de juiste volgorde: vraag, antwoord, bewijs, nuance, auteur, vervolgvragen, datum, stap. De tabel uit eigen projecten maakt deze pagina tot bron; alles eromheen maakt hem vindbaar en geloofwaardig. 'Goed' is niet 'af'. Neem de structuur over, niet de tekst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op nieuw, systeem, oud, antwoord, tabel, auteur, datum |
| 120 | travel | `nieuw>systeem` | 1300 | 1× request |
| 380 | travel | `oud>systeem` | 1300 | 1× request |
| 640 | state | `oud` | 0 | idle |
| 640 | state | `nieuw` | 0 | ok |
| 640 | state | `antwoord` | 0 | ok |
| 640 | state | `tabel` | 0 | ok |
| 640 | state | `auteur` | 0 | ok |
| 640 | state | `datum` | 0 | ok |
| 640 | state | `systeem` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Huidige pagina naar AI-systeem. Een vraag reist van Oude pagina naar AI-systeem. Oude pagina leidt naar Huidige pagina. Kop en antwoord hoort bij Huidige pagina. Tabel hoort bij Huidige pagina. Auteur hoort bij Huidige pagina. Datum en stap hoort bij Huidige pagina. Oude pagina wordt rustig. Huidige pagina wordt gelukt. Kop en antwoord wordt gelukt. Tabel wordt gelukt. Auteur wordt gelukt. Datum en stap wordt gelukt. AI-systeem wordt gelukt.
