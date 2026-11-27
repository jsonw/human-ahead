# Positionering en kanaal: van les naar werkplaats (27 november 2026)

Reactie op de aanvullende UX- en contentaudit van de les *Positionering en kanaal* (stap 2, 6 en 8 beoordeeld, 6,8/10). Kernpunt van de audit: de casus is sterk, maar podium, voorbeeldkolom en paneel vragen alle drie aandacht, en de les laat de leerling nog weinig zelf doen.

## Wat er veranderde

### Voor alle lessen (speler)

| Audit | Gebouwd |
|---|---|
| P0 Voorbeeld integreren in het podium, niet een derde kolom | De kaart ligt nu óp het podium (rechts, zwevend, met schaduw). De camera houdt die ruimte vrij en kadert het model links ervan; past het niet, dan valt het rechterdeel weg en niet het linker. "Verberg" geeft het model de volle breedte. Telefoon: onveranderd onderblad. |
| P1 Minder statussymbolen tegelijk | Een groen vinkje staat alleen bij objecten die in díe stap klaar komen; fout en waarschuwing blijven altijd zichtbaar. |
| P1 Betekenis van pijlen | Verbindingen in deze les hebben een label (voor wie, wat anders, waarom, toets, voorwaarden, zoekvraag, verwijzing, besluit). Labels staan alleen bij lijnen van de huidige stap (bestaand). |
| P2 Labelcontrast | Ondertitels onder objecten van `fg-subtle` naar `fg-muted`. |
| Regie | Fout gevonden en opgelost: als de eerste zin later begon dan de tweede, wachtte de klok op een moment dat al voorbij was. De planning staat nu in `engine/beats.ts` en `tests/unit/beats.test.ts` controleert alle 1261 stappen. |

### Deze les (versie 3, tien stappen)

| Audit | Gebouwd |
|---|---|
| Begrippen onderscheiden | Nieuwe stap "Positionering, waardepropositie en boodschap", met definitie (begrip → definitie → voorbeeld → toepassing). De drie delen heten expliciet een hulpmiddel, niet de enige definitie. |
| P0 Positionering interactief opbouwen; de drie delen op het podium | Doelgroep, werkwijze en klantwoorden komen op het podium samen in "Positionering". Kaart *Bouw de positionering*: per deel drie keuzes met uitleg waarom sterk, riskant of zwak; de zin bouwt live mee. |
| Concurrentie onderbouwen | Kaart *Kan de concurrent dit ook zeggen?*: kies een zin, zie per concurrent (met hun eigen sitebelofte) of die hem ook kan zeggen. Plus hoe je het onderzoekt: homepage, dienstenpagina, reviews. |
| Stap 6: onderbouwing uit klantwoorden | Kaart *Van wat klanten schrijven naar een belofte*: generieke claim → drie klantuitspraken → wat terugkomt → nieuwe belofte. Met voorspel eerst. |
| Stap 6: kan Van Dijk dit waarmaken? | Nieuwe stap met kaart *Kan Van Dijk dit waarmaken?*: vier voorwaarden (opname, voorraad, meerwerk, planning) met het risico als ze ontbreken. Pas als alles geregeld is: "zet de belofte op de site, met de voorwaarden erbij". |
| Website is geen acquisitiestrategie; referentiekaart uitleggen | Kanaalstap met zoeken en referentiekaart als objecten die naar de website leiden. Kaart *Hoe komt de klant op de website?*: drie momenten met de route; referentiekaart gedefinieerd. |
| AI-voorstellen beoordelen | Gesprek waarin AI een klantvoorkeur zonder bron noemt; de ondernemer vraagt "waar staat dat?" en toetst aan de eigen reviews. |
| P1 Samenvatting als begeleide recap | De samenvatting speelt het proces af in zes zinnen, telkens met één object aangewezen: doelgroep → klantwoorden → concurrenten → positionering → werkwijze → website. |
| P2 Bewaarbare opbrengst | Slotkaart *Jouw positionerings- en kanaalkaart*, gevuld met de eigen keuzes uit stap 3 (alleen in deze browser), met "Kopieer als tekst" voor de volgende les. |
| Generieke kijkwijzer ("Positionering is klaar") | Elke stap heeft een eigen kijkwijzer met nummers, over wat er betekenisvol verandert. |

## Bewust niet gedaan

- **De voorbeeldkaart als volledig schermvullende modus** (wisselen tussen systeemoverzicht en vergelijking). De kaart ligt nu op het podium, naast het model; dat houdt beide tegelijk in beeld. Een wisselmodus is pas zinvol als testers het model en de kaart niet tegelijk nodig hebben.
- **Eigen kijkwijzers voor alle andere lessen.** Die gebruiken nog de afgeleide kijkwijzer ("X is klaar"). Dit is de referentieles; uitrol na validatie (zoals bij GEO).
- **Een meetbare uitkomst van Van Dijk** (meer aanvragen na de nieuwe positionering). Dat zou een verzonnen resultaat zijn.

## Open punten

- Testen met echte ondernemers: begrijpen ze het verschil tussen positionering en boodschap; gebruiken ze de kopieerknop?
- De volgende les (*Je strategie op één pagina*) leest de kaart nog niet automatisch in.

## Tweede ronde: walkthrough (27 november 2026)

De werkplaats-ronde voegde te veel lagen toe (diagram, zwarte ondertitel, grote oefenkaart, paneel, overzicht, labels). Stap 3 is daarom de referentie voor een nieuw patroon: de oefening ís het podium, één vraag tegelijk, de keuze schuift het object in, en de zin komt uit de eigen keuzes. De zwarte zwevende ondertitel is in alle lessen vervangen door één zin in de kijkwijzer. Zie `walkthrough-pattern.md`. De kaart "Bouw de positionering" (`pos-bouwer`) is daarmee vervallen; de slotkaart leest dezelfde bewaarde keuzes.
