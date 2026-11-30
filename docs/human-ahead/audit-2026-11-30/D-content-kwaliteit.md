# D. Contentkwaliteit en factcheck van het kennisplatform

Audit 30-11-2026, onderzoeker 3 (prefix `kp`). Onderdelen 4 (contentkwaliteit kennisplatform), 5 (feitelijke betrouwbaarheid kennisplatform) en mede 6 (informatiearchitectuur).

Herkomstcodes: **O** geobserveerd in de browser, **C** uit code/content, **R** uit onderzoek of primaire bron, **I** professionele interpretatie, **V** te valideren met echte gebruikers. Prioriteit P0 tot P3. Soort: quick win (QW), structureel ontwerp (SO), contentrework (CR), technisch (T), strategisch (S).

## 0. Samenvatting

Het kennisplatform is inhoudelijk consistenter en praktischer dan de meeste Nederlandse AI-blogs: elk artikel begint met een direct antwoord, eindigt met een stap, gebruikt dezelfde fictieve voorbeeldbedrijven (gelabeld als fictief) en herhaalt dezelfde denkregels (patroon of feit, vijf plekken waar modellen verzinnen, mens vóór elke onomkeerbare actie). Dat is een sterke didactische ruggengraat.

De zwakke plekken zijn feitelijk en structureel:

1. **De AI-geletterdheidsplicht staat in drie artikelen in de oude wording**, terwijl artikel 4 van de AI-verordening per juli 2026 is gewijzigd en het eigen begrip `/glossary/ai-geletterdheid` dat al correct beschrijft. Het stempel "Gecontroleerd 1 oktober 2026" staat erboven. P0.
2. **Geen enkel artikel noemt een bron.** 0 externe links in 18 artikelen, 0 links in de lopende tekst, terwijl `/redactie` "Primaire bronnen eerst" belooft en de eigen GEO-checklist "Claims verwijzen naar een betrouwbare externe bron" als criterium heeft. P1.
3. **Verouderde productfeiten en ononderbouwde percentages**: "ChatGPT Team" (heet sinds augustus 2025 Business), "plug-ins" (gestopt in 2024), custom GPT's (worden per 11-12-2026 uitgefaseerd), "halveert bij de meeste teams", "80% van het werk", "90% van zijn tekstwerk", "vaak 40 tot 60%". P1.
4. **Interne tegenstrijdigheden**: het stappenplan AI-beleid zet klantpersoonsgegevens op rood, het artikel op oranje; de keuzehulp adviseert bij "Gevoelige of bijzondere gegevens" een zakelijke assistent zonder waarschuwing (O); "de zes blokken" bestaan in drie versies. P0/P1.
5. **Contenttypen kloppen niet met wat erop staat.** "Blog" en "Gidsen" tonen dezelfde artikelen (Gidsen is een filter), er is geen enkel actualiteitsstuk, de "Tools"-sectie mengt een tooloverzicht met echte rekenhulpen. P1.

Voorgestelde scores: 4 contentkwaliteit kennisplatform **6/10**, 5 feitelijke betrouwbaarheid kennisplatform **5/10**, 6 informatiearchitectuur **5/10** (onderbouwing in §8).

## 1. Scope en werkwijze

| Wat | Hoeveel | Hoe bekeken |
|---|---|---|
| Artikelen (`src/content/articles/*.mdx` + `articles.ts`) | 18 | Alle volledig gelezen, regel voor regel op claims gecontroleerd |
| Begrippen (`glossary.ts`) | 38 | Alle gelezen; 8 diep op juistheid (ai-geletterdheid, token, context-window, hallucinatie, mcp, rag, structured-data, reasoning-model) |
| Tooloverzicht (`tools.ts`, `/tools/<slug>`) | 18 | Alle gelezen; ChatGPT, Claude, Gemini, Search Console, Make, Lovable gecontroleerd tegen bron |
| Interactieve hulpmiddelen | 4 | Code gelezen; keuzehulp interactief getest (O); calculator en checklist in browser geopend |
| Stappenplannen (`playbooks.ts`) | 8 | Alle gelezen |
| Toepassingen (`use-cases.ts`) + automatiseringskaart | 20 + 32 taken | Alle gelezen |
| Downloads (`src/content/resources/*.md`) | 37 | Steekproef op juridische claims (6 bestanden); niet alle volledig gelezen |
| Overzichtspagina's | /blog, /guides, /glossary, /tools, /playbooks, /redactie | Browser desktop 1440x900 en mobiel 375x812 (Playwright, productie-build :3211); live site alleen steekproef |

Scripts: `scratchpad/audit-scripts/kp/crawl.mjs` en `keuzehulp.mjs`. Ruwe uitkomst: `crawl.json`. Webonderzoek: primaire bronnen waar die te openen waren (Europese Commissie, OpenAI, Anthropic, Google, MCP-specificatie, Supabase, NVD). EUR-Lex zelf liet zich niet automatisch openen; voor de tekst van Verordening (EU) 2026/1744 heb ik de Q&A van de Commissie (primair) en een secundaire samenvatting met ELI gebruikt.

## 2. Inventaris

### 2.1 Artikelen

Schaal: ++ sterk, + goed, 0 voldoende, − zwak, −− onvoldoende. "Type nu" = hoe de site het presenteert. Leesbaarheid is een indicatie (gemiddelde zinslengte 9 tot 16 woorden, weinig lange woorden, maar veel begripsdichtheid); geen gevalideerde B1-meting.

| # | Artikel (slug) | Type nu | Type zou moeten zijn | Juist | Actueel | Diepgang | Volledig | Bronnen | Structuur | Leesbaar | Praktijk | Toepasbaar | Cursus | Int. links | Conversie | Prio |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | de-ai-gids-voor-ondernemers | Blog + Gids (uitgelicht) | Pillar-gids (overzicht dat naar clusters linkt) | 0 | − (art. 4, custom GPT's) | + | ++ | −− | ++ | B1/B2 | + | ++ | + (alleen 1 cursus) | −− (geen links naar de 17 andere stukken) | 0 | P0 |
| 2 | seo-geo-benchmark-framework | Blog + Gids (uitgelicht) | Methodedocument (whitepaper) | + | − (Bing AI Performance sinds feb. 2026 niet genoemd) | ++ | + | −− | + | B2 | + | + | + | −− | − (verwijst naar optie die niet bestaat) | P1 |
| 3 | ai-automation-map-voor-het-mkb | Blog + Gids (uitgelicht) | Tool (interactieve kaart) met korte gids | + | 0 (datum belofte niet ingelost) | + | + | −− | + | B1 | ++ | ++ | + | −− | 0 | P2 |
| 4 | wat-is-generatieve-ai | Blog + Gids | Gids (begrijpen) | 0 ("pixel voor pixel") | 0 | + | + | −− | + | B1 | + | + | + (gratis les bestaat, niet gelinkt) | −− | − | P1 |
| 5 | chatgpt-claude-of-gemini | Blog + Gids | Gids (keuze) | − (plug-ins, Team, prijzen) | −− | + | + | −− | + | B1/B2 | + | ++ | + | −− | 0 | P1 |
| 6 | wat-is-een-llm | Blog + Gids | Gids (begrijpen) | 0 ("zichtbare" redeneerstappen, "dus betrouwbaar") | + | ++ | + | −− | ++ | B1/B2 | + | + | + (gratis les bestaat, niet gelinkt) | −− | − | P1 |
| 7 | wat-is-geo | Blog + Gids | Gids (begrijpen) | 0 | − (AI-modus ontbreekt) | + | + | −− (geen GEO-paper, geen Google-documentatie) | + | B1/B2 | + | + | + | −− | 0 | P1 |
| 8 | seo-versus-geo | Blog + Gids | Gids (vergelijking); nu grotendeels duplicaat van 7 | 0 (FAQ-markup, "indexeren in weken") | 0 | + | + | −− | + | B1/B2 | + | + | + | −− | 0 | P2 |
| 9 | wat-is-een-ai-agent | Blog | Gids (begrijpen + beslissen) | + | + | ++ | + | −− | ++ | B1 | ++ | ++ | + | −− | 0 | P2 |
| 10 | mcp-uitgelegd | Blog + Gids | Gids (begrijpen) | 0 ("tools en context") | 0 (AAIF niet genoemd) | + | + | −− (spec niet gelinkt) | + | B1/B2 | + | + | + | −− | 0 | P2 |
| 11 | 10-processen-die-een-klein-bedrijf-kan-automatiseren | Blog | Gids (taak uitvoeren) / lijststuk | 0 (rekenfouten, tijdwinstclaims) | + | + | + | −− | ++ | B1 | ++ | ++ | + | −− | 0 | P2 |
| 12 | ai-zonder-je-merkstem-kwijt-te-raken | Blog | Gids (taak uitvoeren) | + (FAQ AI-verordening onvolledig) | 0 | + | + | −− | + | B1 | ++ | ++ | + | −− | − (stemprofielsjabloon bestaat, niet gelinkt) | P2 |
| 13 | ai-voor-klantcontact | Blog | Gids (taak uitvoeren) | − ("halveert", "binnenkort vereist") | − | ++ | + | −− | ++ | B1 | ++ | ++ | + | −− | 0 | P1 |
| 14 | wat-kun-je-bouwen-met-lovable | Blog + Gids | Gids (begrijpen + beslissen) | 0 (Supabase-gratis laag) | + | ++ | + | −− (CVE-2025-48757 niet genoemd) | + | B2 | ++ | ++ | + (gratis les bestaat, niet gelinkt) | −− | − | P2 |
| 15 | ai-tools-kiezen-zonder-20-abonnementen | Blog | Gids; overlapt sterk met 5 | − (80%, 9 van 10) | 0 | + | + | −− | + | B1 | ++ | ++ | + | −− | 0 | P1 |
| 16 | praktisch-ai-beleid-voor-kleine-bedrijven | Blog | Gids (taak uitvoeren) | −− (art. 4, "ChatGPT Team") | −− | + | + | −− (geen wettekst, geen Commissie-Q&A) | ++ | B1 | ++ | ++ | + | −− | − (sjabloon bestaat, niet gelinkt) | P0 |
| 17 | van-een-idee-naar-een-maand-content | Blog | Gids (taak uitvoeren); overlapt met 2 stappenplannen | + | + | + | 0 (metadata beschrijft ander stuk) | −− | + | B1 | ++ | ++ | + | −− | 0 | P2 |
| 18 | ai-roadmap-voor-je-bedrijf | Blog | Gids (taak uitvoeren) | 0 (art. 4) | − | + | 0 (metadata beschrijft ander stuk) | −− | ++ | B1 | + | ++ | + | −− | 0 | P1 |

