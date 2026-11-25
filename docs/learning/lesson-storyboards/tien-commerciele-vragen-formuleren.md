# Storyboard — Tien commerciële vragen formuleren

Scène `tien-commerciele-vragen-formuleren` · versie 1 · les: seo-geo-ai-search/tien-commerciele-vragen-formuleren · SEO + GEO: gevonden worden in Google én AI · module "AI-zichtbaarheid meten"

Gegenereerd uit `src/content/scenes/tien-commerciele-vragen-formuleren.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Tien vragen die klanten echt stellen vóór ze kiezen: commercieel, vast en zonder bedrijfsnaam. Vijf lokaal, vijf generiek.
- Breed verzamelen (gesprekken, inbox, formulier, brainstorm) en streng filteren.
- Per vraag onderwerp, intentie en locatie, en de concurrenten die je verwacht.
- De set vastleggen in AI Visibility en in het sjabloon, en een jaar niet aanraken.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klant | Klantvragen | gesprekken, inbox, formulier | (-13.68, 1.68) | — |
| `brainstorm` | AI-assistent | Brainstorm | 25 vragen; jij filtert | (-8.56, -3.44) | — |
| `ruw` | Fragmenten | Ruwe vragen | twintig tot dertig, als zin | (-3.44, -8.56) | — |
| `regels` | Grens | Drie regels | commercieel, vast, geen naam | (1.68, -13.68) | — |
| `set` | Documenten | Monitorset | Mira: zeven onderwerpen | (11.12, 0.88) | — |
| `concurrenten` | Klanten | Verwacht | twee of drie per vraag | (6, 6) | — |
| `tool` | Spreadsheet | AI Visibility | plus het sjabloon, met datum | (0.88, 11.12) | — |

## Verbindingen

`klant` → `ruw` · `brainstorm` → `ruw` · `ruw` → `regels` · `regels` → `set` · `concurrenten` → `set` · `set` → `tool`

## Stappen

### 1. De vragen bepalen de meting

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Klantvragen, Ruwe vragen, Monitorset, AI Visibility

**Uitleg**

Alles wat je over zichtbaarheid gaat meten, hangt af van de vragen die je stelt. Verkeerde vragen geven een nulmeting die niets zegt en een trend die je verkeerd bijstuurt. Deze oefening levert tien vragen op die klanten echt stellen vóór ze kiezen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `ruw` | 560 | van below |
| 180 | enter | `set` | 560 | van below |
| 270 | enter | `tool` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool |

**Tekstalternatief:** De vragen bepalen de meting. Verschijnt: Klantvragen, Ruwe vragen, Monitorset, AI Visibility.

### 2. Stap 1: verzamel ruwe vragen

**Soort:** Techniek · **duur tijdlijn:** 4509 ms · **wat verandert:** Brainstorm, Klantvragen → Ruwe vragen, Brainstorm → Ruwe vragen

**Uitleg**

Voeg toe uit vier bronnen: de laatste tien offerte- of kennismakingsgesprekken, je inbox, de formulierantwoorden van wie 'AI-assistent' aankruiste, en een brainstorm met een assistent. De assistent kent je klanten niet; jij wel.
Streef naar twintig tot dertig ruwe vragen, als volledige zin met vraagteken. Niet 'warmtepomp Amersfoort' maar 'welke installateur in Amersfoort plaatst warmtepompen in een jaren-80-woning?'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `brainstorm` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool, brainstorm |
| 308 | draw | `klant>ruw` | 600 |  |
| 908 | travel | `klant>ruw` | 1300 | 3× request |
| 2568 | draw | `brainstorm>ruw` | 561 |  |
| 3129 | travel | `brainstorm>ruw` | 1300 | 1× response |
| 4509 | state | `ruw` | 0 | ok |

**Tekstalternatief:** Stap 1: verzamel ruwe vragen. Verschijnt: Brainstorm. Een vraag reist van Klantvragen naar Ruwe vragen. Een antwoord reist van Brainstorm naar Ruwe vragen. Ruwe vragen wordt gelukt.

### 3. Stap 2: filter op de drie regels

**Soort:** Techniek · **duur tijdlijn:** 4229 ms · **wat verandert:** Drie regels, Ruwe vragen → Drie regels, Drie regels → Monitorset

**Uitleg**

Commercieel: de vraag wordt gesteld door iemand die gaat kiezen. Vast: je kunt deze vraag over een jaar nog precies zo stellen. Niet gestuurd: geen bedrijfsnaam, ook niet van een concurrent.
Houd er twaalf tot vijftien over. Kies daaruit de tien die het dichtst bij een opdracht liggen. Een vraag over kosten weegt zwaarder dan een vraag over een detail.

> **Niet gestuurd.** 'Is Studio Noord goed?' meet herkenning, niet vindbaarheid. 'Wat is een warmtepomp?' valt ook af; 'welke installateur kies ik voor een warmtepomp in een oudere woning?' blijft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regels` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool, brainstorm, regels |
| 308 | draw | `ruw>regels` | 561 |  |
| 869 | travel | `ruw>regels` | 1300 | 1× data |
| 2249 | draw | `regels>set` | 600 |  |
| 2849 | travel | `regels>set` | 1300 | 1× data |
| 4229 | state | `regels` | 0 | ok |
| 4229 | state | `set` | 0 | ok |

**Tekstalternatief:** Stap 2: filter op de drie regels. Verschijnt: Drie regels. Een pakketje data reist van Ruwe vragen naar Drie regels. Een pakketje data reist van Drie regels naar Monitorset. Drie regels wordt gelukt. Monitorset wordt gelukt.

