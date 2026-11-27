# Lesspeler: rework (27 november 2026)

Uitgangspunt: `visual-attention-audit.md`. Alles hieronder is gebouwd en getest; de canvasweergave is de standaard voor scènelessen (`presentation: "canvas"`).

## Wat er veranderde

| Probleem (audit) | Gebouwd | Bestanden |
|---|---|---|
| Kijkwijzer los van het moment | **Beats**: één zin tegelijk, als ondertitel naast het object van die zin; puntjes linksboven om terug of vooruit te bladeren; "alle zinnen" klapt de lijst uit; met minder beweging staat de lijst er meteen | `CanvasStage.tsx`; sinds de tweede ronde gestuurd door de klok met leestijd per zin (zie motion-and-focus-system.md, "Regie") |
| Objectkaart linksboven, één regel | **Objectinspector naast het object**: soort, wat het is (`about`), wat het in deze stap doet (`roles`), voorbeeld (`example`), samenhang (uit de verbindingen); Esc sluit; focus gaat naar de kaart | `CanvasStage.tsx`, `types.ts` |
| Oude verbindingslabels blijven staan | Labels alleen voor lijnen die in de huidige stap tekenen of reizen | `renderer.ts` (`labelLinks`), `SceneView.tsx` |
| Geen tempo | **Tempo 1× / 0,75× / 0,5× / 1,25×** in de afspeelbalk, zonder sprong (`Clock.setRate`), onthouden per browser | `timeline.ts`, `SceneView.tsx` |
| Status dubbel | "Speelt / Stap klaar" alleen voor schermlezers in de canvasweergave | `SceneView.tsx` |
| Paneel herhaalt | Eén kernalinea zichtbaar, de rest onder "Meer uitleg" (bij meer dan 380 tekens); "Je leert" alleen bij de afronding; sneltoetsen niet meer vast in beeld | `ScenePlayer.tsx` |
| Vormen lijken op elkaar | Silhouet per familie (zie `visual-object-language.md`) | `shapes.ts`, `primitives.ts` |
| Rail onduidelijk | Ingeklapte cursusboom heet zichtbaar "Cursusinhoud" | `LessonLayout.tsx` |

## Wat bleef

Canvas, focus en dimmen, nummers, kaart met aanwijslijn, voorspel eerst, overzichtskaartje, onderblad op de telefoon, afronding in de flow, de engine en de tijdlijn.

## Referentieles

`ai-assistenten/we-bouwen-een-bedrijfsassistent` (versie 3) volgt de leerlus probleem → nulmeting → kennis → instructie → test → fout → regel → opnieuw testen → evaluatie. Elke stap laat de echte inhoud zien (`src/lab/assistant/AssistantExhibits.tsx`): het lege antwoord, de bestanden, de instructie in drie delen, de foute belofte, de regel die erbij komt, drie nieuwe tests en wat die niet bewijzen. Vaste diagramindeling: kennis links, assistent midden, concept rechts, instructie en kwaliteitslijst erboven, test eronder. Objecten hebben functionele ondertitels ("controleert ongewenste toezeggingen") en inspectorteksten per stap.

## Tweede ronde: voorbeeld bij elke stap (27 november 2026)

Na feedback ("sommige cursussen hebben geen voorbeeld tussen objecten en paneel", "animaties soms te snel", "zwarte pop-ups glitchen"):

- Elke stap van elke les heeft nu een voorbeeldkaart naast het model: een eigen kaart (`exhibit`) of een kaart als data (`example`, zie example-cards.md). De samenvatting toont "De les in één oogopslag".
- Elk object heeft een `about` voor de objectinspector.
- Regie van beweging en kijkwijzer via de klok, en rustige ondertitels: zie motion-and-focus-system.md.
