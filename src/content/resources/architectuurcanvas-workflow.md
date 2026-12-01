# Architectuurcanvas workflow

*Human Ahead · Cursus 6: Automatiseren met AI, n8n & Make · Module 1 Denk in workflows*

- **Waarvoor:** Je beschrijft een automatisering helemaal op papier voor je gaat bouwen, inclusief wat er mis kan gaan.
- **Wanneer:** Vóór je in n8n of Make begint, en opnieuw als de workflow werkt.
- **Tijd:** Ongeveer een uur vooraf; een half uur na het bouwen.
- **Zo vul je het in:** Vul de zes blokken in vanuit je procestekening. Besteed de meeste tijd aan blok 3 (logica) en blok 6 (uitzonderingen). De voorbeeldregels in de tabellen mag je laten staan of aanpassen.

De zes blokken waar elke automatisering uit bestaat, op één pagina. Als dit op papier staat, is bouwen een uur; zonder dit is bouwen een week met verrassingen. Tools zijn uitwisselbaar, het proces niet.

Workflow: ______________________   Platform: ______________________   Versie: v____   Datum: ___________   Eigenaar: ______________________

Vóór je bouwt vul je het canvas in vanuit je procestekening. Ná het bouwen vul je het opnieuw in vanuit de werkende workflow, met echte veldnamen en alle gebouwde uitzonderingspaden. De verschillen zijn wat je tijdens het bouwen hebt ontdekt.

## 1. Trigger

Wat zet het in gang? In één zin: welk systeem, welke gebeurtenis, welk adres. Bijvoorbeeld: "Zodra iemand het contactformulier op de website verstuurt (webhook)."

______________________________________________

Hoe vaak per week: ________   Kan de trigger dubbel vuren? ja / nee

## 2. Invoer

Welke gegevens komen binnen, precies welke velden, in welk formaat. Gebruik de echte veldnamen uit het systeem.

| Veld | Formaat | Verplicht? | Uniek kenmerk voor ontdubbeling? |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

## 3. Logica

Wat moet er beslist worden? Als ja/nee-vragen, in volgorde. Besteed hier de meeste tijd, samen met blok 6.

| # | Vraag (ja/nee) | Beslist door: vaste regel of AI-stap | Bij ja | Bij nee |
|---|---|---|---|---|
| 1 | Is deze inzending al behandeld? (ontdubbeling) | regel | stop, log "dubbel" | door |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

Bij een AI-stap: het model vult één stap in, de workflow bepaalt wat er daarna gebeurt. Vaste antwoordvorm en controle erna.

- Vraag aan het model (één alinea context, vaste lijst categorieën): ______________________
- Antwoordvorm (één label uit lijst / vaste velden / vast aantal regels): ______________________
- Categorie voor twijfel: ONZEKER → gaat naar: ______________________
- Controle in de volgende node (staat het antwoord in de lijst? is het bedrag een getal?): ______________________
- Invoer afgeknipt op ________ tekens

## 4. Actie

Wat gebeurt er, in volgorde, in welk systeem. Markeer elke onomkeerbare actie (verzenden, betalen, publiceren, verwijderen, afspraak maken met een klant): daar zit een mens vóór.

| # | Actie | Systeem | Omkeerbaar? | Mens ervoor? | Time-out | Retries |
|---|---|---|---|---|---|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |

## 5. Uitvoer

Wat is het resultaat en waar is het terug te vinden? Een log, een melding, een status. Bijvoorbeeld: "Lead zichtbaar in CRM met label en bron; melding in het saleskanaal met link."

______________________________________________

Logregel per uitvoering (tijdstip, uniek kenmerk, beslissing, actie, resultaat) staat in: ______________________

## 6. Uitzondering

Het blok dat het vaakst wordt vergeten en de meeste productiefouten veroorzaakt. Minstens vijf: onvolledige invoer, dubbele triggers, systemen die niet antwoorden, onverwachte waarden, tijdsgebonden problemen. Nooit stil doorgaan alsof de stap lukte.

| Wat gaat mis | Hoe merk je het | Wat gebeurt er dan (wachtrij / mens / optioneel doorgaan) | Melding naar |
|---|---|---|---|
| Verplicht veld leeg | | niet in CRM, wel melding "onvolledig" | |
| Trigger vuurt dubbel | uniek kenmerk al gezien | stop, log "dubbel" | |
| Extern systeem onbereikbaar na 3 retries | | wachtrij, uurlijks opnieuw | |
| AI-stap antwoordt buiten de lijst | controle-node | label ONZEKER, naar mens | |
| Noodstop staat op UIT | eerste node na trigger | stop, log "gestopt door noodstop" | |
| | | | |

## Voorbeeld uit de les

Een webshop in kantoormeubilair bouwde in een middag: retourformulier → mail naar magazijn. Twee weken later: klanten die twee keer verstuurden kregen twee retourlabels, klanten zonder ordernummer kwamen in een mailbox die niemand las, en op de onderhoudsdag van het magazijnsysteem verdwenen zeven verzoeken. Alle drie de problemen zaten in blok 6 en in de ontbrekende logicavraag "is dit ordernummer al behandeld?". Niets ervan had met de tool te maken.

## Wat ik tijdens het bouwen heb ontdekt

Drie regels verschil tussen het plan en de werkende workflow. Dit is het begin van je documentatie voor een collega.

1. ______________________________________________
2. ______________________________________________
3. ______________________________________________

## Snelle test

- [ ] Iemand anders zou deze workflow kunnen bouwen zonder mij iets te vragen
- [ ] Blok 3 bevat de ontdubbelingsvraag als eerste vraag
- [ ] Elke onomkeerbare actie in blok 4 heeft een mens ervoor
- [ ] Blok 6 heeft minstens vijf uitzonderingen, elk met een bestemming die niet "het niets" is
- [ ] Elke AI-stap heeft een vaste antwoordvorm, een categorie voor twijfel en een controle erna
