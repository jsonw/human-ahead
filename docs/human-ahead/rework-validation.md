# Validatie van de rework (27 november 2026)

## Automatisch (productiebuild)

- TypeScript en ESLint: schoon.
- Unit (Vitest): 82 van 82. Nieuw: bewijsregels (geen "getoetst" zonder quizzen, nooit een projectbewijs zonder beoordeling, LinkedIn-link zonder persoonsgegevens), kijkwijzerobjecten per zin.
- E2E (Playwright), laatste volledige ronde: 90 geslaagd, 8 overgeslagen, 1 fout: de demotest "animated lesson" (pauzeren met de spatiebalk) onder de belasting van de volle ronde. Los gedraaid slaagt hij 3 van 3 keer op desktop en mobiel; de vorige volledige ronde slaagde hij ook. Te volgen als instabiele test. Nieuw: verificatie geldig, ingetrokken (410 op pdf), onbekend (404), geen e-mailadressen in de html, LinkedIn-link, pdf-header, doorverwijzing van oude links, prestatiepagina met toestanden, ondertitel bij het object, labels alleen van de huidige stap, inspector met Esc.
- Toegankelijkheid (axe, WCAG 2.x AA): verificatiepagina's, prestatiepagina en de referentieles toegevoegd; één fout gevonden en opgelost (ongeldige definitielijst in de kopieervelden).
- Visueel: 30 van 30 ongewijzigd.
- Scène-lay-out: 0 meldingen.

## In de browser bekeken

Referentieles (1280 en 1440 px), AI zonder jargon, GEO-les, prestatiepagina, verificatiepagina (geldig en ingetrokken), pdf (omgezet naar beeld en gecontroleerd).

## Database

Migratie 0003 is geschreven en omkeerbaar, maar **niet uitgevoerd op een echte database** (geen productieverbinding in deze omgeving). Tot die draait: uitreiken in productie gebruikt de nieuwe kolommen en faalt stil zonder service-role-sleutel. Eerst op een testproject draaien.

## Niet gedaan

- Gebruikerstest met beginners en met een screenreader.
- Animatieopnames en framemetingen.
- Toegepast project (beoordelingsproces, rubric-ui).
- Intrekken via de beheeromgeving (nu alleen in de database).
- Open Badges 3.0-export.
- Pdf is niet getagd (pdf-lib maakt geen tagged pdf); titel, auteur en taal zijn gezet.
