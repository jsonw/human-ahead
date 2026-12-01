# Rapport controleur A: bijlagen cursus 2 en 4 (1 december 2026)

Bijlagen: `bedrijfscontext.md` en `vijf-standaardworkflows.md` (cursus 2, Werken met AI-assistenten) en `personalisatieregels.md` (cursus 4, Marketing met AI). Vergeleken met de lessen "Een gestructureerde briefing schrijven", "We bouwen een bedrijfsassistent", "Vijf standaardworkflows", het eindproject van cursus 2, "Gepaste personalisatie", "AVG en personalisatie" en het eindproject van cursus 4. "Voor" is gemeten na opnieuw bouwen met het gerepareerde bouwscript, vóór inhoudelijke wijzigingen. Ingevulde casussen: `bedrijfscontext-ingevuld.md`, `vijf-standaardworkflows-ingevuld.md`, `personalisatieregels-ingevuld.md` in deze map.

## 1. Bedrijfscontext

**Voor (3 pagina's).** Blok 1 en blok 3 waren codeblokken met [haken]: in de pdf kun je er niet in schrijven. In blok 2 en blok 4 waren de invulkolommen een paar centimeter breed ("Lezer 1", "Onze regels"). "Altijd paraat" had korte streepjes voor hele zinnen. Niet uitgelegd hoe je van het ingevulde sjabloon naar het tekstbestand `bedrijfscontext.md` komt. "Twee of drie" toonvoorbeelden, terwijl het eindproject er minstens drie vraagt. "Plak het als eerste bericht als je geen betaald abonnement hebt" klopt niet voor elke assistent (de cursus noemt zelf projecten voor gratis Claude-accounts). De afvinklijst mengde testuitkomsten met eisen aan het document; geen plek om vast te leggen wat de test opleverde.

**Na (4 pagina's, laatste ongeveer 55% gevuld).** Blok 1, toonregels, toonvoorbeelden, blok 4 en "Altijd paraat" zijn tabellen met een brede invulkolom; blok 2 heeft een kolom per vraag en een rij per lezer. De vier soorten verboden staan als uitleg boven een lege tabel van zeven rijen. "Zo vul je het in" zegt: alleen je antwoorden overnemen in één tekstbestand; het voorbeeld toont die vorm (met versie en datum). Testtabel (wat ging mis, welk blok, wat veranderd) en een aparte "Klaar als" die de checklist uit de les volgt. Geen spreadsheet: het eindproduct is een tekstbestand van één pagina.

**Invullen (Groenrijk Hoveniers, Zwolle).** Met de nieuwe tabellen in een half uur in te vullen. Het blok "Altijd paraat" overlapt met blok 1; dat is zo bedoeld (de les zet die drie feiten in de systeeminstructie) en staat er nu bij.

## 2. Vijf standaardworkflows

**Voor (5 pagina's).** Per kaart zowel "Aanroepregel" als "Voorbeeldopdracht met echte invoer", terwijl de aanroepregel al een voorbeeld had: dubbele vraag. Invulkolom ongeveer een kwart van de breedte, bij kaart 1 nog smaller. Drie stapregels terwijl de les twee tot vier vraagt. "Wat ik na de test heb aangepast" was één kort streepje; het eindproject vraagt ook de tweede workflow na te lopen, de bijlage noemde dat niet. In "Klaar als" brak de regel met `workflows.md` in drie kolommen (zie Bouwscript). Niet zichtbaar hoe een kaart in `workflows.md` eruitziet.

**Na (5 pagina's, laatste ongeveer 45% gevuld).** De uitleg per kaartregel staat één keer boven de kaarten; de kaarten hebben korte labels en een invulkolom van ongeveer driekwart. Voorbeeldopdracht en aanroepregel zijn samengevoegd. "Stap 3 of 4, als nodig". Testtabel met rijen voor workflow 1 (nu) en workflow 2 (eindproject); ook in "Wanneer" en "Klaar als" opgenomen. Het voorbeeld van Van Dijk toont nu de hele kaart als tekst, met de regel vooraf en een wijzigingsregel. Elke kaart staat in de pdf heel op één pagina. Geen spreadsheet: het eindproduct is een tekstbestand voor de kennis van de assistent.

**Invullen (Groenrijk Hoveniers).** Werkt; de vervangende workflow "planning" (die de les zelf noemt) past minder goed bij de tekstpatronen, maar "plannen" is een patroon uit module 3. Niet aangepast.

## 3. Personalisatieregels

**Voor (4 pagina's).** De AVG-tabel had zeven smalle kolommen en liep over twee pagina's; "blijft / anders / valt weg" stond alleen in rij 1. Regels genummerd 1 tot 5 in drie tabellen zonder instructie om overal hetzelfde nummer te gebruiken. "Regels die ik anders inricht" en "Twijfels" waren korte streepjes. Smalle invulkolommen in stap 1 en de niet-lijst. Kop "Voorbeeld" los onderaan pagina 3, tabel op pagina 4. Geen controlepunt voor afmelden of intrekken van toestemming binnen een segment (het eindproject van de cursus noemt dit gat zelf bij Studio Noord). Geen verwijzing naar de segmentprompt uit de les. Bij een signaal uit cookies stond niet dat je het alleen mag gebruiken bij wie toestemming gaf.

**Na (4 pagina's, laatste ongeveer 60% gevuld).** Segmenten en regels, uitlegtest en AVG-toets zijn gemarkeerd als spreadsheet (tabbladen "Segmenten en regels", "Uitlegtest", "AVG-toets"), met een kolom "Nr." en de instructie om elke regel een nummer te geven; keuzes staan in de kopregel. "Anders (hoe)" zit in de besluitkolom; twijfels hebben een eigen tabel (twijfel, aan wie, wanneer). Stap 1 benoemt dat cookiesignalen alleen gelden voor wie toestemming gaf. Stap 3 verwijst naar de prompt uit de les, zonder klantgegevens. Niet-lijst met een voorgevulde rij voor gevoelige gegevens. Controle met een achtste punt (afmelden en intrekken), "Wie controleert" staat nu bovenaan de controle. Disclaimer voorzichtiger: helpt, garandeert geen naleving. Kop en tabel van het voorbeeld staan samen. `sheet: true` gezet op het Resource-item.

**Invullen (Kookstudio Peper & Zout, Utrecht).** Leverde een echte vondst op: een regel op bekeken pagina's haalde de uitlegtest, maar het signaal kwam uit cookies die alleen voor statistiek waren geaccepteerd. De nieuwe tekst bij stap 1 laat dat eerder zien. Dieetwensen bleken een voor de hand liggende valkuil voor de niet-lijst.

## Koppeling met de cursussen

- Alle drie de Resource-items staan in de juiste cursus en het eindproject noemt ze (cursus 2: "Bedrijfscontext", "Vijf standaardworkflows"; cursus 4: "Personalisatieregels"). Ondertitels in de bijlagen kloppen met de moduletitels.
- Bijgewerkt: `description` van alle drie, `purpose` van personalisatieregels ("binnen de regels valt" in plaats van "mag"), `sheet: true` bij personalisatieregels.
- Gemeld, niet gewijzigd: in `02-ai-assistenten.ts` zegt quizvraag c2m2q3 "Dit worden de eerste regels van je bedrijfscontext in module 5", maar de bedrijfscontext schrijf je in module 2 (les "Een gestructureerde briefing schrijven"). Ook de lessen zelf zeggen "als je geen betaald abonnement hebt" (briefingles en eindproject cursus 2); dat geldt niet voor elke assistent.

## Bouwscript (niet aangeraakt, wel gevonden)

- Een afvinkpunt met `code` erin breekt in de pdf in drie kolommen: `li.check` is `display: flex`, waardoor tekst en `<code>` losse flexitems worden. In mijn bijlagen omzeild; andere bijlagen met code in een afvinkpunt hebben hetzelfde probleem. Oplossing in het script: de tekst van het afvinkpunt in één `<span>` zetten.
- Tabelkolommen krijgen geen vaste breedte, ook niet in Word: een lege invulkolom is zo breed als zijn kopregel. Ik heb dat in de inhoud opgevangen (korte labels, lange kop boven de invulkolom).
- Alleen helemaal lege rijen krijgen schrijfruimte; rijen met een label niet. Bij één regel tekst is dat genoeg.
- Een tabel zonder spreadsheetmarkering kan over een pagina breken; de kopregel wordt dan herhaald. In mijn drie bijlagen breken alleen de voorbeeldtabel "Startpunt uit de les" (workflows) en een lange afvinklijst (personalisatie), allebei met herhaalde kop of zonder losse regel.

## Controle

`npx tsc --noEmit`: geen fouten. `npx vitest run`: 15 bestanden, 120 tests geslaagd.

## Wat ik niet zeker weet

- Of "opvolging van een gevraagde berekening" (voorbeeld Van Dijk, uit de les) onder gerechtvaardigd belang valt en niet als reclamemail onder de Telecommunicatiewet; ik heb het voorbeeld uit de les laten staan met "verdedigbaar". Een jurist zou hier naar moeten kijken.
- De docx heb ik alleen met QuickLook en textutil bekeken, niet in Word zelf; QuickLook toont tabellen smaller dan Word waarschijnlijk doet.
- De tests in de casussen zijn gesimuleerd: ik heb de bijlagen niet in een echte assistent gedraaid.
