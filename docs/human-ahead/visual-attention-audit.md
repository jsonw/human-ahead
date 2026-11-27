# Aandachtsaudit van de lesspeler (27 november 2026)

Bekeken als leerling in de echte speler (canvasweergave, 1440 × 900 en 390 px), op de lessen *Wat is GEO*, *AI zonder jargon* en *We bouwen een bedrijfsassistent*. Basis: de speler na de rondes "Canvas eerst" (zie `seo-geo-audit-implementation.md`).

## Aandachtszones nu

| # | Zone | Wanneer nodig | Bevinding |
|---|---|---|---|
| 1 | Website- of app-kop | navigeren | buiten de les; mag rustig blijven |
| 2 | Cursusboom (app) | oriëntatie, wisselen van les | inklapbaar; ingeklapt onduidelijk wat de rail is |
| 3 | Lesbalk met stappillen, focus, "Start gratis" | stap kiezen | goed; titel verkort; CTA concurreert in de les |
| 4 | Kijkwijzer linksboven (3 zinnen) | begin van een stap | **concurreert**: alle drie zinnen tegelijk, los van het moment |
| 5 | Zoom en volledig scherm | zelden | mag blijven, rustig |
| 6 | Objecten, dimmen, nummers | altijd | primaire focus; goed |
| 7 | Verbindingslabels | als de lijn iets betekent in deze stap | **ruis**: alle getekende labels blijven staan, ook van eerdere stappen |
| 8 | Overzichtskaartje | als iets buiten beeld valt | contextueel, goed |
| 9 | Status "Speelt / Stap klaar" en legenda-knop | zelden | status is dubbel met de afspeelknop |
| 10 | Afspeelbalk | pauze, opnieuw | goed; geen snelheid |
| 11 | Kaart met voorbeeld (rechts) | in elke stap met voorbeeld | goed; verbonden met lijntje |
| 12 | Paneel (titel, leerdoel, uitleg, keuze, "je leert", tips, sneltoetsen) | lezen | **te veel tegelijk**: leerdoel + "je leert" + tip + sneltoetsen |
| 13 | Objectkaart na klik (linksboven) | inspecteren | **zelfde plek als de kijkwijzer**, één regel inhoud, ver van het object |
| 14 | Voorspel-eerst | begin van stap | goed |

## Grootste bronnen van belasting

1. **Kijkwijzer los van het moment** (temporele nabijheid): drie zinnen tegelijk, terwijl de animatie ze één voor één laat gebeuren. De leerling leest vooruit of mist de beweging.
2. **Tekst op drie plekken** (split attention): kijkwijzer linksboven, kaart rechts, paneel uiterst rechts. Plus objectkaart linksboven.
3. **Oude verbindingslabels blijven staan** (coherentie): na vijf stappen staan er zes labels in beeld, waarvan één over de huidige stap gaat.
4. **Objectinspectie is mager** (één zin) en verschijnt niet bij het object (ruimtelijke nabijheid).
5. **Vormen lijken op elkaar**: in de vlakke weergave is elk object dezelfde afgeronde rechthoek met een ander icoon. Familie is alleen kleur en icoon.
6. **Geen tempo-keuze**: beweging en lezen concurreren; wie langzaam leest kan alleen pauzeren.
7. **Paneel herhaalt**: "Doel" bovenaan en "Je leert" onderaan in stap 1; sneltoetsen en tips altijd zichtbaar.

## Vereenvoudigde indeling (gebouwd)

- **Eén ondertitel bij het moment.** De kijkwijzer wordt een reeks *beats*: één zin tegelijk, naast het object waar het om gaat, op het moment dat het gebeurt. Klikbare puntjes laten de leerling terug- of vooruitbladeren; met minder beweging staan alle zinnen meteen in een lijst.
- **Labels alleen bij de huidige stap.** Een verbindingslabel is zichtbaar als die lijn in deze stap getekend, gereisd of gemarkeerd wordt; andere lijnen houden hun vorm, niet hun tekst.
- **Objectinspector bij het object**: kaart naast het aangeklikte object met soort, wat het is, wat het hier doet (per stap), een voorbeeld en de relaties. Esc sluit, focus gaat erheen en terug.
- **Familievormen**: documenten als papier met omgeslagen hoek, mensen met een rond hoofd, AI als module met poorten, apps als venster, governance als schild, data als cilinder, automatisering als pijlvorm. Zelfde lijn, materiaal en kleuren.
- **Tempo**: 0,75× / 1× / 1,25× in de afspeelbalk; de stap gaat nooit vanzelf door.
- **Paneel**: titel, leerdoel, één kernalinea; extra alinea's als "Meer uitleg"; keuze; één knop. "Je leert" alleen in de afronding; sneltoetsen en tips achter het vraagteken.
- **Status-chip weg** in de canvasweergave (de afspeelknop zegt het al; schermlezer krijgt de status nog).

## Behouden, verplaatsen, verbergen, samenvoegen

| Behouden | Verplaatsen | Contextueel | Samenvoegen |
|---|---|---|---|
| canvas, dimmen, nummers, kaart met lijntje, voorspel-eerst, lesbalk, afspeelbalk | kijkwijzer → ondertitel bij het object; objectkaart → naast het object | labels (huidige stap), overzicht (als iets buiten beeld valt), legenda, sneltoetsen, extra uitleg | "Doel" en "Je leert"; status in de afspeelknop |

## Acceptatiecriteria

- Per stap is er één primaire focus: het object met het actieve nummer; maximaal één ondertitel tegelijk in beeld.
- Geen verbindingslabel van een eerdere stap zichtbaar.
- Een object aanklikken toont een kaart naast dat object, met minstens soort en rol in deze stap; Esc sluit.
- Elke objectfamilie heeft een eigen silhouet in de vlakke weergave.
- Tempo instelbaar; stap gaat niet vanzelf door.
- Paneel toont in een gewone stap hooguit: titel, leerdoel, één alinea zichtbaar, keuze, knop.
- Bestaande tests, toegankelijkheid en de visuele basis van andere pagina's blijven groen (de lespagina's veranderen bewust).

Uitkomst en meting: zie `learning-player-rework.md` en `rework-validation.md`.
