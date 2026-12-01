# 05 Werkwijze van de maker

Onderzoeker: `pr`. Datum: 1 december 2026.

Bronnen: dilum.dev (home, AI-lab, handwerk, postspagina), 60 X-berichten van het AI-lab (tekst via de publieke fxtwitter-API, geen video bekeken), GitHub-account `dilums` (publieke API, 116 repositories), de Primer-bundels zelf, en het artikel op lijianfei.com als spoor. Webzoektochten naar interviews, podcasts of artikelen van de maker over zijn werkwijze leverden niets op.

Indeling: eerst wat **bevestigd** is (bron of code), daarna wat **afgeleid of voorgesteld** is. Labels als in `02-primers-vergelijking.md`.

## 1. Bevestigd

### 1.1 Profiel en achtergrond
- Presenteert zich als senior software engineer en creative coder; site-tagline over bouwen en verkennen wat AI kan. [Geverifieerd, dilum.dev]
- Achtergrond in React, Three.js en state management: Medium-artikelen over React Three Fiber (geanimeerd zonnestelsel, twee delen), React-dashboards en state management, en bedrijfsblogs over prestaties van dashboards voor netwerkbeheer met meer dan 100.000 apparaten. [Geverifieerd, postspagina]
- 93 handgemaakte demo's van vóór het AI-tijdperk, open source. [Geverifieerd]

### 1.2 Gebruik van AI-modellen (uit de eigen lab-berichten)
- De maker schrijft dat hij bijna alles nu met AI bouwt. [Geverifieerd, lab-pagina]
- Per bericht noemt hij welk model wat deed. Telling over 60 berichten: Opus (20x genoemd), Gemini (15), Nano Banana (8), GPT Images (6), Fable (6), GPT-6 (5), Kimi (4), Hunyuan3D (3), Tripo (3), Claude (2), Midjourney, Mixamo, Gemma, GPT-5.6 (elk 1). De voorkeur verschuift door het jaar: begin 2026 vooral Gemini, vanaf de zomer vooral Opus, Fable, GPT-6 en Kimi. [Geverifieerd]
- Vaste rolverdeling in veel berichten: "UI Design" met een beeldmodel (Nano Banana, GPT Images), "Code" met een codeermodel. [Geverifieerd]
- Eén keer begon hij met een Dribbble-video als eerste prompt; het model nam de animaties uit de video over. [Geverifieerd]
- Mechanismen worden soms uit een video afgeleid (Orrery, Skymaster-landingsgestel). [Geverifieerd]
- Hij rapporteert mislukkingen: de Strandbeest-krukas lukte de eerste keer met geen enkel model. Bij een servoversie noemt hij dat er nog fouten zijn die hij met vervolgprompts zou oplossen. [Geverifieerd]
- Tijdsindicaties voor game-prototypes: ongeveer 2 tot 6 uur per experiment. [Geverifieerd]
- Een experiment met een lokaal model dat een circuit als JSON genereert op basis van een prompt (5 tot 10 s per verzoek). [Geverifieerd]
- In een bericht noemt hij een hulpmiddel "img2threejs" om een object uit een afbeelding na te bouwen. Wat dat precies is, is niet nagegaan. [Geverifieerd dat het genoemd wordt]

### 1.3 Procedureel versus geïmporteerd
- In minstens 8 van de 60 berichten benadrukt hij dat alles in code is gegenereerd, zonder 3D-modellen of externe assets. [Geverifieerd]
- Waar wel assets worden gebruikt, noemt hij dat: Hunyuan3D, Tripo (beeld naar 3D), Mixamo (rigging), open-source CAD-bestanden (Asimov). [Geverifieerd]
- In de vier onderzochte 3D-Primers worden geen modelbestanden geladen en zitten geen modelloaders in de bundels. [Geverifieerd]
- Handgemaakte Three.js-demo's zijn eveneens procedureel (jet-engine: `LatheGeometry`, parametrische geometrie, curves, instancing, shaders). [Geverifieerd]

### 1.4 AI en 3D als product
- Repo `aisdk-threejs-starter`: een Next.js-app waarin een taalmodel via een systeemprompt objecten als JSON beschrijft (type, positie, kleur, constructorargumenten) die vervolgens in een R3F-scène verschijnen. De prompt legt grondregels vast (alles boven y = 0, alleen geldige JSON, standaardafmetingen per vorm). [Geverifieerd, broncode]
- Dit is hetzelfde principe als de Primers: het model levert gestructureerde data, de engine rendert. [Sterke aanwijzing]

