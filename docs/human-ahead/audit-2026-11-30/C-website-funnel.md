# C. Website- en funnelaudit

Audit 30 november 2026, onderzoeker 2 (prefix `web`). Scope: marketingwebsite, propositie, copy en funnel. Beoordelingsonderdelen 1 (positionering), 2 (doelgroeprelevantie), 3 (propositie en copy) en 13 (conversie en funnel).

## Werkwijze en herkomst

- **O (geobserveerd):** productie-build op http://localhost:3211, met Playwright doorlopen op desktop 1440x900 en mobiel 375x812 (isMobile, hasTouch), cookiekeuze vooraf gezet. Bezocht: `/`, `/courses`, alle negen `/courses/<slug>`, `/academy`, `/pricing`, `/membership`, `/teams`, `/for-business`, `/about`, `/stories`, `/redactie`, `/contact`, `/register`, `/register?plan=ahead`, `/register?next=…`, `/login`, `/blog`, `/guides`. De gratis les "AI zonder jargon" is stap 1 tot en met 7 doorlopen tot de afronding. De demo is geopend via `/demo` (dashboard, `/app/learn`, `/app/billing`, `/app/onboarding/klaar`, certificaten) en verlaten via `/demo?exit=1`. Scripts: `scratchpad/audit-scripts/web/` (crawl.mjs, journey.mjs, finale.mjs, reg.mjs).
- **Live site** https://human-ahead.vercel.app alleen lezend met HTTP-verzoeken gecontroleerd: `/register`, `/register?plan=ahead` en `/login` geven daar een 307 naar `/demo` (testomgeving met `DEMO_ONLY`, zie `src/proxy.ts:17-19`). Op live kan dus niemand een account maken of lid worden; elke "Word lid" eindigt in de demo.
- **C (code/content):** alle bestanden in `src/app/(marketing)`, `src/components/marketing`, `src/config/pricing.ts`, `src/config/site.ts`, `src/content/faq.ts`, `src/content/courses`, `src/content/paths.ts`, auth-, onboarding- en billingpagina's.
- **Niet getest:** een echt account maken, e-mailbevestiging, afrekenen bij Mollie en de terugkeer na betaling (localhost heeft geen database en geen betaalkoppeling; live staat op demo-only). De rondleiding `?tour=1` heb ik niet gezien omdat mijn demosessie al bestond. Wat ik over die stappen schrijf, komt uit de code (C), niet uit observatie.
- Werkwijze copy: de methode van `marketing:brand-review` (stem, terminologie, boodschappijlers, claims), toegepast tegen `docs/human-ahead/copy-richtlijn.md`.

Telling (C, `src/content/courses/index.ts` via script): 9 cursussen, 172 lessen, 18 gepubliceerde artikelen. De site toont deze getallen overal berekend, en ze kloppen.

## Samenvatting in vijf punten

1. **De propositie die zichtbaar is, is niet de propositie die het product levert.** De homepage verkoopt "Minder mailwerk. Meer ondernemen." met een demo van een AI die een klantmail schrijft (**O**, `img/web-home-hero.jpg`). De knop eronder opent "AI zonder jargon: vier lagen", een les over regels, machine learning, generatieve AI en agents (**O**, `img/web-preview-opening.jpg`). De vaste belofte uit de copyrichtlijn, "Leer AI door te zien hoe het werkt", staat boven de vouw alleen in een `sr-only`-span (`src/components/marketing/CampaignHero.tsx:166`). P1, strategisch.
2. **De prijs per maand op elke cursuspagina is misleidend.** De rail toont "€ 349 per jaar / € 29,08 per maand · alle 9 cursussen" zonder "bij jaarbetaling", terwijl maandelijks betalen € 39 kost (**O**, `img/web-course-landing.jpg`; **C**, `src/app/(marketing)/courses/[slug]/page.tsx:261`). P1, quick win.
3. **Opzegvoorwaarden spreken elkaar tegen.** `/app/billing` zegt "Betaal je per jaar, dan loopt je lidmaatschap een jaar en wordt het daarna elk jaar verlengd" en "Opzeggen kan altijd, zonder opzegtermijn" (`src/app/app/billing/page.tsx:64` en `:88`). De abonnementsvoorwaarden en de FAQ zeggen: na het eerste jaar onbepaalde tijd, maximaal één maand opzegtermijn (`src/app/(marketing)/abonnementsvoorwaarden/page.tsx:16`, `src/content/faq.ts:21`). P0, quick win (juridisch risico en vertrouwen op het betaalmoment).
4. **Na betalen raakt de leerling zijn les kwijt.** Het slotscherm stuurt naar `/app/billing?plan=ahead&interval=yearly&from=<les>`, maar de billingpagina leest `from` niet en Mollie keert terug naar `/app/billing?return=1` (`src/app/app/courses/[courseSlug]/[lessonSlug]/page.tsx:76`, `src/lib/billing/mollie.ts:70`). Na "Bedankt. We verwerken je betaling." is er geen knop terug naar de les. P1, technisch (C, niet geobserveerd).
5. **Leerroutes zijn de beste keuzehulp, maar onleesbaar en deels dubbel.** Op `/courses` staan ze als "01 → 02 → 06 → 07" zonder titels of links; "Automatiseren" en "Zelf bouwen" zijn identiek; "Groei & marketing" slaat cursus 2 over terwijl cursus 4 en 5 die als voorkennis vragen (**O**, `img/web-courses-paths.jpg`; **C**, `src/content/paths.ts:19-38`, `src/content/courses/04-ai-marketing.ts`, `05-ai-content.ts` prerequisites). P1, structureel.

