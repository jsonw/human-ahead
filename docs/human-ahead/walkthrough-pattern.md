# Walkthrough: één leerhandeling tegelijk (27 november 2026)

Aanleiding: de audit op *Positionering en kanaal* na de werkplaats-ronde. De les was interactiever geworden, maar niet makkelijker te volgen. Tien aandachtszones tegelijk: cursusnavigatie, stappenbalk, kijkwijzer, diagram, lijnlabels, een zwarte zwevende ondertitel, overzichtskaartje, een grote oefenkaart, het paneel en de afspeelbalk. Geen duidelijke eerste plek om te kijken.

Besluit: **Human Ahead is een begeleide visuele leerervaring waarin je af en toe zelf iets doet, geen dashboard waarin je leert.** De engine blijft; de regie verandert.

## Het patroon

Eén podium, met per stap een modus. Geen losse interfaces naast elkaar.

| Modus | Wat het podium doet | Wat er níet is |
|---|---|---|
| Uitleggen / laten zien (standaard) | Het model speelt de stap; de kijkwijzer linksboven toont één zin tegelijk, het nummer staat bij het object. Een voorbeeldkaart mag naast het model liggen. | Geen zwevende ondertitel over het model. |
| Oefenen (`practice`) | Alleen de objecten van de oefening zijn scherp. Linksboven de opdracht en de voortgang. Onderin één vraag met bouwstenen. De gekozen steen schuift het object in; dat object draagt daarna de keuze. Eerst uitleg bij je keuze, dan verder. | Geen kaart, geen kijkwijzer, geen nummers, geen overzichtskaartje, geen legenda, geen lijnlabels. Het paneel toont alleen titel en leerdoel; de uitleg staat ingeklapt. |
| Resultaat en reflectie (einde van de oefening) | De onderdelen verbinden zich met het resultaatobject. De zin uit de eigen keuzes staat onderin, met feedback. Elk deel van de zin is aanklikbaar om te herzien. | |

De vijf vragen die de interface zelf moet beantwoorden:

1. **Wat leer ik nu?** De opdracht linksboven, het leerdoel in het paneel.
2. **Waar kijk ik?** Het object dat aan de beurt is, met een inktpil om het label; de rest gedimd.
3. **Wat doe ik?** Eén vraag, twee tot vier bouwstenen.
4. **Wat veranderde er?** De steen schuift het object in; de keuze staat als ondertitel onder het object.
5. **Wat heb ik geleerd?** De zin uit de eigen keuzes, met feedback (sterk, of welk deel zwak is).

## In de scène (data)

```ts
practice: {
  kind: "compose",
  task: "Bouw de positionering van Van Dijk",
  store: "ha-pos-kaart-v1",          // optioneel: keuzes bewaren voor een latere kaart
  parts: [
    { id: "wie", object: "klant", question: "Voor wie is Van Dijk er?", options: [
      { id: "overwegen", text: "Huiseigenaren die een warmtepomp overwegen", short: "warmtepomp-overwegers", tone: "ok", why: "…" },
      …
    ] },
    …
  ],
  result: { object: "positionering", template: "Voor {wie} zijn wij … met {wat}. Waarom dat telt: {waarom}.", strong: "…", weak: "…" },
}
```

- `object`: het object op het podium waar de keuze in schuift; `result.object`: waar alles samenkomt. Het schema controleert dat ze bestaan en dat de zin elke plek bevat.
- Verbindingen tussen onderdelen en resultaat horen in `connections` van de scène; de oefening tekent ze aan het eind.
- `tone` is een oordeel binnen de oefencasus, geen objectief oordeel over een strategie. De leerling ziet:

  | `tone` | Label | Betekenis |
  |---|---|---|
  | `ok` | Goed onderbouwd | Past bij de gegevens van deze oefencasus |
  | `warn` | Let op | Kan werken, maar vraagt extra onderbouwing |
  | `weak` | Nog te algemeen | Geeft te weinig richting voor deze opdracht |

- `why` zegt altijd wat de keuze **doet** (het effect), niet alleen dat hij goed of zwak is.
- `hint` (optioneel, per onderdeel): wat je bij deze vraag afweegt. `result.verify` (optioneel): wat een goede uitkomst nog niet bewijst ("Wat moet je nog controleren?").

