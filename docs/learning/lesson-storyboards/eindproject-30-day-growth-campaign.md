# Storyboard — 30-Day Growth Campaign

Scène `eindproject-30-day-growth-campaign` · versie 1 · les: ai-marketing/eindproject-30-day-growth-campaign · AI Marketing · module "Meting"

Gegenereerd uit `src/content/scenes/eindproject-30-day-growth-campaign.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Zes deliverables, één document, één voorblad. Iemand anders moet het kunnen uitvoeren.
- AI leest als criticus en speelt de uitvoerder; het schrijft geen onderdeel.
- Drie tests vóór dag 1: dag-1-test, meettest, afwijkingstest.
- Op dag 30 vergelijk je met de nulmeting en neem je één les mee.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `strategie` | Canvas | Strategie | één pagina, zes vakken | (-12.88, -2.8) | — |
| `pijnpunten` | Fragmenten | Pijnpunten | vijf, in letterlijke klanttaal | (-7.84, -7.84) | — |
| `boodschap` | Componenten | Boodschap | belofte, onderbouwingen, bewijs | (-2.8, -12.88) | — |
| `kanaalplan` | Agenda | Kanaalplan | noemt een nieuwsbrief | (0, 0) | — |
| `personalisatie` | Grens | Personalisatie | AVG-tabel met drie keer ja | (5.04, -5.04) | — |
| `meetplan` | Rapport | Meetplan | nulmeting, één experiment | (-5.04, 5.04) | — |
| `uitvoerder` | AI-assistent | Uitvoerder | kent je bedrijf niet | (9.8, 4.76) | — |

## Verbindingen

`pijnpunten` → `strategie` · `pijnpunten` → `boodschap` · `boodschap` → `kanaalplan` · `kanaalplan` → `personalisatie` · `kanaalplan` → `meetplan` · `kanaalplan` → `uitvoerder` · `meetplan` → `uitvoerder`

## Stappen

### 1. Zes deliverables, één document

**Soort:** Idee · **duur tijdlijn:** 1010 ms · **wat verandert:** Strategie, Pijnpunten, Boodschap, Kanaalplan, Personalisatie, Meetplan

**Uitleg**

Los van elkaar zijn het oefeningen. Samen zijn het een campagne die je morgen kunt starten. Plus een voorblad van tien regels: wat de campagne is, voor wie, het idee, de ene conversie, het doel, de startdatum. AI leest als criticus en speelt de uitvoerder; het schrijft geen onderdeel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `strategie` | 560 | van below |
| 90 | enter | `pijnpunten` | 560 | van below |
| 180 | enter | `boodschap` | 560 | van below |
| 270 | enter | `kanaalplan` | 560 | van below |
| 360 | enter | `personalisatie` | 560 | van below |
| 450 | enter | `meetplan` | 560 | van below |
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan |

**Tekstalternatief:** Zes deliverables, één document. Verschijnt: Strategie, Pijnpunten, Boodschap, Kanaalplan, Personalisatie, Meetplan.

### 2. Strategie, pijnpunten, boodschap

**Soort:** Techniek · **duur tijdlijn:** 1516 ms · **wat verandert:** Pijnpunten · Strategie, Pijnpunten · Boodschap

**Uitleg**

Lees het canvas met je onderzoek ernaast: klopt het probleem nog met de pijnpunten? Elk pijnpunt staat in een zin die een klant letterlijk zei. De boodschaphiërarchie steunt daarop: geen bewering zonder iets dat de klant kan controleren, geen onderbouwing die een concurrent ook kan zeggen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan |
| 120 | draw | `pijnpunten>strategie` | 578 |  |
| 818 | draw | `pijnpunten>boodschap` | 578 |  |
| 1516 | state | `strategie` | 0 | ok |
| 1516 | state | `pijnpunten` | 0 | ok |
| 1516 | state | `boodschap` | 0 | ok |

**Tekstalternatief:** Strategie, pijnpunten, boodschap. Pijnpunten hoort bij Strategie. Pijnpunten hoort bij Boodschap. Strategie wordt gelukt. Pijnpunten wordt gelukt. Boodschap wordt gelukt.

### 3. Kanaalplan, personalisatie, meetplan

**Soort:** Techniek · **duur tijdlijn:** 2236 ms · **wat verandert:** Boodschap · Kanaalplan, Kanaalplan · Personalisatie, Kanaalplan · Meetplan

**Uitleg**

Het kanaalplan draagt de boodschap: elke uiting eindigt bij de ene conversie, alleen de landingspagina draagt de hele hiërarchie. Personalisatieregels gelden voor het kanaalplan, met een ja op alle drie de AVG-vragen. Het meetplan meet het kanaalplan: nulmeting in getallen, één conversie, één experiment.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan |
| 120 | draw | `boodschap>kanaalplan` | 600 |  |
| 840 | draw | `kanaalplan>personalisatie` | 578 |  |
| 1538 | draw | `kanaalplan>meetplan` | 578 |  |
| 2236 | state | `kanaalplan` | 0 | ok |
| 2236 | state | `personalisatie` | 0 | ok |
| 2236 | state | `meetplan` | 0 | ok |

**Tekstalternatief:** Kanaalplan, personalisatie, meetplan. Boodschap hoort bij Kanaalplan. Kanaalplan hoort bij Personalisatie. Kanaalplan hoort bij Meetplan. Kanaalplan wordt gelukt. Personalisatie wordt gelukt. Meetplan wordt gelukt.

### 4. De uitvoerbaarheidstest

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Uitvoerder, Kanaalplan → Uitvoerder, Meetplan → Uitvoerder

**Uitleg**

Zet het hele document in een nieuw gesprek. De assistent speelt een freelance marketeer die de campagne vanaf morgen uitvoert, je bedrijf niet kent en je dertig dagen niet kan bereiken. Elke vraag die het document niet beantwoordt, is een gat: vul het, of noteer het bewust als beslissing. Verbeter niets; vraag en wijs aan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitvoerder` | 560 | van below |
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan, uitvoerder |
| 308 | draw | `kanaalplan>uitvoerder` | 600 |  |
| 908 | travel | `kanaalplan>uitvoerder` | 1300 | 1× data |
| 2288 | draw | `meetplan>uitvoerder` | 600 |  |
| 2888 | travel | `meetplan>uitvoerder` | 1300 | 1× data |
| 4268 | state | `uitvoerder` | 0 | busy |

