# Kostenrekenblad per verwerking

*Human Ahead · Cursus 6: Automatiseren met AI, n8n & Make · Module 6 Betrouwbaarheid*

- **Waarvoor:** Je weet wat één uitvoering van je automatisering kost, ook in het dure geval, en je zet er een plafond op.
- **Wanneer:** Vóór de eerste productiedag, en na de eerste maand met de echte factuur.
- **Tijd:** Ongeveer een half uur, als je de tarieven van je platform en AI-leverancier bij de hand hebt.
- **Zo vul je het in:** Loop de nodes van één uitvoering af, vul je eigen actuele tarieven in, reken de drie scenario's door en stel de begrenzingen in de workflow in.

Reken per verwerking, niet per maand. Het platform-abonnement is een vast bedrag; wat varieert zijn de verwerkingen (operaties, uitvoeringen) en de AI-stappen, die per hoeveelheid tekst worden afgerekend. Drie scenario's, daarna begrenzen in de workflow.

Workflow: ______________________   Datum: ___________   Tarieven gecontroleerd op: ___________

Prijzen van modellen en platforms veranderen vaak. Vul hier je eigen, actuele tarieven in; dit blad bevat bewust geen bedragen.

## 1. Wat één verwerking kost

Eén verwerking is één uitvoering van de workflow, van trigger tot uitvoer. Loop de nodes af.

### Platform

| Onderdeel | Aantal per uitvoering | Tarief per stuk | Kosten per uitvoering |
|---|---|---|---|
| Operaties of uitvoeringen van het platform | | | |
| Externe aanroepen die apart worden afgerekend (sms, post, verrijking) | | | |
| **Subtotaal platform per uitvoering** | | | |

### AI-stappen

Per AI-stap: hoeveel tekst gaat erin (instructie plus invoer) en hoeveel komt eruit. Reken in tekens of tokens, zoals je leverancier afrekent.

| AI-stap | Tekens of tokens in (instructie + invoer) | Tekens of tokens uit | Tarief in | Tarief uit | Kosten per uitvoering |
|---|---|---|---|---|---|
| Classificeren | | | | | |
| Extraheren | | | | | |
| Concept | | | | | |
| | | | | | |
| **Subtotaal AI per uitvoering** | | | | | |

**Totaal per verwerking (normaal): € ________**

## 2. Drie scenario's

Het dure scenario zit in drie dingen: lange invoer (iemand plakt een offerte van tien pagina's in het bericht), herhaling (een retry die ook de AI-stap herhaalt, een agent in een lus) en volume (een campagne die in één dag duizenden inzendingen oplevert). Elk kan de kosten per verwerking of het aantal verwerkingen met een factor tien of meer vergroten.

| Scenario | Verwerkingen per maand | Tekens per verwerking | Kosten per verwerking | Kosten per maand |
|---|---|---|---|---|
| Normaal (wat je nu ziet) | | | | |
| Lange invoer (langste bericht dat je kreeg, zonder afknippen) | | | | |
| Piekvolume (campagne, viraal bericht, storing die dubbel vuurt) | | | | |

Agent-stap erin? Reken dan niet met het gemiddelde aantal rondes maar met het maximum dat je plafond toestaat: ________ rondes × kosten per ronde € ________ = slechtste uitvoering € ________

Ter oriëntatie uit de les: voor de leadopvolging uit module 4 (één classificatie van een kort bericht, één extractie, één concept van 150 woorden) kwam dat bij de prijzen die op het moment van schrijven gangbaar waren voor kleine modellen op een fractie van een cent tot een paar cent per lead, en bij 200 leads per maand op een paar euro. Controleer dat zelf met je eigen tarieven; het getal veroudert.

## 3. Begrenzen in de workflow

Niet in het abonnement, maar in de workflow zelf.

| Begrenzing | Instelling | Waar in de workflow | Getest op |
|---|---|---|---|
| Invoer afknippen vóór elke AI-stap | eerste ________ tekens (3.000 is genoeg om te classificeren) | | |
| AI-antwoord bewaren; een retry herhaalt alleen de externe actie | | | |
| Plafond per uitvoering (agent-stap: maximaal tien stappen) | ________ stappen | | |
| Plafond per dag; daarboven wachtrij plus één melding | ________ uitvoeringen per dag | | |
| Budgetmelding bij de AI-leverancier | op het dubbele van het normale scenario: € ________ per maand | bij de leverancier | |

Een campagne mag drukte geven; hij mag geen onbegrensde rekening geven.

## 4. Kosten tegenover tijdwinst

Uit je procestekening (module 1): hoeveel handwerk vervangt één verwerking?

- Minuten handwerk per geval vóór automatisering: ________
- Minuten handwerk per geval nu (goedkeuring, controle): ________
- Gevallen per maand: ________
- Bespaarde uren per maand: ________

Zet dit naast de kosten per maand in het normale scenario. Het geld is daarbij vaak het kleinste argument: Mira zette een plafond van vijftig uitvoeringen per dag, niet omdat het duur werd, maar omdat ze geen vijftig concepten op een dag kan lezen. Welk plafond past bij wat jouw mens vóór de onomkeerbare actie aankan?

Plafond op basis van menselijke capaciteit: ________ uitvoeringen per dag

## Zo gebruik je dit

Vul het blad vóór de eerste productiedag in en zet de uitkomst als één regel bewijs in de betrouwbaarheidschecklist, bijvoorbeeld: "Kosten: normaal 200 leads, lange invoer, piek 2.000, doorgerekend; plafond 100 uitvoeringen per dag; budgetmelding op het dubbele." Controleer de tarieven en de werkelijke factuur na de eerste maand en pas de drie scenario's aan op wat je echt zag.
