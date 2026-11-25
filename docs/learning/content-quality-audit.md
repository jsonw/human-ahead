# Inhoudelijke kwaliteitsaudit lesinhoud

Datum: 25 november 2026. Uitgevoerd op branch `design/visual-lab`.

## Doel en methode

Doel: nagaan of de feitelijke claims in de lessen nog kloppen, duidelijke fouten corrigeren en vastleggen wat een besluit van de auteur vraagt.

Scope: alle 172 lessen in `src/content/lessons/**.mdx` en de cursusbestanden `src/content/courses/0*.ts` (samenvattingen, quizvragen, `sources`). Niet meegenomen: `hallucinaties-waarschijnlijkheid-en-betrouwbaarheid.mdx` (daar loopt een andere wijziging), `src/content/scenes`, artikelen en de woordenlijst. De woordenlijst staat wel bij de open punten waar een les-correctie er gevolgen voor heeft.

Werkwijze:

1. Inventarisatie met zoektermen op wetgeving (AVG, AI-verordening, artikelnummers, verwerkersovereenkomst, 72 uur, DSA), producten en functies (ChatGPT, Claude, Gemini, Copilot, Perplexity, Projects, custom GPT, Gems, AI Overviews, AI Mode), bedragen en percentages, jaartallen, "onderzoek", schema.org-types, robots.txt, llms.txt, crawlers, en uitspraken over training en gratis versus zakelijke accounts. Dubbele claims over lessen heen zijn samengevoegd.
2. Elke claim getoetst aan een primaire bron waar mogelijk: Europese Commissie, Autoriteit Persoonsgegevens, Google Search Central, helppagina's en beleidspagina's van leveranciers, schema.org, web.dev. EUR-Lex blokkeert automatisch ophalen (HTTP 202 met botcontrole). Waar EUR-Lex de bron is, is de claim getoetst aan de bekende verordeningstekst en waar mogelijk aan een pagina van de AP of de Commissie; dat staat erbij.
3. Alleen aantoonbaar onjuiste of verouderde claims zijn aangepast, met een kleine zinswijziging in dezelfde toon. Geen herschreven secties, geen nieuwe componenten.
4. Aanvullende controles: lessen met video of een belofte van een schermopname, `reviewedAt`, en bereikbaarheid van alle `sources`-URL's.
5. Na afloop `npx tsx scripts/validate-content.ts` en `npx eslint src/content --max-warnings=0` gedraaid.

Oordelen:

- **klopt**: de claim komt overeen met de bron op de controledatum.
- **verouderd**: de claim was juist, maar de situatie is veranderd.
- **onjuist**: de claim klopt niet of is wezenlijk onvolledig.
- **niet te verifiëren**: geen primaire bron gevonden of bronnen spreken elkaar tegen.
- **bewust generiek**: de les formuleert bewust algemeen of werkt met een fictief voorbeeld; geen correctie nodig.

## Samenvatting

64 controleerbare claims, alle gecontroleerd op 25 november 2026.

| Oordeel | Aantal |
|---|---|
| klopt | 46 |
| verouderd | 9 |
| onjuist | 2 |
| bewust generiek | 5 |
| niet te verifiëren | 2 |
| **Totaal** | **64** |

Van de 11 claims die verouderd of onjuist zijn, zijn er 10 in de lessen gecorrigeerd (19 zinswijzigingen in 15 bestanden). De elfde is een bronnotitie in `src/content/courses/09-ai-operating-system.ts`; die staat bij de open punten.

De belangrijkste verschuivingen sinds de vorige review (1 oktober 2026 en eerder):

- De AI-verordening is per 27 juli 2026 gewijzigd door de AI-omnibus. Artikel 4 (AI-geletterdheid) vraagt nu maatregelen om geletterdheid te ondersteunen, geen gegarandeerd niveau. Hoog-risico (bijlage III) schuift naar 2 december 2027.
- Google toont sinds 7 mei 2026 geen rijke FAQ-weergave meer, en sinds 2025 geen rijke weergave per cursus.
- Search Console heeft sinds juni 2026 een apart rapport voor vertoningen in AI Overviews en AI Mode, sinds 31 augustus 2026 voor alle sites.
- Leveranciers: ChatGPT Team heet ChatGPT Business, Claude vraagt consumenten sinds augustus 2025 zelf te kiezen over training, projectfuncties zitten nu ook in gratis accounts, Make rekent in credits, Supabase vervangt de anon- en service-role-sleutels.

Geen enkele les noemt werkelijke abonnementsprijzen. Alle bedragen in de lessen (zoals "€ 125 per uur" of "vanaf € 1.200") zijn fictieve voorbeelden. Er is geen claim over llms.txt, de DSA of de Belastingdienst gevonden die toetsing vraagt.

## Claimstabel

Lesnamen zijn verkort tot `cursusmap/les`. Alle claims gecontroleerd op 2026-11-25.

### A. Privacy en AVG

