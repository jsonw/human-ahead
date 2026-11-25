# Visual-first transformatie: matrix en volgorde

Stand: 25 november 2026, einde van de dag: elke les heeft een visuele kern. De gegenereerde matrix per les staat in [visual-transformation-matrix.md](visual-transformation-matrix.md) (`scripts/transformation-matrix.ts`; niet met de hand bewerken). Dit document is de strategische laag erbovenop: de regel per lessoort, de standaard waar elke les aan moet voldoen, de stand per cursus en de volgorde.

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

Alle 172 lessen hebben een visuele kern: 170 een eigen scène, 2 een set labs ("Machine learning, generatieve AI en LLM's" met vier labs, "Hallucinaties, waarschijnlijkheid en betrouwbaarheid" met PatternOrFact). De 101 scènes van golf 1 tot en met 5 staan per cursus in `src/content/scenes/lessons/`, gekoppeld via `scene` + `version: 2` op de les. Elk heeft 6 tot 8 stappen, precies één check en een samenvatting, en is door de schrijver in de browser nagelopen op 1280 en 390 px.

| Cursus | Lessen | Scène | Labs |
|---|---:|---:|---:|
| AI voor ondernemers | 21 | 19 | 2 |
| Werken met AI-assistenten | 21 | 21 | 0 |
| SEO + GEO | 39 | 39 | 0 |
| AI Marketing | 18 | 18 | 0 |
| AI Content Engine | 14 | 14 | 0 |
| Automatiseren | 18 | 18 | 0 |
| Bouwen met AI | 14 | 14 | 0 |
| AI voor klantcontact & KCC | 13 | 13 | 0 |
| AI Operating System | 14 | 14 | 0 |
| **Totaal** | **172** | **170** | **2** |

De lestekst staat bij elke scèneles als "Verdieping" in de afrondingsstap. Waar de tekst een schermopname noemde, heet dat nu "bouwles"; de opnames zelf volgen.

## Kwaliteitsregels die de bouwer afdwingt

Tijdens het schrijven bleek dat de oude controle (botsingen zonder ondertitels) niet ving wat een lezer ziet. Daarom kiest `buildScene` nu zelf de opstelling, en bewaken `scene-layout-check` en de unit-tests drie regels voor alle 170 scènes:

1. Niets botst (lichamen en labels).
2. In geen enkele stap staat een label, met de ondertitels die dan zichtbaar zijn, dichter bij een ander object dan bij zijn eigen object (`labelDrift`). Bij de eerste meting waren dat er 633 in 124 scènes; nu 0.
3. Elke stap past op het lespodium van een laptop (598 × 702 px bij 1280 px breed, zoom ten minste 0,8). Twee handgeschreven scènes met twaalf objecten passen pas vanaf 1440 px.

Animatieduur hangt niet meer af van de afstand die de bouwer kiest: lijnen tekenen hoogstens 0,6 s, pakketjes reizen hoogstens 1,3 s. Mediaan per stap 2,2 s, p90 5,0 s.

## Onderhoud

Een nieuwe les krijgt een scène in het bestand van zijn cursus in `src/content/scenes/lessons/`, volgens `docs/human-ahead/scene-authoring.md`. Losse scènes zijn te bekijken op `/app/scene-preview/<id>` (alleen in ontwikkeling).
