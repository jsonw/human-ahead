# G. Messaging- en contentstrategie

Audit 30 november 2026, onderzoeker 2 (prefix `web`). Bijbehorende bevindingen en bewijs: `C-website-funnel.md`. Concrete teksten: `H-copy-rewrites.md`.

Herkomst: **O** geobserveerd, **C** code/content, **R** bron, **I** interpretatie, **V** te valideren met echte gebruikers. Alle doelgroepuitspraken hieronder zijn hypothesen (**V**); er is geen gebruikersonderzoek gedaan.

## 1. Wat er nu staat

| Laag | Tekst | Bron |
|---|---|---|
| Propositie (vast) | "Leer AI door te zien hoe het werkt." | `src/config/site.ts:17`, copyrichtlijn |
| Vervolgzin | "Daarna pas je het toe in je eigen bedrijf." | copyrichtlijn |
| Campagneregel homepage | "Minder handwerk. Meer ondernemen." (zichtbaar als "Minder mailwerk/offertegedoe/zoekwerk/overtypen.") | `site.ts:18`, `CampaignHero.tsx:165-192` |
| Doelgroep | "Ondernemers die met AI willen beginnen" (één doelgroep) | `site.ts:25`, copyrichtlijn |
| Lead homepage | "Korte lessen waarin je ziet hoe AI werkt. Daarna pas je het toe in je eigen bedrijf. Zonder jargon en zonder programmeren. Jij houdt de regie." | `CampaignHero.tsx:195-197` |
| Losse koppen | "Technologie hoort mensen vooruit te helpen." (`/about`), "Je hoeft niet nóg meer over AI te lezen." (`/membership`), "Begin gratis. Word lid als het je helpt." (`/pricing`) | **C** |

De basis is goed: de propositie is concreet, waar en onderscheidend in vorm. Het probleem is de volgorde: de bezoeker ziet eerst de campagneregel (productiviteit), pas daarna en half de propositie (leren), en nergens de educatieve opbrengst (begrijpen, beoordelen, verstandig gebruiken).

## 2. "Minder handwerk. Meer ondernemen." beoordeeld

| Criterium | Oordeel | Toelichting |
|---|---|---|
| Direct duidelijk | Ja | Kort, ritmisch, in ondernemerstaal. |
| Herkenbare behoefte | Ja, voor ondernemers met terugkerend werk | Mailwerk, offertes, bonnetjes: precies de klusjes uit het voorbeeld. |
| Past bij het product | Gedeeltelijk | Het product is een leerplatform. De eerste les gaat over de vier lagen van AI, niet over mailwerk (**O**). Het taakvoorbeeld beschrijft wat AI-tools doen, niet wat Human Ahead doet. |
| Onderscheidend | Nee | Elke AI-tool en elke automatiseringsdienst belooft minder handwerk. ChatGPT, Copilot en een automatiseringsbureau kunnen deze kop ook voeren (**I**). |
| Eerlijk volgens eigen richtlijn | Grensgeval | De copyrichtlijn zegt "Beloof geen omzet, rankings, besparingen of tijdwinst". "Minder mailwerk" is een impliciete tijdwinstbelofte. |
| Doet recht aan educatieve waarde | Nee | Begrijpen, kritisch controleren en verantwoord toepassen komen in de kop niet voor. |
| Doelgroepbreedte | Smal | Wie in loondienst werkt of leiding geeft, "onderneemt" niet en herkent zich niet. |

**Conclusie (I):** een goede instapbelofte en campagneregel voor één segment (de ondernemer met terugkerend werk), geen merkpropositie. Behoud de regel als campagnetaal en als voorbeeldkader ("zo pak je mailwerk aan"), maar zet de leerbelofte erboven.

## 3. Waardelagen: nu en voorgesteld

