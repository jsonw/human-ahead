# Experience-audit (UX/CX)

Stand: 25 november 2026, branch `design/ux-ui-redesign`, uitgangspunt commit `cd26389`. Drie echte walkthroughs met Playwright (desktop 1440×900, tablet 768×1024 en 1024×768 met touch, Pixel 7 412×915), zes reizen (A eerste bezoeker, B geïnteresseerde bezoeker, C nieuwe leerling, D terugkerende leerling, E afronden, F mobiel), plus een code-inventaris. Schermafbeeldingen staan in de sessie-scratchpad (`scratchpad/ux/`). Dit document is de geprioriteerde lijst; de kolom "Status" zegt wat er in deze ronde is gedaan.

## Oordeel in vijf zinnen

1. Het product is sterk waar het visueel is: de scènelessen, de labs en de demo overtuigen in één scherm. De marketingsite vertelt het verhaal goed, maar vier keer op vier pagina's.
2. De grootste wrijving zat in het leren zelf: afronden, notities en materiaal stonden onder de vouw, de voortgang was een getal, en "Volgende stap", de les-link, de leskaart en de quiz concurreerden om dezelfde klik.
3. Op een telefoon was de cursusboom onbereikbaar en speelde de animatie buiten beeld na "Volgende stap".
4. De funnel had drie lekken: de demo had geen uitweg naar registreren, de maandprijs werd op drie manieren getoond, en ingelogde leden zagen "Start gratis".
5. Materiaal bestond grotendeels niet (5 van 37 bestanden) en werd alleen als Markdown aangeboden.

## Bevindingen, geprioriteerd

Ernst: K = kritiek (blokkeert of misleidt), H = hoog (echte wrijving in een hoofdtaak), M = middel, L = laag.

