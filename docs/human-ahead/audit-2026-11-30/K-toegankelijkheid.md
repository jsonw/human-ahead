# K. Toegankelijkheid (WCAG 2.2 AA)

Audit 30 november 2026, onderzoeker 7 (prefix `cx`). Onderdeel 12 van het beoordelingsmodel. Dit is een expertbeoordeling met automatische en handmatige tests, geen formele conformiteitsverklaring en geen test met mensen die hulptechnologie gebruiken (**V**: aanbevolen als vervolg, zie §9).

Herkomstcodes: **O** geobserveerd, **C** code, **R** bron, **I** interpretatie, **V** te valideren. Prioriteit P0 tot P3.

Codeverwijzingen naar commit `27ea256` (HEAD). Tijdens deze audit werden `CanvasStage.tsx`, `SceneView.tsx` en `WorkCard.tsx` in de werkmap gewijzigd door iemand anders; de browserobservaties gaan over de productie-build op poort 3211, de regelnummers over HEAD.

## 1. Wat ik heb getest

| Test | Hoe | Waar |
|---|---|---|
| axe-core 4.13 (uit `node_modules/axe-core`, niet geïnstalleerd), tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa en best-practice | Playwright, na 3 s wachten op animaties, les na "Start de les" | 17 pagina's op 1440x900 en op 375x812: home, /courses, cursuslanding, preview-les, artikel, begrip, /pricing, /register, /tools/keuzehulp, /academy, /app, /app/learn, app-les, app-les met werkstuk, modulequiz, /app/achievements, /app/growth |
| Toetsenbord | Tab-volgorde vanaf paginabegin (25 stappen) en in de les (40 stappen), focusstijl per element, Enter op "Start de les", focus op "Verder" en "Volgende stap" | preview-les AI zonder jargon, desktop |
| Tijdsafhankelijkheid | 60 s zonder invoer meten; 24 s met toetsenbordfocus op "Verder"; 25 s met de muis op de voorbeeldkaart | idem |
| Verminderde beweging | `reducedMotion: "reduce"` en 25 s meten | idem |
| Schermlezersemantiek | Playwright `ariaSnapshot` van de les, alle `aria-live`-gebieden, rol en naam van het podium en de objecten | les stap 3 |
| Reflow en zoom | viewport 320 px en 640x400 (gelijk aan 200 % op 1280x800), horizontale scroll meten | 7 pagina's |
| Doelgrootte 2.5.8 | alle knoppen en links kleiner dan 24x24 px, met de afstandsuitzondering (cirkel van 24 px) | preview-les en app-les, desktop en mobiel |
| Contrast | berekend uit de tokens in `src/app/globals.css` (licht en donker) | alle tekst- en vlakkleuren |
| Taalniveau | handmatige lezing van interfaceteksten in les, demo en marketing | |

Niet getest: echte schermlezers (NVDA, VoiceOver, TalkBack), spraakbesturing, Windows Hoog contrast, tekstafstand (1.4.12), de registratie- en betaalformulieren na verzenden, de onboarding in de browser (demo slaat die over).

## 2. Uitkomst in het kort

- **Automatisch schoon op de hoofdroutes.** axe vindt op desktop geen enkele WCAG A/AA-overtreding op 17 pagina's. Op mobiel één kritieke: knoppen zonder naam op /academy. De rest is best-practice (kopvolgorde, landmarks). (O)
- **De lesspeler is het risico, niet de pagina's.** De problemen zitten in tijd (de les gaat vanzelf door), in zichtbaarheid van de bediening (balk verdwijnt en staat soms buiten beeld), in focusbeheer (focus raakt kwijt na "Start de les") en in wat een schermlezer hoort (mechanische, dubbele aankondigingen). (O/C)
- **Goede basis.** Skiplink, zichtbare focusrand overal (2 px, contrast ruim), `lang="nl"`, objecten op het podium zijn knoppen met een naam en openen een inspector die focus krijgt en met Esc sluit, sneltoetsen alleen als het podium focus heeft, een knop "Minder beweging", een tekstversie van elke stap ("Volledige uitleg", "Verdieping: de uitleg als tekst"), tekstcontrast ruim boven 4,5:1. (O/C)

## 3. Automatische resultaten (axe-core)

