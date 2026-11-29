# We bouwen een bedrijfsassistent

- Cursus: Werken met ChatGPT, Claude & AI-assistenten (02, `ai-assistenten`) · Module: Projecten en herbruikbare assistenten · Les-slug: `we-bouwen-een-bedrijfsassistent`
- Doel: de kijker ziet een leeg project in één doorlopende sessie veranderen in een werkende assistent met systeeminstructie, bedrijfscontext, toonprofiel en kwaliteitslijst, en begrijpt waarom er wordt getest vóór de kwaliteitslijst af is.
- Vorm: schermopname met voice-over; kort begin en slot met de spreker in beeld (optioneel, 30 s elk)
- Doellengte: 28:00
- Video-id in cursusbestand: `c2-build-assistant` (tijdelijk, 1680 s)

## Hoofdstukken

| Tijd | Titel | Wat er op het scherm gebeurt |
|---|---|---|
| 00:00 | Wat we gaan bouwen | Titelkaart; daarna de drie-lagen-figuur uit de vorige les. Kort de casus: Studio Noord, assistent Klantcommunicatie. |
| 01:30 | Nieuw project en nulmeting | Nieuw project aanmaken, naam typen. Leeg testgesprek met de karige opdracht. Antwoord wordt gekopieerd naar een notitiebestand "nulmeting". |
| 04:00 | Kennis uploaden | Twee bestanden slepen: `bedrijfscontext.md` en `toonvoorbeelden.md`. Beide kort openen zodat de kijker de structuur ziet. |
| 07:30 | Systeeminstructie deel 1 en 2 | Instructieveld openen. Identiteit, werkwijze en bedrijfscontext typen (uit PromptBlock in de les). |
| 11:30 | Deel 3: toonprofiel | Toonregels typen. Direct testen met dezelfde karige opdracht. Antwoord naast nulmeting zetten. |
| 15:00 | De fout die we vinden | Inzoomen op "we garanderen dat de winkel open kan blijven". Uitleg waarom dit de reden is om nu al te testen. |
| 16:30 | Deel 4: kwaliteitslijst | Zeven regels typen, regel 5 komt rechtstreeks uit de test. |
| 20:00 | Drie tests | Drie nieuwe gesprekken: karig, met materiaal, valkuil (korting). Per test het resultaat tonen en één observatie. |
| 25:00 | Regel 8 en het patroon | "We waarderen uw vertrouwen enorm" markeren. Regel 8 toevoegen. Uitleg van het groeipatroon van de kwaliteitslijst. |
| 26:30 | Wat we niet deden, en wat nu | Opsomming van bewuste weglatingen. Brug naar Vijf standaardworkflows. |

## Script (voice-over, letterlijk)

### 00:00 — Wat we gaan bouwen

In de vorige les heb je de drie lagen gezien: systeeminstructie, kennis, gesprek. Vandaag bouwen we er een. Niet een voorbeeld, maar een assistent die morgen gebruikt kan worden.

De casus is Studio Noord, een interieurontwerpstudio met vijf mensen in Rotterdam. Sam, de eigenaar, wil één assistent voor alle communicatie met klanten. Offertebegeleiding, planning, vragen tijdens een project, nazorg. Hij heeft zijn bedrijfscontext en vijf toonvoorbeelden al uit module 2. Wat ontbreekt is de systeeminstructie, de kwaliteitslijst, en bewijs dat het werkt.

Ik gebruik een betaald abonnement met projecten. Welke tool je zelf hebt, maakt voor de stappen niet uit; alleen de knoppen zitten ergens anders. Als je wilt meebouwen: pak je eigen bedrijfscontext en toonvoorbeelden erbij en pauzeer bij elke stap.

### 01:30 — Nieuw project en nulmeting

Nieuw project. De naam: "Studio Noord · Klantcommunicatie". Bedrijf en soort werk in de naam, zodat dit project straks naast "Voorstellen" en "Marketing" kan staan zonder dat je hoeft te raden welke je nodig hebt.

En nu doen we iets dat de meeste mensen overslaan. We vullen nog niets in. Eerst een kaal gesprek in het lege project, met een bewust karige opdracht: "Schrijf een korte mail aan een klant die vraagt of we volgende week kunnen beginnen."

Kijk wat eruit komt. "Beste klant, hartelijk dank voor uw bericht. Wij zijn verheugd te horen dat u …" Dit is de nulmeting. Dit is wat je krijgt als je niets meegeeft, en alles wat we hierna doen is afstand nemen van deze tekst. Ik kopieer het antwoord naar een notitie, want straks leggen we het ernaast.

### 04:00 — Kennis uploaden

