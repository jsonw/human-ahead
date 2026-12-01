# 10. Bewegingsregie

Specificatie voor beweging in de nieuwe lesvorm. Gebaseerd op de metingen in Backcountry 101 (01) en de gap-analyse (06); de waarden zijn in de referentiescène gebruikt (`src/lab/terugkerend-werk/scene.ts`).

## Vijf soorten tijd, gescheiden

| Tijd | Wat | Wie bepaalt het | In de referentiescène |
|---|---|---|---|
| Oriëntatie | De leerling ziet waar hij is | vaste werkplek; geen beweging | stap 1: de werkplek verschijnt in 0,9 s en blijft staan |
| Animatie | Iets gebeurt | het moment | 0,5 tot 0,9 s per handeling, achter elkaar |
| Lezen | De tekst bij de actie | de leerling | de tekst verschijnt na de beweging en blijft staan |
| Begrip | Nadenken over wat je zag | de leerling | geen klok; "Verder" wanneer je wilt |
| Interactie | Kiezen, aanvinken | de leerling | de scène wacht; "Verder" blijft dicht tot de keuze er is |

## Werkwoorden

Een vaste set bewegingen, elk met één betekenis (aanvulling op `docs/human-ahead/motion-semantics.md`):

| Werkwoord | Betekenis | Uitvoering | Duur |
|---|---|---|---|
| verschijnen | iets komt erbij | 16 px omhoog en invagen | 0,6 tot 0,9 s |
| dragen (`carry`) | een gegeven gaat van A naar B | chip in een boog van bron naar doel | 0,76 s |
| schrijven (`write`) | een veld wordt gevuld | tekst onthult van links naar rechts met cursor | 0,52 s |
| lezen (`scan`) | een controle loopt | leesband regel voor regel over beide documenten | 0,8 s per regel |
| markeren (`mark`) | resultaat van een controle | vlak salie of rood, of een okerteken | 0,3 tot 0,6 s |
| stapelen | het komt steeds terug | volgende bericht schuift in de lijst | 0,45 s per bericht |
| tellen | meten | streepjes per keer, balk groeit mee | 1 s per dag |
| dimmen | dit is nu niet aan de beurt | dekking 0,28 tot 0,35 | 0,5 s |

## Regels

1. **Eén handeling tegelijk.** Gelijktijdig alleen als het één gebeurtenis is (de leesband over twee documenten). *Aanbevolen.*
2. **Geen camerabeweging op laptop.** De werkplek staat vast. Op een telefoon kadert de camera het actieve bureau, met een overgang van 0,7 s. *Aanbevolen.*
3. **Easing:** ease-in-out (kubisch) voor verplaatsingen; geen vering, geen stuiteren. *Aanbevolen.*
4. **Eindtoestand blijft staan.** Wat er gebeurd is, blijft zichtbaar tot het niet meer nodig is: de tikfout blijft gemarkeerd tot het einde. *Geverifieerd (referentiescène).*
5. **Omkeerbaar en herhaalbaar.** "Nog eens" speelt het moment opnieuw vanaf zijn begintoestand; terug naar een eerder moment geeft exact dat beeld. *Geverifieerd (test `reference-scene.spec.ts`).*
6. **Minder beweging:** elk moment staat meteen in zijn eindtoestand, de tekst direct in beeld. *Geverifieerd (test).*
7. **Leestijd** bij automatisch verder: ongeveer 200 woorden per minuut, minimaal 4 s (`readMs`). Standaard staat automatisch verder uit. *Aanbevolen.*

## Open vraag

Tekst tegelijk met de beweging (Backcountry) of erna (Human Ahead sinds 30-11)? Beide zijn te verdedigen. Test met de protocol in 15. *Nog niet gevalideerd.*
