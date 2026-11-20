# Contentinventaris

Gegenereerd door `scripts/content-inventory.ts` op 2026-11-19.

## Waar de content leeft

- **Bron van waarheid is de repository.** Cursussen, modules, lessen, quizzen, leerpaden, artikelen, begrippen, playbooks en tools staan als TypeScript in `src/content/`; lestekst en artikeltekst als MDX in `src/content/lessons/<cursus>/` en `src/content/articles/`.
- **De database spiegelt metadata.** `scripts/seed.ts` upsert deze tabellen vanuit de repository: `course_modules`, `lessons`, `quiz_questions`, `quiz_options`, `learning_paths`, `learning_path_courses`, `articles`, `glossary_terms`, `tools`, `playbooks`, `badges`, `content_relations`. Lestekst wordt niet in de database opgeslagen.
- **Wat alleen in de database staat:** de redactiestatus en controledatum per cursus/artikel (`admin/actions.ts` overschrijft `status` en `reviewed_at`), en alle leerdata (voortgang, notities, bladwijzers, XP, quizpogingen, certificaten).
- **De demo** draait op dezelfde repository-content met een in-memory repo (`src/lib/repo/demo.ts`).
- **Geen CMS.** Wijzigen van leerinhoud is een wijziging in de repository, met `validate:content`, unittests en de lay-outcontrole als poort.

## Omvang

| Soort | Aantal |
|---|---:|
| Cursussen (gepubliceerd) | 9 |
| Modules | 63 |
| Lessen | 172 |
| Lesminuten (opgegeven) | 3507 (≈ 58 uur) |
| Woorden lestekst | 181.971 (gemiddeld 1058 per les) |
| Quizvragen | 121 in 63 modules |
| Gratis lessen | 11 |
| Lessen met video (placeholder) | 13; videoblauwdrukken: 0 |
| Lessen met geanimeerde scène | 8 (8 scènes) |
| Artikelen | 18 (21.465 woorden) |
| Leerpaden | 5 |
| Begrippen (glossary) | 37 |
| Playbooks | 8 |
| Tools | 19 |
| Lessen zonder MDX | 0 |

## Lessoorten

| Soort | Aantal |
|---|---:|
| explain | 62 |
| read | 49 |
| exercise | 37 |
| project | 10 |
| watch-me-build | 6 |
| build-with-me | 3 |
| teardown | 3 |
| quick-win | 2 |

## Visuele en interactieve componenten in lessen

| Component | Voorkomens |
|---|---:|
| BuildStep | 295 |
| ExampleBusiness | 146 |
| Callout | 138 |
| ConceptDiagram | 96 |
| Checklist | 96 |
| MistakeCard | 84 |
| WatchPoint | 78 |
| PromptBlock | 75 |
| Definition | 51 |
| TryIt | 50 |
| WorkflowMap | 19 |
| ComparisonCards | 16 |
| ExampleComparison | 16 |
| MetricExplainer | 10 |
| BeforeAfter | 8 |
| DecisionMatrix | 8 |
| PullQuote | 2 |
| AutomationMap | 0 |
| KeyTakeaways | 0 |

## Per cursus

| Cursus | Slug | Modules | Lessen | Quizvragen | Woorden/les | Scènes |
|---|---|---:|---:|---:|---:|---:|
| AI voor ondernemers | `ai-voor-ondernemers` | 5 | 21 | 16 | 1055 | 0 |
| Werken met ChatGPT, Claude & AI-assistenten | `ai-assistenten` | 6 | 21 | 18 | 1078 | 2 |
| SEO + GEO: gevonden worden in Google én AI | `seo-geo-ai-search` | 11 | 39 | 32 | 1066 | 0 |
| AI Marketing | `ai-marketing` | 6 | 18 | 12 | 1026 | 0 |
| AI Content Engine | `ai-content` | 7 | 14 | 11 | 962 | 1 |
| Automatiseren met AI, n8n & Make | `ai-automatiseren` | 7 | 18 | 10 | 1088 | 1 |
| Bouwen met AI: Lovable, API's, MCP & moderne apps | `bouwen-met-ai` | 7 | 14 | 8 | 1083 | 2 |
| AI voor klantcontact & KCC | `ai-klantcontact` | 7 | 13 | 7 | 1077 | 2 |
| AI Operating System voor je bedrijf | `ai-operating-system` | 7 | 14 | 7 | 1068 | 0 |

## Geanimeerde scènes

| Scène | Stappen | Keuzes | Objecten |
|---|---:|---:|---:|
| `ai-assistent` | 8 | 0 | 7 |
| `workflow-zes-blokken` | 9 | 2 | 9 |
| `vijf-lagen-webapp` | 7 | 2 | 8 |
| `trucje-of-briefing` | 8 | 2 | 12 |
| `klantcontact-zes-toepassingen` | 8 | 3 | 9 |
| `prompt-naar-app` | 7 | 2 | 8 |
| `stemprofiel-bouwen` | 6 | 1 | 12 |
| `rag-ophalen-context-antwoorden` | 10 | 4 | 12 |
