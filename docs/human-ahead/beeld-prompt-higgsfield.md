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
