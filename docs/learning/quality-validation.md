# Kwaliteitsvalidatie — normles RAG

Datum 2026-11-20. Les: `ai-klantcontact/ophalen-context-geven-antwoorden` (versie 2) met scène `rag-ophalen-context-antwoorden` (versie 1). Dit document legt vast hoe de normles is gevalideerd en wat de drempel is voor de volgende lessen.

## Wat is er gebouwd

| Onderdeel | Vóór | Na |
|---|---|---|
| Lestekst | 1.539 woorden (MDX incl. componenten), tekst-eerst; mechanisme uitgelegd in proza | 1.069 woorden; de scène draagt het mechanisme, de tekst houdt definitie, misser-tabel, voorbeeld, oefening, template, kennischeck, samenvatting |
| Visualisatie | Twee statische diagrammen (`<ConceptDiagram>`, `<WorkflowMap>`) | Scène van 10 stappen (probleem → idee → 3× techniek → 2× voorbeeld → techniek → check → samenvatting), 12 objecten, 13 verbindingen |
| Interactie | Geen | Drie keuzes (drie missers; met/zonder kennisbank; uitzondering ontwerpen) en een kennischeck met goed/fout-feedback; meetwaarden *bron* en *risico* per stap |
| Bronnen | Geen | Drie bronnen met controledatum op les én scène |
| Toegankelijkheid | n.v.t. | Tekstalternatief per stap, keuzes als knoppen met `aria-pressed`, feedback in `role=status`, reduced motion toont eindtoestand direct |

## Checks en uitkomsten

| Check | Methode | Uitkomst |
|---|---|---|
| Schema | zod-validatie bij laden (`defineScene`) | geldig |
| Overlap van objecten en labels | `scripts/scene-layout-check.ts` (schermruimte, alle acht scènes) | 0 problemen |
| Determinisme (zoeken == afspelen) en alle scènes | `tests/unit/engine.test.ts` | 17/17 geslaagd |
| Typecheck, lint, unit, build | `npm run verify` | geslaagd (lint met 0 waarschuwingen) |
| Alle stappen en alle keuzes spelen zonder fouten of achtergebleven deeltjes | `tests/e2e/demo.spec.ts` "every animated lesson…", nu afgeleid uit de content (elke les met `scene`) | geslaagd op desktop, tablet en mobiel |
| Reduced motion | `tests/e2e/demo.spec.ts` | eindtoestand direct, speler gepauzeerd |
| Ledenflows, publieke site, gratis les → registratie | `demo.spec.ts` + `public.spec.ts`, 3 viewports | 52 geslaagd, 3 overgeslagen (bewust: cursusboom alleen op brede schermen) |
| Leesbaarheid labels | gemeten in headless Chromium | 13 px labelhoogte op 1440 én 375 px breed (legibility-cap van de camera) |
| Kadrering | schermafbeeldingen per stap, desktop en mobiel | Op desktop past de hele keten in de samenvatting; op mobiel toont de camera een leesbare uitsnede rond het stapfocus, slepen en zoomen beschikbaar |
| Runtime-fouten | `pageerror` tijdens het doorlopen van alle stappen en keuzes | 0 |
| Toegankelijkheid (axe, serious/critical) | `tests/e2e/a11y.spec.ts`, nu ook op de RAG-les | 0 schendingen |

## Gevonden en opgelost tijdens validatie

1. **Kadrering:** de eerste lay-out (één lange diagonaal van twaalf objecten) paste niet binnen de legibility-cap op een stage van 750 px: stap 1 en de samenvatting sneden de uiteinden af. Opgelost door de keten te vouwen (invoerrij, kennisrij, uitvoerkolom); daarna 0 overlappingen en volledige keten in beeld.
2. **Bedieningsbalk over het onderste label:** bij stappen die op de medewerker eindigen kreeg de camera meer marge (padding 1,55).
3. **Leeg podium in een verborgen tabblad:** de eerste frame werd pas bij `requestAnimationFrame` getekend; in een verborgen tabblad komt die niet. De speler tekent nu de begintoestand direct bij opbouw (`SceneView.tsx`).
4. **Testdekking:** de e2e-test die alle geanimeerde lessen doorloopt had een vaste lijst van zeven; hij leest de lijst nu uit de content, zodat een nieuwe scène niet onbedoeld buiten de test valt.

## Drempel voor volgende lessen (definition of done per les)

- Scène valideert, `scene-layout-check` geeft 0, en de hele keten past in de samenvattingsstap op een stage van 750 px (bent layout als de keten langer is dan ~8 tegels).
- Minstens één keuze met een feitelijke consequentie in de scène en één kennischeck met goed/fout.
- Elke stap heeft een `alt`; reduced motion toont de eindtoestand.
- Tekst B1/B2: gemiddeld ≤ 18 woorden per zin, geen alinea's boven 110 woorden; wat de scène laat zien staat niet nog eens in proza.
- Productgebonden claims hebben een bron met controledatum op de les.
- `npm run verify` en de e2e-suites blijven groen; les-ID en voortgang ongewijzigd.

## Nog niet gevalideerd

- Leereffect bij echte deelnemers (begrip vóór/ná). De les zet daarvoor de kennischeck en de keuzes klaar; de meting (welke optie gekozen, bij welke stap afgehaakt) vraagt scène-events in de analytics, die bewust nog niet zijn toegevoegd omdat `/api/analytics` alleen page_view, cta_click en demo_started accepteert. Voorstel: `scene_step` en `scene_choice` met consent, in een volgende stap.
- Visuele regressiebaselines voor de lespagina zijn niet opnieuw gegenereerd; de bestaande baselines dekken de marketingpagina's.
