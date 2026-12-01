# Drie startprojecten

*Human Ahead · Cursus 7: Bouwen met AI · Eindproject Mijn eerste bedrijfsapp met AI*

- **Waarvoor:** Je kiest een eerste app die bij je bedrijf past, en begint met een specificatie die al grotendeels is uitgewerkt.
- **Wanneer:** Aan het begin van het eindproject, als je nog niet weet wat je gaat bouwen.
- **Tijd:** Een kwartier om te kiezen; daarna een dagdeel voor de specificatie en een dagdeel voor het prototype.
- **Zo vul je het in:** Kies met de tabel, neem de uitwerking van je keuze over in het sjabloon App-specificatie en pas rollen, statussen en toon aan op jouw bedrijf.

Drie uitgewerkte specificaties om uit te kiezen: interne kennisassistent, eenvoudig klantportaal, offertegenerator. Kies op basis van wat je nu in een spreadsheet, mailbox of notitieblok doet en wat elke week terugkomt. Welke je ook kiest: kerntaak eerst, geen meldingen, export of dashboard tot het hart werkt en klopt.

## Kiezen

| | Interne kennisassistent | Eenvoudig klantportaal | Offertegenerator |
|---|---|---|---|
| Kerntaak | Medewerkers vragen, de app antwoordt met bron | Klanten zien de status van hun eigen zaak | Van intake naar conceptofferte in jouw stijl |
| Risico | Laagste: meestal geen persoonsgegevens | Gegevens van veel mensen in één tabel: RLS verplicht | Bedragen moet software berekenen, niet het model |
| Het echte werk | De bron opschonen: één versie per onderwerp | Alles wat klanten zien moet kloppen en actueel zijn | Sjablonen en tarieven eerst vastleggen |
| Kies dit als | Je kennisbank redelijk op orde is | Je de RLS-les goed begrijpt en een review kunt regelen | Je offertes nu uit oude versies knipt |

Mijn keuze: ______________________   Waarom (één zin): ______________________________________________

## Startproject A: interne kennisassistent

**Doel.** Een nieuwe collega vindt een procedure zelf in plaats van het voor de tiende keer te vragen. Het werkt als de vragen aan kantoor afnemen en elk antwoord een bron heeft.

**Gebruikers.** Medewerker (stelt vragen, leest antwoord en bron); beheerder (voegt documenten toe, markeert versies actueel of verouderd).

**Gegevens.** documenten (titel, onderwerp, versie, datum, status actueel/verouderd, eigenaar_id); vragen (vraag, antwoord, document_id, gebruiker_id, datum, beoordeling goed/fout). Status en beoordeling zijn keuzelijsten.

**Rechten.** Documenten: lezen alle ingelogde medewerkers; toevoegen en wijzigen alleen beheerder; verwijderen niemand via de app (verouderd markeren in plaats van weghalen). Vragen: lezen eigen rijen, alle rijen voor beheerder; toevoegen elke ingelogde gebruiker met zichzelf als eigenaar.

**AI-stap.** Het model antwoordt uitsluitend uit documenten met status actueel en geeft de bron terug: maximaal vijf regels plus document en passage. Controle: bestaat de genoemde bron? Zo niet: "geen antwoord gevonden in de documentatie", niets verzinnen. De medewerker beoordeelt goed/fout; de beheerder verbetert daarmee de documenten.

**Risico's.** Een fout antwoord met bron ziet er betrouwbaar uit: daarom alleen actuele documenten en een beoordelingsknop. Drie versies van één procedure geven drie antwoorden: eerst een dag opschonen, oude versies weg, datum erop. Begin met alleen lezen en test een week met twintig vragen waarvan je het antwoord al weet.

## Startproject B: eenvoudig klantportaal

**Doel.** Klanten zien zelf hoe het met hun zaak staat, zodat "hoe staat het ermee"-mails afnemen. Het werkt bij minder statusvragen en nul klachten over verkeerde informatie.