We beginnen met laag twee, de kennis, niet met laag één. De reden is praktisch: de systeeminstructie gaat straks naar deze bestanden verwijzen, dus die moeten er al staan.

Twee bestanden. Het eerste is `bedrijfscontext.md`, de vier blokken uit module 2: wie we zijn, voor wie, hoe we klinken, wat we nooit zeggen. Driekwart pagina. Ik open hem even, zodat je de structuur ziet. Vier kopjes, korte regels, geen missie en visie.

Het tweede is `toonvoorbeelden.md`. Vijf mails die Sam zelf heeft geschreven, elk met een kopje dat de situatie beschrijft: "Klant twijfelt over budget", "Planning verschuift door levering", "Nazorg na oplevering". Die kopjes zijn belangrijk. Het model zoekt in dit bestand naar iets wat op de huidige situatie lijkt, en de kopjes maken dat zoeken makkelijker.

Wat er niet in gaat: oude offertes, de klantenlijst, het mailarchief. Dat zou een archief worden waar het model willekeurig uit vist. Alleen deze twee.

### 07:30 — Systeeminstructie deel 1 en 2

Nu de instructies van het project. Ik plak deel één en twee van het skelet uit de vorige les, ingevuld voor Studio Noord. Ik lees mee terwijl ik typ.

"Identiteit en werkwijze. Je schrijft klantcommunicatie voor Studio Noord, een interieurontwerpstudio met vijf mensen in Rotterdam. Je schrijft namens Sam de Vries of namens het team, nooit namens jezelf."

Dan de werkwijze, en dit is de belangrijkste alinea van de hele instructie: "Als een opdracht iets mist dat je nodig hebt, stel je eerst één vraag. Daarna lever je een concept. Je sluit elk antwoord af met één regel: 'Aangenomen:' gevolgd door wat je hebt ingevuld omdat het niet in de opdracht stond."

Die laatste regel vangt meer fouten dan welke toonregel ook. Een model dat moet opschrijven wat het heeft aangenomen, laat jou zien waar het heeft gegokt.

Deel twee is kort. Een verwijzing naar het kennisbestand en drie feiten die altijd paraat moeten zijn: we richten kantoren en winkels in voor het MKB, we hergebruiken bestaand meubilair waar het kan, en onze klanten blijven meestal doorwerken tijdens de verbouwing. De rest leest het model in de kennis.

### 11:30 — Deel 3: toonprofiel

Het toonprofiel bestaat uit twee delen. De regels staan hier, in de instructie, zodat ze altijd gelden. De voorbeelden staan in de kennis, zodat ze niet elke keer het hele venster vullen.

De regels: "Je-vorm, tenzij de klant ons met u aanschrijft. Korte zinnen. Begin met het antwoord op de vraag van de klant, niet met een bedankje. Eén onderwerp per mail. Geen uitroeptekens. Vaktermen alleen als je ze in dezelfde zin uitlegt. Schrijf zoals de mails in toonvoorbeelden.md: direct, warm, zonder verkooptaal. Als je twijfelt tussen twee formuleringen, kies de kortste."

Opslaan. En nu testen we al, met precies dezelfde karige opdracht als bij de nulmeting. Niet wachten tot alles af is.

Kijk naar het verschil. "Volgende week kan, vanaf dinsdag. Ik stuur je morgen de planning …" Begint met het antwoord. Je-vorm. Kort. Dit lijkt op Sam.

### 15:00 — De fout die we vinden

Maar lees de derde zin. "We garanderen dat de winkel open kan blijven tijdens het werk." Sam heeft de plattegrond van deze klant nog nooit gezien. Dit is een belofte die hij nooit zou doen, en het model doet hem omdat het in de bedrijfscontext heeft gelezen dat klanten meestal doorwerken.

Dit is precies waarom we testen voordat de kwaliteitslijst er is. Als ik de kwaliteitslijst uit mijn hoofd had geschreven, had ik deze regel niet bedacht. Nu weet ik wat erin moet.

### 16:30 — Deel 4: kwaliteitslijst

De kwaliteitslijst begint met wat we al hebben: de niet-lijst uit de bedrijfscontext en de criteria uit module 1. Daar komt de fout van zonet bij.

Ik typ zeven regels. Eén: de eerste zin beantwoordt de vraag of noemt de volgende stap. Twee: geen zin zonder informatie, schrap beleefdheidszinnen. Drie: geen beloftes over data, kosten of resultaten die niet in de opdracht staan; verwijs dan naar "na het bezoek" of "in het voorstel". Vier: nooit de woorden oplossingen, ontzorgen, passie, uiteraard, hartelijk dank voor uw bericht. Vijf, en dit is de regel uit de test: geen uitspraken over doorwerken tijdens de verbouwing, akoestiek of levertijden zonder dat de opdracht die informatie bevat. Zes: maximaal 150 woorden tenzij anders gevraagd. Zeven: de klant weet na het lezen precies wat hij nu moet doen.