Bewijs bij de kolom interne links: in alle 18 `.mdx`-bestanden staan 0 links (`grep "](/" = 0`, `grep http = 0`, C). Het enige linkelement in `<article>` is de correctienotitie (O, crawl: `art=1` per artikel). Interne links komen alleen uit het sjabloon: cursusblok, "Lees ook" (3 stuks), begrippen in de zijbalk (`src/components/content/ArticleView.tsx:101-149`).

### 2.2 Begrippen (38)

| Kenmerk | Bevinding | Herkomst |
|---|---|---|
| Model | Elk begrip heeft `short`, `long`, `example`, `related`, optioneel `courses` (`src/content/types.ts:120-128`). Dat past bij het gewenste type (definitie + voorbeeld + relevantie + gerelateerd). | C |
| Diepgang | 106 tot 137 woorden per pagina (O, crawl `/glossary/rag` 106, `/glossary/ai-geletterdheid` 137). Genoeg voor een definitie, te dun om als zoekbestemming te concurreren. | O, I |
| Datum, auteur, bronnen | Geen `reviewedAt`, geen auteur, geen bron. Sitemap geeft `lastModified: now` bij elke build (`src/app/sitemap.ts:54`), een vals versheidssignaal. | C |
| Juistheid | 34 van 38 zonder inhoudelijke fout gevonden. Problemen: context-window (voorbeeld spreekt uitleg tegen), mcp ("tools en context"), hallucinatie ("de oplossing is ... niet een beter model" is te stellig), token (formulering "iets minder in het Nederlands" verwarrend). Zie factcheck. | C, R |
| Actualiteit | `ai-geletterdheid` is als enige stuk bijgewerkt naar de AI-omnibus (juli 2026). Goed, maar daardoor spreekt het de artikelen tegen. | C, R |
| Dekking | Vakjargon dat de cursussen volgens de copyrichtlijn (29-11) bewust gebruiken, ontbreekt: answer engine (in 21 cursusbestanden, 0 in begrippen), human-in-the-loop (16), fallback (14), zero-click (9), topical authority (8), agent assist (4), prompt set (13), verwerkersovereenkomst (27), AI-modus (5), prompt injection, DPIA, AI-verordening als eigen begrip. | C |
| Koppeling met lessen | Lessen linken niet naar begrippen (geen `/glossary` in `src/content/courses`, scenes of lessen; C). Alleen artikelen en de app-navigatie verwijzen ernaar. | C |
| Titels | `<title>` bevat een gedachtestreepje: "RAG (Retrieval-Augmented Generation) — betekenis en voorbeeld" (`src/app/(marketing)/glossary/[term]/page.tsx:21`, O). | C, O |
| Overzichtspagina | Alfabet-navigatie, geen zoekveld, geen indeling naar thema of niveau (O). | O |

Prioriteit begrippen: P2 (CR + T), met de ontbrekende vaktermen als P1 omdat de cursussen erop leunen.

### 2.3 Tooloverzicht (18 toolbeschrijvingen)

| Tool | Type nu | Zou moeten zijn | Oordeel | Prio |
|---|---|---|---|---|
| ChatGPT | Tool | Toolbeschrijving (review) | "herbruikbare 'GPT's'" verouderd per 11-12-2026 (R); privacynotitie goed | P1 |
| Claude | Tool | Toolbeschrijving | Klopt in hoofdlijnen; "Maakt zelf geen beelden" niet opnieuw geverifieerd | P3 |
| Gemini | Tool | Toolbeschrijving | Klopt; mist dat Gemini in Workspace-abonnementen zit (prijsrelevant) | P3 |
| Microsoft Copilot | Tool | Toolbeschrijving | Klopt in hoofdlijnen; onderscheid gratis Copilot vs Microsoft 365 Copilot ontbreekt | P2 |
| Perplexity, NotebookLM | Tool | Toolbeschrijving | Klopt in hoofdlijnen | P3 |
| n8n, Make | Tool | Toolbeschrijving | Make = Celonis klopt; prijsmodel "per operatie" niet opnieuw geverifieerd | P3 |
| Lovable, Supabase, Vercel, Cursor | Tool | Toolbeschrijving | Klopt; Lovable mist verwijzing naar het eigen artikel | P2 |
| Midjourney | Tool | Toolbeschrijving | Klopt in hoofdlijnen | P3 |
| ElevenLabs | Tool, categorie "Video" | Categorie audio/stem | Verkeerde categorie (`src/content/tools.ts:224`) | P3 |
| Descript | Tool | Toolbeschrijving | Klopt in hoofdlijnen | P3 |
| Intercom Fin, Zendesk AI, Notion AI | Tool | Toolbeschrijving | Klopt in hoofdlijnen | P3 |
| Google Search Console | Tool | Toolbeschrijving | "AI-zichtbaarheid zie je hier niet" half waar: verkeer uit AI-overzichten en AI-modus zit in het totaal (R) | P2 |

Gemeenschappelijk: 141 woorden per pagina (O), alleen BreadcrumbList als structured data, geen link naar het bijbehorende artikel, alle 18 met dezelfde controledatum 1-10-2026 (C). Sterk: "Beperkingen" per tool en "geen commerciële relatie" (`src/app/(marketing)/tools/[slug]/page.tsx:119`).

### 2.4 Interactieve hulpmiddelen (4)

| Hulpmiddel | Gepresenteerd als | Echt een tool (berekenen/beoordelen/maken)? | Bevindingen | Prio |
|---|---|---|---|---|
| `/tools/kostencalculator` | Interactief | Ja, rekent met eigen invoer en toont aannames (O: standaard 115 uur, terugverdientijd ± 4 weken) | Onderbouwde toon ("schatting, geen belofte"). Maar: "vaak 40–60%" zonder bron (`src/components/tools/CostCalculator.tsx:66`); onderhoudsuren tellen wel in jaarkosten, niet in terugverdientijd (`:32` vs `:34`); gedachtestreepje als lege waarde (`:59`). | P1 |
| `/tools/geo-checklist` | Interactief | Ja, zelfbeoordeling met deelbare uitkomst | Goed bruikbaar. Drempels "≥ 400 woorden" en "minstens vijf interne links" zijn eigen vuistregels zonder bron (`GeoChecklist.tsx:19`). De eigen artikelen halen "vijf interne links" en "externe bron" niet. | P2 |
| `/tools/keuzehulp` | Interactief | Deels: router naar categorieën | Bij "Teksten" + "Gevoelige of bijzondere gegevens" + "tot € 50" adviseert hij een zakelijke assistent zonder waarschuwing (O, ![keuzehulp](img/kp-keuzehulp-gevoelig.jpg); C `ToolMatrix.tsx:29`). Vraag 2 en 3 hebben bij de meeste doelen geen effect. | P0 (advies) |
| `/tools/use-cases` | Interactief | Nee, filterbare voorbeeldenbank | Inhoud consistent met artikelen. Hoort bij "voorbeelden", niet bij "tools". Kop "Twintig toepassingen die in een klein bedrijf werken" belooft effect zonder bewijs. | P3 |

### 2.5 Stappenplannen (8)

| Stappenplan | Type klopt? | Oordeel | Prio |
|---|---|---|---|
| ai-content-workflow-voor-een-persoon | Ja (herhaalbare werkwijze) | Derde variant van dezelfde contentworkflow (zie §4) | P2 |
| seo-geo-pagina-audit | Ja | Goed; mist link naar `/tools/geo-checklist` | P3 |
| automatisch-leads-verwerken | Ja | Goed; zes blokken in nog een andere volgorde | P2 |
| ai-gebruiken-voor-klantmails | Ja | Goed | P3 |
| interview-naar-10-contentstukken | Ja | Overlap met 1 en artikel 17 | P2 |
| concurrentieonderzoek-met-ai | Ja | Goed; enige stuk zonder artikelpendant | P3 |
| ai-tool-kiezen-voor-je-bedrijf | Ja | Herbeoordeling "zes maanden" vs artikelen "jaarlijks" | P3 |
| ai-beleid-voor-een-klein-bedrijf | Ja | Rood = "persoonsgegevens klanten" (`src/content/playbooks.ts:152`), artikel zegt oranje (`praktisch-ai-beleid...mdx:38-39`) | P1 |

