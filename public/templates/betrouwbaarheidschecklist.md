# Betrouwbaarheidschecklist

*Human Ahead · Cursus 6: Automatiseren met AI, n8n & Make · Module 6 Betrouwbaarheid*

- **Waarvoor:** Je workflow blijft werken als een systeem hapert, iets dubbel binnenkomt of de kosten oplopen.
- **Wanneer:** Vóór de eerste productiedag en na elke grotere wijziging.
- **Tijd:** Reken op een dagdeel, inclusief de zes tests.
- **Zo vul je het in:** Vink een punt pas af als je er één regel bewijs bij kunt schrijven: waar het zit, hoe je het testte en wanneer. Wat je niet kunt onderbouwen, wordt je takenlijst.

Acht onderwerpen die je toevoegt voordat een workflow in productie gaat. Elk punt krijgt niet alleen een vinkje maar één regel bewijs: waar het zit, hoe je het hebt getest, wanneer. Een punt dat je niet kunt onderbouwen, is niet afgevinkt; dat is je takenlijst voor volgende week.

Workflow: ______________________   Datum: ___________   Ingevuld door: ______________________

Drie soorten storingen: tijdelijk geen antwoord (retries), nooit antwoord (time-outs), twee keer binnen (ontdubbeling). De logs vertellen achteraf welke. De andere vier zijn ontwerp: goedkeuring, fallback, kosten, noodstop.

## 1. Retries

- [ ] Alleen bij tijdelijke fouten: 500, 429 en time-outs
- [ ] 401 (sleutel klopt niet) en 404 (bestaat niet) eindigen in het uitzonderingspad; in een eigen lus krijgen ze geen retry
- [ ] Maximaal drie pogingen, met een wachttijd ertussen, daarna uitzonderingspad
- [ ] Ingebouwd in n8n: Retry On Fail met Max Tries 3 en Wait Between Tries 5000 ms (maximaal 5 pogingen en 5000 ms, elke keer even lang)
- [ ] Steeds langer wachten nodig (backoff, bijvoorbeeld 10, 30, 90 seconden)? Zelf gebouwd: On Error op Continue (using error output), daarna een controle op foutcode en teller, een Wait-node en terug naar de stap
- [ ] Alleen ingeschakeld op nodes die met externe systemen praten
- [ ] Een retry herhaalt nooit de AI-stap, alleen de externe actie die faalde

Bewijs (voorbeeld: "CRM-node, Max Tries 3, 5000 ms, getest met ongeldige sleutel op 3 oktober"): ______________________________________________

## 2. Logboek

- [ ] Eén logregel per run: tijdstip, uniek kenmerk, wat kwam binnen (samengevat), beslissing, actie, resultaat, duur
- [ ] Gelogd op drie plekken: direct na ontvangst, na elke beslissing, na elke externe actie
- [ ] Eigen log (spreadsheet of tabel) naast het uitvoeringslog van het platform, leesbaar voor een collega
- [ ] Niet meer persoonsgegevens dan nodig om storingen te vinden en klantvragen te beantwoorden
- [ ] Bewaartermijn vastgelegd (bijvoorbeeld negentig dagen) en opruimen geregeld
- [ ] Alleen toegankelijk voor wie hem nodig heeft

Bewijs: ______________________________________________

## 3. Time-outs

- [ ] Elke node die met een extern systeem praat heeft een time-out
- [ ] Waarde past bij het systeem: CRM-aanroep 15 tot 30 seconden, AI-stap op lange tekst 60 tot 120 seconden
- [ ] Een time-out telt als tijdelijke fout en krijgt een retry

Bewijs: ______________________________________________

## 4. Ontdubbeling

- [ ] Logica-blok direct na de trigger (na de noodstop)
- [ ] Op een uniek kenmerk van de gebeurtenis: inzending-id, ordernummer, bericht-id, of anders e-mailadres plus afgerond tijdstip plus eerste vijftig tekens
- [ ] Niet op e-mailadres alleen
- [ ] Gezien-lijst (tabel met id en tijdstip) wordt weggeschreven vóór de acties, niet erna
- [ ] Afgewezen dubbelen worden gelogd, zodat je kunt controleren of de regel te streng is

Bewijs: ______________________________________________

