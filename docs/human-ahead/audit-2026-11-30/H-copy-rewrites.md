# H. Concrete copy rewrites

Audit 30 november 2026, onderzoeker 2 (prefix `web`). Strategie achter deze teksten: `G-messaging-strategie.md`. Bevindingen en bewijs: `C-website-funnel.md`.

Afspraken voor deze teksten:
- Bedragen schrijf ik als `{jaarprijs}`, `{maandprijs}` en `{jaarprijs-per-maand}`: ze komen uit `src/config/pricing.ts` (copyrichtlijn: nooit een bedrag in een tekst).
- Getallen die de site berekent (cursussen, lessen, minuten, uren) staan als `{n}`.
- Knoppen volgen de copyrichtlijn: "Start de eerste les gratis", "Begin gratis", "Word lid".
- Geen gedachtestreepjes, zinsletters, B1.
- Waar ik de merkbelofte "Zie hoe AI werkt. Gebruik het met verstand." gebruik, is dat het voorstel uit G §5. Kiest de eigenaar ervoor de bestaande zin te houden, vervang dan door "Leer AI door te zien hoe het werkt."

## 1. Homepage hero

**Huidig** (`src/components/marketing/CampaignHero.tsx:162`, `:165-192`, `:195-197`, `:208`)
- Label: "Voor ondernemers die met AI willen beginnen"
- H1 (zichtbaar): "Minder [mailwerk]. Meer ondernemen." (schermlezer: "Minder handwerk. Meer ondernemen. Leer AI door te zien hoe het werkt.")
- Lead: "Korte lessen waarin je ziet hoe AI werkt. Daarna pas je het toe in je eigen bedrijf. Zonder jargon en zonder programmeren. Jij houdt de regie."
- Noot: "Geen account nodig · klaar in een kwartier"

**Nieuw**
- Label: "AI-lessen voor ondernemers, en voor iedereen die ermee aan de slag moet"
- H1: **Zie hoe AI werkt.<br>Gebruik het met verstand.**
- Lead: "Korte lessen waarin je stap voor stap ziet wat AI doet, waar het fout gaat en wie dan controleert. Daarna pas je het toe op je eigen werk. Vaktermen leggen we uit. Programmeren hoeft niet."
- Knoppen: "Start de eerste les gratis" · "Kies waar je begint"
- Noot: "Geen account nodig · de eerste les duurt {minuten} minuten"
- Kop boven de voorbeeldkaart (nieuw, klein): "Wat je leert, in één klusje" met de bestaande wissel "Minder mailwerk. / offertegedoe. / zoekwerk. / overtypen." als kaarttitel in plaats van als H1.
- Schermlezertekst van de H1 gelijk aan wat er staat.

**Onderbouwing:** de belofte van het product (leren, begrijpen) staat nu boven de vouw; de campagneregel blijft als bewijs in de voorbeeldkaart, waar hij laat zien wat je met het geleerde doet. "Zonder jargon" botst met het jargonbeleid van 29-11 (echte vakterm met uitleg); "Vaktermen leggen we uit" belooft wat de lessen doen. "Klaar in een kwartier" wordt het echte getal. Lost C-H1, H2, H3 op.

**Variant voor ondernemerscampagnes** (als de eigenaar de campagneregel als H1 wil houden):
- H1: "Minder mailwerk. Meer ondernemen."
- H2 direct eronder, in kopgrootte: "Leer AI door te zien hoe het werkt. Dan weet je wat je het uit handen geeft, en wat niet."

## 2. Homepage secties

### 2a. Nieuw blok direct onder de hero: wat je leert

- Eyebrow: "Wat je leert"
- Kop: "Begrijpen, beoordelen, toepassen."
- Drie kolommen:
  - **Begrijpen.** "Wat een taalmodel doet, waarom het soms iets verzint en welke soort AI je eigenlijk gebruikt."
  - **Beoordelen.** "Hoe je een antwoord controleert, wat je beter niet in een AI-tool zet en wanneer je AI juist niet inzet."
  - **Toepassen.** "Een assistent die je werk kent, een automatisering of een plan. Per cursus een werkstuk dat je blijft gebruiken."

**Onderbouwing:** de educatieve waarde (G §3) staat nergens op de homepage. Elk punt verwijst naar bestaande lessen (cursus 01 module 1 en 4, cursus 02 "betrouwbaarheid bewaken", eindprojecten). Geen beloftes over tijdwinst.

### 2b. "Zo werkt een les" (`src/app/(marketing)/page.tsx:28-44`, `:66-68`)

