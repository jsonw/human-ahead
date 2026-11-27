# Beweging en focus (Attention Director)

Geen tweede animatiesysteem: alles stuurt de bestaande tijdlijn, klok en camera aan. De "director" is de combinatie van scènevelden en de canvascomponent.

| Begrip uit de opdracht | In de code |
|---|---|
| focusTarget | `focus` van de stap (tijdlijn-event `focus.on`) → camera kadert die objecten (`frameIds`, zoom tot 2,2×), de rest dimt (CSS `filter: opacity(.28)` op objecten, labels en lijnen buiten de focus) |
| focusRelation | de lijnen tussen twee focusobjecten blijven scherp; hun label is zichtbaar als ze in deze stap tekenen of reizen |
| annotation | kijkwijzerzin per beat, als ondertitel naast het object uit `marks[i]` |
| learningIntent | `goal` per stap (paneel, "Leerdoel") |
| holdUntil | de stap gaat nooit vanzelf door; de eindtoestand blijft staan; beats lopen door tot de laatste zin en blijven dan staan |
| interactionRequirement | `predict` (eerst kiezen, dan het voorbeeld) en `choice` (kennisvraag) |
| replayableEvent | R (stap opnieuw), puntjes (zin opnieuw), "Speel opnieuw" in kaarten |
| cameraAction | alleen bij een andere focus; overzichtskaartje wisselt naar het hele model |

Tempo: `Clock.setRate` (0,75 / 1 / 1,25), zonder sprong. Minder beweging: eindtoestand meteen, alle zinnen tegelijk, geen beats. Tabblad verborgen: klok pauzeert (bestaand). Snel wisselen van stap: timers per stap worden opgeruimd (sleutel `stap:variant`).
