# 16. Aanbevelingen voor de uitrol

Niets hiervan is gedaan; eerst de test in 15. Labels: **Aanbevolen** tenzij anders vermeld.

## Volgorde

1. **Valideren (2 tot 3 weken).** Test de referentiescène en de huidige les met 5 tot 6 leerlingen (protocol in 15). Beslis over de tekstvolgorde en de leesbaarheid van documenttekst.
2. **Generaliseren in de engine (na een positieve test).** Breng wat in `src/lab/terugkerend-werk` werkt naar de scène-engine, zonder de SVG-engine te vervangen:
   - nieuwe tijdlijnacties `carry`, `write`, `scan`, `mark` naast de bestaande (gap-analyse 06 en renderer-advies 09);
   - documentobjecten met echte inhoud (`Doc`, `Row`, waarde-chip) als gedeelde bouwstenen;
   - een werkplek-indeling (bureaus, scherm, stapel) als layoutvariant naast het diagram;
   - stap in de URL en deterministisch springen (bestaat deels).
3. **Twee lessen ombouwen** die er het meest van winnen: cursus 9 les 1 (deze scène, nu als echte les) en cursus 2 "We bouwen een bedrijfsassistent" (storyboard B in 11). Meet voltooiing en antwoorden op de controlevraag vóór en na.
4. **Daarna per cursus** de lessen waar echt werk gebeurt (overtypen, mailen, controleren, publiceren). Lessen over architectuur en stromen blijven diagram.
5. **3D alleen waar ruimte de les is** (embeddings, een netwerk van apparaten), met native Three.js zoals in `src/lab/EmbeddingSpace3D.tsx` (09).

## Wat niet verandert

De tijdlijn als zuivere functie, het zod-schema, de bewegingssemantiek, de layoutcontroles, de toegankelijkheid, "voorspel eerst", de oefeningen, het werkstuk, de bronnen, de voortgang in het LMS en de bestaande lessen tot ze bewust worden omgebouwd. *Geverifieerd (gap-analyse 06).*

## Risico's

- **Productietijd per les stijgt.** Een werkplek met documenten kost meer ontwerp dan een diagram. Beperk tot lessen waar het werk zelf de les is.
- **Tekst op objecten is kleiner dan kaarttekst.** Leesbaarheid testen op 1280 px en op een telefoon.
- **Telefoon.** Een werkplek met drie bureaus past niet; stapel de bureaus onder elkaar en laat de camera kaderen.
