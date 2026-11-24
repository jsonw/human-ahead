## Inhoudelijke beoordeling (handmatig, 2026-11-19/20)

Per cursus: juistheid, didactiek, relevantie voor ondernemers/MKB, en wat de visuele transformatie moet doen. Beoordeeld op basis van volledige lezing van minstens één les per cursus, alle gratis lessen, alle lessen met een scène, en een claimscan over alle 172 lessen (zie `research-and-sources.md`). Schaal: ✔ in orde · ◐ bruikbaar met aanpassing · ✘ herzien.

| Cursus | Juistheid | Didactiek | Relevantie | Oordeel en actie |
|---|:---:|:---:|:---:|---|
| 01 AI voor ondernemers | ✔ | ◐ | ✔ | Conceptueel sterk en goed geaard ("waarom AI geen database is"). Lessen zijn tekst-eerst; de drie instaplessen (jargon, ML/GenAI/LLM, database-vs-model) zijn de beste kandidaten voor *progressive-concept*-scènes, omdat ze de mentale modellen voor de hele catalogus leggen. |
| 02 AI-assistenten | ✔ | ✔ | ✔ | Contextvenster en briefing kloppen met de documentatie (Anthropic, OpenAI). Twee scènes live (ai-assistent, trucje-of-briefing). Productdetails (projecten, geheugen) zijn tijdsgebonden: bron met datum nu gekoppeld aan de contextvensterles; de projectenles verdient dezelfde koppeling bij de volgende revisie. |
| 03 SEO, GEO & AI-search | ◐ | ✔ | ✔ | Nuchter over GEO ("geen apart algoritme"), in lijn met Google's eigen uitleg; bron gekoppeld. Risico: cijfers over AI-referral-verkeer verouderen snel; de les is daar zelf voorzichtig over. Beste visuele kans: *comparison* (klassiek zoekresultaat vs AI-overzicht met query fan-out). |
| 04 AI-marketing | ✔ | ◐ | ✔ | Degelijk, maar het langst en het meest "lijstachtig" (positionering, bezwaren, review mining). Visuele winst zit in *practical-workflow*: één klantreis als scène waar de lessen op aanhaken. |
| 05 AI-content | ✔ | ✔ | ✔ | Stemprofiel-scène live. De briefing→outline→concept-keten is een natuurlijke *animated-process*. Dubbele definitie "Briefing" met cursus 02: één canonieke definitie in de glossary, de tweede les verwijst. |
| 06 AI-automatiseren | ✔ | ✔ | ✔ | Zes-blokken-scène live; n8n/Make/Zapier-terminologie klopt. Dubbele definitie "API" met cursus 07: zelfde oplossing. De module over agents hoort de nuance te houden dat deterministische workflows de standaard zijn. |
| 07 Bouwen met AI | ✔ (na correctie) | ✔ | ◐ | Twee scènes live (vijf lagen, prompt→app). **Correctie:** Supabase-sleutelnamen (publishable/secret) en de regel "nooit in een browser" toegevoegd. Relevantie voor een niet-technische ondernemer is het laagst van de catalogus; de visuele laag (architectuur, data-reis) is juist hier het verschil tussen begrijpen en afhaken. |
| 08 AI-klantcontact & KCC | ✔ | ✔ | ✔ | Zes-toepassingen-scène live; RAG-les nu herschreven en geanimeerd (normles). Claims over RAG, hallucinatie en overdracht kloppen met de literatuur. Escalatieles ("wanneer AI moet overdragen") is de volgende *decision-tree*-kandidaat. |
| 09 AI operating system | ✔ (na correctie) | ✔ | ✔ | Sterkste cursus op governance: AVG art. 28/33, AI-verordening-kalender en AP-waarschuwingen kloppen. **Correctie:** generalisatie over trainingsdata per leverancier vervangen door het feitelijke verschil (OpenAI opt-out, Anthropic opt-in). Groen/oranje/rood-indeling is een uitstekende *decision-tree*-scène. |

### Taalniveau

Gemiddeld 14 woorden per zin en 0 lessen boven 22 woorden per zin: B1/B2 wordt al gehaald. Dertien lessen hebben alinea's boven 110 woorden; die zijn in de audittabel per les aangemerkt en worden bij de visuele transformatie per les opgeknipt (de scène draagt dan het verhaal, de tekst de definitie, het voorbeeld en de oefening).

### Wat de transformatie niet mag kwijtraken

- De bedrijfsvoorbeelden (157 lessen, 91%): ze zijn het sterkste didactische middel in de catalogus en vormen de personages in de scènes.
- De Human Ahead-templates (PromptBlock): die zijn de "meeneembare" waarde per les.
- Les-ID's, modulequizzen en voortgang: ongewijzigd; het `scene`-veld is additief.