Gemeenschappelijk: 240 woorden, 5 tot 8 stappen, HowTo-structured data (C). Geen link naar de bestaande sjablonen (bijvoorbeeld `ai-beleid-sjabloon.md`, `stemprofiel.md`), die alleen in de app onder `/app/templates/[name]` staan (C). Dat is de natuurlijke conversiehaak die nu ontbreekt.

### 2.6 Downloads (steekproef)

De downloads zijn juridisch zorgvuldiger dan de artikelen. `leveranciersvragen.md:15` noemt correct artikel 28 AVG en de rol verwerker/verwerkingsverantwoordelijke; `toonprofiel-klantcontact.md:88` beschrijft de transparantieplicht inclusief de uitzondering "overduidelijk"; `ai-beleid-sjabloon.md:86` verwijst naar de eigen categorieën van de AI-verordening (C, R). Ze zijn dus een betere basis voor de artikelen dan andersom.

### 2.7 Overzichtspagina's

| Pagina | Bevinding | Herkomst | Prio |
|---|---|---|---|
| /blog | 18 kaarten, uitgelichte kaart met direct antwoord, geen filter op categorie, geen zoekveld | O | P2 |
| /guides | "Drie om te bewaren" + 7 kaarten; dezelfde artikelen als /blog via filter op categorie (`src/app/(marketing)/guides/page.tsx:19-20`) ![gidsen](img/kp-gidsen-overzicht.jpg) | O, C | P1 |
| /glossary | 38 begrippen alfabetisch, geen zoekveld | O | P2 |
| /tools | Vier interactieve hulpmiddelen bovenaan, daarna 18 toolbeschrijvingen in 10 categorieën | O | P2 |
| /playbooks | 8 kaarten, eyebrow en kop "Playbooks" (copyrichtlijn: "stappenplannen" in lopende tekst) | O | P3 |
| /redactie | Zes principes; 0 links, geen correctielog, geen namen | O, C | P1 |

Mobiel: geen horizontale overloop op de 18 geteste routes (O). De inhoudsopgave staat op mobiel ná het hele artikel, omdat de `<aside>` in de DOM na de tekst komt (`ArticleView.tsx:130`), en is daar dus nutteloos (C; ![mobiel](img/kp-mobiel-gids-hero.jpg)). De automatiseringskaart werkt op mobiel als gestapelde lijst (O, ![kaart](img/kp-mobiel-automatiseringskaart.jpg)).

## 3. Consistentie van contenttypen

