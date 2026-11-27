# Voorbeeldkaarten bij elke stap (27 november 2026)

In de canvasweergave staat naast het model een kaart met **één concreet voorbeeld bij de stap**. Tot nu toe bestond die kaart alleen als handgebouwde interactieve kaart (`exhibit`) in drie lessen. Sinds deze ronde is er een datavorm: `example` op een scènestap. Een stap met een `exhibit` houdt die; elke andere stap krijgt een `example`.

## Waarom

- **Concreet naast abstract** (Mayer, ruimtelijke nabijheid): het model laat zien hoe iets werkt; de kaart laat zien hoe het eruitziet in een klein bedrijf. Een gesprek, een document, een vergelijking.
- **Elke les hetzelfde ritme**: een leerling die in de ene les een voorbeeld naast het model ziet, verwacht dat in de volgende ook.

## Vormen

| `kind` | Wanneer | Velden |
|---|---|---|
| `chat` | een gesprek met AI, een klant of een collega | `messages[]`: `who`, `role` (`user`, `ai`, `customer`, `team`, `system`), `text`, optioneel `mark` (`ok`, `warn`, `error`) en `note` |
| `compare` | zwak tegen sterk, voor en na, twee opties | `a` en `b`: `label`, `lines[]`, `tone` (`weak`, `strong`, `neutral`) |
| `doc` | een prompt, instructie, mail, offerte, pagina | `name` (soort of bestandsnaam), `lines[]`, `highlight[]` (regelnummers vanaf 0), `note` |
| `list` | stappen, criteria, een checklist | `items[]`: `text`, optioneel `state` en `note`; `numbered` voor een volgorde |
| `table` | iets per situatie, rol of kanaal naast elkaar | `head[]` (2 tot 4), `rows[][]` (elke rij even lang als de kop; de eerste kolom is de rijkop) |
| `note` | alleen als niets anders past | `text` |

Altijd: `title` (concreet, max. ±70 tekens), optioneel `at` (object-id waar de kaart met een lijntje aan hangt) en `takeaway` (één zin: wat je aan het voorbeeld ziet; de kaart zet er "Zie je het?" voor).

## Schrijfregels

1. **Eén voorbeeld per stap**, over precies wat de stap uitlegt. Geen samenvatting van de uitleg: de kaart laat het zien, het paneel legt het uit.
2. **Gebruik het voorbeeldbedrijf van de les** (uit `sub`-labels, callouts en de tekst). Geen nieuwe bedrijven als de les er al een heeft; namen zijn verzonnen.
3. **Geen verzonnen statistieken** (percentages, "x% meer omzet", onderzoeksuitkomsten). Bedragen en tijden alleen als ze in de les staan of als plausibele, kleine voorbeeldwaarden (een offerte van € 4.850, "binnen 48 uur").
4. **Geen echte merken die iets claimen**. Een tool noemen mag als de les dat ook doet.
5. **Gewone taal, je-vorm, korte zinnen.** Geen gedachtestreepjes (—). Geen jargon dat de les nog niet heeft uitgelegd.
6. **Kort**: een regel is hooguit ±140 tekens; een gesprek hooguit 4 berichten; een lijst hooguit 6 items; een tabel hooguit 6 rijen.
7. **Controle-stap** (`badge: "check"`): het voorbeeld toont het geval dat beoordeeld wordt (de mail, de zin, de pagina), níet het antwoord. Geen `takeaway` die het antwoord verraadt.
8. **Samenvatting** (`badge: "samenvatting"`): géén voorbeeld schrijven. De speler toont daar zelf "De les in één oogopslag" (de stappen van de les).
9. **`at`** wijst naar een object dat in die stap in beeld is (verschenen in deze of een eerdere stap). Bij twijfel: weglaten.
10. **Objecten** krijgen een `about`: één zin over wat het object in deze les is (de objectinspector toont die). Concreet, niet de `sub` herhalen.

## Voorbeeld (uit *Positionering en kanaal*)

```ts
example: {
  kind: "compare",
  title: "Welke zin doorstaat de concurrententest?",
  at: "concurrent",
  a: { label: "Kan iedereen zeggen", tone: "weak", lines: ["Kwaliteit en persoonlijke aandacht", "Vakmanschap sinds 1998"] },
  b: { label: "Kan alleen wie het doet", tone: "strong", lines: ["Binnen 48 uur langs, offerte dezelfde dag"] },
  takeaway: "Kan de concurrent de zin overnemen zonder te liegen? Dan is het geen positionering.",
},
```

## Afgeleid, zonder eigen voorbeeld

- Samenvattingsstap: "De les in één oogopslag" (de stappen, genummerd).
- Stap met een callout maar zonder voorbeeld: de callout als notitiekaart; het paneel herhaalt hem dan niet.

## Controle

`tests/unit/scene-examples.test.ts` controleert per bronbestand dat elke stap (behalve samenvatting en stappen met een `exhibit`) een `example` heeft, elk object een `about`, en dat de teksten binnen de lengtes blijven. Draai één bestand met `npx vitest run tests/unit/scene-examples.test.ts -t "lessons/ai-marketing"` (let op: "ai-marketing" zonder `lessons/` matcht ook het lesbestand).

## Telefoon

Op een telefoon is de kaart een onderblad (ingeklapt, half, vol). Omdat nu elke stap een kaart heeft, begint een stap met een keuze ingeklapt (de knoppen in het paneel blijven bereikbaar), en krijgt het paneel onderin evenveel ruimte als het blad hoog is, zodat er niets achter vastzit.

## Stand na de uitrol (27 november 2026)

1261 scènestappen: 1068 met een voorbeeld als data, de rest met een eigen kaart (`exhibit`) of de afgeleide route op de samenvattingsstap. Vormen: document 307, tabel 282, vergelijking 194, lijst 154, gesprek 131. Elk object heeft een `about`. Geschreven door parallelle helpers per bronbestand, met alleen toevoegingen (gecontroleerd: geen bestaande tekst verdwenen).
