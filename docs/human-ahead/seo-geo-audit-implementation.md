# Implementatie van de SEO/GEO-kwaliteitsaudit

Les: **Wat is GEO en wat verandert er werkelijk?** (cursus SEO + GEO, module 1, gratis les).
Bron: `Human_Ahead_SEO_GEO_UX_Content_Audit.docx` (27 november 2026), volledig gelezen, inclusief alle zeven ingesloten beelden (figuur 1 = leerreis, figuur 2 = logisch model, figuur 3 hergebruikt figuur 1, figuur 4–7 = schermen stap 1–8, figuur 8 = afrondmodal).
Uitgevoerd: 27 november 2026, branch `design/visual-lab`.

Statussen: *Geverifieerd* = gebouwd en aangetoond met een test of browsercontrole. *Geïmplementeerd* = gebouwd en bekeken, nog zonder specifieke test. *Uitgesteld* = bewust niet gedaan, met reden.

## Wat er veranderd is, in het kort

- **Model in drie lagen**, als vereenvoudigd model gelabeld op het podium: klant en vraag → AI-zoekfunctie, zoekindex en passages → antwoord en eventueel bezoek. Twee rijen, links naar rechts, vaste posities per stap (`layout.grid`).
- **Getypeerde verbindingen met labels**: stroom met pakketje (vraag, zoekt, haalt op, context, schrijft, antwoord), *hoort bij* (geïndexeerd, er reist niets) en het nieuwe *mogelijk* (gestippeld met pijl, er reist niets: "klikt soms door").
- **Podiumkaarten**: elke stap toont het voorbeeld zelf onder het model (vraag en antwoord, zoekresultaten naast AI-antwoord, overlap SEO/GEO, trechter van bestaan tot gebruikt, passage naar antwoord, twee pagina's met markeringen, verbeterpagina, gecontroleerde simulatie van onzekerheid, meetladder, oefening, recap met checklist).
- **GEO Content Lab**: aanwijzen wat vaag is, verbeteringen kiezen (met twee foute opties), feedback per keuze met de grens, opnieuw proberen, afronding onthouden.
- **Tien leerstappen plus een afsluiting in de flow** (`ending: "inline"`): geen apart afrondvenster meer in deze les; vervolgactie bovenaan het paneel.
- **Paneel**: leerdoel per stap, korte uitleg, nuance in een uitklapblok "verdieping", keuze met uitleg pas na een keuze.
- **Feiten** herschreven en gecontroleerd tegen Google, Bing, OpenAI en het GEO-paper (zie bronnen).

## Bestanden

| Bestand | Wijziging |
|---|---|
| `src/engine/types.ts` | verbindingssoort `possible`; stapvelden `short`, `goal`, `guide`, `exhibit`, `more`; scènevelden `model`, `ending` |
| `src/engine/renderer.ts` | labels op verbindingen (midden van het langste stuk, met halo); vorm voor `possible`; legenda "mogelijk" |
| `src/engine/SceneView.tsx` | `dock`: bediening en toestand onder het diagram, camera meet alleen het diagramvlak |
| `src/engine/timeline.ts` | `frameFor` met instelbare marges (`inset`) |
| `src/content/scenes/patterns.ts` | labels, `possible` (geen pakketje, eigen alt-tekst), doorgeven van nieuwe velden en `grid` |
| `src/components/learn/ScenePlayer.tsx` | podiumkaart onder het model, eigen kijkwijzer, leerdoel, verdieping, afsluiting in de flow (`FinaleBody`), korte stapnamen |
| `src/components/learn/exhibits.tsx` | register van podiumkaarten (laden per les) |
| `src/lab/geo/parts.tsx`, `GeoExhibits.tsx`, `GeoContentLab.tsx` | de kaarten en de oefening |
| `src/content/scenes/lessons/seo-geo-a.ts` | de scène, opnieuw opgebouwd (versie 3) |
| `src/content/lessons/seo-geo-ai-search/wat-is-geo-en-wat-verandert-er-werkelijk.mdx` | verdiepingstekst gecorrigeerd |
| `src/content/courses/03-seo-geo-ai-search.ts` | bronnen met datum, samenvatting, 20 minuten |
| `src/app/(marketing)/courses/[slug]/preview/[lesson]/page.tsx` | oproep "Bewaar je voortgang en ga verder" |
| `src/app/app/page.tsx` | los gevonden: begroeting liep 's nachts op 390 px buiten beeld |
| `tests/e2e/geo-lesson.spec.ts`, `tests/unit/engine.test.ts`, `tests/e2e/public.spec.ts` | tests |

Bestaande voortgang blijft geldig: les-slug en scène-id zijn ongewijzigd. Andere scènes gebruiken de nieuwe velden niet en gedragen zich als voorheen (alle visuele basisbeelden ongewijzigd).

## Matrix

### Diagnose van het diagram (audit §2, §8.1)

| Bevinding | Was | Nu | Status | Bewijs |
|---|---|---|---|---|
| Klant → AI-assistent: vraag niet zichtbaar | lijn zonder inhoud | lijn "vraag" + vraagballon in de podiumkaart | Geverifieerd | e2e: kaart `geo-vraag` bevat de vraag |
| Bedrijf A → AI: "AI kent hele website" | site direct naar assistent | sites *hoort bij* index ("geïndexeerd"); index → passages → antwoord | Geverifieerd | unit: soorten `flow`, `dependency`, `possible` |
| SEO-fundament als datapakket | stroom met pakketje | SEO is geen object meer; vindbaarheid zit in de index en in "geïndexeerd" (voorwaarde, er reist niets) | Geverifieerd | unit: geen pakketje over voorwaarde of mogelijkheid |
| Hele aanwezigheid → klant | abstract blok | weggelaten uit het model; profiel en reviews komen terug in checklist en verdieping | Geïmplementeerd | — |
| AI → Eén antwoord als definitief | groen "ok" | antwoord "soms met bronvermelding", in stap 8 waarschuwing "controle nodig" | Geïmplementeerd | schermen na, stap 8 |
| Eén universeel bewegend blokje | alle lijnen gelijk | drie vormen + labels + legenda | Geverifieerd | unit: ≥ 7 gelabelde verbindingen |
| Kruisende lijnen, onduidelijke route | stap 6/8 | vast raster in twee rijen; layout-check 0 meldingen | Geverifieerd | `scene-layout-check`: 0 |

### Feiten (audit §3, opdracht §5)

| Bewering | Was | Nu | Status |
|---|---|---|---|
| GEO = gekozen en geciteerd worden | "als betrouwbare bron kiezen en citeren" | "gevonden, begrepen en gebruikt … en of je bedrijf daarin genoemd kan worden"; GEO kan niet dwingen | Geverifieerd (unit: verboden formuleringen) |
| SEO = bovenaan staan en klikken | "tien blauwe links … dat heette SEO" | crawlen, indexeren, begrijpen, nuttige inhoud, ervaring, hoe je resultaat eruitziet | Geïmplementeerd |
| AI geeft antwoorden in plaats van links | absoluut | antwoorden kunnen links bevatten en staan naast zoekresultaten (stap 2) | Geïmplementeerd |
| AI kent je hele site | impliciet | trechter: bestaat → bereikbaar → geïndexeerd → opgehaald → gebruikt (stap 4) | Geverifieerd (browser) |
| Bedrijf B wordt gekozen | "Bedrijf B wordt genoemd" | gesimuleerd, "bruikbaarder, geen garantie" (stap 6, keuze-uitleg) | Geverifieerd (unit) |
| Vermelding meer waard dan bezoek | leerdoel | vijf uitkomsten apart meten; "kan waarde hebben, maar dat is niet vanzelf zo" | Geverifieerd (unit) |
| Geen officieel GEO-algoritme | "geen officieel" | "geen openbaar, universeel" + per systeem anders | Geïmplementeerd |
| SEO is fundament | ja | "basis, geen tegenhanger", met Google-citaat over geen extra eisen | Geïmplementeerd |
| Betere content wordt gekozen | impliciet | "kan bruikbaarheid verhogen, geen citatie afdwingen" | Geïmplementeerd |

### Stappen (audit §4, §7)

| Audit | Nieuwe stap | Leerdoel | Podium | Status |
|---|---|---|---|---|
| 01 vraagballon + antwoord met drie bedrijven | 1 Klantvraag | waarom het ertoe doet | vraag, gesimuleerd antwoord, drie manieren van voorkomen | Geverifieerd |
| 02 zoekresultaten naast AI-antwoord | 2 Wat is GEO | definitie + grens | resultatenlijst naast antwoord, wel/niet | Geverifieerd |
| 03 geen zwart-wit | 3 SEO en GEO | overlap | drie kolommen, klikbaar; keuze | Geverifieerd (e2e keuze) |
| 05 hele aanwezigheid concreet | 4 Waar komt het vandaan | bestaan ≠ gebruikt | trechter met vijf fases | Geïmplementeerd |
| (figuur 2) | 5 Van bron naar antwoord | passage als context | passage → context → antwoord → bron, met waarschuwing | Geïmplementeerd |
| 06 echte vergelijking | 6 Twee bedrijven | claim vs feit | twee pagina's, markeringen, uitleg; keuze | Geverifieerd (e2e) |
| — | 7 Wat kun je doen | drie verbeteringen | zes verbeteringen op de pagina | Geïmplementeerd |
| 04 meer manieren van gevonden worden | 8 Geen garantie | onzekerheid | drie varianten, gecontroleerde simulatie; keuze | Geïmplementeerd |
| — | 9 Meten | vijf uitkomsten | meetladder met "zegt wel / zegt niet" | Geïmplementeerd |
| 4.1 ontbrekende toepassing | 10 Probeer het zelf | zelf verbeteren | GEO Content Lab | Geverifieerd (e2e) |
| 07 feedback pas na antwoord | stap 3, 6, 8 | — | geen voorselectie, uitleg pas na keuze | Geverifieerd (e2e) |
| 08 + bijlage B: gefragmenteerd einde | 11 Afsluiting | recap + vervolg | drie inzichten, checklist; paneel: vervolgactie eerst | Geverifieerd (e2e: geen venster, één oproep) |

### Interface (audit §5)

| Bevinding | Nu | Status | Bewijs |
|---|---|---|---|
| 5.1 paneel te tekstueel, voorbeeldkaart onder vaste balk | voorbeelden op het podium; paneel: leerdoel, kern, nuance in verdieping | Geverifieerd | schermen voor/na, stap 6 |
| 5.2 lege ruimte, objecten laag | gedokte bediening, camera kadert alleen het diagram; model linksboven gelabeld | Geïmplementeerd | schermen na |
| 5.3 "Kijk mee" te algemeen | kijkwijzer per stap door de auteur, gekoppeld aan wat oplicht | Geverifieerd | unit: elke stap heeft een kijkwijzer |
| 5.4 navigatie overvol, afgekapte titels | korte stapnamen in de pillen; afronden-pil vervalt | Geïmplementeerd | schermen na |
| 5.5 afronding gefragmenteerd | afsluiting in de flow | Geverifieerd | e2e |
| 5.6 kleur = identiteit en status door elkaar | kleur volgt soort (beide websites mint, apps); status via ring en badge; markeringen met label en onderstreping | Geïmplementeerd | — |
| 5.7 leesbaarheid labels | model in twee rijen: diagram groter op dezelfde ruimte | Geïmplementeerd | browser 1440 × 900 |

### Toegankelijkheid (audit §6, opdracht §15)

| Onderdeel | Nu | Status |
|---|---|---|
| Contrast tekst en niet-tekst | alleen tokens; axe (WCAG 2.2 AA-tags) zonder ernstige meldingen op stap 6 en 10 | Geverifieerd (e2e) |
| Pijlen en deeltjes, betekenis in beweging | labels op lijnen, alt-tekst per stap ("kan leiden tot … maar dat hoeft niet"), alles leesbaar met minder beweging | Geverifieerd (screenshots met reduced motion) |
| Interactieve SVG | bestaande selecteerbare objecten blijven; kaarten zijn gewone knoppen en selectievakjes | Geïmplementeerd |
| Stappillen klein | 29 px op muis, 40 px op aanraakscherm (ongewijzigd); kaartknoppen ≥ 44 px | Geïmplementeerd |
| Overflow en reflow | geen horizontale scroll op 390 px (stap 1, 6, 10) | Geverifieerd (e2e) |
| Quizfeedback | `aria-pressed`, uitleg in `role=status` pas na keuze | Geverifieerd (e2e) |
| Screenreader | niet met een echte screenreader getest | Uitgesteld: handmatige test met VoiceOver nodig |

### Leerdoelen en oefening (audit §9, opdracht §6, §9, §13)

| Eis | Nu | Status |
|---|---|---|
| Leerdoelen in les, scène, paneel, oefening en recap | zes uitkomsten; per stap een leerdoel; recap noemt de drie kerninzichten | Geverifieerd (unit) |
| Begrippen crawlen, indexeren, ophalen, context, genereren, bron | als handeling in het model en de trechter | Geïmplementeerd |
| GEO Content Lab | aanwijzen, kiezen (5 goed, 2 fout), feedback per keuze met grens, opnieuw, afronding onthouden in de browser | Geverifieerd (e2e) |
| Checklist voor de ondernemer | zeven punten in de recap, zes in de verdieping | Geïmplementeerd |
| Toepassingsvraag | stap 6 (welke pagina helpt bij deze vraag) en stap 8 (belofte van een bureau) | Geverifieerd (e2e stap 3; stap 6 browser) |

### Acceptatiecriteria (audit §10.1)

| Criterium | Oordeel |
|---|---|
| Beginner onderscheidt SEO en GEO en nuanceert | inhoudelijk voldaan; niet met echte beginners getoetst |
| Betekenis van alle verbindingen helder | voldaan: drie soorten, labels, legenda |
| Bronvermelding niet gegarandeerd | voldaan (stap 2, 5, 8, recap) |
| Vergelijking visueel | voldaan (stap 6) |
| Praktische opdracht met feedback | voldaan (stap 10) |
| Geen paneelinhoud onder vaste knoppen | voldaan: voorbeelden staan op het podium; paneel scrolt boven de knop |
| Elke stap een nieuw inzicht en visuele verandering | voldaan; elke stap een eigen kaart en modelverandering |
| Begrijpelijk in pauze en met minder beweging | voldaan: alle kaarten tonen hun eindtoestand |
| Eén vervolg, geen concurrerende CTA's | voldaan in de les; de bestaande "Start gratis"-knop in de lesbalk blijft (globale navigatie) |
| Getoetst door echte beginners | **niet gedaan** |

## Bronverificatie (geraadpleegd 27-11-2026)

| Bewering in de les | Bron | Wat de bron zegt | Grens |
|---|---|---|---|
| SEO is breder dan ranking | [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [Search Essentials](https://developers.google.com/search/docs/essentials) | zoekmachines helpen inhoud te begrijpen; crawlen, indexeren, nuttige inhoud, titels en fragmenten | "page experience" staat op de AI-featurespagina, niet in de Starter Guide |
| Geen extra eisen voor AI Overviews en AI Mode | [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) | geïndexeerd en fragment toegestaan; geen speciale opmaak of AI-bestanden | voldoen is geen garantie |
| AI-antwoorden kunnen links tonen | idem | AI Overviews en AI Mode tonen links naar bronnen | niet bij elke zoekopdracht verschijnt een AI-overzicht |
| Query fan-out | idem | "kan" meerdere verwante zoekopdrachten doen | "kan", niet altijd |
| Verkeer uit AI-functies onder zoektype Web | idem | Search Console telt het mee onder Web | geen apart AI-filter |
| robots, noindex, nosnippet, data-nosnippet | idem | bepalen of en wat er getoond wordt | wijziging vraagt een nieuwe crawl |
| Geen openbaar, universeel GEO-algoritme | [Aggarwal e.a.](https://arxiv.org/abs/2311.09735); Bing-richtlijnen (via SEJ) | engines als black box; resultaten verschillen per domein | gebaseerd op afwezigheid van documentatie |
| Bing noemt GEO en AI-manipulatie spam | [Search Engine Journal over de Bing-richtlijnen, feb. 2026](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/) | GEO als geschiktheid voor grounding en citatie; manipulatie als misbruik | secundaire bron: de Bing-helppagina laadt met JavaScript en kon niet worden gelezen |
| Bing toont citaties, geen klikken | [Bing Webmaster Blog, AI Performance](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) | citaties en geciteerde pagina's in Copilot | proefversie |
| ChatGPT-zoeken gebruikt OAI-SearchBot | [OpenAI crawlers](https://developers.openai.com/api/docs/bots) | OAI-SearchBot voor zoeken, los van GPTBot | OpenAI "raadt aan" hem toe te laten |
| Onderzoek: citaties, citaten en cijfers hielpen; zoekwoorden herhalen niet | [Aggarwal e.a., KDD 2024](https://arxiv.org/abs/2311.09735) | GEO-bench, nagebootste engine (top 5 Google + GPT-3.5); keyword stuffing deed het slechter | testomgeving; de "tot 40%" noemen we bewust niet als praktijkresultaat |

Niet in de les gezet, omdat het niet zelf geverifieerd is: de Bing-tags NOARCHIVE en NOCACHE voor Copilot (alleen secundair bevestigd).

## Storyboard

Elke stap: wat er in het model gebeurt → wat de kaart laat zien → het inzicht.

1. Klant stuurt een vraag (pakketje "vraag") → vraagballon, gesimuleerd antwoord met drie bedrijven, twee met bron → je kunt als naam, bron of link voorkomen.
2. AI schrijft een antwoord, dat gaat terug naar de klant → resultatenlijst naast AI-antwoord; GEO in één zin, wel en niet → GEO vergroot een kans, dwingt niets af.
3. De zoekindex verschijnt, AI zoekt erin → drie kolommen SEO, samen, AI-zoeken → SEO is de basis.
4. Twee websites zijn geïndexeerd (voorwaarde, er reist niets) → twaalf pagina's vallen per fase af → bestaan is niet hetzelfde als gebruikt worden.
5. Index → passages → context → antwoord → een zin van website B komt in het antwoord terecht, bron erbij, waarschuwing → een antwoord is een samenvatting met beperkingen.
6. Website A krijgt een waarschuwing, B een vinkje → markeringen claim/feit met uitleg → concreet en controleerbaar is bruikbaarder, geen garantie.
7. Website A wordt in orde → zes verbeteringen verschijnen op de pagina → verbeteren helpt eerst je klant.
8. Het antwoord krijgt "controle nodig" → drie varianten, andere bedrijven, wel of geen bron → niemand kan een plek beloven.
9. Bezoek verschijnt als mogelijkheid ("klikt soms door") → vijf uitkomsten, elk eigen meting → meet apart.
10. Website A is in bewerking → de oefening → zelf toepassen, met uitleg.
11. Het model speelt de route nog één keer → drie inzichten en checklist; paneel: vervolgactie → wat je meeneemt en wat je nu doet.

## Testresultaten (productiebuild, poort 3211)

- `tsc`: 0 fouten. `eslint src tests`: 0 meldingen.
- Unit (Vitest): 72 van 72, waaronder drie nieuwe tests voor deze les (afsluiting in de flow, verbindingssoorten zonder pakketje over voorwaarde of mogelijkheid, geen beloftes).
- Inhoud: `validate-content` 0 fouten; `scene-layout-check` 0 meldingen.
- E2E (Playwright, alle suites behalve visueel): 79 geslaagd, 8 overgeslagen, 0 fout. Nieuw: `geo-lesson.spec.ts` (7 tests: stappen en model, kennischeck, vergelijking, oefening, afsluiting, axe WCAG 2.2 AA op stap 6 en 10, geen overflow op 390 px).
- Visueel: 30 van 30 basisbeelden ongewijzigd (andere pagina's en lessen veranderden dus niet).
- Schermen voor en na: `docs/human-ahead/geo-audit/before/` en `after/` (desktop 1440 × 900 per stap, mobiel 390 px voor een paar stappen, met minder beweging).

Tijdens het testen gevonden en opgelost, los van de les: de begroeting op het dashboard ("Goedenacht, …") liep 's nachts op 390 px 5 px buiten beeld.

## Wat nog openstaat

- **Gebruikerstest met echte beginners** (audit 10.1, laatste criterium): niet gedaan. Advies: vijf ondernemers, hardop denken, met de vragen uit "Controleer jezelf" als toets.
- **Screenreader**: niet met VoiceOver of NVDA getest; alleen axe en de toetsenbordvolgorde zijn gecontroleerd.
- **Animatieopnames en timingmeting** (audit 8.2, 10.2): niet opgenomen. De kaarten zijn kort en kunnen opnieuw afgespeeld worden; de modelanimaties gebruiken de bestaande tokens.
- **Stappillen** blijven 29 px op muisapparaten (40 px op aanraakschermen). WCAG 2.2 vraagt minimaal 24 px; dat haalt het.
- **De oefening wordt per browser onthouden**, niet in het account. Voor opslag in Supabase is een tabel of veld nodig; dat is een productkeuze.
- **Downloadbaar materiaal**: de checklist staat in de les en in de verdieping, niet als losse download.
- **Breed diagram**: het model is vijf kolommen breed en valt op een laptop met open cursusnavigatie net buiten het podium. In de app start de les daarom met ingeklapte navigatie, net als bij de andere brede scène.
- **Niet uitgerold**: het patroon (podiumkaarten, inline afsluiting, labels op verbindingen) staat alleen in deze les, zoals de opdracht vraagt. Andere scènes kunnen de velden gebruiken zodra deze les gevalideerd is.

## Ronde 2 · Canvas eerst (variant A uit `canvas-eerst-voorstel.html`, 27-11-2026)

Aanleiding: het model was te klein (30% van het scherm, objecten 8%, blokken 64 px, zoom maximaal 1,35×). Gebouwd als opt-in voor scènes (`presentation: "canvas"`); alleen deze les gebruikt het.

| Onderdeel | Wat | Bestanden |
|---|---|---|
| Canvas over de volle hoogte | model links, kaart rechts (42%, 360–540 px), kijkwijzer en bediening zweven in het canvas | `CanvasStage.tsx`, `SceneView.tsx` (`rail`) |
| Camera op de stap | kader op de focus van de stap, zoom tot 2,2×; de rest dimt (objecten, labels en lijnen buiten de focus) | `SceneView.tsx` (`frameIds`, `maxZoom`), `renderer.ts` (`data-label-for`, `data-link`) |
| Ankerkaart | gestippelde lijn van het object (`anchor`) naar de kaart, volgt camera en zoom | `CanvasStage.tsx` |
| Genummerde markeringen | elke zin van de kijkwijzer heeft een nummer; hetzelfde nummer staat bij het object (`marks`), na elkaar zichtbaar | `CanvasStage.tsx`, `globals.css` (`.canvas-pin`) |
| Kaart verbergen | per stap: het model krijgt dan de hele breedte; de volgende stap toont de kaart weer | `CanvasStage.tsx` |
| Paneel | 330 px, in te klappen tot een balk met stapnummer en "volgende" | `ScenePlayer.tsx` |
| Legenda | achter een knop in het canvas | `SceneView.tsx` |
| Kaarten | containerbreekpunten: één kolom in de smalle kaart, twee waar ruimte is | `src/lab/geo/*` |
| Telefoon | model bovenaan (58vh), kijkwijzer eronder, dan de kaart en het paneel; het kader scrolt | `CanvasStage.tsx`, `ScenePlayer.tsx` |

Meting op 1440 × 900 (normale weergave, met websitekop): grootste blok per stap 99–120 px (was 64); de afsluiting, met vijf blokken in beeld, 77 px. Met verborgen kaart of ingeklapt paneel groeit het model verder; in focusmodus rond 110–130 px.

Ook rechtgezet: website A is in alle kaarten Klimaatwerk Eemland en website B Van Dijk Installatie (eerder liep dat door elkaar).

Tests: unit 73 van 73 (nieuw: anker en markeringen per stap); e2e 80 geslaagd, 8 overgeslagen, 0 fout (nieuw: canvasindeling, blokmaat > 80 px, verbergen per stap, paneel inklappen); visueel 30 van 30 ongewijzigd.

Toegevoegd in dezelfde ronde:

- **Overzichtskaartje** linksonder in het canvas: alle zichtbare objecten in het klein, de focus van de stap donkerder, en een kader om wat de camera toont. Klikken wisselt tussen het hele model en de stap (alleen voor die stap). Gemeten uit het echte diagram, dus het klopt ook tijdens zoomen en slepen.
- **Voorspel eerst** (stap 1, 4, 5 en 8): eerst kiezen wat je verwacht, dan pas het voorbeeld. Na de keuze: "goed voorspeld" of "anders dan je dacht", met de uitleg; overslaan kan altijd. Veld `predict` op de stap.

Tests na deze aanvulling: unit 74 van 74; e2e 81 geslaagd, 8 overgeslagen, 0 fout; visueel 30 van 30 ongewijzigd.

Nog niet gebouwd: een echt onderblad op de telefoon (nu staat de kaart onder het model; vastzetten van het model lukt niet zolang de pagina eromheen een overflow-instelling heeft).

## Ronde 3 · Afgemaakt en doorgevoerd voor alle scènelessen (27-11-2026)

- **Telefoon:** het voorbeeld is een onderblad met drie standen (ingeklapt, half open, bijna vol). Wisselen gaat met de greep (tikken of vegen) of met "Inklappen". Een nieuwe stap begint half open, en het blad is alleen zichtbaar zolang de les in beeld is.
- **Standaard voor alle scènelessen:** `presentation: "canvas"` en `ending: "inline"` zijn de standaard in `src/engine/types.ts`. Een scène kan nog steeds `stack` of `dialog` kiezen; terugdraaien voor alles = die twee standaarden terugzetten. Tekstlessen (LessonPlayer) houden hun afrondvenster.
- **Nummers voor elke les:** de afgeleide kijkwijzer (`stepGuideItems` in `src/engine/guide.ts`) geeft per zin het object terug, zodat ook lessen zonder eigen kijkwijzer genummerde markeringen krijgen. Eén nummer per object.
- **Overzichtskaartje** verschijnt alleen als een deel van het model buiten de focus valt.
- **Wat andere lessen (nog) niet hebben:** podiumkaarten, voorspellingen en een eigen kijkwijzer. Die zijn per les inhoudelijk werk; het canvas, de focus, de nummers, de smalle balk, het inklapbare paneel en de afronding in de flow krijgen ze wel meteen.

Tests: unit 74 van 74; e2e 82 geslaagd, 8 overgeslagen, 0 fout (demo- en publieke tests bijgewerkt naar de afronding in de flow; nieuw: onderblad op de telefoon); visueel 30 van 30 ongewijzigd.

## Ronde 4 · AI zonder jargon (27-11-2026)

Eerste les na de GEO-les die kaarten en voorspellingen krijgt (`ai-vier-lagen`, versie 3). Per stap een kaart (`src/lab/jargon/JargonExhibits.tsx`), een leerdoel, een eigen kijkwijzer met nummers en een anker:

| Stap | Kaart | Voorspel eerst |
|---|---|---|
| "AI" is geen ding | vier producten die "AI" zeggen, met de laag erachter | doen spamfilter en ChatGPT hetzelfde? |
| Regels | een mailregel op drie mails: één gemist, één onterecht | komt "Rekening maart" in Administratie? |
| Machine learning | leren van voorbeelden, patroon, drie tests met één vals alarm | wat doet het met een betaling uit Spanje? |
| Generatieve AI | dezelfde vraag, steeds een andere tekst; één keer vult het model zelf een tijd in | krijg je twee keer dezelfde tekst? |
| Agents | een agent plant een afspraak verkeerd: met en zonder jouw goedkeuring | — |
| Controleer jezelf | zes tools in een laag plaatsen, met uitleg per keuze | — (plus de bestaande kennisvraag) |
| Samengevat | de vier lagen met de controle die erbij hoort, en de weegzin | — |

Nieuw: `src/components/learn/exhibit-ids.ts` (lijst van kaarten); een unittest controleert voor alle scènes dat kaarten, ankers, markeringen en voorspellingen kloppen. E2E: `tests/e2e/jargon-lesson.spec.ts`.

Tests: unit 76 van 76; e2e 83 geslaagd, 8 overgeslagen, 0 fout; visueel 30 van 30 ongewijzigd.
