# 12. Referentiescène: Drie terugkerende taken

De eerste complete scène in de nieuwe vorm. Op branch `design/visual-storytelling-2`; niet in productie en niet in de navigatie.

- Pagina: `/prototype/terugkerend-werk` (geen index in zoekmachines). Diepe link per stap: `#stap-1` tot en met `#stap-6`.
- Code: `src/lab/terugkerend-werk/scene.ts` (data, tijdlijn als zuivere functie) en `src/lab/terugkerend-werk/TerugkerendWerk.tsx` (weergave, bediening, tekstversie). Pagina: `src/app/(marketing)/prototype/terugkerend-werk/page.tsx`. Test: `tests/e2e/reference-scene.spec.ts`.
- Geen nieuwe afhankelijkheden. Alleen SVG, React en tokens.

## Hoe het werkt

- **Data:** zes stappen, elk met een doelregel en één tot drie momenten. Een moment heeft één zin tekst, een focus (bureau of de hele werkplek) en een paar bewegingen op benoemde parameters (bijv. `a.c3` voor het derde gegeven dat reist, `r.scan` voor de leesband). *Geverifieerd (code).*
- **Tijdlijn:** `evaluate(stap, moment, t)` geeft de parameters; alle eerdere momenten staan op hun eindwaarde. Daardoor is springen, terugbladeren en "Nog eens" exact en zonder resten. *Geverifieerd (test).*
- **Klok:** één `requestAnimationFrame`-lus die stopt zodra het moment klaar is (render alleen als er iets verandert). *Geverifieerd (code).*
- **Tekst:** één kaart, verankerd boven het actieve bureau, verschijnt na de beweging. Interactie (meten) zit in dezelfde kaart. Kiezen gebeurt met knoppen op de bureaus. *Geverifieerd.*
- **Telefoon:** de camera kadert het actieve bureau; de kaart staat onder het beeld. Bij meten en kiezen (stap 5 en 6) staan de drie taken onder elkaar als compacte rijen: persoon, taak, het bewijs uit de eerdere stappen (tikfout, verschil, herhaling) en na de meetweek de streepjes, de balk en de uren. Bij kiezen is elke rij zelf de knop. *Geverifieerd (test `telefoon: meten en kiezen als drie rijen onder elkaar`, screenshot).*
- **Toegankelijk alternatief:** knop "Tekstversie" toont de hele les als lopende tekst met de meetcijfers. De scène heeft per moment een `aria-label`; de kaart is een live-regio. *Geverifieerd.*

## Voor en na

| Voor (huidige les, 06) | Na (referentiescène) |
|---|---|
| ![Lesopening met tekst](img/ha-01-opening-les.jpg) | ![De werkplek](img/ref-1-werkplek.jpg) |
| ![Abstracte objecten, tekst in de kaart](img/ha-05-overdracht-proces.jpg) | ![Overtypen met tikfout](img/ref-2-overtypen.jpg) |
| ![Tool-first moment](img/ha-06-toolfirst-moment.jpg) | ![Vergelijken: regel vier wijkt af](img/ref-3-vergelijken.jpg) |
| ![Oefening indelen](img/ha-07-oefening-indelen.jpg) | ![Meten met uitleg per keuze](img/ref-5-meten-keuze.jpg) |
| ![Mobiel afgesneden](img/ha-08-mobiel-afgesneden.jpg) | ![Mobiel: camera kadert het bureau](img/ref-mobiel-vergelijken.jpg) ![Mobiel: kiezen in drie rijen](img/ref-mobiel-kiezen.jpg) |

Meer: ![Dezelfde vraag, vier keer](img/ref-4-beantwoorden.jpg) ![Een week meten](img/ref-6-meetweek.jpg) ![Kiezen met gevolg](img/ref-7-kiezen.jpg)

Schermopname van stap 2 (overtypen): `img/ref-overtypen.webm` (ca. 1,3 MB).

## Expertwalkthrough (eigen beoordeling, geen gebruikersonderzoek)

| Vraag | Antwoord in de scène |
|---|---|
| Waar ben ik? | Bij Van Dijk Installatie, op een werkplek met drie bureaus. Stapnummer en titel bovenaan. |
| Wat leer ik? | De doelregel per stap, bijv. "Meten vóór je automatiseert: aantal, tijd per keer en fouten." |
| Waar moet ik kijken? | Naar het bureau dat scherp is; de andere zijn gedimd. De tekst staat erboven. |
| Wat gebeurt er? | Je ziet het werk: gegevens reizen, regels worden gecontroleerd, vragen stapelen. |
| Waarom doet het ertoe? | Elke taak laat een gevolg zien: een tikfout, twee kranen te veel betaald, vier keer hetzelfde antwoord. |
| Wat moet ik doen? | Verder klikken in je eigen tempo; bij stap 5 kiezen wat je meet, bij stap 6 kiezen waar je begint. |
| Wat veranderde na mijn actie? | Uitleg per vinkje; de meetweek met streepjes en uren; het gekozen bureau licht op met uitleg. |
| Wat heb ik geleerd? | De slotzin: begin bij het werk, meet hoe vaak, hoe lang en wat er misgaat, dan pas kies je. |

Zwakke punten die ik zelf zie: de figuren zijn eenvoudig; stap 1 (de hele werkplek) is op een telefoon klein, maar dient alleen ter oriëntatie; de keuzeknoppen in stap 6 liggen over de stapels werk; de tekst over meten noemt geen bron (het is een advies, label **A**).

## Beperkingen

- Op 390 px is de hele werkplek in stap 1 klein (oriëntatie). Stap 5 en 6 gebruiken op een telefoon drie rijen onder elkaar. *Geverifieerd.*
- De scène is los gebouwd, niet in de bestaande scène-engine. Dat was bewust: eerst bewijzen, dan generaliseren (16). *Afgeleid.*
- Leereffect, leesbaarheid van de documenttekst en herkenning van de figuren: *Nog niet gevalideerd.*
