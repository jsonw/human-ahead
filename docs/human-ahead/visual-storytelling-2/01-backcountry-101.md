# 01 Backcountry 101: les "Making fire" (reverse engineering)

Onderzoeker: prefix `bc`. Datum: 1-12-2026. Bron: https://backcountry-101.vercel.app/?lesson=fire (productiebuild, geen bronkaarten).

Labels: **Geverifieerd** (bundel, DOM of meting), **Sterke aanwijzing** (reproduceerbaar technisch bewijs, maar indirect), **Hypothese/Afgeleid** (visueel afgeleid), **Aanbevolen** (voorstel voor Human Ahead), **Nog niet gevalideerd** (gebruikerstest nodig).

## 1. Kern in tien regels

1. Eén vaste diorama per les: alle 19 stappen spelen zich af op hetzelfde stuk kaart, met een stilstaande orthografische camera (azimut 45°, elevatie 41°). Er is in deze les geen enkele camerabeweging. **Geverifieerd** (lesdata zonder `shot`, wereldmodule exporteert geen `SHOTS`, screenshots).
2. De les is een afspeellijst, geen quiz: stappen spelen automatisch achter elkaar af (ca. 43 s voor de hele les op 1×), met pauze, 1×/1,5×/2×, herstart, vorige/volgende fase en klikken op elke stap of fase. **Geverifieerd**.
3. Elke tween duurt hooguit 0,4 s; de tijdlijn klemt langere tweens af met een console-waarschuwing. Na elke stap volgt standaard 1 s stilstand. **Geverifieerd** (`Timeline: ... clamped to 0.4s`, `hold ?? 1`).
4. Materiaal verplaatst zich zichtbaar van voorraad naar bestemming: de krullen worden het tondernest, de stapel aanmaakhout krimpt terwijl stokjes de tipi in vliegen, het brandhout gaat van drie naar één blok. **Geverifieerd** (stapcode verbergt `kindlingTopFirst`, `fuelLogs` verplaatsen) en zichtbaar in screenshots.
5. Eén label per stap, verankerd aan een 3D-punt met een leiderlijn; bij een stapwissel glijdt het label van het oude naar het nieuwe anker en rollen de woorden over. Tekst en beweging starten in hetzelfde frame. **Geverifieerd** (DOM-sampling elke 100 ms, code `callout.anchor`).
6. Toestand van vuur, rook, stoom, vonken, lucht, verkoling, gloed en water zijn benoemde getallen tussen 0 en 1 die stappen tweenen (`fire`, `smoke`, `char`, ...). **Geverifieerd** (wereldmodule).
7. Alle geometrie is procedureel met een geseed RNG; er worden geen .glb, .gltf, .hdr of .ktx2 geladen. Eén texture-atlas (1,1 MB webp) cachet dure procedurele texturen. **Geverifieerd** (netwerklog, bundel).
8. Stack: vanilla Three.js r186 + Vite, zonder React, R3F, GSAP of motion-bibliotheek. Eigen tijdlijn, eigen inktomlijning als nabewerking, OrbitControls, RoomEnvironment. **Geverifieerd**.
9. Laden: lesklaar na ca. 0,55 tot 0,65 s (M1, koude cache), 13 netwerkverzoeken, ca. 1,67 MB overdracht waarvan 66 % de texture-atlas. **Geverifieerd** (meting, zie §8).
10. Responsief via vier lay-outmodi (`wide`, `compact`, `short`, `portrait`) en een "room": het vrije vlak tussen de UI-panelen bepaalt de cameraframing. **Geverifieerd**.

## 2. Methode en beperkingen

- Playwright (Chromium headless met `--use-angle=metal`, WebGL-renderer "ANGLE Metal Renderer: Apple M1", 60 fps na opwarmen). Eerst geprobeerd met SwiftShader: daar loopt de les ca. 8× trager omdat de frame-dt op 50 ms wordt geklemd; die meting is weggegooid.
- Desktop 1440x900 (DPR 1) en mobiel 390x844 (DPR 2, touch). DOM-toestand elke ca. 100 ms gesampled gedurende de hele les (1137 samples).
- Bundels gedownload (`index`, `app`, `three`, `world`, CSS) en doorzocht. Minificatie verbergt namen in de app-code; Three.js-klassen zijn herkend via `type`-strings in de three-chunk.
- Scripts en ruwe data: `scratchpad/vse2/bc/` (probe.mjs, run.mjs, interact.mjs, timing.mjs, samples-desktop.json).
- Screenshots (10) en één opname: `img/bc-*.jpg`, `img/bc-fire-2x.webm` (ca. 24 s, op 2×, 720x450, 3,2 MB).

## 3. Beginscherm en navigatiemodel

![Beginscherm desktop](img/bc-d-start.jpg)