| Huidig | Nieuw |
|---|---|
| Intro: "Elke les begint met een diagram dat zich stap voor stap opbouwt, met een korte uitleg bij elke stap. Wil je dieper, dan lees je verder onder het diagram." | "Elke les bouwt een diagram stap voor stap op. Bij elke stap lees je in één zin wat er gebeurt, precies naast het onderdeel dat beweegt. De volledige uitleg kun je altijd openklappen." |
| Stap 2 "Doe het zelf": "Daarna pas je het toe, met je eigen bedrijf als voorbeeld: een korte opdracht, een template of een check van wat je net zag." | "Daarna doe je het zelf, met je eigen werk als voorbeeld. Wat je invult, bewaar je in je werkstuk en neem je mee naar de volgende les." |
| Stap 3 "Bouw iets dat blijft": "Elke cursus eindigt met een eindproject dat je in je bedrijf blijft gebruiken: een assistent, een workflow of een plan." | Behouden. |

**Onderbouwing:** "onder het diagram" klopt niet meer met de huidige lesvorm (uitleg zit in een zijpaneel "Volledige uitleg", **O** `img/web-preview-opening.jpg`). Het werkstuk is een van de sterkste onderscheidende punten en wordt nu niet genoemd.

### 2c. Cursussen op de homepage (`page.tsx:98-114`)

**Huidig:** "Negen cursussen. Begin bij wat jij nu nodig hebt." + negen kaarten.

**Nieuw:**
- Eyebrow: "Waar begin je?"
- Kop: "Begin bij de basis. Kies daarna je richting."
- Intro: "Iedereen start met dezelfde twee cursussen. Daarna kies je een vak of zet je AI in voor je hele bedrijf."
- Drie routekaarten (zie §3), daaronder de link "Bekijk alle {n} cursussen".

**Onderbouwing:** negen gelijkwaardige kaarten, waarvan zeven "Gevorderd", geven een beginner geen startpunt (C-H5).

### 2d. Voor wie (`page.tsx:133-137`)

**Huidig:** "Voor ondernemers die met AI willen beginnen." / "Je hebt geen IT-afdeling, wel een inbox die elke ochtend vol staat. …"

**Nieuw:**
- Kop: "Voor wie met AI aan de slag wil, zonder technische achtergrond."
- "Je hebt een bedrijf en een inbox die elke ochtend vol staat. Je wilt weten wat AI daaraan kan doen."
- "Of AI is ineens onderwerp op je werk, en je wilt meepraten en goede vragen stellen."
- "Je hoeft niet te programmeren. Je leert welke taak je als eerste aanpakt, hoe je een assistent instrueert en waar jij zelf blijft beslissen."
- Behouden: de redactieregel en "We beloven geen omzet of rankings."
- Link: "Met je team leren? Zo werkt het" naar `/teams`.

**Onderbouwing:** één extra herkenningsregel voor de professional (G §7) zonder doelgroeplijst (copyrichtlijn). Afhankelijk van het besluit van de eigenaar; zonder dat besluit alleen de laatste regel toevoegen.

### 2e. AI-zichtbaarheid (`page.tsx:115-127`)

**Advies:** verplaatsen naar `/membership`. Op de homepage hooguit één regel in de lidmaatschapskaart van het prijsblok: "Voor leden: zie of AI-assistenten je bedrijf noemen."

### 2f. Slotband (`page.tsx:154-159`)

| Huidig | Nieuw |
|---|---|
| "Je eerste les duurt nog geen kwartier. / Kijk mee en beslis daarna." | "Twaalf minuten. Dan weet je wat AI is. / Kijk mee en beslis daarna." |

**Onderbouwing:** concreet getal uit de les (12 minuten, **C**) en een opbrengst in plaats van alleen duur. Laat het getal berekenen uit `FIRST_LESSON` in plaats van het hard te schrijven.

## 3. Cursusoverzicht `/courses`

**Huidig** (`src/app/(marketing)/courses/page.tsx:76-77`, `:184`, `:208-210`)
- H1: "Negen cursussen, elk met een eindproject voor je bedrijf."
- Intro: "Korte lessen waarin je ziet hoe AI werkt. Daarna pas je het toe in je eigen bedrijf. Begin je net met AI? Start dan bij AI voor ondernemers."
- Routes: "Kies een route op je doel." / "Vijf vaste volgordes van cursussen, elk voor een ander doel." met kaarten "01 → 02 → 09".
- Slot: "Twijfel je waar je begint? / Begin bij de eerste les."

