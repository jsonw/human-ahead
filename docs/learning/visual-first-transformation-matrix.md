# Visual-first transformatie: matrix en volgorde

Stand: 25 november 2026. De gegenereerde matrix per les staat in [visual-transformation-matrix.md](visual-transformation-matrix.md) (`scripts/transformation-matrix.ts`; niet met de hand bewerken). Dit document is de strategische laag erbovenop: de regel per lessoort, de standaard waar elke les aan moet voldoen, de stand per cursus en de volgorde.

## De regel: geen les zonder visueel verhaal

Elke les krijgt één van vijf vormen. De keuze volgt uit de lessoort (`kind`) en het leerdoel, niet uit wat er toevallig aan componenten in de tekst staat.

| Lessoort | Doelvorm | Wat het podium doet | Wat de tekst nog doet |
|---|---|---|---|
| read, explain | **Scène** (6–8 stappen) | De uitleg: begrippen komen één voor één binnen, verbindingen zeggen wat er gebeurt (stroom/richting/uitwisseling/hoort bij), een check toetst het kernbegrip, de samenvatting toont alles | Verdieping: codeblokken, TryIt, PromptBlock, extra voorbeelden |
| exercise | **Scène met bouwstappen** of **Lab** | Bouwstappen als scènestappen met de beslissing als check; een lab als het begrip een instelbare parameter heeft (temperatuur, aandacht, drempel) | Checklist "Klaar als", Wat je bewaart |
| project | **Scène "hoe de onderdelen samenhangen"** + werkboek (DOCX) | De deliverables als objecten, de afhankelijkheden als `dependency`, de test als check | Het werkboek als materiaal; testverslag |
| watch-me-build, build-with-me | **Video + scène van het resultaat** | De architectuur van wat gebouwd wordt, zodat de kijker de video kan volgen | De schermopname (volgt), stappenlijst |
| teardown | **Interactieve vergelijking** | Twee lanen met dezelfde objecten; een keuze wisselt de variant en toont meetwaarden | Het geanalyseerde voorbeeld |
| quick-win | **Korte scène** (4–5 stappen) | Van probleem naar resultaat in één keten | De opdracht om het zelf te doen |

Wat niet meer mag: een les die alleen uit tekst bestaat, of waarvan de visual een generiek `ConceptDiagram`/`WorkflowMap` is dat de tekst herhaalt in plaats van vervangt.

## De standaard (vier referentielessen)

`src/content/scenes/visual-first-standard.ts` bevat vier scènes die laten zien hoe een les eruitziet als de uitleg ín het podium zit en de tekst alleen nog verdiept:

| Les | Scène | Wat het laat zien |
|---|---|---|
| Waarom AI geen database of zoekmachine is (01) | `opzoeken-versus-voorspellen` | Dezelfde vraag aan drie gereedschappen; `arrow` voor "wijst naar bronnen", `dependency` voor "antwoord hoort bij verzonnen" |
| Organization, Article, Course en Breadcrumb (03) | `schema-types-in-de-praktijk` | Vier types als objecten op één pagina; `@id`-verwijzingen als `arrow`, "hoort op de pagina" als `dependency`; de crawler leest (`flow`) |
| Multimodale AI (01) | `multimodaal-vier-ingangen` | Vier ingangen, één model; lezen is `flow`, maken is `arrow` (richting, geen overdracht) |
| Een nulmeting doen en vastleggen (03) | `nulmeting-in-vier-stappen` | Een oefenles als bouwstappen; protocol en agenda als `dependency`, drie herhalingen als `exchange`-achtige request/response |

Per referentieles is vastgelegd welke tekstdelen de scène vervangt (De kern, Zo werkt het, Voorbeeld, Samengevat) en welke in de Verdieping blijven (code, TryIt, Checklist, Controleer jezelf). Zie de storyboards in `lesson-storyboards/`.

