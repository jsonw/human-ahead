# Review van de zeven nieuwe bijlagen (1 december 2026)

Aanleiding: de controle van `leerplan-per-rol.pdf` door de eigenaar (kopteksten over tabellen, een bijna lege vierde pagina, te weinig invulruimte, een te stellige passage over artikel 4). Status: gecorrigeerd op branch `design/learning-credentials`; na akkoord van de eigenaar (1 december 2026) samen met het afronden op het podium en de oefeningen naar productie.

## Wat er in de bouwstap veranderde (geldt voor alle 44 bijlagen)

| Voor | Na |
|---|---|
| Voettekst als vast element in de pagina; liep vanaf pagina 2 door de eerste tabelrij | Voettekst in de paginamarge, met paginanummer ("2 / 4"); kan de inhoud niet meer raken |
| Pdf niet getagd | Getagde pdf met inhoudsopgave (bladwijzers), voor schermlezers |
| Lege invulrijen een paar millimeter hoog | Invulrijen ongeveer 9 mm (pdf) en 9 mm minimum (Word); rijen breken niet over een pagina |
| Lege invulkolommen zo smal als hun kop | Lege kolommen krijgen een minimale breedte; een volledig lege tabel krijgt gelijke kolommen |
| Koppen konden los onderaan een pagina staan | Koppen blijven bij wat volgt; geen losse regels (weduwen en wezen) |
| Afvinkpunt met `code` viel uiteen in kolommen | Tekst van een afvinkpunt is één geheel |
| Lange woorden liepen in smalle kolommen over de rand | Woorden vanaf veertien letters worden in tabellen afgebroken (Nederlandse afbreekregels) |
| Word-bestand in de huisletter, die op de meeste computers ontbreekt; kolombreedtes aan Word overgelaten | Word-bestand in Arial en Consolas; tabellen met vaste kolombreedtes over de volle paginabreedte, lege invulkolommen extra breed, koprij herhaalt op elke pagina |
| Een paar regels op een extra pagina | Opnieuw gerenderd op 96 of 92 procent als dat een hele pagina scheelt; laagste vulling van een laatste pagina nu 24 procent (was 4) |
| Geen spreadsheet | Tabellen gemarkeerd met `<!-- sheet: Naam -->` komen als tabblad in een .xlsx (vaste kopregel, terugloop, dertig invulrijen, tabblad Uitleg); in de pdf dan twee voorbeeldrijen met een verwijzing |

Interactieve invulvelden in de pdf zelf zijn niet gebouwd: Chromium maakt geen pdf-formulieren. De bewerkbare varianten zijn het Word-bestand (werkboek) en de spreadsheet; de pdf is de leesbare handleiding.

## Per bijlage

| Bijlage | Cursus | Pagina's voor, na | Spreadsheet | Belangrijkste correcties |
|---|---|---|---|---|
| Leerplan per rol | 9 | 4, 4 | ja: Rollen en risico, Leerplan, Registratie | Zie hieronder |
| Bedrijfscontext | 2 | 3, 4 | nee | Codeblokken met [haken] werden invultabellen met brede kolommen; testtabel en "Klaar als" volgens de les; aantal toonvoorbeelden sluit aan op het eindproject |
| Vijf standaardworkflows | 2 | 5, 5 | nee | Aanroepregel en voorbeeldopdracht samengevoegd; invulkolom van een kwart naar driekwart breed; elke kaart heel op één pagina |
| Personalisatieregels | 4 | 4, 4 | ja: Segmenten en regels, Uitlegtest, AVG-toets | Regels genummerd; cookiesignaal alleen bij toestemming; afmelden en intrekken als controlepunt; gevoelige gegevens in de niet-lijst |
| Sjablonen per contentvorm | 5 | 5, 5 | ja: Per vorm | Zes kopieerbare blokken uit de lessen; vaste delen (pijlers, lezers) invulbaar; claim over 120 woorden gecorrigeerd; citaat toegevoegd |
| Overdrachtsdocument workflow | 6 | 4, 4 | nee | Deel A (voor de collega) en deel B (bewijs en onderhoud); vervanger en noodstop; uitleg per melding; dagplafond |
| Keuze bottype | 8 | 4, 4 | ja: Vragengroepen | Wat als handeling telt, met goedkoper alternatief; keuze en onderbouwing in één tabel; transparantie (artikel 50) voorzichtig volgens de les |

Ingevulde toetscasussen staan in deze map (`*-ingevuld.md`), de volledige rapporten in `A-rapport.md` en `B-rapport.md`.

### Leerplan per rol, inhoudelijk