## 5. Menselijke goedkeuring

- [ ] Elke onomkeerbare actie heeft een mens ervoor: verzenden, betalen, publiceren, verwijderen, afspraak maken met een klant
- [ ] De goedkeuringsstap zit op precies één plek, vlak vóór de onomkeerbare actie
- [ ] Toont alleen wat nodig is om te beslissen: klantnaam, concept, label van de AI-stap, link naar de bron
- [ ] Twee knoppen, hooguit drie: goedkeuren, afwijzen, aanpassen; afwijzen logt waarom
- [ ] Verloopt: herinnering na een werkdag, uitzondering na twee dagen
- [ ] Verwijderen van de stap gebeurt alleen per categorie, na weken log, met een steekproef die blijft

Bewijs: ______________________________________________

## 6. Fallback

- [ ] Per externe actie bepaald wat er gebeurt na drie mislukte pogingen: wachtrij, mens of optioneel doorgaan
- [ ] Wachtrij wordt automatisch opnieuw geprobeerd (bijvoorbeeld elk uur) en is zichtbaar voor een collega
- [ ] Wat niet kan wachten (storingsmelding, deadline) gaat ongewijzigd naar een mens met label "handmatig"
- [ ] Alleen echt optionele stappen gaan door zonder de stap, met melding ("geen concept, schrijf zelf")
- [ ] Een uitgevallen classificatie zet alles op ONZEKER en naar een mens; nooit stil doorgaan
- [ ] Getest door de storing te veroorzaken: sleutel tijdelijk uit, inzending in wachtrij, wachtrij loopt later leeg

Bewijs: ______________________________________________

## 7. Kosten

- [ ] Per verwerking doorgerekend in drie scenario's: normaal, lange invoer, piekvolume (zie het kostenrekenblad)
- [ ] Invoer naar AI-stappen afgeknipt op een vast aantal tekens
- [ ] Plafond per run (bij agent-stappen: maximaal tien stappen) en per dag; daarboven wachtrij en melding
- [ ] Budgetmelding bij de AI-leverancier op het dubbele van het normale scenario

Bewijs: ______________________________________________

## 8. Noodstop

- [ ] Eén schakelaar (AAN/UIT) op een plek zonder platformtoegang: cel in een gedeelde spreadsheet, variabele, rij in een tabel
- [ ] Duidelijke naam en uitleg ernaast: wat hij doet, wie hem mag omzetten
- [ ] Wordt als eerste node na de trigger gecontroleerd, vóór de ontdubbeling; op UIT: log "gestopt door noodstop" en stop
- [ ] Foutmeldingen bevatten workflow, uniek kenmerk, node, letterlijke fout, tijdstip, link en wat de ontvanger kan doen
- [ ] Storingsmeldingen gaan naar een apart kanaal dat minstens twee mensen volgen
- [ ] Dagelijkse samenvatting van vijf regels op een vast tijdstip; nul runs op een werkdag geeft een apart stilte-alarm
- [ ] Een tweede persoon heeft de noodstop zelf bediend en weet wat te doen bij een klacht over dubbele mails

Bewijs (naam tweede persoon en oefendatum): ______________________________________________

## Testen door te veroorzaken

Zes uitzonderingen, zes schermafbeeldingen van de logregel. Dit is je regressietest voor wie over een half jaar iets wijzigt.

| Veroorzaakt door | Verwachte logregel | Datum getest | Schermafbeelding |
|---|---|---|---|
| Hetzelfde formulier twee keer versturen | gestopt als dubbel | | |
| Noodstop op UIT | gestopt door noodstop | | |
| Verplicht veld leeg | melding onvolledig | | |
| Bericht dat in geen categorie past | ONZEKER, naar mens, geen concept | | |
| Sleutel CRM tijdelijk ongeldig (401) | uitzonderingspad (in een eigen lus zonder retry) | | |
| CRM onbereikbaar (time-out) | drie pogingen, dan wachtrij plus melding | | |

## Zo gebruik je dit

Loop de acht punten af vóór de eerste productiedag en na elke grotere wijziging. Bewaar de lijst bij het architectuurcanvas en de documentatie, met datum. De noodstop draait niets terug: hij hoort naast de mens vóór de onomkeerbare actie, niet in plaats ervan.