**Tekstalternatief:** De uitvoerbaarheidstest. Verschijnt: Uitvoerder. Een pakketje data reist van Kanaalplan naar Uitvoerder. Een pakketje data reist van Meetplan naar Uitvoerder. Uitvoerder wordt bezig.

### 5. Studio Noord: zeven vragen in een half uur

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Vier gaten: wie keurt een post goed, wat als een projectklant zijn toestemming intrekt, welke dag gaan de mails, wie beantwoordt aanvragen binnen welke tijd. Twee tegenstrijdigheden: het kanaalplan noemde een nieuwsbrief die niet in het canvas stond, en een advertentie beloofde 'binnen een week een ontwerp'. Eén bewuste beslissing voor dag 10.

**Meetwaarden:** Gaten = 4 · Tegenstrijdigheden = 2

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan, uitvoerder |
| 120 | highlight | `kanaalplan` | 260 | aan |
| 120 | state | `uitvoerder` | 0 | ok |
| 120 | state | `kanaalplan` | 0 | warn |
| 120 | state | `strategie` | 0 | warn |
| 1020 | highlight | `kanaalplan` | 260 | uit |

**Tekstalternatief:** Studio Noord: zeven vragen in een half uur. Uitvoerder wordt gelukt. Kanaalplan wordt een waarschuwing. Strategie wordt een waarschuwing.

