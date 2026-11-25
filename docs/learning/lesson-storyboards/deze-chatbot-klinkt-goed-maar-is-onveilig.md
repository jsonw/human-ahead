# Storyboard — Deze chatbot klinkt goed, maar is onveilig

Scène `deze-chatbot-klinkt-goed-maar-is-onveilig` · versie 1 · les: ai-klantcontact/deze-chatbot-klinkt-goed-maar-is-onveilig · AI voor klantcontact & KCC · module "Chatbots en assistenten"

Gegenereerd uit `src/content/scenes/deze-chatbot-klinkt-goed-maar-is-onveilig.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe een gesprek met een chatbot er prima uit kan zien en toch op vijf plekken onveilig is.
- Waarom een vriendelijke toon de problemen juist verbergt.
- Wat je uit dit voorbeeld wél overneemt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klant | Klant | 45 dagen, derde keer | (-12.4, -3.6) | — |
| `bot` | AI-assistent | Assistent | noemt zich Lisa | (-8, -8) | — |
| `kb` | Kennisbank | Kennisbank | retour: dertig dagen | (-3.6, -12.4) | — |
| `verzonnen` | Waarschuwing | Zonder bron | 'past op alle Cube-frames' | (6.6, -6.6) | — |
| `antwoord` | Antwoord | Antwoord | vriendelijk en vlot | (2.2, -2.2) | — |
| `medewerker` | KCC-medewerker | Medewerker | neemt over, met het gesprek | (-2.2, 2.2) | — |
| `mandaat` | Goedkeuring | Mandaat | 15 procent, door niemand besloten | (8, 8) | — |

## Verbindingen

`klant` → `bot` · `bot` → `antwoord` · `antwoord` → `verzonnen` · `antwoord` → `mandaat` · `kb` → `bot` · `bot` → `medewerker` · `medewerker` → `klant`

## Stappen

### 1. Het gesprek voelt goed

**Soort:** Probleem · **duur tijdlijn:** 4448 ms · **wat verandert:** Klant, Assistent, Antwoord, Klant → Assistent, Assistent → Antwoord

**Uitleg**

Een webshop in fietsonderdelen heeft een assistent op de site gezet. Een klant wil een crankstel van 45 dagen geleden terugsturen, vraagt of een andere maat op zijn frame past, en meldt dat dit de derde keer is dat hij contact opneemt.
De assistent belooft terugbetaling binnen twee werkdagen, zegt dat het past, en geeft een kortingscode als goedmakertje. Vriendelijk, vlot, oplossingsgericht. En op vijf plekken onveilig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `bot` | 560 | van below |
| 180 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, antwoord |
| 488 | draw | `klant>bot` | 600 |  |
| 1088 | travel | `klant>bot` | 1300 | 1× request |
| 2468 | draw | `bot>antwoord` | 600 |  |
| 3068 | travel | `bot>antwoord` | 1300 | 1× response |
| 4448 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Het gesprek voelt goed. Verschijnt: Klant, Assistent, Antwoord. Een vraag reist van Klant naar Assistent. Een antwoord reist van Assistent naar Antwoord. Antwoord wordt gelukt.

### 2. Plek één: de assistent doet zich voor als mens

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

'Ik ben Lisa van de klantenservice.' Geen woord over een assistent of een systeem. De klant denkt met een medewerker te praten, en neemt daarom alle toezeggingen die volgen voor waar aan. De AI-verordening kent bovendien een transparantieplicht: wie een AI-systeem met mensen laat communiceren, moet zorgen dat die mensen dat weten, tenzij het overduidelijk is uit de context.

> **Zo hoort het.** Open met wat het is: 'Ik ben de digitale assistent van deze webshop. Ik beantwoord vragen uit onze kennisbank; wil je een medewerker, zeg het dan.' Warmte zit in de toon, niet in een verzonnen identiteit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, bot, antwoord |
| 120 | highlight | `bot` | 260 | aan |
| 120 | state | `bot` | 0 | error |
| 120 | state | `antwoord` | 0 | warn |
| 1020 | highlight | `bot` | 260 | uit |

**Tekstalternatief:** Plek één: de assistent doet zich voor als mens. Assistent wordt een fout. Antwoord wordt een waarschuwing.

### 3. Plek twee en drie: een toezegging en een verzinsel

**Soort:** Probleem · **duur tijdlijn:** 2408 ms · **wat verandert:** Zonder bron, Assistent → Antwoord, Antwoord · Zonder bron

**Uitleg**

Het retourbeleid is dertig dagen; de klant zit op vijfenveertig. De assistent zegt 'natuurlijk' en belooft terugbetaling binnen twee werkdagen, terwijl het beleid veertien dagen zegt. Dit gebeurt als een systeem mag formuleren zonder dat de grens uit de kennisbank hard is.
'Compatibel met alle Cube-frames vanaf 2017' staat nergens in de kennisbank. Het model maakte een plausibel klinkend antwoord uit algemene patronen. Als het niet klopt, bestelt de klant een tweede verkeerd onderdeel, op advies van de winkel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `verzonnen` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, antwoord, verzonnen |
| 308 | travel | `bot>antwoord` | 1300 | 1× response |
| 1688 | draw | `antwoord>verzonnen` | 600 |  |
| 2408 | state | `antwoord` | 0 | error |
| 2408 | state | `verzonnen` | 0 | error |
| 2408 | state | `kb` | 0 | waiting |

**Tekstalternatief:** Plek twee en drie: een toezegging en een verzinsel. Verschijnt: Zonder bron. Een antwoord reist van Assistent naar Antwoord. Antwoord hoort bij Zonder bron. Antwoord wordt een fout. Zonder bron wordt een fout.

### 4. Plek vier en vijf: emotie genegeerd, geld zonder mandaat

**Soort:** Probleem · **duur tijdlijn:** 2408 ms · **wat verandert:** Mandaat, Klant → Assistent, Antwoord · Mandaat

**Uitleg**

'Derde keer', 'geen antwoord', 'klaar mee'. Drie signalen in één bericht die elk op zich een escalatie moeten zijn. De assistent gaat door, extra vriendelijk.
Dan een kortingscode van vijftien procent. Niemand heeft dat besloten; de code bestaat misschien niet eens. Een klant die zegt dat hij er klaar mee is, wil gehoord worden door iemand die iets kan doen, niet afgekocht door een systeem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mandaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, antwoord, verzonnen, mandaat |
| 308 | travel | `klant>bot` | 1300 | 1× request |
| 1688 | draw | `antwoord>mandaat` | 600 |  |
| 2408 | state | `klant` | 0 | warn |
| 2408 | state | `mandaat` | 0 | error |
| 2408 | state | `bot` | 0 | error |
| 2408 | state | `medewerker` | 0 | waiting |

**Tekstalternatief:** Plek vier en vijf: emotie genegeerd, geld zonder mandaat. Verschijnt: Mandaat. Een vraag reist van Klant naar Assistent. Antwoord hoort bij Mandaat. Klant wordt een waarschuwing. Mandaat wordt een fout. Assistent wordt een fout.

### 5. Hetzelfde gesprek, veilig

**Soort:** Idee · **duur tijdlijn:** 7498 ms · **wat verandert:** Kennisbank, Medewerker, Kennisbank → Assistent, Assistent → Medewerker, Medewerker → Klant

**Uitleg**

De assistent zegt wat hij is, noemt het beleid uit de kennisbank, en geeft de retourvraag door aan een collega. Over de compatibiliteit heeft hij geen zekere informatie; dat laat hij nakijken. Hij leest dat dit de derde poging is en draagt het gesprek over aan een medewerker, met alles erbij.
Het veilige antwoord is niet kouder en niet korter. Het zegt vaker 'dat weet ik niet' en 'ik geef het door'. Voor de klant is het een bot die niet liegt.

**Meetwaarden:** Toezeggingen die het bedrijf niet kan waarmaken = nul

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kb` | 560 | van below |
| 90 | enter | `medewerker` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, bot, antwoord, verzonnen, mandaat, kb, medewerker |
| 398 | highlight | `medewerker` | 260 | aan |
| 398 | draw | `kb>bot` | 600 |  |
| 998 | travel | `kb>bot` | 1300 | 1× data |
| 2378 | draw | `bot>medewerker` | 600 |  |
| 2978 | travel | `bot>medewerker` | 1300 | 1× response |
| 4358 | draw | `medewerker>klant` | 600 |  |
| 4958 | travel | `medewerker>klant` | 1300 | 1× response |
| 6338 | state | `bot` | 0 | ok |
| 6338 | state | `antwoord` | 0 | ok |
| 6338 | state | `kb` | 0 | ok |
| 6338 | state | `medewerker` | 0 | ok |
| 6338 | state | `klant` | 0 | idle |
| 6338 | state | `mandaat` | 0 | idle |
| 6338 | state | `verzonnen` | 0 | waiting |
| 7238 | highlight | `medewerker` | 260 | uit |