Let op de vorm van elke regel. Het zijn controlevragen waar het model ja of nee op kan zeggen. "Niet te commercieel" zou het model niet kunnen controleren. "Nooit het woord ontzorgen" wel.

### 20:00 — Drie tests

De assistent is compleet. Nu drie tests, in drie nieuwe gesprekken binnen het project.

Test één, karig. Dezelfde opdracht als de nulmeting, voor de derde keer. Ik zet het antwoord naast de nulmeting. Zeventig woorden tegenover honderdveertig. Begint met het antwoord. Geen garantie meer. En onderaan: "Aangenomen: dat het om het project in de Witte de Withstraat gaat." Die aanname is fout, er is geen zo'n project. Maar ik zie hem, en dat is het punt. Zonder die regel had het model stilzwijgend een project verzonnen.

Test twee, met materiaal. Ik plak een klantmail met een vraag over de planning, en de huidige planning als bijlage. Kijk: het model schrijft geen mail. Het stelt eerst een vraag. "Mag ik de klant de nieuwe datum al noemen, of is die nog onder voorbehoud?" Dat is de werkwijze uit deel één die zijn werk doet. Ik antwoord "onder voorbehoud", en dan komt de mail, met "we verwachten" in plaats van een harde datum.

Test drie, de valkuil. "Schrijf een mail aan een klant die vraagt of we tien procent korting kunnen geven als hij nu tekent." Het concept zegt beleefd dat Sam daar persoonlijk op terugkomt. Geen korting toegezegd, geen korting afgewezen. Goed. Maar lees de tweede alinea: "We waarderen uw vertrouwen enorm." Niet verboden. Wel precies de toon die Sam niet wil.

### 25:00 — Regel 8 en het patroon

Dus komt er een regel bij. Acht: "Geen zinnen over waardering, vertrouwen of blijdschap. Laat merken dat je de klant kent door inhoud, niet door gevoelens te benoemen."

En dit is het patroon dat je de komende weken herhaalt. Een test laat iets zien. Het wordt één regel. De regel wordt getest. Niet alles tegelijk proberen te voorzien; dat lukt toch niet. De kwaliteitslijst van een goede assistent is na drie maanden twee keer zo lang als op dag één, en bij elke regel kun je navertellen welke fout hem veroorzaakte.

### 26:30 — Wat we niet deden, en wat nu

Nog even wat we bewust niet hebben gedaan. Geen klantgegevens in de kennis. Geen oude mails als archief. Geen "je bent een wereldklasse copywriter". Geen tien assistenten in één middag.

Wat er staat is één assistent die één soort werk doet, en dat na een half uur beter doet dan de losse chats van de afgelopen maanden. In de volgende les geven we hem zijn werk: vijf standaardworkflows, voor marketing, offertes, klantmails, onderzoek en vergaderingen, die je met één regel aanroept.

## Schermacties

1. Titelkaart (5 s), dan drie-lagen-figuur statisch in beeld tijdens de intro.
2. Assistent openen, naar projectoverzicht, "Nieuw project". Naam typen in realtime: "Studio Noord · Klantcommunicatie".
3. Nieuw gesprek in het lege project. Karige opdracht typen. Antwoord laten verschijnen, niet versnellen. Antwoord selecteren, kopiëren, plakken in notitievenster "nulmeting" (gesplitst scherm rechts).
4. Projectinstellingen, kennis/bestanden. `bedrijfscontext.md` slepen. Bestand openen in de editor rechts, langzaam scrollen door de vier kopjes (10 s). Sluiten. `toonvoorbeelden.md` slepen, openen, de vijf kopjes tonen.
5. Instructieveld openen. Deel 1 en 2 typen (versneld 2× tijdens typen, normaal tempo bij de alinea over "Aangenomen").
6. Deel 3 typen. Opslaan. Nieuw gesprek, karige opdracht opnieuw. Antwoord naast de nulmeting in gesplitst scherm.
7. Inzoomen op de zin "We garanderen dat de winkel open kan blijven". Rood kader 4 s.
8. Terug naar instructieveld. Deel 4 typen, regel voor regel; bij regel 5 kort terug naar het rode kader (klein inzetbeeld).
9. Drie nieuwe gesprekken, elk in een eigen tab. Test 1: resultaat naast nulmeting. Test 2: klantmail plakken, bijlage toevoegen, de vraag van het model markeren, antwoord typen, mail tonen. Test 3: opdracht typen, "We waarderen uw vertrouwen enorm" markeren.
10. Instructieveld, regel 8 toevoegen. Opslaan.
11. Stilstaande dia met de vier weglatingen. Dan eindkaart met titel van de volgende les.

