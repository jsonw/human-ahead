# Content-audit publieke site (26 november 2026)

Getoetst aan de stem uit `docs/lesson-authoring.md`: je-vorm, concreet, geen verzonnen cijfers, geen hype. Gecontroleerd op aanbod, prijs, aantallen, plannamen, slogans en koppen.

## Boodschap in drie lagen (vast)

Staat in `src/config/site.ts`. Verzin per pagina geen nieuwe slogan.

| Laag | Tekst | Waar |
|---|---|---|
| Merkregel | Blijf mens. Blijf voor. | Footer, slotbanden, certificaat |
| Propositie | Leer AI door te zien hoe het werkt. | Paginatitel homepage, metabeschrijving, Academy |
| Campagnekop | Minder handwerk. Meer ondernemen. | Hero homepage (met wisselend woord) |

Vervallen omdat ze nergens werden gebruikt of elkaar tegenspraken: "Blijf voor. Werk slimmer met AI.", "Van AI begrijpen naar AI gebruiken.", "Leer wat verandert. Pas toe wat werkt." en "Leer wat werkt. Bouw het voor je bedrijf. Meet wat het oplevert.".

## Bronnen van waarheid

- Prijzen en planinhoud: `src/config/pricing.ts`. Het Ahead-aanbod (met of zonder Founding Member) komt uit `aheadOffer()`.
- Limieten (gemonitorde vragen, audits per dag): `LIMITS` in `src/lib/entitlements.ts`. De prijspagina leest dezelfde getallen als de app.
- Vragen die op meer pagina's staan: `src/content/faq.ts`.
- Aantallen cursussen en lessen: uit de content, als woord via `countWord()`.

## Gevonden en opgelost

| Ernst | Probleem | Waar | Oplossing |
|---|---|---|---|
| Hoog | "€ 249 eerste jaar, daarna € 349" spreekt de voorwaarden tegen: het tarief geldt ook bij de volgende twee verlengingen | Homepage (prijsblok), registreren, prijskaart | Overal `aheadOffer().terms`: "Dat tarief houd je ook bij de volgende 2 verlengingen. Daarna € 349 per jaar." |
| Hoog | Membership noemde alleen € 349, de homepage € 249 (Founding), knoppen gingen naar verschillende plannen | Membership: hero, prijsblok, vaste knop, slotband | Allemaal via `aheadOffer()` |
| Hoog | Afgebroken zin ("We garanderen geen besparingen, rankings of leads:") | Membership, prijsblok | Zin afgemaakt |
| Hoog | Teams "vanaf vijf gebruikers" naast "tot 5 gebruikers"; de prijs geldt voor maximaal vijf | Homepage, prijzen-FAQ, membership, Teams | Overal "maximaal vijf gebruikers; meer op aanvraag" |
| Middel | Opzeggen anders uitgelegd op prijzen en membership ("niet stilzwijgend verlengd" versus "verlengt automatisch" in de voorwaarden) | FAQ's | Eén antwoord in lijn met /terms en /abonnementsvoorwaarden |
| Middel | Ahead: "Direct toegang na registratie", terwijl je eerst betaalt | Prijskaart | "Direct toegang zodra je betaling rond is." |
| Middel | Vage of Engelse plankenmerken ("Basis AI Visibility Monitor", "AI Referral Tracking", "Seat management", "Learning paths", "Tool directory") | Plannen, navigatie, Teams, Academy, Cursussen | Nederlands en concreet, met de echte limieten (20 en 50 vragen, 1, 5 en 20 audits per dag) |
| Middel | Explore beloofde "Basis AI Visibility preview"; gratis accounts kunnen geen vragen monitoren, wel één audit per dag | Explore-kaart | "1 automatische GEO-audit per dag" |
| Middel | Pro-playbooks en Pro-templates bestaan nog niet | Ahead Pro-kaart | Gemarkeerd als "(binnenkort)", net als de labs en de masterclass |
| Middel | "Human Ahead wint niet elke rij", terwijl de tabel bijna overal een vinkje geeft | Membership, vergelijking | Intro noemt nu wat we niet hebben (live sessies, gratis alleen Explore) |
| Middel | Trendclaim zonder bron: "Steeds meer klanten vragen het eerst aan een assistent" | Membership, AI Visibility | "Een deel van je klanten vraagt het eerst aan een AI-assistent." |
| Middel | Paginatitel homepage dubbel: "Human Ahead · … · Human Ahead" | Homepage | `title.absolute` |
| Laag | "Negen" vast in koppen en navigatie | Homepage, Cursussen, Academy, Membership, navigatie | Berekend met `countWord()` |
| Laag | "Membership" naast "lidmaatschap" (app en voorwaarden) | Navigatie, membership | "Lidmaatschap" in tekst en navigatie; de URL blijft /membership |
| Laag | Bijna dezelfde koppen: "Begin gratis. Betaal pas als je meer wilt." naast "Begin gratis. Word Ahead als het werkt."; drie keer "waar (te) beginnen" | Prijzen, Membership, Cursussen | Eén prijskop; playbook- en routekoppen verschillend gemaakt |
| Laag | Planondertitels als drieslag ("Meten. Verbeteren. Voorblijven.") | Plannen | Een korte zin per plan, ook gebruikt op de homepage |

## Open: beslissing nodig

- **Teams krijgt in de app Pro-functies** (`getEntitlements`: geavanceerde AI Visibility, Pro-labs), terwijl de tekst "alle Ahead-content" belooft. Kies of Teams Pro bevat (dan de tekst aanpassen) of Ahead (dan de rechten aanpassen).
- **Voorbeeldtrajecten (/stories)** tonen verzonnen meetresultaten (bijvoorbeeld "van 20% naar 38%"). Ze staan als verzonnen gemarkeerd, maar de schrijfwijzer verbiedt verzonnen statistieken. Advies: de cijfers vervangen door wat je meet, zonder uitkomst.
- **Auteursnaam en KvK-nummer**, zoals eerder gemeld.
- Juridische teksten (/terms, /abonnementsvoorwaarden, /privacy) zijn alleen gelezen, niet herschreven.