| Laag | Wat het nu is | Voorstel |
|---|---|---|
| Merkbelofte | Impliciet: "Leer AI door te zien hoe het werkt" (onzichtbaar in de hero) | "Zie hoe AI werkt. Dan weet je wat je ermee doet." Eén regel boven alles. |
| Functionele waarde | Korte lessen, eindproject, templates, certificaat, AI-zichtbaarheid | Lessen waarin je ziet wat er gebeurt; per cursus een werkstuk voor je eigen werk; certificaat. AI-zichtbaarheid als extra voor leden, niet als pijler. |
| Emotionele waarde | "Jij houdt de regie" | Van onzeker naar zeker: je kunt meepraten, je weet wanneer je AI niet vertrouwt, je hoeft niet achter elke nieuwe tool aan. |
| Educatieve waarde | Nauwelijks benoemd | Je begrijpt hoe AI werkt (vier lagen, taalmodel, waarom het verzint), je beoordeelt uitkomsten (controleren, bronnen), je gebruikt het verantwoord (privacy, wie controleert), je past het zelfstandig toe. |
| Praktische resultaten | Negen eindprojecten (kansenkaart, assistent, automatisering, roadmap) | Behouden; koppel elk eindproject aan wat je daarna kunt, niet alleen wat je hebt. |
| Onderscheidend vermogen | Vorm (diagram per stap) staat in "Zo werkt een les" | Zie §4: de vorm, het eigen bedrijf als voorbeeld, eerlijk over grenzen, Nederlands en gedateerd. |
| Commerciële belofte | "Begin gratis. Word lid als het je helpt." | Behouden. Eerlijk en passend. |

## 4. Is AI-geletterdheid onderscheidend of de categorie?

