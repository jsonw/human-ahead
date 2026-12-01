# Overdrachtsdocument workflow

*Human Ahead · Cursus 6: Automatiseren met AI, n8n & Make · Module 7: Bouwen · Eindproject*

- **Waarvoor:** Je schrijft op wat je workflow doet, waar alles staat en wat een collega doet als er iets misgaat, zodat hij blijft werken als jij er niet bent.
- **Wanneer:** Als de workflow minstens een week heeft gedraaid met dagelijkse samenvatting. Dit is stap 4 en 5 van het eindproject.
- **Tijd:** Ongeveer een half uur schrijven, plus een kwartier om de noodstop samen met een collega te oefenen.
- **Zo vul je het in:** Deel A is de pagina voor je collega; schrijf die voor iemand die de cursus niet heeft gedaan. Deel B vul je onderaan in als bewijs en voor het onderhoud. Laat deel A lezen door de collega die hem moet gebruiken en vul aan tot die geen vragen meer heeft.

Het architectuurcanvas beschrijft hoe de workflow gebouwd is; dit document beschrijft hoe je ermee leeft.

Workflow: ______________________   Versie: ________   Datum: ___________

## Deel A. Voor je collega

### 1. Wat het doet

| Vraag | Antwoord, in gewone taal voor iemand die de cursus niet deed |
|---|---|
| Wat komt er binnen, en waarvandaan? | |
| Wat gebeurt er, in een paar stappen? | |
| Wat komt eruit, en waar vind je het? | |
| Waar beslist een mens voordat er iets naar buiten gaat? | |
| Wat doet de workflow nooit zelf? | |
| Wat doet iemand elke ochtend met de output? | |

### 2. Wie en waar

Geen adressen, wachtwoorden of sleutels; wel waar ze staan.

| Rol | Naam, en hoe je hem of haar bereikt |
|---|---|
| Eigenaar (past de workflow aan, leest de log) | |
| Tweede persoon (kent de noodstop en bedient hem) | |
| Leest elke ochtend de samenvatting | |
| Ontvangt storingsmeldingen (minstens twee mensen) | |
| Vervangt de eigenaar bij vakantie of ziekte | |

| Wat | Waar het staat (map, kanaal of link; geen wachtwoord) |
|---|---|
| Platform en naam van de workflow | |
| Log, wachtrij en ontdubbeling | |
| Noodstop | |
| Kanaal voor storingsmeldingen | |
| Kanaal voor de dagelijkse samenvatting | |
| Concepten of andere output | |
| Canvas, checklist en de zes schermafbeeldingen | |

### 3. De normale dag

| Getal in de dagelijkse samenvatting | Normaal per werkdag (uit de afgelopen week) |
|---|---|
| Aantal runs | |
| Per label of categorie | |
| Onzeker (naar een mens) | |
| Uitzonderingen | |
| In de wachtrij | |
| Afgewezen als dubbel | |

### 4. Als er een melding komt

| Melding en wat die betekent | Wat je doet, in één of twee regels |
|---|---|
| **Storing:** een systeem reageert niet | |
| **Onvolledig:** een verplicht veld ontbreekt | |
| **Onzeker:** de AI-stap kon het niet indelen | |
| **Wachtrij:** iets wacht op een nieuwe poging | |
| **Stilte-alarm:** geen runs op een werkdag | |
| **Plafond:** meer runs dan het maximum per dag | |
| **Eigen uitzondering:** | |

### 5. De noodstop

Gebruik hem zonder eerst te overleggen als:

- [ ] Een klant dubbele berichten krijgt
- [ ] De workflow in een lus lijkt te draaien (veel meer runs dan normaal)
- [ ] Er iets naar klanten gaat dat niet klopt

Daarna: melding in het storingskanaal en wachten op de eigenaar. Niet zelf in het platform gaan repareren. UIT stopt nieuwe runs (in de log staat dan "gestopt door noodstop"); inzendingen blijven bewaard. UIT draait niets terug: wat al verstuurd is, is verstuurd.

| Noodstop | Bij ons, zo concreet dat een nieuwe collega hem vindt |
|---|---|
| Waar hij staat en hoe hij heet | |
| Hoe je hem omzet | |
| Hoe je ziet dat hij werkt | |
| Wie hem weer aanzet, en hoe | |

### 6. Wat je nooit doet

- De goedkeuringsstap verwijderen
- Output naar de klant laten gaan zonder dat een mens het las
- De sleutel van je eigen account gebruiken in plaats van die van de workflow
- ______________________

## Deel B. Bewijs en onderhoud

### 7. De eerste week in cijfers

| Vraag uit het eindproject | Antwoord: het getal en één zin uitleg |
|---|---|
| Inzendingen; juist label in een steekproef van tien | |
| Output: ongewijzigd, één aanpassing, herschreven | |
| Uitzonderingen; iets onvoorziens? | |
| Tijd per verwerking, tegenover de nulmeting | |

### 8. Overdracht van de noodstop

Laat de tweede persoon de noodstop zelf op UIT zetten, een testinzending sturen, de logregel zien en hem terugzetten. Vraag daarna: "Een klant belt dat hij twee mails kreeg en ik ben niet bereikbaar. Wat doe je?" Goed is: noodstop om, melding in het storingskanaal, wachten. Spreek ook een vaste dag af voor het maandelijkse half uur: log doornemen, de steekproef van tien herhalen, categorieën bijstellen.

| Onderdeel | Invullen: naam, datum of antwoord |
|---|---|
| Tweede persoon | |
| Datum van de oefening | |
| Zijn of haar antwoord | |
| Vaste dag maandelijks half uur | |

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

- [ ] Deel A is kort genoeg om in één keer te lezen en geschreven voor iemand die de cursus niet deed
- [ ] Elke soort melding heeft een actie in één of twee regels
- [ ] Er staat wanneer je de noodstop zonder overleg gebruikt, en wat hij niet doet
- [ ] De getallen van een normale week staan erin
- [ ] De collega die hem moet gebruiken heeft deel A gelezen en heeft geen vragen meer
- [ ] Een tweede persoon heeft de noodstop zelf bediend; naam en datum staan erbij
