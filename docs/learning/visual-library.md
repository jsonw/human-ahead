# Visuele bibliotheek

De bouwstenen van het podium, als ontwerpsysteem. Code in `src/engine/visuals/` (vormen, iconen, definities) en `src/engine/primitives.ts` (welke soort welke vorm krijgt). Catalogus: [visual-library.svg](visual-library.svg), gegenereerd door `npx tsx scripts/visual-catalogue.ts`.

## Uitgangspunten

Ontleend aan de referentie (designed-to-scale) als visuele taal, niet als code: elk object leest zonder label al als wat het is, en alle objecten horen zichtbaar bij elkaar.

1. **Eén silhouet per familie.** Een *blok* (zeshoekig prisma) voor alles wat iets doet; een *cilinder* voor alles wat iets bewaart; een *stapel vellen* voor wat je leest of verstuurt; een *figuur* of *menigte* voor mensen.
2. **Eén lijnstijl.** Donkere omlijning (`--edge`, 1,8 px) op elke vorm, pijlen en pillen; licht van linksboven (top het lichtst, zijkant een slag dieper, rechterzijde iets donkerder); een zachte schaduw op de vloer; afgeronde hoeken (8 px).
3. **Kleur is pigment.** Zes pigmenten uit het ontwerpsysteem (`sky`, `peach`, `mint`, `lavender`, `lemon`, `rose`) als verloop op top en zijkant; elke soort heeft een standaardpigment, een scène mag per object afwijken. Het donkere thema volgt vanzelf via de tokens.
4. **Naam op de juiste plek.** In het blok (vet, twee regels als het moet) bij prisma's; in een pil met icoon onder cilinders, vellen, figuren en menigte. Een ondertitel (`sub`) staat in mono eronder.
5. **Iconen uit één hand.** Lijntekeningen op een 24-raster, lijndikte 1,9, ronde uiteinden, in `--fg`. Hetzelfde icoon op het blok, in de pil en in de legenda.

## Families en soorten

| Familie | Soorten | Naam | Verbinding hecht aan |
|---|---|---|---|
| Blok (prisma) | ai-model, agent, chat, api, app, website, workflow, trigger, decision, memory, result, security, server | in het blok | bovenvlak (boven de naam) |
| Cilinder | database, knowledge-base | pil eronder | halve hoogte |
| Vellen | document, email, spreadsheet | pil eronder | net boven het vel |
| Figuur | human, approval (met vinkje) | pil eronder | borsthoogte |
| Menigte | crowd | pil eronder | plateau |

## Verbindingen en deeltjes

- `shape`: `straight`, `arc` of `route` (langs de rasterassen, eerst x dan y, met ronde hoek). Paden worden ingekort tot aan de rand van beide silhouetten, zodat de pijlpunt zichtbaar is.
- `style: "dashed"` voor optionele of asynchrone verbindingen; `arrow: false` voor een verbinding zonder richting.
- Deeltjes (`travel`) in vier tonen met vaste betekenis en legenda onder het podium: **verzoek** (oranje), **antwoord** (groen), **gebeurtenis** (geel), **fout** (koraal). Tokens: `--pkt-request`, `--pkt-response`, `--pkt-event`, `--coral`.
- Status­stip rechtsboven een object: bezig (accent), ok (groen), let op (geel), fout (koraal), wachtend (grijs).

## Camera en lay-out

- Het kader past op breedte én hoogte (`CameraState.h`), met ruimte onder objecten voor pil en ondertitel, en onderaan voor de bedieningsbalk.
- Leesbaarheid gaat voor volledigheid: labels worden nooit kleiner dan 85 % (`Camera.setLegibility`). Past een kader dan niet, dan toont de camera een uitsnede en kan de lezer slepen en zoomen.
- `scripts/scene-layout-check.ts` rekent overlappingen in schermruimte uit met de werkelijke maten van deze bibliotheek; de unittest faalt bij overlap.

## Lespagina op één scherm

Podium, stappenbalk (tijdlijn met genummerde punten) en kompas vullen samen de hoogte van het scherm (`--shell-offset` uit de schil). Verdieping, notities en afronden staan eronder voor wie verder wil. De cursusboom links toont modules als genummerde, gekleurde mappen met lessen aan een boomlijn en een icoon per lessoort; het zoekpalet (⌘K) groepeert per cursus in dezelfde kleuren.