Code: `components/learn/PracticeCompose.tsx` (opdracht, dock, resultaat), `CanvasStage.tsx` (modus: focus, dimmen, geen kaart of nummers, eigen tijdlijn bij het resultaat, ruimte onderin voor de camera), `engine/SceneView.tsx` (`reserveBottom`, `subOverride`, `quiet`), `engine/renderer.ts` (keuze als ondertitel, lijnlabels uit).

## Overgang tussen de modi

De leerling mag niet ongemerkt van kijken naar doen gaan. De uitleg zegt "Kijk mee"; de oefening zegt "Oefening · Nu doe jij het" (met een eigen kleur), en de vraag staat er met "Oefening · 1 van 3" boven. Onder de bouwstenen: "Na je keuze zie je wat die keuze doet."

## Reflectie

Het resultaat is meer dan de keuzes op een rij: "Jouw positionering" (de zin uit de eigen keuzes), "Wat maakt dit sterk?" (of, met een zwakke keuze, "Wat is nog te algemeen?" met de uitleg per zwak deel), en "Wat moet je nog controleren?". Zo verbindt de oefening de keuzes met het leerdoel, en zegt ze dat een goede zin nog geen gevalideerde strategie is.

## Leerhandelingen, niet componenten

`compose` is de eerste leerhandeling. Niet elk leerdoel is "een zin samenstellen". Volgende kandidaten, pas na de gebruikerstest (`walkthrough-usability-test.md`):

| Leerhandeling | Vorm | Voorbeeld |
|---|---|---|
| Samenstellen | `compose` | positionering uit drie keuzes (gebouwd) |
| Vergelijken | `compare` | concurrententest: welke zin kan een ander ook zeggen |
| Fout ontdekken | `diagnose` | waar in deze workflow gaat het mis |
| Kiezen en onderbouwen | `decide` | welk kanaal, en waarom |
| Ordenen | `sequence` | de stappen van een proces |
| Een systeem veranderen | `configure` | wat gebeurt er als de assistent geen kennisbank heeft |
| Beoordelen | `evaluate` | voldoet dit antwoord aan de kwaliteitslijst |

Ze delen hetzelfde podium, dezelfde regie (één vraag, het object dat aan de beurt is, de rest gedimd), dezelfde bouwstenen en dezelfde feedbackregels (label + effect). Eerst de leerhandeling standaardiseren, dan pas de component.

## Haperen opgelost (27 november 2026)

- De camera bewoog bij het openen van een stap met een kaart of oefening twee keer: eerst zonder ruimte voor de kaart, en na een meting nog eens. Nu volgt de ruimte uit dezelfde maat als de kaart (min(26rem, 40%)) en de oefening (vast), dus kadert de camera in één beweging. Gemeten in een browser zonder vertraging: één bewegingssegment per stap.
- De vliegende bouwsteen speelde zijn eigen in-animatie opnieuw af tijdens de vlucht en flitste; de kopie heeft nu geen eigen animatie meer.

## Ook veranderd, voor alle lessen

- **Geen zwarte zwevende ondertitel meer.** De zin van nu staat in de kijkwijzer linksboven, onder de puntjes. Het nummer bij het object wijst aan waar hij over gaat. Zo bedekt geen tekst meer het model.

## Bewust nog niet

- **Uitrol naar andere lessen.** Dit is de referentie. Eerst testen met echte gebruikers: kiezen ze zonder uitleg, lezen ze de feedback, herzien ze een zwakke keuze?
- **De andere stappen van deze les als walkthrough.** Stap 4 tot en met 7 hebben nog een kaart naast het model. Als de oefenstap werkt, volgen *toetsen* (concurrententest) en *controleren* (waarmaken) als oefenvormen in hetzelfde patroon.
- **Cursusnavigatie automatisch inklappen tijdens het oefenen.** De focusknop doet dat al; automatisch inklappen zou de lezer verrassen.

## Acceptatie (uit de audit) en stand

