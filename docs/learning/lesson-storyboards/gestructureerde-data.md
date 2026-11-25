# Storyboard — Een leesbare laag voor machines

Scène `gestructureerde-data` · versie 1 · les: seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt · SEO + GEO: gevonden worden in Google én AI · module "Gestructureerde data"

Gegenereerd uit `src/content/scenes/gestructureerde-data.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat gestructureerde data is: schema.org als woordenschat, JSON-LD als formaat.
- Wat het wel doet (begrijpelijkheid, rijke weergaven) en wat niet (ranking).
- De harde regel: alleen markeren wat zichtbaar en waar is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `pagina` | Artikel | Pagina | wat bezoekers zien | (-5.75, 0.38) | — |
| `jsonld` | Fragmenten | JSON-LD | blokje code, onzichtbaar | (-2.69, -2.69) | — |
| `schema` | Kennisbank | schema.org | de woordenschat | (0.38, -5.75) | — |
| `google` | Ophalen | Zoekmachine |  | (5.75, -0.37) | — |
| `rich` | Antwoord | Rijke weergave | sterren, broodkruimels, auteur | (2.69, 2.69) | — |
| `validator` | Test | Validator | klopt het? | (-0.37, 5.75) | — |

## Verbindingen

`schema` → `jsonld` · `jsonld` → `pagina` · `google` → `pagina` · `pagina` → `google` · `google` → `rich` · `jsonld` → `validator`

## Stappen

### 1. Een laag over wie je bent en wat een pagina is

**Soort:** Idee · **duur tijdlijn:** 1664 ms · **wat verandert:** Pagina, JSON-LD, schema.org, schema.org · JSON-LD, JSON-LD · Pagina

**Uitleg**

Een gestandaardiseerde beschrijving van de inhoud, in een vorm die machines zonder interpretatie lezen. Drie begrippen: schema.org is de woordenschat, JSON-LD het formaat, rich results de uitgebreide weergaven die Google soms toont.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `jsonld` | 560 | van below |
| 180 | enter | `schema` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, jsonld, schema |
| 488 | draw | `schema>jsonld` | 528 |  |
| 1136 | draw | `jsonld>pagina` | 528 |  |

**Tekstalternatief:** Een laag over wie je bent en wat een pagina is. Verschijnt: Pagina, JSON-LD, schema.org. schema.org hoort bij JSON-LD. JSON-LD hoort bij Pagina.

### 2. De machine leest de laag

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Zoekmachine, Zoekmachine → Pagina, Pagina → Zoekmachine

**Uitleg**

Organization, Article, Person, Product: types met eigenschappen als name, address, author, price. De zoekmachine weet nu zeker wat het is, zonder te raden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `google` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, jsonld, schema, google |
| 308 | draw | `google>pagina` | 600 |  |
| 908 | travel | `google>pagina` | 1300 | 1× request |
| 2288 | draw | `pagina>google` | 600 |  |
| 2888 | travel | `pagina>google` | 1300 | 1× data |
| 4268 | state | `google` | 0 | ok |

**Tekstalternatief:** De machine leest de laag. Verschijnt: Zoekmachine. Een vraag reist van Zoekmachine naar Pagina. Een pakketje data reist van Pagina naar Zoekmachine. Zoekmachine wordt gelukt.

### 3. Wat het wel doet

**Soort:** Voorbeeld · **duur tijdlijn:** 2216 ms · **wat verandert:** Rijke weergave, Zoekmachine → Rijke weergave

**Uitleg**

Begrijpelijkheid, en soms een rijkere weergave: sterren, broodkruimels, een auteur. Wat het niet doet: ranken. Het dwingt niets af.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `rich` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, jsonld, schema, google, rich |
| 308 | draw | `google>rich` | 528 |  |
| 836 | travel | `google>rich` | 1300 | 1× response |
| 2216 | state | `rich` | 0 | ok |

**Tekstalternatief:** Wat het wel doet. Verschijnt: Rijke weergave. Een antwoord reist van Zoekmachine naar Rijke weergave. Rijke weergave wordt gelukt.

### 4. De harde regel

**Soort:** Probleem · **duur tijdlijn:** 2288 ms · **wat verandert:** Validator, JSON-LD → Validator

**Uitleg**

Alleen markeren wat zichtbaar en waar is. Sterren zonder reviews, een auteur die niet bestaat: dat is een overtreding, geen slimmigheid. Controleer met de validator en de Rich Results Test; vertrouw nooit blind op een plugin.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `validator` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, jsonld, schema, google, rich, validator |
| 308 | draw | `jsonld>validator` | 600 |  |
| 908 | travel | `jsonld>validator` | 1300 | 1× data |
| 2288 | state | `validator` | 0 | ok |

**Tekstalternatief:** De harde regel. Verschijnt: Validator. Een pakketje data reist van JSON-LD naar Validator. Validator wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je plugin zet automatisch 4,8 sterren bij elke pagina. Er zijn geen reviews. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, jsonld, schema, google, rich, validator |

**Keuze:** Wat is juist?

- **Uitzetten: alleen wat zichtbaar en waar is** ✓ — Markup die niet overeenkomt met de pagina is misleidend en kan je rijke weergaven kosten. *(speelt 2 gebeurtenissen)*
- **Laten staan, het helpt de ranking** ✗ — Gestructureerde data rankt niet op zichzelf; onware markup is een risico zonder opbrengst. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Pagina, JSON-LD, schema.org, Zoekmachine, Rijke weergave, Validator.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** schema.org · JSON-LD, JSON-LD · Pagina, Zoekmachine → Pagina, Pagina → Zoekmachine, Zoekmachine → Rijke weergave, JSON-LD → Validator

**Uitleg**

Schema.org als woordenschat, JSON-LD als formaat. Het verduidelijkt en kan rijke weergaven mogelijk maken; het rankt niet. Alleen wat zichtbaar en waar is, en altijd valideren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, jsonld, schema, google, rich, validator |
| 120 | travel | `google>pagina` | 1300 | 1× request |
| 380 | travel | `pagina>google` | 1300 | 1× request |
| 640 | travel | `google>rich` | 1300 | 1× request |
| 900 | travel | `jsonld>validator` | 1300 | 1× request |
| 1160 | state | `rich` | 0 | ok |
| 1160 | state | `validator` | 0 | ok |

**Tekstalternatief:** Samengevat. schema.org hoort bij JSON-LD. JSON-LD hoort bij Pagina. Een vraag reist van Zoekmachine naar Pagina. Een vraag reist van Pagina naar Zoekmachine. Een vraag reist van Zoekmachine naar Rijke weergave. Een vraag reist van JSON-LD naar Validator. Rijke weergave wordt gelukt. Validator wordt gelukt.