| Pagina | Desktop | Mobiel |
|---|---|---|
| / | 0 | 0 |
| /courses | heading-order (best practice) | idem |
| /courses/ai-voor-ondernemers | 0 | 0 |
| /courses/…/preview/ai-zonder-jargon | 0 | 0 |
| /blog/wat-is-generatieve-ai | landmark-unique (best practice) | idem |
| /glossary/ai, /register, /tools/keuzehulp | 0 | 0 |
| /pricing | heading-order (best practice) | idem |
| /academy | 0 | **button-name, kritiek, 4 knoppen** |
| /app, /app/learn, quiz, /app/achievements, /app/growth | region (best practice): de demobalk staat buiten een landmark | idem |
| app-les, app-les met werkstuk | 0 | 0 |

"Incomplete" contrastcontroles (axe kon de achtergrond niet bepalen, vooral op tinten en kaarten): 1 tot 34 per pagina. Die zijn handmatig beoordeeld via de tokens (§7).

**K1. Tabknoppen zonder naam op mobiel** (O+C, P2, quick win). `src/components/marketing/ProductShowcase.tsx:28-30`: de tekst van de tab staat in `hidden sm:inline`; onder 640 px blijft alleen een icoon met `aria-hidden` over. WCAG 4.1.2. Oplossing: `aria-label={t.label}` op de knop, of de tekst `sr-only` in plaats van `hidden`.

## 4. Toetsenbord en focus

| # | Bevinding | Bewijs | WCAG | Prio |
|---|---|---|---|---|
| K2 | **Focus raakt kwijt na "Start de les".** Na Enter op "Start de les" is `document.activeElement` de body. In één meting begon de volgende Tab weer bovenin de site-header (12 tabs later nog in het menu "Kennis"). | O (`kb2.mjs`, `kb3.mjs`); C: `startLesson(0)` in `CanvasStage.tsx:1150` en `:1155` verplaatst de focus niet | 2.4.3 | P1 |
| K3 | **Bedieningsbalk staat in de DOM vóór de vertelkaart.** Na "Verder" gaat Tab naar de voorbeeldkaart, "Lees de volledige uitleg", "Volgende stap" en dan de footer. De balk (pauze, stappen, tempo, minder beweging) is alleen met Shift+Tab of vanaf boven bereikbaar. De balk verschijnt wel bij focus (`data-shown="true"`). | O (Tab-reeks); C: `SceneView.tsx:918-923` | 2.4.3 (volgorde betekenisvol) | P2 |
| K4 | **Balk buiten beeld in de publieke les.** Op 1440x900 begint de balk op y=931, op 1280x800 op y=831: onder de vouw. Op mobiel ligt de balk (y=673 tot 725) onder de voorbeeldkaart (vanaf y=487). Een toetsenbordgebruiker die de balk focust, kan op mobiel een knop achter de kaart krijgen. In de app-les (zonder site-header) past alles wel (docH = vh). | O (`fit.mjs`) | 2.4.11 (focus niet verborgen) op mobiel; bruikbaarheid op desktop | P1 |
| K5 | **Zichtbare focus is overal aanwezig**: 2 px rand in `--edge`, ook op objecten, tabs en knoppen in de balk (3 px op de momentknoppen). | O, C `globals.css:409-413` | 2.4.7, 2.4.13 (AAA) | goed |
| K6 | **Onboarding-keuzes hebben geen zichtbare focus** (C, niet in de browser te zien): de radio's en vinkjes zijn `sr-only` binnen een label; de focusrand komt op het verborgen invoerveld van 1 px en het label heeft geen `has-[:focus-visible]`-stijl. | C `OnboardingForm.tsx:39, 53, 63, 72, 82` | 2.4.7 | P2 |
| K7 | **Sneltoetsen** (spatie, R, F, +, −, 0) werken alleen als het podium focus heeft; pijltjes links en rechts wisselen de stap, behalve in invoervelden en dialogen. | C `SceneView.tsx` `onKeyDown`, `ScenePlayer.tsx:224-232` | 2.1.4 voldoet | goed |
| K8 | **Objecten op het podium** zijn `role="button"` met naam ("Regels: bekijken"), `tabindex=0`; Enter of spatie opent een inspector (`role="dialog"`, `aria-modal="false"`) die focus krijgt; Esc sluit. Na sluiten keert de focus niet aantoonbaar terug naar het object (niet gemeten). | O (ariaSnapshot), C `renderer.ts:103`, `CanvasStage.tsx` inspector | 2.1.1, 4.1.2 | goed; terugkeer van focus te controleren |

## 5. Tijd, beweging en pauzeren

