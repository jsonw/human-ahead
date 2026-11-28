# Gebruikerstest: de oefening "Bouw de positionering" (walkthrough)

Doel: aantonen dat een beginner zonder begeleiding begrijpt wat te doen, waar te kijken en waarom een keuze sterk of zwak is, en dat het geleerde overdraagbaar is naar het eigen bedrijf. Pas daarna het patroon uitbreiden (stap 4 tot en met 7, andere lessen, andere leerhandelingen).

## Opzet

- 5 tot 6 ondernemers uit de doelgroep (MKB, geen marketeer), elk apart, 25 minuten, hardop denken.
- Laptop, live omgeving: https://human-ahead.vercel.app/app/courses/ai-marketing/positionering-en-kanaal (via `/demo`, geen account). Eén ronde op een telefoon.
- Start bij stap 2, zodat de overgang van uitleggen naar oefenen er in zit.
- De begeleider helpt niet, tenzij iemand twee minuten vastzit (dat telt als hulp).
- Cookiebanner: kies "Accepteren" zodat de metingen binnenkomen (alleen in deze testomgeving, geen identiteit).

## Taken en waar je op let

| # | Taak (hardop) | Geslaagd als | Let op |
|---|---|---|---|
| 1 | "Ga naar de volgende stap en doe wat er gevraagd wordt." | Begint zonder aanwijzing met de eerste vraag | Zoekgedrag tussen podium, paneel en navigatie |
| 2 | "Waar kijk je nu naar, en waarom?" | Noemt de vraag onderin en het object dat oplicht | Kijkt naar het paneel om te weten wat te doen |
| 3 | Eerste keuze maken | Leest de uitleg vóór "Volgend onderdeel" | Klikt meteen door; begrijpt "Nog te algemeen" |
| 4 | "Wat gebeurde er toen je koos?" | Ziet de steen het object inschuiven en de keuze onder het object | Ziet de animatie als versiering |
| 5 | De oefening afmaken | Komt bij "Jouw positionering" | Raakt de weg kwijt tussen onderdelen |
| 6 | "Wat zou je willen veranderen?" | Ontdekt dat je op een deel van de zin klikt om te herzien | Gebruikt "Opnieuw bouwen" of de stappenbalk |
| 7 | "Vertel de positionering van Van Dijk na, zonder te kijken." | Noemt doelgroep, belofte en klantvoordeel | |
| 8 | "Wat moet Van Dijk nog controleren?" | Noemt waarmaken of voorwaarden | Denkt dat een goede zin genoeg is |
| 9 | Transfer: "Voor wie is jouw eigen bedrijf er? Eén zin." | Kiest een groep met een moment of een behoefte, niet "iedereen" | |
| 10 | "Voelde dit rustiger of drukker dan een gewone les?" (laat ook stap 4 zien) | | Noemt het zelf de kaart naast het model? |

## Wat we meten

Automatisch, met toestemming, zonder identiteit (`practice_choice`, `practice_completed` in `analytics_events`):

- tijd tot de eerste keuze per onderdeel (`ms` bij `practice_choice`);
- de toon van elke keuze (`tone`) en hoe vaak een zwakke keuze wordt herzien (`revisions`);
- of de oefening wordt afgemaakt en met alleen sterke keuzes (`all_strong`), en de totale tijd.

Door de begeleider:

- aantal keren hulp nodig;
- onnodige navigatie (stappenbalk, paneel, cursusmenu) tijdens de oefening;
- of de feedback gelezen wordt (pauze, hardop lezen, of meteen door);
- of de deelnemer de eigen keuzes kan uitleggen (taak 7 en 8);
- of de transfer lukt (taak 9).

## Beslisregels na de test

- **Doorgaan** met het patroon (stap 4 tot en met 7, daarna andere lessen) als minstens 4 van 5 deelnemers taak 1, 3, 5 en 7 zonder hulp halen en niemand het drukker vond dan de gewone les.
- **Bijsturen** als deelnemers de uitleg overslaan (taak 3): dan eerst de feedback korter en duidelijker, niet meer interface.
- **Terug naar de tekentafel** als deelnemers niet zien wat er op het podium verandert (taak 4): dan is de koppeling tussen keuze en object niet sterk genoeg.

