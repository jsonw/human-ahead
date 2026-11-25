# Storyboard — Een dienstenpagina herschrijven tot bronpagina

Scène `van-gemiddelde-dienstenpagina-naar-sterke-bronpagina` · versie 1 · les: seo-geo-ai-search/van-gemiddelde-dienstenpagina-naar-sterke-bronpagina · SEO + GEO: gevonden worden in Google én AI · module "Schrijven voor mensen, search en AI"

Gegenereerd uit `src/content/scenes/van-gemiddelde-dienstenpagina-naar-sterke-bronpagina.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een herschreven dienstenpagina: vraag als hoofdkop, direct antwoordblok, koppen als deelvragen, eigen bewijs, citeerbare zinnen, auteur en één volgende stap.
- Hoe je het model alleen uit je eigen kernpunten laat schrijven, en alles weghaalt wat het toevoegt.
- Een controlelijst die je bij elke volgende pagina opnieuw gebruikt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kernpunten` | Document | Kernpunten | Sams eigen feiten | (-14.67, -0.56) | — |
| `model` | Taalmodel | Taalmodel | schrijft uit de kernpunten | (-9.97, -5.26) | — |
| `antwoordblok` | Antwoord | Antwoordblok |  | (-5.26, -9.97) | — |
| `sam` | Ondernemer | Sam | controleert beweringen | (-2.35, 2.35) | — |
| `pagina` | Website | Dienstenpagina | Studio Noord | (2.35, -2.35) | — |
| `vraag` | Klantvraag | Klantvraag | kosten, hergebruik? | (7.06, -7.06) | — |
| `bewijs` | Rapport | Eigen cijfer | 14 van 18 projecten | (14.67, 0.56) | — |

## Verbindingen

`vraag` → `pagina` · `sam` → `kernpunten` · `kernpunten` → `model` · `model` → `antwoordblok` · `antwoordblok` → `sam` · `sam` → `pagina` · `bewijs` → `pagina`

## Stappen

### 1. Een nette pagina die niets beantwoordt

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Dienstenpagina, Sam

**Uitleg**

De uitgangspagina van Studio Noord heet "Kantoorinrichting". Hoofdkop: "Kantoorinrichting door Studio Noord". Eerste alinea: de visie van de studio. Daarna een opsomming van diensten, een alinea over duurzaamheid, zes foto's en een contactformulier. Geen vraag, geen cijfer, geen auteur, geen prijsindicatie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `sam` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, sam |
| 398 | state | `pagina` | 0 | warn |

**Tekstalternatief:** Een nette pagina die niets beantwoordt. Verschijnt: Dienstenpagina, Sam. Dienstenpagina wordt een waarschuwing.

### 2. Stap 1: de vraag vaststellen en doormeten

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Klantvraag, Klantvraag → Dienstenpagina

**Uitleg**

Niet beginnen met schrijven maar met de diagnose. Sam schrijft de vraag op die klanten stellen vóór ze bellen: "Wat kost het om een klein kantoor opnieuw in te richten, en kan ik mijn bestaande meubilair hergebruiken?" In de woorden van de klant, uit de aanvraagmails. De hoofdkop wordt straks letterlijk deze vraag.
Dan de tweeminutentest op de bestaande pagina: welke vraag beantwoordt hij, wat staat er in de eerste twee zinnen, klopt de hoofdkop los van de site? Drie keer nee. Dit is de voor-meting.

**Meetwaarden:** Tweeminutentest = 3 keer nee

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vraag` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, sam, vraag |
| 308 | draw | `vraag>pagina` | 600 |  |
| 1028 | state | `vraag` | 0 | ok |
| 1028 | state | `pagina` | 0 | error |

**Tekstalternatief:** Stap 1: de vraag vaststellen en doormeten. Verschijnt: Klantvraag. Klantvraag leidt naar Dienstenpagina. Klantvraag wordt gelukt. Dienstenpagina wordt een fout.

### 3. Stap 2: het antwoordblok uit eigen kernpunten

**Soort:** Techniek · **duur tijdlijn:** 9568 ms · **wat verandert:** Kernpunten, Taalmodel, Antwoordblok, Sam → Kernpunten, Kernpunten → Taalmodel, Taalmodel → Antwoordblok, Antwoordblok → Sam

**Uitleg**

Sam heeft zijn kernpunten: een prijsindicatie per werkplek voor advies, een bandbreedte voor volledige herinrichting, en het cijfer dat in de meeste projecten ongeveer de helft van het meubilair blijft. Die gaan in de prompt. Het model schrijft drie tot vier zinnen: het directe antwoord, wanneer het anders ligt, wat de lezer hieronder krijgt.
Sam controleert elke bewering tegen zijn eigen lijst. Elke bewering die je niet hebt aangeleverd, gaat eruit, hoe plausibel ook.

> **Wat Sam weghaalt.** De eerste versie van het model bevat "al meer dan tien jaar ervaring". Dat stond niet in de kernpunten. Sam haalt het weg en corrigeert zelf.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kernpunten` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 180 | enter | `antwoordblok` | 560 | van below |
| 0 | focus | `camera` | 900 | op kernpunten, model, antwoordblok, sam |
| 488 | highlight | `sam` | 260 | aan |
| 488 | draw | `sam>kernpunten` | 600 |  |
| 1088 | travel | `sam>kernpunten` | 1300 | 1× request |
| 2468 | draw | `kernpunten>model` | 600 |  |
| 3068 | travel | `kernpunten>model` | 1300 | 1× data |
| 4448 | draw | `model>antwoordblok` | 600 |  |
| 5048 | travel | `model>antwoordblok` | 1300 | 1× response |
| 6428 | draw | `antwoordblok>sam` | 600 |  |
| 7028 | travel | `antwoordblok>sam` | 1300 | 1× response |
| 8408 | state | `model` | 0 | busy |
| 8408 | state | `antwoordblok` | 0 | warn |
| 8408 | state | `sam` | 0 | busy |
| 8408 | state | `pagina` | 0 | idle |
| 9308 | highlight | `sam` | 260 | uit |

