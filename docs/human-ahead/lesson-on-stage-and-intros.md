# De les op het podium, cursusintroductie en producttour (28 november 2026)

Aanleiding: review "nieuwe informatiehiërarchie en cursusintroductie". Het rechterpaneel vervulde vijf functies tegelijk (oriëntatie, introductie, lesinhoud, instructie, navigatie) en vertelde een tweede verhaal naast het model. En een beginner kwam meteen in een les terecht, zonder te weten waarom de cursus er is of hoe het podium werkt.

## Fase A: de les op het podium (walkthrough)

Eén vaste volgorde per uitlegstap: **onderwerp → demonstratie → inzicht → volgende handeling**.

| Wat | Waar | Wanneer |
|---|---|---|
| Stap en soort ("Stap 1 van 7 · Probleem") | kop van het podium | altijd |
| De vraag van de stap (titel) en wat je gaat zien (`lead`) | kop van het podium | bij aanvang |
| De zin van nu (kijkwijzer) en nummers bij objecten | onder de kop, klein | tijdens de beweging |
| Uitleg bij een object | inspector naast het object | als je erop klikt |
| Wat je meeneemt (`takeaway`), "Bekijk opnieuw", "Bekijk het voorbeeld", "Volgende stap" | onderin het podium | pas als de stap uitgespeeld is |
| Voorbeeldkaart | op het podium, rechts | op verzoek, na het inzicht |
| Uitgebreide uitleg, leerdoel, definities, bronnen | paneel "Verdieping" | als je het opent (standaard dicht) |
| Keuzevraag (controle) en afronding | paneel | opent vanzelf bij die stappen |

- Scèneveld `walkthrough: true`; per stap `lead` en `takeaway` (anders: leerdoel en de takeaway van het voorbeeld).
- Het paneel onthoudt per browser of je de verdieping open wilt (`ha-walk-panel`).
- De vaste tip "klik op een blok" is weg; dat leert de producttour, één keer.
- Telefoon: dezelfde volgorde in één kolom (kop, model, bediening, inzicht, verdieping).
- Oefenstappen (stap 3 tot en met 7 van *Positionering en kanaal*) houden hun eigen opdracht op het podium; het paneel staat daar ook dicht.
- Inhoud genuanceerd: "Met AI maak je in een middag een maand aan content" is nu "Stel: …", en het resultaat van het accountantskantoor heet een voorbeeld, zonder verzonnen aantal.

**Referentielessen** (eerst valideren, dan uitrollen): *Positionering en kanaal* (AI Marketing; uitleg- én oefenstappen) en *Doel, doelgroep, onderwerp, vorm, verspreiding, conversie* (AI Content Engine; de les uit de screenshot).

## Fase B: cursusintroductie (`CourseIntroduction`)

Vier korte scènes in eigen tempo, vóór de eerste les: **Waarom · Wat leer je? · Hoe werkt het? · Wat levert het op?**

- **Waarom**: het probleem als kop, twee zinnen, en "Nu → Na deze cursus" als twee bouwstenen (`src/content/course-intros.ts`, per cursus).
- **Wat leer je?**: de eerste vier leerdoelen (`youLearn`) en voor wie.
- **Hoe werkt het?**: de modules als route naar het eindproject, getekend met dezelfde engine als de lessen (`courseRouteScene`), plus kijken, begrijpen, zelf doen.
- **Wat levert het op?**: de uitkomst, wat je bouwt, wat je oplevert, en "Start les 1".
- Route: `/app/courses/[cursus]/intro`. "Begin de eerste les" gaat de eerste keer via de introductie; overslaan kan altijd en telt als gezien (`ha-intro-[cursus]`). Op het cursusoverzicht staat altijd "Bekijk de introductie (1 minuut)". Geen voorwaarde voor de voortgang.

## Fase B: producttour (`ProductTour`)

Eén keer, in de eerste uitlegstap die iemand ziet (walkthrough-lessen). Geen rij tooltips, maar één echte handeling:

1. "Klik op [object] om te zien wat het is en wat het in deze stap doet." (naast het object)
2. "Zo zie je bij elk object wat het is … Sluit de uitleg met Esc of het kruisje."
3. "Onderin pauzeer je, speel je een stap opnieuw en kies je het tempo. Als de stap klaar is, zie je wat je meeneemt en ga je verder." → Begrepen.

Overslaan kan bij elke stap. Opnieuw bekijken via "Zo werkt Human Ahead" in de kop van het podium. Gezien: `ha-tour-v1`.

## Wat er technisch bij kwam

- `SceneView`: `onSettled(settled, step)` (pas als beweging én kijkwijzer klaar zijn, per stap) en `replayKey` ("Bekijk opnieuw" van buiten het podium).
- `?stap=N` opent een stap al op de server (voor testtools zonder JavaScript).
- Tests: walkthrough-uitlegstap, elke stap een kop of oefening, de tour (en dat hij daarna niet terugkomt), de introductie.

## Nog niet

- Uitrol van de walkthrough naar alle lessen: eerst de twee referentielessen testen met gebruikers (zie `walkthrough-usability-test.md`).
- `lead` en `takeaway` per stap voor de andere lessen schrijven (het mechanisme valt nu terug op leerdoel en voorbeeld).
- Een tour buiten de walkthrough-lessen, en een vaste plek voor "Zo werkt Human Ahead" in het accountmenu.

> **Vervolg (28-11-2026):** in de referentieles *Van tool-first naar probleem-first* vertelt het podium de hele les in leermomenten, in het tempo van de leerling; het paneel heet nu "Lees de volledige uitleg". Zie `visual-is-the-lesson.md`.