**Beginscherm** (Geverifieerd): geen startknop of intro. Na een korte laadbalk (`#boot`) staat de kaart er, vallen de eerste objecten met een stuiter op hun plek en begint de les vanzelf. In het eerste frame is fase 1 stap 1 al bezig ("Fuel wood"-label bij de stammen).

Indeling desktop (wide):

| Zone | Inhoud |
|---|---|
| Linkerzijbalk | Home, lessen, kompas, rugzak, blad; taalkeuze onderaan (22 talen) |
| Kop links | Merk "Backcountry 101" |
| Kop midden | Speler: draai links, kompas (reset), draai rechts, terug naar fasestart, pauze/afspelen, snelheid |
| Kop rechts | Cursusvoortgang ("Fire basics 0/6"), credit |
| Rechterpaneel | Tabs Instructions / Explanation / Tips, fasetitel, fasebeschrijving, genummerde stappenlijst met miniaturen, voortgangsring per stap |
| Onderbalk | "Lesson: Making fire" (opent lesmenu), zes fasekaarten met miniatuur, vorige/volgende |
| Midden | 3D-scène op een getekende topografische kaart |

**Navigatiemodel** (Geverifieerd via `interact.mjs`):

| Handeling | Effect |
|---|---|
| Niets doen | Les speelt alle 19 stappen af, gaat zelf door naar de volgende fase |
| Spatie / pauzeknop | Pauzeert; beeld bevriest volledig (canvas-hash gelijk na 1,5 s) |
| Snelheidsknop | Cyclus 1× → 1,5× → 2× → 1× |
| Klik op stap in lijst | Springt naar die stap en speelt af; eerdere stappen worden direct "af" gezet |
| Klik op fasekaart / volgende / vorige | Springt naar begin van die fase, speelt af; voortgang telt mee ("3/6") |
| Terug-knop | Naar begin van de fase, of vorige fase als je al aan het begin staat |
| Slepen, scrollen | Orbit en zoom (OrbitControls met demping 0,12, polair 1° tot 85°) |
| Pijl links/rechts, draaiknoppen | Volgens de code draaien met 45° (toetsen) of 90° (knoppen); canvas verandert wel, maar een duidelijke draaiing was in de screenshot niet te zien (zie §9) |
| Toets L | Lesmenu (19 lessen, filter per onderwerp) |
| URL `?lesson=&step=4.2&t=0.5&paused` | Deep link naar exacte toestand (ook `end`, `heading`) |

![Lesmenu](img/bc-d-lesson-menu.jpg)

Het lesmenu toont 14 "Step by step"-lessen en 5 "Explore"-lessen (verkennen, bijvoorbeeld eetbaar of giftig). De miniaturen zijn renders van dezelfde 3D-modellen. **Geverifieerd** (menutekst, code `bn()` rendert thumbnails met een aparte WebGLRenderer; productie gebruikt een vooraf gebakken atlas `/thumbs/fire.webp`, `?thumbs=live` rendert ze live).

## 4. Storyboard per fase

Gemeten stapduur bij 1× (begin stap tot begin volgende stap, inclusief 1 s stilstand, nauwkeurigheid ca. ±0,2 s): **Geverifieerd**. Beweging per stap komt uit de stapdefinities in de bundel (**Geverifieerd**); de didactische duiding is **Hypothese/Afgeleid**.

### Fase 1. Gather materials (ca. 9 s, 4 stappen)

![Einde fase 1](img/bc-s1-gather.jpg)

| Veld | Beschrijving |
|---|---|
| Beginscène | Lege kaart met raster en contourlijnen; midden leeg |
| Leerdoel | Alle brandstofmaten klaarleggen vóór je aansteekt (tondel, aanmaakhout, brandhout) |
| Visuele focus | Steeds één nieuwe groep objecten aan de rand; midden blijft vrij voor de vuurplaats |
| Objecten | 3 stammen, takjes en houtsnippers, stapel aanmaakhout, pook, mes, krullen, luciferdoosje, mok, pan met water |
| Beweging | Stammen vallen van 2,2 m hoogte met stuiter (outBounce, 0,4 s, 0,12 s na elkaar) met stofwolkjes bij landing; aanmaakhout regent in (0,025 s stagger); mes snijdt drie keer (0,16 s neer, 0,14 s op) en de krullenhoop groeit in drie sprongen (40 %, 72 %, 100 %, outBack); mes en pook keren terug naar hun plek |
| Camera | Statisch, hoofdshot |
| Tekst | Rechts: fasetitel, beschrijving, vier stappen zichtbaar vanaf het begin. In de scène: één label per stap ("Fuel wood", "Kindling", "Tinder", "Water") |
| Interactie | Optioneel: pauze, stap kiezen, draaien |
| Feedback | Voortgangsring om het actieve stapicoon, vinkje bij afgeronde stap |
| Resultaat | Een "mise en place" rond een leeg midden |
| Overgang | Stappenlijst rolt weg en de nieuwe lijst rolt per regel in (35 ms stagger); fasekaart krijgt een vinkje; label glijdt naar het nieuwe anker |

