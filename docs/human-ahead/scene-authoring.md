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

## 1b. Of: beschrijf de scène en laat de bouwer het werk doen

Sinds 24 november 2026 heeft elke module één scène (64 in totaal, 63 modules). De 56 nieuwe zijn geschreven met `buildScene()` uit `src/content/scenes/patterns.ts`, één bestand per cursus (`ai-assistenten.ts`, `seo-geo.ts`, …). Je beschrijft dan alleen de inhoud; plaatsing, verbindingen, tijdlijn, `alt` en `changes` volgen uit vaste regels:

```ts
export const mijnScene = buildScene({
  id: "mijn-scene",
  title: "Titel van de les",
  objective: "Eén zin: wat de lezer na afloop ziet.",   // de pil linksboven op het podium
  outcomes: ["…", "…"],
  objects: [{ id: "klant", kind: "customer", label: "Klant", sub: "belt" }, …],   // 4–7, in leesvolgorde
  perRow: 3,                                                                        // slangraster; standaard ≤4 → één rij
  steps: [
    { id: "probleem", title: "…", badge: "probleem", body: ["…"], show: ["klant"] },
    { id: "stroom", title: "…", badge: "techniek", body: ["…"], flow: [["klant", "bot", "request"]], state: { bot: "busy" } },
    { id: "check", title: "Controleer jezelf", badge: "check", body: ["…"], choice: { prompt: "…", options: [{ id: "a", label: "…", correct: true, note: "…" }, { id: "b", label: "…", correct: false, note: "…" }] } },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["…"], flow: "all" },
  ],
});
```

Per stap: `show` laat objecten binnenkomen (gestaffeld), `flow` tekent en laat pakketjes lopen (`[van, naar, toon]`; `"all"` laat alle verbindingen tegelijk lopen, behalve die naar of van objecten die de stap dimt of verbergt: zo dim je in de samenvatting een afgewezen route), `state` zet toestanden, `highlight`/`dim`/`hide` doen wat ze zeggen. De bouwer vergroot het raster (ook handmatige `at`-posities, in dezelfde verhouding) tot `layoutIssues()` nul geeft én `labelDrift()` nul geeft: in geen enkele stap staat een label, met de ondertitels die dan zichtbaar zijn, dichter bij een ander object dan bij zijn eigen object. Daarnaast moet elke stap op het laptoppodium passen (`stageOverflow`); lukt dat niet met de opstelling van de auteur, dan probeert de bouwer die iets samengedrukt en daarna het automatische raster met smallere rijen. Houd ondertitels rond de 30 tekens; langere labels maken de scène onnodig breed. Bekijk een scène die nog niet aan een les hangt op `/app/scene-preview/<id>` (alleen in ontwikkeling). Vaste vorm: vijf tot zeven stappen, precies één `check` met een keuze waarvan één optie `correct: true` is, en een `samenvatting` met `flow: "all"`. Alles in `body` komt uit de les zelf ("De kern", "Samengevat"); de scène voegt geen feiten toe.

Op een breed podium (≥ 600 px) kadert de camera altijd alles wat zichtbaar is, labels meegerekend; `focus` telt alleen op een smal scherm. Handmatige scènes (de acht uit de eerste lichting) blijven geldig; daarvoor geldt de volgorde hieronder.

**Normscène voor mensen en een beslissing: `kcc-agent-assist`** (`src/content/scenes/kcc-agent-assist.ts`, gekoppeld aan cursus 08 · *Antwoordsjablonen die meebewegen*; scène 7 op bord 1e). Acht objecten in de keten klant belt → telefoonlijn → live transcript → triage → kennisbank → agent-assist → KCC-medewerker → CRM, met `buildScene` en `perRow: 4`. De regels die de scène laat zien en die elke scène met een mens die beslist overneemt: de assistent (`assistant`) krijgt hooguit `ok` en is nooit de laatste schakel; de medewerker (`kcc-agent`) krijgt `highlight` en de toestand die de beslissing toont (`busy` zolang hij leest, `ok` zodra hij beslist); alleen de medewerker stuurt een `response` naar de klant, de assistent stuurt zijn concept naar de medewerker; de kennischeck laat de foute optie eindigen met de assistent in `error`, niet de klant. Gebruik dit bestand als vertrekpunt; de soorten uit de familie *Mensen & klantcontact* (`caller`, `customer`, `employee`, `kcc-agent`, `owner`) gaan vóór het generieke `user`.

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