| # | Probleem | Routes | Gevolg voor de gebruiker | Ernst | Verbetering | Status |
|---|---|---|---|---|---|---|
| 1 | Materiaal "Volgt": 32 van 37 downloads bestonden niet; de 5 die er waren, alleen als .md | /app/templates, les-afronding | Belofte "templates en werkboeken" niet waargemaakt; .md onbegrijpelijk voor niet-technische lezers | K | Bronbestanden in `src/content/resources/`, bouwscript naar PDF + DOCX + MD; 32 documenten geschreven uit de lesinhoud; formaatlabels en kopieerknop voor prompts | Pijplijn en presentatie gedaan; documenten in productie (zie lesson-completion-and-resources.md) |
| 2 | Betekenisruimte-lab op telefoon: labels 5,5 px, woordknoppen 11–40 × 14–16 px | les machine-learning… #stap-3 | Onleesbaar en onbedienbaar | K | SVG in een horizontaal scrollvak met minimale breedte, zodat labels ≥ 10,5 px blijven | Gedaan |
| 3 | Afronden, notities, materiaal en "Volgende les" onder de vouw (frame 885 px, pagina 1540 px); niets wijst erop | alle scènelessen | Leerlingen vinden afronden niet; denken dat "Volgende stap" de hele les is | H | Afronding als laatste stap van de les (pil "Afronden"): podium toont wat je meeneemt, notities, materiaal, bronnen, verdieping; paneel met "Rond deze les af" en "Volgende les" | Gedaan |
| 4 | Afronden geeft geen zichtbare bevestiging als er geen nieuwe XP is | scènelessen | Twijfel of voortgang is opgeslagen | H | Altijd een statusmelding ("Les afgerond en opgeslagen"); knop in ontwerpsysteem (inkt → ok-soft) | Gedaan |
| 5 | Vier concurrerende "volgende"-knoppen: Volgende stap, les-link eronder, leskaart onderaan, quiz alleen in de boom | scène- en tekstlessen | Onduidelijk wat de les beëindigt | H | Eén handeling per toestand: Volgende stap → Rond deze les af → Volgende les / modulequiz; vorige-les-link alleen bij de afronding | Gedaan |
| 6 | Geen cursusboom op telefoon; alleen vorige/volgende onderaan het paneel | scène- en tekstlessen < lg | Geen oriëntatie, geen sprong naar een andere les | H | Knop "Lessen" (44 px) in de lesbalk opent de boom als lade | Gedaan |
| 7 | "Volgende stap" staat 1.570 px laag; na de tik speelt het podium 889 px buiten beeld | scènelessen < lg | Animatie wordt niet gezien | H | Bij een stapwissel onder lg scrolt het kader in beeld | Gedaan |
| 8 | Demo heeft geen uitweg naar registreren; enige exit "Verlaten" → /membership | /demo, /app/* | Geïnteresseerde bezoekers verlaten de demo zonder pad | H | "Zelf beginnen: start gratis" in de demobalk en de lesbalk; laatste tourstap met "Start gratis"; register herkent `from=demo` | Gedaan |
| 9 | Maandprijs op drie manieren (€ 29,08 / € 39; Teams € 249 / € 299) zonder label | /, /pricing, /courses/[slug], /register, /teams | Bezoekers denken € 29 te zien en krijgen € 39 | H | Altijd "per maand bij jaarbetaling" naast het jaarbedrag; Teams toont het echte maand- of jaarbedrag; één bron (`config/pricing.ts`) | Gedaan |
| 10 | Dropdowns openen op hover en togglen op klik: een tik op een touch-scherm ≥ 1024 px opent en sluit meteen | header, alle marketingpagina's | Tablet-landschap kan Leren/Kennis niet openen | H | Hover alleen voor een muis (pointerType), klik toggelt; hamburger onder 1280 px | Gedaan |
| 11 | Vijf pagina's herhalen dezelfde blokken (prijskaarten op 3, cursusgrid op 4, methode op 3); /membership 13.202 px hoog | /, /pricing, /membership, /academy, /courses | Geen "de" pagina; scrollmoeheid; SEO-kannibalisatie | H | /pricing = vergelijking (met Founding), /membership = wat je krijgt (verwijst naar cursussen en prijzen), /academy = zo werkt leren, / korter | Gedaan |
| 12 | /for-business en /teams overlappen 80%; "Zonder verkoopgesprek" terwijl de enige actie een formulier is | /for-business, /teams, /pricing | Twee pagina's, één beslissing; belofte klopt niet | H | /for-business → redirect naar /teams; eerlijke intro ("één gesprek van een half uur, daarna een voorstel") | Gedaan |
| 13 | Ingelogde leden zien "Start gratis" + "Naar de app" | marketing-header | Lid wordt opnieuw door de funnel gestuurd | M | Ingelogd: één knop "Ga verder met leren" | Gedaan |
| 14 | Voortgangsblok onderin de boom was alleen een getal (en een onzichtbare link) | lessen | Niet bruikbaar | M | Paneel "Je voortgang": percentage, modules met teller, huidige les, "Ga verder met leren", "Terug naar cursusoverzicht" | Gedaan |
| 15 | Geen module- en lescontext in het paneel; stappillen alleen cijfers | scènelessen | Waar ben ik in de cursus? | M | Oriëntatieregel "Module 01 · titel · les 1 van 4" boven de stap; actieve pil met titel, tooltip op de rest | Gedaan |
| 16 | 26 van 28 bedieningselementen in het leskader < 44 px op touch; voortgangsstreepjes van 3 px zijn knoppen | scènelessen mobiel | Mis-tikken | M | 44 px op aanraakschermen (pointer-coarse), streepjes inert op touch | Gedaan |
| 17 | Objecten op het podium niet met toetsenbord te bekijken; geen pointer-cursor | scènelessen | Geen gelijkwaardige toegang | M | Objecten focusbaar (role=button, naam), Enter/spatie bekijkt; cursor pointer | Gedaan |
| 18 | CTA-woorden wisselen voor dezelfde actie (Start gratis, Begin gratis, Begin vandaag, Start met Human Ahead, Krijg toegang, Kies Pro); vier identieke "Bekijk"-links naar vier plekken | overal | Gratis en betaald niet te onderscheiden | M | Gratis = "Start gratis"; betaald = "Word Ahead", "Word Ahead Pro", "Word Ahead voor deze cursus"; specifieke linkteksten | Gedaan |
| 19 | Methode in vier vocabulaires (Learn·Build·Measure·Improve / Leren·Uitvoeren·Meten·Verbeteren / Vandaag·Leren·Bouwen·Meten) | /, /academy, /membership, app | B1-lezers struikelen | M | Eén set: Leren · Bouwen · Meten · Verbeteren | Gedaan op de site; app-navigatie blijft Vandaag · Leren · Bouwen · Meten (taakgericht) |
| 20 | Register negeert context (`next`, `course`, `from=demo`) | /register | Draad uit de les is weg | M | Contextregel: "Na registratie ga je verder met: …" | Gedaan |
| 21 | Cursuspagina: "De eerstvolgende module staat open" terwijl alles dicht is (cursus 100%) | /app/courses/[slug] | Verkeerde instructie | M | Eerste module open als alles af is; tekst volgt de situatie | Gedaan |
| 22 | Watch-me-build-les zonder video toont niets | lessen met placeholder-video | Verwachting klopt niet | M | Zichtbaar vak "Schermopname volgt" met uitleg | Gedaan |
| 23 | Paneel herhaalt per stap "Je leert" en de klik-hint; "Verdieping" dubbelt stap 2, 7 en 8 | scènelessen | Paneel leest lang, inzicht is 50 woorden | L | "Je leert" alleen op stap 1 en de samenvatting; hint op de eerste twee stappen; verwijzing "De uitleg als tekst" bij de afronding | Gedaan |
| 24 | "REDUCED MOTION" Engels, zonder zichtbare toestand | podium | Onduidelijk | L | "Minder beweging aan/uit" | Gedaan |
| 25 | Hero-kop dubbel in de DOM door de woord-voor-woord-animatie | /, /membership | Schermlezer hoort de zin twee keer | L | sr-only tekst + aria-hidden op de animatie | Gedaan |
| 26 | Voorproef-les: "Bekijk membership" afgeknipt in het paneel | /courses/[slug]/preview/[les] | Secundaire CTA onleesbaar | M | Knoppen gestapeld in het paneel | Gedaan |
| 27 | Prijzenpagina: prijzen pas onder de vouw | /pricing | Eerste scherm zonder prijs | L | Strakkere kop | Gedaan |
| 28 | Rondleiding en cookiebanner over elkaar bij de eerste /app | /demo → /app | Twee dialogen tegelijk | L | De rondleiding wacht tot de cookiekeuze is gemaakt (luistert naar `ha:consent:changed`); in de browser nagelopen | Gedaan |
| 29 | Zoomen knipt labels af; geen sleephint | podium | Oogt kapot | L | Zolang je ingezoomd bent: pil "Sleep om te verschuiven" en een knop "Passend maken (0)" bij de zoomknoppen; uitgezoomd verdwijnen ze. Afknippen aan de rand bij inzoomen blijft (zo werkt inzoomen) | Gedaan |
| 30 | 107 van 172 lessen zonder scène; 34 puur tekst, 72 met alleen een generiek diagram | leren | Niet visual-first | H | Standaard op vier representatieve lessen, daarna cursusgewijs (zie visual-first-transformation-matrix.md) | In uitvoering |

## Wat goed werkt (niet aanraken)

- De eerste gratis les als voorproef: acht stappen, bediening, afronding met "Maak een gratis account" en behoud van context in de URL.
- Het dashboard "Vandaag" voor een terugkerende leerling: groet, cursus, voortgang, "Ga verder" naar precies de juiste les.
- De modulequiz: directe feedback, score, één knop terug.
- De labs op desktop: tokens, volgend woord met temperatuur, aandacht.
- Geen horizontale overflow op enige route, op geen enkel formaat.

## Acceptatiecriteria per cluster

- **Afronden**: de laatste pil heet "Afronden"; "Rond deze les af" staat in het paneel; na klikken verschijnt een bevestiging; de boom toont het vinkje; "Volgende les" is de enige primaire knop daarna.
- **Oriëntatie**: op elke stap zijn module, les n van m en stap n van m zichtbaar; "Je voortgang" opent een paneel met modules en de volgende handeling; op een telefoon opent "Lessen" de boom.
- **Funnel**: een ingelogd lid ziet nergens "Start gratis"; elke prijs draagt zijn periode; de demo heeft op elk scherm een knop naar registreren; /for-business bestaat niet meer als pagina.
- **Mobiel**: alle knoppen in het leskader ≥ 44 px op touch; labels op het podium ≥ 13 px effectief; na "Volgende stap" staat het podium in beeld.
- **Toegankelijkheid**: objecten op het podium zijn met Tab bereikbaar en met Enter te bekijken; axe meldt geen serious/critical op de les- en labpagina's.