| # | Bevinding | Bewijs | WCAG | Prio |
|---|---|---|---|---|
| K9 | **De les gaat vanzelf verder.** Zonder invoer ging moment 1 na ongeveer 16 s naar moment 2 en stap 2 na ongeveer 28 s naar stap 3. Leestijd per moment 5 tot 16 s, per inzicht 6 tot 26 s, gedeeld door het tempo. | O (`keyboard.mjs`, autoNoInput); C `CanvasStage.tsx:391-394` | 2.2.1, 2.2.2 | P1 |
| K10 | **Stilzetten kan, maar alleen als je weet hoe.** De klok stopt bij muis op of toetsenbordfocus in de vertelkaart (O: 24 s stil met focus op "Verder"), bij muis op het inzicht, als het tabblad verborgen is, en met de pauzeknop in de balk. Met de muis op de voorbeeldkaart liep de klok door (O: moment 1 naar 2 na ongeveer 32 s). Het inzicht heeft wel `onPointerEnter` maar geen `onFocus` (C `CanvasStage.tsx:1269-1270`); in mijn meting bleef het inzicht met focus op "Volgende stap" 30 s staan, de oorzaak daarvan heb ik niet kunnen vaststellen. | O/C | 2.2.1 | P1 |
| K11 | **Een schermlezergebruiker zet de klok niet stil door te lezen.** In bladermodus verplaatst de virtuele cursor de focus niet en is er geen muis. De vertelkaart wisselt dan om de 5 tot 16 s, en elke wissel wordt via `aria-live` aangekondigd. Dat is de kern van 2.2.1: wie langzamer leest of met hulptechnologie werkt, raakt de tekst kwijt. Er is geen instelling "automatisch verder uit". | I op basis van O (K9) en C | 2.2.1 | P1 |
| K12 | **Tempo verlengt maximaal tot het dubbele** (0,5x; reeks 1, 0,75, 0,5, 1,25) en de leesklok leest het tempo alleen bij het laden van de les (`ha-tempo` uit localStorage in een effect bij mount). Een wissel in de balk versnelt of vertraagt de beweging direct, de leestijd pas na herladen. | C `SceneView.tsx:32, 224-231`; `CanvasStage.tsx:378-387` | 2.2.1 (verlengen tot minstens 10x of uitzetten) | P1 |
| K13 | **Minder beweging respecteert de systeeminstelling**: elke stap meteen in de eindtoestand, dezelfde momenten één voor één. Maar de klok loopt door (O: moment 1 naar 2 na ongeveer 15 s met `reducedMotion: reduce`). Beweging en tijd zijn twee aparte behoeften; nu regelt de knop alleen de beweging. | O; C `CanvasStage.tsx:303-324` | 2.3.3 (AAA) gedekt, 2.2.1 niet | P2 |
| K14 | **Op telefoons ontbreken "Minder beweging" en tempo in de balk** (`hidden sm:inline-flex`): onder 640 px is er in de les geen knop voor minder beweging; alleen de systeeminstelling werkt. | C `SceneView.tsx:965, 977` (HEAD), O (ariaSnapshot mobiel niet gemaakt; knop niet zichtbaar in mobiele screenshots) | 2.2.2 via pauze nog gedekt | P2 |

**Voorstel (K9 tot K14), één samenhangende oplossing:**
1. In de vertelkaart naast "Verder" een zichtbare knop "Pauze" (en in het inzicht naast "Volgende stap"), met `aria-pressed`.
2. Een instelling "Automatisch verder" (aan/uit), standaard aan, onthouden per browser, bereikbaar in de balk én in de opening van elke les: "Liever zelf doorklikken? Zet automatisch verder uit."
3. Automatisch verder standaard **uit** als `prefers-reduced-motion: reduce` actief is of als de les met het toetsenbord gestart is.
4. De leesklok het tempo laten volgen zonder herladen, en een tempo 0,25x toevoegen, of de klok bij "Automatisch verder: uit" helemaal weglaten.
5. Op telefoons "Minder beweging" in het menu van de balk.

## 6. Schermlezer en alternatieve tekst

Wat een schermlezer krijgt in stap 3 van de eerste les (O, ariaSnapshot):

