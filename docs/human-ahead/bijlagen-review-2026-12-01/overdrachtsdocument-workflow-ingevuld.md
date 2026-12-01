# Overdrachtsdocument workflow, ingevuld (fictieve toets)

Fictief bedrijf: **Hoveniersbedrijf Bosman**, Amersfoort. Eigenaar Joost Bosman, kantoor: Ilse (drie dagen per week), zes hoveniers. Workflow: aanvragen via het formulier op de website worden ingedeeld, in het CRM gezet en krijgen een conceptantwoord. Gebouwd in n8n.

Ingevuld met de herziene versie (01-12-2026). Wat met de oude versie vastliep, staat onderaan.

Workflow: Aanvragen website   Versie: v1   Datum: 1 december 2026

## Deel A. Voor je collega

### 1. Wat het doet

| Vraag | Antwoord |
|---|---|
| Wat komt er binnen, en waarvandaan? | Een aanvraag via het formulier "Offerte aanvragen" op de website |
| Wat gebeurt er? | Noodstop gecontroleerd, dubbele aanvragen eruit, de AI-stap kiest een label (onderhoud, aanleg, vraag, spam of onzeker), de aanvraag gaat als contact met taak in het CRM, bij onderhoud en aanleg komt er een conceptantwoord |
| Wat komt eruit, en waar? | Een contact met taak in het CRM en een concept in de map "Concepten aanvragen" van de mailbox info@ |
| Waar beslist een mens? | Ilse leest elk concept, past het aan en verstuurt het zelf |
| Wat doet hij nooit zelf? | Mailen naar een klant, een prijs noemen, een afspraak inplannen |
| Wat doet iemand elke ochtend? | Ilse (of Joost op maandag en vrijdag) leest de samenvatting om 08:30 en werkt de concepten af |

### 2. Wie en waar

| Rol | Naam, en hoe bereikbaar |
|---|---|
| Eigenaar | Joost, 06-nummer in het telefoonlijstje, of teamkanaal |
| Tweede persoon | Ilse |
| Leest de samenvatting | Ilse; maandag en vrijdag Joost |
| Ontvangt storingsmeldingen | Joost en Ilse, kanaal #storingen |
| Vervangt de eigenaar bij vakantie | Ilse voor de noodstop; aanpassen wacht tot Joost terug is |

| Wat | Waar het staat |
|---|---|
| Platform en naam | n8n, workflow "Aanvragen website v1" |
| Log, wachtrij en ontdubbeling | Spreadsheet "Aanvragen log", tabbladen Log, Wachtrij, Gezien |
| Noodstop | Zelfde spreadsheet, tabblad Instellingen, cel B2 "Aanvragen actief" |
| Kanaal storingen | #storingen in het teamkanaal |
| Kanaal samenvatting | #kantoor |
| Concepten | Mailbox info@, map "Concepten aanvragen" |
| Canvas, checklist, schermafbeeldingen | Gedeelde map Automatisering/Aanvragen |

### 3. De normale dag

| Getal | Normaal per werkdag |
|---|---|
| Aantal runs | 4 tot 8 (in april en mei meer) |
| Per label | Onderhoud 3, aanleg 1 tot 2, vraag 1, spam 0 tot 2 |
| Onzeker | 0 tot 1 |
| Uitzonderingen | 0 |
| In de wachtrij | 0 |
| Afgewezen als dubbel | 0 tot 1 |

### 4. Als er een melding komt

| Melding | Wat je doet |
|---|---|
| Storing | Kijk of het CRM opent. Zo niet: niets doen, de wachtrij probeert het elk uur. Zo wel: noodstop UIT en Joost bellen |
| Onvolledig | Bel of mail de klant zelf met de vraag om het ontbrekende gegeven |
| Onzeker | Lees het bericht in #kantoor en handel het met de hand af |
| Wachtrij | Niets doen; staat hij er na drie uur nog, Joost appen |
| Stilte-alarm | Zelf een testaanvraag sturen via de site; komt die niet in de log, Joost appen |
| Plafond (meer dan 30 runs per dag) | Kijk in de log of het echte aanvragen zijn; bij herhaalde of rare berichten noodstop UIT |
| Eigen uitzondering: bijlage te groot | De klant vragen de foto's per mail te sturen |

### 5. De noodstop

Extra reden zonder overleg: een klant krijgt een concept met een prijs erin.

| Noodstop | Bij ons |
|---|---|
| Waar hij staat | Spreadsheet "Aanvragen log", tabblad Instellingen, cel B2 |
| Hoe je hem omzet | AAN vervangen door UIT |
| Hoe je ziet dat hij werkt | Volgende aanvraag staat in de log als "gestopt door noodstop" |
| Wie hem weer aanzet | Alleen Joost, nadat hij de log heeft bekeken |

### 6. Wat je nooit doet

Ook: het label "spam" met de hand weghalen zonder de aanvraag te lezen.

## Deel B. Bewijs en onderhoud

### 7. De eerste week in cijfers

| Vraag | Antwoord |
|---|---|
| Inzendingen, juist label | 31 aanvragen; steekproef van tien: negen juist (één aanleg als onderhoud) |
| Output | 14 concepten: 9 ongewijzigd, 4 met één aanpassing, 1 herschreven |
| Uitzonderingen | 2: één CRM-storing (wachtrij werkte), één bijlage te groot (nieuw, toegevoegd) |
| Tijd per verwerking | Ongeveer 4 minuten, nulmeting was 15 minuten |

### 8. Overdracht van de noodstop

| Onderdeel | Invullen |
|---|---|
| Tweede persoon | Ilse |
| Datum van de oefening | 28 november 2026 |
| Haar antwoord | "Cel B2 op UIT, bericht in #storingen, de klant zeggen dat we het nakijken, en wachten op Joost." |
| Vaste dag maandelijks half uur | Eerste dinsdag van de maand, 9:00 |

## Wat het invullen opleverde

Met de oude versie (4 pagina's):

1. In "Wat het doet" stonden drie invulregels van ongeveer 4 cm voor drie zinnen; daar past één woordgroep op. Daaronder vroeg een tabel weer naar trigger en stappen: dubbel.
2. De invulkolommen "Waar", "Invullen" en "Antwoord" waren in de pdf 1 tot 2 cm breed; niet te gebruiken voor de adressen en mappen die je moet noteren.
3. Bij de meldingen moest je zelf invullen wat "storing" of "stilte-alarm" betekent, terwijl de cursus dat al uitlegt. Wat je doet, de eigenlijke vraag, kreeg de smalste kolom.
4. Er was geen rij voor het dagplafond, terwijl de cursus (module 6) een plafond per dag met melding laat bouwen. Bij Bosman komt die melding in april echt.
5. Noodstop stond verspreid over twee secties (6 en 7) met dubbele uitleg.
6. "Geoefend op:" en het antwoord van de tweede persoon stonden op losse invulregels die over twee regels braken.
7. "Klaar als: de pagina past op één A4" kon niet: het lege sjabloon is al vier pagina's. De les vraagt één pagina voor de collega en de cijfers "onderaan". Nu is dat gesplitst in deel A (voor de collega) en deel B (bewijs en onderhoud).
8. Er was geen plek voor wie de eigenaar vervangt bij vakantie; de cursus waarschuwt juist dat een melding die alleen jij ontvangt, tijdens je vakantie geen melding is.

Met de nieuwe versie: invullen ging in ongeveer 25 minuten. Deel A beslaat ingevuld ongeveer anderhalve pagina in Word, niet één. Dat is een verschil met de les ("één pagina"); in "Klaar als" staat nu "kort genoeg om in één keer te lezen".
