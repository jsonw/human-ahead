# Referentie-inventaris — designed-to-scale.vercel.app

Onderscheid in drie klassen, zoals de opdracht vraagt. **Bevestigd** is met Playwright gemeten op 19 november 2026 (les `#/sql-nosql/3`, 1440×900, 50 ms bemonstering). **Afgeleid** komt uit observatie of uit het technische artikel van lijianfei.com en is niet zelf gemeten. **Voorstel** is wat Human Ahead anders doet.

## Bevestigd (gemeten)

| Gedrag | Meting |
|---|---|
| Rendering | Native SVG: 110 `<svg>`-elementen op de pagina, het podium 933×622 px met viewBox; 0 `<canvas>`; 0 SMIL-animaties (`animate`, `animateMotion`, `animateTransform`) |
| Podium-inhoud | 61 groepen, 65 paden, 24 cirkels, 8 teksten in één scène |
| Camera | Is de `viewBox` van het podium. Na "volgende stap" veranderde de viewBox 13 keer tussen +66 ms en +860 ms na de toetsaanslag: een beweging van ongeveer 800 ms, daarna stil |
| Deterministisch herhalen | Toets `r` gaf exact hetzelfde cameraverloop (+66 → +859 ms) als de eerste keer |
| Deeltjes | Kleine cirkels (r < 8): 23–24 in rust, 12–24 tijdens een stap; het aantal verandert per stap, dus deeltjes worden per stap aangemaakt en opgeruimd |
| Vervagen | Tijdens de overgang hadden tot 3 groepen een opacity tussen 0 en 1; in rust geen |
| Objecten per stap | Aantal `g[transform]` ging van 40 naar 31 tijdens de stap: objecten verdwijnen en komen erbij |
| Snel navigeren | → → ← binnen 300 ms eindigde in een stabiele viewBox zonder verdere wijzigingen en zonder opstapeling van deeltjes (12–18) |
| Bediening | Knoppen "Replay this step (R)", "Pause traffic (Space)", "Back", "Next: …"; stappen als genummerde knoppen met titel; pijltoetsen werken |
| Lay-out | Bovenbalk met vier tabs en zoeken; links cursusboom met tellers per hoofdstuk en voortgang onderaan; midden podium met meetwaarden-chips en stappenbalk; rechts stap-paneel met badge (PROBLEM/TECHNIQUE), uitleg, notitie, "what changed", "you'll learn"-checklist |
| Taal | De interface is ook in het Nederlands beschikbaar (NL in de taalkeuze) |
| Palet | Warm papier `#f4ebe0`, inkt `#1d1b18`, harde offsetschaduw `1.5px 2.5px 0`, één radius 12 px, JetBrains Mono voor alles |

## Afgeleid (niet zelf gemeten)

- Animatie via `requestAnimationFrame` met interpolatie in JavaScript (geen SMIL/CSS gevonden, dus er blijft weinig anders over; het artikel bevestigt dit).
- Deeltjes volgen paden via padlengte-bemonstering (artikel).
- Dieptesortering per frame (artikel); niet waargenomen omdat de scène in de gemeten stap geen objecten langs elkaar bewoog.
- Easing-curves en exacte duur per objectbeweging: niet gemeten; de camera-duur van ~800 ms is de enige harde waarde.
- Isometrische projectie onder 30 graden (artikel; visueel consistent met de schermopnamen).

## Voorstel (wat Human Ahead anders doet)

- **Uitleg in de eigen taal van het publiek.** Geen milliseconden als meetwaarde maar "in het venster: bericht + briefing + 3 documenten".
- **Eén chrome voor tekst- en scènelessen.** De referentie heeft alleen scènes; Human Ahead heeft 171 tekstlessen die dezelfde stappenbalk en hetzelfde kompas gebruiken.
- **Tekstalternatief per stap verplicht** (`alt` in het schema). De referentie toont geen alternatieve tekst voor wie de animatie niet ziet.
- **Camera-drempel.** Kleine kaderverschillen worden genegeerd, zodat de camera niet bij elke stap "ademt".
- **Geen monospace voor lopende tekst.** Lange Nederlandse uitleg blijft in Inter; mono alleen voor labels.
- **Verdieping onder het podium.** De bestaande lestekst blijft bereikbaar onder de scène.

## Wat niet is gekopieerd

Geen code, illustraties, teksten, merknaam of kleuren van de referentie. De primitieven zijn in code getekend vanuit een eigen isometrische basis; het palet is dat van Human Ahead.