**Nieuw**
- H1: "Kies waar je begint."
- Intro: "Negen cursussen in drie routes. Begin je net met AI, start dan met route 1. Elke cursus begint met een gratis les."
- Routes (boven de catalogus, als drie kaarten met links):

| Route | Kaarttekst | Knop |
|---|---|---|
| 1. AI begrijpen en goed gebruiken | "Voor iedereen die begint. Je leert hoe AI werkt, hoe je een antwoord controleert en hoe je een assistent instrueert die je werk kent. **AI voor ondernemers** → **Werken met AI-assistenten**. Ongeveer {uren} uur. Je houdt over: een kansenkaart en je eigen assistent." | Start de eerste les gratis |
| 2. AI toepassen in je vak | "Na route 1. Kies één vak: **vindbaarheid**, **marketing**, **content** of **klantcontact**. Elke cursus eindigt met een plan of systeem voor je eigen werk." | Bekijk de vier vakcursussen |
| 3. AI inzetten in je bedrijf | "Na route 1. Je automatiseert één proces en maakt afspraken en een plan voor 90 dagen. **Automatiseren met AI** → **AI organiseren in je bedrijf**. Wil je zelf iets bouwen, neem dan **Bouwen met AI** erbij." | Bekijk route 3 |

- Catalogus-kop: "Alle cursussen"
- Niveaulabels: "Beginner" en "Na de basis" (in plaats van "Gevorderd").
- Lege toestand (`:164-165`), huidig "Geen cursus gevonden" / "Geen enkele cursus past bij deze combinatie van filters. Wis een filter of zoek op een ander woord." Nieuw: "Geen cursus gevonden" / "Niets past bij deze filters. Wis een filter, of begin bij route 1 als je niet weet waar je moet zoeken." met knoppen "Wis alle filters" en "Naar route 1".
- Slotband: "Twijfel je nog? / Begin met twaalf minuten." Body: "De eerste les van AI voor ondernemers legt uit wat AI is en welke soort jij gebruikt. Daarna weet je welke route bij je past."

**Onderbouwing:** routes zijn de keuzehulp; nu staan ze onderaan als nummers en twee ervan zijn gelijk (C-CO1 tot CO3). Drie routes volgen de voorkennis (cursus 04 en 05 vragen cursus 02). "Na de basis" zegt wat "Gevorderd" bedoelt zonder af te schrikken (CO4).

## 4. Drie cursuslandingspagina's

Velden staan in `src/content/courses/0*.ts`; de pagina is `src/app/(marketing)/courses/[slug]/page.tsx`.

### 4a. AI voor ondernemers (`01-ai-voor-ondernemers.ts`)

| Veld | Huidig | Nieuw |
|---|---|---|
| subtitle (r. 7) | "Van hype naar praktisch voordeel." | "Begrijp wat AI is, wat het kan en waar het misgaat." |
| outcome (r. 11) | "Na deze cursus weet je waar AI in jouw bedrijf werkelijk waarde kan opleveren, en waar niet." | "Na deze cursus kun je uitleggen hoe AI werkt, herken je wanneer het iets verzint en weet je waar het in jouw werk iets oplevert, en waar niet." |
| forWho (r. 16-18) | "Je gebruikt AI al, maar hebt het gevoel dat er meer in zit" / "Je wilt begrijpen waar je over meepraat" / "Je wilt een eerste, onderbouwde keuze maken" | "Je begint net, of je gebruikt ChatGPT af en toe" / "Je wilt begrijpen waar je over meepraat" / "Je wilt een eerste, onderbouwde keuze maken over AI in je werk" |
| Rail, prijsregel (`[slug]/page.tsx:261`) | "{jaarprijs-per-maand} per maand · alle 9 cursussen" | "{jaarprijs-per-maand} per maand bij jaarbetaling, of {maandprijs} per maand" |
| Rail, eerste punt (`:278`) | "42% van de tijd zelf doen" | "{n} oefeningen en een eindproject" |
| Slotband (`:330-332`) | "Bouw je eigen AI-kansenkaart. / Begin met de eerste les." | "Begrijp AI in vijf modules. / Begin met de eerste les." |

**Onderbouwing:** de startcursus moet de beginner noemen (C-CL2) en de literacy-opbrengst (uitleggen, herkennen) vooraan zetten; de bestaande "youLearn"-lijst bevat die al ("waarom het soms onzin vertelt"). Het percentage zelf doen is afgeleid uit lessoorten en dus schijnprecisie (CL4). De maandprijs moet "bij jaarbetaling" krijgen (CL1, P1).

