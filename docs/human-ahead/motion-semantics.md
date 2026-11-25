# Bewegingssemantiek: wat een verbinding en een beweging betekenen

Stand: 25 november 2026. Regel uit de handoff: beweging legt uit, nooit decoratie; kleur alleen met betekenis. Dit document maakt de betekenis van elke verbinding en elk bewegend element expliciet, zodat een lezer het snapt zonder de alinea ernaast.

## Verbindingen (`kind` op een verbinding)

| Soort | Betekenis | Tekening | Wanneer |
|---|---|---|---|
| `flow` (standaard) | er wordt iets overgedragen | lijn op de vloer met groef, pijlpunt aan het einde, kubusdeeltjes in de kleur van de herkomst | een bericht, document, antwoord of gegevens gaan van A naar B |
| `arrow` | richting, volgorde of oorzaak; er beweegt niets | iets dikkere lijn (1,4) met pijlpunt, geen deeltjes | stap 1 → stap 2; "dit leidt tot" |
| `exchange` | twee kanten wisselen uit | pijlpunten aan beide uiteinden; deeltjes in beide richtingen | gesprek, API-aanroep met antwoord |
| `dependency` | hoort bij elkaar, geen overdracht | gestippeld, stippen aan beide uiteinden, geen pijl | een document dat bij een proces hoort, een regel die geldt |

Elke lijn stopt aan de rand van de footprint (0,2 eenheid marge), niet onder het object, zodat pijlpunten en stippen zichtbaar zijn. De pijlpunt ligt op de vloer, in de richting van het laatste stuk. In de bouwer: `{ from, to, kind: "arrow" }` in `flow` of `connections`; zonder `kind` is het een stroom. De legenda onder het podium toont de gebruikte soorten ("stroom", "richting", "uitwisseling", "hoort bij") naast de deeltjestonen.

## Deeltjes (toon = herkomst)

| Toon | Kleur | Betekenis |
|---|---|---|
| request | peach | iets van een mens |
| response | lavendel | iets van AI |
| data | sky | gegevens, documenten |
| event | lemon | een gebeurtenis of trigger |
| ok | mint | gelukt |
| error | rood | fout |

Een deeltje is een kubus van 0,34 eenheid; het vervaagt binnen 0,5 eenheid van de uiteinden. Deeltjes reizen alleen over een getekende `flow` of `exchange`, nooit over een `arrow` of `dependency`. Dat is op twee plekken afgedwongen: `buildScene` maakt voor die soorten geen `travel` (het tekstalternatief zegt dan "leidt naar" of "hoort bij"), en de tijdlijn negeert een `travel` op zo'n verbinding, ook in oudere scènedata. `tests/unit/engine.test.ts` controleert beide.

## Selecteren

In een les handelt de speler een selectie af: dan is elk object een knop (`role="button"`, `tabindex=0`, label "naam: bekijken"), het podium een benoemde groep, en Enter of spatie bekijkt het object met de focus. Zonder selectie (de scène op de homepage) blijft het podium één afbeelding met een tekstalternatief en zijn de objecten niet focusbaar; zo bevat een afbeelding nooit knoppen (axe: nested-interactive).

## Inzet in de scènes (25 november 2026)

Van de 358 verbindingen in de 56 gegenereerde scènes zijn er 86 bewust geen stroom: 31 richting, 12 uitwisseling, 43 hoort bij. De vier referentiescènes en de normscène gebruiken de soorten op dezelfde manier. Regel bij twijfel: laat het een stroom.

## Toestanden van een object (geen verplaatsing)

| Toestand | Tekening | Betekenis |
|---|---|---|
| active / highlight | vloerring in de familie-inkt | hier gaat het nu om |
| busy | gestippelde ring in `--info` die loopt (`ring-march`, stopt bij minder beweging) | verwerkt invoer tot uitvoer |
| ok | groene ring + badge ✓ | geslaagd |
| warn / error | oranje/rode ring + badge ! | let op / mislukt |
| waiting | opacity 0,3 | bestaat al, maar nog niet aan de beurt |

Verwerking is dus altijd een toestand van het object, nooit een bewegend blokje. Een beslissing is een keuze in het paneel die een pad oplicht (`highlight`) en de afgewezen route dimt.

## Camera, labels, ruimte

- Op een breed podium kadert de camera alles wat zichtbaar is, labels inbegrepen (`frameFor` met de echte labelplaatsing); `focus` geldt alleen onder 600 px.
- Labels: mono 10,5 px kapitalen onder de voet, ondertitel 11,5 px alleen bij een actieve toestand; botsingscontrole met acht uitwijkposities en een aanwijslijn; geselecteerd = inktpil. Minimaal 13 px effectief op een telefoon (gemeten 13,5–14,8).
- Afstand tussen buren 2,45 eenheden (kolom) en 4,3 (rij) in het slangraster; de bouwer vergroot de schaal (1 tot 2,8) tot niets botst en elk label in elke stap het dichtst bij zijn eigen object staat (`labelDrift`). `scripts/scene-layout-check.ts` en de unit-test bewaken beide voor alle scènes. Zo leest niemand een label als de naam van de buurman.
- Geen tekst ín objecten; geen verlopen, filters of glans; diepte via sortering per laag.

## Passen op het podium