## Visual learning: één scène per module (24 november 2026)

De belofte van het platform is visueel leren. Tot deze ronde hadden 8 van de 63 modules een geanimeerde scène; nu hebben alle 63 er een (64 scènes). Per module is de leadles gekozen: de eerste `explain`-les, anders de eerste `read`-les, anders de eerste les. Die les opent nu op één scherm als scène (kader van bord 1h); de tekst staat eronder als "Verdieping".

### Werkwijze (herhaalbaar)

1. **Lezen, niet verzinnen.** Elke scène is gebouwd uit "De kern" en "Samengevat" van de les zelf. De scène voegt geen feiten toe; alles in `body` is herleidbaar naar de lestekst.
2. **Vaste vorm.** Vijf tot zeven stappen: probleem of idee → twee tot vier stappen techniek/voorbeeld → één `check` met twee opties (één juist, met uitleg bij beide) → samenvatting waarin alle stromen nog één keer lopen.
3. **Objecten uit de bibliotheek.** Vier tot zeven per scène, uitsluitend soorten uit `src/engine/visuals/library.ts`; de kleur komt uit de familie (mens, AI, data, apps, automatisering, infra, governance, ontwerp), nooit uit de les.
4. **Bouwer in plaats van handwerk.** `buildScene()` plaatst, verbindt en choreografeert; de auteur schrijft inhoud. Zo blijven 64 scènes consistent in maat, tempo en toon.

### Wat er inhoudelijk verandert

| Cursus | Scènes | Opmerking |
|---|---:|---|
| 01 AI voor ondernemers | 5 | vier lagen, assistent of agent, acht criteria, drie fasen klantmoment, impact × inspanning |
| 02 AI-assistenten | 7 | + drie manieren context, drie patronen, vier rondes, drie lagen assistent, controle op drie plekken |
| 03 SEO + GEO | 11 | weten/ophalen, crawlen-lezen-indexeren, entiteit, antwoordblok, gestructureerde data, vier routes AI-verkeer, vijf begrippen, kanalen, bronwaardig, concurrent X, GEO-audit |
| 04 AI Marketing | 6 | vier vragen, review mining, boodschaphiërarchie, grote idee, personalisatie, nulmeting |
| 05 AI Content | 7 | + zes vragen, briefing-outline-concept, artdirectie, script-storyboard-stem, repurposing, workflow |
| 06 AI-automatiseren | 7 | + trigger-stappen-acties, webhook, vijf AI-stappen, deterministisch/agentisch, betrouwbaarheid, leadflow |
| 07 Bouwen met AI | 7 | + beschrijf-genereer-inspecteer, API, MCP, database, vier beveiligingsregels |
| 08 AI-klantcontact | 7 | + kennisbank, vier soorten assistenten, overdracht, toon, vijf metingen |
| 09 AI Operating System | 7 | probleem-first, vier fasen, governance, drie soorten gegevens, mensen en AI, ROI, roadmap |

### Aanwijzingen voor de tekst van de leadlessen (volgende revisie)

De scène draagt nu het mechanisme; de tekst hoeft het niet meer stap voor stap te vertellen. Per leadles:

- **Inkorten wat de scène al toont.** De "Zo werkt het"-opsomming kan terug naar één alinea die verwijst naar de stappen; de tekst houdt de definitie, het bedrijfsvoorbeeld, de template (PromptBlock) en de oefening.
- **Eén zin als doel.** Elke scène heeft een `objective` (of de eerste uitkomst). Zet diezelfde zin bovenaan de les, zodat tekst en scène hetzelfde beloven.
- **De kennischeck één keer.** De scène heeft een check met uitleg; een tweede, identieke vraag in de tekst is dubbel. Houd in de tekst de reflectievraag ("welke taak van deze week…").
- **Lange alinea's.** De dertien lessen met alinea's boven 110 woorden (zie de audittabel) zijn nu bijna allemaal leadles; knip ze op bij de volgende revisie, het verhaal zit in de scène.
- **Wat niet mag vervallen:** bedrijfsvoorbeelden, templates, bronnen met datum, les-ID's en quizvragen; het `scene`-veld blijft additief.

### Contentproductie vanaf nu

Een nieuwe les wordt geschreven mét zijn scène: eerst de zes stappen als tekst (probleem, idee, techniek, voorbeeld, check, samenvatting), dan de scène uit diezelfde zes stappen, dan pas de verdiepende tekst. Een les zonder scène is de uitzondering en wordt in de matrix als "prioriteit 1" gemarkeerd.
