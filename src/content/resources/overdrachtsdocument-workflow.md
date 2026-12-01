# Overdrachtsdocument workflow

*Human Ahead · Cursus 6: Automatiseren met AI, n8n & Make · Module 7: Bouwen · Eindproject*

- **Waarvoor:** Je schrijft op één pagina wat je workflow doet, waar alles staat en wat een collega doet als er iets misgaat, zodat hij werkt als jij er niet bent.
- **Wanneer:** Als de workflow minstens een week heeft gedraaid met dagelijkse samenvatting, bij stap 4 en 5 van het eindproject.
- **Tijd:** Ongeveer een half uur schrijven, plus een kwartier om de noodstop samen met een collega te oefenen.
- **Zo vul je het in:** Schrijf voor iemand die de cursus niet heeft gedaan. Vul de onderdelen in deze volgorde in, laat de pagina lezen door de collega die hem moet gebruiken en vul aan tot die geen vragen meer heeft.

Een workflow die alleen jij kunt uitleggen, is een hobbyproject. Een workflow die een collega kan bewaken, stopzetten en herstarten zonder jou te bellen, is in productie. Het architectuurcanvas beschrijft hoe hij gebouwd is; dit document beschrijft hoe je ermee leeft.

Workflow: ______________________   Versie: ________   Datum: ___________

## 1. Wat het doet

Drie zinnen: wat komt binnen, wat gebeurt er, wat komt eruit.

______________________

______________________

______________________

| Onderdeel | Invullen |
|---|---|
| Trigger (welk systeem, welke gebeurtenis) | |
| Stappen in volgorde, kort (de details staan in het canvas) | |
| Waar een mens beslist vóór er iets naar buiten gaat | |
| Wat de workflow nooit zelf doet | |

## 2. Wie

| Rol | Naam | Bereikbaar via |
|---|---|---|
| Eigenaar (past de workflow aan, leest de log) | | |
| Tweede persoon (kent de noodstop, kan hem bedienen) | | |
| Leest de dagelijkse samenvatting | | |
| Ontvangt storingsmeldingen (minstens twee mensen) | | |

## 3. Waar alles staat

Geen adressen, wachtwoorden of sleutels; wel waar ze staan.

| Wat | Waar |
|---|---|
| Platform en naam van de workflow | |
| Log, wachtrij en ontdubbeling (spreadsheet of tabel) | |
| Noodstop | |
| Meldingskanaal voor storingen | |
| Kanaal voor de dagelijkse samenvatting | |
| Concepten of andere output | |
| Architectuurcanvas, betrouwbaarheidschecklist, schermafbeeldingen van de uitzonderingen | |

## 4. De normale dag

Wat de dagelijkse samenvatting laat zien als alles goed gaat, met de getallen van de afgelopen week. Wie die getallen kent, ziet elke afwijking.

| Getal in de samenvatting | Normaal per werkdag |
|---|---|
| Aantal runs | |
| Per label of categorie | |
| Onzeker (naar een mens) | |
| Uitzonderingen | |
| In de wachtrij | |
| Afgewezen als dubbel | |

Wat iemand elke ochtend met de output doet: ______________________

## 5. Als er een melding komt

Per soort melding wat de ontvanger doet, in één of twee regels.

| Melding | Wat het betekent | Wat je doet |
|---|---|---|
| Storing (een systeem reageert niet) | | |
| Onvolledige invoer | | |
| Onzeker of niet ingedeeld | | |
| Wachtrij (iets wacht op een nieuwe poging) | | |
| Stilte-alarm (geen runs op een werkdag) | | |
| Eigen uitzondering | | |

## 6. Als hij faalt of vreemd doet

Wanneer je de noodstop gebruikt zonder eerst te overleggen:

- [ ] Een klant krijgt dubbele berichten
- [ ] De workflow lijkt in een lus te draaien (veel meer runs dan normaal)
- [ ] Er gaat iets naar klanten dat niet klopt
- [ ] ______________________

Daarna: noodstop om, melding in het storingskanaal, en wachten op de eigenaar. Niet zelf in het platform gaan repareren.

## 7. Hoe je hem uitzet

| Onderdeel | Invullen |
|---|---|
| Waar de noodstop staat | |
| Hoe je hem omzet | |
| Wat UIT doet | Nieuwe runs stoppen; inzendingen blijven bewaard in de log |
| Wat UIT niet doet | Niets terugdraaien. Wat al verstuurd is, is verstuurd |
| Hoe je hem weer aanzet, en wie dat beslist | |
| Hoe je ziet dat hij werkt (logregel "gestopt door noodstop") | |

## 8. Wat je nooit doet

- De goedkeuringsstap verwijderen
- Output direct naar de klant laten gaan zonder dat een mens het las
- De sleutel van je eigen account gebruiken in plaats van die van de workflow
- ______________________

## 9. De eerste week in cijfers

| Vraag | Antwoord |
|---|---|
| Hoeveel inzendingen, en hoeveel kregen het juiste label (steekproef van tien)? | |
| Hoeveel output ongewijzigd gebruikt, hoeveel met één aanpassing, hoeveel herschreven? | |
| Hoeveel uitzonderingen, en zat er iets onvoorziens bij? | |
| Hoeveel tijd kost één verwerking nu, tegenover de nulmeting? | |

## 10. Overdracht en onderhoud

Tweede persoon die de noodstop zelf heeft bediend: ______________________   Geoefend op: ___________

Antwoord van die persoon op de vraag "Een klant belt dat hij twee mails kreeg en ik ben niet bereikbaar. Wat doe je?": ______________________

Maandelijks half uur (log doornemen, steekproef van tien herhalen, categorieën bijstellen): vaste dag ______________________

## Voorbeeld (fictief): Studio Noord

Een ingekort voorbeeld op basis van de leadopvolging uit de bouwles.

| Onderdeel | Ingevuld |
|---|---|
| Wat het doet | Een aanvraag via het contactformulier wordt ingedeeld en in het CRM gezet. Bij een offerte of vraag komt er een conceptreactie in de concepten-map van Sam en een opvolgtaak. Niets gaat naar de klant voordat Sam het las en zelf verstuurde. |
| Noodstop | De cel "Leadopvolging actief" in de gedeelde spreadsheet; UIT stopt nieuwe runs, de inzending blijft in de log |
| Melding storing | Controleer of het CRM bereikbaar is. Zo niet: niets doen, de wachtrij probeert het elk uur opnieuw. Zo wel: noodstop op UIT en meld het bij Sam |
| Melding onzeker | Het hele bericht staat in het teamkanaal met "niet ingedeeld, lees zelf"; Sam of de officemanager leest en handelt het met de hand af |
| Wat je nooit doet | Het concept direct naar de lead sturen |

## Klaar als

- [ ] De pagina past op één A4 en is geschreven voor iemand die de cursus niet deed
- [ ] Elke soort melding heeft een actie in één of twee regels
- [ ] Er staat wanneer je de noodstop zonder overleg gebruikt, en wat hij niet doet
- [ ] De getallen van een normale week staan erin
- [ ] De collega die hem moet gebruiken heeft hem gelezen en heeft geen vragen meer
- [ ] Een tweede persoon heeft de noodstop zelf bediend; naam en datum staan erbij