- Kop niveau 1 "AI zonder jargon", kop niveau 2 met de staptitel, tablist "Stappen in deze les" met tabs als "3 · Machine learning" (goed).
- Het podium: `group` met als naam de gegenereerde beschrijving "Laag 2: machine learning. Verschijnt: Machine learning. Regels leidt naar Machine learning. Machine learning wordt gelukt." met daarin de objecten als knoppen.
- Een verborgen `aria-live`-gebied met "Laag 2: machine learning. Laag 2: machine learning. Verschijnt: …" (titel dubbel).
- De vertelkaart als groep "Moment 1 van 3" met de tekst in een `aria-live="polite"`-alinea; daarnaast nog een tweede, verborgen live-gebied met dezelfde zin.
- De voorbeeldkaart als `complementary` "Voorbeeld bij deze stap" met de voorspelling als kop en knoppen.

| # | Bevinding | Bewijs | WCAG | Prio |
|---|---|---|---|---|
| K15 | **De alternatieve tekst van het podium is mechanisch en soms onjuist Nederlands.** "Machine learning wordt gelukt" komt uit de status-tint `ok` = "gelukt" (`renderer.ts:52`) achter "wordt". "Verschijnt: X. A leidt naar B." beschrijft wat er beweegt, niet wat het betekent. De betekenis staat wél in de vertelkaart, dus de les blijft te volgen; de podiumtekst voegt dan vooral ruis toe. | O; C `src/content/scenes/patterns.ts:269`, `renderer.ts:52` | 1.1.1 (geen fout, wel zwak), 1.3.1 | P2 |
| K16 | **Dubbele aankondigingen.** Drie live-gebieden kunnen tegelijk spreken bij een momentwissel: de podiumbeschrijving (`SceneView.tsx:870`), de verborgen kijkwijzerzin en de vertelkaart (beide met dezelfde tekst). De staptitel staat twee keer in de podiumbeschrijving. | O (lijst `aria-live`); C | 4.1.3 (geen fout), bruikbaarheid | P2 |
| K17 | **De momentknoppen hebben als naam de hele zin** ("Moment 2 opnieuw: Zo herkent je bank …"). Bij Tab hoort de gebruiker per knop een volledige alinea. | O | 2.4.6 | P3 |
| K18 | **Homepage-kop goed opgelost**: de wisselende woorden zijn `aria-hidden`, een `sr-only`-zin geeft de vaste kop. | O, `homeH1html` | 1.3.1 | goed |

**Voorstel K15 tot K17:** laat de auteur per stap een korte `alt` schrijven die de betekenis geeft ("Twee lagen naast elkaar: regels, en machine learning dat leert van voorbeelden."), gebruik de gegenereerde tekst alleen als terugval, en laat het podium niet zelf live aankondigen als er een vertelkaart is: de vertelkaart is de enige live-bron. Momentknoppen: naam "Moment 2 van 3 opnieuw".

### Blijven de visuele lessen bruikbaar zonder de animaties waar te nemen?

**Grotendeels ja, met één harde voorwaarde.** (I, op basis van O en C)

- Elke betekenisvolle zin van de uitleg staat als tekst in de vertelkaart, in het inzicht en in het paneel "Volledige uitleg"; aan het eind is er "Verdieping: de uitleg als tekst". Wie het beeld niet ziet, mist inhoudelijk weinig: in de doorlopen lessen staat geen informatie alleen in de animatie. Voorbeeldregels in de vertelkaart (zoals de logregels in de automatiseringsles) staan als tekst, niet als beeld.
- Controlevragen, voorspellingen en de oefeningen zijn knoppen en tekstvelden met een naam en feedback in `role="status"`.
- De harde voorwaarde is **tijd** (K9 tot K12): wie met een schermlezer leest, krijgt de tekst te zien in het tempo van de klok, niet in het eigen tempo. Zolang "automatisch verder" niet uit kan, is de les voor een schermlezergebruiker eerder een diavoorstelling dan een les.
- Tweede voorwaarde: de opening zegt "Wijs de kaart aan om stil te staan, of klik eerder op Verder". Dat is een muisinstructie; voor toetsenbord: "Zet de focus op de kaart" komt nergens voor.
- Niet getest met echte hulptechnologie (V). Advies: een sessie met twee schermlezergebruikers (NVDA en VoiceOver) op de eerste les.

## 7. Contrast en kleur

Berekend uit de tokens in `src/app/globals.css:196-237` (licht) en `:323-358` (donker), formule WCAG 2.x (C, eigen berekening).