Stapduur: 1.1 niet exact gemeten (start samen met de openingsval), 1.2 2,2 s, 1.3 3,0 s, 1.4 1,7 s.

### Fase 2. Prepare fire ring (ca. 3,7 s, 2 stappen)

![Einde fase 2](img/bc-s2-ring.jpg)

| Veld | Beschrijving |
|---|---|
| Beginscène | Fase 1-objecten blijven staan |
| Leerdoel | Kale bodem vrijmaken en een stenen ring leggen |
| Visuele focus | Het lege midden |
| Objecten | Bodemschijf, kiezels, 13 stenen |
| Beweging | Bodem schaalt vanuit het midden open (0,4 s) met stofwolkjes op toenemende straal; stenen vallen in een volgorde langs de kijkrichting (0,06 s stagger) |
| Camera | Statisch |
| Tekst | "Bare soil", "Fire ring" |
| Feedback / resultaat | Ring staat; teller 1/6 |
| Overgang | Zoals fase 1 |

Stapduur: 2.1 1,7 s, 2.2 2,1 s.

### Fase 3. Build the fire (ca. 8,7 s, 4 stappen)

![Einde fase 3](img/bc-s3-build.jpg)

| Veld | Beschrijving |
|---|---|
| Leerdoel | Tipi bouwen boven tondel, met een luchtopening aan de windkant |
| Visuele focus | Binnen de ring |
| Objecten | Tondelnest, kleine takjes, tipistokken, windlijnen |
| Beweging | Het nest boogt vanaf de krullenhoop de ring in (krullenhoop krimpt 14 %); takjes vliegen met een boog van de aanmaakhoutstapel naar binnen terwijl de bovenste stokjes van de stapel verdwijnen; tipistokken leunen één voor één in; "Air gap" laat windlijnen opkomen en na 1,4 s weer verdwijnen |
| Camera | Statisch |
| Tekst | "Tinder nest", "Small kindling", "Kindling stick", "Air gap" |
| Resultaat | Tipi met zichtbare opening; teller 2/6 |

Stapduur: 3.1 1,7 s, 3.2 2,2 s, 3.3 2,2 s, 3.4 2,7 s.

### Fase 4. Light it (ca. 7 s, 3 stappen)

![Einde fase 4](img/bc-s4-light.jpg)

| Veld | Beschrijving |
|---|---|
| Leerdoel | Lucifer afstrijken, tondel aansteken bij de opening, zacht aanblazen |
| Visuele focus | Lucifer, dan het nest |
| Beweging | Laatje schuift open, lucifer komt eruit, twee strijkbewegingen (0,15 s), vonkenregen (14 deeltjes), vlammetje aan; lucifer boogt naar de opening, vonken, `fire` 0 → 0,22, lucifer uit en valt; aanblazen: windlijnen, `fire` 0,55, rook 0,4, vonken 0,3 |
| Camera | Statisch |
| Tekst | "Match", "Tinder", "Flames" |
| Resultaat | Brandend vuur in de tipi; teller 3/6 |

Stapduur: 4.1 2,4 s, 4.2 2,1 s, 4.3 2,6 s.

### Fase 5. Keep it going (ca. 5,2 s, 3 stappen)

![Einde fase 5](img/bc-s5-keep.jpg)

| Veld | Beschrijving |
|---|---|
| Leerdoel | Geleidelijk bijvoeden: eerst grotere takken, dan brandhout; een kolenbed laten ontstaan |
| Beweging | Grotere takken van de stapel naar het vuur met vonken bij landing, `fire` 0,75; twee stammen van de stapel naar het vuur met grote vonkenregen, `fire` 1, rook 0,85; kolenbed: `char` 0,8 (hout kleurt donker), `embers` 1 (gloeiend pulserend), nest zakt in |
| Camera | Statisch |
| Tekst | "Larger sticks", "Fuel wood", "Glowing coals" |
| Resultaat | Volle vlam op een gloeiend bed; de stammenstapel is van drie naar één gegaan |

Stapduur: 5.1 1,8 s, 5.2 1,9 s, 5.3 1,6 s.

### Fase 6. Put it out (ca. 9 s, 3 stappen)

![Einde fase 6 en lesafsluiting](img/bc-s6-out.jpg)

| Veld | Beschrijving |
|---|---|
| Leerdoel | Blussen, roeren, opnieuw blussen tot alles koud is |
| Beweging | Pan wordt opgetild en gekanteld, een waterstraal groeit naar het vuur, stoomwolk, `fire`/`smoke`/`sparks` naar 0, `char` 1, waterniveau in de pan zakt; roeren: pook draait twee rondes, de tipi stort in en stammen vallen uiteen, stoomstoten; opnieuw gieten tot `embers` 0 |
| Camera | Statisch |
| Tekst | "Water", "Ashes", "Cold to the touch" |
| Feedback | Toast onderin met de afsluitzin van de les (4,2 s zichtbaar), alle fasekaarten afgevinkt, afspeelknop wordt "Replay lesson", teller 6/6 |
| Resultaat | Natte, uitgeroerde as in de ring; alle gereedschap staat weer op zijn plek |