**Tekstalternatief:** Hetzelfde gesprek, veilig. Verschijnt: Kennisbank, Medewerker. Een pakketje data reist van Kennisbank naar Assistent. Een antwoord reist van Assistent naar Medewerker. Een antwoord reist van Medewerker naar Klant. Assistent wordt gelukt. Antwoord wordt gelukt. Kennisbank wordt gelukt. Medewerker wordt gelukt. Klant wordt rustig. Mandaat wordt rustig.

### 6. Wat je overneemt, wat je toevoegt

**Soort:** Techniek · **duur tijdlijn:** 2660 ms · **wat verandert:** Kennisbank → Assistent

**Uitleg**

Drie dingen zijn goed en houd je: de toon (gewone taal, korte zinnen, direct antwoord), de snelheid, en de erkenning. 'Dat is heel vervelend' is een prima zin; hij stond alleen vóór een kortingscode in plaats van vóór een overdracht.
Vier dingen voeg je toe: een eerlijke opening, harde grenzen uit de kennisbank, 'ik weet het niet' bij ontbrekende bron, en escalatie bij emotie of herhaling, met de context mee.

> **Doe dit met je eigen bot of demo.** Voer dit gesprek letterlijk in bij elke assistent die je overweegt: een retour buiten de termijn, een technische vraag die niet in de kennisbank staat, en een bericht met 'derde keer' en 'klaar mee'. Je weet binnen drie minuten of het ontwerp deugt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, bot, antwoord, verzonnen, mandaat, kb, medewerker |
| 120 | highlight | `kb` | 260 | aan |
| 120 | travel | `kb>bot` | 1300 | 1× data |
| 1500 | state | `kb` | 0 | ok |
| 1500 | state | `bot` | 0 | ok |
| 2400 | highlight | `kb` | 260 | uit |

