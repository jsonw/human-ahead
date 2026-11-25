# Storyboard — Gevoelige gegevens

Scène `gevoelige-gegevens` · versie 1 · les: ai-assistenten/gevoelige-gegevens · Werken met ChatGPT, Claude & AI-assistenten · module "Betrouwbaarheid"

Gegenereerd uit `src/content/scenes/gevoelige-gegevens.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie soorten gegevens die je niet zomaar in een assistent plakt: persoonsgegevens, bedrijfsgeheimen en vertrouwelijke gegevens van anderen.
- Een ladder van vier vragen die bepaalt wat je wel, niet en na anonimiseren mag gebruiken.
- Wat het verschil is tussen een gratis consumentenaccount en een zakelijke omgeving, en waarom dat verschil juridisch is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `mail` | E-mail | Klachtmail | naam, adres, factuurbedrag, ziekte | (-16.31, 4.27) | — |
| `ladder` | Beslissing | Ladder | nodig? anonimiseren? zakelijk? twijfel? | (-9.45, -2.59) | — |
| `anoniem` | Document | Geanonimiseerd | 'de klant', bedrag afgerond | (-2.59, -9.45) | — |
| `assistent` | AI-assistent | Assistent | net zo goed antwoord | (4.27, -16.31) | — |
| `zakelijk` | Kluis | Zakelijke omgeving | verwerkersovereenkomst, geen training | (12.88, -0.84) | — |
| `nooit` | Waarschuwing | Nooit | medisch, kinderen, wachtwoorden | (6.02, 6.02) | — |
| `medewerker` | Medewerker | Kantoormedewerker | zet de naam er zelf weer in | (-0.84, 12.88) | — |

## Verbindingen

`mail` → `ladder` · `ladder` → `anoniem` · `ladder` → `zakelijk` · `zakelijk` → `assistent` · `nooit` → `ladder` · `anoniem` → `assistent` · `assistent` → `medewerker`

## Stappen

### 1. De verleiding

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Klachtmail, Kantoormedewerker, Assistent

**Uitleg**

Je hebt een klantdossier, een boze mail met naam en adres, en een assistent die er in tien seconden iets zinnigs over zegt. De vraag is niet of het werkt. De vraag is waar die gegevens heen gaan, wie ze mag zien, en of jij dat aan de klant, de medewerker of de toezichthouder kunt uitleggen. Dezelfde zorgvuldigheid die je ook bij een nieuwe boekhouder zou toepassen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mail` | 560 | van below |
| 90 | enter | `medewerker` | 560 | van below |
| 180 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent |
| 488 | state | `mail` | 0 | warn |

**Tekstalternatief:** De verleiding. Verschijnt: Klachtmail, Kantoormedewerker, Assistent. Klachtmail wordt een waarschuwing.

### 2. Drie soorten gegevens

**Soort:** Idee · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Persoonsgegevens: alles wat naar een levend persoon te herleiden is. Een assistent is een derde partij die deze gegevens namens jou verwerkt; daar hoort een verwerkersovereenkomst bij. Bedrijfsgeheimen: je prijsopbouw, je marges, een offerte die nog niet is verstuurd. Vertrouwelijke gegevens van anderen: hier is het niet jouw risico maar dat van iemand anders, en jij hebt beloofd ervoor te zorgen.

> **Gratis versus zakelijk, in grote lijnen.** Gratis consumentenaccounts kunnen je invoer gebruiken om modellen te trainen en bieden doorgaans geen verwerkersovereenkomst. Zakelijke abonnementen bieden die meestal wel. De details verschillen per leverancier en veranderen: controleer de actuele voorwaarden. Dit is geen juridisch advies.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent |
| 120 | highlight | `mail` | 260 | aan |
| 120 | state | `mail` | 0 | warn |
| 1020 | highlight | `mail` | 260 | uit |

**Tekstalternatief:** Drie soorten gegevens. Klachtmail wordt een waarschuwing.

### 3. Vraag 1 en 2: nodig? anonimiseren?

**Soort:** Techniek · **duur tijdlijn:** 2954 ms · **wat verandert:** Ladder, Geanonimiseerd, Klachtmail → Ladder, Ladder → Geanonimiseerd

**Uitleg**

