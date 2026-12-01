# Tien promptpatronen met voorbeelden

*Human Ahead · Cursus 2: Werken met AI-assistenten · Module 3*

- **Waarvoor:** Je hebt voor tien soorten werk een prompt die in één keer bruikbaar resultaat geeft.
- **Wanneer:** Als je merkt dat je steeds dezelfde soort vraag typt en het antwoord vaak moet bijsturen.
- **Tijd:** Een minuut per prompt om de variabelen in te vullen.
- **Zo vul je het in:** Kies het patroon op wat je met het resultaat gaat doen (zie hieronder), kopieer de sterke versie en vervang alles tussen [rechte haken].

Alle tien patronen op één plek, elk met de zwakke versie die iedereen typt, de sterke versie, en het ene stuk informatie dat mensen weglaten. Kopieer de sterke versie, vul de variabelen tussen rechte haken in.

## Zo kies je het patroon

Kies niet op het werkwoord in je hoofd, maar op wat je met het resultaat gaat doen: versturen → herschrijven; beslissen → samenvatten; weten wat er mis is → analyseren of bekritiseren; kiezen uit opties → vergelijken; nog geen opties → genereren; in een spreadsheet plakken → extraheren; doorsturen in een ander formaat → transformeren; tellen en vergelijken → classificeren; uitvoeren → plannen.

Drie regels gelden bij alle tien: benoem wat je ermee gaat doen, vul het ontbrekende stuk in, en geef een vorm met een getal erin (maximaal 120 woorden, tien regels, precies drie punten). Een getal maakt het resultaat controleerbaar.

## 1. Herschrijven: zeg wat behouden moet blijven

Zwak: "Herschrijf deze mail zodat hij professioneler klinkt."

```
Maak deze mail korter: maximaal [aantal] woorden. Behoud [wat behouden blijft: de afspraken, de persoonlijke opening]. Verander de toon niet; hij moet blijven klinken als [toon]. Laat [wat eruit mag] weg.

Mail:
[tekst]
```

## 2. Samenvatten: zeg welke beslissing eruit volgt

Zwak: "Vat dit rapport samen."

```
Ik moet binnenkort beslissen over: [beslissing].
Haal uit het document hieronder alleen wat voor die beslissing relevant is, met name over: [aspecten].
Vorm: maximaal [aantal_regels] regels als opsomming. Noem bij elk punt waar het in het document staat. Als het document over een van de genoemde aspecten niets zegt, meld dat dan expliciet in plaats van het over te slaan. Sluit af met één zin: wat het document niet beantwoordt en ik dus ergens anders moet uitzoeken.

Document:
[document]
```

## 3. Analyseren: zeg met welk kader je kijkt

Zwak: "Analyseer deze klacht van een klant."

```
Hieronder staat [soort tekst]. Beantwoord [aantal] vragen, elk in maximaal twee zinnen: [vraag 1], [vraag 2], [vraag 3], [vraag 4]. Wijs daarna aan welke zin uit de tekst ik in mijn antwoord moet herhalen om te laten merken dat ik hem heb gelezen.

Tekst:
[tekst]
```

## 4. Vergelijken: jij bepaalt de criteria

Zwak: "Wat is beter, A of B?"

```
Vergelijk de opties hieronder op precies deze criteria: [criterium 1], [criterium 2], [criterium 3]. Geef een tabel met de opties als rijen en de criteria als kolommen; vul elke cel met één feitelijke zin. Doe pas daarna een aanbeveling, en zeg welke weging van de criteria je daarbij hebt gebruikt.

Opties:
[opties]
```

## 5. Genereren: vraag te veel en kies zelf

Zwak: "Geef drie koppen voor deze post."

```
Geef [aantal, bijvoorbeeld 20] [soort: koppen, openingszinnen, invalshoeken] voor [onderwerp]. Laat ze bewust van elkaar verschillen op [as: emotie, perspectief, lengte]; geen twee mogen op hetzelfde idee rusten. Nummer ze. Geen toelichting, geen favoriet.
```

## 6. Bekritiseren: laat het model lezen in plaats van schrijven

Zwak: "Wat vind je van deze offertetoelichting?"

