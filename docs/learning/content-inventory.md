# Contentinventaris

Gegenereerd door `scripts/content-inventory.ts` op 2026-11-24.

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
| Woorden lestekst | 179.053 (gemiddeld 1041 per les) |
| Quizvragen | 121 in 63 modules |
| Gratis lessen | 11 |
| Lessen met video (placeholder) | 13; videoblauwdrukken: 0 |
| Lessen met geanimeerde scène | 65 (65 scènes) |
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
| AI voor ondernemers | `ai-voor-ondernemers` | 5 | 21 | 16 | 1039 | 5 |
| Werken met ChatGPT, Claude & AI-assistenten | `ai-assistenten` | 6 | 21 | 18 | 1061 | 7 |
| SEO + GEO: gevonden worden in Google én AI | `seo-geo-ai-search` | 11 | 39 | 32 | 1055 | 11 |
| AI Marketing | `ai-marketing` | 6 | 18 | 12 | 1004 | 6 |
| AI Content Engine | `ai-content` | 7 | 14 | 11 | 948 | 7 |
| Automatiseren met AI, n8n & Make | `ai-automatiseren` | 7 | 18 | 10 | 1062 | 7 |
| Bouwen met AI: Lovable, API's, MCP & moderne apps | `bouwen-met-ai` | 7 | 14 | 8 | 1051 | 7 |
| AI voor klantcontact & KCC | `ai-klantcontact` | 7 | 13 | 7 | 1059 | 8 |
| AI Operating System voor je bedrijf | `ai-operating-system` | 7 | 14 | 7 | 1062 | 7 |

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
| `kcc-agent-assist` | 7 | 1 | 8 |
| `acht-criteria-model` | 6 | 1 | 7 |
| `assistent-of-agent` | 5 | 1 | 6 |
| `drie-fasen-klantmoment` | 6 | 1 | 5 |
| `impact-inspanning-matrix` | 6 | 1 | 6 |
| `ai-vier-lagen` | 7 | 1 | 5 |
| `controle-drie-plekken` | 6 | 1 | 6 |
| `drie-lagen-assistent` | 6 | 1 | 5 |
| `drie-manieren-context` | 6 | 1 | 5 |
| `drie-patronen-dagelijks` | 6 | 1 | 5 |
| `vier-rondes` | 6 | 1 | 6 |
| `ai-verkeer-vier-routes` | 5 | 1 | 6 |
| `direct-antwoordblok` | 6 | 1 | 5 |
| `bronwaardig-vier-eigenschappen` | 6 | 1 | 6 |
| `waarom-concurrent-wel` | 5 | 1 | 6 |
| `crawlen-lezen-indexeren` | 6 | 1 | 6 |
| `drie-soorten-ai-zoeken` | 6 | 1 | 6 |
| `entiteit-vijf-plekken` | 6 | 1 | 7 |
| `geo-audit-zeven-dimensies` | 6 | 1 | 5 |
| `gestructureerde-data` | 6 | 1 | 6 |
| `kanalen-ai-ready` | 5 | 1 | 7 |
| `vermelding-citatie-zichtbaarheid` | 5 | 1 | 7 |
| `boodschaphierarchie` | 6 | 1 | 7 |
| `grote-idee-kanaalplan` | 6 | 1 | 6 |
| `doel-nulmeting-conversie` | 5 | 1 | 6 |
| `gepaste-personalisatie` | 6 | 1 | 6 |
| `review-mining` | 6 | 1 | 6 |
| `markt-doelgroep-probleem-aanbod` | 6 | 1 | 6 |
| `artdirectie-vier-elementen` | 7 | 1 | 7 |
| `briefing-outline-concept` | 7 | 1 | 7 |
| `contentworkflow-zeven-stappen` | 7 | 1 | 7 |
| `interview-naar-tien-stukken` | 7 | 1 | 7 |
| `script-storyboard-stem` | 7 | 1 | 7 |
| `zes-vragen-voor-generatie` | 7 | 1 | 7 |
| `deterministisch-versus-agentisch` | 7 | 1 | 7 |
| `formulier-naar-leadflow` | 7 | 1 | 7 |
| `retries-logging-timeouts-ontdubbeling` | 7 | 1 | 6 |
| `trigger-stappen-acties` | 7 | 1 | 7 |
| `vijf-ai-stappen-in-een-flow` | 7 | 1 | 7 |
| `webhook-de-deurbel` | 7 | 1 | 6 |
| `api-verzoek-en-antwoord` | 7 | 1 | 6 |
| `beschrijf-genereer-inspecteer` | 7 | 1 | 6 |
| `mcp-host-client-server` | 7 | 1 | 6 |
| `tabellen-relaties-authenticatie` | 7 | 1 | 6 |
| `vier-beveiligingsregels` | 7 | 1 | 7 |
| `kennisbank-drie-eisen` | 6 | 1 | 6 |
| `toon-vier-elementen` | 6 | 1 | 7 |
| `vier-soorten-assistenten` | 6 | 1 | 7 |
| `vijf-klantcontact-metingen` | 7 | 1 | 7 |
| `wanneer-ai-overdraagt` | 6 | 1 | 6 |
| `drie-soorten-gegevens` | 7 | 1 | 7 |
| `governance-vijf-onderdelen` | 6 | 1 | 7 |
| `mensen-en-ai-vier-thema` | 7 | 1 | 7 |
| `probleem-first` | 7 | 1 | 7 |
| `roadmap-nu-volgende-later` | 7 | 1 | 6 |
| `roi-vijf-bronnen` | 7 | 1 | 7 |
| `vier-fasen-volwassenheid` | 7 | 1 | 6 |
