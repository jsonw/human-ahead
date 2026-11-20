# Onderzoek en bronnen

Verificatie van de belangrijkste feitelijke claims in de leerinhoud. Controledatum 19 en 20 november 2026. Werkwijze: claims zijn uit alle 172 lessen en 18 artikelen gehaald (`scripts`-extractie op getallen, productnamen en wettelijke termen; 176 kandidaatzinnen), daarna is per onderwerp de officiële bron geraadpleegd. Waar een officiële pagina geautomatiseerd ophalen weigerde (HTTP 403), staat dat erbij en is de claim via meerdere onafhankelijke bronnen bevestigd.

Vuistregel voor de content: **foundationele kennis** (wat een taalmodel is, wat een contextvenster doet, wat RAG is, wat de AVG vraagt) is stabiel en mag zonder datum worden onderwezen; **productgebonden informatie** (standaardinstellingen voor training, planbeperkingen, namen van sleutels, kalender van de AI-verordening) verandert en hoort bij een bron met datum, in de les gekoppeld via `sources` op de lesdefinitie.

## Geverifieerde claims

| # | Claim in de content | Oordeel | Bron | Datum |
|---|---|---|---|---|
| 1 | Het model ziet alleen het contextvenster; wat erbuiten valt bestaat voor het model niet; lange gesprekken "dwalen af" en het begin van een lange tekst kan wegvallen | Klopt. Anthropic: het venster is "all the text a language model can reference when generating a response", een "working memory"; "more context isn't automatically better. As token count grows, accuracy and recall degrade"; chatinterfaces beheren het venster "on a rolling first in, first out basis" | [Anthropic, Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) | 2026-11-20 |
| 2 | Een nieuw gesprek begint blanco tenzij de tool context bewaart (projecten) | Klopt. Claude: "Context is not shared across chats within a project unless the information is added into the project knowledge base"; projectkennis en instructies gelden wel over alle chats in het project; projecten ook op gratis accounts (max. 5) | [Claude, Create and manage projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) | 2026-11-19 |
| 3 | ChatGPT Projects bewaren bestanden en instructies over gesprekken heen; projectinstructies vervangen de algemene custom instructions binnen het project | Klopt volgens meerdere bronnen; de officiële helppagina weigerde geautomatiseerd ophalen (403) | [OpenAI Help, Custom instructions](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions); secundair: [memorylake.ai](https://www.memorylake.ai/en/blogs/chatgpt-projects-dont-share-memory), [omidsaffari.com](https://omidsaffari.com/blog/chatgpt-projects) | 2026-11-19 |
| 4 | RAG = ophalen, context geven, antwoorden; vermindert verzinsels, neemt ze niet weg | Klopt. Lewis e.a. definiëren RAG als modellen die "pre-trained parametric and non-parametric memory" combineren en tonen "more specific, diverse and factual language"; de paper claimt verbetering, geen garantie | [arXiv 2005.11401](https://arxiv.org/abs/2005.11401) | 2026-11-19 |
| 5 | Een model verzint "met zelfvertrouwen"; "alleen uit de context antwoorden" is een instructie, geen slot | Ondersteund. OpenAI (Kalai e.a., 5 sept. 2025): standaard training en evaluatie belonen gokken boven onzekerheid toegeven; modellen zijn "optimized to be good test-takers" | [OpenAI, Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/) (pagina weigerde ophalen; paper via [arXiv 2509.04664](https://arxiv.org/html/2509.04664v1)) | 2026-11-19 |
| 6 | De Supabase publieke sleutel mag in de browser; de service-role-sleutel omzeilt alle toegangsregels en hoort alleen op de server | Klopt. "A secret key bypasses every Row Level Security policy you have"; "Never put one in a browser, a shipped application, or source control." **Correctie toegepast:** Supabase noemt de sleutels nu *publishable* en *secret*; de les noemt beide namen | [Supabase, Understanding API keys](https://supabase.com/docs/guides/api/api-keys) | 2026-11-19 |
| 7 | In Next.js is een variabele met voorvoegsel NEXT_PUBLIC_ zichtbaar in de browser; andere blijven op de server | Klopt. "Non-NEXT_PUBLIC_ environment variables are only available in the Node.js environment"; NEXT_PUBLIC_-waarden worden bij de build in de browserbundel "inlined" | [Next.js, Environment variables](https://nextjs.org/docs/app/guides/environment-variables) (lastUpdated 2026-08-25) | 2026-11-19 |
| 8 | Gratis consumentenaccounts: invoer kan voor training worden gebruikt; zakelijke abonnementen niet standaard en met verwerkersovereenkomst | Klopt met nuance. OpenAI: Free/Plus standaard gebruikt tenzij uitgezet; Team/Enterprise/API standaard niet. Anthropic consumentenversie: niet gebruikt tenzij de gebruiker het aanzet. **Correctie toegepast:** de les benoemt nu het verschil tussen leveranciers | [OpenAI, How your data is used](https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/) (403 bij ophalen; bevestigd via [usercentrics](https://usercentrics.com/guides/privacy-policies-of-major-platforms/chatgpt-privacy-policy/) e.a.); [Anthropic privacy](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training) | 2026-11-19 |
| 9 | Verwerkersovereenkomst is verplicht (artikel 28 AVG) | Klopt. "Processing by a processor shall be governed by a contract or other legal act … binding on the processor" | [EUR-Lex 32016R0679](https://eur-lex.europa.eu/eli/reg/2016/679/oj); tekst via [gdpr-info art. 28](https://gdpr-info.eu/art-28-gdpr/) | 2026-11-19 |
| 10 | Een datalek meld je in beginsel binnen 72 uur na ontdekking | Klopt. Art. 33(1): "without undue delay and, where feasible, not later than 72 hours after having become aware of it" | [gdpr-info art. 33](https://gdpr-info.eu/art-33-gdpr/) | 2026-11-19 |
| 11 | De AI-verordening is gefaseerd; verboden praktijken en AI-geletterdheid gelden sinds februari 2025; transparantieplicht bij contact met een AI-systeem; hoog-risico later | Klopt. In werking 1 augustus 2024; verboden praktijken 2 februari 2025; GPAI 2 augustus 2025; van toepassing 2 augustus 2026 met uitzonderingen; hoog-risico 2 december 2027 / 2 augustus 2028; transparantieregels augustus 2026 | [Europese Commissie, Regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) | 2026-11-19 |
| 12 | De AP waarschuwt voor datalekken door AI-chatbots en vraagt een verwerkersovereenkomst | Klopt volgens de AP-berichtgeving (pagina weigerde geautomatiseerd ophalen) | [AP, AVG-richtlijnen voor generatieve AI](https://www.autoriteitpersoonsgegevens.nl/actueel/ap-helpt-ontwikkelaars-en-organisaties-met-nieuwe-avg-richtlijnen-voor-generatieve-ai); secundair [accountant.nl](https://www.accountant.nl/nieuws/2025/12/ap-slaat-alarm-over-datalekken-door-ai/) | 2026-11-19 |
| 13 | AI Overviews putten uit de gewone Google-index en splitsen vragen op in deelvragen; geen officieel GEO-algoritme; SEO blijft het fundament | Klopt. Google: "no additional requirements to appear in AI Overviews or AI Mode"; "You don't need to create new machine readable files, AI text files, or markup"; "best practices for SEO remain relevant"; "query fan-out" | [Google Search Central, AI features](https://developers.google.com/search/docs/appearance/ai-features) | 2026-11-19 |
| 14 | n8n, Make en Zapier bouwen dezelfde zes blokken; n8n: nodes/workflow, Make: modules/scenario, Zapier: triggers/actions/Zap | Terminologie klopt met de productdocumentatie; de "zes blokken" zijn een didactisch model van Human Ahead, geen leveranciersterm | productdocumentatie n8n, Make, Zapier | 2026-11-19 |

## Toegepaste correcties

1. `bouwen-met-ai/frontend-backend-database-auth-hosting`: nieuwe sleutelnamen van Supabase (publishable/secret) naast de oude; Supabase-regel "nooit in een browser, uitgeleverde app of broncode" toegevoegd.
2. `ai-operating-system/persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers`: generalisatie "bij veel consumentenversies wordt je invoer voor training gebruikt" vervangen door het feitelijke verschil per leverancier (OpenAI standaard aan, Anthropic standaard uit), met behoud van de conclusie over de verwerkersovereenkomst.
3. Bronnen met controledatum gekoppeld aan zes lessen via het nieuwe `sources`-veld (RAG, webstack, persoonsgegevens, contextvenster, GEO).

## Toegevoegd

- Les "Hoe werkt een AI-assistent?" (cursus 02, les 1) als geanimeerde instap; inhoud ontleend aan de bestaande lessen over het contextvenster.
- RAG-les herschreven visueel-eerst met scène van tien stappen, inclusief vergelijking met en zonder kennisbank en expliciete uitzondering "geen passende regel".

## Verwijderd of vereenvoudigd

- In de herschreven RAG-les: de uitleg die de scène nu demonstreert is uit de tekst gehaald; definitie, template, oefening en kennischeck zijn behouden.

## Onzekerheden en tijdsgebonden punten

- Standaardinstellingen voor training bij consumentenaccounts veranderen; de les zegt expliciet "controleer de actuele voorwaarden". Herkeuring: elk kwartaal.
- Kalender van de AI-verordening: hoog-risicoverplichtingen (december 2027 / augustus 2028) kunnen nog verschuiven; de les noemt geen harde datum voor hoog-risico en verwijst naar "de actuele stand".
- Of een specifiek AI-zoeksysteem een pagina citeert, is niet te garanderen; de GEO-les zegt dat ook. Google's eigen uitspraak (geen aparte markup nodig) is als bron gekoppeld.
- Drie officiële pagina's (OpenAI help, OpenAI policies, AP) weigeren geautomatiseerd ophalen; claims zijn via onafhankelijke bronnen bevestigd en de officiële URL is als primaire verwijzing opgenomen.

## Nog niet onderzocht

De audit heeft alle 172 lessen structureel doorgelicht en twaalf lessen inhoudelijk gelezen (minstens één per cursus, alle gratis lessen en de lessen met scènes). De overige lessen zijn op claims gescand maar niet regel voor regel gecontroleerd. Dat is werk voor fase 5, per cursus, met dit document als register.