```
Lees de tekst hieronder als [perspectief: een klant die drie offertes vergelijkt en weinig tijd heeft]. De tekst moet bereiken dat [doel_van_de_tekst].
Geef geen complimenten en geen algemene indruk. Noem precies drie dingen:
1. De zin waar je als lezer het eerst zou afhaken, en waarom.
2. De bewering die je het minst gelooft of die niet onderbouwd is.
3. De vraag die je na het lezen nog hebt en die de tekst had moeten beantwoorden.
Citeer bij elk punt letterlijk de zin waar het om gaat. Stel nog geen verbeteringen voor; dat doen we in de volgende ronde.

Tekst:
[tekst]
```

## 7. Extraheren: noem de velden

Zwak: "Haal de belangrijkste informatie uit deze mail."

```
Hieronder staan een of meer teksten. Haal uit elke tekst precies deze velden: [velden].
Regels:
- Eén rij per tekst, als tabel met de velden als kolommen, in deze volgorde.
- Als een veld in een tekst niet voorkomt, schrijf dan 'niet genoemd'. Vul niets in op basis van een vermoeden.
- Als een veld dubbelzinnig is, neem dan beide mogelijkheden op, gescheiden door een schuine streep, met een vraagteken erachter.
- Verzin geen velden erbij en laat geen velden weg.
Geef na de tabel één regel: hoeveel teksten je hebt verwerkt en bij hoeveel daarvan minstens één veld 'niet genoemd' is.

Teksten:
[bronteksten]
```

## 8. Transformeren: laat één voorbeeld zien

Zwak: "Maak van deze notulen actiepunten."

```
Zet de tekst hieronder om in [doelformaat]. Zo ziet één item eruit: [wie] [doet wat] [voor wanneer]. Voorbeeld: "Sam stuurt het aangepaste voorstel voor vrijdag." Gebruik precies dat formaat, één item per regel, niets ervoor of erna. Als bij een item wie of wanneer ontbreekt, schrijf dan [onbekend] op die plek.

Tekst:
[tekst]
```

## 9. Classificeren: geef de categorieën en een vluchtroute

Zwak: "Hier zijn 200 klantreacties. Vat samen wat klanten vinden."

```
Hieronder staan [aantal] [soort items]. Deel elk item in bij precies één van deze categorieën: [categorie 1], [categorie 2], [categorie 3], [categorie 4], overig (met in één woord waarom). Geef eerst het aantal per categorie. Vat daarna per categorie in drie regels samen wat er het vaakst wordt gezegd, met twee letterlijke citaten per categorie. Behandel 'overig' apart en noem elk item daarin.

Items:
[items]
```

Gebruik elke keer letterlijk dezelfde categorieën; alleen dan kun je week op week vergelijken.

## 10. Plannen: geef de randvoorwaarden

Zwak: "Maak een plan voor de lancering van onze nieuwe dienst."

```
Maak een stappenplan voor [doel]. Randvoorwaarden: beschikbare tijd [tijd], wie het doet [mensen], wat er al ligt [bestaand materiaal], wat absoluut niet kan [grenzen]. Elke stap heeft deze vorm: wat, wie, wanneer, en wat er af is als de stap af is. Maximaal [aantal] stappen, in volgorde. Noem aan het eind vijf dingen die je hebt aangenomen omdat ik ze niet heb verteld.
```

## Zo gebruik je dit

- Zet je bedrijfscontext uit module 2 vooraan in elk nieuw gesprek; de patronen gaan ervan uit dat het model je bedrijf kent.
- Combineer patronen in één gesprek, elk met zijn eigen ontbrekende stuk: eerst analyseren, dan herschrijven, dan samenvatten voor een collega. Dat werkt beter dan één grote opdracht.
- Controleer steekproefsgewijs: bij extraheren en classificeren pak je vijf willekeurige items na. Vijf goed is geen bewijs, vijf fout is wel een signaal. Tellen laat je software doen, niet het model.
- Kies uit deze tien de vijf die in jouw werk elke week terugkomen; die worden je patroonbibliotheek en in module 5 je standaardworkflows.

## Vaste slotregel

> Verzin geen feiten, cijfers, namen of bedragen die niet in het bronmateriaal staan. Zet [AANVULLEN] waar je iets mist.
