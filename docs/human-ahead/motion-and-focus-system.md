# Beweging en focus (Attention Director)

Geen tweede animatiesysteem: alles stuurt de bestaande tijdlijn, klok en camera aan. De "director" is de combinatie van scènevelden en de canvascomponent.

| Begrip uit de opdracht | In de code |
|---|---|
| focusTarget | `focus` van de stap (tijdlijn-event `focus.on`) → camera kadert die objecten (`frameIds`, zoom tot 2,2×), de rest dimt (CSS `filter: opacity(.28)` op objecten, labels en lijnen buiten de focus) |
| focusRelation | de lijnen tussen twee focusobjecten blijven scherp; hun label is zichtbaar als ze in deze stap tekenen of reizen |
| annotation | kijkwijzerzin per beat, als ondertitel naast het object uit `marks[i]` |
| learningIntent | `goal` per stap (paneel, "Leerdoel") |
| holdUntil | de stap gaat nooit vanzelf door; de eindtoestand blijft staan. Binnen een stap wacht de klok bij elke zin tot die gelezen kan zijn (zie "Regie") |
| interactionRequirement | `predict` (eerst kiezen, dan het voorbeeld) en `choice` (kennisvraag) |
| replayableEvent | R (stap opnieuw), puntjes (zin opnieuw), "Speel opnieuw" in kaarten |
| cameraAction | alleen bij een andere focus; overzichtskaartje wisselt naar het hele model |

Tempo: `Clock.setRate` (1 / 0,75 / 0,5 / 1,25), zonder sprong, en onthouden in deze browser (`localStorage` "ha-tempo"). Minder beweging: eindtoestand meteen, alle zinnen tegelijk, geen beats. Tabblad verborgen: klok pauzeert (bestaand).

## Regie: beweging en tekst lopen samen (27 november 2026, na feedback "te snel" en "glitchende pop-ups")

Eerst wisselde de ondertitel elke 1,9 seconde op een eigen timer: los van de animatie, en pauzeren hield hem niet tegen. Nu stuurt de klok van de speler de zinnen (`SceneView` prop `beats`, schema uit `beatSchedule` in `CanvasStage`):

- **Leestijd per zin**: 900 ms + 300 ms per woord, tussen 2,2 en 6 seconden (bij tempo 1; tempo 0,5 verdubbelt).
- **Moment per zin**: de eerste gebeurtenis van het object van die zin, ná de vorige zin, opgeschoven naar een **rustpunt** (geen lijn of pakketje halverwege). De eerste zin telt pas vanaf het moment dat zijn object binnenkomt.
- **Wachten**: komt de klok bij het moment van de volgende zin terwijl de huidige nog niet gelezen kan zijn, dan blijft de tijd daar staan (`seek`), zonder te pauzeren. Een zin zonder moment volgt zodra de vorige gelezen is.
- **Pauze** (spatie of knop) zet ook de zinnen stil, ook na het einde van de beweging. De afspeelknop toont "klaar" pas na de laatste zin.
- **Zelf kiezen**: een puntje aanklikken neemt de regie over; de beweging loopt dan vrij.
- Basistempo van de gebouwde scènes iets rustiger: binnenkomen 620 ms, reizen 2,3 eenheden per seconde (tot 1,6 s per pakketje).

## Ondertitel en inspector zonder glitches

- De ondertitel verschijnt pas als zijn object er is (dekking > 0,35), niet bij een object dat nog moet binnenkomen.
- Per zin wordt één kant gekozen (rechts, links, onder, boven): de eerste die binnen het model valt en het minst van andere objecten bedekt. Daarna volgt hij het object met een zachte volgbeweging (camera, zoom) en springt hij niet meer van kant.
- Valt het object even weg (meting), dan blijft de ondertitel staan in plaats van naar een hoek te springen. Een zin zonder eigen nummer blijft bij het laatste object.
- Nummers verschijnen bij hun zin (`data-on` now/past/off) in plaats van op een vaste vertraging.
