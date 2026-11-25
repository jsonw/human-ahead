# Storyboard — Human Ahead AI Roadmap

Scène `eindproject-human-ahead-ai-roadmap` · versie 1 · les: ai-operating-system/eindproject-human-ahead-ai-roadmap · AI Operating System voor je bedrijf · module "AI-roadmap"

Gegenereerd uit `src/content/scenes/eindproject-human-ahead-ai-roadmap.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf onderdelen tot één verhaal maken: meting, beleid, leerplan, ROI-case, roadmap.
- Elk roadmap-item terugleiden naar één van de vier andere onderdelen.
- Een samenvatting van twee pagina's die een MT zonder toelichting begrijpt.
- Drie tests: maandag beginnen, een buitenstaander laten lezen, over een kwartaal opnieuw meten.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `meting` | Test | Meting | adopteren, zwakste domein Meten | (-12.99, -4.03) | — |
| `beleid` | Document | Beleid | A4 met risiconiveaus | (-8.51, -8.51) | — |
| `leerplan` | Deelnemer | Leerplan | basis in november | (-4.03, -12.99) | — |
| `roi` | Spreadsheet | ROI-case | voorstel: drie naar één uur | (4.48, -4.48) | — |
| `roadmap` | Workflow | Roadmap | Nu: hooguit drie items | (0, 0) | — |
| `samenvatting` | Samenvatting | Samenvatting | twee pagina's | (-4.48, 4.48) | — |
| `overleg` | Overleg | Teamoverleg | twintig minuten, Studio Noord | (8.51, 8.51) | — |

## Verbindingen

`meting` → `roadmap` · `beleid` → `roadmap` · `leerplan` → `roadmap` · `roi` → `roadmap` · `roadmap` → `samenvatting` · `samenvatting` → `overleg`

## Stappen

### 1. Vijf onderdelen, één verhaal

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Meting, Beleid, Leerplan, ROI-case, Roadmap

**Uitleg**

Je hebt in zeven modules vijf dingen gemaakt. Nu voeg je ze samen tot één document dat je aan je MT kunt geven, aan je bank, aan een nieuwe collega, of aan jezelf over een jaar. Geen nieuw werk; wel het werk om er één verhaal van te maken dat klopt, van voor naar achter. Elk onderdeel levert items aan de roadmap.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `meting` | 560 | van below |
| 90 | enter | `beleid` | 560 | van below |
| 180 | enter | `leerplan` | 560 | van below |
| 270 | enter | `roi` | 560 | van below |
| 360 | enter | `roadmap` | 560 | van below |
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap |

**Tekstalternatief:** Vijf onderdelen, één verhaal. Verschijnt: Meting, Beleid, Leerplan, ROI-case, Roadmap.

### 2. Meting en beleid: controleer en dateer

**Soort:** Techniek · **duur tijdlijn:** 1560 ms · **wat verandert:** Meting · Roadmap, Beleid · Roadmap

**Uitleg**

De meting: controleer of de conclusiezin nog klopt; vaak is het zwakste domein inmiddels verschoven, en dan noteer je dat als voortgang. Zet de datum erbij en die van de volgende meting, een kwartaal verder.
Het beleid: de versie na de leestest. Elke tool met een status, groen, oranje en rood met eigen voorbeelden, je top-vijf op risiconiveau, en de bewaartermijn-afspraak onder gegevensomgang.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap |
| 120 | draw | `meting>roadmap` | 600 |  |
| 840 | draw | `beleid>roadmap` | 600 |  |
| 1560 | state | `meting` | 0 | ok |
| 1560 | state | `beleid` | 0 | ok |

**Tekstalternatief:** Meting en beleid: controleer en dateer. Meting hoort bij Roadmap. Beleid hoort bij Roadmap. Meting wordt gelukt. Beleid wordt gelukt.

### 3. Leerplan en ROI-case: koppel aan de roadmap

**Soort:** Techniek · **duur tijdlijn:** 1556 ms · **wat verandert:** Leerplan · Roadmap, ROI-case · Roadmap

**Uitleg**

Het leerplan: elke rol uit het register staat erin, en de planning past bij de roadmap. De basis voor iedereen hoort bij Nu of vroeg in Volgende; de verdieping per rol volgt. Noemt het leerplan maanden die niet in de roadmap terugkomen, pas één van beide aan.
De ROI-case: de conservatieve kolom voorop. Is hij positief na de eenmalige kosten? Zo niet, zeg het eerlijk en wat je daarom besluit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap |
| 120 | draw | `leerplan>roadmap` | 600 |  |
| 840 | draw | `roi>roadmap` | 596 |  |
| 1556 | state | `leerplan` | 0 | ok |
| 1556 | state | `roi` | 0 | ok |

**Tekstalternatief:** Leerplan en ROI-case: koppel aan de roadmap. Leerplan hoort bij Roadmap. ROI-case hoort bij Roadmap. Leerplan wordt gelukt. ROI-case wordt gelukt.

### 4. De roadmap: waar komt elk item vandaan?

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Uit de meting (zwakste domein): Nu. Uit het beleid (hoog-risico-regel, tool uitfaseren): Nu of vroeg in Volgende. Uit het leerplan: basis in Nu, verdieping in Volgende. Uit de ROI-case: Volgende, met de voorwaarde dat de eerste case conservatief positief is. Komt het nergens vandaan? Dan is het een wens. Naar Later, of eruit.
Controleer ook de andere richting: staat elke actie die de vier onderdelen beloven, ergens in de roadmap?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap |
| 120 | highlight | `roadmap` | 260 | aan |
| 120 | state | `roadmap` | 0 | busy |
| 1020 | highlight | `roadmap` | 260 | uit |

**Tekstalternatief:** De roadmap: waar komt elk item vandaan?. Roadmap wordt bezig.

### 5. Twee pagina's bovenop

**Soort:** Techniek · **duur tijdlijn:** 1024 ms · **wat verandert:** Samenvatting, Roadmap → Samenvatting

**Uitleg**

Schrijf dan de samenvatting van twee pagina's: fase en zwakste domein, de kernregel van het beleid, wie wat leert, wat de eerste use case oplevert in de conservatieve variant, en de drie items van Nu met naam en datum. Dat is wat je presenteert; de rest is er voor wie doorvraagt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `samenvatting` | 560 | van below |
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap, samenvatting |
| 308 | draw | `roadmap>samenvatting` | 596 |  |
| 1024 | state | `roadmap` | 0 | ok |
| 1024 | state | `samenvatting` | 0 | ok |

**Tekstalternatief:** Twee pagina's bovenop. Verschijnt: Samenvatting. Roadmap leidt naar Samenvatting. Roadmap wordt gelukt. Samenvatting wordt gelukt.

### 6. Drie tests, en Studio Noord presenteert

**Soort:** Voorbeeld · **duur tijdlijn:** 3448 ms · **wat verandert:** Teamoverleg, Samenvatting → Teamoverleg

**Uitleg**

De maandagtest: begin maandag met het eerste item van Nu; loop je binnen een uur vast, dan hoort het in Volgende. De nieuwe-collega-test: laat iemand die er niet bij was de samenvatting lezen en vertellen wat jullie de komende dertig dagen doen. De kwartaaltest: de twintig vragen opnieuw, Nu afvinken, Later opruimen.
Studio Noord presenteerde de roadmap in een teamoverleg van twintig minuten, met de samenvatting op tafel en de vijf onderdelen als bijlage.

> **Waarom de workflow in Later stond.** Eén teamlid vroeg waarom de workflow voor websiteaanvragen in Later stond terwijl iedereen hem wilde. Het antwoord stond in de meting: het proces was nog niet gestandaardiseerd. Dat was het moment waarop de roadmap een afspraak werd in plaats van een document.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `overleg` | 560 | van below |
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap, samenvatting, overleg |
| 308 | highlight | `overleg` | 260 | aan |
| 308 | draw | `samenvatting>overleg` | 600 |  |
| 908 | travel | `samenvatting>overleg` | 1300 | 1× data |
| 2288 | state | `overleg` | 0 | ok |
| 2288 | state | `samenvatting` | 0 | ok |
| 3188 | highlight | `overleg` | 260 | uit |

**Tekstalternatief:** Drie tests, en Studio Noord presenteert. Verschijnt: Teamoverleg. Een pakketje data reist van Samenvatting naar Teamoverleg. Teamoverleg wordt gelukt. Samenvatting wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Na het koppelen van alle onderdelen staan er vijf items bij Nu. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap, samenvatting, overleg |

**Keuze:** Nu heeft vijf items. Wat nu?

- **Terug naar leerplan of ROI-case en daar iets naar later schuiven** ✓ — Je hebt niet te weinig ruimte; je hebt te veel beloofd in de eerdere onderdelen. De roadmap wint; de onderdelen passen zich aan. *(speelt 8 gebeurtenissen)*
- **Nu ruimer maken: alle vijf zijn belangrijk** ✗ — Nu heeft maximaal drie items met naam, datum en zichtbaar resultaat. Meer is geen roadmap maar een wensenlijst. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Meting, Beleid, Leerplan, ROI-case, Roadmap, Samenvatting, Teamoverleg.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1420 ms · **wat verandert:** Meting · Roadmap, Beleid · Roadmap, Leerplan · Roadmap, ROI-case · Roadmap, Roadmap → Samenvatting, Samenvatting → Teamoverleg

**Uitleg**

Vijf onderdelen, één verhaal: meting, beleid, leerplan, ROI-case, roadmap. Elk roadmap-item is terug te leiden naar één van de vier andere. De samenvatting van twee pagina's is wat je presenteert; de rest is voor wie doorvraagt. Drie tests: maandag beginnen, een buitenstaander laten lezen, over een kwartaal opnieuw meten. Als Nu te vol is, heb je elders te veel beloofd. De roadmap wint.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op meting, beleid, leerplan, roi, roadmap, samenvatting, overleg |
| 120 | travel | `samenvatting>overleg` | 1300 | 1× request |
| 380 | state | `meting` | 0 | ok |
| 380 | state | `beleid` | 0 | ok |
| 380 | state | `leerplan` | 0 | ok |
| 380 | state | `roi` | 0 | ok |
| 380 | state | `roadmap` | 0 | ok |
| 380 | state | `samenvatting` | 0 | ok |
| 380 | state | `overleg` | 0 | ok |

**Tekstalternatief:** Samengevat. Meting hoort bij Roadmap. Beleid hoort bij Roadmap. Leerplan hoort bij Roadmap. ROI-case hoort bij Roadmap. Roadmap leidt naar Samenvatting. Een vraag reist van Samenvatting naar Teamoverleg. Meting wordt gelukt. Beleid wordt gelukt. Leerplan wordt gelukt. ROI-case wordt gelukt. Roadmap wordt gelukt. Samenvatting wordt gelukt. Teamoverleg wordt gelukt.