Stapduur: 6.1 3,4 s, 6.2 2,6 s, 6.3 3,0 s. Totaal les: ca. 42,8 s van eerste sample tot afsluiting.

## 5. Observaties

### 5.1 Camera

- Orthografische camera (geen perspectief), hoofdshot azimut 45°, elevatie 41°, zoom 1. **Geverifieerd** (`Wt.camera`, projectiematrix met left/right/top/bottom).
- In "Making fire" beweegt de camera nooit uit zichzelf. Het systeem ondersteunt wel shots per stap (`step.shot`, `shotAt`), en andere lessen gebruiken dat (bijvoorbeeld bow-drill: `bench`, `drill`, `ember`, `tinder`). Camera-overgangen volgen dan een exponentiële afvlakking (`1 - exp(-8·dt)`), zonder vaste duur. **Geverifieerd**.
- De gebruiker mag vrij draaien en zoomen; dat breekt de les niet, de verankerde labels volgen. **Geverifieerd** (interact-test, labels geprojecteerd per frame).
- Framing hangt af van het vrije vlak tussen panelen ("room"); de camera-oorsprong verschuift zodat de scène in dat vlak valt, niet in het midden van het venster. **Geverifieerd** (`p.room`, `ac()`).

### 5.2 Objecten, entrees en overgangen

- Opening: alle zichtbare objecten vallen met een stuiter in, gesorteerd van onder naar boven op het scherm, gespreid over 0,75 s, 0,38 s per object, van 1,8 m hoogte. Klik of toets slaat dit over. Pas 250 ms na de laatste landing start de les. **Geverifieerd** (`Ko()`, `dropIn`).
- Tijdens het vallen werpt een object geen schaduw; de schaduw komt aan op het moment van landen (bij 36 % van de stuiter). Dat maakt het "neerkomen" leesbaar. **Geverifieerd** (`jn()`, drempel `0.3636`).
- Vaste entreepatronen: vallen met stuiter (`H`), verplaatsen met boog (`V`, lerp + slerp + sin-boog), opschalen met overshoot (`U`, outBack), zichtbaar maken op een tijdstip (`B`), parameter tweenen (`W`). Vijf werkwoorden voor de hele les. **Geverifieerd**.
- Stagger-tempo's als vaste set: `fast 0,025 s`, `quick 0,06 s`, `normal 0,1 s`. **Geverifieerd**.
- Kleine bevestigingseffecten bij landing: stofwolkjes, vonken. Ze zijn als `fx` gemarkeerd en worden bij doorspoelen overgeslagen, zodat springen naar een stap geen effectenregen geeft. **Geverifieerd** (`fx:!0`, `finish()` slaat fx over).
- Springen naar stap n bouwt de wereld opnieuw op: reset, dan alle eerdere stappen direct naar hun eindtoestand, dan stap n afspelen. De toestand is dus volledig deterministisch per stap. **Geverifieerd** (`jump()`).

### 5.3 Materialen en licht