- **Artikel 4:** de passage zegt nu dat het plan de maatregelen ondersteunt die artikel 4 vraagt, maar op zichzelf geen naleving garandeert. Een kader "Wat de regels vragen (stand december 2026)" noemt de wijziging door verordening (EU) 2026/1744 (vastgesteld 8 juli 2026, gepubliceerd 24 juli 2026): een inspanningsverplichting zonder gegarandeerd niveau per persoon; geen verplicht certificaat; vastleggen wordt aangeraden (Europese Commissie, Q&A); de vier stappen van de Autoriteit Persoonsgegevens. De nieuwe tekst van artikel 4 is nagelezen in verordening (EU) 2026/1744, artikel 1, punt 5 (EUR-Lex, CELEX 32026R1744; in werking 27 juli 2026): "maatregelen om de ontwikkeling van AI-geletterdheid" te ondersteunen, en uitdrukkelijk geen plicht om een bepaald niveau per persoon te waarborgen. Het kader citeert die zinsnede nu letterlijk.
- **Niveaus:** Basis, Gebruiker, Bouwer of eigenaar blijven, met de zin dat het een eigen indeling is en geen wettelijke niveaus.
- **Gebruik en risico:** stap 1 legt per rol vast wat ze met AI doen, met welke gegevens en welk risico (laag, midden, hoog, met drie vragen); het niveau volgt daaruit.
- **Beoordelen:** naast cursus en quiz altijd beoordeling in het werk, met een uitgewerkte praktijksituatie (een assistent noemt een afspraak die niet in de planning staat).
- **Registratie:** per persoon de beoordeelde vaardigheid, de uitkomst (beheerst of nog oefenen), door wie en het volgende moment.
- **Aansluiting:** een tabel met wat het leerplan haalt uit en zet in toepassingenregister, A4-beleid, ROI-rekenblad en 90-dagenplan en roadmap.
- Vier pagina's in plaats van de gevraagde drie: de toevoegingen hierboven kosten ruimte. De laatste pagina is voor ongeveer twee derde gevuld (voorbeeld, checklist, bronnen).

## Koppeling met cursussen en lessen

- Alle zeven staan in `resources` van hun cursus met een kloppende `description` en `purpose`; vier hebben `sheet: true` en tonen in de app een knop "Download Excel".
- Eindprojecten noemen nu de bijlage: cursus 5 (Sjablonen per contentvorm), cursus 6 (Overdrachtsdocument; "één pagina" werd "deel A één tot twee pagina's", omdat de toetscasus liet zien dat één pagina niet haalbaar is), cursus 8 (Keuze bottype).
- Quizvraag c2m2q3 noemde module 5 voor de bedrijfscontext; die schrijf je in module 2 en gebruik je in module 5.

## Afgerond na de eerste review

- **Artikel 4:** nagelezen in de gepubliceerde tekst (zie hierboven). Geen juridisch advies; het kader raadt aan om bij twijfel over een specifiek gebruik juridisch te laten toetsen.
- **Personalisatieregels:** de voorbeeldregels zijn aangepast. Opvolging van een offerteaanvraag steunt op "stappen vóór een overeenkomst, op verzoek van de klant" (AVG artikel 6, lid 1, onder b) en blijft bij díe aanvraag: wie alleen een offerte vroeg, is nog geen klant, dus ander aanbod per mail vraagt toestemming. De onderhoudsmail aan bestaande klanten valt onder de uitzondering voor eigen klanten (e-mailadres verkregen bij een verkoop, eigen vergelijkbare producten, afmelden bij de aankoop en in elke mail; ePrivacyrichtlijn artikel 13, lid 2, en Telecommunicatiewet artikel 11.7), met het recht van bezwaar (AVG artikel 21). De les in cursus 4 zegt nu "volgens de wet" in plaats van "volgens de toezichthouder". Bronnen: EUR-Lex (richtlijn 2002/58/EG, verordening 2016/679), ACM over e-mailmarketing aan klanten.
- **Cursus 2, "betaald abonnement":** vervangen door "als je tool (of abonnement) geen projecten heeft" in vijf lessen, de systeeminstructie-bijlage, het videoscript en een bijschrift in cursus 1; wat gratis kan, verschilt per tool en verandert.
- **Word-bestanden:** opbouw gecontroleerd in `word/document.xml` (lettertypen, vaste kolombreedtes, herhalende koprij, rijen die niet breken).

## Getoetst op 2 december 2026

- **In Microsoft Word zelf:** alle 44 Word-bestanden zijn geopend in Word 16.115 (via AppleScript), door Word naar pdf geëxporteerd en gecontroleerd: 128 pagina's, geen herstelmelding, geen woord dat midden in breekt, geen kop los onderaan een pagina, paginanummer op elke pagina. Wat Word liet zien en de XML-controle miste, is gerepareerd in de bouwstap: koppen en de zin vóór een tabel blijven bij wat volgt; kolommen zijn minstens zo breed als hun langste woord (anders 9 pt in die tabel); een echte voettekst met "Human Ahead · humanahead.nl" en "1 / 4"; invullijnen als zichtbare streepjes (Word onderstreept geen spaties aan het eind van een regel). Het controlescript zoekt afbrekingen door elk regeleinde te vergelijken met de woorden uit de bronbestanden.
- **Juridisch:** elke juridische bewering in de bijlagen is nagelopen tegen de bron; zie [juridische-toets.md](juridische-toets.md). Eén bewering was te ruim en is aangepast (AI-beleid: vermelden van AI in teksten en beelden is niet altijd een vrije keuze; artikel 50, lid 4). De rest klopt; vier vragen staan klaar voor een jurist.

## Nog open

- Nalezing door een jurist van de vier vragen in juridische-toets.md. Dat is een opdracht met kosten en ligt bij de eigenaar.