**Gebruikers.** Klant (alleen eigen zaak); medewerker (alle zaken, werkt status en toelichting bij); eigenaar (alles, plus overzicht).

**Gegevens.** klanten (naam, e-mail, telefoon; één keer, in een eigen tabel); zaken (titel, status, verwachte datum, klant_id, medewerker_id); updates (tekst, datum, zaak_id, medewerker_id, zichtbaar voor klant ja/nee). Status is een keuzelijst met stappen die een klant begrijpt.

**Rechten.** Zaken: lezen eigen rijen voor klant (via klant_id), alle rijen voor medewerker en eigenaar; toevoegen en wijzigen alleen medewerker en eigenaar; verwijderen niemand via de app. Updates: klant leest alleen updates van eigen zaak met zichtbaar op ja. Afgedwongen met RLS per tabel; bewezen met twee klantaccounts en een URL-test.

**AI-stap.** Het model schrijft uit een interne update een conceptbericht voor de klant in het stemprofiel van het bedrijf: maximaal vier zinnen, geen bedragen, geen datums die niet in de update staan. De medewerker leest en zet de update op zichtbaar; de klant ziet nooit een ongelezen concept.

**Risico's.** Gegevens van veel mensen in één tabel: RLS niet optioneel, beheersleutel alleen op de server. Verouderde status ondermijnt vertrouwen: afspraak wie wekelijks bijwerkt. Een datum die het model verzint, wordt een belofte. Bij klantdossiers of gevoelige gegevens: review door iemand die Supabase kent vóór echte gegevens.

## Startproject C: offertegenerator

**Doel.** Van intake naar conceptofferte in jouw stijl in minuten in plaats van knippen uit oude versies. Het werkt als concepten zonder herschrijven de deur uit kunnen.

**Gebruikers.** Verkoper of eigenaar (maakt intake, beoordeelt, verstuurt); beheerder (onderhoudt tarieven en sjabloonteksten). Vaak dezelfde persoon, maar gescheiden rollen in de app.

**Gegevens.** klanten (naam, bedrijf, e-mail); tarieven (artikel of dienst, eenheid, prijs, geldig vanaf, geldig tot); offertes (klant_id, status concept/verzonden/akkoord/afgewezen, datum, totaal, gemaakt_door_id); offerteregels (offerte_id, tarief_id, aantal, regelbedrag); sjabloonteksten (onderdeel, tekst, versie).

**Rechten.** Tarieven en sjabloonteksten: lezen alle ingelogde gebruikers; wijzigen alleen beheerder. Offertes en offerteregels: lezen en wijzigen eigen rijen, alle rijen voor eigenaar; verwijderen niemand; status verzonden kan alleen een mens zetten.

**AI-stap.** Het model schrijft inleiding, toelichting per onderdeel en afsluiting uit de intake en de sjabloonteksten, in het stemprofiel. Het model berekent niets: regelbedragen en totaal komen uit tarieven × aantal, door software. Controle: staan er bedragen in de tekst die niet uit de berekening komen? Dan afkeuren. Jij leest en verstuurt; de app verstuurt nooit zelf.

**Risico's.** Een verkeerd bedrag is geld: software rekent, tarieven hebben een geldigheidsdatum, het totaal wordt gecontroleerd tegen de regels. Verouderde sjabloontekst klinkt als een belofte: versie en datum op elk sjabloon. Klantgegevens: RLS en review.

## Zo gebruik je dit

Neem de specificatie van je keuze over in het app-specificatiesjabloon en pas hem aan op jouw rollen, statussen en stemprofiel. Bouw in rondes: kerntaak zonder inloggen, inspectievragen (tabellen, vaste opties in de database, sleutels), rollen met RLS, AI-stap via de server, één pagina documentatie. Testaccount per rol, drie echte taken, tegentests via de URL en met onzin. Nepgegevens tot de beveiligingschecklist eerlijk is afgevinkt. Een dagdeel voor de specificatie, een dagdeel voor het prototype; het hoeft niet mooi te zijn, het moet kloppen.
