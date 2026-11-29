# Marketingbeeld via Higgsfield (29 november 2026)

Afgekeurd: de eerste set (3D-klei, Discover/Learn/Apply/Achieve). Die set was rasterbeeld met zachte schaduwen en gradiënten, had Engelse woorden, toonde verminkte tekst en hexcodes als tekst in beeld, en gebruikte losse metaforen (boog, trofee) die niets zeggen over wat we leren. Dat beeld kan niet per onderdeel met code bewegen.

## Model

- **Recraft V4.1 (Higgsfield), vectoruitvoer aan.** Dit levert SVG met losse vormen, die we met `motion` per object animeren.
- **Niet:** Soul, Seedream of GPT Image voor deze beelden (raster). Ook geen Kling of Veo: video kan code niet besturen.
- **Palet** in de kleurinstelling, niet in de prompttekst. Hexcodes in de prompt worden als tekst getekend.

  `#f3eadd` `#fcf8f1` `#1e1b17` `#eae2f6` `#f7e3c1` `#e0ecf8` `#e4f1d7` `#f8edc6` `#f6dde3` `#f4dfcf`

## Stijlblok (vast, voor elke prompt)

Zie de prompt in het gesprek van 29-11-2026. Kern:
- 2:1-dimetrisch;
- alleen blokken, cilinders en bollen;
- dunne inktrand;
- vlakke vlakken (boven licht, links midden, rechts donker);
- elk pigment met de betekenis uit handoff §4;
- geen tekst;
- elk object los, met ruimte ertussen.

## Levering

- Per beeld één SVG.
- Ook elk object apart als SVG: dat is een tweede generatie met hetzelfde object op een lege achtergrond.
- De bewegende hero's bouwen we in de eigen engine (`HeroScene`). Recraft levert daarvoor hooguit de stijlreferentie.
