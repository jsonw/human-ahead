# Marketingsite en conversiefunnel

Stand: 25 november 2026. Uitgangspunt: de site is inhoudelijk sterk; het probleem was herhaling en een paar lekken in de reis Ontdekken → Begrijpen → Demo → Registreren/abonneren → Leren. Geen herontwerp; wel een strakkere informatiearchitectuur en één CTA-taal.

## De reis in vijf stappen, met één hoofdactie per context

| Stap | Pagina | Hoofdactie | Tweede actie |
|---|---|---|---|
| Ontdekken | / | Probeer een interactieve les (gratis voorproef, zonder account) | Start gratis |
| Begrijpen | /academy (zo werkt leren), /courses (wat er is), /membership (wat je krijgt) | Start gratis | Bekijk de cursussen / Vergelijk de abonnementen |
| Ervaren | /demo (als lid Sam), /courses/[slug]/preview/[les] | Zelf beginnen: start gratis | Demo verlaten |
| Kiezen | /pricing | Word Ahead / Word Ahead Pro / Bekijk Teams | Start gratis (Explore) |
| Starten | /register (met context), /app | Account aanmaken → Ga verder met leren | Inloggen |

CTA-woorden: gratis is altijd **Start gratis**; betaald is **Word Ahead**, **Word Ahead Pro**, **Word Ahead voor deze cursus**; teams is **Bekijk Teams** (één gesprek, daarna voorstel). Geen "Begin vandaag", "Begin gratis", "Start met Human Ahead", "Krijg toegang" of "Kies Pro" meer.

## Informatiearchitectuur: wat waar staat

| Route | Eén doel | Wat eraf ging | Verwijst naar |
|---|---|---|---|
| / | Overtuigen in één scherm: belofte, lopende scène, methode, negen cursussen, voor wie, AI Visibility, prijsoverzicht | "Negen dingen die in je bedrijf blijven staan" (stond ook op /membership) | /courses, /academy, /pricing |
| /academy | Zo werkt leren: routes, lesopbouw, niveaus | derde cursusgrid | /courses |
| /courses | De catalogus met filters en routes | – | cursuspagina's |
| /membership | Wat je krijgt als lid: resultaten, methode, hands-on, AI Visibility, playbooks, voor wie, vergelijking, FAQ | cursusgrid en prijskaarten (stonden al op /courses en /pricing) | /courses, /pricing |
| /pricing | De enige vergelijking: vier kaarten, Founding Members, eerlijk over de prijs, FAQ | – | /teams, /demo |
| /teams | Voor bedrijven: plan, zetels, formulier, FAQ | /for-business (80% dezelfde pagina) is een permanente redirect | – |
| /register | Account, met de context waar je vandaan komt (les, cursus, demo) | – | /login |

Navigatie: **Leren** (Cursussen, Zo werkt leren, Learning paths, Probeer een gratis les) · **Membership** · **Kennis** (Guides, Blog, Playbooks, Tools, Begrippen) · **Voor bedrijven** (/teams) · **Prijzen**. "Groeien" verdween: het mengde een productfunctie, twee cursussen en playbooks. Het betaalde product heeft nu een eigen ingang.

## Prijzen: één bron, altijd met periode

`src/config/pricing.ts` is de enige bron. Elke prijs draagt zijn periode: "€ 349 / jaar · € 29,08 per maand bij jaarbetaling", of bij de maandelijkse schakelaar "€ 39 / maand · of € 349 per jaar". Teams toont het echte maand- of jaarbedrag ("€ 299 / maand" of "€ 2.990 / jaar · € 249,17 per maand bij jaarbetaling"), niet een ongelabeld afgeleid getal. De Founding-aanbieding staat op /pricing (#founding); de homepage verwijst ernaar.

## Demo als onderdeel van de funnel

De demo (lid Sam de Vries) was een doodlopende straat. Nu: de demobalk heeft "Zelf beginnen: start gratis", de lesbalk in de demo toont "Start gratis", de laatste stap van de rondleiding biedt "Start gratis" naast "Verder kijken", en /register herkent `from=demo` ("Je komt uit de demo. Met een eigen account bewaar je je voortgang…").

## Bestaande leden

De marketing-header toont een ingelogd lid één knop: "Ga verder met leren" → /app. Geen "Start gratis", geen "Inloggen".

## Niet gedaan (bewust)

- Geen samenvoeging van /guides en /blog: andere soorten stukken, beide SEO-waarde; alleen de ene flagship-gids staat op beide, dat is een keuze.
- Geen verwijdering van /stories, /about, /redactie: één doel per pagina, geen overlap met de funnel.
- Teams online afrekenen: de checkout kent alleen Ahead en Ahead Pro; de belofte "zonder verkoopgesprek" is daarom weggehaald in plaats van een nepknop toe te voegen.

## Controle

- Elke CTA in de inventaris (zie experience-audit.md) wijst naar één plek en zegt wat er gebeurt.
- `tests/e2e/public.spec.ts` en `responsive.spec.ts` dekken de routes; /for-business is uit de responsive-lijst (redirect).
