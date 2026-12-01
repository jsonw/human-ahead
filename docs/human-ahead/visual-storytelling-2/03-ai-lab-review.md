# 03 AI Lab en Handwerk: review

Onderzoeker: `pr`. Datum: 1 december 2026. Bronnen: https://dilum.dev/nl/lab (en categoriepagina's), https://dilum.dev/nl/handcrafted (en subpagina's), de gekoppelde X-berichten (tekst opgehaald via de publieke fxtwitter-API), GitHub-account `dilums` (publieke API). Screenshot: `img/pr-lab-index.jpg`.

Labels als in `02-primers-vergelijking.md`.

## 1. Wat het AI Lab is

- 60 experimenten, nieuwste eerst, in zeven categorieën: Interactieve wetenschap 15, Robotica 14, Techniek 13, Game-experimenten 16, Geïnspireerd door film 6, Industrie gegamificeerd 1, Overig 2 (een experiment kan in meer categorieën staan). [Geverifieerd]
- Elke kaart is een miniatuur (webp) met een link "Bekijk op X". Er zijn geen live demo's op de site en geen beschrijvingen per kaart; de inhoud is een video in een X-bericht. [Geverifieerd]
- Categorieomschrijvingen op de site: wetenschap "leuker als je ermee kunt spelen"; Techniek gaat over "hoe AI verschillende mechanismen benadert" en schema's prettig verkennen; Games zijn experimenten met look, feel en mechaniek, geen volledige spellen. [Geverifieerd, Engelse pagina]
- Gevolg voor dit onderzoek: technologie per lab-project is niet te inspecteren. Alleen de berichttekst en de video (niet geanalyseerd) zijn beschikbaar. Een uitzondering is een enkel bericht met een live link (bijv. koi-canal.vercel.app), die niet is onderzocht. [Geverifieerd]

## 2. Relevante projecten per thema

Alle beschrijvingen hieronder komen uit de berichttekst van de maker (geparafraseerd). Wat de video laat zien is niet bekeken en dus niet beoordeeld.

### Interactieve wetenschap

| Project | Wat de maker zegt | Overdraagbaar idee | Label |
|---|---|---|---|
| Cell Architecture Studio | 3D-biologische structuren gegenereerd en interactief verkenbaar; UI-ontwerp met een beeldmodel, code met een codeermodel | eerst beeldconcept, dan code | Geverifieerd (bericht) |
| Jet Engine | simulator voor luchtstroming door een turbofan | stroming als deeltjes langs een pad | Geverifieerd (bericht); techniek Hypothese |
| Protein Base | eiwitvouwing verkennen; structuren uit de Protein Data Bank, vouwpad gemodelleerd | echte data als bron, model als verbinding | Geverifieerd (bericht) |
| Wolfram Atlas | regelgebaseerde evolutie volledig in de browser | regels als motor, beeld als gevolg | Geverifieerd (bericht) |
| Butterfly Atlas | alles in code, geen 3D-modellen; rustige vleugelbeweging | rust als ontwerpdoel | Geverifieerd (bericht) |
| Orrery Mechanism | getest of AI de wiskunde van een mechanisme uit een video kan afleiden | mechanisme reconstrueren uit observatie | Geverifieerd (bericht) |
| Wildfire | brandverloop over tijd, hotspots, inzet van blusmiddelen | tijdlijn als hoofdas | Geverifieerd (bericht) |
| Interactive Periodic Table, Pollinator Lab, Globe UI, Gravitational Space Simulator | verkenbare atlassen en simulaties | atlasvorm: index plus detail | Geverifieerd (titels en berichten) |

### Mechanische systemen (Techniek en Robotica)

| Project | Wat de maker zegt | Overdraagbaar idee | Label |
|---|---|---|---|
| V8 Engine | zeer gedetailleerde interactieve visualisatie | onderdelen benoemen in beweging | Geverifieerd (bericht) |
| Skymaster Landing Gear | mechanisme afgeleid uit een YouTube-video | idem | Geverifieerd (bericht) |
| Building 2D->3D, Tank Schematics | hoe 2D-schema's natuurlijk overgaan in 3D; de tank is volledig in code gegenereerd en makkelijk te vervangen | schema en object als twee standen van hetzelfde ding | Geverifieerd (bericht) |
| Strandbeest | eerste poging mislukte op de krukas, tweede lukte met een nieuwer model | mechanica blijft het moeilijke deel | Geverifieerd (bericht) |
| WALL-E Reimagined | geen simpele animatie; posities wiskundig berekend, elk onderdeel in code | beweging uit kinematica, niet uit keyframes | Geverifieerd (bericht) |
| Hexapod | inverse kinematica en loopalgoritmen vanaf nul | idem | Geverifieerd (bericht) |
| Lotus Building Mechanism | kinetisch paviljoen met realistisch openingsmechanisme | gebouw als mechanisme | Geverifieerd (bericht) |
| Collaborative Arms | twee robotarmen die samen een motoronderdeel monteren | planning en coördinatie zichtbaar maken | Geverifieerd (bericht) |

### Ruimtelijke animatie en technisch verhalen