### 4b. SEO + GEO (`03-seo-geo-ai-search.ts`)

| Veld | Huidig | Nieuw |
|---|---|---|
| title (r. 6) | "SEO + GEO: gevonden worden in Google én AI" | "Gevonden worden in Google en AI-assistenten (SEO en GEO)" |
| subtitle (r. 7) | "Vindbaarheid wanneer mensen niet meer alleen zoeken, maar vragen stellen." | Behouden. |
| outcome (r. 11) | "Na deze cursus heb je een meetbaar plan om beter zichtbaar te worden in Google én in AI-assistenten." | "Na deze cursus begrijp je hoe Google en AI-assistenten bronnen kiezen, meet je waar je nu staat en heb je een plan voor de pagina's die je eerst verbetert." |
| forWho (r. 15) | "Je klanten zoeken online naar wat jij aanbiedt" / "Je wilt ook gevonden worden in AI-assistenten" / "Je vraagt je af of ChatGPT je bedrijf kent" | Behouden, plus: "Je hebt toegang tot je website en kunt daar teksten aanpassen" |
| Meta in de kop | "Ongeveer 13 uur · 11 modules · 39 lessen" | Behouden, plus de regel: "De grootste cursus. Doe hem in delen: elke module levert een stuk van je plan op." |

**Onderbouwing:** de vakterm blijft (copyrichtlijn: GEO mag in deze cursus), maar de titel begint met wat de lezer wil. De uitkomst krijgt een begripsdeel naast het plan. De omvang (13 uur) wordt eerlijk en hanteerbaar gemaakt (C, verwachtingen).

### 4c. Bouwen met AI (`07-bouwen-met-ai.ts`)

| Veld | Huidig | Nieuw |
|---|---|---|
| title (r. 6) | "Bouwen met AI: Lovable, API's, MCP & moderne apps" | "Zelf een app bouwen met AI" |
| subtitle (r. 7) | "Van idee naar werkende digitale oplossing." | "Begrijp hoe software in elkaar zit, en bouw een eerste prototype met tools als Lovable." |
| outcome (r. 11) | "Na deze cursus begrijp je hoe moderne AI-ondersteunde software in elkaar zit en heb je een werkend prototype." | "Na deze cursus weet je wat een API, een database en MCP zijn, wat je controleert voordat er echte gegevens in gaan, en heb je een werkend prototype." |
| forWho (r. 15) | "Je hebt een idee voor een eigen tool" / "Je bent niet technisch, maar wilt begrijpen wat een ontwikkelaar doet" / "Je hebt weleens gedacht: kunnen we dat niet zelf bouwen?" | Behouden. |
| prerequisites (r. 25) | "Cursus 2 en bij voorkeur 6" / "Geen programmeerervaring nodig" | "Werken met AI-assistenten (cursus 2). Automatiseren (cursus 6) helpt." / "Geen programmeerervaring nodig" |

**Onderbouwing:** de titel met vier vaktermen schrikt precies de lezer af die "niet technisch" is (C-CO5). De vaktermen verhuizen naar de uitkomst, met wat je ermee kunt, conform het jargonbeleid.

### 4d. Extra: AI organiseren in je bedrijf (`09-ai-operating-system.ts`), voor de leidinggevende

| Veld | Huidig | Nieuw |
|---|---|---|
| forWho (r. 15) | "Je wilt bewust kiezen waar AI in je bedrijf wel en niet komt" / "Je medewerkers gebruiken AI al, maar ieder op een eigen manier" / "Je bent klaar met losse experimenten" | Behouden, plus: "Je bent verantwoordelijk voor hoe je team AI gebruikt" |
| prerequisites (r. 25) | "Cursus 1 en minstens één praktijkcursus (2–8)" | "AI voor ondernemers en minstens één andere cursus" |

**Onderbouwing:** cursus 09 is de inhoudelijke ingang voor journey B; de regel maakt dat zichtbaar. De voorkennis zonder gedachtestreepje en zonder nummers die de lezer moet opzoeken.

## 5. Prijzen en lidmaatschap

### 5a. `/pricing` (`src/app/(marketing)/pricing/page.tsx:45-46`, `src/config/pricing.ts:58-62`, `:76-84`)

