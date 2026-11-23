# Een scène schrijven

Een geanimeerde les is een bestand in `src/content/scenes/`, geregistreerd in `index.ts`, gekoppeld via `scene: "<id>"` op de les in `src/content/courses/`. Geen engine-code, alleen data. Dit document is de werkwijze; de acht bestaande scènes zijn de voorbeelden, één per visualisatiepatroon. De bouwstenen staan in [../learning/visual-library.md](../learning/visual-library.md).

## 1. Kies het patroon

| Patroon | Voorbeeldscène | Kenmerk |
|---|---|---|
| Stapsgewijze uitleg | `ai-assistent` | objecten komen laag voor laag binnen; één rode draad |
| Geanimeerd proces | `workflow-zes-blokken` | keten van links naar rechts; `travel` loopt de keten af |
| Systeemarchitectuur | `vijf-lagen-webapp` | lagen en hun verbindingen; één verzoek heen en terug |
| Interactieve vergelijking | `trucje-of-briefing` | dezelfde objecten, `choice` wisselt de variant |
| Interactieve simulatie | `klantcontact-zes-toepassingen` | `choice` bepaalt de uitkomst van een flow |
| Beslisboom | `prompt-naar-app` | `choice` licht een tak op; meetwaarde "besluit" |
| Praktische workflow | `stemprofiel-bouwen` | de bouwstappen van de les als scènestappen |

## 2. Bouw de scène in deze volgorde

1. **Objecten.** Hooguit tien. Kies per object een `kind` uit de bibliotheek (74 soorten in zeven families); de kleur komt uit de familie, niet uit de les. Het label is wat de lezer leest (in mono-kapitalen onder het object), `sub` is de toelichting die alleen bij een actieve toestand verschijnt. `at` is het middelpunt van de footprint, in eenheden; zet buren ongeveer 3,5–4,5 eenheden uit elkaar (footprints zijn 2–3 breed). Meer dan ~26 eenheden breed past op een laptop niet in één kader; gebruik dan `focus` per stap. Markeer wat bij het begin zichtbaar is met `visible: true`.
2. **Verbindingen.** Alleen wat in de les echt een stroom is. Ze liggen op de vloer: `route` loopt langs de rasterassen (eerst x, dan y), `straight` rechtstreeks; `style: "dashed"` voor een citaat of bron. Geen pijlpunten nodig: de deeltjes tonen de richting.
3. **Stappen.** Volg de opbouw van de les: probleem → idee → techniek → voorbeeld → check → samenvatting. Elke stap heeft `title`, `badge`, één tot twee alinea's `body`, een `alt` en `changes`.
4. **Tijdlijn per stap.** In milliseconden vanaf het begin van de stap. Vaste maten (bord 1c): binnenkomen 560, tussenruimte 90, verdwijnen 380, tekenen 420 + 22 per eenheid, verplaatsen 700, camera 900, toestand 260. Deeltjestoon = herkomst: `request` mens, `response` AI, `data`, `event`, `ok`, `error`. Volgorde binnen een stap: eerst `focus`, dan `enter`, dan `draw`, dan `travel`, dan `state`/`highlight`. Laat een object nooit reizen over een verbinding die nog niet getekend is.
5. **Keuze.** Hooguit één per stap, twee tot vier opties. Een keuze speelt vanuit de eindtoestand van de stap en verandert de scène niet blijvend. Bij een kennischeck: `correct: true/false` en een `note` die uitlegt waarom. Bij een simulatie of vergelijking: geen `correct`, wel `metrics`.
6. **Meetwaarden.** Eén of twee per scène, met vaste `id`'s zodat latere stappen de waarde overschrijven. Geen cijfers die niet in de les staan.
7. **Samenvatting.** De laatste stap kadert alles en laat één pakketje de hele route lopen. Dit is de stap waarop de leerdoelen afvinken.

## 3. Controleer

- `npx vitest run tests/unit/engine.test.ts` valideert het schema, de doelen en de eindtoestanden van alle scènes.
- `npx playwright test demo --grep "every animated lesson"` speelt elke stap en elke keuze af en controleert dat niets achterblijft.
- `npx tsx scripts/scene-layout-check.ts` rekent de labelplaatsing na zoals de renderer die doet; een label dat ook na uitwijken iets raakt, is een fout.
- Bekijk de scène op 390 px: de camera zoomt nooit verder uit dan 0,8× (labels ≥ 8,4 px); wat niet past, is sleepbaar.

## 4. Wat je niet doet

- Geen objecten die alleen decoratie zijn.
- Geen tekst in de scène die niet ook in `body` of `alt` staat.
- Geen stap zonder `alt`: het schema weigert hem.
- Geen tekst ín een object; de naam staat eronder.
- Geen kleur die geen betekenis heeft: `hue` alleen overschrijven waar kleur herkomst aangeeft.
- Geen nieuwe bouwsteen voor één les. Past het echt niet in de bibliotheek, voeg dan een soort toe in `src/engine/visuals/library.ts` (met glyph en footprint), genereer de catalogus opnieuw en documenteer hem, zodat elke volgende scène hem ook kan gebruiken.
