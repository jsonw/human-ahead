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
- `tone`: `ok` (sterk), `warn` (riskant), `weak` (zwak). Uitleg (`why`) zegt waarom, in één of twee zinnen.

Code: `components/learn/PracticeCompose.tsx` (opdracht, dock, resultaat), `CanvasStage.tsx` (modus: focus, dimmen, geen kaart of nummers, eigen tijdlijn bij het resultaat, ruimte onderin voor de camera), `engine/SceneView.tsx` (`reserveBottom`, `subOverride`, `quiet`), `engine/renderer.ts` (keuze als ondertitel, lijnlabels uit).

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