| Element | Huidig | Nieuw |
|---|---|---|
| Kop | "Begin gratis. Word lid als het je helpt." | Behouden. |
| Intro | "Gratis kost niets en vraagt geen betaalgegevens. Als lid krijg je alle cursussen, oefeningen en eindprojecten. Jij bepaalt wanneer dat de volgende stap is." | "Gratis kost niets en vraagt geen betaalgegevens. Als lid volg je alle cursussen, met oefeningen, werkstukken en een eindproject per cursus. Jij bepaalt wanneer dat de volgende stap is." |
| Gratis, punt 1 | "De eerste les van elke cursus" | "De eerste les van elke cursus (van de twee startcursussen de eerste twee)" |
| Gratis, punt 4 | "1 vindbaarheidscheck van je website per dag" | "Eén vindbaarheidscheck per dag: check of je website goed te vinden is in Google en AI-assistenten" |
| Lid, volgorde | Alle cursussen / Oefeningen en eindproject / Certificaat / Templates / AI-zichtbaarheid (tot 20 vragen) / 5 vindbaarheidschecks / Nieuwe cursussen | 1 "Alle {n} cursussen en {n} lessen" 2 "Oefeningen, werkstukken en een eindproject per cursus" 3 "Een certificaat met verificatielink per afgeronde cursus" 4 "Templates, prompts en werkboeken" 5 "Nieuwe cursussen en updates zonder meerprijs" 6 "Extra voor leden: zie of AI-assistenten je bedrijf noemen (tot {n} vaste vragen die we voor je volgen) en {n} vindbaarheidschecks per dag" |
| Lid, noot | "Per maand betalen? Dan zeg je maandelijks op." | "Per maand betalen? Dan zeg je per maand op. Per jaar? Na het eerste jaar zeg je op met hooguit een maand opzegtermijn." |

**Onderbouwing:** leren eerst, meten als extra (G §3). "Vragen" wordt "vaste vragen die we voor je volgen" (het is een limiet op het aantal gevolgde vragen, `src/lib/entitlements.ts:37`). De noot neemt de voorwaarden over zodat het betaalmoment niets anders zegt dan `/abonnementsvoorwaarden` (C, P0).

### 5b. Billing in de app (`src/app/app/billing/page.tsx:64`, `:88`), P0

| Huidig | Nieuw |
|---|---|
| "Betaal je per maand, dan zeg je per maand op. Betaal je per jaar, dan loopt je lidmaatschap een jaar en wordt het daarna elk jaar verlengd, tenzij je opzegt." | "Betaal je per maand, dan zeg je per maand op. Betaal je per jaar, dan loopt het eerste jaar door tot het einde. Daarna loopt je lidmaatschap door en zeg je op wanneer je wilt, met hooguit een maand opzegtermijn. Je krijgt 30 dagen vóór de verlenging een herinnering." |
| "Opzeggen kan altijd, zonder opzegtermijn of verplichte reden. Je houdt toegang tot het einde van de betaalde periode." | "Opzeggen kan altijd, zonder verplichte reden. Je houdt toegang tot het einde van de periode waarvoor je hebt betaald." |

**Onderbouwing:** gelijk aan `abonnementsvoorwaarden/page.tsx:16` en `faq.ts:21`. Laat een jurist de definitieve tekst toetsen.

### 5c. Na betalen (`billing/page.tsx:36-40`), samen met een technische wijziging

| Huidig | Nieuw |
|---|---|
| "Bedankt. We verwerken je betaling." / "Zodra de betaalprovider de betaling bevestigt (meestal binnen een minuut), staat je lidmaatschap hieronder. …" | Kop: "Welkom als lid." Tekst: "We verwerken je betaling; dat duurt meestal minder dan een minuut. Je kunt meteen verder." Knop (primair): "Ga verder met {lestitel}". Tweede: "Naar je cursussen". |

**Onderbouwing:** de leerling kwam van een les; die les moet de volgende stap zijn (C, funnel). Vereist dat `from` wordt doorgegeven aan `redirectUrl` in `src/lib/billing/mollie.ts:70`.

### 5d. Slotscherm betaalde les (`src/app/app/courses/[courseSlug]/[lessonSlug]/page.tsx:72-79`)

| Huidig | Nieuw |
|---|---|
| Kop: "Je hebt de gratis lessen gedaan" / "Deze les is voor leden" | Behouden. |
| "Je hebt 2 van 21 lessen gedaan. Als lid ga je verder met "…". Je krijgt alle cursussen, de eindprojecten en het materiaal." | "Je hebt {n} van {n} lessen gedaan. Als lid ga je verder met "{lestitel}" en volg je alle cursussen, met werkstukken en een eindproject per cursus." + prijsregel: "{maandprijs} per maand, per maand opzegbaar. Of {jaarprijs} per jaar." |
| Knop: "Word lid om verder te gaan" | Behouden. |

