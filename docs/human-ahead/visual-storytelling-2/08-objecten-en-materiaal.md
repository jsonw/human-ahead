# 08. Objecten en materiaal

Richting voor een rijkere, herkenbare objectbibliotheek, binnen de huidige merkstijl: warm papier als pagina, diepe inktlijnen, gedempt lavendel, blauw, salie en oker, rustige typografie. Alle kleuren uit tokens (`src/app/globals.css`).

## Uitgangspunt

De gap-analyse (06) laat zien dat onze objecten **symbolen** zijn (een gekleurd blok met een icoon en een label) en dat de echte inhoud in de kaarten staat. *Geverifieerd.* De nieuwe objecten zijn **voorwerpen met inhoud**: je leest op het object zelf wat er gebeurt. *Aanbevolen.*

## Families

| Familie | Objecten | Vorm | Animatietoestanden | Toegankelijke tekst |
|---|---|---|---|---|
| Mensen | medewerker, klant, leidinggevende | hoofd en schouders, inktlijn, pigment per rol | verschijnen, actief (scherp), wachten (gedimd) | naam en rol als tekst onder het bureau |
| Werkplekken | bureau, scherm met app-naam, stapel werk | werkblad als vaste lijn; scherm met inktrand | leeg, aan het werk | app-naam in het scherm |
| Documenten | mail, offerte, factuur, bestelling, inbox, antwoord | papier met titelbalk in een tint; regels met echte tekst | verschijnen, regel ok (salie), regel fout (rood), veld leeg, veld typend, veld gevuld | de tekst zelf; samenvatting in de tekstversie |
| Gegevens in beweging | waarde-chip (bijv. "3811 BA") | klein label met inktrand, tint van de bron | reist in een boog van bron naar doel | in de tekst van het moment |
| Controle | leesband, waarschuwing (oker), fout (rood), goed (salie) | rand of vlak, nooit alleen kleur: ook tekst of teken | verschijnt na de controle | "Besteld 10, gefactureerd 12" als tekst |
| Meten | streepjes per keer, balk voor tijd, labels met uren | inktstreepjes per vijf, balk in de tint van de persoon | telt op per dag | "2,5 uur · 1 verschil" |

## Regels

1. **Een object draagt zijn betekenis zelf.** Lees je het object, dan weet je wat het is, zonder legenda. *Aanbevolen.*
2. **Pigment met betekenis.** Tint per persoon of per bron; salie is goed, rood is fout, oker is let op. Altijd met tekst of teken erbij (WCAG 1.4.1). *Aanbevolen.*
3. **Eén lijndikte per laag**: 1,8 voor documenten en schermen, 1,4 tot 1,6 voor details. *Aanbevolen.*
4. **Herbruikbare geometrie.** `Doc`, `Row`, `Person`, `Pile` en de waarde-chip in `src/lab/terugkerend-werk/TerugkerendWerk.tsx` zijn de eerste versies; bij uitrol worden ze gedeelde bouwstenen naast `src/engine/visuals`. *Aanbevolen.*
5. **Geen 3D zonder reden.** Diepte alleen waar ruimte de les is (embeddings, een netwerk van apparaten). *Aanbevolen.*
6. **Geen versiering.** Geen schaduwen, verlopen of glans op objecten; geen zwevende blokken zonder plek. *Aanbevolen.*

## Wat we nog niet weten

- Of leerlingen de figuren als personen herkennen zonder gezicht. *Nog niet gevalideerd.*
- Of documenttekst van 11,5 tot 14 eenheden op een laptop leesbaar genoeg is (in de referentiescène ongeveer 10,5 tot 13 px). *Nog niet gevalideerd.*
