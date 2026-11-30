# Human Ahead: master audit, 30 november 2026

Complete review van klantervaring, content, AI-geletterdheid en leerervaring, uitgevoerd op verzoek van de eigenaar. Zeven onderzoekers werkten parallel, elk met een eigen deel; de hoofdonderzoeker voegde de resultaten samen in A (oordeel) en J (roadmap).

## Lees in deze volgorde

| Deel | Bestand | Waarover |
|---|---|---|
| A | [A-executive-assessment.md](A-executive-assessment.md) | Het oordeel in één document: sterk, zwak, onderscheidend, wat absoluut beter moet, scores, conclusie per klantreis |
| J | [J-roadmap.md](J-roadmap.md) | Wat we in welke volgorde doen, met probleem, plek, bewijs, oplossing, prioriteit en succescontrole |
| B | [B-customer-journeys.md](B-customer-journeys.md) | Drie klantreizen (beginner, professional/leidinggevende, ondernemer), fase voor fase |
| C | [C-website-funnel.md](C-website-funnel.md) | Marketingsite pagina voor pagina en de funnel |
| D | [D-content-kwaliteit.md](D-content-kwaliteit.md) | Kennisplatform (artikelen, begrippen, tools, stappenplannen, downloads) met factcheck |
| E1 | [E1-lms-cursussen-01-03.md](E1-lms-cursussen-01-03.md) | Cursussen 01 tot en met 03: per cursus, module en les, met factcheck |
| E2 | [E2-lms-cursussen-04-09.md](E2-lms-cursussen-04-09.md) | Cursussen 04 tot en met 09: idem |
| F | [F-ai-literacy-matrix.md](F-ai-literacy-matrix.md) | Kaders (AI-verordening, UNESCO, OECD, DigComp, NIST), competentiematrix, leerroutes, keuzehulp, credentials |
| G | [G-messaging-strategie.md](G-messaging-strategie.md) | Merkpropositie, doelgroepproposities, tone of voice, messaging hierarchy, contentpijlers |
| H | [H-copy-rewrites.md](H-copy-rewrites.md) | Direct bruikbare nieuwe teksten met bestand:regel |
| I | [I-content-engineering.md](I-content-engineering.md) | Contentmodel, dubbele bronnen, technische schuld, toekomstbestendig schema |
| K | [K-toegankelijkheid.md](K-toegankelijkheid.md) | WCAG 2.2 AA: axe, toetsenbord, schermlezer, verminderde beweging, tijd |
| 00 | [00-inventaris.md](00-inventaris.md) | Alle routes en alle content met tellingen |

Screenshots staan in `img/` (46 stuks, voorvoegsel per onderzoeker).

## Scores (1 tot 10)

Expertoordelen op basis van wat is geobserveerd en gelezen; geen gebruikersonderzoek. Waar onderzoekers voor hun deel een eigen score gaven, staat de bandbreedte erbij.

| # | Onderdeel | Score | Bandbreedte | Kern |
|---|---|---|---|---|
| 1 | Strategische positionering | 5 | | Onderscheidende vorm, maar de leerbelofte zit verstopt achter een productiviteitskop |
| 2 | Doelgroeprelevantie | 5 | | Ondernemer goed bediend; beginner twijfelt; professional/leidinggevende vrijwel afwezig |
| 3 | Propositie en copy | 6 | | Rustig, eerlijk, geen hype; educatieve waarde niet benoemd, cursustitels jargonzwaar |
| 4 | Contentkwaliteit | 7 | 6 tot 8 | Lessen concreet en eerlijk over grenzen; kennisplatform zonder bronnen, begrippen dun |
| 5 | Feitelijke betrouwbaarheid | 6 | 5 tot 8 | Kern klopt; verouderde wettekst onder een recent controlestempel en enkele foute claims |
| 6 | Informatiearchitectuur | 5,5 | 5 tot 6 | Heldere routes; Blog en Gidsen dubbel, geen zoekfunctie, kennis en lessen niet wederzijds gelinkt |
| 7 | Customer experience | 6,5 | | Sterke eerste stap; journeys breken bij afronding, eigen invoer en ontbrekende ingang voor B |
| 8 | Visuele en interactieve UX | 6 | 6 | Visuele uitleg sterk; te veel aandachtsplekken (op 30-11 deels opgelost, zie A §6) |
| 9 | Learning experience | 5,5 | 5,5 tot 6 | Goed gesegmenteerd; nauwelijks zelf oefenen, toetsing te raden, geen feedback op eindwerk |
| 10 | AI-literacy-ontwikkeling | 6 | | Breed en correct op begrijpen en controleren; gaten en geen echt bewijs van beheersing |
| 11 | Praktische leerwaarde | 6 | 5 tot 7 | Sterke opdrachten en eindproducten; eigen werk wordt niet gemaakt, bewaard of beoordeeld |
| 12 | Toegankelijkheid | 6,5 | | axe vrijwel schoon; tijd (auto-verder), focusbeheer en mobiel beeld schieten tekort |
| 13 | Conversie en funnel | 6 | | Gratis les zonder account is sterk; tegenstrijdige opzegtekst, misleidende maandprijs, lekken |
| 14 | Content engineering | 5 | | Scèneschema met validatie uitstekend; geen model voor leerdoelen, competenties en bronnen |
| 15 | Onderhoudbaarheid en schaalbaarheid | 4 | | Eén wijziging raakt ongeveer vijf plekken per les; niets blokkeert een deploy |

## Wat deze audit wel en niet is

- **Geobserveerd (O):** alle publieke pagina's, de demo-omgeving en ruim 45 lessen in de browser (desktop, laptop, mobiel), 3 quizzen, cursusintro's, afrondingen. Echte gebruikers zijn niet geobserveerd.
- **Uit code en content (C):** alle 172 lessen automatisch geïnventariseerd; 38 (01 tot en met 03) en 45 (04 tot en met 09) lessen inhoudelijk diep gelezen. Per les staat in E1 en E2 wat er gedaan is.
- **Niet getest:** echte registratie, e-mailbevestiging, betalen bij Mollie en terugkeer, het uitreiken van een certificaat na eigen afronding, admin-routes, echte schermlezers. De onboarding is alleen in code beoordeeld (de demo is al onboard).
- **Bronnen:** wettelijke claims zijn getoetst aan de AI Act Service Desk en de Q&A van de Europese Commissie; EUR-Lex weigerde geautomatiseerd lezen. Laat de juridische punten (art. 4 na de AI-omnibus, art. 50) door een jurist bevestigen voordat de tekst live gaat.
- **Peildatum:** de audit is gedaan op de build van 30 november 2026 vóór 21.00 uur. Diezelfde avond is het lespodium aangepast (één paneel tegelijk, groter model, eenvoudiger balk); waar dat een bevinding raakt, staat het in A en J.