Criteria waar elke nieuwe scène aan voldoet: `objective` ingevuld; 6–8 stappen met `phase` (idee/techniek/probleem/voorbeeld/check/samenvatting); elke verbinding een bewuste `kind`; het bedrijfsvoorbeeld als `sub`-label en callout; één check met `correct: true` en een `note` op beide opties; 0 lay-outproblemen in `scene-layout-check`; de lesbody zonder herhaling van wat de scène zegt.

## Stand per cursus

| Cursus | Lessen | Met scène | Nog tekst | Prio 1 | Prio 2 |
|---|---:|---:|---:|---:|---:|
| AI voor ondernemers | 21 | 7 (+1 lab-les) | 13 | 0 | 2 |
| Werken met AI-assistenten | 21 | 7 | 14 | 0 | 2 |
| SEO + GEO | 39 | 13 | 26 | 1 | 1 |
| AI Marketing | 18 | 6 | 12 | 0 | 0 |
| AI Content Engine | 14 | 7 | 7 | 0 | 0 |
| Automatiseren | 18 | 7 | 11 | 0 | 0 |
| Bouwen met AI | 14 | 7 | 7 | 0 | 0 |
| AI voor klantcontact & KCC | 13 | 8 | 5 | 0 | 0 |
| AI Operating System | 14 | 7 | 7 | 0 | 0 |
| **Totaal** | **172** | **69** | **102** | **1** | **5** |

Lab-lessen: "Machine learning, generatieve AI en LLM's" (vier labs) en "Hallucinaties, waarschijnlijkheid en betrouwbaarheid" (PatternOrFact, in deze ronde). Videolessen (13): schermopname volgt; de placeholder zegt dat.

Van de 102 lessen zonder scène vallen er 41 in het patroon *praktische workflow* (oefen- en projectlessen), 19 *stapsgewijze uitleg*, 19 *interactieve vergelijking*, 10 *geanimeerd proces*, 6 *systeemarchitectuur*, 5 *beslisboom*, 3 *interactieve simulatie*.

## Volgorde

| Golf | Wat | Omvang | Waarom eerst |
|---|---|---:|---|
| 0 (gedaan) | Leadles van elke module (56 gegenereerde scènes), 8 handgeschreven scènes, normscène, 4 referentielessen, 5 labs | 69 + 2 | Elke module heeft een animatie; de standaard staat |
| 1 | Prio 1 en 2: `wat-is-geo-en-wat-verandert-er-werkelijk`, de gratis lessen van cursus 01 en 02 die nog tekst zijn, de twee prio-2-lessen per cursus 01/02 | 7 | Gratis lessen zijn de funnel; cursus 01/02 zijn de instap |
| 2 | Rest van cursus 01 en 02 (read/explain → scène; exercise → bouwstappen) | 20 | Meeste lezers beginnen hier |
| 3 | SEO + GEO (grootste cursus; veel vergelijkingen en teardowns) | 25 | Flagship, meeste betaalde lezers |
| 4 | Marketing, Content, Automatiseren | 30 | Procesrijk: geanimeerd proces en architectuur |
| 5 | Bouwen, Klantcontact, Operating System | 19 | Veel projectlessen: scène + werkboek |

Per golf: scènes schrijven met `buildScene` (één bestand per cursus), `kind` per verbinding, `scene-layout-check` op 0, storyboards en matrix regenereren, lesbody inkorten tot Verdieping, e2e-steekproef per cursus. Doorlooptijd per scène op basis van golf 0: ongeveer een half uur schrijven plus review; een golf van 25 is een werkweek.

## Wat de tekstles intussen krijgt

Tot een les aan de beurt is, staat hij in hetzelfde kader als een scèneles: lesbalk met stappillen (de koppen van de les), de boom, het paneel met de afronding. De generieke diagrammen blijven staan tot de scène ze vervangt; ze worden niet "even" vervangen door een andere generieke visual.
