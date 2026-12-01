# 07. Ontwerpprincipes voor visueel vertellen

Afgeleid uit Backcountry 101 (01), de andere primers (02 tot en met 05) en de gap-analyse van Human Ahead (06). Labels: **Geverifieerd** (gezien of gemeten), **Afgeleid** (interpretatie van wat we zagen), **Aanbevolen** (voorstel voor Human Ahead), **Nog niet gevalideerd** (moet met leerlingen getest).

| # | Principe | Bewijs in de referentie | Wat het voor Human Ahead betekent | Label |
|---|---|---|---|---|
| 1 | **Eerst de situatie, dan de abstractie.** De leerling ziet eerst een herkenbare plek. | Backcountry opent op één kampplek met voorraad aan de rand (01, stap 1). | Een les opent op een werkplek, een inbox of een document, niet op een leeg podium met een tekstkaart (06: "les 1 begint met tekst"). | Geverifieerd (referentie), Aanbevolen (HA) |
| 2 | **Eén vaste werkplek en camera.** De ruimte blijft herkenbaar; alleen de inhoud verandert. | Orthografische camera die de hele les stilstaat (01). | Geen camerareizen per stap op laptop. Op een telefoon mag de camera het actieve deel kaderen. | Geverifieerd, Aanbevolen |
| 3 | **Materiaal verplaatst zich echt.** Je ziet van waar naar waar iets gaat. | Hout gaat van de stapel naar het vuur; de stapel krimpt (01). | Gegevens reizen van mail naar offerte; een vraag stapelt zich op in de inbox. 0 van 170 scènes heeft nu een echte verplaatsing (06). | Geverifieerd, Aanbevolen |
| 4 | **Toestand als benoemde parameters.** Elke stap tweent een paar waarden tussen 0 en 1. | Vuur, rook, gloed als parameters (01); `state` en afgeleide feiten bij Algo Lab (02). | De scène is een zuivere functie van (stap, moment, tijd). Springen is deterministisch. | Geverifieerd, Aanbevolen |
| 5 | **Eén focuspunt tegelijk.** | Eén actie per stap in het midden; de rest blijft staan (01). | Het actieve bureau scherp, de andere gedimd. | Geverifieerd, Aanbevolen |
| 6 | **De tekst staat bij de actie.** | Het scènelabel staat bij het object en schuift mee (01). | Eén tekstplek, verankerd boven het actieve deel. Geen tweede paneel ernaast. | Geverifieerd, Aanbevolen |
| 7 | **Eerst kijken, dan lezen**, of tegelijk. | Backcountry start label en beweging in hetzelfde frame (01). Human Ahead koos op 30-11 "kaart na de beweging". | In de referentiescène: korte beweging, dan de tekst. Welke volgorde beter leert, testen we. | Nog niet gevalideerd |
| 8 | **Kort bewegen, lang laten staan.** | Tweens tot 0,4 s, daarna 1 s rust (01). | Bewegingen van 0,5 tot 0,9 s, één ding tegelijk; het eindbeeld blijft staan tot de leerling verder gaat. | Geverifieerd, Aanbevolen |
| 9 | **Zichtbaar gevolg van elke keuze.** | Electronics 101 rekent de schakeling opnieuw uit (02). | Meten levert streepjes en een balk op; kiezen laat het gekozen bureau oplichten. | Geverifieerd, Aanbevolen |
| 10 | **De leerling bepaalt het tempo.** | Pauze, stappen en deep links in de URL (01). | Standaard handmatig verder; automatisch verder is een keuze. Stap in de URL. | Geverifieerd, Aanbevolen |
| 11 | **Wat verandert, staat erbij.** | Paneel "What changed" per stap in System Design (02). | Per stap een doelregel bovenaan: wat je hier leert. | Geverifieerd, Aanbevolen |
| 12 | **Licht en snel.** Geen modelbestanden, alles in code, render alleen als er iets verandert. | Procedurele geometrie, adaptieve pixelratio, render-on-change (01, 04). | SVG in code, één animatielus die stopt als het moment klaar is. | Geverifieerd, Aanbevolen |

## Wat we bewust niet overnemen

- **3D als standaard.** Voor werksituaties met documenten levert 3D geen extra begrip op (06, 09). Three.js alleen voor ruimtelijke begrippen. *Aanbevolen.*
- **Uitleg achter tabbladen.** Backcountry zet uitleg en tips achter tabs (01). Voor beginners met AI is de uitleg de les; die hoort in beeld. *Afgeleid.*
- **Afspeellijst zonder pauzes.** Backcountry speelt door; Human Ahead laat de leerling standaard zelf verder gaan (WCAG 2.2.1, gap-analyse 06: 76 % van de momenten ging verder voor de tekst gelezen was). *Aanbevolen.*