**Onderbouwing:** de knop gaat nu naar het jaarbedrag (`interval=yearly`). Na twee lessen past een lage drempel; laat beide bedragen zien, maand eerst (**I**, te valideren **V**).

### 5e. `/membership`

| Element | Huidig (`membership/page.tsx`) | Nieuw |
|---|---|---|
| H1 (`:79-81`) | "Alle cursussen, toegepast op je eigen bedrijf." | "Alle cursussen. Toegepast op je eigen werk." |
| Lead (`:84`) | "Je leert AI door te zien hoe het werkt. Daarna pas je het toe in je eigen bedrijf, met een eindproject per cursus en templates die je meteen kunt gebruiken." | Behouden. |
| Probleemkop (`:123`) | "Je hoeft niet nóg meer over AI te lezen. / Je moet weten wat je ermee gaat doen." | "Meer lezen over AI helpt niet. / Zien hoe het werkt wel." |
| Pijnpunten (`:33-40`) | Zes, waarvan twee over ChatGPT en vindbaarheid | Vervang "Komen er klanten via ChatGPT bij mij?" door: "Ik weet niet of ik kan vertrouwen wat ChatGPT zegt." / "Je leert waarom een taalmodel soms iets verzint en welke drie controles je doet voordat je iets verstuurt." |
| Vier stappen (`:138-144`) | "Een cursus stopt na de laatste les. Als lid ga je daarna verder." Leren / Bouwen / Meten / Verbeteren | "Een cursus stopt na de laatste les. Als lid ga je verder." 1 Begrijpen: "Zie hoe het werkt, en wanneer je het juist niet gebruikt." 2 Toepassen: "Oefeningen en een werkstuk op je eigen werk." 3 Afronden: "Een eindproject en een certificaat per cursus." 4 Bijblijven: "Nieuwe lessen en bijgewerkte cursussen, met de datum van de laatste controle." |
| Sectienaam (`:209`) | "Playbooks" | "Stappenplannen" |
| AI-zichtbaarheid (`:186`) | Eigen grote sectie halverwege | Na de vergelijkingstabel, onder de kop "Extra voor leden". |

**Onderbouwing:** het lidmaatschap verkoopt nu een leer- én een meetproduct; voor de beginner wordt leren het hoofdverhaal (C-ME1, ME3). "Bijblijven" dekt de tiende waardebelofte uit de opdracht.

## 6. Teams `/teams`

**Huidig** (`src/app/(marketing)/teams/page.tsx:44`, `:63`, `:91`)
- H1: "Alle cursussen voor je hele team, met overzicht."
- Intro: "Eén werkruimte, leerroutes per rol, voortgang en certificaten. Na een gesprek van een half uur krijg je een voorstel. Geen verkooptraject."
- Blok: "Eén werkruimte voor het hele team."

**Nieuw**
- H1: "Zo leert je team AI begrijpen en verstandig gebruiken."
- Intro: "Iedereen in je team ziet hoe AI werkt, oefent op het eigen werk en rondt af met een certificaat. Jij ziet de voortgang. Na een gesprek van een half uur krijg je een voorstel."
- Nieuw blok "Waarom nu": "Sinds februari 2025 vraagt de Europese AI-verordening organisaties die AI gebruiken om te zorgen dat hun mensen er voldoende verstand van hebben. Onze cursussen helpen je team die kennis op te bouwen. Of dat voor jullie genoeg is, hangt af van hoe jullie AI inzetten; daar denken we in het gesprek over mee."
- Blok "Wat je team krijgt" (alleen wat bestaat, te controleren tegen het product): "Alle cursussen voor ieder teamlid" / "Een eigen account per teamlid; notities blijven privé" / "Voortgang en afronding per cursus" / "Certificaten met verificatielink" / "Plekken toewijzen en overdragen". "Leerroutes per rol" en "AI-volwassenheidsscan" pas noemen als ze in het product staan.
- Knoppen: "Plan een gesprek" · "Start de eerste les gratis".

