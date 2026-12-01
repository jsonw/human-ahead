# App-specificatie (sjabloon)

*Human Ahead · Cursus 7: Bouwen met AI · Eindproject Mijn eerste bedrijfsapp met AI*

- **Waarvoor:** Je beschrijft je app op één pagina voor je een bouwtool opent, zodat rechten en risico's vanaf het begin kloppen.
- **Wanneer:** Vóór je gaat bouwen in Lovable of een vergelijkbare tool. Bijwerken na elke bouwronde.
- **Tijd:** Een dagdeel.
- **Zo vul je het in:** Vul de zes kopjes in, besteed de meeste tijd aan kopje 4 (rechten) en plak daarna de bouwopdracht onderaan als eerste opdracht in je bouwtool.

Eén pagina met zes kopjes die je schrijft vóór je een bouwtool opent. De kwaliteit van je app wordt bepaald in het beschrijven en het inspecteren, niet in het genereren: begin je bij knoppen, dan krijg je knoppen.

App: ______________________   Bedrijf: ______________________   Versie: v____   Datum: ___________   Eigenaar in het bedrijf: ______________________

## 1. Doel

Eén zin per vraag.

- Welk probleem lost dit op? ______________________________________________
- Voor wie? ______________________________________________
- Hoe merk je dat het werkt? ______________________________________________
- Wat doe je nu in een spreadsheet, mailbox of notitieblok dat dit vervangt? ______________________________________________

Kwadrant uit de beslismatrix (les 1): zelf bouwen / bouwen met zorg / alleen met review / niet zelf

## 2. Gebruikers

Welke rollen, hoeveel mensen per rol, en wat elke rol moet kunnen. Een rol die alles mag, is meestal nog niet doordacht.

| Rol | Aantal mensen | Wat deze rol moet kunnen doen (kerntaak eerst) |
|---|---|---|
| | | |
| | | |
| | | |

## 3. Gegevens

Welke soorten dingen (tabellen) zitten erin en hoe hangen ze samen. Nog geen kolommen; wel per tabel of er gegevens van meer dan één persoon in staan, want daar zijn toegangsregels niet optioneel. Een spreadsheet herhaalt; een database verwijst. Namen en adressen staan één keer, in een eigen tabel.

| Tabel (één soort ding) | Verwijst naar | Gegevens van meer dan één persoon? | Velden met vaste opties (worden keuzelijsten) |
|---|---|---|---|
| gebruikers | geen | ja | rol |
| | | | |
| | | | |
| | | | |

## 4. Rechten

Het belangrijkste kopje van de zes: het bepaalt het datamodel en de RLS-regels. Schrijf per rol en per tabel een zin per actie. Dit worden straks letterlijk de toegangsregels in de database.

Voorbeeld uit de les: "Lezen: eigen rijen, of alle rijen voor rol beheerder. Toevoegen: elke ingelogde gebruiker, alleen met zichzelf als eigenaar. Wijzigen: alleen eigen rijen. Verwijderen: niemand via de app."

| Tabel | Lezen | Toevoegen | Wijzigen | Verwijderen |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

- [ ] Elke regel verwijst naar de ingelogde gebruiker of zijn rol; er is geen regel die altijd waar is
- [ ] Rechten worden afgedwongen in de database (Row Level Security), niet alleen in het scherm
- [ ] Acties die geld, verzending of verwijdering raken, worden op de server gecontroleerd

## 5. AI-stap

Wat doet het model precies, met welke invoer, en wat gebeurt er met de uitkomst vóór een mens hem ziet? Bedragen berekent software; het model mag de toelichting schrijven. Beslissingen over mensen neemt een mens. Een voorgestelde status of categorie is een voorstel dat iemand bevestigt.

- Wat het model doet (één zin): ______________________________________________
- Invoer (alleen de velden die nodig zijn): ______________________________________________
- Antwoordvorm (vast aantal regels, vaste velden, label uit een lijst): ______________________________________________
- Controle vóór tonen of opslaan (lengte, type, onverwachte inhoud): ______________________________________________
- Welke beslissing blijft bij een mens: ______________________________________________
- Bij een fout van de dienst toont de app: ______________________________________________ (bijvoorbeeld "omschrijving tijdelijk niet beschikbaar"; niets verzinnen)

- [ ] De aanroep loopt via de server, nooit vanuit de browser
- [ ] De sleutel staat in een omgevingsvariabele aan de serverkant, met een maandlimiet bij de leverancier

## 6. Risico's

Wat kan er misgaan met gegevens, met geld, met vertrouwen, en wat doe je om het te voorkomen of te beperken?

| Risico | Gegevens, geld of vertrouwen | Hoe voorkomen of beperken | Wie controleert |
|---|---|---|---|
| Verkeerde rol ziet andermans rij via de URL | gegevens | RLS per tabel; test met twee accounts | |
| Sleutel zichtbaar in de browser | geld en gegevens | alleen de publieke databasesleutel in de browser; review vóór echte gegevens | |
| Model verzint een bedrag of status | geld en vertrouwen | software rekent, mens bevestigt | |
| | | | |
| | | | |

Technische schuld: wie in het bedrijf kan over drie maanden een aanpassing beschrijven en controleren? ______________________   Hoe krijg je de gegevens eruit als je met de tool stopt? ______________________

## Bouwopdracht uit deze specificatie

Vul de drie lagen plus rechten in en plak dit als eerste opdracht. Vraag om de kleinste versie zonder inloggen; rollen komen in een volgende ronde.

```
Bouw een interne webapp voor [bedrijf].

Gebruikers en rollen: [kopje 2]

Wat elke rol moet kunnen doen: [kerntaak uit kopje 2]

Gegevens en hoe ze samenhangen: [kopje 3]

Wie mag wat zien en doen: [kopje 4]. Dwing dit af in de database met
toegangsregels per tabel, niet alleen in de interface.

Bouw eerst alleen de kerntaak, zonder extra functies. Gebruik een
keuzelijst voor elk veld met een vaste set opties. Zet geen sleutels of
wachtwoorden in code die naar de browser gaat. Maak na het bouwen een
korte pagina documentatie: welke tabellen er zijn, welke externe diensten
worden gebruikt, en welke toegangsregels gelden.
```

## Snelle test

- [ ] De specificatie past op één pagina en een collega kan hem navertellen
- [ ] Bij rechten staat meer dan "iedereen mag alles", of het is echt een app met alleen jouw eigen gegevens
- [ ] Elke tabel met gegevens van een persoon heeft een verwijzing naar die persoon
- [ ] De AI-stap levert geen bedrag, datum of beslissing over een persoon zonder mens ertussen
- [ ] Gelezen door een collega of assistent met de vraag "welke vraag zou een ontwikkelaar hierover nog stellen?", en de antwoorden zijn verwerkt
