# Lessen schrijven voor Human Ahead

Dit is de werkinstructie voor iedereen (mens of agent) die lesteksten schrijft. Lees hem helemaal vóór je begint.

## Waar wat staat

- Cursusstructuur (modules, lessen, quizvragen, eindproject, resources): `src/content/courses/0X-<slug>.ts`
- Lesteksten: `src/content/lessons/<cursus-slug>/<les-slug>.mdx` — één bestand per les, bestandsnaam = `slug` uit het cursusbestand.
- Voorbeeldlessen om de toon en opbouw van af te kijken: `src/content/lessons/ai-voor-ondernemers/*.mdx`, `src/content/lessons/ai-automatiseren/denk-in-workflows-niet-in-tools.mdx`.
- Componenten (zonder import bruikbaar in MDX): `src/components/content/diagrams.tsx`, `Callout.tsx`, `PromptBlock.tsx`, `Checklist.tsx`, `TryIt.tsx`, `ExampleComparison.tsx`.
- Videoproductie-blueprints: `src/content/video-production/<cursus-slug>/<les-slug>.md`.

## Stem

Human Ahead klinkt als een collega die het zelf heeft gebouwd. Slim, direct, praktisch, Nederlands, menselijk. Concreet oordeel boven algemene beschrijving.

- Slecht: "AI-agenten transformeren de manier waarop moderne organisaties opereren."
- Goed: "Een agent is pas interessant als hij zelfstandig keuzes moet maken. Voor een vaste reeks stappen is een gewone workflow goedkoper en voorspelbaarder."

Vermijd: "ontgrendel", "revolutioneer", "in het huidige digitale landschap", "naar een hoger niveau", "gamechanger", "ongekende mogelijkheden", "de toekomst is nu", "het draait allemaal om", "de sleutel is", "of je nu … of …", "in een wereld waarin". Geen emoji. Geen uitroeptekens als enthousiasme. Niet elke alinea een drieslag. Geen "Niet X, maar Y" als tic (hooguit één keer per les).

Je-vorm. Korte zinnen afgewisseld met langere. Begin met de kern, niet met een aanloop.

## Waarheid

- Geen verzonnen statistieken, onderzoeken, citaten of klantuitspraken. Geen "72% van de MKB-bedrijven".
- Productnamen en functies: alleen wat je zeker weet. Geen versienummers, geen prijzen die volgende maand anders zijn. Schrijf "controleer de actuele voorwaarden van je tool" waar het ertoe doet.
- Wetgeving: AVG, AI-verordening (AI-geletterdheidsplicht art. 4 sinds februari 2025) — correct en voorzichtig. Geen juridisch advies.
- GEO/AI-search: nooit "doe X en ChatGPT noemt je". Onderscheid bekende best practices, plausibele optimalisatie, hypothese.
- "Gebruik hier geen AI voor" is een volwaardige conclusie.

## Vaste voorbeeldbedrijven

Gebruik deze drie consequent (fictief, intern consistent). Geen andere "klanten" verzinnen; een generiek voorbeeld ("een webshop in fietsonderdelen") mag wel.

- **Studio Noord** — interieurontwerpstudio, 5 mensen, Rotterdam. Richt kantoren en winkels in voor het MKB. Eigenaar: Sam de Vries.
- **Van Dijk Installatie** — installatiebedrijf, 8 monteurs + 1 kantoormedewerker, Amersfoort. Warmtepompen, cv, elektra.
- **Mira Coaching** — solo-ondernemer, loopbaancoach voor dertigers in hun eerste leidinggevende rol. Online en Utrecht.

`<ExampleBusiness id="studio-noord" | "van-dijk" | "mira">…</ExampleBusiness>` toont automatisch de bedrijfsintroductie.

## Pedagogiek per les

Bepaal vóór je schrijft:

1. Wat moet de lezer begrijpen?
2. Welk misverstand moet verdwijnen?
3. Wat kan hij morgen toepassen?
4. Waaruit blijkt dat het geleerd is? (Controleer jezelf)
5. Wat bouwt hij? (bij oefening/project)

Leer geen terminologie zonder bedrijfsrelevantie.

## Vorm per lestype (`kind`)

Niet elke les heeft elke component. Varieer bewust; 190 identieke essays is precies wat we niet willen.

