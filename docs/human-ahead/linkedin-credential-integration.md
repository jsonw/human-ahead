# LinkedIn

Bronnen (geraadpleegd 27-11-2026): LinkedIn Help a523318, a528030, 53128 (Add to Profile), 46687 (Open Graph); Microsoft Learn Share Plugin.

## Wat LinkedIn ondersteunt

- **Toevoegen aan profiel** (Licenties en certificaten): een link naar `linkedin.com/profile/add?startTask=CERTIFICATION_NAME`. Volgens LinkedIn vult het formulier niet meer betrouwbaar vooraf in; de leerling vult de gegevens zelf in en bevestigt.
- Met een LinkedIn-pagina (`organizationId`) verschijnt het logo van de uitgever; zonder alleen de naam.
- LinkedIn toont geen badge-afbeelding; alleen het logo van de pagina.
- **Delen** (`sharing/share-offsite/?url=`) maakt een bericht met een voorbeeld van de verificatiepagina (Open Graph); het zet niets op het profiel.

## Wat Human Ahead doet

- Knop "Toevoegen aan LinkedIn" met naam, uitgever, maand en jaar, ID en verificatie-URL in de link (`linkedInAddUrl`).
- Daarnaast **kopieervelden** voor naam, uitgever, uitgiftedatum, ID en URL, en drie korte stappen in het Nederlands.
- "Delen in een bericht" verwijst naar dezelfde verificatiepagina.
- We claimen nooit dat het op je profiel staat; dat bevestigt de leerling zelf op LinkedIn.

## Te doen door Human Ahead

Een LinkedIn-pagina aanmaken en het numerieke id zetten in `NEXT_PUBLIC_LINKEDIN_ORG_ID`. Test daarna met een echt account of de prefill werkt; reken er niet op.