## Pagina voor pagina

### Homepage `/`

| Onderdeel | Bevinding |
|---|---|
| Doel | Bezoeker laten begrijpen wat Human Ahead is en de eerste les laten starten. |
| Kernboodschap nu | Visueel: "Minder [mailwerk/offertegedoe/zoekwerk/overtypen]. Meer ondernemen." Lead: "Korte lessen waarin je ziet hoe AI werkt. Daarna pas je het toe in je eigen bedrijf. Zonder jargon en zonder programmeren. Jij houdt de regie." (`CampaignHero.tsx:195-197`) |
| Primaire CTA | "Start de eerste les gratis" (naar `/courses/ai-voor-ondernemers/preview/ai-zonder-jargon`), noot "Geen account nodig · klaar in een kwartier". Goed: één primaire actie, eerlijke noot, de les duurt 12 minuten (C). |
| Lengte | Desktop 6.261 px, mobiel 12.649 px. Op mobiel staat het voorbeeld op 861 px, de eerste cursuskaart op 3.439 px en de prijzen op 9.385 px (**O**). |

**Wat werkt**
- Eén duidelijke eerste stap zonder account; de noot belooft niets wat niet klopt (**O**).
- Het hero-voorbeeld laat de kern van verantwoord AI-gebruik zien: AI maakt een opzet, "Jij leest mee en verstuurt", "Jij checkt de bron" (`CampaignHero.tsx:33-78`). Dat is AI-geletterdheid in één beeld, al wordt het niet zo benoemd.
- De sectie "Zo werkt een les" (Kijk mee, Doe het zelf, Bouw iets dat blijft) legt de lesvorm in drie stappen uit (`page.tsx:28-44`).
- Eerlijkheidszinnen: "We beloven geen omzet of rankings", "namen en bedragen zijn verzonnen" (**O**).

**Problemen**

| # | Probleem | Bewijs | Herkomst | Prio | Soort |
|---|---|---|---|---|---|
| H1 | De kop belooft taakautomatisering (minder mailwerk); de eerste les leert begrippen (vier lagen van AI). De bezoeker die op "mailwerk" klikt, krijgt geen mailwerk. Dat is geen fout van de les, wel een verwachtingskloof die de copy niet overbrugt. | `img/web-home-hero.jpg`, `img/web-preview-opening.jpg`; `funnel.tsx:13` | O | P1 | strategisch |
| H2 | De merkbelofte "Leer AI door te zien hoe het werkt" is boven de vouw onzichtbaar; alleen schermlezers horen haar (en horen dan "Minder handwerk", terwijl het beeld "Minder mailwerk" toont). | `CampaignHero.tsx:166-192`; `site.ts:17-18` | C, O | P1 | quick win |
| H3 | De homepage zegt nergens wat je na een cursus kunt of begrijpt (AI-geletterdheid: uitleggen, beoordelen, controleren). Alles gaat over taken en eindprojecten. Een leidinggevende of beginnende professional herkent zich niet. | `page.tsx:28-44`, `133-137` | C, I | P1 | strategisch |
| H4 | "Voor wie" spreekt de ondernemer met een volle inbox aan ("Je hebt geen IT-afdeling"); er is geen herkenningsregel voor wie in loondienst werkt of beslist over AI. Bewuste keuze van de eigenaar (copyrichtlijn: één doelgroep), maar het verkleint de markt zonder dat de AI-literacybelofte dat vraagt. | `page.tsx:133-135`; `copy-richtlijn.md` | C, I | P2 | strategisch |
| H5 | De negen cursuskaarten staan allemaal op de homepage, met zeven keer "Gevorderd". Een beginner ziet een muur van keuzes; de enige hulp is de sortering (beginner eerst). Er is geen "Waar begin ik?"-blok met de twee startcursussen en de routes. | `page.tsx:47-48, 97-114` | O | P2 | structureel |
| H6 | AI-zichtbaarheid (een meetdienst) staat midden in het cursusblok. Het vertelt een tweede verhaal (marketingtool) binnen het leerverhaal. | `page.tsx:115-127` | O, I | P2 | structureel |
| H7 | Mobiel: 12.649 px; de prijzen komen pas na ruim 9.000 px. Geen vaste knop onderin op mobiel. | crawl1.json | O | P3 | structureel |

**Voorstel**
- Structuur: 1) hero met de merkbelofte als zichtbare kop en het taakvoorbeeld als bewijs eronder; 2) "Wat je leert" in drie regels (begrijpen, beoordelen, toepassen); 3) "Zo werkt een les" (blijft); 4) "Waar begin je?" met twee startcursussen en drie routes in plaats van negen kaarten; 5) "Voor wie" met drie herkenningsregels; 6) prijzen (blijft); 7) slotband. AI-zichtbaarheid naar `/membership`.
- Copy: zie `H-copy-rewrites.md` §1 en §2.
- CTA: blijft "Start de eerste les gratis". Tweede knop "Bekijk de cursussen" wordt "Kies waar je begint" naar `/courses#routes`.

### Cursusoverzicht `/courses`

| Onderdeel | Bevinding |
|---|---|
| Doel | De juiste cursus vinden. |
| Kernboodschap | "Negen cursussen, elk met een eindproject voor je bedrijf." Intro verwijst beginners naar AI voor ondernemers (`courses/page.tsx:76-77`). |
| CTA | "Start de eerste les gratis" boven de filters; per kaart "Bekijk lessen en begin gratis". |

