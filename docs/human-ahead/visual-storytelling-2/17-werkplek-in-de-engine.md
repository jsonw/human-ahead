# 17. De werkplek in de engine

Fase 2 uit de uitrol (16), uitgevoerd op 1 december 2026 op deze branch. Niets hiervan staat in productie. De test met leerlingen (15) is nog niet gedaan; deze stap maakt die test met een echte les mogelijk.

## Wat er is gebouwd

| Onderdeel | Waar | Wat het doet |
|---|---|---|
| Schema | `src/engine/workplace/types.ts` | Een werkplek is data: één tot drie bureaus, elk met één of twee documenten (bron, formulier, lijst, inbox, antwoord), een meetweek en het bewijs in één regel. Werkwoorden: `people`, `show`, `carry`, `write`, `scan`, `mark`, `stack`, `count`. Opdrachten: `check` (aanvinken) en `pick` (een bureau kiezen). |
| Evaluatie | `src/engine/workplace/evaluate.ts` | Zuivere functie (momenten, moment, tijd) naar parameters, net als de tijdlijn van het diagram. Werkwoorden zonder `at` volgen elkaar op: één handeling tegelijk. |
| Tekening | `src/engine/workplace/WorkplaceSvg.tsx` | Eén tekening voor elke werkplek, per documentsoort; plus de overzichtsrij (taken onder elkaar). Alleen SVG en tokens. |
| Lespodium | `src/engine/workplace/WorkplaceStage.tsx` | Speelt werkplekmomenten met hetzelfde contract als SceneView: `advanceKey`, `beatJump`, `onBeatWait`, `onSettled`, `hold`, minder beweging. |
| Koppeling | `CanvasStage.tsx`, `patterns.ts`, `types.ts` | Een leermoment krijgt `wp`; een stap waarvan alle momenten `wp` hebben, speelt op de werkplek. `buildScene` controleert bureaus, documenten en regels. |

*Geverifieerd (tests hieronder).*

## Wat gelijk blijft

De opening, de openingsdia per stap, de vertelkaart naast het beeld, "Verder" in het tempo van de leerling, "Dit neem je mee" met uitleg en werkstuk, de oefeningen, de afronding en de voortgang. Het diagram blijft de standaard; de werkplek is een tweede beeldvorm voor stappen waarin het werk zelf de les is. De diagramacties op een werkplekmoment blijven bestaan, zodat het model in latere stappen dezelfde toestand heeft. *Geverifieerd.*

## Eerste echte les

Cursus 9, les 1 ("Eerst het probleem, dan de tool"), stap 2 en 3, met de groothandel uit de les (`src/content/workplaces/groothandel.ts`):

- **Stap 2, waar verliest het bedrijf tijd?** Zes momenten: de drie collega's, Anouk typt een aanvraag over (vier gegevens reizen van mail naar offerte), de omgedraaide postcode, Ruud legt factuur en bestelling naast elkaar (regel vier: besteld 10, gefactureerd 12), Sanne beantwoordt vier keer dezelfde vraag, en het overzicht.
- **Stap 3, meten.** De leerling vinkt aan wat hij per taak wil weten; "Verder" wacht tot de drie goede keuzes er zijn, en de tool-vraag krijgt uitleg. Daarna wordt een week geteld: streepjes, balken en uren per taak. Voorbeeldcijfers.

## Keuzes die afwijken van de referentiescène

| Keuze | Waarom | Label |
|---|---|---|
| Op een laptop zoomt het beeld in op het actieve bureau, links van de vertelkaart; de camera glijdt naar het volgende bureau | Met de vertelkaart ernaast is de hele werkplek te klein om documenttekst te lezen (gemeten: minstens 12 px nu, ongeveer 7 px voor de hele werkplek). De referentiescène had geen vaste vertelkaart. | Aanbevolen, nog niet gevalideerd |
| Het overzicht (alle taken) toont de bureaus als rijen onder elkaar | Hetzelfde patroon als de telefoon in de referentiescène; leesbaar op elk scherm | Aanbevolen |
| Tekst na de beweging, opdrachten zichtbaar zodra de beweging klaar is | Lesvorm van 30-11; "Verder" blijft dicht tot de opdracht af is, ook bij minder beweging | Geverifieerd |