| kind | Lengte | Vorm |
|---|---|---|
| `read` | 600–1.000 woorden | Wat je leert → Waarom → De kern (met één diagram) → Voorbeeld → Samengevat → Volgende les. Eventueel `TryIt` kort. |
| `explain` | 800–1.400 | Zoals read, plus: Zo werkt het (stappen), één `ConceptDiagram`/`WorkflowMap`/`ComparisonCards`/`DecisionMatrix`, een `MistakeCard`, een `PromptBlock` of `Checklist` als "Human Ahead template". |
| `exercise` | 500–900 | Kort waarom → `BuildStep`-reeks (3–6 stappen met minuten) → `WatchPoint` → `Checklist` "klaar als" → wat je bewaart voor later. |
| `watch-me-build` / `build-with-me` | 700–1.200 | Geschreven versie van de schermopname: wat je ziet, in `BuildStep`s, met `WatchPoint`s en de letterlijke prompts/instellingen in `PromptBlock`s. Plus een videoblueprint (zie onder). |
| `teardown` | 700–1.100 | Eén echt-ogend voorbeeld uit elkaar halen: `BeforeAfter`, `MistakeCard`s, wat je overneemt. |
| `quick-win` | 400–700 | Eén ding dat vandaag kan. `BuildStep` × 3, `Checklist`. |
| `project` | 800–1.200 | Wat je oplevert (deliverables uit `finalProject`), `BuildStep` per deliverable, kwaliteitscriteria als `Checklist`, hoe je het test op echte taken, wat je bewaart. |

Elke les eindigt met **## Samengevat** (3–4 bullets) en **## Volgende les** (2–3 zinnen die de brug slaan naar de volgende les uit het cursusbestand; bij de laatste les van een cursus: wat je nu hebt en welke cursus logisch volgt).

`read`/`explain` hebben ook **## Controleer jezelf** (3 vragen + *Antwoorden: …* cursief).

## Componenten (signaturen)

```mdx
<KeyTakeaways items={["…", "…", "…"]} />
<ConceptDiagram title="…" steps={[{ label: "…", sub: "…", accent: true }, …]} caption="…" />
<WorkflowMap title="…" nodes={[{ kind: "trigger"|"input"|"logic"|"ai"|"action"|"output"|"exception"|"human", label: "…" }, …]} />
<BeforeAfter beforeLabel="Voor" afterLabel="Na" before={<p>…</p>} after={<p>…</p>} metric="…" />
<DecisionMatrix xLabel={["Lage inspanning","Hoge inspanning"]} yLabel={["Lage impact","Hoge impact"]} quadrants={{ topLeft: { title: "…", items: ["…"] }, topRight: {…}, bottomLeft: {…}, bottomRight: {…} }} />
<ComparisonCards items={[{ title: "…", sub: "…", strong: ["…"], weak: ["…"], verdict: "…" }, …]} />
<MetricExplainer name="…" measures="…" misses="…" readAs="…" />
<ExampleBusiness id="studio-noord">…</ExampleBusiness>
<BuildStep n={1} title="…" minutes={5}>…</BuildStep>
<WatchPoint at="…">…</WatchPoint>
<MistakeCard mistake="…" fix="…" />
<Definition term="…">…</Definition>
<PullQuote>…</PullQuote>
<Callout kind="tip"|"warning"|"note"|"dont" title="…">…</Callout>
<TryIt title="…" minutes={15}>…</TryIt>
<PromptBlock title="…" goal="…" variables={["a","b"]}>…tekst met \{a\} en \{b\}…</PromptBlock>
<Checklist id="<cursus>-<les>-1" title="…" items={["…","…"]} />
<ExampleComparison beforeLabel="…" afterLabel="…" before={<p>…</p>} after={<p>…</p>} />
```

## MDX-valkuilen

- Accolades in lopende tekst en in PromptBlock-tekst escapen: `\{variabele\}`. Niet-geëscapete `{` breken de build.
- Geen `<` of `>` als los teken in tekst (schrijf "kleiner dan" of gebruik `&lt;`). Pijlen `→` zijn prima.
- Geen `import`-regels. Geen HTML-commentaar. Geen `<br>`.
- Koppen alleen `##` en `###`. Geen `#`.
- `Checklist`-id's moeten uniek zijn over de hele site: `<cursus-slug>-<les-slug>-<n>`.
- In JSX-props met strings geen dubbele aanhalingstekens binnen de string; gebruik enkele of herformuleer.
- Elke les begint direct met `## Wat je leert` (of bij exercise/quick-win/project met een korte intro-alinea gevolgd door `## Wat je maakt`).

## Videoblueprint

Voor elke les met `video:` in het cursusbestand (en alle `watch-me-build`/`build-with-me`) schrijf je naast de MDX een productiebestand:

`src/content/video-production/<cursus-slug>/<les-slug>.md`

```md
# <Lestitel>
- Cursus: … · Module: … · Les-slug: …
- Doel: (één zin)
- Vorm: schermopname met voice-over | talking head + scherm | animatie
- Doellengte: mm:ss
## Hoofdstukken
| Tijd | Titel | Wat er op het scherm gebeurt |
## Script (voice-over, letterlijk)
…
## Schermacties
1. …
## Overlays en visuals
- …
## B-roll
- …
## Downloads bij deze video
- …
## Transcriptconcept
(de voice-over als doorlopende tekst)
```

## Klaar?

- Bestandsnaam = les-slug, in de juiste cursusmap.
- Geen "wordt nog geschreven", "coming soon", "TODO", "lorem", "placeholder".
- Geen onge-escapete `{`.
- Lengte binnen de range van het lestype.
- Volgende-les-verwijzing klopt met het cursusbestand.
- `npm run validate:content` (als aanwezig) slaagt.