| Criterium | Stand |
|---|---|
| Eén primaire taak tegelijk | Oefenstap: één vraag; paneel compact |
| Niet heen en weer tussen diagram, kaart en paneel | Keuze en gevolg op hetzelfde podium |
| Geen zwarte ondertitel over het podium | Weg, in alle lessen |
| Oefening visueel geïntegreerd | Bouwstenen met plint zoals de objecten; keuze schuift het object in |
| Begrijpen vóór verder | Uitleg per keuze; "Volgend onderdeel" pas na de uitleg |
| Zichtbare, betekenisvolle feedback | Kleur en icoon per keuze, ondertitel op het object, verbindingen bij het resultaat |
| Zin uit eigen keuzes | Ja; elk deel aanklikbaar om te herzien |
| Rustig, leesbaar, toegankelijk | Toetsenbord en focus per overgang; minder beweging respecteert de voorkeur |
| Herbruikbaar | `practice` in het scèneschema, geen code per les |

## Tekst over tekst opgelost (27 november 2026, na screenshot stap 6)

- Een lijnlabel ("wat anders") stond over de ondertitel van Positionering. Lijnlabels houden nu rekening met objecten en objectlabels: ze schuiven naar een ander stuk van de lijn, en verdwijnen als er nergens ruimte is.
- In deze les lopen de schuine verbindingen naar Positionering recht (een ster), zodat geen twee gestippelde lijnen over hetzelfde stuk lopen. Een verbinding kan daarvoor `shape: "straight"` krijgen in de scène.
- Het label van de lijn Werkwijze → Positionering is "voorwaarden": daar gaat hij over in stap 6.
- Het overzichtskaartje lag op een smal podium over objecten; het is nu een knop "Hele model" naast "Legenda", in dezelfde rij.
- Meer ruimte bovenin het model voor de kijkwijzer van twee regels.

## Knipperende lijnen opgelost (27 november 2026, "glitched nog steeds heel snel")

Oorzaak in de engine, niet in de les: in de diagramweergave ontweek elke lijn de lijnen van het **vorige** frame. Twee lijnen die elkaar ontweken, wisselden zo elk frame van route (bij 60 beelden per seconde: knipperen), en hun labels sprongen mee. Nu worden de lijnen binnen hetzelfde frame in een vaste volgorde gelegd; elke lijn ontwijkt de lijnen die al liggen. Daarnaast respecteert de diagramweergave nu `shape: "straight"` (de ster rond Positionering werd eerst alsnog als route getekend). Gemeten: 0 wijzigingen op een stilstaande stap; `tests/e2e/example-cards.spec.ts` bewaakt dit.

## Leesvolgorde en de tweede leerhandeling: vergelijken (28 november 2026)

Audit op stap 4 (5,5/10): de oefening, de uitleg en het model stonden los van elkaar; de gebruiker moest zelf de volgorde bepalen (kaart in het midden, uitleg rechts, model links). Principe dat nu voor elke oefenstap geldt:

**Eerst begrijpen wat ik ga doen → dan een keuze maken → dan het resultaat zien → dan de betekenis begrijpen.**

Stap 4 is daarom een oefening `compare` geworden (geen kaart meer naast het model):

1. **Opdracht en instructie op het podium**: "Kan een concurrent dezelfde belofte doen?" met "Kies een uitspraak en vergelijk die met wat drie andere installateurs op hun eigen site beloven."
2. **Keuze**: drie uitspraken als bouwstenen. De gekozen uitspraak schuift in Positionering.
3. **Resultaat**: per concurrent (met hun sitebelofte) of die hetzelfde kan zeggen; op het podium verbindt Concurrenten met Positionering en lichten ze op (waarschuwing als iemand het ook kan zeggen).
4. **Betekenis**: "Wat leer je hieruit?", met label en effect.
5. **Vervolgvraag** (van indruk naar onderbouwing): "Een homepage is een eerste indruk. Wat controleer je nu?" (dienstenpagina en voorwaarden, reviews, of uitstraling). Vervangt het vaste rijtje "Zo onderzoek je het".
6. **Conclusie**: wat je toetste, wat je nu controleert, "Wat maakt dit sterk?" en "Wat moet je nog controleren?".

Het paneel rechts toont tijdens een oefening alleen **insights** ("Het inzicht", "Let op"; `StepDef.insights`) en "Meer uitleg" ingeklapt. De opdracht wordt daar niet herhaald.