- Lichtopstelling: hemisfeerlicht (lucht #fff6e8, grond #5a4a3c, 1,45), zon als directioneel licht (#fff0dc, 3,9, positie (-5, 11, 4), schaduwkaart 2048², PCF, radius 4), zwak vullicht (#fff4e8, 0,45). **Geverifieerd** (`ut()`).
- Schaduwen vallen op een onzichtbaar schaduwvlak met warme bruine kleur (#5b4027, dekking 0,26), niet grijs. Daardoor passen schaduwen bij het papier. **Geverifieerd** (`dt()`, ShadowMaterial).
- Omgevingsreflectie (PMREM van `RoomEnvironment`) alleen op materialen met `userData.reflective` (mes, pan). **Geverifieerd** (`ft()`); welke objecten precies dat vlag hebben is **Hypothese/Afgeleid** uit het beeld.
- Inktomlijning als nabewerking: rand-detectie op normaal- en dieptebuffer (dikte 2,1 px, dieptedrempel 0,05, plooi 0,4, inktkleur #1f160f, verzadiging 1,1). Geeft de "getekende" look zonder handgetekende assets. **Geverifieerd** (`Le`-klasse met `tNormal`, `tDepth`, `uCrease`).
- Ondergrond: één groot vlak met een eigen shader die papier, vlekken, contourlijnen, raster en heuvels procedureel tekent; bomen en rotsen op de kaart zijn instanced symbolen. **Geverifieerd** (`Ut()`, uniforms `uPaper`, `uContour`, `uGrid`).
- Texturen: procedureel op canvas getekend (schors met ruis, 512x1024), dure varianten (4 rotsen, bodem) uit een vooraf gebakken atlas `textures.webp`. **Geverifieerd** (`Ye()`, `Ze()`, atlas-coördinaten `Ue`).
- Verkoling als kleurinterpolatie naar #2b2420 en gloed als emissive naar #ff4f12 met een langzame dubbele sinus. **Geverifieerd** (wereldmodule `je`, `Me`, `Dt()`).
- Een nachtpalet (blauw licht) bestaat, maar wordt in deze les niet gebruikt. **Geverifieerd** (`Ie`, `setNight`).

### 5.4 Plaats van instructie, uitleg en tips

- **Instructions**-tab: fasebeschrijving plus de genummerde stappen van die fase, allemaal vanaf het begin zichtbaar. Dit is een checklist, geen ondertitel.
- **Explanation**-tab: twee korte alinea's waarom het werkt (bijvoorbeeld waarom roeren helpt).
- **Tips**-tab: twee tot drie praktische tips.
- **In de scène**: alleen één kort label van 1 tot 4 woorden, verankerd aan het object.
- Uitleg en tips staan dus uit het zicht achter tabs; de scène zelf bevat bijna geen tekst. **Geverifieerd** (DOM, texts-desktop.json).

![Explanation-tab na de les](img/bc-d-explanation-rotated.jpg)

### 5.5 Pauze, replay, snelheid, stapnavigatie

Zie §3. Aanvullend: na afloop wordt de afspeelknop "Replay lesson" en start de les opnieuw bij stap 1. Er is geen scrubber (tijdbalk) voor de gebruiker, alleen de voortgangsring per stap. **Geverifieerd**.

### 5.6 Mobiel en responsive

![Mobiel 390x844](img/bc-m-full.jpg)

- Bij 390x844 kiest de app lay-out `portrait` (breedte < 0,95 x hoogte). De pagina scrolt niet (scrollhoogte 844). **Geverifieerd**.
- Volgorde van boven naar onder: merk + cursusvoortgang, speler zwevend boven de scène, scène (ca. 40 % van de hoogte), lesbalk met fasekaarten als horizontale carrousel, tabs met stappenlijst onderaan (scrollt automatisch naar de actieve stap). De zijbalk verdwijnt. **Geverifieerd** (rects in mobile.json).
- Canvas rendert op DPR 2 (780x1688). De scène is kleiner, maar framing laat alle objecten zien; labels blijven leesbaar. **Geverifieerd**.
- UI-schaal is één factor (`ui`) die van de referentiemaat 1728x996 wordt afgeleid, met grenzen per modus (portrait 0,72 tot 1,1). **Geverifieerd** (`ac()`).
- Bij `prefers-reduced-motion: reduce` speelt de 3D-les gewoon af (zelfde stappen op dezelfde momenten); alleen UI-overgangen (tekstrol, menu's) worden uitgezet. **Sterke aanwijzing** (gemeten: stap 3 bereikt na 9 s, gelijk aan normaal; code gebruikt de media query alleen in UI-functies).

### 5.7 Relatie tussen instructietekst en 3D-gebeurtenis

Gemeten met DOM-samples elke ca. 100 ms (samples-desktop.json):

- Op fase-niveau komt de **tekst eerst**: bij het begin van een fase staan titel, beschrijving en alle stappen al rechts, voordat er iets beweegt.
- Op stap-niveau starten **tekst en beeld gelijk**: in de eerste sample van een nieuwe stap (voortgang 0 tot 0,06) is de stap in de lijst al actief en rolt het scènelabel al naar het nieuwe woord; tegelijk begint de eerste tween. Het label bevat ca. 100 tot 200 ms beide woorden tijdens de overrol.
- De beweging zelf is kort (0,6 tot 2,4 s), daarna volgt 1 s stilstand waarin label en resultaat samen te zien zijn. Er is geen aparte "lees nu"-pauze vóór de actie.
- **Geverifieerd** voor de timing; dat de stilstand dient als leesmoment is **Hypothese/Afgeleid**.

## 6. Leerervaring-principes met bewijs

| # | Principe | Bewijs | Label |
|---|---|---|---|
| 1 | Eén plek, één camera, alles blijft liggen: de leerling bouwt een mentaal model van de werkplek op | Statisch hoofdshot; objecten uit fase 1 staan nog in fase 6 (screenshots s1 tot s6) | Geverifieerd |
| 2 | Werkplek-indeling vertelt de volgorde: voorraad aan de rand, actie in het midden | Fase 1 vult alleen de rand; fase 2 tot 6 gebruiken het midden | Geverifieerd (beeld), duiding Hypothese |
| 3 | Behoud van materiaal: wat in het vuur gaat, verdwijnt zichtbaar van de stapel | `kindlingTopFirst` verborgen bij elke takverplaatsing; stammen gaan van 3 naar 1 | Geverifieerd |
| 4 | Gereedschap keert terug naar zijn plek na gebruik | Mes, pook, pan krijgen een terugbeweging naar `homes` aan het eind van hun stap | Geverifieerd |
| 5 | Elke stap is één handeling met één werkwoord en één label | 19 stappen, elk een `label` + één `callout` | Geverifieerd |
| 6 | Korte, snappy bewegingen, daarna rust | Tweens max 0,4 s, stap-hold 1 s, gemiddelde stap ca. 2,2 s | Geverifieerd |
| 7 | Toestandsverandering als één getal per fenomeen | Parameters `fire`, `smoke`, `char`, `embers`, `water` tussen 0 en 1 | Geverifieerd |
| 8 | Overzicht vooraf, detail in het moment | Fasechecklist direct zichtbaar, label per stap synchroon met actie | Geverifieerd |
| 9 | Waarom en tips op aanvraag, niet in de weg | Tabs Explanation en Tips | Geverifieerd |
| 10 | Kijken is standaard, ingrijpen kan altijd | Autoplay, maar pauze, stapklik, faseklik, orbit en zoom werken op elk moment | Geverifieerd |
| 11 | Afronding is een veilige eindtoestand, geen beloning | Afsluittoast over het veilig gedoofde vuur; geen score of badge | Geverifieerd; effect op leerlingen Nog niet gevalideerd |
| 12 | Geen toetsing in deze lesvorm | Geen vragen of oefening in "Step by step"; "Explore"-lessen laten wel kiezen | Geverifieerd |

## 7. Technologie

| Onderdeel | Bevinding | Bewijs | Label |
|---|---|---|---|
| Bouwtool | Vite (modulepreload-polyfill, `__vite__mapDeps`, `vite:preloadError`, hashed `assets/*.js`) | app-bundel | Geverifieerd |
| UI-framework | Geen React, Preact, Vue of Svelte. UI is vanilla DOM: `querySelector`, `innerHTML`-templates, eigen event-listeners | 0 treffers op React-markers; DOM-opbouw in app-bundel | Geverifieerd |
| 3D-engine | Three.js r186, eigen chunk van 632 KB (162 KB br) | `canvas[data-engine="three.js r186"]`, `window.__THREE__ = "186"` | Geverifieerd |
| React Three Fiber / drei | Niet aanwezig | Geen `@react-three`, geen React | Geverifieerd |
| Three-addons | OrbitControls, RoomEnvironment, PMREMGenerator, BufferGeometryUtils (`mergeGeometries`) | strings in three-chunk | Geverifieerd |
| Animatie | Geen GSAP, anime.js of motion. Eigen `Timeline` (tracks met `at`, `dur`, `ease`, `seek`, `finish`), eigen easings (inOut, outBack, outBounce) | klasse `kn`, object `z` met easings | Geverifieerd |
| UI-animatie | Web Animations API (`getAnimations`, `commitStyles`), woord-voor-woord "roll" via `<span class="wt">`, CSS-easing `cubic-bezier(0.22, 1, 0.36, 1)` | functies `Q`, `ts` | Geverifieerd |
| Lesmodel | Data-gedreven: `stages[]` met `title`, `desc`, `explanation[]`, `tips[]`, `steps[]`; stap = `label`, `icon`, `callout {anchor, text}`, optioneel `shot`, `hold`, en een `run(timeline, ctx)`-functie | lesobject `ar` in app-bundel | Geverifieerd |
| Speler | Klasse met `index`, `t`, `speed`, `play/pause/jump/jumpStage/seekTo/showEnd`; `update(dt)` schuift `t` op met `dt·speed` | klasse `Bo` | Geverifieerd |
| Frame-loop | Eén `requestAnimationFrame`; dt geklemd op 50 ms; rendert alleen als iets veranderde (render on demand) | `Pe()` in index-bundel | Geverifieerd |
| Camera | `OrthographicCamera`, framing via "room", OrbitControls aan, shots per stap mogelijk | `Jt()`, `Ce()` | Geverifieerd |
| Geometrie | Procedureel, geseed RNG (`c(11)`, `I(606)`), primitieven Cylinder, Cone, Capsule, Lathe, Tube, Extrude, Dodecahedron, Icosahedron, Torus, Ring, Shape | `type`-strings in three-chunk, wereldmodule | Geverifieerd (aanwezigheid); welke primitief per object: Hypothese |
| Geïmporteerde modellen | Geen .glb/.gltf/.obj/.fbx-verzoeken; geen GLTFLoader of DRACO in bundel | netwerklog, bundelzoektocht | Geverifieerd |
| Texturen | Procedureel canvas + één webp-atlas (1.106.984 B) voor rots/bodem; geen .ktx2 | netwerklog, `Ye()` | Geverifieerd |
| Omgevingslicht | PMREM van RoomEnvironment; geen .hdr | `new ue(r).fromScene(new w,.04)`, met `ue`/`w` herleid tot PMREMGenerator/RoomEnvironment | Geverifieerd |
| Licht | Hemisfeer + zon met schaduw (2048², PCF) + vullicht | `ut()` | Geverifieerd |
| Schaduw-update | `shadowMap.autoUpdate = false`, alleen bijwerken wanneer nodig | `Jt()` | Geverifieerd |
| Shaders | Eigen ShaderMaterial voor de kaartondergrond; eigen nabewerking voor inktlijnen en focus/dimmen | uniforms `uPaper`, `uContour`, `uCrease`, `uFocus` | Geverifieerd |
| Draw-calls | Eigen batching: statische meshes met gelijke materiaal- en schaduwinstellingen worden samengevoegd | functie met `isBatchedMesh`, sleutel `an()` | Sterke aanwijzing |
| Effecten | Deeltjes (rook, stoom, stof) als instanced sprites, vonken als `Points`, windlijnen als curves, waterstraal als buis | wereldmodule (`emitter`, `rate`) | Sterke aanwijzing |
| Tekstweergave | Alle tekst is DOM (HTML/CSS); geen troika of TextGeometry. Scènelabel = DOM-element dat per frame naar een 3D-anker wordt geprojecteerd | `#callout`, `e.project(anchor)` | Geverifieerd |
| Raycasting | Raycaster zit in de three-chunk (onder meer via OrbitControls); in de fire-les geen hover of klik op 3D-objecten (cursor blijft `auto`, geen tags) | interact-test | Sterke aanwijzing |
| Lazy loading | 19 wereld-chunks en 19 thumbnail-chunks via dynamische `import()`; alleen de fire-wereld (10 KB) wordt geladen | `__vite__mapDeps` met 40 chunks, netwerklog | Geverifieerd |
| Opbouw in tijdsplakken | Wereld wordt gebouwd als generator (`function*` met `yield`), uitgevoerd met 6 tot 12 ms budget per frame via `MessageChannel` | `N()` in index-bundel | Geverifieerd |
| Wereld-cache | Maximaal 2 (bij `deviceMemory ≤ 4`) of 4 lessen in geheugen, daarna `dispose()` | `ge`, `ye()` | Geverifieerd |
| Pixel ratio | Start op `max(DPR, 2)`, schakelt adaptief terug naar 1,5, 1,25, 1 als meer dan 60 van 90 frames trager zijn dan 25 ms | `fe`, `je()` | Geverifieerd |
| Renderer | `antialias:false`, `alpha:true`, `preserveDrawingBuffer:true`; anti-aliasing via de hoge pixel ratio | `Jt()` | Geverifieerd |
| Toegankelijkheid | `prefers-reduced-motion` alleen voor UI-overgangen; toetsenbord (spatie, pijlen, L, Escape), ARIA-labels op knoppen | code, DOM | Geverifieerd |
| i18n | 22 talen, taal lazy geladen, keuze in `localStorage` | `ms`, `hs[e]()` | Geverifieerd |
| Testhaken | `window.__tutorial`, `window.__ready`, `__loadLesson`, `__followShot`; URL-params `step`, `t`, `paused`, `end`, `heading`, `thumbs=live` | index-bundel | Geverifieerd |
| Lettertypen | Barlow en Barlow Condensed, zelf gehost (fontsource-bestandsnamen), 5 woff2 | netwerklog | Geverifieerd |
| Fallback zonder WebGL | Melding in de laadbalk, geen 2D-alternatief | index-bundel | Geverifieerd |

## 8. Metingen

Omgeving: Chromium headless (Playwright), Metal op Apple M1, koude context, 1440x900. Netwerk niet gesimuleerd.

| Meting | Waarde | Bron |
|---|---|---|
| Netwerkverzoeken | 13 (1 HTML, 4 JS, 1 CSS, 5 woff2, 2 webp) + 7 `blob:`-URL's (uitgesneden miniaturen) | `page.on("response")` |
| Overdracht totaal | ca. 1,67 MB (1.660.970 B resources + 4.969 B HTML) | Resource Timing `transferSize` |
| Grootste asset | `textures.webp` 1,11 MB (66 %); `thumbs/fire.webp` 0,13 MB | idem |
| JS gedecodeerd / overdracht | app 363 KB / 127 KB; three 632 KB / 162 KB; index 10 KB / 5 KB; world 10 KB / 5 KB | idem |
| CSS | 53 KB / 13 KB | idem |
| TTFB | 68 tot 97 ms | Navigation Timing, 3 runs |
| First contentful paint | 152 tot 208 ms | Paint Timing, 3 runs |
| DOMContentLoaded / load | 220 tot 263 ms / 300 tot 362 ms | Navigation Timing |
| Eerste niet-lege WebGL-frame | ca. 528 ms na navigatiestart (gepolld per rAF met `readPixels`) | eigen meting, 1 run |
| Les klaar (`window.__ready`) | 581 tot 649 ms | eigen meting, 3 runs |
| Long tasks tijdens laden | 3 (92, 52, 56 ms) | PerformanceObserver `longtask` |
| Framerate na opwarmen | 60 fps, canvas 2756x1800 bij DPR 1 (pixel ratio 2) | rAF-telling 2 s |
| Lesduur bij 1× | ca. 43 s voor 19 stappen | DOM-sampling |

Alle waarden gelden voor deze machine en dit netwerk; ze zeggen niets over goedkope Android-toestellen.

## 9. Niet verifieerbaar of open

- Welke Three.js-materiaalklasse elk object gebruikt (Standard, Lambert, Physical, Toon): de klassen zitten in de bundel, de koppeling per object is door minificatie niet betrouwbaar te lezen. Visueel lijkt het op Standard met hoge ruwheid plus inktlijnen (**Hypothese/Afgeleid**).
- Of het vuur een `PointLight` gebruikt voor gloed op de stenen: de klasse is aanwezig, het gebruik is niet aangetoond.
- Prestaties op zwakke of mobiele GPU's: niet gemeten. Alleen de adaptieve pixel ratio wijst erop dat de maker daar rekening mee houdt.
- Bronbestanden, auteurstooling, buildscript voor de atlassen: niet publiek gevonden. Dat thumbnails offline met dezelfde renderer worden gebakken, volgt uit de code (`bn()`, `?thumbs=live`), niet uit documentatie (**Sterke aanwijzing**).
- De derdepartij-claim "lichte bootstrap, assets dynamisch": deels bevestigd. De bootstrap is 10 KB, lessen laden lazy, maar de HTML preloadt direct de volledige three- en app-chunk (samen ca. 1 MB gedecodeerd).
- Leereffect (begrip, onthouden) van autoplay versus zelf klikken: **Nog niet gevalideerd**, er zijn geen gebruikersdata.
- Draaiknop: de code roept `rotateBy(±π/2)` aan en de canvas-hash verandert, maar in `bc-d-explanation-rotated.jpg` (1,5 s na de klik) staat de scène nog in de oorspronkelijke hoek; alleen het kompas is gedraaid. Het zichtbare effect is dus niet eenduidig vastgesteld.
- De resetknop gaf in de test niet exact hetzelfde beeld als vóór het draaien (canvas-hash verschilde); oorzaak onbekend (mogelijk zoomrest of hover).

## 10. Betekenis voor Human Ahead

Alleen principes, geen code of tekst overnemen. Alles hieronder is **Aanbevolen** en **Nog niet gevalideerd**.

1. **Eén werkplek per stap of les.** Laat objecten uit eerdere momenten liggen en bouw de scène op, in plaats van per beat een nieuw beeld. Past bij de bestaande SVG-engine (`src/engine/`), vraagt geen 3D.
2. **Vijf bewegingswerkwoorden als vaste set** (vallen, verplaatsen met boog, opschalen, verschijnen, parameter tweenen) plus drie stagger-tempo's. Vergelijk met `docs/human-ahead/motion-semantics.md` en snoei waar nodig.
3. **Tween-plafond met waarschuwing.** Een harde maximale tweenduur in `src/engine/timeline.ts` (met console-waarschuwing in development) dwingt rust af. De waarde moet passen bij de rustige richting van 30-11; 0,4 s is voor Human Ahead waarschijnlijk te snel.
4. **Behoud van materiaal.** Als een concept "ergens in gaat" (data in een model, een prompt in een antwoord), laat de bron zichtbaar slinken of verkleuren.
5. **Benoemde toestandsparameters** (bijvoorbeeld `vertrouwen`, `ruis`, `kosten` tussen 0 en 1) die scènes tweenen, in plaats van losse objectanimaties.
6. **Deterministisch springen.** Reset plus "alle vorige stappen direct afmaken" maakt stapnavigatie en deep links (`?step=2.3&t=0.5&paused`) betrouwbaar en maakt screenshots en visuele tests eenvoudig.
7. **Eén verankerd label per moment** dat naar het volgende anker glijdt. Human Ahead heeft al labels (`labels.ts`); de glijdende overgang tussen ankers is het overneembare idee.
8. **Tekstvolgorde expliciet kiezen.** Backcountry toont het overzicht vooraf en het label tegelijk met de actie. Human Ahead koos op 30-11 voor "kaart pas na de beweging". Test beide met gebruikers op begrip, niet op smaak.
9. **3D alleen waar het iets toevoegt.** De kracht hier komt vooral uit vaste camera, getekende look en ritme, niet uit vrij draaien. Een SVG/2,5D-variant kan dezelfde principes dragen; de bestaande lazy Three-labo blijft dan beperkt tot lessen waar ruimte echt de inhoud is.
