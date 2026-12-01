# Beveiligingschecklist voor AI-gegenereerde apps

*Human Ahead · Cursus 7: Bouwen met AI · Module 7 Beveiliging*

- **Waarvoor:** Je controleert of je AI-gebouwde app veilig is voordat er echte klant- of medewerkersgegevens in komen.
- **Wanneer:** Vóór de eerste echte ingebruikname en na elke grotere wijziging.
- **Tijd:** Reken op een dagdeel, inclusief de tegentests.
- **Zo vul je het in:** Laat je bouwtool eerst per regel rapporteren, vink alleen af wat je zelf hebt gecontroleerd en geef elk open punt een eigenaar en een datum.

Wat je controleert vóór je iets met echte gegevens gebruikt. Een app zonder deze regels werkt precies hetzelfde als een app met deze regels, tot iemand ze test die niet jouw collega is. AI-tools optimaliseren voor "het werkt"; veilig wordt het alleen als jij het vraagt en controleert.

App: ______________________   Datum review: ___________   Ingevuld door: ______________________   Volgende review na wijziging: ___________

Eerlijk invullen. Een open punt is geen mislukking; een afgevinkt punt dat niet klopt wel. Elk open punt krijgt een eigenaar en een datum.

## Regel 1: sleutels nooit in code

Vraag de tool: "Noem elke sleutel, elk wachtwoord en elk token dat de app gebruikt, bij naam (nooit de waarde), en zeg per stuk of het zichtbaar is in de browser."

- [ ] Alle sleutels staan in omgevingsvariabelen aan de serverkant, bij de hostingdienst ingevoerd
- [ ] Alleen de publieke databasesleutel is zichtbaar in de browser; die werkt alleen binnen de toegangsregels
- [ ] Geen enkele geheime sleutel heeft het publieke voorvoegsel (in Next.js: NEXT_PUBLIC_)
- [ ] De beheersleutel die de toegangsregels omzeilt (Supabase: secret key, voorheen service role key) staat uitsluitend op de server
- [ ] Het bestand met omgevingsvariabelen staat niet in versiebeheer of een gedeelde map
- [ ] De aanroep naar de AI-dienst loopt via de server, niet vanuit de browser

Open punt, eigenaar, datum: ______________________________________________

## Regel 2: rechten aan de serverkant

Alles in de browser kan de gebruiker lezen en veranderen; een knop verbergen is geen beveiliging. Vraag per tabel: "Is Row Level Security ingeschakeld, en welke regels gelden er voor lezen, toevoegen, wijzigen en verwijderen?" Lees elke regel als een zin.

- [ ] De tabellen met gegevens van meer dan één persoon zijn benoemd
- [ ] Op elk van die tabellen is RLS ingeschakeld en de tool heeft dat bevestigd
- [ ] Per tabel zijn er regels voor lezen, toevoegen, wijzigen en verwijderen, elk met een verwijzing naar de ingelogde gebruiker of zijn rol
- [ ] Er is geen regel die altijd waar is
- [ ] RLS is nergens uitgezet omdat "de pagina anders leeg bleef"; de oplossing was regels toevoegen
- [ ] Acties die geld, verzending of verwijdering raken, worden op de server gecontroleerd, los van wat de frontend beweert

Tabellen met gegevens van meer dan één persoon: ______________________________________________

## Regel 3: vertrouw geen input

Alles van buiten is verdacht tot het is gecontroleerd: formuliervelden, URL-parameters, bestanden, webhooks, antwoorden van externe API's, en ook antwoorden van het AI-model.

- [ ] Alle input wordt op de server gecontroleerd op type, bereik en vaste opties
- [ ] Velden met vaste opties (status, urgentie, type) zijn ook in de database beperkt tot die opties, niet alleen in het formulier
- [ ] Webhooks worden op handtekening gecontroleerd
- [ ] AI-antwoorden worden gecontroleerd op lengte en inhoud vóór ze worden getoond of opgeslagen
- [ ] Bedragen worden berekend door software, niet door het model; beslissingen over mensen blijven bij een mens
- [ ] Bij een fout van een dienst toont de app een nette melding en verzint hij niets

## Regel 4: least privilege

Least privilege betekent: alles en iedereen krijgt de minste rechten waarmee het werk nog kan. Een gelekte leessleutel is vervelend; een gelekte sleutel met alle rechten is een incident.

- [ ] Per externe dienst en per taak een eigen sleutel met alleen de rechten die die taak nodig heeft, met een herkenbare naam
- [ ] De sleutel voor de AI-dienst heeft een maandlimiet bij de leverancier
- [ ] Een collega die alleen rapportages bekijkt, is geen beheerder
- [ ] Een MCP-server of koppeling werkt met een leesaccount; schrijven alleen als voorstel met bevestiging, verwijderen niet
- [ ] Niemand gebruikt de sleutel van zijn eigen account voor de app

Sleutels, gebruikers en koppelingen met rechten die niet nodig zijn: ______________________________________________

## De tegentests

Bewijs het, met een testaccount per rol en nepgegevens.

| Test | Verwacht | Resultaat | Datum |
|---|---|---|---|
| Als de verkeerde rol via de URL andermans rij openen | niets of "niet gevonden" | | |
| Letters in een getalveld, een datum in het jaar 1800 | nette foutmelding | | |
| Tienduizend tekens in een naamveld | nette foutmelding | | |
| Twee keer snel op opslaan klikken | één rij, geen dubbel | | |
| Externe dienst of AI-dienst onbereikbaar (vraag de tool hoe je dat nabootst) | melding, niets verzonnen, veld leeg | | |
| Een waarde buiten de keuzelijst direct naar de database sturen | geweigerd | | |

## Documentatie en overdracht

- [ ] Er is één pagina documentatie: tabellen, rollen, toegangsregels, koppelingen en sleutelnamen (nooit waarden)
- [ ] Ik begrijp die pagina; begrijp ik hem niet, dan is dat het signaal
- [ ] Een collega kan hem volgen zonder mij iets te vragen
- [ ] Er is een eigenaar van de app in het bedrijf en een afspraak hoe de gegevens eruit komen als we met de tool stoppen

## Vóór echte gegevens

- [ ] Er zit nog geen echt klant-, cliënt- of medewerkersgegeven in
- [ ] Kwadrant bepaald: intern en weinig gevoelig → door; klanten of gevoelige gegevens → eerst een review door iemand die Supabase en webbeveiliging kent
- [ ] Bij twijfel over regel 2 of 3: review van een uur of twee ingepland vóór echte gegevens, niet erna

Review door: ______________________   Datum: ___________   Uitkomst: ______________________________________________

## Zo gebruik je dit

Eén keer grondig vóór de eerste echte ingebruikname, en opnieuw na elke grotere wijziging. Laat je bouwtool eerst rapporteren met de reviewprompt uit de les (vier regels, in gewone taal, gesorteerd op ernst) en controleer de bevindingen daarna zelf met de tegentests. Een ontbrekende toegangsregel is geen functie die je later toevoegt: alle gegevens die er in de tussentijd in stonden, waren in die periode zichtbaar voor wie wist waar hij moest kijken. Bewaar de ingevulde lijst bij de specificatie, het datamodel en de documentatiepagina, met datum.
