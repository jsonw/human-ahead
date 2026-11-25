# Storyboard — Het antwoord in de eerste twee zinnen

Scène `direct-antwoordblok` · versie 1 · les: seo-geo-ai-search/directe-antwoordblokken-en-definities · SEO + GEO: gevonden worden in Google én AI · module "Schrijven voor mensen, search en AI"

Gegenereerd uit `src/content/scenes/direct-antwoordblok.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een direct antwoordblok is en waarom het bovenaan hoort.
- Drie lezers die dezelfde structuur belonen: mensen, zoekmachines, antwoordmachines.
- Wanneer een definitie helpt en wanneer niet.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `pagina` | Artikel | Pagina | kop, eerste alinea, uitleg | (-4.9, 4.9) | — |
| `mens` | Klant | Lezer |  | (-2.45, 2.45) | — |
| `google` | Ophalen | Zoekmachine |  | (0, 0) | — |
| `ai` | Taalmodel | Antwoordmachine |  | (2.45, -2.45) | — |
| `blok` | Prompt | Antwoordblok | oordeel · voorwaarde · wat volgt | (4.9, -4.9) | — |

## Verbindingen

`mens` → `pagina` · `google` → `pagina` · `ai` → `pagina` · `blok` → `pagina` · `pagina` → `ai` · `pagina` → `google`

## Stappen

### 1. Drie lezers, één structuur

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Pagina, Lezer, Zoekmachine, Antwoordmachine

**Uitleg**

Een mens scant, een zoekmachine indexeert, een antwoordmachine zoekt de zin die het kan overnemen. Alle drie belonen hetzelfde: het belangrijkste eerst. De omgekeerde piramide, maar nu voor drie systemen tegelijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `mens` | 560 | van below |
| 180 | enter | `google` | 560 | van below |
| 270 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, mens, google, ai |

**Tekstalternatief:** Drie lezers, één structuur. Verschijnt: Pagina, Lezer, Zoekmachine, Antwoordmachine.

### 2. De valkuil: het antwoord uitstellen

**Soort:** Probleem · **duur tijdlijn:** 5988 ms · **wat verandert:** Lezer → Pagina, Zoekmachine → Pagina, Antwoordmachine → Pagina

**Uitleg**

Eerst een inleiding over hoe belangrijk het onderwerp is, dan een alinea over je bedrijf, en in alinea zes het antwoord. Niemand wacht; een concurrent maakt het makkelijker.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, mens, google, ai |
| 120 | draw | `mens>pagina` | 528 |  |
| 648 | travel | `mens>pagina` | 1300 | 1× request |
| 2028 | draw | `google>pagina` | 600 |  |
| 2628 | travel | `google>pagina` | 1300 | 1× request |
| 4008 | draw | `ai>pagina` | 600 |  |
| 4608 | travel | `ai>pagina` | 1300 | 1× request |
| 5988 | state | `pagina` | 0 | warn |
| 5988 | state | `mens` | 0 | error |

**Tekstalternatief:** De valkuil: het antwoord uitstellen. Een vraag reist van Lezer naar Pagina. Een vraag reist van Zoekmachine naar Pagina. Een vraag reist van Antwoordmachine naar Pagina. Pagina wordt een waarschuwing. Lezer wordt een fout.

### 3. Het antwoordblok: twee tot vier zinnen

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Antwoordblok, Antwoordblok · Pagina

**Uitleg**

Direct onder de hoofdkop: het oordeel, de belangrijkste voorwaarde, en wat de lezer hieronder verder krijgt. Alles daarna is uitleg, bewijs en nuance.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `blok` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, mens, google, ai, blok |
| 308 | draw | `blok>pagina` | 600 |  |
| 1028 | state | `pagina` | 0 | ok |
| 1028 | state | `mens` | 0 | ok |
| 1028 | state | `blok` | 0 | ok |

**Tekstalternatief:** Het antwoordblok: twee tot vier zinnen. Verschijnt: Antwoordblok. Antwoordblok hoort bij Pagina. Pagina wordt gelukt. Lezer wordt gelukt. Antwoordblok wordt gelukt.

### 4. Definities: wanneer wel

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Pagina → Antwoordmachine, Pagina → Zoekmachine

**Uitleg**

Een definitie is een antwoordblok voor een wat-is-vraag: term, categorie, onderscheid. Overal gelijk. Bij een hoe-doe-ik-vraag begin je niet met een definitie, maar met de stap.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, mens, google, ai, blok |
| 120 | draw | `pagina>ai` | 600 |  |
| 720 | travel | `pagina>ai` | 1300 | 1× response |
| 2100 | draw | `pagina>google` | 600 |  |
| 2700 | travel | `pagina>google` | 1300 | 1× response |
| 4080 | state | `ai` | 0 | ok |
| 4080 | state | `google` | 0 | ok |

**Tekstalternatief:** Definities: wanneer wel. Een antwoord reist van Pagina naar Antwoordmachine. Een antwoord reist van Pagina naar Zoekmachine. Antwoordmachine wordt gelukt. Zoekmachine wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

AI mag het antwoordblok herschrijven uit jouw kernpunten. Wat mag het niet?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, mens, google, ai, blok |

**Keuze:** Wat is de grens?

- **Iets toevoegen wat jij niet hebt gezegd** ✓ — Het blok is jouw oordeel en jouw voorwaarde. AI maakt het scherper, niet anders. *(speelt 3 gebeurtenissen)*
- **Het korter maken** ✗ — Korter maken is precies wat AI goed doet. De grens zit bij inhoud die van jou moet komen. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Pagina, Lezer, Zoekmachine, Antwoordmachine, Antwoordblok.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Lezer → Pagina, Zoekmachine → Pagina, Antwoordmachine → Pagina, Antwoordblok · Pagina, Pagina → Antwoordmachine, Pagina → Zoekmachine

**Uitleg**

Oordeel, voorwaarde, wat volgt: in de eerste twee tot vier zinnen. Daarna mag je uitleggen. Een definitie is een antwoordblok voor een wat-is-vraag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, mens, google, ai, blok |
| 120 | travel | `mens>pagina` | 1300 | 1× request |
| 380 | travel | `google>pagina` | 1300 | 1× request |
| 640 | travel | `ai>pagina` | 1300 | 1× request |
| 900 | travel | `pagina>ai` | 1300 | 1× request |
| 1160 | travel | `pagina>google` | 1300 | 1× request |
| 1420 | state | `pagina` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Lezer naar Pagina. Een vraag reist van Zoekmachine naar Pagina. Een vraag reist van Antwoordmachine naar Pagina. Antwoordblok hoort bij Pagina. Een vraag reist van Pagina naar Antwoordmachine. Een vraag reist van Pagina naar Zoekmachine. Pagina wordt gelukt.