**Tekstalternatief:** Stap 2: het antwoordblok uit eigen kernpunten. Verschijnt: Kernpunten, Taalmodel, Antwoordblok. Een vraag reist van Sam naar Kernpunten. Een pakketje data reist van Kernpunten naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoordblok. Een antwoord reist van Antwoordblok naar Sam. Taalmodel wordt bezig. Antwoordblok wordt een waarschuwing. Sam wordt bezig. Dienstenpagina wordt rustig.

### 4. Stap 3 en 4: koppen als deelvragen, eigen bewijs

**Soort:** Techniek · **duur tijdlijn:** 4388 ms · **wat verandert:** Eigen cijfer, Antwoordblok → Sam, Sam → Dienstenpagina, Eigen cijfer · Dienstenpagina

**Uitleg**

Eerst alleen de koppen: "Waar het bedrag van afhangt", "Wat hergebruik in de praktijk betekent", "Drie recente projecten", "Hoe een traject bij ons verloopt", "Veelgestelde vragen". Klopt het verhaal? Dan pas verhuist de bestaande tekst; de visie-alinea gaat naar de Over-pagina.
Het cijfer schrijft Sam zelf, zonder model: "In 14 van onze laatste 18 kantoorprojecten (2024–2026) kon minstens de helft van het bestaande meubilair blijven. De vier uitzonderingen waren kantoren met meubilair ouder dan vijftien jaar."

> **De uitzonderingen noemen.** Sam twijfelt of hij de vier uitzonderingen moet noemen. Hij noemt ze. Daar wordt de pagina geloofwaardiger dan die van concurrenten die alleen successen tonen.

