# Validatie van de experience-ronde

Stand: 25 november 2026 (tweede ronde, na "maak de open punten af"), gecontroleerd op een productiebuild met Next.js 16.4.6 (`next build`, `next start -p 3211`) en in de browser. Dit document toetst het resultaat aan de twintig criteria uit de brief, noemt hoe elk criterium is gecontroleerd, en wat nog openstaat. Implementatie afronden is geen bewijs; daarom staat bij elk punt de controle.

## Testresultaten

| Controle | Resultaat |
|---|---|
| TypeScript (`tsc --noEmit`) | 0 fouten |
| ESLint (src, scripts, tests, 0 waarschuwingen) | schoon |
| Vitest 5 | 66 van 66 (nieuw: geen label bij een buurman, elke scène past op het laptoppodium, materiaalparser) |
| Contentvalidatie | 0 fouten, 0 waarschuwingen · 9 cursussen, 172 lessen |
| Scène-layout (`scene-layout-check.ts`, nu inclusief verschoven labels) | 0 in 170 scènes |
| Playwright e2e, desktop + tablet + mobiel | 72 geslaagd, 8 overgeslagen (bewust per apparaat), 0 mislukt |
| Playwright visueel (30 basisbeelden) | 30 van 30 |
| `npm audit` | 0 kwetsbaarheden (Next.js 16.4.6, Zod 4.6.7, Vitest 5.1.2) |
| Interne links op 22 publieke pagina's | 0 kapot (vorige ronde) |

De test "demo cannot reach admin and can be left" faalde eerder alleen over gewoon http op een lokale productiebuild; in deze ronde slaagde hij. Hij blijft gevoelig voor dat verschil.

## De twintig criteria

| # | Criterium | Stand | Hoe gecontroleerd |
|---:|---|---|---|
| 1 | Bezoekers begrijpen Human Ahead snel en komen via een heldere reis binnen | Gehaald | Reis A–C doorlopen; één CTA-taal ("Start gratis", "Word Ahead", "Bekijk Teams"); demo leidt naar registratie met context; e2e "interactive lesson is playable … leads to registration" |
| 2 | Geen onnodige duplicatie of frictie in de marketing-IA | Gehaald | /for-business is een redirect naar /teams; dubbele cursusgrids en prijskaarten weg; footer zonder dubbele link; zie `conversion-funnel-optimization.md` |
| 3 | Leerlingen weten altijd waar ze zijn | Gehaald | Oriëntatieregel module · les, actieve pil met titel, boom als lade op mobiel; e2e "sidebar collapses modules and pins progress" |
| 4 | De boom toont de juiste niveaus | Gehaald | Route → cursus → module → les → stap; zie `navigation-and-orientation.md` |
| 5 | Voortgang is betekenisvol en bruikbaar | Gehaald | Paneel "Je voortgang" met modules en "Ga verder met leren"; de voortgangsbalk stond verborgen in een gesloten uitklapper en staat nu altijd zichtbaar |
| 6 | Elke les heeft een bewuste visuele leerervaring | Gehaald | 170 lessen met een eigen scène, 2 met labs; per lessoort het patroon dat bij het leerdoel past; zie `docs/learning/visual-first-transformation-matrix.md` |
| 7 | Kernbegrippen visueel uitgelegd, niet als lange tekst | Gehaald | In elke les draagt de scène of het lab de uitleg; de tekst staat als Verdieping bij de afronding |
| 8 | Het paneel rechts benadrukt inzicht | Gehaald | Paneel per stap: inzicht, meetwaarden, callout, keuze; "Je leert" alleen op stap 1 en de samenvatting |
| 9 | Verbindingen en animaties hebben duidelijke betekenis | Gehaald | Vier soorten verbindingen met legenda; 86 van 358 verbindingen bewust geen stroom; geen pakketje over richting of "hoort bij" (afgedwongen in bouwer en tijdlijn, unit-test); zie `motion-semantics.md` |
| 10 | Belangrijke labels blijven leesbaar | Gehaald | Geen label staat in welke stap dan ook dichter bij een ander object dan bij het eigen object (was 633×, nu 0); elke stap past op een laptoppodium (op twee handgeschreven scènes na, die vanaf 1440 px passen); bij inzoomen een sleephint en "Passend maken" |
| 11 | Objecten en verbindingen hebben passende ruimte | Gehaald | `scene-layout-check`: 0 in 69 scènes; unit-test op overlap |
| 12 | Inhoud is juist, samenhangend en bruikbaar | Gehaald, met open punten | 64 claims getoetst met bronnen; 19 zinnen in 15 lessen gecorrigeerd; woordenlijst en bronnotities cursus 9 bijgewerkt; zie `docs/learning/content-quality-audit.md` |
| 13 | Jargon wordt geïntroduceerd en uitgelegd | Gehaald voor de getoetste lessen | Scènes introduceren begrippen één voor één; labs voor tokens, kansen, aandacht en patroon tegenover feit |
| 14 | Afronden gebeurt in een samenhangende laatste stap | Gehaald | Pil "Afronden" als laatste stap; e2e "complete, bookmark and note" en finale in de browser nagelopen |
| 15 | Notities, bronnen en downloads zijn helder gepresenteerd | Gehaald | Afrondingsstap toont notities, materiaal met formaat per bestand, bronnen met datum |
| 16 | Materiaal in geschikte formaten | Gehaald | 37 materialen als PDF, DOCX en kopieerbare tekst, en elk ook te lezen en af te vinken in de app; checklists openen standaard in de app |
| 17 | Labels en CTA's zeggen wat er gebeurt | Gehaald | CTA-inventaris in `experience-audit.md`; knoppen met formaat ("Download PDF", "Kopieer prompts") |
| 18 | Het visuele systeem blijft consistent | Gehaald | Alleen tokens, geen losse hex-waarden; één motion-tokenset voor CSS, engine en labs; visuele basisbeelden |
| 19 | Bestaande functionaliteit en data blijven intact | Gehaald | Geen databasewijzigingen; afronden, bladwijzers, notities, quiz, demo en betaalde toegang getest; /for-business blijft bereikbaar via redirect |
| 20 | Werkt betrouwbaar op ondersteunde apparaten | Gehaald | e2e op desktop, tablet en mobiel; geen horizontale overflow op 375, 768 en 1280 px; aanraakdoelen 44 px op aanraakschermen |