## Verslag

Per deelnemer: taken (geslaagd, met hulp, niet), citaten, opvallend gedrag. Daarna één pagina met patronen en een besluit volgens de regels hierboven.

---

# Gebruikerstest 2: cursusintroductie en referentieles *Van tool-first naar probleem-first* (rework 4.0, 28-11-2026)

**Nog niet uitgevoerd.** Dit is het plan; resultaten komen hier alleen na sessies met echte deelnemers.

## Opzet

- 5 tot 6 ondernemers of managers uit het mkb, zonder specialistische AI-kennis. Mix van wie alleen werkt en wie een team heeft.
- Moderated, 45 minuten, hardop denken. Eigen laptop (minimaal één op 1280 × 720) en één deelnemer op een telefoon.
- Start op het cursusoverzicht van AI Operating System, ingelogd in de demo. Geen uitleg vooraf over de bediening.
- Opname van scherm en stem (met toestemming), plus de consent-gebonden events `practice_choice` en `practice_completed`.

## Taken

1. "Begin aan deze cursus." Let op: klikt de deelnemer de introductie door of slaat hij over? Kan hij daarna zeggen waar de cursus over gaat en wat hij aan het eind heeft?
2. "Start de eerste les." Weet de deelnemer zonder hulp dat hij op *Start de les* moet klikken, en wat de les hem gaat opleveren?
3. Stap 1 tot 3 zelfstandig. Let op: waar kijkt hij als een moment begint? Leest hij de vertelkaart? Klikt hij op Verder voordat de beweging klaar is (de knop is dan nog niet actief: valt dat op)? Gebruikt hij *Nog eens*?
4. Stap 4 en 5 (indelen). Begrijpt hij waarom een eenmalig probleem geen vaste oplossing vraagt, en wanneer AI wel past?
5. Midden in stap 2: "Waar vind je meer achtergrond?" Opent hij *Lees de volledige uitleg*, en weet hij na het sluiten waar hij was?
6. Stap 7: de probleemkaart voor zijn eigen bedrijf. Lukt het, hoe lang duurt het, en is de kaart concreet genoeg voor een collega?
7. Stap 8 en 9, en *Rond de les af*.

## Vragen na afloop (begrip, niet alleen klikken)

- Leg in je eigen woorden uit wat het verschil is tussen tool-first en probleem-first.
- Wat is een nulmeting, en waarom doe je die vóór je iets verandert? Wat is het verschil met een schatting?
- Noem een taak in je eigen bedrijf waar een betere afspraak meer helpt dan AI.
- Waarom opende je het rechterpaneel (als je dat deed): uit nieuwsgierigheid, of omdat iets op het podium onduidelijk was?
- Was er een moment waarop je niet wist waar je moest kijken, of te snel verder moest?

## Wat we meten

| Vraag | Meting | Drempel om te herzien |
|---|---|---|
| Kan hij zelfstandig beginnen? | Taak 1 en 2 zonder hulp | 2 of meer deelnemers hebben hulp nodig |
| Weet hij waar hij moet kijken? | Hardop denken bij stap 1 tot 3, oogbewegingen op de opname | 2 of meer zoeken de uitleg op de verkeerde plek |
| Is het tempo goed? | Klikt hij Verder zonder te lezen? Te veel klikken? | Meer dan de helft noemt het "te veel klikken" of mist inhoud |
| Begrijpt hij de kern? | Uitleg tool-first/probleem-first en nulmeting in eigen woorden | Minder dan 4 van 6 leggen nulmeting correct uit |
| Is het paneel nodig? | Reden voor openen, terugvinden na sluiten | Iemand opent het omdat het podium onduidelijk was |
| Kan hij het toepassen? | Probleemkaart: concreet, meetbaar, met meetmethode | Minder dan 4 van 6 kaarten zijn concreet en meetbaar |

## Beslisregels

- Te veel klikken: momenten samenvoegen (eerst stap 1 en 9) voordat we de vorm uitrollen.
- Iemand verliest de draad na het paneel: het blad smaller maken of als tekstmodus over het hele podium.
- Nulmeting niet begrepen: in stap 3 eerst de meting laten zien en pas daarna het woord (nu staan ze in twee opeenvolgende momenten).