**Wat werkt:** filters als links (deelbaar), telling per filter, lege toestand met uitleg en "Wis alle filters" (`courses/page.tsx:160-171`), beginnersverwijzing in de intro.

**Problemen**

| # | Probleem | Bewijs | Herkomst | Prio | Soort |
|---|---|---|---|---|---|
| CO1 | Leerroutes tonen alleen cursusnummers ("01 → 02 → 09"), zonder titel en zonder link. De bezoeker moet terugscrollen om te ontcijferen wat 06 is. | `courses/page.tsx:191-200`; `img/web-courses-paths.jpg` | O | P1 | quick win |
| CO2 | Twee routes zijn identiek: "Automatiseren" en "Zelf bouwen" (beide 01, 02, 06, 07). "Vijf vaste volgordes, elk voor een ander doel" klopt dus niet. | `paths.ts:19-38` | C, O | P1 | contentrework |
| CO3 | Route "Groei & marketing" (01, 03, 04, 05) slaat cursus 02 over, maar cursus 04 vraagt "Cursus 1 en 2" en cursus 05 "Cursus 2" als voorkennis. | `paths.ts:13-15`; prerequisites in `04-ai-marketing.ts`, `05-ai-content.ts` | C | P1 | contentrework |
| CO4 | Zeven van de negen cursussen heten "Gevorderd", ook "AI voor klantcontact" en "AI organiseren in je bedrijf", die geen techniek vragen. Het label zegt eigenlijk "na de basis". Voor een beginner klinkt "Gevorderd" als "niet voor mij". | `courses/index.ts:37-41`; telling filter "Gevorderd 7" | O, I | P2 | quick win |
| CO5 | Cursustitels met jargon en merknamen in de kop: "SEO + GEO", "n8n & Make", "Lovable, API's, MCP & moderne apps". Voor de doelgroep zonder voorkennis zijn het drempels; de uitkomst ("Je bouwt: Werkend AI-prototype") is begrijpelijker dan de titel. | `07-bouwen-met-ai.ts:6`, `06-ai-automatiseren.ts`, `03-seo-geo-ai-search.ts` | C, I | P2 | contentrework |
| CO6 | Geen tijdsinvestering per route en geen "voor wie niet". Cursus 03 duurt ongeveer 13 uur (39 lessen) en staat als tweede stap in een route. | `img/web-courses-paths.jpg`; dump | O | P2 | structureel |

**Voorstel:** routes boven de catalogus, als drie (niet vijf) routes met titels, links, totale duur en eindresultaat; zie `G-messaging-strategie.md` §11 en `H-copy-rewrites.md` §3.

### Cursuslandingspagina's `/courses/<slug>` (negen pagina's, één sjabloon)

**Wat werkt:** volgorde volgens de beslissing (uitkomst, eerste les in beeld, wat je kunt, programma, eindproject, materiaal, voor wie, voorkennis); de eerste les staat als bewegende scène op de pagina (`courses/[slug]/page.tsx:118-133`); "Wat je vooraf nodig hebt" is eerlijk; één vaste rail met de gratis les als primaire knop (**O**, `img/web-course-landing.jpg`).

**Problemen**

| # | Probleem | Bewijs | Herkomst | Prio | Soort |
|---|---|---|---|---|---|
| CL1 | "€ 29,08 per maand · alle 9 cursussen" zonder "bij jaarbetaling". Dat bedrag kun je niet per maand betalen (maandelijks is € 39). Op `/` en `/pricing` staat het wel goed. | `courses/[slug]/page.tsx:261`; `img/web-course-landing.jpg` | O, C | P1 | quick win |
| CL2 | "Voor wie" bij AI voor ondernemers begint met "Je gebruikt AI al, maar hebt het gevoel dat er meer in zit". De startcursus voor wie begint, noemt de beginner niet. | `01-ai-voor-ondernemers.ts:16` | O | P2 | quick win |
| CL3 | "Gecontroleerd 1 oktober 2026 · versie 1" op alle negen cursussen, terwijl de lessen in november herschreven zijn (35 commits sinds 20-11 in `src/content/lessons` en `scenes`). De belofte "Bij elke cursus staat wanneer hij voor het laatst is gecontroleerd" (`page.tsx:137`) wordt zo een verouderde datum. | `0*-*.ts` reviewedAt, bv. `01-ai-voor-ondernemers.ts:266` | C | P2 | contentrework |
| CL4 | "42% zelf doen" wordt berekend uit lessoorten (exercise, project, build-with-me, quiz). Het percentage is technisch afgeleid, niet gemeten; als koopargument in de rail wekt het een precisie die er niet is. | `courses/index.ts:87-96`; rail `page.tsx:278` | C, I | P3 | quick win |
| CL5 | Op cursus 09 staat "(2 tot 8)" geschreven met een gedachtestreepje als bereikteken. | `09-ai-operating-system.ts:25` | O | P3 | quick win |
| CL6 | Na afloop (cursuspagina in de app) is de enige vervolgstap "Kies je volgende cursus" naar het hele overzicht; de route waarin de cursus zit, wordt niet gebruikt. | `src/app/app/courses/[courseSlug]/page.tsx:100-102` | C | P2 | structureel |