| Voorgrond (licht) | op bg | op bg-elevated | op bg-muted | op note (vertelkaart) | op toolbar (balk) |
|---|---|---|---|---|---|
| fg #1e1b17 | 14,4 | 16,9 | 13,3 | 11,6 | 13,4 |
| fg-muted #352f28 | 11,1 | 13,0 | 10,2 | 8,9 | 10,3 |
| fg-subtle #4f473e | 7,7 | 9,0 | 7,1 | 6,2 | 7,1 |
| ok-text #2e6126 | 6,2 | 7,2 | 5,7 | 5,0 | 5,8 |
| warn-text #7a4e0e | 6,0 | 7,1 | 5,6 | 4,9 | 5,6 |
| error-text #8e2a1f | 7,1 | 8,3 | 6,5 | 5,7 | 6,6 |
| **line-strong #bfae95** (randen) | 1,8 | 2,1 | 1,7 | 1,5 | 1,7 |
| **warn #b5761c** (iconen) | 3,2 | 3,7 | 2,9 | 2,5 | 3,0 |

In donker thema zijn alle teksttokens ook ruim voldoende (laagste: fg-subtle op note 4,8:1).

| # | Bevinding | WCAG | Prio |
|---|---|---|---|
| K19 | Alle teksttokens halen 4,5:1, ook op de blauwe vertelkaart en de grijze balk. | 1.4.3 | goed |
| K20 | **Niet-tekstcontrast van randen.** `--line-strong` (1,5 tot 2,1:1) is de rand van onaangevinkte keuzerondjes in de controlevraag (`CanvasStage.tsx:1327`) en van de optieknoppen in de voorbeeldkaart. Het rondje is de enige aanduiding van "nog niet gekozen". | 1.4.11 | P2 |
| K21 | **Waarschuwingskleur** `--warn` als icoon (uitroepteken op objecten, "Let op") haalt 2,5 tot 2,9:1 op de vertelkaart en op bg-muted. | 1.4.11 | P2 |
| K22 | Status op objecten (vinkje, uitroepteken) gebruikt vorm én kleur; niet alleen kleur. | 1.4.1 | goed |

Oplossing K20 en K21: een extra token voor bedieningsranden (bijvoorbeeld de waarde van `--fg-subtle` op 40 % mengen tot minstens 3:1) en `--warn-text` in plaats van `--warn` voor iconen op lichte vlakken. Geen losse hex-waarden (projectregel): als token in `globals.css`.

## 8. Reflow, zoom, doelgrootte en mobiel

| # | Bevinding | Bewijs | WCAG | Prio |
|---|---|---|---|---|
| K23 | **Reflow 320 px: bijna overal goed.** Horizontale scroll alleen op `/courses/ai-voor-ondernemers` (9 px, de kop en de intro in de hero). | O (`reflow.mjs`) | 1.4.10 | P2 |
| K24 | **200 % op 1280x800 (640 px breed): artikel scrolt horizontaal**: het stappenschema "Van voorbeelden naar nieuwe inhoud" in `/blog/wat-is-generatieve-ai` is 707 px breed. | O | 1.4.10 | P2 |
| K25 | **Les op 320 px: het model is weg.** De voorbeeldkaart vult meer dan de helft van het scherm; boven staan alleen de stapkop en de zoomknoppen ([screenshot](img/cx-k-reflow-320-model-weg.jpg)). Technisch geen reflowfout (geen horizontale scroll), maar de kern van de les, het beeld, is niet te zien zonder de kaart in te klappen. Op 375x812 valt de vertelkaart bij het begin van een stap onder de kaart ([screenshot](img/cx-a-mobiel-vertelkaart-onder-sheet.jpg)). | O | 1.4.10 (geest), bruikbaarheid | P1 |
| K26 | **Momentknoppen te klein**: 12x6 px (actief 24x6) met 4 px tussenruimte; de afstandsuitzondering geldt niet (overlap met de buurknop). Op desktop en mobiel. "Nog eens" herhaalt alleen het huidige moment, dus het is geen gelijkwaardig alternatief. | O; C `CanvasStage.tsx:1201-1203` | 2.5.8 | P2 |
| K27 | Overige doelen voldoen: balkknoppen 32x32 px (44 px bij aanraken), keuzeknoppen minstens 44 px hoog, footerlinks 16 px hoog maar met ruime afstand. | O | 2.5.8 | goed |
| K28 | **Mobiele header over de inhoud.** De zwevende header op mobiel ligt over de stapkop van de les (titel half onder de vervaging) ([screenshot](img/cx-a-mobiel-vertelkaart-onder-sheet.jpg)). | O | 2.4.11 bij focus op elementen erachter | P2 |