### 6. Drie tests vóór dag 1

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

De dag-1-test: doe wat er voor dag 1 staat; moet je nadenken, dan staat het er niet duidelijk genoeg. De meettest: vul het formulier zelf in via elke kanaallink en kijk of de bron klopt. De afwijkingstest: laat één nieuwe uiting maken en kijk of hij uit de briefing komt, de stem volgt en bij de conversie eindigt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan, uitvoerder |
| 120 | highlight | `meetplan` | 260 | aan |
| 120 | state | `kanaalplan` | 0 | ok |
| 120 | state | `strategie` | 0 | ok |
| 120 | state | `meetplan` | 0 | ok |
| 120 | state | `uitvoerder` | 0 | idle |
| 1020 | highlight | `meetplan` | 260 | uit |

**Tekstalternatief:** Drie tests vóór dag 1. Kanaalplan wordt gelukt. Strategie wordt gelukt. Meetplan wordt gelukt. Uitvoerder wordt rustig.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De uitvoerder ziet dat het kanaalplan een nieuwsbrief noemt die niet in de strategie staat. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan, uitvoerder |

**Keuze:** Een tegenstrijdigheid tussen twee onderdelen

- **Zelf terug naar het onderdeel: aanpassen, of bewust als beslissing noteren** ✓ — Als een onderdeel ontbreekt of zwak is, ga je terug naar de bijbehorende les. De onderdelen steunen op elkaar; een kanaal dat niet in de strategie staat, hoort er niet in of moet erin. *(speelt 5 gebeurtenissen)*
- **De assistent het kanaalplan laten herschrijven** ✗ — In dit project schrijft AI geen onderdeel voor je. Het leest als criticus en speelt de uitvoerder; de keuze en de tekst zijn van jou. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Strategie, Pijnpunten, Boodschap, Kanaalplan, Personalisatie, Meetplan, Uitvoerder.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Pijnpunten · Strategie, Pijnpunten · Boodschap, Boodschap · Kanaalplan, Kanaalplan · Personalisatie, Kanaalplan · Meetplan, Kanaalplan → Uitvoerder, Meetplan → Uitvoerder

**Uitleg**

Zes deliverables, één document, één voorblad. Iemand anders moet het kunnen uitvoeren. AI leest als criticus en speelt de uitvoerder; het schrijft geen onderdeel. Drie tests vóór dag 1: dag-1-test, meettest, afwijkingstest. Op dag 30 vergelijk je met de nulmeting en neem je één les mee. Dat is het rendement.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op strategie, pijnpunten, boodschap, kanaalplan, personalisatie, meetplan, uitvoerder |
| 120 | travel | `kanaalplan>uitvoerder` | 1300 | 1× request |
| 380 | travel | `meetplan>uitvoerder` | 1300 | 1× request |
| 640 | state | `strategie` | 0 | ok |
| 640 | state | `pijnpunten` | 0 | ok |
| 640 | state | `boodschap` | 0 | ok |
| 640 | state | `kanaalplan` | 0 | ok |
| 640 | state | `personalisatie` | 0 | ok |
| 640 | state | `meetplan` | 0 | ok |
| 640 | state | `uitvoerder` | 0 | ok |

**Tekstalternatief:** Samengevat. Pijnpunten hoort bij Strategie. Pijnpunten hoort bij Boodschap. Boodschap hoort bij Kanaalplan. Kanaalplan hoort bij Personalisatie. Kanaalplan hoort bij Meetplan. Een vraag reist van Kanaalplan naar Uitvoerder. Een vraag reist van Meetplan naar Uitvoerder. Strategie wordt gelukt. Pijnpunten wordt gelukt. Boodschap wordt gelukt. Kanaalplan wordt gelukt. Personalisatie wordt gelukt. Meetplan wordt gelukt. Uitvoerder wordt gelukt.