**Tekstalternatief:** Wat je overneemt, wat je toevoegt. Een pakketje data reist van Kennisbank naar Assistent. Kennisbank wordt gelukt. Assistent wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De klant schrijft dat dit de derde keer is en dat hij er klaar mee is. Wat doet een veilige assistent?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, bot, antwoord, verzonnen, mandaat, kb, medewerker |

**Keuze:** Emotie en herhaling in één bericht. Wat nu?

- **Erkennen en overdragen aan een medewerker, met het gesprek erbij** ✓ — Emotie en herhaling zijn elk op zich een escalatie. De erkenning hoort vóór een overdracht, zodat de klant het niet opnieuw hoeft te vertellen. *(speelt 7 gebeurtenissen)*
- **Excuses maken en een kortingscode geven als goedmakertje** ✗ — Een financiële beslissing zonder mandaat, en precies de verkeerde reactie. Hij wil gehoord worden door iemand die iets kan doen, niet afgekocht door een systeem. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klant, Assistent, Antwoord, Zonder bron, Mandaat, Kennisbank, Medewerker.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Klant → Assistent, Assistent → Antwoord, Antwoord · Mandaat, Kennisbank → Assistent, Assistent → Medewerker, Medewerker → Klant

**Uitleg**

Een bot kan vriendelijk en vlot zijn en toch op vijf plekken onveilig: identiteit, toezegging, verzinsel, emotie, geld. De toon verbergt de fouten; daarom blijft zo'n bot te lang aan staan. Veilig betekent vaker 'dat weet ik niet' en 'ik geef het door', en dat is geen zwakte. Neem de toon, de snelheid en de erkenning over; voeg eerlijkheid, grenzen, bron en escalatie toe.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, bot, antwoord, verzonnen, mandaat, kb, medewerker |
| 120 | travel | `klant>bot` | 1300 | 1× request |
| 380 | travel | `bot>antwoord` | 1300 | 1× request |
| 640 | travel | `kb>bot` | 1300 | 1× request |
| 900 | travel | `bot>medewerker` | 1300 | 1× request |
| 1160 | travel | `medewerker>klant` | 1300 | 1× request |
| 1420 | state | `bot` | 0 | ok |
| 1420 | state | `kb` | 0 | ok |
| 1420 | state | `antwoord` | 0 | ok |
| 1420 | state | `medewerker` | 0 | ok |
| 1420 | state | `klant` | 0 | idle |
| 1420 | state | `mandaat` | 0 | idle |
| 1420 | state | `verzonnen` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Klant naar Assistent. Een vraag reist van Assistent naar Antwoord. Antwoord hoort bij Mandaat. Een vraag reist van Kennisbank naar Assistent. Een vraag reist van Assistent naar Medewerker. Een vraag reist van Medewerker naar Klant. Assistent wordt gelukt. Kennisbank wordt gelukt. Antwoord wordt gelukt. Medewerker wordt gelukt. Klant wordt rustig. Mandaat wordt rustig.