| Gewenst type (opdracht) | Wat de site nu doet | Oordeel |
|---|---|---|
| Blog = actualiteit/inzicht | /blog bevat 18 tijdloze uitleg- en how-to-stukken, gedateerd 1 en 4 oktober 2026. Er is geen enkel stuk over wat veranderde (AI-omnibus juli 2026, transparantieplicht 2 augustus 2026, AI-modus in Nederland, uitfasering custom GPT's, Bing AI Performance). De ondertitel belooft "Wat verandert in AI". | Type bestaat feitelijk niet (C, O, I) |
| Gids = diepgaand begrijpen of taak uitvoeren | Alle 18 zijn in feite gidsen. /guides toont er 10, op basis van categorie (`uitleg`, `vindbaarheid`, `bouwen`) en niet op basis van diepgang. "Hoe kies je AI-tools" (strategie) en "AI voor klantcontact" zijn diepere how-to-gidsen dan "Wat is GEO" maar staan niet onder Gidsen. | Indeling willekeurig (C, I) |
| Begrip = definitie + voorbeeld + relevantie + gerelateerd | Model klopt; relevantie voor de ondernemer zit soms in `long`, soms niet. | Grotendeels in orde |
| Tool = iets berekenen, beoordelen of maken | Kostencalculator en GEO-checklist ja. Keuzehulp half. Voorbeeldenbank nee. De 18 toolbeschrijvingen zijn reviews, geen tools. | Gemengd onder één label |
| Playbook = herhaalbare werkwijze | Klopt voor alle 8. Wel dun en zonder sjabloon. | In orde |

Advies (SO, P1): één veld `type` op Article (`"gids" | "actueel" | "methode"`) in plaats van afleiding uit categorie, en de menustructuur: **Gidsen** (alle 18, gefilterd op onderwerp), **Actueel** (nieuw, korte gedateerde stukken die naar een gids en een les verwijzen), **Begrippen**, **Rekenhulpen en checklists** (calculator, checklist, keuzehulp, kaart), **Toolgids** (de 18 reviews), **Stappenplannen**.

## 4. Lacunes en duplicatie

### 4.1 Duplicatie en tegenstrijdigheid

| Cluster | Waar | Probleem | Voorstel | Prio |
|---|---|---|---|---|
| Tool kiezen | artikel 5, artikel 15, stappenplan ai-tool-kiezen, keuzehulp, FAQ in artikel 1, cursus 2 lessen "Acht criteria om een model te kiezen" en "Kies je eigen standaardtool", download `beslisraster-modelkeuze.md` | Zeven plekken, dezelfde acht criteria, dezelfde prijsclaim, deels dezelfde FAQ's | Eén gids "AI-assistent kiezen" (artikel 5 + 15 samen), stappenplan als checklist, keuzehulp als instap; 301 van de overtollige URL | P2 |
| GEO uitleg | artikel 7 en 8 | Het voorbeeld Studio Noord staat met identieke cijfers in beide (`wat-is-geo.mdx:68`, `seo-versus-geo.mdx:64`); de meetmethode staat in 7, 8 en 2 | 7 = definitie en principes, 8 alleen vergelijking en meten; voorbeeld één keer | P2 |
| Aantal GEO-principes | artikel 7 "tien principes", artikel 8 "vijf GEO-principes", artikel 7 en checklist "zeven criteria", begrip `geo` noemt er negen | Lezer ziet 10, 5, 7 en 9 | Eén lijst (de zeven auditcriteria) en verwijs daarnaar | P2 |
| "Zes blokken" | Artikel 11 en 1: trigger, invoer, beslissingen, AI-stap, actie, uitzondering. Begrip workflow en stappenplan leads: trigger, invoer, logica, actie, resultaat, uitzondering. Cursus: trigger, input, logica, actie, output, uitzondering | Drie versies van het kernmodel van de automatiseringscursus | Overal de cursusversie (input/output volgens copyrichtlijn) | P1 |
| Gegevenscategorieën | artikel 16 (oranje = klantnamen), stappenplan beleid (rood = persoonsgegevens klanten), keuzehulp (geen waarschuwing bij bijzondere gegevens) | Tegenstrijdig advies over persoonsgegevens | Artikel 16 als norm; stappenplan en keuzehulp aanpassen | P1 / P0 |
| Contentworkflow | artikel 17 (5 tot 10 min dictaat, 4 posts), stappenplan 1 (20 min opname, 3 posts, FAQ), stappenplan 5 (30 tot 45 min interview, 10 stukken), artikel 12, cursus 5 | Drie recepten voor hetzelfde | Eén werkwijze met varianten per tijdsbudget | P2 |
| Automatiseringskaart vs artikel 11 | Kaart geeft "Afspraakbevestigingen" en "Interne meldingen" AI-geschiktheid 3 (`AutomationMap.tsx:36-37`); artikel 11 zegt "Geen AI nodig; pure logica" (`:37`, `:87`) | Score "AI-geschikt" meet zo iets anders dan de definitie | Score 1 of "n.v.t. (geen AI nodig)" | P2 |
| Metadata vs tekst | Roadmap: beschrijving "Nu, Volgende, Later. Volwassenheid meten" en direct antwoord "verkennen, adopteren, integreren, opschalen" (`articles.ts:251,259`); de tekst gebruikt vier fasen "inventariseren, quick win, structuur, opschalen" en noemt Nu/Volgende/Later niet. Content-maand: "Eén opname ... hergebruikmatrix ... kwartier praten" (`articles.ts:238`), tekst zegt 5 tot 10 minuten dicteren en kent geen hergebruikmatrix | Het directe antwoord (ook in JSON-LD-beschrijving en llms.txt) beschrijft een ander artikel. Ernstig voor citeerbaarheid | Direct antwoord herschrijven (zie §6) | P1 |

### 4.2 Lacunes

| Ontbreekt | Waarom relevant | Journey | Prio |
|---|---|---|---|
| Actuele gids AI-verordening voor kleine bedrijven (art. 4 na omnibus, art. 50 sinds 2-8-2026, hoog-risico Annex III vanaf 2-12-2027) | Drie artikelen raken het, geen enkel stuk legt het uit | B, C | P1 |
| AVG en AI: verwerkersovereenkomst, DPIA, bijzondere persoonsgegevens | Verwerkersovereenkomst komt in 27 cursusbestanden en 6 artikelen voor, nergens uitgelegd | B, C | P1 |
| Wat is RAG (eigen gids) | Kernbegrip van de klantcontactcursus; alleen een begrip van 106 woorden | C | P2 |
| AI-uitkomsten controleren (hallucinaties herkennen, bronnen nalopen) | De "vijf plekken" komen overal terug, maar er is geen gids die het oefent | A, B | P1 |
| AI-overzichten en AI-modus in Google Nederland | Live sinds mei en oktober 2025 (R); artikel 7 noemt alleen AI Overviews | C | P2 |
| Leveranciersvoorstellen beoordelen (voor leidinggevenden) | Alleen vijf vragen in artikel 9; download `leveranciersvragen.md` bestaat maar staat achter login | B | P1 |
| Prompt injection en veilig koppelen | MCP- en agentartikel noemen rechten maar niet dit risico | C | P2 |
| Auteursrecht en gegenereerd beeld/stem | Eén zin in artikel 4 | C | P3 |
| Microsoft 365 Copilot | Alleen één zin en een kale toolbeschrijving, terwijl veel mkb op Microsoft 365 werkt | B, C | P2 |
| Begrippen uit de copyrichtlijn | Zie §2.2 | A, B | P1 |

### 4.3 Overlap met cursuslessen

Elk artikel heeft één `relatedCourse`, en dekt een onderwerp dat in die cursus ook als les bestaat (bijvoorbeeld artikel 6 en gratis les `machine-learning-generatieve-ai-en-llms`, artikel 14 en gratis les `van-prompt-naar-app`, artikel 16 en les "Schrijf je AI-beleid", artikel 10 en les "Host, client, server, tools en context"). Overlap is gewenst (artikel = instap, les = verdieping), maar de verbinding is eenrichtingsverkeer: artikelen linken naar de cursuslandingspagina en `/register`, nooit naar de passende gratis les; lessen linken nooit terug naar artikel of begrip (C). Gevolg: de lezer die net "Wat is een LLM" las, moet zelf de gratis les over LLM's vinden. (I, V: effect op conversie moet gemeten worden.)

## 5. SEO en GEO

Geen beloftes over posities of AI-vermeldingen; dit gaat over voorwaarden.

| Onderwerp | Bevinding | Herkomst | Prio |
|---|---|---|---|
| Zoekintentie | Titels zijn vragen of taken in gewone taal ("Wat is een LLM en waarom moet een ondernemer dat weten?"). Past bij informatieve en "hoe doe ik"-intentie. Commerciële intentie ("AI-cursus voor ondernemers") valt buiten dit deel. | C, I | ok |
| Onderwerpclusters | Zeven categorieën, maar geen pillar-structuur: de AI-gids (artikel 1) behandelt alle clusters en linkt naar geen enkel clusterartikel. | C | P1 |
| Interne linkstructuur | 0 links in lopende tekst; alleen sjabloonlinks. "Lees ook" kiest op categorie of cursus, niet op inhoud. Begrippen staan niet gelinkt in de tekst waar ze voorkomen. | C, O | P1 |
| Overlap/kannibalisatie | /blog/x en /guides/x zijn dezelfde pagina; canonical wijst correct naar /blog (`guides/[slug]/page.tsx:21`), maar het Article-JSON-LD op /guides/x geeft `url` = /guides/x (`ArticleView.tsx:56`, O: `ld=Article url=/guides/wat-is-geo`). Interne links op /guides gaan naar /guides/x, "Lees ook" naar /blog/x: twee URL's per stuk in de interne linkgraaf. Daarnaast inhoudelijke kannibalisatie artikel 5/15 en 7/8. | C, O | P2 |
| Semantische volledigheid | Goede dekking van de "wat, waarom, wanneer, hoe, wat gaat mis"-vragen. Mist de officiële begrippen die zoekers en AI-systemen gebruiken (AI-modus, answer engine, zero-click, verwerkersovereenkomst als begrip). | C, I | P2 |
| Citeerbaarheid | Sterk: direct antwoord bovenaan, korte stellige zinnen, FAQ onderaan. Zwak: geen bronnen, dus een AI-systeem of journalist kan de feitelijke claims niet herleiden; twee directe antwoorden beschrijven een ander artikel (§4.1). | C, I | P1 |
| Auteur/redactie | "Human Ahead Redactie" als Organization met `url` /about in plaats van /redactie (`src/lib/seo.ts:79`). /redactie is eerlijk ("Geen verzonnen mensen"), maar noemt geen verantwoordelijke en geen vakexpertise. Voor YMYL-achtige onderwerpen (wetgeving, privacy) is een benoemde, gekwalificeerde controleur nodig (I). | C, O | P2 |
| Datum en actualiteit | Gepubliceerd/gecontroleerd zichtbaar (O, ![hero](img/kp-artikel-ai-beleid-hero.jpg)). Maar: (a) "Gecontroleerd 1 oktober 2026" boven een artikel dat een wetswijziging van juli 2026 mist; (b) inhoudelijke wijzigingen op 29 en 30 november (commits `6099164`, `b91500e`) zonder nieuwe `updatedAt`, terwijl /redactie dat belooft; (c) de 180-dagenmarkering is alleen een rode kleur, geen tekst (`ArticleView.tsx:75`, WCAG 1.4.1); (d) begrippen en sitemap: `lastModified: now`. Repo bevat de artikelen sinds commit `758279b` van 2-11-2026; of ze op 1-10-2026 elders gepubliceerd waren, kon ik niet vaststellen. | C, O | P0 (a), P2 (b-d) |
| Structured data | Article + BreadcrumbList op artikelen, DefinedTerm op begrippen, HowTo op stappenplannen, alleen BreadcrumbList op tools (O). Article mist `author.url` naar /redactie, `about`/`mentions`, `citation`. FAQ-secties hebben geen FAQPage (terecht: Google toont FAQ-rich results sinds augustus 2023 alleen voor overheids- en zorgsites, R). HowTo levert bij Google geen rich result meer op; onschadelijk. Google zegt dat voor AI-overzichten en AI-modus geen speciale markup of AI-tekstbestanden nodig zijn (R); `llms.txt` is in de code eerlijk als experimenteel gemarkeerd. | C, O, R | P2 |
| Titels | Gedachtestreepje in `<title>` van 56 pagina's (38 begrippen, 18 tools) (O). | O, C | P2 QW |

## 6. Factcheck

### 6.1 Overzicht van gecontroleerde uitspraken

Classificatie: F feit, I interpretatie, V fictief voorbeeld, A advies, D definitie. Oordeel: ✓ klopt, ~ klopt deels / te stellig, ✗ onjuist of verouderd, ? niet te verifiëren.

| # | Uitspraak (kort) | Plaats | Klasse | Oordeel | Bron |
|---|---|---|---|---|---|
| 1 | AI-geletterdheid: organisaties "moeten ervoor zorgen dat ... voldoende kennis" | praktisch-ai-beleid:67, de-ai-gids:146 | F | ✗ sinds juli 2026 | R1, R2 |
| 2 | AI-geletterdheid "is een verplichting" | praktisch-ai-beleid:11, ai-roadmap:58 | F | ~ (nog steeds verplichting, andere inhoud) | R1 |
| 3 | "Je moet het kunnen aantonen", toets en registratie | praktisch-ai-beleid:70, de-ai-gids:146 | A/F | ~ (Commissie: geen certificaat nodig, interne registratie "kan") | R1 |
| 4 | Begrip ai-geletterdheid: omnibus juli 2026, geen niveau garanderen | glossary.ts:209 | F | ✓ | R1, R2 |
| 5 | Chatbot moet zeggen dat het AI is, "binnenkort vereist" | ai-voor-klantcontact:113 | F | ✗ verouderd (art. 50 lid 1 geldt sinds 2-8-2026; plicht ligt bij de aanbieder) | R3, R2 |
| 6 | AI-tekst publiceren zonder vermelding "juridisch in de meeste gevallen wel" | ai-zonder-je-merkstem:122 | F | ~ (art. 50 lid 4: tekst over zaken van algemeen belang, tenzij menselijke redactie) | R3 |
| 7 | Cv-beoordeling is hoog-risico | praktisch-ai-beleid:124 | F | ✓ (bijlage III punt 4) | R3-tekst AI-verordening |
| 8 | "ChatGPT Team" | praktisch-ai-beleid:26, chatgpt-claude-of-gemini:32 | F | ✗ heet sinds 29-8-2025 ChatGPT Business | R4 |
| 9 | ChatGPT "plug-ins" | chatgpt-claude-of-gemini:32 | F | ✗ plug-ins gestopt maart/april 2024 | R5 |
| 10 | Custom GPT's als manier om context vast te leggen | de-ai-gids:75, chatgpt-claude-of-gemini:65, tools.ts:28,30 | F | ✗ vanaf 11-12-2026 uitgefaseerd (standaarddatum; per werkruimte kan het verschillen), opvolger "plugins"; Projects blijven | R6 |
| 11 | Zakelijk abonnement "bij alle drie grofweg €20–30" | chatgpt-claude-of-gemini:75, wat-is-generatieve-ai:85, ai-tools-kiezen:126 | F | ~ ChatGPT Business en Claude Team $20 (jaar) tot $25 (maand) excl. btw; Gemini zit in Workspace vanaf €6,80 (Starter) / €13,60 (Standard) excl. btw | R4, R7, R8 |
| 12 | Zakelijke abonnementen sluiten training op je gegevens uit | chatgpt-claude-of-gemini:57 | F | ✓ (Claude Team "None by default", Workspace "not used to train") | R7, R8 |
| 13 | Consumentenaccounts: invoer kan standaard voor training worden gebruikt | chatgpt-claude-of-gemini:57 | F | ✓ (opt-out in instellingen) | R9 |
| 14 | MCP is open standaard van Anthropic, door meerdere partijen ondersteund | mcp-uitgelegd:104 | F | ✓, onvolledig: sinds 9-12-2025 ondergebracht bij Agentic AI Foundation (Linux Foundation) | R10 |
| 15 | Server biedt "tools en context" aan | mcp-uitgelegd:17, glossary.ts:157 | D | ✗ specificatie: tools, resources, prompts | R11 |
| 16 | Server van eigen leverancier met leesrechten "wel" veilig | mcp-uitgelegd:107 | I | ~ te stellig (spec waarschuwt voor exfiltratie en onbetrouwbare tool-annotaties) | R12 |
| 17 | Token ≈ driekwart woord in het Engels, Nederlands meer tokens | wat-is-een-llm:42, glossary.ts:42 | D/F | ✓ | R13 |
| 18 | Redeneermodellen "denken" in "zichtbare" tussenstappen | wat-is-een-llm:85,115 | F | ✗ ruwe denkstappen worden meestal niet getoond, alleen een samenvatting | R14 |
| 19 | "En het is een patroontaak, dus betrouwbaar." | wat-is-een-llm:97 | I | ✗ te stellig | I |
| 20 | Mira met bron erbij: "Juiste antwoorden." | wat-is-een-llm:52 | V | ~ belooft te veel; bron verkleint fouten, sluit ze niet uit (ook eigen begrip rag zegt dat) | glossary.ts:103 |
| 21 | Generatieve AI werkt "woord voor woord, pixel voor pixel" | wat-is-generatieve-ai:16-18 | D | ~ voor tekst ongeveer juist (tokens), voor veel beeldmodellen (diffusie) onjuist | I |
| 22 | Contextvenster-voorbeeld: 80 pagina's, "vergeet het begin" | glossary.ts:52 | V | ✗ 80 pagina's past in huidige vensters; het bekende effect betreft het midden, niet het begin (de eigen uitleg zegt dat ook) | R15 |
| 23 | Vier lagen "elk gebouwd op de vorige" (regels, ML, generatief, agents) | de-ai-gids:19 | D | ~ didactische vereenvoudiging; ML bouwt niet op regelsystemen | I |
| 24 | "Wie deze tien kent, heeft 90% van zijn tekstwerk afgedekt" | de-ai-gids:71 | F | ? verzonnen percentage | copyrichtlijn |
| 25 | "Eén zakelijke assistent dekt ... 80% van het werk" / "Negen van de tien keer" | ai-tools-kiezen:9, :63 | F | ? verzonnen percentage | copyrichtlijn |
| 26 | Conceptantwoorden "halveert bij de meeste teams de tijd per antwoord" | ai-voor-klantcontact:82, :116 | F | ✗ niet onderbouwd; grootste veldstudie vond gemiddeld circa 14 tot 15% meer opgeloste vragen per uur | R16 |
| 27 | "vaak 40–60%" valt weg bij conceptwerk | CostCalculator.tsx:66 | F | ? geen bron | copyrichtlijn |
| 28 | "één gewonnen uur per persoon per week (bij de meeste bedrijven een voorzichtige schatting)" | chatgpt-claude-of-gemini:75 | F | ? geen bron | copyrichtlijn |
| 29 | Terugverdientijd 20 min/week en een dag bouwen "meer dan een half jaar" | 10-processen:114 | F | ✗ 8 uur / 20 min = 24 weken, ruim vijf maanden | rekenkunde |
| 30 | Studio Noord: 2 uur per week terug, terugverdientijd bouwdag "drie weken" | 10-processen:127 | V | ✗ 8 uur / 2 uur = 4 weken | rekenkunde |
| 31 | Supabase gratis laag "ruim voldoende" voor interne tools | wat-kun-je-bouwen-met-lovable:112 | F | ~ gratis projecten pauzeren na een week zonder activiteit | R17 |
| 32 | Lovable gebruikt vaak Supabase; RLS moet aan | wat-kun-je-bouwen-met-lovable:50 | F/A | ✓ (CVE-2025-48757: 170 projecten zonder goede RLS) | R18 |
| 33 | Google AI Overviews als vorm van AI-zoeken | wat-is-geo:11 | F | ✓ in NL sinds 20-5-2025; AI-modus sinds oktober 2025 ontbreekt | R19 |
| 34 | Structured data zet je niet hoger, is verduidelijking | wat-is-geo:21,109 | F | ✓ en geen speciale markup nodig voor AI-functies | R20 |
| 35 | FAQ's "gemarkeerd als veelgestelde vragen in je gestructureerde gegevens" als onderdeel van de ideale pagina | seo-versus-geo:76 | A | ~ Google toont FAQ-rich results alleen voor overheids- en zorgsites | R21 |
| 36 | "AI-systemen leunen zwaar op Google Bedrijfsprofiel" | seo-versus-geo:108 | F | ? geldt aantoonbaar voor Googles eigen functies; voor ChatGPT, Perplexity, Copilot niet aangetoond | I |
| 37 | "Systemen indexeren opnieuw in weken, niet in dagen" | seo-versus-geo:111, :93 | F | ? geen bron, verschilt per systeem | I |
| 38 | Van Dijk "staat nu hoger in Google ... De tabel is het deel dat beide systemen het zwaarst wegen" | seo-versus-geo:80 | V met F-claim | ? algemene claim over weging zit verstopt in fictief voorbeeld | I |
| 39 | Bedrijf B "wordt genoemd, ook bij mensen die nooit op de link klikken" | wat-is-geo:43 | V | ~ als zekerheid geformuleerd, niet gelabeld als fictief (staat buiten ExampleBusiness) | I |
| 40 | Search Console: "AI-zichtbaarheid zie je hier niet" | tools.ts:304 | F | ~ verkeer uit AI-overzichten en AI-modus zit in het totaal onder "Web", niet apart | R20 |
| 41 | "Er is geen openbare dataset, geen gedeelde meetmethode" | seo-geo-benchmark:3 | F | ~ voor Nederlandse branchedata aannemelijk; sinds 10-2-2026 meet Bing Webmaster Tools citaties in Copilot | R22 |
| 42 | Mail "Wil je meedoen? ... zet 'deel geanonimiseerd met de benchmark' aan ... zodra die optie beschikbaar is" | seo-geo-benchmark:136 | F (product) | ? optie bestaat niet in de code; formulering eerlijk, maar belofte zonder datum | C |
| 43 | Scores kaart "gecontroleerd door twee personen onafhankelijk van elkaar" en "datum bovenaan" | ai-automation-map:68, :99 | F (proces) | ? niet aantoonbaar; kaart toont geen datum (`AutomationMap.tsx`) | C |
| 44 | Rechtenladder: lezen eerst, mens vóór onomkeerbare actie | wat-is-een-ai-agent:66-75 | A | ✓ in lijn met MCP-specificatie (mens kan tool-aanroepen weigeren) | R12 |
| 45 | Hallucinatie "geen storing maar een eigenschap" | wat-is-een-llm:23, glossary.ts:78 | I | ✓ verdedigbaar | I |
| 46 | Zelfservice-assistent: AI-verordening "vraagt" melding (download) | toonprofiel-klantcontact.md:88 | F | ✓ inclusief uitzondering | R3 |
| 47 | Verwerker en verwerkersovereenkomst art. 28 AVG | leveranciersvragen.md:15 | F | ✓ | AVG art. 28 |
| 48 | Vier ExampleBusiness-uitkomsten (Mira 20 min i.p.v. 2 uur, Van Dijk 1,5 uur naar 20 min, Studio Noord 20%→38%) | de-ai-gids:78, wat-is-generatieve-ai:43, wat-is-geo:68, seo-versus-geo:64 | V | Gelabeld "(fictief)" (`diagrams.tsx:186`), maar werken als impliciete tijd- en resultaatbelofte, die de copyrichtlijn uitsluit | copyrichtlijn |

Niet geverifieerd (eerlijk): Claude maakt geen beelden (tools.ts:47), Make rekent "per operatie" (tools.ts:138), Gemini "kwaliteit Nederlands wisselt" (chatgpt-claude-of-gemini:34), prijs Lovable, Midjourney en ElevenLabs-functies, de meeste uitspraken in de 37 downloads, en of de artikelen vóór 2-11-2026 al gepubliceerd waren.

### 6.2 Correcties

| # | Oorspronkelijke tekst | Probleem | Bron | Verbeterde formulering | Plaats |
|---|---|---|---|---|---|
| C1 | "Organisaties die AI-systemen gebruiken, moeten ervoor zorgen dat de mensen die ermee werken voldoende kennis hebben om het verantwoord te doen, passend bij hun rol en de systemen die ze gebruiken. Geldt sinds februari 2025, ook voor kleine bedrijven." | Oude tekst van artikel 4. Sinds de AI-omnibus (Verordening (EU) 2026/1744, in werking juli 2026) moeten aanbieders en gebruikers maatregelen nemen die AI-geletterdheid ondersteunen, zonder een bepaald niveau te hoeven garanderen. | R1, R2 | "Organisaties die AI-systemen gebruiken, nemen maatregelen om de AI-geletterdheid te ondersteunen van iedereen die er namens hen mee werkt, passend bij rol, ervaring en de systemen die ze gebruiken. De plicht geldt sinds februari 2025, ook voor kleine bedrijven. Sinds juli 2026 (de AI-omnibus) hoef je geen bepaald kennisniveau te garanderen, wel kunnen laten zien welke maatregelen je neemt." | `src/content/articles/praktisch-ai-beleid-voor-kleine-bedrijven.mdx:67` |
| C2 | "Er is geen keurmerk, geen certificaat dat je móet hebben. Je moet het kunnen aantonen. De praktische invulling: een kort leertraject voor iedereen die met AI werkt, een toets, en een registratie van wie wat heeft afgerond." | "Moet kunnen aantonen" en "toets" staan niet in de wet; de Commissie zegt dat een interne registratie kan. | R1 | "Er is geen keurmerk en geen certificaat nodig. Wel is het verstandig vast te leggen wat je doet: wie welke uitleg of training kreeg, en wanneer. Een kort leertraject met een registratie is voor een klein bedrijf een praktische manier om dat te laten zien." | idem `:70` |
| C3 | "AI-geletterdheid is een verplichting onder de AI-verordening. Leren en registreren is de praktische invulling." | Te kort door de bocht na de omnibus. | R1 | "De AI-verordening vraagt maatregelen die AI-geletterdheid ondersteunen. Leren en vastleggen wie wat leerde, is daar een praktische invulling van." | idem `:11` |
| C4 | "De Europese AI-verordening vraagt van organisaties dat medewerkers die met AI werken er voldoende kennis van hebben. Er hoort geen keurmerk bij; je moet het zelf kunnen aantonen. Een leerplan met toetsing en registratie is de praktische invulling." | Idem. | R1 | "De Europese AI-verordening vraagt van organisaties dat ze maatregelen nemen om de AI-geletterdheid van hun medewerkers te ondersteunen. Sinds juli 2026 hoef je geen bepaald niveau te garanderen en er hoort geen keurmerk bij. Een leerplan met oefening en een registratie van wie wat volgde, is een praktische invulling." | `de-ai-gids-voor-ondernemers.mdx:146` |
| C5 | "Dat is ook de praktische invulling van de AI-geletterdheidsplicht." | Idem, licht. | R1 | "Dat is ook een praktische invulling van de maatregelen voor AI-geletterdheid die de AI-verordening vraagt." | `ai-roadmap-voor-je-bedrijf.mdx:58` |
| C6 | "Bij niveau 3: ja, altijd. Dat is zowel de norm als binnenkort vereist." | Art. 50 lid 1 geldt sinds 2-8-2026; de plicht ligt bij de aanbieder van het systeem, met uitzondering als het overduidelijk is. | R3, R2 | "Bij niveau 3: ja, altijd, in het eerste bericht. Sinds 2 augustus 2026 eist de AI-verordening (artikel 50) dat systemen die rechtstreeks met mensen praten, laten weten dat het om AI gaat, tenzij dat al overduidelijk is. Die plicht ligt bij de leverancier van het systeem; jij kiest een tool die het goed doet en zet het in je eigen tekst." | `ai-voor-klantcontact.mdx:113` |
| C7 | "Juridisch in de meeste gevallen wel; de verantwoordelijkheid blijft bij jou." | Onvolledig: art. 50 lid 4. | R3 | "Meestal wel. Uitzondering: publiceer je met AI gemaakte tekst om het publiek te informeren over zaken van algemeen belang, dan vraagt de AI-verordening (artikel 50) sinds augustus 2026 dat je dat meldt, tenzij een mens de tekst redactioneel heeft gecontroleerd en iemand er redactionele verantwoordelijkheid voor draagt. De verantwoordelijkheid voor wat je publiceert, blijft altijd bij jou." | `ai-zonder-je-merkstem-kwijt-te-raken.mdx:122` |
| C8 | "\"ChatGPT Team via het bedrijfsaccount\" is een regel." | Productnaam sinds 29-8-2025 ChatGPT Business. | R4 | "\"ChatGPT Business via het bedrijfsaccount\" is een regel." | `praktisch-ai-beleid-voor-kleine-bedrijven.mdx:26`; ook "Team- of Enterprise-abonnement" in `chatgpt-claude-of-gemini.mdx:32` → "Business- of Enterprise-abonnement" |
| C9 | "Breedste ecosysteem: plug-ins, custom GPT's, beeld, stem" | Plug-ins bestaan sinds 2024 niet meer; custom GPT's worden uitgefaseerd. | R5, R6 | "Breed ecosysteem: koppelingen met andere apps, projecten, beeld en stem" | `chatgpt-claude-of-gemini.mdx:32` |
| C10 | "ChatGPT heeft Projects en custom GPT's, Claude heeft Projects, Gemini heeft Gems." | Custom GPT's stoppen (standaard 11-12-2026). | R6 | "ChatGPT en Claude hebben Projects, Gemini heeft Gems." | `chatgpt-claude-of-gemini.mdx:65`; idem `de-ai-gids-voor-ondernemers.mdx:75`; `tools.ts:28,30` ("herbruikbare 'GPT's'" → "projecten met vaste context") |
| C11 | "Een zakelijk abonnement per persoon kost bij alle drie grofweg €20–30 per maand. Voor een team van vijf is dat €100–150 per maand. Zet dat tegenover één gewonnen uur per persoon per week (bij de meeste bedrijven een voorzichtige schatting), en de rekensom is snel gemaakt." | Gemini zit in Workspace-abonnementen vanaf €6,80; ChatGPT Business en Claude Team $20 tot $25 excl. btw. "Bij de meeste bedrijven" is niet onderbouwd. Ook strijdig met "We vermelden bewust geen prijzen" op elke toolpagina. | R4, R7, R8 | "De prijzen veranderen; controleer ze op de site van de aanbieder. Eind 2026 kost een zakelijk account bij ChatGPT en Claude rond de 20 tot 25 dollar per persoon per maand, exclusief btw. Gemini zit in de meeste Google Workspace-abonnementen. Reken zelf: hoeveel tijd kost de taak nu, en wat is een uur van jou waard?" | `chatgpt-claude-of-gemini.mdx:75`; vergelijkbaar `wat-is-generatieve-ai.mdx:85`, `ai-tools-kiezen-zonder-20-abonnementen.mdx:126` |
| C12 | "Tijd per antwoord (dit halveert bij de meeste teams)." en "Niveau 2 halveert bij de meeste teams de tijd per antwoord." | Niet onderbouwd; veldonderzoek vond veel kleinere gemiddelde winst. | R16 | ":82 → "Tijd per antwoord, vóór en na." :116 → "Dat verschilt sterk per team en per soort vraag. In een groot onderzoek bij een klantenservice losten medewerkers met een AI-assistent gemiddeld ongeveer 15% meer vragen per uur op, met de grootste winst bij nieuwe medewerkers. Meet het zelf: tijd per mail vóór, tijd per mail na vier weken."" | `ai-voor-klantcontact.mdx:82`, `:116` |
| C13 | "Eén zakelijke assistent dekt bij de meeste bedrijven 80% van het werk." | Verzonnen percentage. | copyrichtlijn | "Voor de meeste taken van een klein bedrijf is één zakelijke assistent genoeg." | `ai-tools-kiezen-zonder-20-abonnementen.mdx:9`; idem "Negen van de tien keer" `:63` → "Vaak is het resultaat goed genoeg" |
| C14 | "Wie deze tien kent, heeft 90% van zijn tekstwerk afgedekt." | Verzonnen percentage. | copyrichtlijn | "Met deze tien dek je het grootste deel van je dagelijkse tekstwerk." | `de-ai-gids-voor-ondernemers.mdx:71` |
| C15 | "Het percentage dat wegvalt is bij conceptwerk (mails, offertes) vaak 40–60%" | Geen bron; stuurt de schuifregelaar. | copyrichtlijn | "Hoeveel wegvalt, verschilt per taak. Meet het een week: bij conceptwerk blijft er altijd lees- en controletijd over. Volledig automatiseren laat meer wegvallen, maar dan stijgen risico en controlelast." | `src/components/tools/CostCalculator.tsx:66` |
| C16 | "...en de rekensom is snel gemaakt" / "Tijdwinst: een half uur per dag voor wie de inbox beheert." | Tijdwinstbelofte zonder meting. | copyrichtlijn | "Meet vooraf hoe lang sorteren nu duurt; dat is je nulmeting." | `10-processen-die-een-klein-bedrijf-kan-automatiseren.mdx:31` |
| C17 | "Als een proces 20 minuten per week kost en de bouw een dag, is de terugverdientijd meer dan een half jaar." | 8 uur gedeeld door 20 minuten per week = 24 weken. | rekenkunde | "...is de terugverdientijd bijna zes maanden, en dan heb je onderhoud nog niet meegeteld." | idem `:114` |
| C18 | "De terugverdientijd van de bouwdag: drie weken." | 8 uur / 2 uur per week = 4 weken. | rekenkunde | "De terugverdientijd van de bouwdag: ongeveer vier weken." | idem `:127` |
| C19 | "**Redeneermodellen** \"denken\" eerst in zichtbare tussenstappen vóór ze antwoorden." | Ruwe denkstappen worden meestal niet getoond. | R14 | "**Redeneermodellen** werken eerst tussenstappen uit vóór ze antwoorden. Vaak zie je daar alleen een samenvatting van." | `wat-is-een-llm.mdx:85`, ook `:115` |
| C20 | "Dit is de goedkoopste kwaliteitscontrole die er bestaat. En het is een patroontaak, dus betrouwbaar." | Patroontaak is betrouwbaarder, niet betrouwbaar; het model kan gaten missen of verzinnen. | I | "Dit is een goedkope eerste kwaliteitscontrole. Het is een patroontaak, dus het model doet het meestal goed, maar het kan ook iets missen. Jij blijft de laatste lezer." | `wat-is-een-llm.mdx:97` |
| C21 | "Patroontaak, met bron. Juiste antwoorden." | Overbelofte; eigen begrip RAG zegt het tegenovergestelde. | glossary.ts:103 | "Patroontaak, met bron. Veel betrouwbaarder, en ze kan elke uitspraak controleren tegen de zin die het model citeert." | `wat-is-een-llm.mdx:52` |
| C22 | "...welke pixels bij \"kat in het zonlicht\" horen... Woord voor woord, pixel voor pixel." | Veel beeldmodellen maken het hele beeld in stappen uit ruis, niet pixel voor pixel. | I | "...welke beelden bij \"kat in het zonlicht\" passen... Een taalmodel doet dat stukje tekst voor stukje tekst; een beeldmodel bouwt het hele beeld in stappen op." | `wat-is-generatieve-ai.mdx:16-18` |
| C23 | Voorbeeld contextvenster: "Je plakt een rapport van 80 pagina's en vraagt naar pagina 3; het model 'vergeet' het begin." | 80 pagina's past in huidige vensters; onderzoek toont vooral verlies in het midden. Spreekt de eigen uitleg tegen. | R15 | "Je plakt een rapport van 300 pagina's en een lange mailwisseling; wat in het midden staat, gebruikt het model minder goed dan wat aan het begin of eind staat." | `src/content/glossary.ts:52` |
| C24 | "Wat de server aanbiedt, heet **tools** (dingen die de assistent kan doen) en **context** (informatie die de assistent kan lezen)." | Specificatie kent tools, resources en prompts. | R11 | "Wat de server aanbiedt, heet **tools** (dingen die de assistent kan doen), **resources** (informatie die de assistent kan lezen) en **prompts** (vaste opdrachten die jij kunt kiezen)." | `mcp-uitgelegd.mdx:17`; `glossary.ts:157`; ook cursusles "Host, client, server, tools en context" (melden aan onderzoeker E) |
| C25 | "Een server van je eigen leverancier met leesrechten op je documentatie wel." | Te stellig: ook leesrechten kunnen gegevens laten weglekken als een assistent tegelijk andere tools heeft. | R12 | "Een server van je eigen leverancier met alleen leesrechten op je documentatie is een verstandig begin. Let er wel op dat de assistent niet tegelijk vrij kan versturen of publiceren, en laat elke aanroep zien." | `mcp-uitgelegd.mdx:107` |
| C26 | "Het is een open standaard, oorspronkelijk gepubliceerd door Anthropic, en wordt inmiddels door meerdere partijen ondersteund." | Onvolledig. | R10 | "Het is een open standaard, in 2024 gepubliceerd door Anthropic en sinds december 2025 ondergebracht bij de Agentic AI Foundation van de Linux Foundation. OpenAI, Google en Microsoft ondersteunen het ook." | `mcp-uitgelegd.mdx:104` |
| C27 | "...de database (Supabase) heeft een gratis laag die voor interne tools ruim voldoende is." | Gratis projecten pauzeren na een week zonder activiteit. | R17 | "...de database (Supabase) heeft een gratis laag die voor een prototype volstaat. Let op: een gratis project wordt gepauzeerd als het een week niet gebruikt is; voor een tool waar je team op rekent, neem je een betaald abonnement." | `wat-kun-je-bouwen-met-lovable.mdx:112` |
| C28 | "Juist. Lokale vragen ... hebben minder concurrentie en AI-systemen leunen zwaar op Google Bedrijfsprofiel en consistente NAW-gegevens." | Alleen voor Googles eigen functies aannemelijk. | I | "Ja. Lokale vragen hebben vaak minder concurrentie. Googles AI-functies gebruiken je Google Bedrijfsprofiel; andere assistenten halen lokale gegevens uit eigen bronnen. Zorg dat naam, adres en telefoon overal hetzelfde zijn." | `seo-versus-geo.mdx:108` |
| C29 | "Systemen indexeren opnieuw in weken, niet in dagen." | Geen bron, verschilt per systeem. | I | "Hoe snel een wijziging doorwerkt, verschilt per systeem en is niet openbaar. Meet maandelijks en trek na drie metingen pas conclusies." | `seo-versus-geo.mdx:111` (en `:93`) |
| C30 | "Drie tot vijf echte vragen met korte antwoorden, gemarkeerd als veelgestelde vragen in je gestructureerde gegevens." | Google toont FAQ-rich results alleen nog voor overheids- en zorgsites. | R21 | "Drie tot vijf echte vragen met korte antwoorden. FAQ-opmaak in je gestructureerde gegevens mag, maar levert bij Google voor de meeste sites geen extra weergave meer op." | `seo-versus-geo.mdx:76` |
| C31 | "De pagina staat nu hoger in Google op de oude zoekterm én wordt geciteerd ... De tabel is het deel dat beide systemen het zwaarst wegen." | Algemene claim over weging, verstopt in fictief voorbeeld. | I | "...De tabel met eigen cijfers is het deel dat geen concurrent kan kopiëren." | `seo-versus-geo.mdx:80` |
| C32 | "B wordt genoemd, ook bij mensen die nooit op de link klikken." | Zekerheid in een niet-gelabeld voorbeeld. | I | "B maakt meer kans om genoemd te worden, ook bij mensen die nooit op de link klikken." | `wat-is-geo.mdx:43` |
| C33 | "AI Overviews bovenaan Google, ChatGPT met zoekfunctie, Perplexity, Copilot." | AI-modus ontbreekt (in Nederland sinds oktober 2025). | R19 | "AI-overzichten bovenaan Google, de AI-modus van Google, ChatGPT met zoekfunctie, Perplexity, Copilot." | `wat-is-geo.mdx:11` |
| C34 | "AI-zichtbaarheid zie je hier niet" | Half waar. | R20 | "Klikken uit AI-overzichten en de AI-modus tellen mee in het totaal, maar zijn niet apart te zien; of je genoemd wordt zonder klik, zie je hier niet." | `src/content/tools.ts:304` |
| C35 | Direct antwoord roadmap: "meet waar je staat (verkennen, adopteren, integreren, opschalen) ... Nu (deze maand), Volgende (dit kwartaal) en Later (dit jaar)" | Beschrijft een ander artikel dan de tekst. | C | "Een AI-roadmap maak je in vier fasen: inventariseer welke tools er zijn en waar wekelijks tijd verloren gaat, bewijs met één quick win dat het werkt, leg structuur vast (beleid, gedeelde context, leertraject) en schaal daarna op met één project per kwartaal. Elke fase heeft een toegangseis voor de volgende." Beschrijving: "Van losse experimenten naar vier fasen met toegangseisen: inventariseren, quick win, structuur, opschalen." | `src/content/articles.ts:251,259` |
| C36 | Beschrijving content-maand: "Eén opname, één stemprofiel, één hergebruikmatrix. Zo wordt een kwartier praten een maand publiceren..." | Tekst: 5 tot 10 minuten dicteren, geen hergebruikmatrix, geen clips. | C | "Eén kernidee, een dictaat van tien minuten en je stemprofiel. Zo wordt één middag per maand een maand aan posts, nieuwsbrief en reeks, zonder dat het als een machine klinkt." | `src/content/articles.ts:238,245` |
| C37 | Stappenplan beleid: "Rood: nooit (persoonsgegevens klanten, medisch, financieel, geheimen)." en "Oranje: alleen in zakelijke omgeving (interne documenten)." | Strijdig met artikel (klantnamen = oranje). | C | "Oranje: alleen in de zakelijke omgeving met verwerkersovereenkomst (klantnamen, e-mails, offertes, interne cijfers). Rood: nooit (bijzondere persoonsgegevens zoals gezondheid, BSN, wachtwoorden, financiële gegevens van klanten, alles onder geheimhouding)." | `src/content/playbooks.ts:152` |
| C38 | Keuzehulp, gevoeligheid "hoog" + budget > 0: geen waarschuwing | Strijdig met eigen beleid (rood = nooit) en AVG art. 9. | C, O | Waarschuwing toevoegen: "Bijzondere persoonsgegevens (gezondheid, BSN, strafrechtelijk) horen ook in een zakelijk account niet zonder meer thuis. Laat ze weg of anonimiseer, en vraag advies als het niet anders kan." | `src/components/tools/ToolMatrix.tsx:29` |
| C39 | "Explore is gratis; de eerste les van elke cursus ook." | "Explore" is uit het aanbod (copyrichtlijn); "eerste les van elke cursus" klopt niet met de lijst gratis lessen. | C | "Begin gratis. In elke cursus is minstens één les gratis." | `src/components/content/ArticleView.tsx:145` |

Bronnen:

- R1 Europese Commissie, AI Literacy Questions & Answers: https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers ("There is no need for a certificate"; omnibus: "no specific – or 'sufficient' - level is mandated", in werking medio juli 2026).
- R2 Verordening (EU) 2026/1744 (Digital Omnibus on AI), ELI http://data.europa.eu/eli/reg/2026/1744/oj; EUR-Lex https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AL_202601744. EUR-Lex liet zich niet automatisch lezen; publicatie 24-7-2026, inwerkingtreding 27-7-2026 en Annex III vanaf 2-12-2027 via secundaire samenvatting https://www.nicfab.eu/en/posts/digital-omnibus-ai-official-journal/ . Te verifiëren in het Publicatieblad.
- R3 AI-verordening artikel 50 (tekst): https://artificialintelligenceact.eu/article/50/ (lid 1 aanbieders, lid 4 gebruiksverantwoordelijken met redactie-uitzondering). Officiële tekst: Verordening (EU) 2024/1689, https://eur-lex.europa.eu/eli/reg/2024/1689/oj .
- R4 OpenAI Help, ChatGPT Business overview: https://help.openai.com/en/articles/8792828-chatgpt-business-overview (hernoemd 29-8-2025; $25 maand, $20 jaar).
- R5 OpenAI Community, "Plugin Store and New Chats With Plugins - Closed March 19 2024": https://community.openai.com/t/plugin-store-and-new-chats-with-plugins-closed-march-19-2024/689877 (secundair, verwijst naar OpenAI-helpartikel 8988022).
- R6 OpenAI Help, Custom GPT retirement and migration FAQ: https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq ("Dec 11, 2026: Standard scheduled retirement"; tijdlijn genoemd voor Enterprise, andere werkruimtes kunnen afwijken).
- R7 Anthropic, Claude pricing: https://claude.com/pricing (Team standaard $20 jaar / $25 maand, minimaal 2 plaatsen, training "None by default").
- R8 Google Workspace pricing: https://workspace.google.com/pricing (Starter €6,80, Standard €13,60, Plus €21,10 excl. btw, Gemini inbegrepen; "company data is not used to train models").
- R9 OpenAI, ChatGPT pricing: https://chatgpt.com/pricing (opt-out voor training bij Free/Go/Plus/Pro).
- R10 Anthropic, Donating the Model Context Protocol and establishing the Agentic AI Foundation: https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation (9-12-2025).
- R11 MCP-specificatie, Server overview: https://modelcontextprotocol.io/specification/2025-06-18/server (Prompts, Resources, Tools).
- R12 MCP-specificatie, Tools: https://modelcontextprotocol.io/specification/2025-06-18/server/tools (mens moet aanroepen kunnen weigeren; tool-annotaties onbetrouwbaar tenzij van vertrouwde server; risico op exfiltratie).
- R13 OpenAI Help, What are tokens: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them (niet opnieuw geopend; gangbare vuistregel 1 token ≈ ¾ woord).
- R14 OpenAI, Learning to reason with LLMs: https://openai.com/index/learning-to-reason-with-llms/ ("decided not to show the raw chains of thought to users").
- R15 Liu e.a., Lost in the Middle: How Language Models Use Long Contexts, https://arxiv.org/abs/2307.03172 (niet opnieuw geopend in deze audit).
- R16 Brynjolfsson, Li, Raymond, Generative AI at Work, Quarterly Journal of Economics 140(2), 2025, https://academic.oup.com/qje/article/140/2/889/7990658 ; werkpaper https://www.nber.org/papers/w31161 (14% gemiddeld, 34% bij nieuwe medewerkers; QJE-versie 15%).
- R17 Supabase pricing: https://supabase.com/pricing ("Free projects are paused after 1 week of inactivity").
- R18 NVD, CVE-2025-48757: https://nvd.nist.gov/vuln/detail/CVE-2025-48757 (onvoldoende RLS in door Lovable gegenereerde sites).
- R19 Google Nederland, AI-overzichten in het Nederlands: https://blog.google/intl/nl-nl/product/zoeken-kijken/googlen-is-nu-nog-eenvoudiger-met-ai-overzichten-in-het-nederlands/ ; AI-modus: https://blog.google/intl/nl-nl/product/zoeken-kijken/de-ai-modus-komt-naar-google-zoeken-in-nederland/ .
- R20 Google Search Central, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features (verkeer telt mee in Search Console onder "Web"; geen speciale optimalisatie of markup nodig).
- R21 Google Search Central Blog, Changes to HowTo and FAQ rich results (augustus 2023): https://developers.google.com/search/blog/2023/08/howto-faq-changes .
- R22 Bing Webmaster Blog, Introducing AI Performance in Bing Webmaster Tools (10-2-2026): https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview .
- AVG artikel 28: Verordening (EU) 2016/679, https://eur-lex.europa.eu/eli/reg/2016/679/oj (niet opnieuw geopend).

## 7. Overige bevindingen met prioriteit

| # | Bevinding | Bewijs | Herkomst | Prio | Soort |
|---|---|---|---|---|---|
| K1 | AI-geletterdheid in drie artikelen verouderd en tegenstrijdig met eigen begrip en cursus 9; controlestempel 1-10-2026 suggereert dat het klopt | C1 t/m C5; live bevestigd op human-ahead.vercel.app | C, O, R | P0 | QW + CR |
| K2 | Keuzehulp geeft bij bijzondere gegevens geen waarschuwing | C38, screenshot | O, C | P0 | QW |
| K3 | Geen bronnen in artikelen; Article-type heeft geen `sources`-veld, terwijl `SourceRef` voor lessen al bestaat (`src/content/types.ts:45,56`) | `grep http = 0` | C | P1 | T + CR |
| K4 | Verouderde productfeiten (Team, plug-ins, custom GPT's, prijzen) | C8 t/m C11 | R | P1 | CR |
| K5 | Verzonnen of onvoldoende onderbouwde percentages en tijdwinst | C12 t/m C18 | C, R | P1 | CR |
| K6 | Direct antwoord en beschrijving passen niet bij de tekst (roadmap, content-maand) | C35, C36 | C | P1 | QW |
| K7 | Blog bevat geen actualiteit; Gidsen is een categoriefilter op dezelfde stukken | §3 | C, O | P1 | SO |
| K8 | Stappenplan en artikel tegenstrijdig over persoonsgegevens; drie versies van de zes blokken | §4.1 | C | P1 | CR |
| K9 | Geen in-tekst-links; geen links naar passende gratis les of sjabloon | §2.1, §4.3 | C | P1 | CR + SO |
| K10 | Woordkeus botst met copyrichtlijn van 29-11: "zo min mogelijk rechten" (least privilege), "logboek" (logs), "onderwerpautoriteit" (topical authority), "invoer/resultaat" (input/output) | `mcp-uitgelegd.mdx:33,76`, `wat-is-een-ai-agent.mdx:71,73,88`, `wat-is-geo.mdx:35`, `AutomationMap.tsx:18,55,57`, `glossary.ts` workflow | C | P2 | CR |
| K11 | Gedachtestreepjes in zichtbare tekst en titels | 56 `<title>`'s; `ToolMatrix.tsx:37,83`; `GeoChecklist.tsx:18`; `CostCalculator.tsx:59`; use-cases (O: 2) | O, C | P2 | QW |
| K12 | "Explore" in artikelzijbalk | C39 | C | P2 | QW |
| K13 | Geen zoekfunctie of filter op /blog, /glossary, /tools | crawl `search=false` | O | P2 | SO |
| K14 | Inhoudsopgave op mobiel onder het artikel | `ArticleView.tsx:130` | C | P2 | T |
| K15 | Article-JSON-LD op /guides heeft /guides-url; author-url /about | `ArticleView.tsx:56`, `seo.ts:79` | C, O | P2 | T |
| K16 | `updatedAt` niet bijgewerkt na inhoudelijke wijzigingen; geen correctievermeldingen ondanks belofte op /redactie | git `6099164`, `b91500e` | C | P2 | S (proces) |
| K17 | Begrippen zonder datum; sitemap `now` | `sitemap.ts:54` | C | P2 | T |
| K18 | Procesclaims die niet aantoonbaar zijn ("twee personen onafhankelijk", "datum bovenaan", "reageren binnen één werkdag") | `ai-automation-map-voor-het-mkb.mdx:68,99`; `/redactie` | C | P2 | CR |
| K19 | 180-dagenmarkering alleen als kleur | `ArticleView.tsx:75` | C | P3 | T |
| K20 | ElevenLabs in categorie Video | `tools.ts:224` | C | P3 | QW |

## 8. Scores en onderbouwing

| Onderdeel | Score | Onderbouwing |
|---|---|---|
| 4 Contentkwaliteit (kennisplatform) | 6 | Didactisch sterk en consistent (direct antwoord, denkregels, fictieve maar herkenbare voorbeelden, concrete stappen), maar geen bronnen, één sjabloon voor alles, dunne begrippen en stappenplannen, en drie overlappende clusters. |
| 5 Feitelijke betrouwbaarheid (kennisplatform) | 5 | Kernuitleg over LLM's, agents en GEO klopt grotendeels, maar een verouderde wettelijke claim onder een recent controlestempel, verouderde productnamen, zes onbewezen percentages en interne tegenstrijdigheden ondermijnen precies de betrouwbaarheid die het platform verkoopt. |
| 6 Informatiearchitectuur | 5 | Duidelijk menu "Kennis" en sjabloonlinks naar cursus en begrippen, maar Blog en Gidsen zijn dezelfde set, er is geen zoekfunctie of filter, geen in-tekst-links, de tools-sectie mengt reviews en rekenhulpen, en lessen linken niet terug. |

## 9. Wat ik niet kon testen of verifiëren

- Geen gebruikersonderzoek: begrijpelijkheid (B1/B2), conversie van artikel naar les en vertrouwen zijn expertoordelen (V).
- EUR-Lex was niet automatisch leesbaar; de omnibus-data komen uit de Commissie-Q&A en een secundaire bron met ELI. Controleer de definitieve tekst van Verordening (EU) 2026/1744 vóór publicatie van C1 t/m C6.
- De 37 downloads heb ik alleen steekproefsgewijs gecontroleerd op juridische claims.
- Niet geverifieerd: Claude zonder beeldgeneratie, Make-prijsmodel, Lovable-prijs, Gemini-kwaliteit in het Nederlands, of artikelen vóór 2-11-2026 al online stonden.
- Live site alleen steekproef (twee pagina's bevestigen dezelfde inhoud); de volledige browserronde is op de lokale productie-build gedaan.
- De interactieve automatiseringskaart, GEO-checklist en calculator heb ik geopend en uitgelezen; alleen de keuzehulp heb ik met een specifieke invoercombinatie doorlopen.

Screenshots: `img/kp-artikel-ai-beleid-hero.jpg`, `img/kp-gidsen-overzicht.jpg`, `img/kp-keuzehulp-gevoelig.jpg`, `img/kp-mobiel-gids-hero.jpg`, `img/kp-mobiel-automatiseringskaart.jpg`.