Een scène past in elke stap op het lespodium van een laptop (598 × 702 px bij 1280 px breed). De camera zoomt niet verder uit dan 0,8, omdat labels meeschalen; wat breder is, wordt anders afgesneden. `buildScene` zoekt daarom eerst de opstelling van de auteur (groter of iets samengedrukt) en daarna het automatische raster, steeds smaller (het podium is hoger dan breed), tot niets botst, elk label bij zijn object staat en alles past. Uitzondering: `stemprofiel-bouwen` en `rag-ophalen-context-antwoorden` (twaalf objecten, handgeschreven) passen vanaf 1440 px; op een laptop valt aan de randen een paar procent weg.

## Timing (gelijk in CSS, engine en labs)

enter 560 ms (settle) · exit 380 (exit) · move 700 (move) · camera 900 · state 260 · micro 120 · stagger 90 ms. In gebouwde scènes tekent een lijn hoogstens 600 ms en reist een pakketje hoogstens 1300 ms, gemeten in rastereenheden vóór het uitrekken; zo blijft een stap in tempo (mediaan 2,2 s, p90 5,0 s). Bij `prefers-reduced-motion` toont elke stap meteen de eindtoestand; de busy-ring staat stil.

## Controle

- `tests/unit/engine.test.ts` rekent elke stap deterministisch door; `scene-layout-check` meldt overlap; de e2e-steekproef speelt per cursus één scène af en controleert dat geen deeltje achterblijft.
- Elke nieuwe scène kiest per verbinding bewust een `kind`; een stroom zonder overdracht is een fout in de review.

## Diagramaanzicht (november 2026)

Het lespodium tekent recht van boven, als een stroomschema op papier, niet meer schuin. Zelfde vormen, kleuren, lijnen en deeltjes; alleen het perspectief is weg.

- **Projectie.** `FLAT_CAM` in `src/engine/iso.ts` is de standaard voor het podium: x naar rechts, y naar beneden, hoogte valt weg. `ISO_CAM` blijft voor illustraties: mini-scènes op kaarten, het merk, het OG-beeld en de catalogus.
- **Compositie.** Alle scènes zijn gecomponeerd voor het schuine podium. `toDiagram` (`src/engine/diagram.ts`) maakt er met vaste regels een net diagram van. Dat gebeurt één keer en idempotent: de markering `layout.diagram` overleeft het doorgeven van server naar browser.
  1. Rechtzetten: de compositie draait een kwartslag, zodat wat schuin naast elkaar stond nu op één rij staat.
  2. Leesrichting: het begin van het verhaal staat links of boven. Lijnen uit de eerste stappen wegen zwaarder (1 / (1 + stap)); loopt het netto de andere kant op, dan wordt de scène gespiegeld.
  3. Raster: bijna gelijke posities vallen in dezelfde kolom of rij. Ketens die schuin doorlopen, worden rechtgezet: het volgende blok komt op de rij van zijn voorganger, anders in diens kolom. Lege kolommen en rijen vallen weg.
  4. Maten: alle kaarten zijn 2,4 eenheden hoog; de breedte volgt de soort (2,4 tot 4,8). De rijstap is kaart + labelband + lucht. Kolommen staan zo dicht als blokken en labels op dezelfde rij toelaten.
  5. Lijnen: altijd haaks. De renderer kiest per lijn de route met de minste botsingen: recht, eerst horizontaal, eerst verticaal, een Z via het midden, een omweg boven of onder de rij, of een zijbaan langs het label. Blokken wegen zwaar, labels middel, andere lijnen licht. Meer lijnen aan dezelfde kant van een blok krijgen elk een eigen aansluitpunt.
- **Objecten.** Een kaart ter grootte van de footprint in het materiaal van de familie, met een sokkel van 3 px in de donkere tint, een inktrand en het icoon van de soort. Een vloerzone blijft gestippeld. "Gelukt" toont alleen het vinkje op de hoek; bezig, let op, fout en de markering tonen een lichte ring.
- **Zoom.** Hoogstens 1,35× (was 1,8×), zodat een diagram een diagram blijft en geen close-up wordt.
- **Kijkwijzer.** `stepGuide` (`src/engine/guide.ts`) leidt per stap één tot drie korte zinnen af uit de tijdlijn: wat er nieuw in beeld komt, welke lijn je volgt ("van A via B naar C") en wat klaar is of misgaat. De zinnen staan linksboven op het podium (onder lg: onder het podium). Het paneel rechts zegt wat het betekent.
- **Controle.** Lay-out 0 botsingen in 170 scènes, geen twee blokken in één cel, alle kaarten even hoog. Op het laptoppodium passen alle scènes behalve vier brede handgeschreven scènes (`klantcontact-zes-toepassingen`, `stemprofiel-bouwen`, `trucje-of-briefing`, `workflow-zes-blokken`). Die passen met ingeklapte navigatie of vanaf 1440 px, en de lespagina start daar onder 1440 px met ingeklapte navigatie (tenzij de lezer zelf iets koos).

## Leskader

- Cursusnavigatie op het warme canvas, de les zelf (podium en paneel) op wit papier met een stippenraster. De navigatie staat standaard open (NN/g: navigatie zichtbaar houden) en klapt in tot een balk van 56 px met benoemde knoppen. De browser onthoudt die keuze.
- **Focusmodus** (knop "Focus" in de lesbalk; Esc sluit): de les vult het scherm, boven de app-balk. Stappen, voortgang en navigatie blijven bereikbaar.
- **Afronden** is een modale dialoog (`<dialog>`, focus blijft erin). Erin staan wat je meeneemt en de afrondknop, uitklapblokken voor notities, materiaal, bronnen en verdieping, en als hoofdactie "Volgende les". Sluiten brengt je terug naar de laatste stap; `#stap-N` op de afronding opent de dialoog direct.