### 1.5 Architectuur van de Primers (uit de code)
- Lessen zijn data-objecten met tekst en scènetoestand; per app een eigen engine. [Geverifieerd]
- Lazy laden van taal, lessen en 3D-chunk; runtime-miniaturen; toetsenbordnavigatie; `prefers-reduced-motion` wordt in elke bundel genoemd. [Geverifieerd voor aanwezigheid; hoe goed reduced motion is uitgewerkt is niet getest]
- Geen test- of bronbestanden van de Primers publiek: geen Primer-repo onder `github.com/dilums` gevonden. [Geverifieerd: niet aanwezig]

## 2. Afgeleid of voorgesteld

### 2.1 Werkwijze (afgeleid)
- **Concept eerst, dan code.** Uit de rolverdeling in de berichten volgt een vaste volgorde: stilstaand ontwerpbeeld genereren, daarna een codeermodel laten bouwen tegen dat beeld. Of dat ook voor de Primers gold, staat nergens. [Hypothese]
- **Eén engine per app, gevuld met data.** De verschillende stapformaten per app (`state`, `scene`, `events`, `controls + solve`) wijzen op een engine per onderwerp, niet op één gedeeld framework. Dat past bij snel bouwen met een codeerassistent per project. [Sterke aanwijzing]
- **AI genereert de lesdata.** Het artikel op lijianfei.com stelt dit. De omvang (40 tot 86 lessen per app, 20 talen) en de uniforme structuur maken het aannemelijk, maar de maker bevestigt het niet. [Hypothese]
- **Vertalingen met AI.** 20 talen in elke app, ook op dilum.dev; niet bevestigd hoe ze gemaakt zijn. [Hypothese]
- **Animatiereeksen.** In de SVG-apps zijn beweging en camera functies van de staptoestand (tween tussen toestanden, viewBox-zoom), niet van een handgeschreven tijdlijn. In het lab benadrukt de maker kinematica in plaats van keyframe-animatie. [Sterke aanwijzing]
- **Optimalisatie.** Waargenomen technieken: codesplitsing per taal en per les, 3D na UI, miniaturen pas na laden, fonts zelf gehost, geen frameworkruntime. Of de maker meet (Lighthouse, bundelbudgetten) is niet bekend. [Geverifieerd voor technieken; meten is Hypothese]
- **Testen.** Geen enkele publieke informatie over testen van de Primers. De aanwezigheid van WebGL-uitvalhandlers en een time-out wijst op aandacht voor robuustheid. [Hypothese]

### 2.2 Voorstellen voor Human Ahead
- **[Aanbevolen]** Leg de rolverdeling vast in de scène-auteursdocumentatie: (1) stilstaand conceptbeeld per stap, (2) scènedata in `buildScene`, (3) engine rendert, (4) visuele regressietest. De bestaande regels in `scene-authoring.md` en de buildScene-controles (geen botsingen, past op 1280) zijn het equivalent van de grondregels in de aisdk-systeemprompt.
- **[Aanbevolen]** Laat een AI-assistent scènedata genereren tegen een strikt schema (zoals de maker doet met JSON voor 3D-objecten) en laat de bouwer weigeren wat niet valideert, in plaats van vrije code te laten genereren.
- **[Aanbevolen]** Noteer per scène welk deel procedureel is en of er geïmporteerde assets zijn, zodat de stijl consistent blijft.
- **[Aanbevolen]** Rapporteer intern, zoals de maker publiek doet, waar modellen falen (mechanica, ruimtelijke logica), en reserveer daar handwerk.
- **[Nog niet gevalideerd]** Of een snelle, door AI gedreven productie (uren per experiment) de didactische kwaliteit oplevert die Human Ahead nodig heeft; de Primers laten zien dat dit kan bij technische onderwerpen, niet bij een zakelijke doelgroep.

## 3. Niet bereikbaar of niet verifieerbaar

- Geen interviews, podcasts of eigen artikelen van de maker over de werkwijze van de Primers gevonden.
- X-berichten alleen als tekst; video's en reacties onder de berichten ("More details ↓", "Tips ↓") niet opgehaald. Juist daar kan de werkwijze staan.
- CodePen-broncode gaf HTTP 403.
- Geen Primer-broncode publiek; uitspraken over interne architectuur komen uit geminificeerde bundels.
- Het LinkedIn-profiel is alleen als zoekresultaat gezien, niet geopend.
