# 15. Toegankelijkheid, prestaties en testprotocol

## Toegankelijkheid (WCAG 2.2 AA), referentiescène

| Onderwerp | Resultaat | Hoe gecontroleerd | Label |
|---|---|---|---|
| axe (wcag2a, wcag2aa) op de scène, stap 3 | 0 ernstige of kritieke meldingen | `tests/e2e/reference-scene.spec.ts` op productie-build | Geverifieerd |
| Contrast tijdens het invagen van de kaart | axe meldt contrast als hij meet tijdens de overgang van 0,5 s; na de overgang 0 meldingen | eigen axe-script | Geverifieerd |
| Toetsenbord | alle bediening is een knop of vinkje; pijltjes links/rechts bladeren, R speelt opnieuw | code en handmatig in de browser | Geverifieerd (code), handmatige ronde met schermlezer nog niet |
| Tijd (2.2.1) | standaard geen automatisch verder; aanzetten kan, met leestijd van minimaal 4 s | code | Geverifieerd |
| Minder beweging | meteen eindtoestand en tekst | test met `reducedMotion: "reduce"` | Geverifieerd |
| Alternatief voor wie het beeld niet ziet | "Tekstversie" met de hele les en de cijfers; `aria-label` per moment; kaart als live-regio | test | Geverifieerd |
| Kleur niet als enige drager (1.4.1) | fout en goed hebben ook tekst ("Besteld 10, gefactureerd 12", "!") | code | Geverifieerd |
| Doelgrootte (2.5.8) | knoppen 36 px of groter | code | Geverifieerd |
| Schermlezer (VoiceOver, NVDA) | niet getest | - | Nog niet gevalideerd |

## Prestaties (gemeten, niet geschat)

Productie-build lokaal (`next start`), headless Chromium op een MacBook (Apple Silicon), 1440x900, twee runs:

| Meting | Run 1 | Run 2 |
|---|---|---|
| Verzoeken | 48 | 48 |
| Overdracht (ongecomprimeerd, lokaal) | 2.058 kB | 2.058 kB |
| Waarvan JavaScript (hele pagina incl. site-layout) | 1.446 kB | 1.446 kB |
| First contentful paint | 96 ms | 68 ms |
| DOMContentLoaded | 61 ms | 36 ms |
| Frametijd tijdens overtypen (240 frames) | mediaan 16,7 ms, p95 16,7 ms, max 50 ms | mediaan 16,7 ms, p95 16,8 ms, max 16,8 ms |
| JS-heap | 14 MB | 14 MB |
| SVG-elementen in de scène | 168 | 168 |

Kanttekeningen: lokale meting zonder netwerkvertraging en zonder compressie; geen meting op een zwakke telefoon. De scène voegt geen bibliotheek toe; het grootste deel van het JavaScript is de bestaande site. *Geverifieerd (meting), Nog niet gevalideerd (zwakke toestellen).*

## Testprotocol voor vijf of zes leerlingen

Doel: weten of de nieuwe vorm beter leert dan de huidige, en welke tekstvolgorde werkt. Dit is een protocol; er zijn nog geen resultaten.

**Deelnemers:** 5 tot 6 mensen uit de doelgroep (ondernemers en medewerkers in het mkb, weinig AI-ervaring), niet uit het eigen team.

**Opzet (45 minuten per persoon, één op één, scherm gedeeld):**

1. *Vooraf (5 min):* "Wat zou je meten voordat je een taak met AI aanpakt?" Antwoord noteren.
2. *Taak A (10 min):* de huidige les "Van tool-first naar probleem-first" (stap 1 tot en met 4). Hardop denken.
3. *Taak B (10 min):* de referentiescène, stap 1 tot en met 6. Hardop denken. Wissel de volgorde van A en B tussen deelnemers.
4. *Variant tekstvolgorde:* de helft ziet de kaart na de beweging (huidig), de helft tegelijk met de beweging (instelling in de code bij `done`).
5. *Achteraf (10 min):* dezelfde vraag als vooraf; daarnaast "Waar begin jij in je eigen bedrijf, en wat meet je?"
6. *Vragen (5 min):* Waar keek je als eerste? Waar moest je zoeken? Wat was te snel of te traag? Wat zou je missen als het beeld weg was?

**Wat je vastlegt:** tijd per stap; hoe vaak iemand terugbladert of "Nog eens" kiest; of iemand de tikfout, het verschil en de herhaling zelf benoemt; de antwoorden voor en na; citaten.

**Succes als:** minstens vier van de zes noemen na afloop aantal, tijd per keer en fouten (voor: verwachting is minder); niemand mist uitleg; niemand loopt vast in de bediening.