**Meetwaarden:** Hergebruik = 14 van 18 projecten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bewijs` | 560 | van below |
| 0 | focus | `camera` | 900 | op sam, pagina, bewijs |
| 308 | travel | `antwoordblok>sam` | 1300 | 1× response |
| 1688 | draw | `sam>pagina` | 600 |  |
| 2288 | travel | `sam>pagina` | 1300 | 1× request |
| 3668 | draw | `bewijs>pagina` | 600 |  |
| 4388 | state | `model` | 0 | idle |
| 4388 | state | `antwoordblok` | 0 | ok |
| 4388 | state | `sam` | 0 | ok |
| 4388 | state | `bewijs` | 0 | ok |

**Tekstalternatief:** Stap 3 en 4: koppen als deelvragen, eigen bewijs. Verschijnt: Eigen cijfer. Een antwoord reist van Antwoordblok naar Sam. Een vraag reist van Sam naar Dienstenpagina. Eigen cijfer hoort bij Dienstenpagina. Taalmodel wordt rustig. Antwoordblok wordt gelukt. Sam wordt gelukt. Eigen cijfer wordt gelukt.

### 5. Stap 5 en 6: citeerbaar, FAQ, auteur, volgende stap

**Soort:** Techniek · **duur tijdlijn:** 1620 ms · **wat verandert:** Klantvraag → Dienstenpagina, Sam → Dienstenpagina

**Uitleg**

Drie zinnen moeten los kunnen staan: de eerste zin van het antwoordblok, de eerste zin onder "Waar het bedrag van afhangt" en de cijferzin. De FAQ krijgt vier vragen uit de aanvraagmails; zeven zoekwoordvragen gaan eruit.
Onderaan komt de auteur: Sam de Vries, eigenaar, op basis van 18 kantoorprojecten. De volgende stap is één actie: een gesprek van een half uur aanvragen, met wat de klant daarvoor meeneemt. Dan de checklist en de tweeminutentest opnieuw. Drie keer ja.

**Meetwaarden:** Tweeminutentest = 3 keer ja

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, sam, vraag, kernpunten, model, antwoordblok, bewijs |
| 240 | travel | `sam>pagina` | 1300 | 1× request |
| 1620 | state | `pagina` | 0 | ok |
| 1620 | state | `vraag` | 0 | ok |

**Tekstalternatief:** Stap 5 en 6: citeerbaar, FAQ, auteur, volgende stap. Klantvraag leidt naar Dienstenpagina. Een vraag reist van Sam naar Dienstenpagina. Dienstenpagina wordt gelukt. Klantvraag wordt gelukt.

### 6. Voor en na

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Voor: visie-alinea, opsomming van diensten, alinea over duurzaamheid, zes foto's, contactformulier. Na: de vraag als hoofdkop, een antwoordblok met prijsindicatie en hergebruikcijfer, vijf tussenkoppen als deelvragen, een eigen telling met de uitzonderingen erbij, drie projectbeschrijvingen, een FAQ met vier echte vragen, een auteur met reden en één volgende stap. De pagina is korter geworden en beantwoordt meer. Dat is de normale uitkomst, geen toeval.

> **Wat je hierna meet.** Of deze pagina vaker als bron wordt gekozen, weet je pas na de nulmeting in module 7 en drie maanden herhaling. Direct meetbaar: of de pagina geïndexeerd is, of bezoekers vaker de volgende stap zetten, en of klanten aan de telefoon de pagina noemen.

**Meetwaarden:** Vragen beantwoord = zes in plaats van nul

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, sam, vraag, kernpunten, model, antwoordblok, bewijs |
| 120 | highlight | `pagina` | 260 | aan |
| 120 | state | `pagina` | 0 | ok |
| 120 | state | `bewijs` | 0 | ok |
| 120 | state | `antwoordblok` | 0 | ok |
| 1020 | highlight | `pagina` | 260 | uit |

**Tekstalternatief:** Voor en na. Dienstenpagina wordt gelukt. Eigen cijfer wordt gelukt. Antwoordblok wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De eerste versie van het antwoordblok bevat een plausibele zin die niet in je kernpunten stond. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, sam, vraag, kernpunten, model, antwoordblok, bewijs |

**Keuze:** Het model voegt "al meer dan tien jaar ervaring" toe.

- **Weghalen: alles wat het model toevoegt, gaat eruit** ✓ — Het model schrijft uit jouw kernpunten. Elke bewering die je niet hebt aangeleverd, gaat eruit, hoe plausibel ook. Sam corrigeert zelf. *(speelt 6 gebeurtenissen)*
- **Laten staan: het klinkt goed en is waarschijnlijk waar** ✗ — Een bewering die je niet hebt aangeleverd, kun je niet onderbouwen. Het antwoordblok hoort alleen informatie uit je kernpunten te bevatten, en geen zin over het bedrijf of zijn ervaring. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Dienstenpagina, Sam, Klantvraag, Kernpunten, Taalmodel, Antwoordblok, Eigen cijfer.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Klantvraag → Dienstenpagina, Sam → Kernpunten, Kernpunten → Taalmodel, Taalmodel → Antwoordblok, Antwoordblok → Sam, Sam → Dienstenpagina, Eigen cijfer · Dienstenpagina

**Uitleg**

Een dienstenpagina herschrijven begint met de vraag en de diagnose, niet met tekst. Het model schrijft uit jouw kernpunten; alles wat het toevoegt, gaat eruit. Bewijs met uitzonderingen erbij is geloofwaardiger dan alleen successen. De pagina wordt korter en beantwoordt meer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, sam, vraag, kernpunten, model, antwoordblok, bewijs |
| 120 | travel | `sam>kernpunten` | 1300 | 1× request |
| 380 | travel | `kernpunten>model` | 1300 | 1× request |
| 640 | travel | `model>antwoordblok` | 1300 | 1× request |
| 900 | travel | `antwoordblok>sam` | 1300 | 1× request |
| 1160 | travel | `sam>pagina` | 1300 | 1× request |
| 1420 | state | `kernpunten` | 0 | ok |
| 1420 | state | `model` | 0 | idle |
| 1420 | state | `antwoordblok` | 0 | ok |
| 1420 | state | `sam` | 0 | ok |
| 1420 | state | `pagina` | 0 | ok |
| 1420 | state | `vraag` | 0 | ok |
| 1420 | state | `bewijs` | 0 | ok |

**Tekstalternatief:** Samengevat. Klantvraag leidt naar Dienstenpagina. Een vraag reist van Sam naar Kernpunten. Een vraag reist van Kernpunten naar Taalmodel. Een vraag reist van Taalmodel naar Antwoordblok. Een vraag reist van Antwoordblok naar Sam. Een vraag reist van Sam naar Dienstenpagina. Eigen cijfer hoort bij Dienstenpagina. Kernpunten wordt gelukt. Taalmodel wordt rustig. Antwoordblok wordt gelukt. Sam wordt gelukt. Dienstenpagina wordt gelukt. Klantvraag wordt gelukt. Eigen cijfer wordt gelukt.
