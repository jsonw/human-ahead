# Een scène schrijven

Een geanimeerde les is een bestand in `src/content/scenes/`, geregistreerd in `index.ts`, gekoppeld via `scene: "<id>"` op de les in `src/content/courses/`. Geen engine-code, alleen data. Dit document is de werkwijze; de zeven bestaande scènes zijn de voorbeelden, één per visualisatiepatroon.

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

1. **Objecten.** Hooguit tien. Kies per object een `kind` uit de twintig bouwstenen; het label is wat de lezer leest, `sub` is de toelichting. Zet de objecten op een raster van ongeveer 1,6 tegel uit elkaar; meer dan 4 tegels breed wordt op een laptop al klein. Markeer wat bij het begin zichtbaar is met `visible: true`.
2. **Verbindingen.** Alleen wat in de les echt een stroom is. `arc` voor een omweg of een boog naar een gedeeld object.
3. **Stappen.** Volg de opbouw van de les: probleem → idee → techniek → voorbeeld → check → samenvatting. Elke stap heeft `title`, `badge`, één tot twee alinea's `body`, een `alt` en `changes`.
4. **Tijdlijn per stap.** In milliseconden vanaf het begin van de stap. Vaste maten: binnenkomen 480, tekenen 400–440, reizen 500–800, camera 650–800. Volgorde binnen een stap: eerst `focus`, dan `enter`, dan `draw`, dan `travel`, dan `state`/`highlight`. Laat een object nooit reizen over een verbinding die nog niet getekend is.
5. **Keuze.** Hooguit één per stap, twee tot vier opties. Een keuze speelt vanuit de eindtoestand van de stap en verandert de scène niet blijvend. Bij een kennischeck: `correct: true/false` en een `note` die uitlegt waarom. Bij een simulatie of vergelijking: geen `correct`, wel `metrics`.
6. **Meetwaarden.** Eén of twee per scène, met vaste `id`'s zodat latere stappen de waarde overschrijven. Geen cijfers die niet in de les staan.
7. **Samenvatting.** De laatste stap kadert alles en laat één pakketje de hele route lopen. Dit is de stap waarop de leerdoelen afvinken.

## 3. Controleer

- `npx vitest run tests/unit/engine.test.ts` valideert het schema, de doelen en de eindtoestanden van alle scènes.
- `npx playwright test demo --grep "every animated lesson"` speelt elke stap en elke keuze af en controleert dat niets achterblijft.
- Bekijk de scène op 390 px: de camera houdt labels minstens 85% van hun grootte; wat niet past, is sleepbaar.

## 4. Wat je niet doet

- Geen objecten die alleen decoratie zijn.
- Geen tekst in de scène die niet ook in `body` of `alt` staat.
- Geen stap zonder `alt`: het schema weigert hem.
- Geen nieuwe bouwsteen voor één les. Past het echt niet in de twintig soorten, voeg dan een soort toe in `primitives.ts` met een eigen glyph en hoogte, zodat elke volgende scène hem ook kan gebruiken.