Moet het model dit weten voor de taak? Meestal niet. Om een antwoord op een klacht te schrijven, hoeft het model de naam en het adres van de klant niet te kennen. Laat weg wat niet nodig is; dit lost het grootste deel op.
Kan het geanonimiseerd? Vervang namen door rollen, rond bedragen af, verschuif data, haal adressen weg. Let op combinaties: 'de bakker op de hoek in een dorp van 800 inwoners' is zonder naam alsnog herleidbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ladder` | 560 | van below |
| 90 | enter | `anoniem` | 560 | van below |
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent, ladder, anoniem |
| 398 | draw | `mail>ladder` | 528 |  |
| 926 | travel | `mail>ladder` | 1300 | 1× data |
| 2306 | draw | `ladder>anoniem` | 528 |  |
| 2954 | state | `ladder` | 0 | busy |
| 2954 | state | `anoniem` | 0 | ok |

**Tekstalternatief:** Vraag 1 en 2: nodig? anonimiseren?. Verschijnt: Ladder, Geanonimiseerd. Een pakketje data reist van Klachtmail naar Ladder. Ladder leidt naar Geanonimiseerd. Ladder wordt bezig. Geanonimiseerd wordt gelukt.

### 4. Vraag 3 en 4: zakelijk, of niet

**Soort:** Techniek · **duur tijdlijn:** 1748 ms · **wat verandert:** Zakelijke omgeving, Ladder → Zakelijke omgeving, Zakelijke omgeving · Assistent

**Uitleg**

Kan het niet zonder de echte gegevens, dan alleen in een omgeving met verwerkersovereenkomst waar invoer niet voor training wordt gebruikt, en alleen als dit past binnen wat je met je klanten hebt afgesproken. Dit is de uitzondering, niet de regel. Twijfel je? Dan niet. 'Gebruik hier geen AI voor' is een volwaardige conclusie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zakelijk` | 560 | van below |
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent, ladder, anoniem, zakelijk |
| 308 | draw | `ladder>zakelijk` | 600 |  |
| 1028 | draw | `zakelijk>assistent` | 600 |  |
| 1748 | state | `ladder` | 0 | idle |
| 1748 | state | `zakelijk` | 0 | ok |

**Tekstalternatief:** Vraag 3 en 4: zakelijk, of niet. Verschijnt: Zakelijke omgeving. Ladder leidt naar Zakelijke omgeving. Zakelijke omgeving hoort bij Assistent. Ladder wordt rustig. Zakelijke omgeving wordt gelukt.

### 5. Nooit, in geen enkele omgeving

**Soort:** Probleem · **duur tijdlijn:** 2188 ms · **wat verandert:** Nooit, Nooit · Ladder

**Uitleg**

