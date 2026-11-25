# Navigatie en oriëntatie in het leren

Stand: 25 november 2026. De hiërarchie is Route → Cursus → Module → Les → Stap. Elk niveau heeft één plek in de interface; niets staat twee keer.

## Waar elk niveau zichtbaar is

| Niveau | Waar | Hoe |
|---|---|---|
| Route (learning path) | /app/learn en de cursuspagina | routes als kaarten; een cursus noemt zijn route in de kop |
| Cursus | lesbalk (kruimelpad "Cursus / Les"), boomkop, voortgangspaneel | titel + "21 lessen" |
| Module | boom (genummerde mappen met teller 3/4), paneel-oriëntatieregel "Module 01 · Goede instructies geven · les 1 van 4" | alleen de huidige module staat open; andere zijn inklapbaar |
| Les | boom (actieve les lavendel, vinkje in ok-groen voor afgerond), lesbalk (vet), paneel | |
| Stap | stappillen in de lesbalk (1…n + Afronden), teller in de bedieningsbalk (3 / 8), "Stap 3 van 8" in het paneel, URL `#stap-3` | de actieve pil toont de titel; de rest heeft een tooltip |

Op een telefoon: de boom zit achter de knop **Lessen** in de lesbalk (lade van links); de stappillen staan op een eigen regel en de actieve pil scrolt in beeld; na elke stapwissel scrolt het kader in beeld zodat de animatie niet buiten beeld speelt.

## Eén handeling per toestand

| Toestand | Primaire knop | Wat er nog meer staat |
|---|---|---|
| Stap 1…n−1 | **Volgende stap** | niets anders (geen les-links, geen kaarten) |
| Laatste scènestap | **Rond deze les af** (gaat naar de afrondingsstap) | "Liever lezen? De uitleg als tekst staat bij de afronding" |
| Afronden | **Volgende les** (of **Terug naar cursusoverzicht** bij de laatste les) | "Rond deze les af"/"Afgerond" als statusknop, bladwijzer, correctie melden, kleine link "Vorige les", modulequiz-blok als dit de laatste les van de module is |

Woorden: "stap" is een animatiestap binnen een les; "les" is een pagina in de boom; "module" is een genummerde map; "quiz" heet "Controleer jezelf · n vragen". "Verder"/"Next" zonder context komt niet voor.

## Voortgang die iets doet

Het vak onderin de boom heet **Je voortgang** (teller n / m, balk). Klikken opent een paneel met: percentage, modules met teller en vinkje, de huidige les, **Ga verder met leren** (de eerstvolgende onafgeronde les na de huidige) en **Terug naar cursusoverzicht**. Het paneel gebruikt dezelfde gegevens als de boom en de cursuspagina (`progress`-map uit de repo); er is geen tweede voortgangssysteem.

Wat telt als wat:
- **Stapvoortgang**: positie in de scène (pillen, teller); wordt niet opgeslagen en telt niet als beheersing.
- **Les afgerond**: alleen na "Rond deze les af" (bewuste handeling, opgeslagen, XP, activiteit).
- **Module afgerond**: alle lessen van de module afgerond (repo `markModuleDone`).
- **Cursus afgerond**: alle lessen; certificaat.
Een les wordt dus niet afgerond omdat je de laatste stap hebt gezien.

## Cursusboom

Genummerde mappen (inkt, pigmentblokje), lesrijen met lessoort-icoon, vinkje in `--ok` voor afgerond, slotje voor betaald, lavendel voor de actieve les; alleen de huidige module open; scrollbaar met focus; voortgang blijft onderin staan. Op de cursuspagina staat het hele programma als uitklapbare lijst (eerste module open als alles af is).

## Nog open

- Zoekpalet (⌘K) indexeert scènes nog niet op staptitels.
- De rondleiding in de demo en de cookiebanner kunnen tegelijk verschijnen bij de eerste /app.