Code: `PracticeCompare.tsx`; gedeelde stukken (kop, bouwsteen, feedback met label, vlucht naar het object, metingen) in `practice-ui.tsx`. Het podium krijgt per oefening dezelfde vorm van opdracht: welk object aan de beurt is, welke keuzes als ondertitel, welke lijnen tekenen en wat oplicht (`PracticeState`).

## Review iteratie 4: vervangen, nuanceren, laptop (28 november 2026)

- **Vervangen, niet stapelen.** De vergelijking heeft vier aandachtstoestanden met namen in de kop: Kies, Vergelijk, Controleer, Conclusie. Elke fase vervangt de vorige; "Wat leer je hieruit?" is een eigen moment na de vergelijking. Wat je al verwerkte, staat nog als één regel bovenaan ("Jouw uitspraak … · Bij deze 3 homepages …"), zodat je niet terug hoeft te kijken.
- **Niet verder dan de bron.** Per concurrent alleen wat de homepage zegt: *zelfde bewoording*, *vergelijkbare claim* of *niet op de homepage* (`seen` in plaats van "kan dit ook zeggen"). Bij geen overlap: "Bij deze 3 homepages komt deze belofte niet terug. Dat betekent nog niet dat Van Dijk uniek is: een homepage is maar één bron." Geen groen vinkje op Concurrenten (dat zou "goed" suggereren); alleen een waarschuwing als een homepage hetzelfde belooft.
- **"Goed onderbouwd" alleen bij gecontroleerd bewijs.** Labels: een keuze in een casus "Past bij deze casus"; een concrete uitspraak "Concreet en toetsbaar" (of "Te algemeen om te onderscheiden"); een controle "Levert bewijs op" (of "Levert geen bewijs op"). De conclusie heet "Wat weet je nu?" en "Wat weet je nog niet?".
- **B1-kern** in het paneel ("Het inzicht"): *Een goede positionering helpt klanten begrijpen waarom ze voor jou kiezen. Onderzoek of andere bedrijven dezelfde belofte doen. En controleer of jij je belofte echt kunt waarmaken.*
- **1280 × 720 als kwaliteitsgrens.** Op een lage laptop (tot 820 px hoog) ligt de oefening rechts over de volle hoogte in plaats van onderin; de camera houdt die ruimte vrij en kadert opnieuw als het venster de grens passeert. De bouwstenen schikken zich naar de breedte van de oefening (container queries). Een test bewaakt dat het model op 1280 × 720 naast de oefening blijft en minstens 56 px breed is.

## Stap 5 tot en met 7: de derde leerhandeling, indelen (28 november 2026)

De rest van de toets (stap 5 klantwoorden, stap 6 waarmaken, stap 7 kanaal) volgt hetzelfde patroon met de oefenvorm `classify`: één uitspraak of situatie tegelijk indelen, uitleg na elke keuze, dan het patroon als eigen moment, dan één keuze die eruit volgt, dan de conclusie ("Wat weet je nu? / Wat weet je nog niet?").

| Stap | Indelen | Patroon | Keuze |
|---|---|---|---|
| 5 Klantwoorden | vier uitspraken van klanten: weten wat het kost, planning en einddatum, vakmanschap | zekerheid vooraf komt drie van de vier keer terug | de kern van de positionering ("Komt uit klantwoorden") |
| 6 Waarmaken | vier risico's aan de afspraak die ze opvangt (opname, voorraad, meerwerk, reserve) | vier risico's, vier afspraken | wat er op de site komt: de belofte mét voorwaarden ("Waar te maken") |
| 7 Kanaal | vier momenten aan de plek waar de klant is (zoeken, de buurman, Instagram) | twee via zoeken, één via de buurman; Instagram niet met dit probleem | het hoofdkanaal ("Volgt uit de klant") |

- Een categorie kan bij een object horen (stap 7: Zoeken, Referentiekaart): kies je hem, dan schuift de keuze daarheen, licht het object op en verbindt het zich met de website. Alleen de nieuwe lijn tekent zich; eerdere lijnen staan er al (`PracticeState.animate`).
- De oude kaarten (klantwoorden, waarmaken, kanaal) zijn vervallen; de slotkaart in stap 10 blijft.
- De hele toets van de les (stap 3 tot en met 7) is nu één soort ervaring: opdracht op het podium, één vraag tegelijk, paneel met alleen inzicht en aandachtspunt.