Medische gegevens, strafrechtelijke gegevens, gegevens over kinderen, financiële gegevens van personen, wachtwoorden en toegangscodes, en alles wat onder een geheimhoudingsverklaring valt die derden uitsluit. Hier helpt een zakelijk abonnement niet; hier is de afweging al gemaakt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nooit` | 560 | van below |
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent, ladder, anoniem, zakelijk, nooit |
| 308 | highlight | `nooit` | 260 | aan |
| 308 | draw | `nooit>ladder` | 600 |  |
| 1028 | state | `nooit` | 0 | error |
| 1928 | highlight | `nooit` | 260 | uit |

**Tekstalternatief:** Nooit, in geen enkele omgeving. Verschijnt: Nooit. Nooit hoort bij Ladder. Nooit wordt een fout.

### 6. Van Dijk: dertig seconden extra werk

**Soort:** Voorbeeld · **duur tijdlijn:** 6668 ms · **wat verandert:** Klachtmail → Ladder, Ladder → Geanonimiseerd, Geanonimiseerd → Assistent, Assistent → Kantoormedewerker

**Uitleg**

Een klant klaagt in een lange mail over een installatie, met naam, adres, telefoonnummer, het factuurbedrag en de opmerking dat zijn vrouw ziek is. Vraag 1: moet het model de naam, het adres en de ziekte kennen? Nee, het volstaat dat er 'een dringende persoonlijke reden' is. Vraag 2: de mail wordt ingekort tot de klacht zelf, met 'de klant' in plaats van de naam en het bedrag afgerond.
Het antwoord is net zo goed als met de volledige mail. De medewerker zet de naam er zelf weer in bij het versturen. Geen persoonsgegevens de deur uit.

**Meetwaarden:** Extra werk = dertig seconden

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent, ladder, anoniem, zakelijk, nooit |
| 120 | highlight | `medewerker` | 260 | aan |
| 120 | travel | `mail>ladder` | 1300 | 1× data |
| 1620 | draw | `anoniem>assistent` | 528 |  |
| 2148 | travel | `anoniem>assistent` | 1300 | 1× data |
| 3528 | draw | `assistent>medewerker` | 600 |  |
| 4128 | travel | `assistent>medewerker` | 1300 | 1× response |
| 5508 | state | `anoniem` | 0 | ok |
| 5508 | state | `assistent` | 0 | ok |
| 5508 | state | `medewerker` | 0 | ok |
| 5508 | state | `mail` | 0 | idle |
| 5508 | state | `nooit` | 0 | idle |
| 6408 | highlight | `medewerker` | 260 | uit |

**Tekstalternatief:** Van Dijk: dertig seconden extra werk. Een pakketje data reist van Klachtmail naar Ladder. Ladder leidt naar Geanonimiseerd. Een pakketje data reist van Geanonimiseerd naar Assistent. Een antwoord reist van Assistent naar Kantoormedewerker. Geanonimiseerd wordt gelukt. Assistent wordt gelukt. Kantoormedewerker wordt gelukt. Klachtmail wordt rustig. Nooit wordt rustig.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt een klantdossier laten samenvatten in een gratis account. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent, ladder, anoniem, zakelijk, nooit |

**Keuze:** Een klantdossier, een gratis account.

- **Niet zo doen: eerst de ladder, en anonimiseren of een zakelijke omgeving** ✓ — Een dossier bevat persoonsgegevens. Vraag je af of het model het dossier nodig heeft, anonimiseer, of gebruik een zakelijke omgeving met verwerkersovereenkomst. *(speelt 5 gebeurtenissen)*
- **Alleen de naam weghalen en plakken** ✗ — Een combinatie van overige details (functie, bedrijf, plaats, situatie) kan alsnog naar één persoon wijzen. Anonimiseren gaat over herleidbaarheid, niet over namen. *(speelt 5 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klachtmail, Kantoormedewerker, Assistent, Ladder, Geanonimiseerd, Zakelijke omgeving, Nooit.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Klachtmail → Ladder, Ladder → Geanonimiseerd, Ladder → Zakelijke omgeving, Zakelijke omgeving · Assistent, Nooit · Ladder, Geanonimiseerd → Assistent, Assistent → Kantoormedewerker

**Uitleg**

Drie soorten gegevens vragen om een pauze: persoonsgegevens, bedrijfsgeheimen, vertrouwelijke gegevens van anderen. Vier vragen: nodig? anonimiseren? zakelijke omgeving? twijfel? Stop bij de eerste uitweg. Gratis consumentenaccounts bieden doorgaans geen verwerkersovereenkomst; dit is een AVG-kwestie, geen handigheidskwestie. Sommige gegevens gaan in geen enkele omgeving in een assistent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op mail, medewerker, assistent, ladder, anoniem, zakelijk, nooit |
| 120 | travel | `mail>ladder` | 1300 | 1× request |
| 380 | travel | `anoniem>assistent` | 1300 | 1× request |
| 640 | travel | `assistent>medewerker` | 1300 | 1× request |
| 900 | state | `mail` | 0 | idle |
| 900 | state | `ladder` | 0 | ok |
| 900 | state | `anoniem` | 0 | ok |
| 900 | state | `assistent` | 0 | ok |
| 900 | state | `zakelijk` | 0 | ok |
| 900 | state | `nooit` | 0 | warn |
| 900 | state | `medewerker` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Klachtmail naar Ladder. Ladder leidt naar Geanonimiseerd. Ladder leidt naar Zakelijke omgeving. Zakelijke omgeving hoort bij Assistent. Nooit hoort bij Ladder. Een vraag reist van Geanonimiseerd naar Assistent. Een vraag reist van Assistent naar Kantoormedewerker. Klachtmail wordt rustig. Ladder wordt gelukt. Geanonimiseerd wordt gelukt. Assistent wordt gelukt. Zakelijke omgeving wordt gelukt. Nooit wordt een waarschuwing. Kantoormedewerker wordt gelukt.