Oplossing K25: op schermen smaller dan 640 px start de voorbeeldkaart ingeklapt (alleen de greep en de titel, ongeveer 64 px hoog), en het podium plus de vertelkaart vullen samen één scherm; de kaart opent op "Voorbeeld bekijken" of bij een voorspelling.

## 9. Taalniveau van interfaceteksten (B1/B2)

Steekproef uit de les, de demo en de marketing (O). Algemeen oordeel: korte zinnen, "je", weinig vakjargon in de bediening. De lesinhoud is B1 met uitgelegde vaktermen. Knelpunten zitten in bedieningswoorden die nergens uitgelegd worden.

| Tekst nu | Probleem | Voorstel |
|---|---|---|
| "Wijs de kaart aan om stil te staan" (opening) | "Aanwijzen" is onduidelijk; alleen voor muis | "Zet de muis of de focus op de kaart om te stoppen. Of druk op Pauze." |
| "Focus" (knop rechtsboven in de les) | Engels, en niet duidelijk wat er gebeurt | "Volledig scherm" of "Alleen de les" |
| "Hele model" / "Hele model tonen" | "Model" betekent in deze lessen ook taalmodel | "Hele schema" |
| "v6" (werkstukknop in de balk) | Onbegrijpelijk zonder context; de naam "Werkstuk, versie 6" is er alleen voor schermlezers | "Werkstuk" met het versienummer klein erachter |
| "?" (legendaknop) | Alleen een teken | "Legenda" (staat nu alleen op schermen vanaf 1536 px) |
| "Overslaan en meteen kijken" (voorspelling) | Begrijpelijk | behouden |
| "AI-verwijzingen", "Uitvoeren", "Bouwer, Uitvoerder" (demo-dashboard) | Vakterm en interne levelnamen zonder uitleg | "Bezoekers via AI-assistenten"; levelnamen met een tooltip "Je niveau, op basis van je XP" |
| "Explore is gratis" (artikelzijbalk) | Verboden term volgens de copyrichtlijn | "Gratis: de eerste lessen van elke cursus, zonder account." |
| "Toegepast project … Binnenkort" (prestaties) | Duidelijk en eerlijk | behouden |

## 10. Overzicht en prioriteiten

| # | Bevinding | Prio | Soort |
|---|---|---|---|
| K9 tot K12 | Les gaat vanzelf door; geen "automatisch verder uit"; tempo verlengt maximaal 2x en pas na herladen; schermlezergebruikers verliezen de tekst | **P1** | SO + T |
| K2 | Focus kwijt na "Start de les" | **P1** | T, quick win |
| K4 | Balk buiten beeld (publieke les) en achter de voorbeeldkaart (mobiel) | **P1** | SO |
| K25 | Mobiel en 320 px: model en vertelkaart niet samen in beeld | **P1** | SO |
| K1 | Tabknoppen zonder naam op /academy mobiel | P2 | QW |
| K3 | Balk vóór de vertelkaart in de tabvolgorde | P2 | T |
| K6 | Geen zichtbare focus op onboarding-keuzes | P2 | QW |
| K13, K14 | Minder beweging regelt geen tijd; ontbreekt op telefoons | P2 | QW |
| K15 tot K17 | Mechanische podiumtekst, dubbele aankondigingen, lange knopnamen | P2 | CR + T |
| K20, K21 | Niet-tekstcontrast van rondjes, randen en waarschuwingsiconen | P2 | QW (tokens) |
| K23, K24 | Horizontale scroll op cursuslanding (320) en artikel (200 %) | P2 | QW |
| K26 | Momentknoppen 12x6 px | P2 | QW |
| K28 | Mobiele header over de stapkop | P2 | QW |

## 11. Score (voorstel)

**Onderdeel 12, toegankelijkheid: 6,5 van 10.** De pagina's zijn technisch netjes (axe schoon, goede focus, skiplink, contrast, tekstalternatief voor elke stap), maar de kernervaring, de les, schiet tekort op tijd en pauzeerbaarheid (2.2.1), focusbeheer en zichtbaarheid van de bediening op kleine schermen. Met de vijf P1-punten opgelost schat ik dit op 8 (I). Validatie met hulptechnologiegebruikers is nodig voordat de site toegankelijkheid als eigenschap noemt (V).