| # | Les(sen) | Claim | Oordeel | Bron | Actie |
|---|---|---|---|---|---|
| A1 | ai-operating-system/persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers; ai-assistenten/gevoelige-gegevens; ai-marketing/avg-en-personalisatie; bouwen-met-ai/praktische-scenarios-voor-een-klein-bedrijf; courses/02 quiz | Met een verwerker sluit je een verwerkersovereenkomst (art. 28 AVG) | klopt | https://www.autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/verwerkersovereenkomst | Geen |
| A2 | ai-operating-system/bewaartermijnen-en-rechten | Datalek in beginsel binnen 72 uur na ontdekking melden bij de AP | klopt | https://www.autoriteitpersoonsgegevens.nl/en/themes/security/data-breaches/this-is-how-you-report-a-data-breach | Geen |
| A3 | ai-operating-system/bewaartermijnen-en-rechten | Rechten: inzage, rectificatie, verwijdering, beperking, bezwaar, overdraagbaarheid | klopt | https://www.autoriteitpersoonsgegevens.nl/themas/basis-avg/privacyrechten-avg | Geen |
| A4 | ai-operating-system/persoonsgegevens-… | Bijzondere categorieën (gezondheid, religie, etniciteit, politiek, seksuele geaardheid, vakbond, genetisch, biometrisch); strafrechtelijke gegevens en BSN hebben eigen regels | klopt | AVG art. 9 en 10, UAVG art. 46 (https://eur-lex.europa.eu/eli/reg/2016/679/oj; automatisch ophalen geblokkeerd, getoetst aan de verordeningstekst); https://www.autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/de-avg-in-het-kort | Geen |
| A5 | ai-operating-system/persoonsgegevens-…; ai-operating-system/bewaartermijnen-en-rechten; ai-marketing/avg-en-personalisatie | Beginselen: grondslag, doelbinding, minimalisatie, opslagbeperking ("niet langer dan nodig"), beveiliging, transparantie | klopt | AVG art. 5 en 6 (EUR-Lex, zie A4) | Geen |
| A6 | ai-operating-system/persoonsgegevens-… | Doorgifte buiten de EER alleen met adequaatheidsbesluit of passende waarborgen zoals standaardcontractbepalingen | klopt | AVG art. 45 en 46 (EUR-Lex, zie A4) | Geen |
| A7 | ai-assistenten/gevoelige-gegevens; ai-operating-system/persoonsgegevens-…; ai-voor-ondernemers/acht-criteria-om-een-model-te-kiezen; courses/02 quiz | Gratis consumentenaccounts bieden doorgaans geen verwerkersovereenkomst | bewust generiek | https://www.anthropic.com/news/updates-to-our-consumer-terms (consumentenvoorwaarden los van Commercial Terms); https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/ | Geen; formulering met "doorgaans" en "controleer de actuele voorwaarden" is passend |
| A8 | ai-operating-system/persoonsgegevens-…; courses/09 bronnotitie | ChatGPT Free en Plus: training staat aan tenzij je het uitzet | klopt | https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/ | Geen |
| A9 | ai-operating-system/persoonsgegevens-…; courses/09 bronnotitie | Consumentenversie Claude: training staat uit tenzij je het aanzet | verouderd | https://www.anthropic.com/news/updates-to-our-consumer-terms (28 augustus 2025: gebruikers van Free, Pro en Max kiezen zelf; bij toestemming 5 jaar bewaren, anders 30 dagen); https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training | Les aangepast (wijziging 1); bronnotitie courses/09 is open punt |
| A10 | ai-assistenten/gevoelige-gegevens; ai-operating-system/bewaartermijnen-en-rechten | Zakelijke abonnementen gebruiken invoer standaard niet voor training | klopt | https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/; https://www.anthropic.com/news/updates-to-our-consumer-terms (Commercial Terms vallen buiten de wijziging) | Geen |
| A11 | courses/09 bronnotitie bij persoonsgegevens-… | Bronnotitie: "AP waarschuwt voor datalekken via chatbots; verwerkersovereenkomst vereist" bij de AP-pagina over AVG-richtlijnen voor generatieve AI | onjuist | De gelinkte AP-pagina (13 juli 2026) gaat over een handreiking en een hulpmiddel voor generatieve AI en noemt geen datalekken via chatbots en geen verwerkersovereenkomst. De waarschuwing over datalekken staat in https://www.autoriteitpersoonsgegevens.nl/en/current/caution-use-of-ai-chatbot-may-lead-to-data-breaches (6 augustus 2024) | Notitie aangepast naar wat de pagina zegt (25 november 2026) |
| A12 | ai-automatiseren/n8n-make-en-zapier-achtige-platforms; ai-klantcontact/analyseer-je-eigen-klantvragen | AVG eist dat je kunt verantwoorden waar gegevens staan; minder delen is dataminimalisatie | klopt | AVG art. 5 lid 1 onder c en lid 2 (EUR-Lex, zie A4) | Geen |

### B. AI-verordening

| # | Les(sen) | Claim | Oordeel | Bron | Actie |
|---|---|---|---|---|---|
| B1 | ai-operating-system/persoonsgegevens-… | Verboden praktijken gelden sinds februari 2025, waaronder manipulatieve systemen en emotieherkenning op de werkvloer | klopt | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai; AI-verordening art. 5 (https://artificialintelligenceact.eu/article/5/, secundaire weergave) | Geen |
| B2 | ai-operating-system/persoonsgegevens-…; ai-operating-system/aanvulling-controle-vaardigheden-verandering | Artikel 4: organisaties zorgen dat medewerkers "voldoende" kennis hebben | verouderd | https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers (laatst bijgewerkt 20 oktober 2026): na de AI-omnibus (Verordening (EU) 2026/1744, in werking 27 juli 2026) nemen aanbieders en gebruiksverantwoordelijken maatregelen om AI-geletterdheid te ondersteunen; geen verplicht "toereikend" niveau | Twee lessen aangepast (wijziging 2 en 3); woordenlijst is open punt |
| B3 | ai-operating-system/persoonsgegevens-…; ai-operating-system/aanvulling-controle-vaardigheden-verandering | AI-geletterdheid geldt sinds februari 2025, zonder verplicht certificaat | klopt | https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers (van toepassing sinds 2 februari 2025; toezicht vanaf 2 augustus 2026) | Geen |
| B4 | ai-operating-system/eigenaarschap-goedgekeurde-tools-… | Categorieën: verboden, hoog risico, transparantieverplichtingen, minimaal risico | klopt | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai | Geen |
| B5 | ai-operating-system/persoonsgegevens-… | Hoog-risico (werving, krediet, onderwijs, essentiële diensten) wordt gefaseerd van kracht; "controleer de actuele stand" | bewust generiek | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai (bijlage III nu per 2 december 2027, bijlage I per 2 augustus 2028) | Open punt: datum eventueel noemen |
| B6 | ai-klantcontact/deze-chatbot-klinkt-goed-maar-is-onveilig; ai-klantcontact/empathie-helderheid-transparantie-bevestiging; ai-klantcontact/faq-bot-retrieval-assistent-transactioneel-agent; ai-klantcontact/wanneer-ai-moet-overdragen; ai-operating-system/persoonsgegevens-… | Transparantieplicht: wie met een AI-systeem praat, moet dat weten, tenzij het overduidelijk is | bewust generiek | AI-verordening art. 50 lid 1 (https://artificialintelligenceact.eu/article/50/): van toepassing sinds 2 augustus 2026; de plicht ligt formeel bij de aanbieder; de uitzondering geldt als het voor een redelijk geïnformeerde persoon duidelijk is | Open punt: rol aanbieder versus gebruiker eventueel nuanceren |
| B7 | courses/09 bronnotitie | Tijdlijn: verboden praktijken 2 februari 2025, GPAI 2 augustus 2025, algemeen van toepassing 2 augustus 2026 met uitzonderingen | klopt | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai | Open punt: omnibus aan notitie toevoegen |

### C. Leveranciers en producten

| # | Les(sen) | Claim | Oordeel | Bron | Actie |
|---|---|---|---|---|---|
| C1 | ai-operating-system/van-tool-first-naar-probleem-first | Licentie "ChatGPT Team" | verouderd | https://help.openai.com/en/articles/12111915-chatgpt-business-rename-faq (hernoemd tot ChatGPT Business per 29 augustus 2025) | Aangepast (wijziging 4) |
| C2 | ai-assistenten/van-chat-naar-systeem; ai-assistenten/bijlagen-projectkennis-en-gespreksstatus | Projecten, custom GPT's en Gems zitten doorgaans in betaalde abonnementen | verouderd | https://help.openai.com/en/articles/10169521-projects-in-chatgpt (Projects ook in Free, 5 bestanden per project); https://support.claude.com/en/articles/9517075-what-are-projects (ook gratis, maximaal vijf projecten); https://blog.google/products/gemini/new-gemini-app-features-march-2025/ (Gems sinds maart 2025 zonder kosten) | Aangepast (wijziging 12 en 13) |
| C3 | ai-assistenten/van-chat-naar-systeem | Namen: ChatGPT Project of custom GPT, Claude Project met projectinstructies en projectkennis, Gemini Gem | klopt | Zelfde bronnen als C2 | Geen |
| C4 | ai-assistenten/van-chat-naar-systeem | Gemini Gem: bestanden "afhankelijk van je abonnement" | niet te verifiëren | https://support.google.com/gemini/answer/15146780 beschrijft bestanden toevoegen maar niet per abonnement; secundaire bronnen spreken elkaar tegen | Open punt: bij Google navragen of in eigen account testen |
| C5 | ai-voor-ondernemers/het-speelveld-openai-anthropic-google-en-open-modellen | Copilot is het kanaal voor modellen van OpenAI "en andere" | klopt | https://www.microsoft.com/en-us/microsoft-365/blog/2025/09/24/expanding-model-choice-in-microsoft-365-copilot/ (OpenAI blijft basis; Anthropic-modellen kiesbaar) | Geen |
| C6 | ai-voor-ondernemers/het-speelveld-openai-anthropic-google-en-open-modellen | Open modellen (Llama, Mistral, DeepSeek): gewichten downloadbaar | niet te verifiëren | In deze ronde geen primaire bron per model opgehaald; licenties verschillen per model en versie | Open punt: per genoemd model licentie en downloadbaarheid nalopen |
| C7 | ai-voor-ondernemers/search-first-ai-producten; seo-geo-ai-search/zero-click-en-citatiegedrag; seo-geo-ai-search/answer-engines-… | Perplexity zoekt bij elke vraag en geeft genummerde bronverwijzingen | klopt | https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work | Geen |
| C8 | ai-voor-ondernemers/search-first-ai-producten; ai-voor-ondernemers/waarom-ai-geen-database-of-zoekmachine-is | ChatGPT Search haalt bij actuele vragen pagina's op en citeert ze | klopt | https://help.openai.com/articles/9237897-chatgpt-search | Geen |

### D. AI-zoeken en meten

| # | Les(sen) | Claim | Oordeel | Bron | Actie |
|---|---|---|---|---|---|
| D1 | seo-geo-ai-search/answer-engines-…; seo-geo-ai-search/topic-authority-opbouwen; seo-geo-ai-search/autoriteit-en-prestaties | AI Overviews en AI Mode bouwen op de Google-index en splitsen vragen op ("query fan-out"); niet-geïndexeerde pagina's komen er niet in | klopt | https://developers.google.com/search/docs/appearance/ai-features | Geen |
| D2 | courses/03 bronnotitie bij wat-is-geo-en-wat-verandert-er-werkelijk | Geen aparte markup of AI-bestanden nodig voor AI-functies | klopt | https://developers.google.com/search/docs/appearance/ai-features | Geen |
| D3 | seo-geo-ai-search/answer-engines-…; seo-geo-ai-search/crawlbaarheid-interne-links-en-paginakwaliteit | Google-Extended regelt "alleen" gebruik voor modeltraining | onjuist | https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers (Google-Extended regelt training én grounding in Gemini-apps en Vertex AI; geen invloed op Search) | Aangepast (wijziging 10 en 11) |
| D4 | seo-geo-ai-search/answer-engines-…; seo-geo-ai-search/crawlbaarheid-… | AI Overviews gebruiken de gewone Googlebot | klopt | https://developers.google.com/search/docs/appearance/ai-features (robots.txt-regels voor Googlebot) | Geen |
| D5 | seo-geo-ai-search/answer-engines-…; seo-geo-ai-search/crawlbaarheid-… | OpenAI scheidt een trainingscrawler en een zoekcrawler; blokkeer je de zoekcrawler, dan word je niet geciteerd | klopt | https://developers.openai.com/api/docs/bots (GPTBot voor training, OAI-SearchBot voor ChatGPT-zoekresultaten) | Geen |
| D6 | seo-geo-ai-search/waar-komt-ai-verkeer-vandaan; seo-geo-ai-search/waarom-je-niet-alles-kunt-meten | Search Console toont AI Overviews niet apart | verouderd | https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports (rapport sinds 3 juni 2026, alle sites sinds 31 augustus 2026; alleen vertoningen, geen klikken; ook nog in het totaalrapport) | Aangepast (wijziging 8 en 9) |
| D7 | seo-geo-ai-search/waar-komt-ai-verkeer-vandaan; seo-geo-ai-search/meet-vandaag-je-eerste-ai-referral-traffic; seo-geo-ai-search/waarom-je-niet-alles-kunt-meten | Klikken uit AI Overviews komen binnen als Google organisch en zijn niet te scheiden | klopt | https://developers.google.com/search/docs/appearance/ai-features (opgenomen in zoektype "Web") | Geen |
| D8 | seo-geo-ai-search/waar-komt-ai-verkeer-vandaan; seo-geo-ai-search/meet-vandaag-je-eerste-ai-referral-traffic | ChatGPT-verwijzingen zijn herkenbaar aan het domein, soms met `utm_source` | klopt | https://help.openai.com/en/articles/12627856 (ChatGPT voegt `utm_source=chatgpt.com` toe) | Geen |
| D9 | seo-geo-ai-search/meet-vandaag-je-eerste-ai-referral-traffic | AI Visibility op het platform herkent ook Le Chat, You.com, Meta AI en DuckDuckGo AI Chat | klopt | `src/config/ai-referrers.ts` (eigen platform) | Geen |
| D10 | seo-geo-ai-search/ai-verkeer-herkennen-in-analytics; seo-geo-ai-search/van-ai-bezoek-naar-conversie | In GA4 heten conversies "belangrijke gebeurtenissen" | klopt | https://support.google.com/analytics/answer/13965727 ("key events"; "conversie" heeft nu een smallere betekenis voor advertenties) | Geen |

### E. Gestructureerde data en SEO

| # | Les(sen) | Claim | Oordeel | Bron | Actie |
|---|---|---|---|---|---|
| E1 | seo-geo-ai-search/person-product-en-wanneer-je-het-laat; seo-geo-ai-search/vergelijkingstabellen-faqs-en-semantische-structuur | Rijke FAQ-weergave sinds 2023 alleen voor overheid en gezondheid | verouderd | https://developers.google.com/search/updates (8 mei 2026: weergave verdwijnt per 7 mei 2026; 15 juni 2026: documentatie verwijderd); https://developers.google.com/search/blog/2023/08/howto-faq-changes | Aangepast (wijziging 6 en 7) |
| E2 | seo-geo-ai-search/person-product-en-wanneer-je-het-laat | Google heeft de rijke HowTo-weergave beëindigd | klopt | https://developers.google.com/search/blog/2023/08/howto-faq-changes (september 2023) | Geen |
| E3 | seo-geo-ai-search/person-product-en-wanneer-je-het-laat | `aggregateRating` met eigen reviews op je Organization of LocalBusiness levert geen sterren op | klopt | https://developers.google.com/search/docs/appearance/structured-data/review-snippet | Geen |
| E4 | seo-geo-ai-search/organization-article-course-en-breadcrumb | Google ondersteunt rijke weergaven voor cursussen met eisen over data, duur en prijs | verouderd | https://developers.google.com/search/blog/2025/06/simplifying-search-results; https://developers.google.com/search/updates (9 september 2025: documentatie "course info" verwijderd); https://developers.google.com/search/docs/appearance/structured-data/course (alleen nog "course list") | Aangepast (wijziging 5) |
| E5 | seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt | schema.org is een gezamenlijk project van de grote zoekmachines | klopt | https://schema.org/docs/about.html (Google, Microsoft, Yahoo, Yandex) | Geen |
| E6 | seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt | Google beveelt JSON-LD aan; Microdata en RDFa werken ook | klopt | https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data | Geen |
| E7 | seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt; courses/03 quiz c3m5 | Gestructureerde data is geen rankingfactor op zichzelf, maar kan rijke weergaven mogelijk maken | klopt | https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data | Geen |
| E8 | seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt; seo-geo-ai-search/organization-article-course-en-breadcrumb | Controle met Schema Markup Validator en Rich Results Test | klopt | https://validator.schema.org/; https://search.google.com/test/rich-results | Geen |
| E9 | seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt | Markup via een tagmanager is kwetsbaar omdat veel crawlers geen JavaScript uitvoeren | bewust generiek | https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript (Google verwerkt het wel; andere crawlers niet altijd) | Geen; advies "liever in de HTML" blijft verdedigbaar |
| E10 | seo-geo-ai-search/autoriteit-en-prestaties | INP verving in 2024 First Input Delay; goed is binnen 200 ms | klopt | https://web.dev/articles/inp; https://web.dev/blog/inp-cwv-launch | Geen |
| E11 | seo-geo-ai-search/autoriteit-en-prestaties | Snelheid is een bevestigde maar bescheiden rankingfactor | klopt | https://developers.google.com/search/docs/appearance/page-experience (Core Web Vitals gebruikt door rankingsystemen; relevantie gaat voor) | Geen |
| E12 | seo-geo-ai-search/autoriteit-en-prestaties | E-E-A-T staat in de richtlijnen voor beoordelaars en is geen aan-uit-rankingfactor | klopt | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | Geen |
| E13 | seo-geo-ai-search/crawlbaarheid-… | Noindex werkt niet als robots.txt de pagina blokkeert; de URL kan via links bekend blijven | klopt | https://developers.google.com/search/docs/crawling-indexing/block-indexing | Geen |
| E14 | seo-geo-ai-search/crawlbaarheid-… | Een sitemap garandeert geen indexering | klopt | https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview | Geen |

### F. Automatiseren en bouwen

| # | Les(sen) | Claim | Oordeel | Bron | Actie |
|---|---|---|---|---|---|
| F1 | ai-automatiseren/n8n-make-en-zapier-achtige-platforms | n8n: broncode openbaar, zelf te hosten, cloud rekent per workflow-uitvoering | klopt | https://n8n.io/pricing/ ("based on monthly workflow executions"; zelf te hosten versie op GitHub) | Geen |
| F2 | ai-automatiseren/n8n-make-en-zapier-achtige-platforms | Make rekent per operatie | verouderd | https://help.make.com/introducing-credits-new-billing-unit-live-in-make (credits sinds 27 augustus 2025; 1 operatie is 1 credit, AI-stappen kunnen meer kosten) | Aangepast (wijziging 14) |
| F3 | ai-automatiseren/n8n-make-en-zapier-achtige-platforms | Zapier rekent per taak | klopt | https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier (elke geslaagde actiestap; sommige AI-stappen tellen zwaarder) | Geen |
| F4 | bouwen-met-ai/frontend-backend-database-auth-hosting | Supabase: publishable key (voorheen anon), secret key (voorheen service role); secret key nooit in de browser | klopt | https://supabase.com/docs/guides/getting-started/api-keys (oude sleutels worden eind 2026 uitgefaseerd) | Geen |
| F5 | bouwen-met-ai/row-level-security-uitgelegd; bouwen-met-ai/omgevingsvariabelen-autorisatie-validatie-least-privilege; bouwen-met-ai/frontend-backend-… (quiz) | De beheersleutel heet "service-role-sleutel"; voorbeeld met `ANON_KEY` en `SERVICE_ROLE_KEY` | verouderd | https://supabase.com/docs/guides/getting-started/api-keys | Aangepast (wijziging 15 tot en met 19) |
| F6 | bouwen-met-ai/row-level-security-uitgelegd | RLS staat standaard uit | klopt | PostgreSQL-standaard; https://supabase.com/blog/supabase-security-2025-retro (tabellen via het Supabase-dashboard krijgen RLS wel standaard aan) | Open punt: nuance overwegen |
| F7 | bouwen-met-ai/frontend-backend-…; bouwen-met-ai/omgevingsvariabelen-… | Alleen `NEXT_PUBLIC_`-variabelen komen in de browserbundel | klopt | https://nextjs.org/docs/app/guides/environment-variables | Geen |

### G. Taalmodellen en overig

| # | Les(sen) | Claim | Oordeel | Bron | Actie |
|---|---|---|---|---|---|
| G1 | ai-assistenten/het-contextvenster-uitgelegd; courses/02 en 08 bronnotities | Chatinterfaces beheren het venster rollend; nauwkeurigheid daalt bij veel context | klopt | https://platform.claude.com/docs/en/build-with-claude/context-windows | Geen |
| G2 | ai-assistenten/het-contextvenster-uitgelegd | Het midden van lange invoer krijgt minder aandacht | klopt | https://arxiv.org/abs/2307.03172 (Liu e.a., Lost in the Middle, 2023) | Overweeg als bron toe te voegen |
| G3 | courses/08 bronnotitie bij ophalen-context-geven-antwoorden | RAG volgens Lewis e.a., NeurIPS 2020 | klopt | https://arxiv.org/abs/2005.11401 | Geen |
| G4 | courses/08 bronnotitie | OpenAI, "Why language models hallucinate" (september 2025) | klopt | https://openai.com/index/why-language-models-hallucinate/ | Geen |
| G5 | ai-voor-ondernemers/waarom-ai-geen-database-of-zoekmachine-is | Novel Food-verordening bestaat (gebruikt als voorbeeld van een verzonnen detail) | klopt | Verordening (EU) 2015/2283 (https://eur-lex.europa.eu/eli/reg/2015/2283/oj; automatisch ophalen geblokkeerd) | Geen |
| G6 | o.a. seo-geo-ai-search (Studio Noord, Van Dijk, Mira), ai-klantcontact, ai-marketing, ai-content/menselijke-redactie-en-factcheck | Percentages en aantallen in voorbeeldcasussen (20% naar 38%, 34 van 60, "onderzoek toont aan dat 60%") | bewust generiek | Fictieve casussen; het "60%"-voorbeeld is bedoeld als niet-onderbouwde claim die de lezer moet herkennen | Geen |

## Aangebrachte wijzigingen

Alle wijzigingen zijn zinswijzigingen in `src/content/lessons/`. Structuur, componenten en toon zijn ongewijzigd.

| # | Bestand | Voor | Na | Bron |
|---|---|---|---|---|
| 1 | ai-operating-system/persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers.mdx | "…bij ChatGPT Free en Plus staat training aan tenzij je het uitzet, bij de consumentenversie van Claude staat het uit tenzij je het aanzet." | "…bij ChatGPT Free en Plus staat training aan tenzij je het uitzet. Bij de consumentenversie van Claude kies je sinds de voorwaardenwijziging van augustus 2025 zelf of je gesprekken voor training mogen worden gebruikt." | https://www.anthropic.com/news/updates-to-our-consumer-terms |
| 2 | ai-operating-system/persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers.mdx | "Wie AI-systemen inzet, zorgt dat de mensen die ermee werken voldoende kennis hebben, passend bij hun rol en de systemen. Geen verplicht certificaat; wel aantoonbaar." | "Wie AI-systemen inzet, neemt maatregelen om de AI-kennis van de mensen die ermee werken te ondersteunen, passend bij hun rol en de systemen. Sinds een wijziging van juli 2026 hoef je geen bepaald niveau te garanderen. Geen verplicht certificaat; leg wel vast wat je doet." | https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers |
| 3 | ai-operating-system/aanvulling-controle-vaardigheden-verandering.mdx | "Organisaties die AI-systemen inzetten, zorgen dat de mensen die ermee werken voldoende kennis en begrip hebben om dat verantwoord te doen, passend bij hun rol, hun ervaring en de systemen die ze gebruiken. Geldt sinds februari 2025. Er is geen verplicht certificaat; je moet het kunnen aantonen." | "Organisaties die AI-systemen inzetten, nemen maatregelen om de AI-geletterdheid te ondersteunen van de mensen die ermee werken, passend bij hun rol, hun ervaring en de systemen die ze gebruiken. Geldt sinds februari 2025. Sinds een wijziging van juli 2026 hoef je geen bepaald niveau te garanderen. Er is geen verplicht certificaat; leg vast welke maatregelen je neemt." | https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers |
| 4 | ai-operating-system/van-tool-first-naar-probleem-first.mdx | "licenties voor Copilot, ChatGPT Team en" | "licenties voor Copilot, ChatGPT Business en" | https://help.openai.com/en/articles/12111915-chatgpt-business-rename-faq |
| 5 | seo-geo-ai-search/organization-article-course-en-breadcrumb.mdx | "Google ondersteunt rijke weergaven voor cursussen, maar stelt daarvoor aanvullende eisen, onder meer over cursusdata, duur en prijs, die veranderen." | "Google toonde vroeger een rijke weergave per cursus, met data, duur en prijs. Die is in 2025 beëindigd. Wat overblijft is een cursuslijst met eigen eisen, en ook die veranderen." | https://developers.google.com/search/blog/2025/06/simplifying-search-results; https://developers.google.com/search/docs/appearance/structured-data/course |
| 6 | seo-geo-ai-search/person-product-en-wanneer-je-het-laat.mdx | "Google toont rijke FAQ-weergaven sinds 2023 alleen nog voor een beperkte groep sites, vooral overheid en gezondheidszorg." | "Google beperkte rijke FAQ-weergaven in 2023 tot vooral overheid en gezondheidszorg, en toont ze sinds mei 2026 helemaal niet meer." | https://developers.google.com/search/updates |
| 7 | seo-geo-ai-search/vergelijkingstabellen-faqs-en-semantische-structuur.mdx | "Sinds 2023 doet Google dat nog maar voor een beperkte groep sites (met name overheids- en gezondheidsbronnen)." | "In 2023 beperkte Google dat tot een kleine groep sites (met name overheids- en gezondheidsbronnen). Sinds mei 2026 toont Google deze weergave helemaal niet meer." | https://developers.google.com/search/updates |
| 8 | seo-geo-ai-search/waar-komt-ai-verkeer-vandaan.mdx | "de verwijzer is gewoon Google, dus analytics zet het bij organisch en ook Search Console toont het niet apart." | "de verwijzer is gewoon Google, dus analytics zet het bij organisch. Search Console toont sinds 2026 wel apart hoe vaak je in AI Overviews en AI Mode verschijnt, maar niet de klikken." | https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports |
| 9 | seo-geo-ai-search/waarom-je-niet-alles-kunt-meten.mdx | "Je kunt ze niet van klassieke zoekresultaten scheiden, in analytics niet en op dit moment in Search Console ook niet." | "Je kunt ze niet van klassieke zoekresultaten scheiden, in analytics niet en in Search Console ook niet. Search Console toont sinds 2026 alleen apart hoe vaak je in die antwoorden verschijnt, zonder klikken." | https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports |
| 10 | seo-geo-ai-search/answer-engines-ai-overviews-en-llm-antwoorden.mdx | "Google-Extended regelt alleen het gebruik voor modeltraining, niet de zichtbaarheid in Search." | "Google-Extended regelt of Gemini je pagina's mag gebruiken voor training en om antwoorden op te baseren, niet de zichtbaarheid in Search." | https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers |
| 11 | seo-geo-ai-search/crawlbaarheid-interne-links-en-paginakwaliteit.mdx | "het aparte Google-Extended regelt alleen gebruik voor training." | "het aparte Google-Extended regelt alleen of Gemini je pagina's mag gebruiken voor training en om antwoorden op te baseren, niet je zichtbaarheid in Google Zoeken." | https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers |
| 12 | ai-assistenten/van-chat-naar-systeem.mdx | "Deze functies zitten doorgaans in betaalde abonnementen. Heb je die niet," | "Steeds meer van deze functies zitten ook in gratis accounts, met lagere limieten. Heb je ze niet," | https://help.openai.com/en/articles/10169521-projects-in-chatgpt; https://support.claude.com/en/articles/9517075-what-are-projects; https://blog.google/products/gemini/new-gemini-app-features-march-2025/ |
| 13 | ai-assistenten/bijlagen-projectkennis-en-gespreksstatus.mdx | "**Projectkennis** is wat betaalde assistenten bieden onder namen als Projects, custom GPT of Gem:" | "**Projectkennis** is wat de grote assistenten bieden onder namen als Projects, custom GPT of Gem, in gratis accounts vaak met lagere limieten:" | Zelfde als 12 |
| 14 | ai-automatiseren/n8n-make-en-zapier-achtige-platforms.mdx | "Rekent per operatie: elke module die draait telt mee" | "Rekent in credits: elke module die draait telt mee, AI-stappen soms zwaarder" | https://help.make.com/introducing-credits-new-billing-unit-live-in-make |
| 15 | bouwen-met-ai/row-level-security-uitgelegd.mdx | "In Supabase heet die de service-role-sleutel." | "In Supabase heet die de geheime sleutel (*secret key*, voorheen service-role-sleutel)." | https://supabase.com/docs/guides/getting-started/api-keys |
| 16 | bouwen-met-ai/row-level-security-uitgelegd.mdx | "De beheersleutel (service role) staat alleen aan de serverkant, nooit in de browser" | "De beheersleutel (secret key, voorheen service role) staat alleen aan de serverkant, nooit in de browser" | Zelfde als 15 |
| 17 | bouwen-met-ai/frontend-backend-database-auth-hosting.mdx | "Waarom mag de publieke Supabase-sleutel in de browser en de service-role-sleutel niet?" | "Waarom mag de publieke Supabase-sleutel in de browser en de geheime sleutel niet?" | Zelfde als 15 |
| 18 | bouwen-met-ai/omgevingsvariabelen-autorisatie-validatie-least-privilege.mdx | `NEXT_PUBLIC_SUPABASE_ANON_KEY=publieke-sleutel-mag-in-browser` | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=publieke-sleutel-mag-in-browser` | Zelfde als 15 |
| 19 | bouwen-met-ai/omgevingsvariabelen-autorisatie-validatie-least-privilege.mdx | `SUPABASE_SERVICE_ROLE_KEY=geheim-alleen-server` | `SUPABASE_SECRET_KEY=geheim-alleen-server` | Zelfde als 15 |

## Overige controles

### Video en schermopnames

Het type `LessonKind` kent geen `"video"`. Dertien lessen hebben een `video`-veld; bij alle dertien staat `provider: "placeholder"`. Voor alle dertien bestaat een productiescript in `src/content/video-production/`, maar geen opname.

| Cursus | Les | Soort | Belooft schermopname in samenvatting |
|---|---|---|---|
| ai-assistenten | we-bouwen-een-bedrijfsassistent | watch-me-build | ja |
| seo-geo-ai-search | van-gemiddelde-dienstenpagina-naar-sterke-bronpagina | build-with-me | nee |
| seo-geo-ai-search | ai-verkeer-herkennen-in-analytics | watch-me-build | ja |
| seo-geo-ai-search | waarom-deze-pagina-wel-bronwaardig-is | teardown | nee |
| seo-geo-ai-search | meet-vandaag-je-eerste-ai-referral-traffic | quick-win | nee |
| ai-marketing | we-bouwen-een-campagne-van-idee-tot-landingspagina | watch-me-build | ja |
| ai-content | een-stemprofiel-bouwen-uit-je-eigen-teksten | watch-me-build | ja |
| ai-content | van-een-expertinterview-naar-tien-stukken | build-with-me | nee |
| ai-automatiseren | je-eerste-workflow-in-tien-minuten | quick-win | nee |
| ai-automatiseren | wat-er-misgaat-in-deze-automation | teardown | nee |
| ai-automatiseren | van-formulier-naar-automatische-leadflow | watch-me-build | ja |
| bouwen-met-ai | van-prompt-naar-werkende-app | watch-me-build | ja |
| ai-klantcontact | deze-chatbot-klinkt-goed-maar-is-onveilig | teardown | nee |

Lessen zonder video die naar een schermopname verwijzen of erop leunen:

- ai-assistenten/van-chat-naar-systeem (explain): kondigt de schermopname van de volgende les aan.
- ai-assistenten/eindproject-mijn-bedrijfs-ai-assistent (project): "zoals in de schermopname".
- ai-marketing/het-grote-idee-en-het-kanaalplan (explain): kondigt de schermopname aan.
- seo-geo-ai-search/waar-komt-ai-verkeer-vandaan (explain): kondigt de schermopname aan.
- bouwen-met-ai/beschrijf-genereer-inspecteer-itereer-test (explain): kondigt de schermopname aan.
- bouwen-met-ai/tabellen-relaties-en-authenticatie (explain): verwijst naar "het URL-experiment uit de schermopname".
- bouwen-met-ai/row-level-security-uitgelegd (explain): de opening leunt op "de schermopname van module 2".
- bouwen-met-ai/eindproject-mijn-eerste-ai-enabled-business-app (project): "zoals in de schermopname".

### reviewedAt

`reviewedAt` staat alleen op cursusniveau, niet per les. Alle negen cursussen hebben `reviewedAt: "2026-10-01"`. Geen enkele is ouder dan zes maanden (grens: 25 mei 2026). Na deze audit is een nieuwe `reviewedAt` voor cursus 2, 3, 6, 7 en 9 te overwegen; dat is niet aangepast omdat cursusbestanden 01 en 03 al door ander werk gewijzigd zijn.

### Bron-URL's in `sources`

Elf unieke URL's, alle opgehaald op 25 november 2026.

| URL | Status | Opmerking |
|---|---|---|
| https://arxiv.org/abs/2005.11401 | 200 | |
| https://developers.google.com/search/docs/appearance/ai-features | 200 | |
| https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai | 200 | Vermeldt nu de AI-omnibus |
| https://eur-lex.europa.eu/eli/reg/2016/679/oj | 202 | Botcontrole van EUR-Lex; canonieke ELI-link, niet dood |
| https://nextjs.org/docs/app/guides/environment-variables | 200 | |
| https://openai.com/index/why-language-models-hallucinate/ | 200 | |
| https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/ | 200 | Noemt nog "ChatGPT Team" |
| https://platform.claude.com/docs/en/build-with-claude/context-windows | 200 | |
| https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training | 200 | De notitie "alleen bij opt-in" is te stellig: sinds augustus 2025 maakt elke consument een keuze (zie A9) |
| https://supabase.com/docs/guides/api/api-keys | 200 na doorverwijzing | Doorverwijzing naar https://supabase.com/docs/guides/getting-started/api-keys; niet dood, dus niet vervangen |
| https://www.autoriteitpersoonsgegevens.nl/actueel/ap-helpt-ontwikkelaars-en-organisaties-met-nieuwe-avg-richtlijnen-voor-generatieve-ai | 200 | Inhoud past niet bij de notitie (zie A11) |

Geen dode URL's gevonden. Er is dus niets vervangen.

## Open punten voor de auteur

Juridisch:

1. **AI-geletterdheid in de woordenlijst.** Opgelost op 25 november 2026: de term `ai-geletterdheid` volgt nu de tekst na de AI-omnibus (maatregelen nemen, geen gegarandeerd niveau). Bevestigd: de AI-omnibus is op 24 juli 2026 gepubliceerd en op 27 juli 2026 in werking getreden.
2. **Toon rond artikel 4.** De lessen in cursus 9 presenteren het leerplan met registratie als "aantoonbare invulling" van de plicht. Na de omnibus is het een inspanningsverplichting zonder vereist niveau. De registratie blijft verstandig, maar de auteur beslist of de nadruk op "aantonen" (bijvoorbeeld in `een-leerplan-voor-je-team.mdx`, `eindproject-human-ahead-ai-roadmap.mdx`, `tijd-omzet-vermeden-kosten-kwaliteit-risico.mdx`) moet verschuiven.
3. **Transparantieplicht chatbots (B6).** Artikel 50 lid 1 legt de plicht bij de aanbieder van het systeem. Een MKB-bedrijf dat een chatbot van een leverancier inzet, is niet altijd aanbieder. De lessen formuleren het als plicht voor "wie een AI-systeem met mensen laat communiceren". Juridische keuze: zo laten als praktische norm, of de rolverdeling noemen.
4. **Hoog-risico-datum (B5, B7).** Overweeg in `persoonsgegevens-…` en in de bronnotitie van courses/09 de nieuwe datum te noemen: bijlage III per 2 december 2027, bijlage I per 2 augustus 2028.
5. **Bronnotities in `src/content/courses/09-ai-operating-system.ts`.** Opgelost op 25 november 2026: de AP-notitie beschrijft nu wat de pagina zegt, de Anthropic-notitie volgt de les, `accessed` is bijgewerkt. Nog te overwegen: de AI-literacy Q&A van de Commissie als extra bron.
6. **Claude-bewaartermijn.** Bij toestemming voor training bewaart Anthropic gesprekken vijf jaar, anders dertig dagen. De auteur beslist of dat in `bewaartermijnen-en-rechten.mdx` thuishoort.

Leveranciers, prijzen en producten:

7. **Gemini Gems en bestanden (C4).** Niet te verifiëren per abonnement. Navragen of in een gratis account testen.
8. **Open modellen (C6).** Per genoemd model de licentie en downloadbaarheid nalopen, of de formulering algemener maken.
9. **`we-bouwen-een-bedrijfsassistent.mdx`** zegt dat de opname in "een betaald abonnement" gebeurt. Dat is een keuze voor de opname en mag blijven, maar het hoeft niet meer.
10. **Prijsmodellen automatisering.** Make rekent in credits, Zapier telt sommige AI-stappen zwaarder, n8n per uitvoering. De les blijft bewust generiek met "controleer de actuele voorwaarden". Bij een nieuwe opname van de video's de actuele namen gebruiken.

Techniek:

11. **Supabase-sleutels.** De oude anon- en service-role-sleutels worden eind 2026 uitgefaseerd. Controleer de video-productiescripts in `src/content/video-production/bouwen-met-ai/` en eventuele scènes op de oude namen. Overweeg de bron-URL in courses/07 te vervangen door de canonieke https://supabase.com/docs/guides/getting-started/api-keys.
12. **RLS standaard (F6).** In PostgreSQL staat RLS standaard uit; tabellen die via het Supabase-dashboard worden gemaakt, krijgen het wel standaard aan. Overweeg één zin nuance in `row-level-security-uitgelegd.mdx`.

Meten:

13. **Nieuw Search Console-rapport.** De lessen over AI-verkeer (`ai-verkeer-herkennen-in-analytics`, `maak-je-eigen-ai-traffic-dashboard`, `waarom-je-niet-alles-kunt-meten`) kunnen het rapport voor generatieve AI-vertoningen als extra bron gebruiken. Dat is een inhoudelijke keuze, geen correctie.

Productie:

14. **Video's.** Dertien lessen hebben een placeholder-video en acht andere lessen verwijzen naar die opnames. Besluiten: opnemen vóór publicatie, of de verwijzingen tijdelijk neutraal maken.

## Bronnenbeleid

Elke claim over wetgeving of over het beleid van een leverancier krijgt in `sources` een primaire bron en een controledatum (`accessed`). Primair betekent: de wettekst (EUR-Lex), de toezichthouder (AP, Europese Commissie) of de eigen documentatie van de leverancier, niet een blog of nieuwsbericht. Waar iets vaak verandert (abonnementsnamen, gratis functies, prijsmodellen, rapporten in Search Console), formuleert de les generiek en verwijst naar de actuele voorwaarden; een concrete naam of datum staat er alleen bij als die op de controledatum is nagekeken. Bij een wijziging van wet of beleid worden les, bronnotitie en woordenlijst samen bijgewerkt, en krijgt de cursus een nieuwe `reviewedAt`.

## Controle na afloop

- `npx tsx scripts/validate-content.ts`: 0 fouten, 0 waarschuwingen (9 cursussen, 172 lessen, 18 artikelen).
- `npx eslint src/content --max-warnings=0`: geslaagd, geen meldingen.