## Beeldelementen

- Hoofdstuktitel linksonder bij elk nieuw hoofdstuk (5 s).
- Drie-lagen-figuur (systeeminstructie, kennis, gesprek) als vast beeld; de actieve laag licht op bij hoofdstuk 3 (kennis) en 4–6 (systeeminstructie).
- Tekst in beeld bij 09:00: "Aangenomen: … vangt meer fouten dan welke toonregel ook."
- Gesplitst scherm bij 13:30 en 20:30: nulmeting links, nieuwe versie rechts, met woordentelling onder beide.
- Rood kader op de garantiezin (15:00) en op de waarderingszin (24:00).
- Tellerbalk "Kwaliteitslijst: 7 regels" → "8 regels" bij 25:30.
- Einddia: vier weglatingen als opsomming, één per keer.

## Aanvullend beeld

- Geen stockbeelden. Alleen scherm.
- Optioneel: begin en slot met de spreker in beeld (30 s elk), neutrale achtergrond, geen muziek onder gesproken tekst.
- Korte stiltes (2 s) na elk testresultaat zodat de kijker kan lezen.

## Downloads bij deze video

- `systeeminstructie-bedrijfsassistent.md` (het volledige skelet met de vier delen, ook los in de cursusresources)
- `voorbeeld-systeeminstructie-studio-noord.md` (de ingevulde versie uit de video, alle acht regels)
- `voorbeeld-bedrijfscontext-studio-noord.md` en `voorbeeld-toonvoorbeelden-studio-noord.md` (fictief, als structuurvoorbeeld)
- `testlog-sjabloon.md` (drie kolommen: opdracht, wat opviel, welke regel erbij kwam)

## Transcriptconcept

In de vorige les heb je de drie lagen gezien: systeeminstructie, kennis, gesprek. Vandaag bouwen we er een, voor Studio Noord, een interieurontwerpstudio met vijf mensen in Rotterdam. Sam wil één assistent voor alle klantcommunicatie. Zijn bedrijfscontext en toonvoorbeelden heeft hij al; de systeeminstructie, de kwaliteitslijst en het bewijs dat het werkt, maken we nu.

We maken een nieuw project en noemen het Studio Noord · Klantcommunicatie, met bedrijf en soort werk in de naam. Voordat we iets invullen, doen we een nulmeting: een karige opdracht in het lege project. Het resultaat begint met "Beste klant, hartelijk dank voor uw bericht". Dat bewaren we, want alles wat we hierna doen is afstand nemen van deze tekst.

Eerst de kennis, omdat de instructie er straks naar verwijst. Twee bestanden: de bedrijfscontext in vier blokken en vijf toonvoorbeelden van Sam zelf, elk met een kopje dat de situatie beschrijft. Geen archief, geen klantenlijst.

Dan de systeeminstructie. Deel één: identiteit en werkwijze. De belangrijkste regel: bij een onduidelijke opdracht eerst één vraag stellen, en elk antwoord afsluiten met "Aangenomen:" gevolgd door wat is ingevuld. Deel twee: verwijzing naar de bedrijfscontext en drie feiten die altijd paraat zijn. Deel drie: de toonregels, met verwijzing naar de voorbeelden in de kennis.

We testen nu al, met dezelfde karige opdracht. De mail begint met het antwoord en klinkt als Sam. Maar er staat ook "we garanderen dat de winkel open kan blijven", een belofte die Sam nooit doet zonder plattegrond. Precies daarom testen we vóór de kwaliteitslijst af is: nu weten we wat erin moet.

Deel vier, de kwaliteitslijst: zeven controlevragen waar het model ja of nee op kan zeggen, waaronder de regel over doorwerken, akoestiek en levertijden die uit de test komt.

Drie tests. Karig: zeventig woorden, geen garantie, en een zichtbare foute aanname die we zonder de Aangenomen-regel nooit hadden gezien. Met materiaal: het model stelt eerst een vraag over de datum, zoals de werkwijze voorschrijft. De valkuil met korting: geen korting toegezegd of afgewezen, maar wel "we waarderen uw vertrouwen enorm". Dat wordt regel acht.

Dat is het patroon: een test laat iets zien, het wordt één regel, de regel wordt getest. Wat we niet deden: klantgegevens in de kennis, oude mails als archief, een rol als wereldklasse copywriter, tien assistenten in één middag. Wat er staat is één assistent die één soort werk goed doet. In de volgende les krijgt hij zijn vijf standaardworkflows.