| Project | Wat de maker zegt | Overdraagbaar idee | Label |
|---|---|---|---|
| Game Pixel to 3D | lijkt een 2D-tilemap maar is een three.js-scène; schakelen tussen pixelweergave en 3D; geen externe assets | één scène, twee leesbare weergaven | Geverifieerd (bericht) |
| Civilizations Node Map | agents als beslisbomen; "de meeste agent-UI's zijn statisch" | AI-processen dynamisch en verkenbaar tonen | Geverifieerd (bericht) |
| Warehouse Digital Twin | industriesoftware die speelt als een strategiespel | bedrijfsproces als speelbord | Geverifieerd (bericht) |
| Total War Map Experience | 3D-terreinkaart van Europa werkt verrassend goed in de browser | schaal is haalbaar in browser | Geverifieerd (bericht) |
| Map Interactions | aanzet tot een reeks over esthetische varianten van datavisualisatie-UI's | visuele taal als variabele | Geverifieerd (bericht) |

## 3. Handwerk (dilum.dev/nl/handcrafted)

- 93 demo's in negen categorieën: React 19, Three.js 16, Animaties 12, Datavisualisatie 8, Micro-interacties 5, WebGL 8, D3.js/SVG 7, Canvas 8, Generatieve kunst 10. De site zegt dat ze met de hand zijn geschreven, vóór AI kon programmeren, en open source staan op GitHub en CodePen. [Geverifieerd]
- Three.js-voorbeelden: Jet Engine Airflow, DNA Structure 3D, 3D timeline concept, 3D Munsell Color System, Rubik's cube, Wildfire, Spells & Potions, Musical Christmas Lights. [Geverifieerd]
- SVG/D3: Animated Periodic Table, Delaunay Triangulation, Van Allen Belts & Auroras, Around the World, Circular Monopoly. Canvas: Perlin noise, L-system, Kinematic Creatures, Random attractors, Responsive Strandbeest. [Geverifieerd]
- Broncode op GitHub bekeken voor `jet-engine-threejs`: Vite 4, three 0.125, één `main.js` van 14 KB. Geometrie volledig procedureel: `LatheGeometry`, `ParametricBufferGeometry`, `CurvePath` met `CubicBezierCurve` en `LineCurve`, `InstancedMesh` en `Points` met `ShaderMaterial` voor de luchtstroom; één rAF-lus; geen loaders, geen animatiebibliotheek. [Geverifieerd]
- `spells-and-potions` heeft als repo-omschrijving dat de scène zonder modellen wordt gegenereerd. [Geverifieerd]
- Een oudere repo `card-interactions-with-gsap` en `cra-boilerplate-w-react-spring` laten zien dat de maker GSAP en react-spring kent; in de Primers zijn ze niet aangetroffen. [Geverifieerd]
- CodePen-broncode zelf kon niet worden opgehaald (HTTP 403 voor de `.js`-export). [Geverifieerd: niet bereikbaar]

Conclusie: de stack van de handgemaakte Three.js-demo's (vanilla JS, Vite, Three.js, procedurele geometrie, eigen rAF-lus) is dezelfde als die van de 3D-Primers. De Primers zijn geen breuk met het handwerk maar een opgeschaalde voortzetting. [Sterke aanwijzing]

## 4. Overdraagbare principes

1. **Mechanisme boven decor.** Bijna elk lab-project draait om een werkend mechanisme (krukas, landingsgestel, vouwpad, regelset). Het beeld is een gevolg van de berekening. [Geverifieerd in de berichten]
2. **Alles in code, geen geïmporteerde modellen**, als bewuste keuze die de maker telkens benoemt (minstens 8 van de 60 berichten). Voordeel: onderdelen zijn parametrisch, te vervangen en licht. [Geverifieerd]
3. **Twee standen van hetzelfde object** (schema en 3D, pixel en 3D). Dat is precies de didactische brug van abstract naar concreet. [Geverifieerd]
4. **Beeldconcept vóór code.** Voor veel projecten maakte de maker eerst een UI-ontwerp met een beeldmodel en liet daarna een codeermodel het bouwen. [Geverifieerd]
5. **Rust als kwaliteitscriterium** (vleugelbeweging "kalm en vredig"). [Geverifieerd, één bericht]
6. **Speelse verpakking voor serieuze processen** (magazijn als strategiespel, agents als beschavingen). [Geverifieerd]

## 5. Betekenis voor Human Ahead

- **[Aanbevolen]** Gebruik principe 3 voor AI-lessen: hetzelfde object in twee standen (bijv. een prompt als tekst en als stroom van tokens; een proces als lijst en als bord). De bestaande SVG-engine kan dit met twee layouts van dezelfde objecten en een tween ertussen.
- **[Aanbevolen]** Voor procesonderwerpen (agents, workflows) het idee van de Civilizations Node Map: beslissingen als knooppunten die oplichten terwijl het proces loopt, in plaats van een statisch stroomschema.
- **[Aanbevolen]** Werk ontwerpmatig zoals de maker: eerst een stilstaand beeldconcept per scène (Higgsfield of een ander beeldmodel), dan pas de scène in code, en het concept als referentie in de scène-auteursdocumentatie bewaren.
- **[Nog niet gevalideerd]** Of de speelse verpakking (spelmetafoor) past bij de doelgroep van Human Ahead en de ernst van zakelijke onderwerpen.
- **Beperking:** de lab-video's zijn niet bekeken en de code is niet beschikbaar; uitspraken over animatietechniek in het lab blijven daarom Hypothese.
