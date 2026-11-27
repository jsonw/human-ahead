# Lesspeler: rework (27 november 2026)

Uitgangspunt: `visual-attention-audit.md`. Alles hieronder is gebouwd en getest; de canvasweergave is de standaard voor scènelessen (`presentation: "canvas"`).

## Wat er veranderde

| Probleem (audit) | Gebouwd | Bestanden |
|---|---|---|
| Kijkwijzer los van het moment | **Beats**: één zin tegelijk, als ondertitel naast het object van die zin; puntjes linksboven om terug of vooruit te bladeren; "alle zinnen" klapt de lijst uit; met minder beweging staat de lijst er meteen | `CanvasStage.tsx` (BEAT = 1900 ms) |
| Objectkaart linksboven, één regel | **Objectinspector naast het object**: soort, wat het is (`about`), wat het in deze stap doet (`roles`), voorbeeld (`example`), samenhang (uit de verbindingen); Esc sluit; focus gaat naar de kaart | `CanvasStage.tsx`, `types.ts` |
| Oude verbindingslabels blijven staan | Labels alleen voor lijnen die in de huidige stap tekenen of reizen | `renderer.ts` (`labelLinks`), `SceneView.tsx` |
| Geen tempo | **Tempo 0,75× / 1× / 1,25×** in de afspeelbalk, zonder sprong (`Clock.setRate`) | `timeline.ts`, `SceneView.tsx` |
| Status dubbel | "Speelt / Stap klaar" alleen voor schermlezers in de canvasweergave | `SceneView.tsx` |
| Paneel herhaalt | Eén kernalinea zichtbaar, de rest onder "Meer uitleg" (bij meer dan 380 tekens); "Je leert" alleen bij de afronding; sneltoetsen niet meer vast in beeld | `ScenePlayer.tsx` |
| Vormen lijken op elkaar | Silhouet per familie (zie `visual-object-language.md`) | `shapes.ts`, `primitives.ts` |
| Rail onduidelijk | Ingeklapte cursusboom heet zichtbaar "Cursusinhoud" | `LessonLayout.tsx` |

## Wat bleef

Canvas, focus en dimmen, nummers, kaart met aanwijslijn, voorspel eerst, overzichtskaartje, onderblad op de telefoon, afronding in de flow, de engine en de tijdlijn.

## Referentieles

`ai-assistenten/we-bouwen-een-bedrijfsassistent` (versie 3) volgt de leerlus probleem → nulmeting → kennis → instructie → test → fout → regel → opnieuw testen → evaluatie. Elke stap laat de echte inhoud zien (`src/lab/assistant/AssistantExhibits.tsx`): het lege antwoord, de bestanden, de instructie in drie delen, de foute belofte, de regel die erbij komt, drie nieuwe tests en wat die niet bewijzen. Vaste diagramindeling: kennis links, assistent midden, concept rechts, instructie en kwaliteitslijst erboven, test eronder. Objecten hebben functionele ondertitels ("controleert ongewenste toezeggingen") en inspectorteksten per stap.