### 4. Stap 3 en 4: verdeel, label, voorspel

**Soort:** Techniek · **duur tijdlijn:** 2149 ms · **wat verandert:** Verwacht, Verwacht · Monitorset

**Uitleg**

Vijf met plaatsnaam of regio, vijf zonder. Elke vraag krijgt drie labels: onderwerp, intentie (kiezen, vergelijken, kosten, geschiktheid of aanpak) en locatie. Minimaal zes verschillende onderwerpen: tien vragen over hetzelfde onderwerp meten één pagina, geen bedrijf.
Schrijf per vraag op wie je verwacht dat genoemd wordt: de twee of drie bedrijven die je in offertes tegenkomt. Dit is een voorspelling, geen meting.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concurrenten` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool, brainstorm, regels, concurrenten |
| 308 | highlight | `set` | 260 | aan |
| 308 | draw | `concurrenten>set` | 561 |  |
| 989 | state | `concurrenten` | 0 | ok |
| 1889 | highlight | `set` | 260 | uit |

**Tekstalternatief:** Stap 3 en 4: verdeel, label, voorspel. Verschijnt: Verwacht. Verwacht hoort bij Monitorset. Verwacht wordt gelukt.

### 5. Stap 5: leg vast en bevries

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Monitorset → AI Visibility

**Uitleg**

Voeg elke vraag toe bij Gemonitorde vragen in AI Visibility: de vraag letterlijk, het onderwerp, de locatie en de verwachte concurrenten. Zet dezelfde tien ook in het sjabloon, met de datum van vandaag. De set is daarna een jaar bevroren; anders is de trend onleesbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool, brainstorm, regels, concurrenten |
| 120 | draw | `set>tool` | 600 |  |
| 720 | travel | `set>tool` | 1300 | 1× data |
| 2100 | state | `tool` | 0 | ok |

**Tekstalternatief:** Stap 5: leg vast en bevries. Een pakketje data reist van Monitorset naar AI Visibility. AI Visibility wordt gelukt.

### 6. Mira's set

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Vier van Mira's tien: 'Welke loopbaancoach in Utrecht helpt bij een eerste leidinggevende functie?' (kiezen, Utrecht), 'Wat kost een coachingstraject van zes gesprekken voor een startende manager?' (kosten, landelijk), een vergelijkingsvraag en een vraag over online coaching (beide landelijk).

> **Mira Coaching.** Zeven onderwerpen over de hele set. Geen vraag met haar naam. Twee vragen die ze zeker verliest van grote coachingsplatforms, bewust erin gelaten.

**Meetwaarden:** Onderwerpen = 7 · Bewust verloren vragen = 2

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool, brainstorm, regels, concurrenten |
| 120 | highlight | `set` | 260 | aan |
| 1020 | highlight | `set` | 260 | uit |

**Tekstalternatief:** Mira's set. In beeld: Klantvragen, Ruwe vragen, Monitorset, AI Visibility, Brainstorm, Drie regels, Verwacht.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Bij het kiezen van de laatste tien zie je drie vragen waarvan je denkt dat je ze nu al wint. Neem je ze op?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool, brainstorm, regels, concurrenten |

**Keuze:** Welke tien kies je?

- **De tien die het dichtst bij een opdracht liggen, ook als ik ze nu verlies** ✓ — De set is een meetinstrument, geen rapportcijfer. Een vraag die je nu verliest en over een jaar wint, is precies het bewijs dat je zoekt. *(speelt 4 gebeurtenissen)*
- **Vooral vragen die ik al win, zodat de nulmeting er goed uitziet** ✗ — Dan meet je je zelfbeeld. De verleiding is groot, maar een set die je nu al wint laat over een jaar geen beweging zien. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klantvragen, Ruwe vragen, Monitorset, AI Visibility, Brainstorm, Drie regels, Verwacht.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Klantvragen → Ruwe vragen, Brainstorm → Ruwe vragen, Ruwe vragen → Drie regels, Drie regels → Monitorset, Verwacht · Monitorset, Monitorset → AI Visibility

**Uitleg**

Tien vragen: commercieel, vast, zonder bedrijfsnaam. Vijf lokaal, vijf generiek. Verzamel breed (gesprekken, inbox, formulier, brainstorm), filter streng. Kies geen vragen die je nu al wint; de set is een instrument, geen rapportcijfer. Vastleggen in AI Visibility en in het sjabloon, en een jaar niet aanraken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, ruw, set, tool, brainstorm, regels, concurrenten |
| 120 | travel | `klant>ruw` | 1300 | 1× request |
| 380 | travel | `brainstorm>ruw` | 1300 | 1× request |
| 640 | travel | `ruw>regels` | 1300 | 1× request |
| 900 | travel | `regels>set` | 1300 | 1× request |
| 1160 | travel | `set>tool` | 1300 | 1× request |
| 1420 | state | `ruw` | 0 | ok |
| 1420 | state | `regels` | 0 | ok |
| 1420 | state | `set` | 0 | ok |
| 1420 | state | `concurrenten` | 0 | ok |
| 1420 | state | `tool` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Klantvragen naar Ruwe vragen. Een vraag reist van Brainstorm naar Ruwe vragen. Een vraag reist van Ruwe vragen naar Drie regels. Een vraag reist van Drie regels naar Monitorset. Verwacht hoort bij Monitorset. Een vraag reist van Monitorset naar AI Visibility. Ruwe vragen wordt gelukt. Drie regels wordt gelukt. Monitorset wordt gelukt. Verwacht wordt gelukt. AI Visibility wordt gelukt.
