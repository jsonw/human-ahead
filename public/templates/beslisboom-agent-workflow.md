# Beslisboom agent of workflow

*Human Ahead · Cursus 6: Automatiseren met AI, n8n & Make · Module 5 Agents versus workflows*

- **Waarvoor:** Je bepaalt of een taak een AI-agent nodig heeft, of dat een gewone workflow beter en goedkoper is.
- **Wanneer:** Voordat je een agent bouwt of koopt, en bij elke demo van een leverancier.
- **Tijd:** Ongeveer een kwartier per proces.
- **Zo vul je het in:** Beantwoord de vragen in volgorde en stop bij de eerste die de boom afsluit. Schrijf bij elke vraag één zin waarom.

Vijf vragen in vaste volgorde die bepalen of een agent in jouw proces zinvol is. Elke vraag kan de boom afsluiten; alleen wie alle vijf passeert, bouwt een agent-stap. De meeste processen in een klein bedrijf eindigen bij vraag 1 of vraag 5, en dat is een goed resultaat.

Proces of taak: ______________________   Datum: ___________   Beoordeeld door: ______________________

Het verschil is niet of er AI in zit. In een workflow bepaal jij de stappen vooraf en vult het model één stap in. Een agent krijgt een doel en kiest zelf welke tools hij gebruikt, in welke volgorde, en wanneer hij klaar is.

## Vraag 1. Heeft de taak vaste regels, of kun je ze opschrijven?

Lead naar collega A of B op drie criteria, factuur klaarzetten, retour verwerken. Als jij de stappen kunt opschrijven, kan een workflow ze uitvoeren, goedkoper en voorspelbaarder. "Het hangt ervan af" telt pas als je ook na een uur nadenken de regels niet kunt opschrijven.

- [ ] Ja, de regels zijn opschrijfbaar → **Workflow**, eventueel met een AI-stap. Stop hier.
- [ ] Nee, de stappen variëren echt per geval → door naar vraag 2

Mijn antwoord in één zin: ______________________________________________

## Vraag 2. Bereikt een fout een klant, de boekhouding of iets dat niet terug te draaien is?

Verzenden, betalen, publiceren, verwijderen, een afspraak met een klant. Dit is geen nee tegen de agent, maar een nee tegen de agent als laatste stap. De agent mag onderzoeken en voorstellen; een mens verstuurt, boekt of verwijdert.

- [ ] Ja → een **mens vóór die actie** is verplicht; de agent levert een voorstel, geen actie. Door naar vraag 3 met die voorwaarde.
- [ ] Nee, een fout is een scheve notitie of een matig concept → door naar vraag 3

Mijn antwoord in één zin: ______________________________________________

## Vraag 3. Leest een mens het resultaat voordat er iets mee gebeurt?

Een voorbereiding voor een gesprek, een eerste concept, een analyse van retouren: dingen die iemand leest en dan pas gebruikt.

- [ ] Ja → door naar vraag 4
- [ ] Nee, het resultaat zet direct een vervolgactie in gang → **Niet** als agent. Terug naar vraag 2, of bouw een workflow.

Mijn antwoord in één zin: ______________________________________________

## Vraag 4. Kan de agent zijn werk doen met alleen leestools?

Zoeken, lezen, samenvatten. Elke tool die hij mag gebruiken is een actie die hij kan nemen; de toollijst en de rechten erachter bepalen de maximale schade.

- [ ] Ja → begin daar, en blijf daar tot maanden aan logs laten zien dat het goed gaat
- [ ] Nee, hij moet ook kunnen aanmaken → **bouw eerst de leesversie**; voeg schrijven later toe als voorstel met bevestiging per actie. Verwijderen nooit.

Toollijst van de agent (naam, lezen/schrijven, omkeerbaar?):

| Tool | Lezen of schrijven | Onomkeerbaar? | Mens ervoor? |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

## Vraag 5. Heb je een logboek en een kostenplafond?

Elke tool-aanroep en elke keuze zichtbaar, leesbaar voor een niet-technisch persoon. Een maximum aan stappen en kosten per uitvoering. Zonder die twee is het antwoord "nog niet", ongeacht hoe geschikt de taak is.

- [ ] Elke tool-aanroep en keuze wordt gelogd
- [ ] Plafond op aantal stappen per uitvoering (bijvoorbeeld tien)
- [ ] Plafond op tokens of euro's per uitvoering, en op uitvoeringen per dag
- [ ] Budgetmelding bij de leverancier

Alles aangevinkt → **Agent-stap binnen een workflow**, met alleen leestools om te beginnen. Niet alles → **Nog niet**; dit is het huiswerk uit module 6.

## Uitkomst

- [ ] Workflow
- [ ] Workflow met AI-stap (vaste antwoordvorm, categorie ONZEKER, controle erna)
- [ ] Agent-stap met leestools, binnen een workflow, mens leest het resultaat
- [ ] Nog niet: eerst een logboek en een plafond bouwen

Gestopt bij vraag: ____   Wat ik in plaats daarvan bouw: ______________________________________________

Nee komt uit de taak zelf (vaste regels, of niemand leest het resultaat). Nog niet komt uit wat jij nog niet hebt gebouwd en kan later ja worden.

## Twee voorbeelden uit de les

**Mira, voorbereiding intakegesprek.** Vraag 1: stappen variëren per cliënt. Vraag 2: een fout is een scheve voorbereiding die zij leest. Vraag 3: ja, vóór elk gesprek. Vraag 4: alleen zoeken en lezen. Vraag 5: elke tool-aanroep gelogd, plafond van tien stappen per uitvoering. Uitkomst: agent-stap met leestools. Wat ze bewust niet doet: de agent de bevestigingsmail laten sturen; dat is vraag 2.

**Van Dijk, storingsmeldingen afhandelen.** Vraag 1: regels voor monteurkeuze zijn opschrijfbaar (regio, specialisme, beschikbaarheid). Vraag 2: inplannen en mailen raken de klant. Uitkomst: workflow met een AI-stap voor classificatie; de kantoormedewerker bevestigt afspraak en mail met één klik. De agent-versie gaf in de eerste week vier incidenten, waaronder veertig pogingen in twintig minuten op een planningssysteem in onderhoud.

## Waar het antwoord wél ja is

Drie taken komen steeds terug, altijd binnen een workflow en met een mens die leest: onderzoek vóór een beslissing, een eerste concept waarvan je de vorm nog niet kent, en verkenning van een probleem ("waarom lopen onze retouren op?").

## Snelle test bij elke demo

- [ ] Staan de stappen vast vóór het draait? Dan is het een workflow, hoe de leverancier het ook noemt.
- [ ] Kan ik twintig testgevallen met verwachte uitkomst maken? Dan bouw ik een workflow en test ik die.
- [ ] Welke tools heeft hij, en welke daarvan zijn onomkeerbaar?
- [ ] Wat kost de slechtste uitvoering, niet de gemiddelde, en zit er een plafond op?
- [ ] Wordt elke tool-aanroep gelogd, leesbaar voor een niet-technisch persoon?
