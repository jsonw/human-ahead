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

## Aanvulling 2026-11-23 — visuele bibliotheek en lespagina op één scherm

Aanleiding: vergelijking met de referentie (designed-to-scale). Twee gebreken: de bouwstenen op het podium waren niet herkenbaar als wat ze voorstellen, en de lespagina vroeg om scrollen.

| Onderdeel | Vóór | Na |
|---|---|---|
| Bouwstenen | Vlakke blokjes met een glyph erop en de naam eronder; één vorm voor bijna alles | Vijf families met eigen silhouet (blok, cilinder, vellen, figuur, menigte), donkere omlijning, verloop, schaduw, icoon op het blok, naam in het blok of in een pil; zie [visual-library.md](visual-library.md) en de catalogus [visual-library.svg](visual-library.svg) |
| Verbindingen | Lijn van hart tot hart, zonder pijlpunt | Ingekort tot de rand, pijlpunt bij voltooiing, gestippeld voor de "verkeerde" route, route langs rasterassen beschikbaar |
| Deeltjes | Blauw/groen zonder uitleg | Vier tonen met vaste betekenis en legenda onder het podium |
| Lespagina (scène) | Kop, podium, verdieping, stappenbalk en afronden onder elkaar; scrollen nodig | Podium vult de hoogte, stappenbalk als tijdlijn eronder, kompas rechts scrolt zelfstandig; verdieping en afronden onder het scherm. Gemeten op 1440×900: stappenbalk eindigt op 856 px, podium 752×489; op 1280×720: 676 px, podium 592×352 |
| Cursusboom | Modules als tekstregels met teller | Genummerde, gekleurde mappen per module, lessen aan een boomlijn met icoon per lessoort, voortgang als knop onderaan |
| Zoekpalet | Platte lijst van 8 treffers | Gegroepeerd per cursus in cursuskleur, lesbeschrijving en duur/stappen per regel, telling in de voet |

Checks: typecheck en lint groen; 50 unittests (lay-outcontrole met de nieuwe maten, 0 overlappingen in acht scènes); frameprofiel tijdens afspelen p50 16,7 ms, p95 16,8 ms, 0 lange frames. Schaduwen zijn radiale verlopen in plaats van SVG-filters: een eerste versie met `feGaussianBlur` per object liet de e2e-suite onder drie parallelle browsers vastlopen (softwarerendering zonder GPU), met verlopen niet; 0 consolefouten op de lespagina na het verplaatsen van kop, verdieping en afronding naar servercomponenten.

E2e tegen de productiebuild (`next start`, poort 3211): demo-, publieke, responsive- en a11y-suites groen op desktop, tablet en mobiel, met twee uitzonderingen die niet uit dit werk komen. (1) "demo cannot reach admin and can be left" faalt alleen tegen de productiebuild over http: de verlaten-route wist de cookie correct (`Set-Cookie: ha-demo=; Max-Age=0; Secure; HttpOnly; SameSite=lax`, attributen nu gelijk aan het zetten), maar `/app` stuurt daarna niet door naar `/login`; op de dev-server slaagt dezelfde test. Te onderzoeken in de sessiecontrole van `proxy.ts` bij een productiebuild zonder https. (2) De eerste versie van de bouwstenen gebruikte `feGaussianBlur`; onder drie parallelle headless-browsers liep de pagina daarop vast. Vervangen door radiale verlopen; de test die alle scènes doorloopt kreeg een ruimere tijd (360 s) omdat hij meegroeit met het aantal scènes.

Bekend en open: een scène die hoog is gebouwd voor een podium van 3:2 (bijvoorbeeld `ai-assistent`, stap 8) past op een breed, laag podium niet volledig binnen de leesbaarheidsgrens; de camera toont dan een uitsnede en de lezer kan slepen. Oplossing per scène: breder en minder diep uitleggen, zoals bij de RAG-scène.


## Aanvulling 2026-11-23 (2) — Visual Laboratory: engine en leskader

Aanleiding: het bord "Human Ahead Visual System" (handoff). Het podium en de lespagina zijn opnieuw gebouwd naar dat bord; zie `docs/human-ahead/visual-lab-plan.md` voor wat per fase is gedaan.

| Onderdeel | Vóór | Na |
|---|---|---|
| Projectie | isometrisch 30°, tegel 64 px | dimetrisch 2:1 (az 45°, el 30°), 24 px per eenheid, vaste footprints |
| Bouwstenen | 21 soorten, zeshoekige prisma's met de naam ín het blok, verlopen en schaduw | 74 soorten uit box/cilinder/bol, materiaal-triplet, glyph op het vlak, naam in mono-kapitalen eronder met botsingscontrole; catalogus [visual-library.svg](visual-library.svg) |
| Verbindingen en deeltjes | lijnen van hart tot hart met pijlpunt; ronde deeltjes | op de vloer met groef; kubussen in de kleur van hun herkomst; legenda |
| Toestanden | statusstip | vloerring + badge; `waiting` dimt |
| Leskader | kop, podium, legenda, stappenbalk, kompas | bord 1h: kop met stappillen, boom 288, podium met zwevende bediening, paneel 360 met vaste voet |

Checks: typecheck en lint groen; 50 unittests (lay-outcontrole deelt de labelplaatsing met de renderer; 0 overlappingen in 8 scènes); §9-zoekopdrachten leeg behalve de Google-G; e2e en visuele basislijnen: zie de commit.
