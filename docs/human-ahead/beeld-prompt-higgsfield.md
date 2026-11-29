# Marketingbeeld (herzien 29 november 2026)

## Afgekeurd

Twee sets zijn afgekeurd:
- de 3D-kleiset (Discover/Learn/Apply/Achieve);
- de eerste vectorprompt: te veel stroomschema.

## Richting

Referenties: pendo.io en designerup.co. Daar is het meeste beeld **geen gegenereerd plaatje**. Het zijn:

1. **UI-vignetten in code.** Echte interfacekaarten (chat, tabel, melding, voortgang) op een gekleurd korrelvlak, met aanwijslabels die oppoppen. Alles beweegt met code.
2. **Echte mensen.** Designerup gebruikt portretten in tegels, met kaartjes en stippen eromheen die bewegen.
3. **Hier en daar een spot-illustratie.**

## Wie maakt wat

| Onderdeel | Gemaakt met | Waarom |
|---|---|---|
| UI-vignetten en korrelvlakken in onze pigmenten | code (React, `motion`, CSS-gradiënt en SVG-ruis) | per onderdeel te animeren, tokens, scherp, Nederlands |
| Portretten van ondernemers aan het werk | Higgsfield **Soul 2.0** (`soul_2`) | het model voor fotorealistische mensen |
| Uitsnede met transparante achtergrond | Higgsfield **Seedream 5.5**, background `transparent` | bewerkt een aangeleverd beeld en laat de rest ongemoeid |
| Spot-illustraties (blog, gidsen, lege staten) | Higgsfield **Recraft V4.1**, `model_type: vector` | echte SVG; vormen apart te animeren |

## Higgsfield-koppeling

De koppeling in Claude kan alleen lezen: modellen, tegoed en eerdere generaties. Genereren gebeurt in Higgsfield zelf. Daarna haalt Claude de resultaten op via de generatiegeschiedenis.

## Regels

- Geen tekst, merken of hexcodes in de prompt-tekst.
- Kleuren geef je op via de paletinstelling van Recraft:
  `#f3eadd #fcf8f1 #1e1b17 #eae2f6 #f7e3c1 #e0ecf8 #e4f1d7 #f8edc6 #f6dde3 #f4dfcf`

De volledige prompts staan in het gesprek van 29-11-2026.

## Gebouwd (29 november 2026)

Alle vignetten staan in `src/components/marketing/Vignettes.tsx`. Het korrelvlak is de utility `grain` in `globals.css`. Elk vignet beweegt alleen in beeld en staat stil bij minder beweging.

| Vignet | Waar | Wat je ziet |
|---|---|---|
| `StageVignette` | homepage, stap 1 "Kijk mee" | mini-les: het object van nu licht op, de vertelkaart wisselt |
| `PracticeVignette` | homepage, stap 2 "Doe het zelf" | het eigen bedrijf wordt getypt, AI toont drie taken, label "Op jouw bedrijf toegepast" |
| `ProjectVignette` | homepage, stap 3 "Hou het over" | drie eindprojectkaarten en een stempel "Eindproject klaar" |
| `AnswerVignette` | homepage, AI Visibility | AI-antwoord met bronvermelding "jouw website" |
| `TeamVignette` | /teams, hero | afronding per leerroute en een certificaat; geen minuten per les, conform de FAQ |
| `PhotoFloats` | homepage, "Voor wie" | zwevende kaartjes en stippen over de foto |

Hersteld: bij de randen-sweep (`df2ee7e`) was de rand over foto's in `PhotoSplit` een dekkende vulling geworden, waardoor de foto onzichtbaar was. Die rand is weer een ring.

Nog te doen: portretten maken in Higgsfield (Soul 2.0, daarna een uitsnede met Seedream 5.5) en die op de plek van de stockfoto's zetten.

## Hero-portretten gegenereerd (29 november 2026)

Gemaakt via de Higgsfield CLI (`~/.local/bin/higgsfield`, workspace Private). De koppeling in Claude kan alleen lezen; de CLI kan genereren.

- **Model:** `text2image_soul_v2`, 3:4, 2k.
- **Kosten:** 0,12 credit per portret; voor 12 portretten ongeveer 1,5 credit.
- **Gekozen:** 6 van de 12. Afgevallen: beelden met merklogo's of verminkte tekst.
- **Op de site:** /membership (webshop), /courses (installateur), /about (bakker) en /stories (kapper), via `HeroPortrait` in `Vignettes.tsx`.
- **Nog niet gebruikt:** boekhouder en marketeer.
- **Herkomst:** staat in `docs/image-licenses.md`. De ruwe uitvoer staat in `.higgsfield-out/` (genegeerd door git).
- **Limiet:** maximaal 8 taken tegelijk (plan Plus).
