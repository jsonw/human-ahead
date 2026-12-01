# Rapport controleur B (01-12-2026)

Bijlagen: Sjablonen per contentvorm (cursus 5), Overdrachtsdocument workflow (cursus 6), Keuze bottype (cursus 8). Elke pdf-pagina gerenderd en bekeken, voor en na; docx (eerste pagina en volledige tekst) en xlsx geopend. Ingevulde toetsen staan in deze map (`*-ingevuld.md`). `npx tsc --noEmit` schoon, `npx vitest run` 120 van 120 groen. Niet gecommit.

## Sjablonen per contentvorm

- **Voor (5 pagina's):** invulkolom "Bij ons" ongeveer 1,5 cm breed; geen plek voor pijlers en vaste lezers terwijl de inleiding erom vraagt; lege standaardcellen zonder uitleg; het eindproject vraagt zes sjablonen (briefing, opzet, redactie, beeld, videoscript, inzichtenlijst met matrix) maar alleen de briefing stond erin; "Studio Noord testte met 120 woorden" klopt niet met de les; klantcase zat erin (niet in de cursus), citaat ontbrak (wel in de cursus).
- **Na (5 pagina's, laatste ongeveer 55 procent gevuld):** 1 vaste delen; 2 zes kopieerbare blokken uit de lessen (briefing en opzet, beeldbriefing met stijlkop, videoscript, inzichtenlijst, verwijzing hergebruikmatrix, redactiepas); 3 standaard per vorm uit de cursus (eerlijk waar de cursus niets vastlegt); 4 invultabel per vorm; 5 controlevragen per vorm als tabel; voorbeeld Studio Noord met de echte pijlers uit de les. Geen codeblok breekt over een pagina.
- **Spreadsheet:** ja, tabblad "Per vorm" (7 kolommen). Cursusitem: `sheet: true`, description en purpose bijgewerkt.
- **Invullen (Administratiekantoor Kaya):** lukt in ongeveer 40 minuten; vastlopers in de oude versie staan in het ingevulde bestand.
- **Onzeker:** de blokken zijn verkorte versies van de PromptBlocks in de lessen; bij een wijziging in een les moet de bijlage mee.

## Overdrachtsdocument workflow

- **Voor (4 pagina's):** invulkolommen "Waar", "Invullen" en "Antwoord" 1 tot 2 cm breed; drie korte invulregels voor drie zinnen; leerling moest zelf uitleggen wat een storing of stilte-alarm betekent; noodstop verspreid over twee secties; geen rij voor het dagplafond (wel in module 6); "Klaar als: past op één A4" onhaalbaar.
- **Na (4 pagina's, laatste ongeveer 55 procent):** deel A voor de collega (wat het doet, wie en waar met vervanger bij vakantie, normale dag, meldingen met betekenis al ingevuld plus plafond, noodstop in één sectie, nooit doen) en deel B bewijs en onderhoud (eerste week in cijfers, overdracht noodstop). Kolommen breed genoeg, geen losse koppen.
- **Spreadsheet:** nee (smalle tabellen, eenmalig document). Description en purpose bijgewerkt.
- **Invullen (Hoveniersbedrijf Bosman):** lukt in ongeveer 25 minuten; deel A is ingevuld ongeveer anderhalve pagina, niet de "één pagina" uit de les.
- **Koppelprobleem (niet aangepast):** de eindprojectles (`src/content/lessons/ai-automatiseren/eindproject-my-first-ai-automation.mdx`) noemt bij de downloads alleen canvas, checklist en kostenrekenblad, niet dit overdrachtsdocument bij stap 4. Ook "één pagina" in de les en in de kwaliteitscriteria past niet bij het sjabloon.

## Keuze bottype

- **Voor (4 pagina's):** "keuze in twee zinnen" op twee regels van 4 cm; kolom "Invullen" bij de onderbouwing te smal; beslisregel en steekproef op korte regels; onduidelijk of "status opzoeken" informatie of handeling is (de les rekent het tot transactioneel); zin over de AI-verordening te kaal.
- **Na (4 pagina's, laatste ongeveer 75 procent):** uitleg dat opzoeken of veranderen in je systemen als handeling telt, met link in de mail als alternatief; keuze en onderbouwing in één tabel met brede invulkolom; beslisregel en steekproef in een tabel; transparantie volgens de les (artikel 50, plicht formeel bij de aanbieder, geen garantie op naleving). Kop "4. Risico's" staat onderaan pagina 2 met de kopregel en één rij; de tabel loopt door met herhaalde kop.
- **Spreadsheet:** ja, tabblad "Vragengroepen" (6 kolommen). Cursusitem: `sheet: true`, description bijgewerkt.
- **Invullen (Theehuis Bosveld, webwinkel):** lukt in ongeveer 40 minuten.
- **Onzeker:** of de transparantieplicht uit artikel 50 sinds de Digital Omnibus andere data of uitzonderingen kent; ik heb geen datum genoemd. Nulmeting voor onveilige antwoorden en oplossingsgraad kan niet vóór er een systeem is; niet aangepast.

## Algemeen

- De eindprojectlessen van cursus 5 en 8 noemen deze bijlagen niet bij naam; de `finalProject.deliverables` sluiten wel aan ("Sjablonen per vorm", "Gekozen bottype met onderbouwing").
- Bij brede tabellen bepaalt de kopregel van een lege kolom hoe breed die wordt (automatische tabelopmaak). Een langere kop bij de invulkolom en kortere labels links gaven hier de meeste winst. In de bouwstap zou een vaste minimale breedte voor lege kolommen dit voor alle bijlagen oplossen; de bouwstap heb ik niet aangeraakt.