Per cursus (uitkomst en drempel, **C**/**I**):

| Cursus | Wat werkt | Wat schuurt |
|---|---|---|
| 01 AI voor ondernemers | Uitkomst "waar AI waarde oplevert, en waar niet" is eerlijk en literacy-gericht. | Subtitel "Van hype naar praktisch voordeel" is generiek; "Voor wie" noemt de beginner niet. |
| 02 Werken met ChatGPT, Claude & AI-assistenten | Herkenbaar probleem (elke keer opnieuw uitleggen). | "&" en merknamen in de titel; "Gevorderd"-label ontbreekt terecht, maar voorkennis "Cursus 1" staat er. |
| 03 SEO + GEO | Eerlijk: "zonder valse zekerheden". | 13 uur, 39 lessen, "Uitgelicht", tweede stap in een route: zwaarste cursus als vroege stap. Titel is jargon. |
| 06 Automatiseren | Uitkomst concreet ("één betrouwbare automatisering in productie"). | "in productie" en "n8n & Make" zijn vaktaal zonder uitleg op de kaart. |
| 07 Bouwen met AI | "Geen programmeerervaring nodig" staat erbij. | Titel met vier technische termen; laagste "zelf doen" (30%). |
| 09 AI organiseren | Inhoud past bij leidinggevenden (afspraken, privacy, ROI, roadmap). | Wordt niet aan leidinggevenden of teams gekoppeld; slug "ai-operating-system" en titel verschillen. |

### Gratis les (preview) `/courses/<slug>/preview/<les>`

Doorlopen: "AI zonder jargon", stap 1 tot 7 en de afronding (**O**, `img/web-preview-opening.jpg`, `img/web-preview-finale.jpg`). Stappen: Probleem "AI is geen ding", Laag 1 regels, Laag 2 machine learning, Laag 3 generatieve AI, Laag 4 agents, Check "Controleer jezelf", Samenvatting.

**Wat werkt:** de opening zegt waarom deze les eerst komt, wat je leert, wat je zelf doet en wat je meeneemt; de afronding heeft één primaire actie ("Bewaar je voortgang en ga verder") en een eerlijke tweede ("Eerst nog een gratis les: …", zonder account). De registratiepagina neemt de context mee: "Na het aanmaken van je account ga je verder met: Machine learning, generatieve AI en LLM's (AI voor ondernemers)." (**O**, `img/web-register-context.jpg`). Dat is een goed ontworpen overgang.

**Problemen**

| # | Probleem | Bewijs | Herkomst | Prio | Soort |
|---|---|---|---|---|---|
| PL1 | Drie concurrerende CTA's in beeld terwijl je in de eerste les zit: sitekop "Start de eerste les gratis" (je bent er al), lesbalk "Begin gratis" en de afronding. | `img/web-preview-opening.jpg`, `img/web-preview-finale.jpg`; `Header.tsx:68` | O | P2 | quick win |
| PL2 | De afronding verbindt de les niet met de belofte van de homepage. Wie kwam voor "minder mailwerk", hoort niet waarom de vier lagen daarvoor nodig zijn. | `preview/[lesson]/page.tsx:63-65` | O, I | P2 | contentrework |
| PL3 | "Als lid krijg je de hele cursus en bouw je AI-kansenkaart." Lidwoord ontbreekt ("je eigen AI-kansenkaart"). | `preview/[lesson]/page.tsx:64` | O | P3 | quick win |
| PL4 | Paginatitel bevat een gedachtestreepje: "… — gratis les uit …". | `preview/[lesson]/page.tsx:29` | C | P3 | quick win |
| PL5 | De openingskaart overlapt in de eerste weergave een vraagkaart erachter (tekst "…lter en ChatGPT heten 'AI'" half verborgen). | `img/web-preview-opening.jpg` | O | P2 | technisch (doorgeven aan LMS-onderzoeker) |
| PL6 | Live-regio voor schermlezers in stap 7: "Een antwoord reist van Agent naar Jij. Jij wordt gelukt." | finale.mjs-uitvoer | O | P2 | technisch (doorgeven) |
| PL7 | In niet-scènelessen tonen badges Engelse soortnamen: "Explain", "Watch me build", "Teardown", "Quick win". | `src/content/courses/index.ts:43-53` | C | P3 | quick win |

### Zo werkt leren `/academy`

**Wat werkt:** kop is de merkbelofte ("Leer AI door te zien hoe het werkt."), routes met titels en links (beter dan op `/courses`).

**Problemen**
- AC1 "Elke les heeft dezelfde ruggengraat" met tien onderdelen (Wat je leert, Waarom dit belangrijk is, De kern, Template, Controleer jezelf "twee tot vijf vragen", …) beschrijft de oude lesvorm. De les die ik doorliep heeft een opening, zeven stappen met momenten, één controlestap en een afronding; toetsvragen zitten per module (`quizCount` telt `m.quiz`). P2, contentrework. Bewijs: `academy/page.tsx:23-34`; finale.mjs-uitvoer. **O/C**.
- AC2 "Vijf routes, elk met een ander doel" (zie CO2). P1.
- AC3 Mobiel: de tabbladen Leren/Uitvoeren/Meten/Verbeteren in de productvoorbeeldkaart hebben geen toegankelijke naam (label `hidden sm:inline`, geen `aria-label`). P2, technisch. `ProductShowcase.tsx:28-30`. **O/C**.
- AC4 De pagina heet "Academy" in de URL maar "Zo werkt leren" in menu en titel. Prima, maar `/academy#paths` is de enige plek waar routes leesbaar zijn; de cursuspagina linkt elke route naar dat anker, niet naar een routepagina. P3.

### Prijzen `/pricing`

**Wat werkt:** twee keuzes, schakelaar jaar/maand, "Per jaar betaal je € 119 minder", "Dat is € 29,08 per maand" bij de jaarprijs, "Alle prijzen zijn inclusief btw", eerlijkheidsblok "We garanderen geen besparingen, rankings, omzet of leads" (**O**). Alle bedragen uit `src/config/pricing.ts` (**C**).

**Problemen**
- PR1 De lidmaatschapskaart somt zeven punten op, waarvan drie over AI-zichtbaarheid en vindbaarheidschecks ("tot 20 vragen", "5 vindbaarheidschecks van je website per dag"). "Vragen" en "vindbaarheidscheck" worden hier niet uitgelegd (copyrichtlijn: vindbaarheidscheck de eerste keer uitleggen). De leerwaarde (wat je kunt na negen cursussen) staat er niet. P2, contentrework. `pricing.ts:76-84`.
- PR2 Gratis: "De eerste les van elke cursus", terwijl de FAQ zegt "bij de twee startcursussen ook de tweede" (`faq.ts:17`) en cursus 01 en 02 "2 gratis lessen" tonen. Onderschatting, geen misleiding, maar inconsistent. P3. `pricing.ts:58`, `PricingTeaser.tsx:33`.
- PR3 "Leren met je hele team? Vraag een voorstel aan." is de enige verwijzing naar teams; prima volgens de richtlijn.
- PR4 De demo wordt aangeboden ("Eerst zien hoe het er als lid uitziet?"), op live is dat ook de bestemming van "Word lid" (zie werkwijze). Op productie moet de knop naar registratie gaan; controleer dat `DEMO_ONLY` daar uit staat. P1 voor livegang, technisch. **O** (HTTP 307).

### Lidmaatschap `/membership`

**Wat werkt:** heldere hero-actie (gratis les primair, "Word lid" secundair), pijnpunten in klanttaal met een antwoord, "Niet voor iedereen", vergelijkingstabel die toegeeft wat ontbreekt ("Live sessies hebben we niet").

**Problemen**
- ME1 Twee proposities door elkaar: leren (cursussen) en meten (AI-verkeer, AI-zichtbaarheid, bronvermeldingen). De vier stappen "Leren, Bouwen, Meten, Verbeteren" en twee van de zes pijnpunten gaan over vindbaarheid in ChatGPT (`membership/page.tsx:33-40`, `138-162`). Voor een beginner die AI wil begrijpen, voelt het lidmaatschap als een marketingtool. P1, strategisch.
- ME2 Lengte: 7.517 px desktop, 13.848 px mobiel; elf secties. De prijs komt pas na de vergelijkingstabel (**O**). P2.
- ME3 Kop "Je hoeft niet nóg meer over AI te lezen. Je moet weten wat je ermee gaat doen." zet lezen en begrijpen weg, terwijl de lessen juist begrip opbouwen. Het ondergraaft de educatieve waarde. P2, copy.
- ME4 "Playbooks" als sectienaam (copyrichtlijn: stappenplannen in lopende tekst). P3.
- ME5 StickyCta: "Human Ahead · Lidmaatschap · € 349 per jaar" met knop "Word lid"; is de enige plek op de site met een schuivende verkoopbalk, terwijl de pagina zelf de gratis les als primaire actie heeft. Twee primaire acties. P3. `StickyCta.tsx:36-38`.

### Teams `/teams` en `/for-business`

`/for-business` is een permanente redirect naar `/teams` (**O**, `for-business/page.tsx:5`). Goed.

**Wat werkt:** "Plan een gesprek" als primaire actie, drie stappen (gesprek, voorstel, start), FAQ over privacy van teamleden ("Notities zijn privé"), eerlijke reactietijd.

**Problemen**
- TE1 De pagina somt functies op (werkruimte, plekken toewijzen, beheeromgeving) maar zegt niet wat het team na afloop kan. Geen woord over AI-geletterdheid van medewerkers, terwijl de EU AI-verordening (Verordening (EU) 2024/1689, art. 4) organisaties die AI-systemen inzetten vraagt maatregelen te nemen voor voldoende AI-geletterdheid van hun personeel (**R**, https://eur-lex.europa.eu/eli/reg/2024/1689/oj; geldend sinds 2 februari 2025 volgens art. 113). Dat is precies de koopreden van een leidinggevende. Let op: geen nalevings- of certificeringsclaim maken. P1, strategisch.
- TE2 De lijst komt uit het plan `teams` dat `listed: false` heeft en o.a. "AI-volwassenheidsscan" en "Leerroutes per rol" belooft (`pricing.ts:119-129`). Leerroutes per rol bestaan niet als content (`paths.ts` kent geen rollen). Controleer of elk punt bestaat voordat het op de pagina staat. P1, factcheck. **C**.
- TE3 "Geen verkooptraject" in de intro en daarna "Plan een gesprek … krijg je een voorstel" voelt tegenstrijdig. P3.

### Over ons `/about`

**Wat werkt:** vier principes, waaronder "'Gebruik hier geen AI voor' is bij ons een volwaardige conclusie" en "geen percentages die niemand kan hardmaken". Dat is het sterkste onderscheidende materiaal van de site, en het staat op een pagina die weinig bezoekers zien.

**Problemen**
- AB1 Kop "Technologie hoort mensen vooruit te helpen." is een vierde slogan naast de campagnekop, de propositie en "Begin gratis. Word lid als het je helpt." (copyrichtlijn: "Verzin geen nieuwe slogans per pagina"). P3.
- AB2 Geen namen, geen achtergrond, geen reden waarom deze makers AI goed kunnen uitleggen. "Human Ahead Redactie" is eerlijk (`redactie/page.tsx:18`), maar voor vertrouwen bij betaalde scholing is een echte afzender nodig (al als open punt in `customer-journeys.md`). P2, strategisch.

### Voorbeeldtrajecten `/stories`

**Wat werkt:** eerlijk gelabeld als verzonnen ("De bedrijven, citaten en details zijn verzonnen"), elk citaat met "Voorbeeldcitaat" (**O**). Drie trajecten laten zien hoe cursussen samen een route vormen.

**Problemen**
- ST1 Citaten van verzonnen bedrijven blijven, ook gelabeld, het formaat van een testimonial. Overweeg ze als "Wat ze leerden" in de derde persoon te schrijven. P3.
- ST2 Alle drie zijn ondernemers met personeel of solo; geen voorbeeld van een medewerker of leidinggevende in een organisatie. P2 (hangt af van de strategische keuze in G).

### Redactie `/redactie`

Sterk en concreet (primaire bronnen, gedateerd, "Geen verzonnen mensen", fouten zichtbaar herstellen). Probleem: de belofte "Elke les toont wanneer hij … voor het laatst gecontroleerd" wordt door CL3 ondergraven. Geen CTA op de pagina; dat is hier passend.

### Contact `/contact`

Helder ("Een mens antwoordt."), routering per onderwerp via `?onderwerp=`, opzeggen kan zelf. Geen problemen in mijn scope. Formulier niet verstuurd.

### Registratie `/register` en inloggen `/login`

**Wat werkt:** contextregel per herkomst (les, cursus, demo), "Geen betaalgegevens nodig", wachtwoordhint "Een korte zin is makkelijker te onthouden" (**O**). Bij `plan=ahead`: "Je begint met een gratis account. Je betaalt pas als je je e-mailadres hebt bevestigd."

**Problemen**
- RE1 Op localhost staat "Een account maken werkt zodra de database is gekoppeld. Zie .env.example." in de interface (`register/page.tsx:42-46`). Op een omgeving zonder database is dat ontwikkelaarstekst voor eindgebruikers. Op live niet zichtbaar (daar redirect). P3.
- RE2 Mobiel staat de knop "Account aanmaken" onder de vouw (pagina 1.372 px); de rechterkolom met het plan komt onder het formulier. Acceptabel. P3.
- RE3 Bij `plan=ahead`: kop "Word lid", maar de eerste handeling is een gratis account. Eerlijk uitgelegd in de kleine letters onderaan de zijkolom, niet bij de kop. P2, copy (zie H §8).
- RE4 Meta-description valt terug op de sitebeschrijving (geen eigen beschrijving, wel `noindex`). Geen probleem.

### Onboarding `/app/onboarding` en `/app/onboarding/klaar`

Alleen als demogebruiker gezien (de vragen zelf niet; demo is al ingevuld). Uit code:
- OB1 Vier vragen, waarvan "Hoe ervaren ben je?" en "Wat past het best bij jou?" de aanbeveling niet beïnvloeden: `recommendNext` gebruikt alleen `interests` en begint altijd bij AI voor ondernemers (`src/lib/learning.ts:62-77`). Wie "Ik ben gevorderd" kiest, krijgt toch de basiscursus. Vraag niets wat je niet gebruikt, of gebruik het. P2, structureel. **C**.
- OB2 Persona's: starter, zzp, mkb, marketing, operations, "Ik bouw zelf software", anders. Geen "Ik werk in een organisatie" of "Ik geef leiding" (`OnboardingForm.tsx:8-16`). P1 als de doelgroep breder wordt (zie G). **C**.
- OB3 "Weekdoel: 3 lessen per week, ongeveer 45 minuten" rekent met 15 minuten per les; de lessen duren gemiddeld 16 tot 19 minuten en oefeningen 25 tot 40 (`klaar/page.tsx:44`; dump). P3.
- OB4 "Doe eerst de AI-kansenscan" is een tweede knop naar `/app/scan`; de scan bestaat alleen in de app en komt op de marketingsite niet voor. Een korte publieke versie kan de keuzehulp zijn die nu ontbreekt (zie funnel). P2, strategisch.

### Kennisplatform als instap (`/blog`, `/guides`, artikelen)

- KN1 Zijbalk van elk artikel: "Explore is gratis; de eerste les van elke cursus ook." en knop "Begin gratis" naar `/register` (`src/components/content/ArticleView.tsx:144-146`). "Explore" is volgens de copyrichtlijn verboden; en de knop vraagt om een account terwijl de rest van de site "Geen account nodig" belooft met de les. P1, quick win.
- KN2 "Lees ook" linkt altijd naar `/blog/<slug>`, ook vanuit een gids (`ArticleView.tsx:119`). P3, technisch.
- KN3 De cursusbox onder een artikel ("Leer dit toepassen", "Bekijk de cursus") gaat naar de cursuspagina, niet naar de gratis les van die cursus. Eén klik extra in de route artikel naar les. P2.

## Consistentie van aanbod, prijzen, aantallen en claims

| Onderwerp | Waar | Wat er staat | Oordeel |
|---|---|---|---|
| Aantal cursussen/lessen | overal berekend | 9 / 172 | Klopt (C, O) |
| Jaarprijs | `/`, `/pricing`, `/membership`, cursuspagina's, register | € 349 per jaar | Klopt |
| Maandprijs | `/` ("€ 29,08 per maand bij jaarbetaling. Of € 39 per maand"), `/pricing` (schakelaar), cursuspagina ("€ 29,08 per maand · alle 9 cursussen") | | Cursuspagina misleidend (CL1) |
| Gratis lessen | `pricing.ts:58` "eerste les van elke cursus"; `faq.ts:17` "bij de twee startcursussen ook de tweede"; cursuspagina "2 gratis lessen" | | Inconsistent, niet misleidend (PR2) |
| Opzeggen jaarlid | `faq.ts:21` en voorwaarden: na jaar 1 maandelijks opzegbaar; `billing/page.tsx:64`: "elk jaar verlengd"; `:88`: "zonder opzegtermijn" | | Tegenstrijdig (P0) |
| Opzeggen in voorwaarden | `abonnementsvoorwaarden/page.tsx:38`: "Upgraden naar Lidmaatschap Pro kan altijd" | Pro staat niet in het aanbod | Verwijderen of "bestaand" erbij (P3) |
| Gedachtestreepjes | `abonnementsvoorwaarden/page.tsx:9` ("stopt — en wat"), `09-ai-operating-system.ts:25`, `preview/[lesson]/page.tsx:29` | | P3 |
| Plannamen | "Gratis" en "Lidmaatschap" op alle marketingpagina's; "Explore" in `ArticleView.tsx:145`; demo toont "Founding Member" (aanbod staat uit) | | KN1 P1; demo P3 |
| Merkbelofte | `site.proposition` in titel en slotbanden; zichtbare homekop is de campagneregel; `/about` heeft een eigen kop | | Zie G |
| "Zonder jargon" | homepage-lead, `/academy` ("Heldere uitleg, zonder jargon") | Jargonbeleid (29-11) is: echte vakterm met uitleg. "Zonder jargon" belooft iets anders dan het beleid | P2: vervang door "vaktermen leggen we uit" |

## Funnelanalyse

Herkomst per stap tussen haakjes. Klikken tellen vanaf de eerste pagina van de stap.

| Stap | Route nu | Klikken / schermen | Frictie | Waarde vóór de vraag | Oordeel |
|---|---|---|---|---|---|
| Home → cursus | `/` → "Bekijk de cursussen" → kaart → `/courses/<slug>` (O) | 2 klikken | Negen kaarten, zeven "Gevorderd", routes alleen als nummers | Uitkomst per kaart, duur, "Je bouwt" | Kort, maar keuze zonder hulp |
| Home → gratis les | `/` → "Start de eerste les gratis" (O) | 1 klik | Verwachtingskloof mailwerk ↔ vier lagen (H1) | 12 minuten les zonder account | Sterk |
| Blog → gids | artikel → "Lees ook" (altijd `/blog/`) of menu Kennis (C) | 2 klikken | Geen expliciete brug van actualiteit naar gids | Volledig artikel | Zwak: geen bewuste overgang |
| Gids → gratis les | gids → "Bekijk de cursus" → cursuspagina → gratis les; of zijbalk "Begin gratis" → registratie (C) | 2 tot 3 klikken | "Explore", account gevraagd voor iets wat zonder account kan (KN1, KN3) | Volledige gids | Lek: verkeerde bestemming |
| Gratis les → account | afronding → "Bewaar je voortgang en ga verder" → `/register?next=` (O) → bevestigingsmail → onboarding (4 vragen) → les 2 (C) | 1 klik + formulier + mail + 4 vragen | Twee vragen zonder effect (OB1); e-mailbevestiging (niet getest) | Les 1, en les 2 kan nog zonder account | Goed ontworpen, iets te lang |
| Account → abonnement | les 3 van cursus 01 is de eerste betaalde les (C: les 1 en 2 gratis) → slotscherm "Word lid om verder te gaan" → `/app/billing?plan=ahead&interval=yearly` (C) | 2 klikken | Standaard het jaarbedrag van € 349 na ongeveer 26 minuten les; geen proefperiode | Twee lessen | Betaalvraag komt vroeg en hoog; maand als alternatief staat in kleine letters |
| Abonnement → eerste cursus | Mollie → `/app/billing?return=1` (C) | ? | "Bedankt. We verwerken je betaling." zonder weg terug naar de les; `from` gaat verloren | | Gebroken (P1) |
| Eerste cursus → voltooiing | 21 lessen, ongeveer 6 uur, eindproject, certificaat (C) | | Buiten mijn scope (zie E) | | |
| Voltooiing → volgende cursus | "Cursus afgerond." → "Kies je volgende cursus" naar `/app/learn` (C); dashboard "Alles afgerond. Kies je volgende cursus." (C) | 1 klik + keuze uit negen | Route wordt niet gebruikt; aanbeveling (`recommendNext`) staat alleen op het dashboard | Certificaat | Kans gemist |

### Moment van de demo

De demo staat in de sitekop ("Bekijk de demo", `Header.tsx:153-156`), op `/pricing` en in de demo zelf als lid "Sam de Vries (Studio Noord)" met 71% voortgang, 1.840 XP, 312 AI-verwijzingen en het label Founding Member (**O**, `img/web-demo-start.jpg`). Beoordeling (**I**): de demo laat het "na"-beeld van een gevorderde gebruiker zien, met veel meetfuncties. Voor een beginner is dat eerder overweldigend dan geruststellend, en het concurreert in de kop met de gratis les. De demo is het sterkst voor wie twijfelt over het lidmaatschap. Advies: demo uit de sitekop, wel op `/pricing` en `/membership` en na de gratis les ("Zo ziet het eruit als lid"). Op live is de demo nu het eindpunt van elke conversieknop (zie werkwijze); dat is voor een testomgeving logisch, maar meet daar dan geen conversie.

### Waarde vóór de betaalvraag

Sterk: twee gratis lessen in de startcursussen, alle gidsen en artikelen, een les zonder account. Zwak: de eerste betaalvraag is het jaarbedrag (`interval=yearly` in elke betaalmuur). Voorstel: betaalmuur toont maand en jaar naast elkaar, maand eerst ("€ 39 per maand, maandelijks opzegbaar. Of € 349 per jaar."), zodat de drempel past bij twee lessen ervaring. **I**, te valideren (**V**).

### Eerlijke verwachtingen (niveau, inspanning, opbrengst)

| Verwachting | Wat de site zegt | Wat klopt | Gat |
|---|---|---|---|
| Niveau | "Zonder jargon en zonder programmeren" | Programmeren is niet nodig (cursus 07 zegt het ook). Jargon wordt uitgelegd, niet vermeden. | Belofte "zonder jargon" botst met het jargonbeleid |
| Inspanning per les | "Korte lessen", "klaar in een kwartier" | Les 1: 12 min. Oefeningen 25 tot 40 min, eindprojecten 40 tot 60 min. | Geen totale tijdsinvestering per route; "kort" geldt niet voor oefeningen |
| Inspanning per cursus | "Ongeveer 6 uur" (berekend) | Klopt als som van lesminuten | Cursus 03: 13 uur; route Groei & marketing samen ongeveer 30 uur (C) |
| Opbrengst | "Een eindproject dat je in je bedrijf blijft gebruiken", "We beloven geen omzet of rankings" | Eindprojecten zijn concreet | Wat je *kunt* (begrijpen, beoordelen) wordt op de homepage niet genoemd |

## Prioriteitenlijst (website en funnel)

| Prio | Actie | Locatie | Soort |
|---|---|---|---|
| P0 | Opzegtekst in billing gelijktrekken met de abonnementsvoorwaarden | `src/app/app/billing/page.tsx:64, 88` | quick win |
| P1 | "bij jaarbetaling" bij de maandprijs op cursuspagina's | `courses/[slug]/page.tsx:261` | quick win |
| P1 | Terugkeer na betaling naar de les (`from` doorgeven aan redirectUrl, knop "Ga verder met …") | `mollie.ts:70`, `billing/page.tsx:36-40` | technisch |
| P1 | Merkbelofte zichtbaar in de hero; campagneregel als ondersteuning | `CampaignHero.tsx:165-197` | quick win |
| P1 | Routes met titels, links en duur; dubbele route samenvoegen; voorkennis kloppend maken | `courses/page.tsx:183-205`, `paths.ts` | contentrework |
| P1 | "Explore" en registratieknop in de artikelzijbalk vervangen door de gratis les van de gekoppelde cursus | `ArticleView.tsx:144-146` | quick win |
| P1 | Teams: koopreden AI-geletterdheid, en alleen functies noemen die bestaan | `teams/page.tsx`, `pricing.ts:119-129` | strategisch, factcheck |
| P1 | Lidmaatschapspagina: leren als hoofdverhaal, meten als bijlage | `membership/page.tsx` | contentrework |
| P2 | Onboarding: ervaring en persona gebruiken of schrappen; persona "Ik werk in een organisatie" | `OnboardingForm.tsx`, `learning.ts:62` | structureel |
| P2 | Na cursusafronding de volgende cursus uit de route aanbevelen | `app/courses/[courseSlug]/page.tsx:100` | structureel |
| P2 | `/academy` lesopbouw aanpassen aan de huidige lesvorm | `academy/page.tsx:23-34, 101-112` | contentrework |
| P2 | Controledatum en versie per cursus bijwerken bij herschrijving | `src/content/courses/0*.ts` | contentrework |
| P2 | "Gevorderd" vervangen door "Na de basis" | `courses/index.ts:39` | quick win |
| P2 | Demo uit de sitekop, wel na de les en op prijs- en lidmaatschapspagina | `Header.tsx:153` | structureel |
| P3 | Gedachtestreepjes, Engelse lessoortlabels, lidwoord in de afronding, "Lees ook"-pad, dev-tekst op `/register` | zie tabellen | quick win |

## Screenshots

| Bestand | Toestand |
|---|---|
| `img/web-home-hero.jpg` | Homepage desktop, hero tijdens de animatie |
| `img/web-home-mobile.jpg` | Homepage mobiel, eerste scherm |
| `img/web-preview-opening.jpg` | Gratis les "AI zonder jargon", opening |
| `img/web-preview-finale.jpg` | Gratis les, stap 7 met afronding en vervolgstap |
| `img/web-register-context.jpg` | Registratie met de les als context |
| `img/web-course-landing.jpg` | Cursuspagina SEO + GEO met de prijsrail |
| `img/web-courses-paths.jpg` | Leerroutes op `/courses` als nummers |
| `img/web-demo-start.jpg` | Demo-dashboard als Sam de Vries |