**Categorie (I, R).** AI-geletterdheid is de behoefte, niet het verschil. Sinds 2 februari 2025 verplicht de AI-verordening aanbieders en gebruiksverantwoordelijken van AI-systemen maatregelen te nemen voor voldoende AI-geletterdheid van hun personeel (Verordening (EU) 2024/1689, art. 4 en art. 113, https://eur-lex.europa.eu/eli/reg/2024/1689/oj). Daardoor bieden opleiders, softwareleveranciers en adviesbureaus allemaal "AI-cursussen" aan. Wie zegt "wij leren je AI", zegt wat iedereen zegt.

**Verschil (I, gebaseerd op wat ik in het product zag).**
1. **Je ziet het gebeuren.** Elke les bouwt een diagram stap voor stap op; de uitleg staat bij het onderdeel dat beweegt (**O**, les "AI zonder jargon").
2. **Je eigen werk is het voorbeeld.** Oefeningen en een werkstuk dat met de lessen meegroeit, geen algemene casus (**C**, een werkstukbestand per cursus in `src/content/work/`; werkstukken heb ik niet zelf geopend, zie rapport E).
3. **Eerlijk over grenzen.** "Gebruik hier geen AI voor" is een les; "wie controleert als het fout gaat" is de weegzin van les 1 (**O**, **C**).
4. **Nederlands, gedateerd, gecontroleerd.** Redactieprincipes, primaire bronnen, controle-datum (**C**, `/redactie`). Die belofte moet wel kloppen (zie C, CL3).

**Positionering in één zin:** Human Ahead is de plek waar je AI leert begrijpen door te zien hoe het werkt, en het daarna met verstand toepast in je eigen werk.

## 5. Overkoepelende merkpropositie

> **Zie hoe AI werkt. Gebruik het met verstand.**
> Korte, visuele lessen laten stap voor stap zien wat AI doet en waar het misgaat. Daarna pas je het toe op je eigen werk, met een werkstuk dat je blijft gebruiken.

Waarom (I): de eerste zin houdt de vaste belofte uit de copyrichtlijn ("Leer AI door te zien hoe het werkt") vast en maakt haar korter; de tweede zin voegt de educatieve kern toe (begrijpen, beoordelen, verantwoord gebruiken) zonder het woord "AI-geletterdheid", dat de doelgroep niet zoekt. Wil de eigenaar de bestaande zin letterlijk houden, dan werkt ook: "Leer AI door te zien hoe het werkt. En gebruik het met verstand."

Dit vraagt één besluit van de eigenaar: de copyrichtlijn (29-11) legt de belofte vast. Dit is een aanvulling, geen vervanging.

## 6. Homepage: headline en supporting copy

**Aanbevolen (variant A, leerbelofte boven, campagne als bewijs):**

- Label: "Voor ondernemers en iedereen die met AI aan de slag moet"
- H1: **"Zie hoe AI werkt. Gebruik het met verstand."**
- Lead: "Korte lessen waarin je stap voor stap ziet wat AI doet, waar het fout gaat en wie dan controleert. Daarna pas je het toe op je eigen werk. Vaktermen leggen we uit, programmeren hoeft niet."
- Voorbeeldkaart (bestaand, behouden): "Zo pak je mailwerk aan" met de keuze "Kies een klusje".
- Knoppen: "Start de eerste les gratis" + "Kies waar je begint".
- Noot: "Geen account nodig · de eerste les duurt 12 minuten"

**Variant B (campagne behouden, belofte als ondertitel):** H1 "Minder mailwerk. Meer ondernemen." met direct daaronder in kopgrootte h2: "Leer AI door te zien hoe het werkt." Geschikt als de eigenaar de ondernemer als enige doelgroep houdt; lost H2 op, niet H3/H4.

**Variant C (probleemgericht, beginner):** "Iedereen heeft het over AI. Na twaalf minuten weet jij wat het is." Sterk als advertentiekop of landingspagina voor de beginner, te smal als merkkop.

Advies: A op de homepage, B voor ondernemerscampagnes (advertenties, LinkedIn), C voor een beginnerslandingspagina. Te testen (**V**): klik naar de eerste les en afronding van les 1 per variant.

## 7. Drie doelgroepproposities

Uitgangspunt van de eigenaar: één doelgroep, "ondernemers". Advies (I): houd ondernemers als primaire commerciële doelgroep en als standaardvoorbeeld in lessen, maar behandel de beginner als *niveau* (dat geldt voor iedereen) en geef de professional/leidinggevende een eigen ingang via `/teams` en één route. Zo blijft de homepage enkelvoudig en verlies je de groep niet die de AI-verordening het meest raakt.

| | A. Beginner | B. Professional / leidinggevende | C. Ondernemer |
|---|---|---|---|
| Situatie | Kent ChatGPT van horen of af en toe; voelt achterstand | AI is onderwerp in de organisatie; moet meepraten, voorstellen beoordelen, risico's inschatten | Wil een bedrijfsprobleem oplossen; weinig tijd; veel tools |
| Kernvraag | "Wat is het eigenlijk, en kan ik dit?" | "Hoe beoordeel ik wat er op tafel ligt?" | "Waar levert het mij iets op, en waar niet?" |
| Propositie | **Begrijp in twaalf minuten wat AI is. Zonder voorkennis.** Daarna weet je welke soort AI je gebruikt en wanneer je het niet moet vertrouwen. | **Praat mee over AI en beslis met verstand.** Je leert hoe AI werkt, wat het kost, waar het misgaat en welke afspraken je team nodig heeft. Zonder te programmeren. | **Kies één klus en los die op met AI.** Je ziet hoe het werkt, past het toe op je eigen bedrijf en houdt zelf de controle. |
| Bewijs uit het aanbod | Les 1 "AI zonder jargon" (12 min, gratis); cursus 01 "Geen voorkennis nodig" | Cursus 01 (modellen kiezen, "gebruik hier geen AI voor"), cursus 02 (betrouwbaarheid, gevoelige gegevens), cursus 09 (afspraken, privacy, ROI, roadmap) | Hero-voorbeelden, cursussen 03 tot 08, eindprojecten |
| Startpunt | Gratis les 1 | Route "AI begrijpen en goed gebruiken", dan cursus 09; `/teams` voor groepen | Gratis les 1, daarna route "AI inzetten in je bedrijf" |
| Primaire CTA | Start de eerste les gratis | Start de eerste les gratis / Plan een gesprek (team) | Start de eerste les gratis |
| Waar het nu wringt | Zeven van negen cursussen "Gevorderd"; "Voor wie" van cursus 01 noemt de beginner niet | Geen persona in onboarding, geen route, teams-pagina noemt alleen functies (C: OB2, TE1) | Lidmaatschap mengt leren en meten (ME1) |

## 8. Kern-USP's

1. **Je ziet wat AI doet.** Elke les bouwt het stap voor stap op, met de uitleg bij het onderdeel dat beweegt.
2. **Je oefent op je eigen werk.** Opdrachten en een werkstuk per les, met je eigen bedrijf of functie als voorbeeld.
3. **Je leert ook wanneer niet.** Waar AI fout gaat, wie controleert, en wanneer je het beter laat.
4. **Je houdt iets over.** Per cursus een eindproject en een certificaat met verificatielink.
5. **Gecontroleerd en gedateerd.** Nederlandse redactie, primaire bronnen, en bij elke cursus de datum van de laatste controle.

Niet als USP gebruiken: aantallen (9 cursussen, 172 lessen) als hoofdargument, "AI-zichtbaarheid" (andere categorie), "zonder jargon" (strijdig met het jargonbeleid).

## 9. CTA-strategie

| Context | Primair | Secundair | Niet doen |
|---|---|---|---|
| Homepage, `/academy`, `/about`, `/stories` | Start de eerste les gratis | Kies waar je begint (naar routes) | Demo in de sitekop |
| `/courses` | Start de eerste les gratis (cursus 01) | Per route: "Begin deze route" | Negen gelijkwaardige knoppen zonder hulp |
| Cursuspagina | Start de eerste les gratis (van die cursus) | Word lid | Maandprijs zonder "bij jaarbetaling" |
| Artikel en gids | Start de gratis les van [gekoppelde cursus] | Lees de gids over … | "Begin gratis" naar registratie; "Explore" |
| Afronding gratis les | Bewaar je voortgang en ga verder | Eerst nog een gratis les | Sitekop "Start de eerste les gratis" in de les |
| Slotscherm betaalde les | Word lid (maand en jaar zichtbaar) | Terug naar de cursus | Alleen jaarbedrag |
| Na betalen | Ga verder met [les waar je was] | Naar je cursussen | Doodlopende bevestiging |
| Cursus afgerond | Volgende in je route: [cursus] | Bekijk je certificaat | Alleen "Kies je volgende cursus" |
| `/pricing`, `/membership` | Word lid | Start de eerste les gratis, Bekijk de demo | Twee primaire knoppen op één scherm (StickyCta én hero) |
| `/teams` | Plan een gesprek | Start de eerste les gratis | "Geen verkooptraject" naast een gesprek |

Woordkeuze: blijf bij de copyrichtlijn ("Begin gratis", "Start de eerste les gratis", "Word lid"). De gedockte kop toont nu "Start gratis" (`Header.tsx:164-166`); maak dat "Begin gratis".

## 10. Tone of voice

Stem: een vakkundige collega die het je laat zien in plaats van het te vertellen.

| Kenmerk | Wij zijn | Wij zijn niet | Klinkt als | Klinkt niet als |
|---|---|---|---|---|
| Laten zien | concreet, met een voorbeeld uit een echt soort bedrijf | abstract, beschouwend | "Een installateur krijgt twintig storingsmails per dag. Kijk wat AI daarvan maakt." | "AI transformeert de manier waarop bedrijven communiceren." |
| Eerlijk | open over grenzen, kosten en wat niet te meten is | voorzichtig tot vaag, of juridisch | "Dit kan AI niet goed: rekenen en afletteren." | "Resultaten kunnen variëren." |
| Rustig | korte zinnen, B1, geen haast | hijgerig, urgentie, angst | "Begin met één klus." | "Mis de AI-boot niet!" |
| Vakkundig | echte vaktermen, de eerste keer uitgelegd | vermijdend ("zonder jargon") of opschepperig | "Een agent: een AI die zelf stappen uitvoert in je systemen." | "Agentic workflows met RAG-pipelines." |
| Aan jouw kant | "je", jij beslist, jij controleert | betuttelend, "wij weten het beter" | "Jij leest mee en verstuurt." | "Laat het aan AI over." |

Regels: één primaire actie per blok; geen superlatieven; geen tijdwinst- of omzetbeloftes; geen gedachtestreepjes; zinsletters in koppen; "les", "cursus", "werkstuk", "eindproject", "lidmaatschap".

## 11. Messaging hierarchy

1. **Merkbelofte:** Zie hoe AI werkt. Gebruik het met verstand.
2. **Waarom het werkt (vorm):** stap voor stap in beeld, met de uitleg op de plek waar het gebeurt.
3. **Wat je ermee kunt (opbrengst):** begrijpen, beoordelen, toepassen. Per cursus een werkstuk dat je blijft gebruiken.
4. **Voor wie:** ondernemers als hoofdvoorbeeld; geschikt zonder voorkennis; teams via `/teams`.
5. **Bewijs:** gratis les zonder account, redactie en controledatum, voorbeeldtrajecten (gelabeld), eerlijke vergelijking.
6. **Aanbod:** Gratis en Lidmaatschap; AI-zichtbaarheid als extra voor leden.

## 12. Contentpijlers

| Pijler | Doel | Voorbeelden uit het bestaande aanbod | Ontbreekt |
|---|---|---|---|
| 1. Zo werkt AI | Begrijpen | "Wat is een LLM", "Wat is generatieve AI", "Wat is een AI-agent", les 1 | Waarom AI verzint (hallucinaties) als artikel |
| 2. AI controleren en verantwoord gebruiken | Beoordelen | "Praktisch AI-beleid voor kleine bedrijven" | Wat mag je in ChatGPT zetten (privacy); AI-uitkomsten controleren; AI-geletterdheid en de AI-verordening (zonder nalevingsclaim) |
| 3. AI in je werk | Toepassen | content, klantcontact, merkstem, "10 processen" | Per functie: AI voor de administratie, voor HR (met grenzen) |
| 4. AI in je bedrijf organiseren | Beslissen | roadmap, tools kiezen, automatiseringskaart | Een AI-voorstel van een leverancier beoordelen |
| 5. Gevonden worden in Google en AI | Vakroute | GEO, SEO versus GEO, benchmark | Houden, maar als vakroute, niet als merkverhaal |

## 13. SEO/GEO-onderwerpstructuur (hoofdlijnen)

Per pijler één gids als hub, artikelen als spokes, begrippen als definities en één cursus als verdieping. Geen belofte over rankings of vermeldingen in AI-antwoorden.

| Hub (gids) | Spokes (artikel) | Begrippen | Cursus |
|---|---|---|---|
| De AI-gids voor ondernemers (bestaat) | Wat is een LLM, generatieve AI, AI-agent (bestaan) | LLM, token, agent, multimodaal | 01 |
| AI-uitkomsten controleren (nieuw) | Waarom AI verzint; drie controles vóór je verstuurt; bronnen checken | hallucinatie, grounding, bron | 01, 02 |
| Verantwoord AI gebruiken op het werk (nieuw) | Wat mag je in ChatGPT zetten; AI-geletterdheid in de AI-verordening; een AI-beleid op één A4 (bestaat) | AI-geletterdheid, persoonsgegevens, human-in-the-loop | 09 |
| Werken met AI-assistenten (nieuw als hub) | ChatGPT, Claude of Gemini (bestaat); een goede opdracht | prompt, context, systeeminstructie | 02 |
| Automatiseren met AI (automatiseringskaart bestaat) | 10 processen (bestaat); wanneer niet automatiseren | workflow, trigger, fallback | 06 |
| Vindbaarheid in Google en AI (benchmark bestaat) | Wat is GEO, SEO versus GEO (bestaan) | answer engine, zero-click | 03 |

Elke spoke eindigt met één verwijzing: de gratis les van de bijbehorende cursus (niet de cursuspagina en niet registratie). Elke hub heeft een "Direct antwoord" (bestaat al in `ArticleView`) en een controle-datum.

## 14. Leerroutecommunicatie

De vijf routes worden er drie, gelijk aan de drie paden uit de opdracht. Duur berekend uit lesminuten (**C**).

| Route | Voor wie | Volgorde | Duur | Je kunt daarna |
|---|---|---|---|---|
| **1. AI begrijpen en goed gebruiken** | Iedereen die begint; professionals en leidinggevenden | 01 AI voor ondernemers → 02 Werken met AI-assistenten | ongeveer 12 uur | Uitleggen hoe AI werkt, uitkomsten controleren, een assistent instrueren die je werk kent |
| **2. AI toepassen in je vak** | Na route 1, kies één vak | 03 vindbaarheid, 04 marketing, 05 content of 08 klantcontact | 5 tot 13 uur per vak | Eén vakgebied met AI aanpakken, met een eindproject |
| **3. AI inzetten in je bedrijf** | Ondernemers en leidinggevenden, na route 1 | 06 Automatiseren → 09 AI organiseren (07 Bouwen als verdieping) | ongeveer 12 uur (plus 5 uur voor 07) | Een werkende automatisering en een roadmap voor 90 dagen met afspraken |

Communicatie: op `/courses` boven de catalogus, met cursustitels als links, de duur, het eindresultaat en één knop per route ("Begin route 1: start de eerste les gratis"). Op cursuspagina's: "Onderdeel van route 1, stap 1 van 2. Hierna: Werken met AI-assistenten." Na afronding: "Volgende in je route: …". Onboarding: één vraag ("Wat wil je eerst?": begrijpen / toepassen in mijn vak / inzetten in mijn bedrijf) bepaalt de route, in plaats van vier vragen waarvan er twee niets doen (C, OB1).

Dit lost drie bevindingen tegelijk op: dubbele routes (CO2), voorkennis die de route niet volgt (CO3) en de ontbrekende ingang voor de professional (OB2).