## Tests

- `tests/e2e/workplace-lesson.spec.ts`: aanvinken en tellen, de vertelkaart naast het bureau zonder overlap op 1280 × 720 met tekst van minstens 12 px, minder beweging, axe zonder ernstige meldingen, telefoon zonder horizontaal scrollen.
- `tests/e2e/reference-scene.spec.ts`: de referentiescène draait nu op dezelfde engine en gedraagt zich als voorheen.
- `tests/e2e/visual-lesson.spec.ts`: bijgewerkt voor stap 2 op de werkplek.

## Tweede les: storyboard B

Cursus 2, "We bouwen een bedrijfsassistent", stap 5 ("Eerste test: een garantie die Sam nooit geeft"), met de werkplek van Sam (`src/content/workplaces/sam-assistent.ts`). Het storyboard uit 11 is aangepast aan wat deze les al vertelt: geen monteur op zaterdag, maar de testvraag van de les en de belofte die de assistent ten onrechte doet.

1. **De testvraag.** Mevr. Peters vraagt of de verbouwing volgende week kan beginnen. *(verschijnen)*
2. **Uit de kennis.** De assistent vindt de planning in zijn kennis; die regel wordt groen en reist naar het concept. Het antwoord staat bovenaan. *(schrijven, dragen, markeren)*
3. **Zonder bron.** De toezegging "Winkel blijft open" staat nergens in de kennis en wordt oker gemarkeerd; de regel Aangenomen laat zien waar het gat zat. *(schrijven, markeren)*
4. **De leerling beslist.** "Versturen" maakt de belofte rood ("Belofte zonder bron") met uitleg; "Eerst naar Sam" verplaatst het beeld naar Sam en het concept komt in zijn lijst "Te controleren". De leerling kan daarna ook de andere keuze bekijken. *(interactie, gevolg)*

De voorspelling vooraf, de interactieve voorbeeldkaart, "Dit neem je mee" en het werkstuk (de prompt) blijven zoals ze waren. *Geverifieerd (test "de werkplek van Sam: een keuze met gevolg").*

### Wat de engine erbij kreeg

| Uitbreiding | Waarvoor |
|---|---|
| Keuze met gevolg: `pick`-opties met eigen werkwoorden (`do`), een oordeel met toon (`ok`, `warn`, `error`) en eventueel een ander bureau (`focus`) | Een handeling kiezen, niet alleen een bureau; opnieuw kiezen speelt het andere gevolg |
| Markering als niveau (1 in orde, 2 let op, 3 fout) | Een regel kan van let op naar fout gaan; de notitie die nu geldt staat boven het scherm |
| Bureau zonder persoon (`figure: "none"`) | Een programma, zoals de assistent |
| Breedte van het linker document (`split`) | Een smalle kennislijst naast een breed concept |
| Een moment met een opdracht gaat niet vanzelf verder | Na kiezen of aanvinken lees je eerst het oordeel |
| Camera tussen bureaus | Van bureau naar bureau glijdt het beeld in 0,7 s (kubisch in en uit); vanuit het overzicht zoomt het in vanaf de hele werkplek; het overzicht vaagt in. Het werk van het nieuwe bureau begint pas als de camera stilstaat. Bij minder beweging staat het beeld meteen goed. |
| Ruimte voor de voorspelkaart naast de werkplek | De kaart lag eerst over het beeld |

## Nog niet gedaan

1. **De test met leerlingen** (15), nu met twee echte lessen naast de oude versies (productie).
2. **Meer lessen** waar het werk zelf de les is (16, stap 4), na de test.