## Wat deze ronde in de browser nog vond en herstelde

- De voortgangsbalk in de boom was onzichtbaar tot je het paneel opende.
- De compacte bladwijzerknop op de afrondingsstap had geen toegankelijke naam.
- Een podium met aanklikbare objecten had `role="img"`, waardoor knoppen in een afbeelding zaten (axe: nested-interactive).
- Over richting- en "hoort bij"-verbindingen reisden toch pakketjes.
- De rondleiding en de cookiebanner verschenen tegelijk.
- ⌘K vond geen staptitels; een treffer in de open les sprong niet naar de stap.
- Leerroutelinks op de publieke cursuspagina wezen naar een niet-bestaande `/paths/…` (404, ook al vóór deze ronde).
- Het PatternOrFact-lab toonde bij temperatuur 0 alleen 100/0/0, waardoor je niet zag dat het juiste antwoord wél een kans had.

## Tweede ronde: wat er nog bij kwam

- 101 nieuwe scènes, geschreven door acht parallelle schrijvers, elk zelf in de browser nagelopen; daarna centraal gecontroleerd en gekoppeld.
- De scènebouwer kiest zelf een opstelling waarin niets botst, elk label bij zijn object staat en alles op het podium past; animaties blijven in tempo (mediaan 2,2 s per stap).
- Samenvattingen laten geen pakketjes meer lopen over afgewezen routes.
- Materiaal lezen en afvinken in de app (`/app/templates/<naam>`), met bewaarde vinkjes.
- Inhoudelijke keuzes uit de contentaudit verwerkt (transparantieplicht, AI-geletterdheid na de AI-omnibus, hoog-risicodata, bewaartermijnen, Supabase-sleutels); geen les belooft nog een opname die er niet is.
- Beveiligingsupdates: Next.js 16.4.6 (kritiek lek in 16.3.8), Zod 4.6.7, Vitest 5.1.2.
- Labs renderen alleen in de browser; met Next.js 16.4 bleef anders een gestreamd segment als verborgen kopie in de lestekst staan.
- Het ⌘K-menu laadt de scènes pas als het opengaat, in plaats van op elke pagina.

## Nog open

- Schermopnames voor de dertien bouwlessen; de lessen zeggen dat de opname volgt.
- `stemprofiel-bouwen` en `rag-ophalen-context-antwoorden` (twaalf objecten) passen pas vanaf 1440 px; op een laptop valt aan de randen een paar procent weg.
- Op een telefoon is het podium een uitsnede die je versleept; de legenda ligt over de onderrand van het podium.