**Onderbouwing:** een leidinggevende koopt een uitkomst (een team dat AI begrijpt), geen werkruimte (C-TE1). De verwijzing naar art. 4 AI-verordening is een feitelijke reden (**R**, https://eur-lex.europa.eu/eli/reg/2024/1689/oj) zonder nalevings- of certificeringsclaim; laat de formulering juridisch toetsen. "Geen verkooptraject" valt weg (TE3). Functies die niet bestaan, vallen weg (TE2).

## 7. Artikelen en gidsen (zijbalk)

**Huidig** (`src/components/content/ArticleView.tsx:144-146`): "Wil je dit toepassen?" / "Explore is gratis; de eerste les van elke cursus ook." / knop "Begin gratis" naar `/register`.

**Nieuw** (met gekoppelde cursus): "Liever zien hoe het werkt?" / "De eerste les van {cursustitel} is gratis en werkt zonder account." / knop "Start de gratis les" naar de previewles van `relatedCourse`.
Zonder gekoppelde cursus: dezelfde tekst met AI voor ondernemers.

**Onderbouwing:** "Explore" is een verboden term (copyrichtlijn); de knop vroeg een account voor iets wat zonder account kan (C-KN1).

## 8. Registratie `/register`

**Huidig** (`src/app/(auth)/register/page.tsx:35-39`, `:75`)
- Gratis: "Begin gratis" / "Een account is genoeg om te beginnen. Geen betaalgegevens nodig."
- Lid: "Word lid" / "Maak eerst je account aan. Als je je e-mailadres hebt bevestigd, word je lid." + onderaan de zijkolom: "Je begint met een gratis account. Je betaalt pas als je je e-mailadres hebt bevestigd. Je kunt ook eerst rondkijken."

**Nieuw**
- Gratis: "Begin gratis" / "Met een account bewaren we waar je bent. Geen betaalgegevens nodig."
- Lid: "Word lid in twee stappen" / "1. Maak je account aan en bevestig je e-mailadres. 2. Kies per maand of per jaar en betaal. Tot die tweede stap kost het niets."
- Zijkolom bij lid, prijsregel: "{jaarprijs} per jaar, of {maandprijs} per maand" (staat al zo); de kleine letters onderaan vervallen omdat ze nu in de intro staan.
- Op een omgeving zonder database: in plaats van "Een account maken werkt zodra de database is gekoppeld. Zie .env.example." de tekst "Account maken kan hier nu niet. Je kunt wel de demo bekijken." met link naar `/demo` (of de melding alleen in ontwikkelmodus tonen).

**Onderbouwing:** de lezer die op "Word lid" klikte, moet bij de kop al weten dat er eerst een gratis account komt (C-RE3). Ontwikkelaarstekst hoort niet bij een bezoeker (RE1).

## 9. Onboarding

### 9a. Vragen (`src/app/app/onboarding/page.tsx:18-19`, `src/components/learn/OnboardingForm.tsx:8-32`)

**Huidig:** "Vier vragen, dan weten we waar je begint." Vragen: wat past bij jou (zeven persona's), waarvoor wil je AI gebruiken (acht interesses), hoe ervaren ben je (vier niveaus), hoeveel wil je leren (lessen per week).

**Nieuw:** "Twee vragen, dan weet je waar je begint."
1. "Wat wil je eerst?"
   - "Begrijpen wat AI is en hoe ik het goed gebruik" → route 1
   - "AI toepassen in mijn vak (marketing, content, klantcontact of vindbaarheid)" → route 1, daarna vakcursus
   - "AI inzetten in mijn bedrijf of team" → route 1, daarna route 3
2. "Hoeveel tijd heb je per week?" "Ongeveer een half uur" / "Ongeveer een uur" / "Twee uur of meer". Hulptekst: "Een les duurt meestal 10 tot 20 minuten, een oefening tot 40."

**Onderbouwing:** ervaring en persona sturen de aanbeveling nu niet (`src/lib/learning.ts:62-77`); vraag alleen wat je gebruikt (C-OB1). De drie antwoorden zijn de drie routes uit G §14 en geven de professional een plek (OB2). Tijd in minuten is eerlijker dan "lessen per week" bij lessen van wisselende lengte (OB3).

### 9b. Startpunt (`src/app/app/onboarding/klaar/page.tsx:41-62`)

| Huidig | Nieuw |
|---|---|
| "Dit is waar je begint." | "Je route: {route}." |
| "Weekdoel: 3 lessen per week, ongeveer 45 minuten." | "Je weekdoel: ongeveer {minuten} minuten. Dat is één cursus in ongeveer {weken} weken." |
| "Begin klein: de eerste les, "AI zonder jargon", duurt 12 minuten en is gratis." | Behouden. |
| Tweede knop: "Doe eerst de AI-kansenscan" | "Weet je nog niet waar AI je helpt? Doe de AI-kansenscan (5 minuten)" als tekstlink onder de knop. Controleer de duur van de scan voordat je het getal noemt. |

## 10. Lege toestanden en afrondingsberichten

| Plek | Huidig | Nieuw | Onderbouwing |
|---|---|---|---|
| Afronding gratis les (`preview/[lesson]/page.tsx:64`) | "Met een gratis account houden we bij waar je bent en ga je verder met les 2: {titel}. Als lid krijg je de hele cursus en bouw je AI-kansenkaart." | "Je weet nu welke soort AI je gebruikt en wie controleert als het fout gaat. Met een gratis account bewaren we dat en ga je verder met les 2: {titel}. Als lid volg je de hele cursus en maak je je eigen {builds}." | Opbrengst benoemen vóór de vraag; lidwoord (C-PL2, PL3). Laat de eerste zin uit de les-samenvatting komen, niet hard. |
| Afronding gratis les, noot (`:75`) | "Een gratis account is genoeg. Heb je er al een? Dan ga je meteen verder." | Behouden. | Helder. |
| Les afgerond (`LessonCompleteButton.tsx:71`) | "Les afgerond" | "Les afgerond. {Dit neem je mee: insight}" | Herhaal de kern op het moment van afronden (retentie, **I**). |
| Module afgerond (`:71`) | "Module afgerond: {titel}" | "Module {titel} afgerond. Je werkstuk is bijgewerkt." (alleen als dat zo is) | Verbindt afronding met het werkstuk. |
| Cursus afgerond, cursuspagina (`app/courses/[courseSlug]/page.tsx:92-102`) | "Cursus afgerond." + "Kies je volgende cursus" | "Cursus afgerond. Je {builds} staat in je werkstuk." + primair "Volgende in je route: {cursus}" + "Bekijk je certificaat" | Route gebruiken in plaats van het hele overzicht (C-CL6). |
| Dashboard alles af (`app/page.tsx:222`) | "Alles afgerond. Kies je volgende cursus." | "Alle cursussen in je route afgerond. Kies je volgende route, of herhaal een les als geheugensteun." | Komt alleen voor bij routegebruik; "alles" klopt niet als er nog cursussen buiten de route zijn. |
| Demo, afronding (`LessonCompleteButton.tsx:87`) | "In de demo wordt dit na de sessie gewist. Begin gratis om je voortgang te bewaren." | Behouden. | Eerlijk en duidelijk. |
| Demobalk (O, `img/web-demo-start.jpg`) | "Je kijkt mee als Sam de Vries (Studio Noord). In de demo staat alles open en wordt alles na de sessie gewist. Met een gratis account begin je met de gratis lessen." | "Je kijkt mee als Sam, een voorbeeldlid. Alles staat open en wordt na de sessie gewist. Zelf beginnen? De eerste les is gratis." | Korter; maakt duidelijk dat Sam een voorbeeld is. |
| Billing, geen betalingen (`billing/page.tsx:97`) | "Nog geen betalingen. Zodra je lid wordt, staan hier je betalingen met een betalingsbewijs." | Behouden. | Goed. |
| Cursusoverzicht, geen resultaat | zie §3 | zie §3 | |

## 11. Kleine correcties (quick wins)

| Bestand:regel | Huidig | Nieuw |
|---|---|---|
| `src/components/marketing/Header.tsx:164-166` | gedockt: "Start gratis" | "Begin gratis" |
| `src/app/(marketing)/courses/[slug]/preview/[lesson]/page.tsx:29` | "{les} — gratis les uit {cursus}" | "{les}: gratis les uit {cursus}" |
| `src/app/(marketing)/abonnementsvoorwaarden/page.tsx:9` | "… loopt, verlengt en stopt — en wat je herroepingsrecht is." | "… loopt, verlengt en stopt, en wat je herroepingsrecht is." |
| `src/app/(marketing)/abonnementsvoorwaarden/page.tsx:38` | "Upgraden naar Lidmaatschap Pro kan altijd" | "Heb je al Lidmaatschap Pro, dan blijft dat werken." (of de zin schrappen) |
| `src/content/courses/index.ts:39` | "Gevorderd" | "Na de basis" |
| `src/content/courses/index.ts:45-49` | "Explain", "Watch me build", "Build with me", "Teardown", "Quick win" | "Uitleg", "Kijk mee", "Doe mee", "Ontleed", "Quick win" (vakterm mag blijven) |
| `src/app/(marketing)/academy/page.tsx:27` | "De kern: Heldere uitleg, zonder jargon." | "De kern: heldere uitleg; vaktermen leggen we uit." |
| `src/app/(marketing)/about/page.tsx:35` | "Technologie hoort mensen vooruit te helpen." | "We laten zien hoe AI werkt, zodat jij beslist wat je ermee doet." |
