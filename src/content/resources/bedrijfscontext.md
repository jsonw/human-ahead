# Bedrijfscontext voor je assistent

*Human Ahead · Cursus 2: Werken met AI-assistenten · Module 2: Context is belangrijker dan trucs*

- **Waarvoor:** Je schrijft één keer op wie je bent, voor wie je werkt, hoe je klinkt en wat je nooit zegt of belooft, zodat je assistent niet meer hoeft te gokken.
- **Wanneer:** In module 2, bij de oefening "Een gestructureerde briefing schrijven". Lees hem opnieuw in het eindproject en daarna elke keer dat je in een gesprek iets over je bedrijf moet toevoegen.
- **Tijd:** Ongeveer een half uur voor de eerste versie, plus vijf minuten voor de test.
- **Zo vul je het in:** Vul de vier blokken in, vervang alles tussen [rechte haken], houd het geheel op hoogstens één pagina en doe de test onderaan.

Dit document wordt `bedrijfscontext.md`: het kennisbestand waar je systeeminstructie naar verwijst. Je zet het in de projectkennis van je assistent, of je plakt het als eerste bericht als je geen betaald abonnement hebt. Driekwart pagina is genoeg. Feiten, geen missie of visie.

Bedrijf: ______________________   Versie: ________   Datum: ___________

## Blok 1 · Wie we zijn en hoe we werken

Vijf tot acht regels. Alleen wat het model moet weten om niet te gokken. Schrijf het zoals je het een nieuwe collega op de eerste ochtend vertelt.

```
Wat we doen, in de woorden van een klant: [bijvoorbeeld "we richten kantoren en winkels in", niet "integrale interieuroplossingen"]
Voor wie en waar: [soort klanten, regio]
Hoe groot we zijn en wie wat doet: [alleen als het uitmaakt voor de teksten]
Hoe we werken: [de vaste stappen die een klant meemaakt, bijvoorbeeld kennismaking, bezoek, offerte, uitvoering]
Wat ons onderscheidt: [één zin die je ook tegen een klant zou zeggen]
Wat we niet doen: [wat klanten vaak verwachten maar wat je niet aanbiedt]
```

## Blok 2 · Voor wie we schrijven

De persoon die je mails en offertes echt opent, niet de ideale klant uit een marketingplan. Heb je twee duidelijk verschillende lezers, geef ze elk een naam en drie regels. Dan kun je in een opdracht zeggen "dit is voor [naam lezer]".

| | Lezer 1 | Lezer 2 (als die er is) |
|---|---|---|
| Naam waarmee je hem in een opdracht noemt | | |
| Zijn situatie als hij je tekst leest (druk, twijfelend, aan het vergelijken) | | |
| Wat hij al weet, en wat je moet uitleggen | | |
| Waar hij zich zorgen over maakt | | |

De laatste regel is de belangrijkste. Een model dat de zorg van de lezer kent, schrijft er vanzelf naartoe.

## Blok 3 · Hoe we klinken

Drie tot vijf toonregels die het model kan controleren, plus twee of drie teksten die je zelf schreef.

```
Toonregels:
1. [je-vorm of u-vorm, en wanneer anders]
2. [bijvoorbeeld: korte zinnen; begin met wat de klant wil weten, niet met wie wij zijn]
3. [bijvoorbeeld: geen uitroeptekens]
4. [bijvoorbeeld: vaktermen alleen als we ze meteen uitleggen]
5. [eigen regel]

Zo klinken wij:
[voorbeeld 1, letterlijk geplakt, met een kopje dat de situatie noemt]
[voorbeeld 2]
```

Bewaar je je voorbeelden apart in `toonvoorbeelden.md`, zoals in de bouwles, zet hier dan alleen: "De voorbeelden staan in toonvoorbeelden.md." Gebruik geen teksten die eerder door een assistent zijn gemaakt; dan leer je het model zijn eigen gemiddelde terug. Heb je geen goede voorbeelden, schrijf dan nu vijf zinnen over je bedrijf zoals je ze aan de telefoon zou zeggen.

## Blok 4 · Wat we nooit zeggen of beloven

Vijf tot tien verboden die het model kan controleren. "Niet te commercieel" kan het niet controleren; "nooit het woord 'aanbieding'" wel. Dit blok voorkomt meer fouten dan alle toonregels samen.

| Soort | Onze regels |
|---|---|
| Woorden en frasen die we niet gebruiken | |
| Beloftes die we nooit doen (garanties, levertijden, data, bedragen die niet in de offerte staan) | |
| Onderwerpen waar we ons niet over uitspreken (prijzen van concurrenten, juridisch advies, medische claims) | |
| Wat we nooit doen zonder mens (korting toezeggen, afspraak bevestigen, klacht afsluiten) | |

## Altijd paraat

Drie feiten die in deel 2 van je systeeminstructie komen, zodat het model ze ook kent als het het bestand niet raadpleegt.

1. Wat we doen en voor wie: ______________________
2. Hoe we werken, wat ons onderscheidt: ______________________
3. Wat klanten van ons mogen verwachten: ______________________

## Voorbeeld (fictief): Van Dijk Installatie

Een ingekort voorbeeld van een verzonnen bedrijf uit de cursus. Het echte document is driekwart pagina.

```
Blok 1
We installeren warmtepompen, cv en elektra voor particulieren en kleine bedrijven in de regio Amersfoort. Acht monteurs, één kantoormedewerker.
We nemen geen spoedstoringen aan van mensen die nog geen klant zijn.

Blok 2
De particulier: vergelijkt drie offertes, maakt zich zorgen over geluid en terugverdientijd.
De kleine zakelijke klant: wil weten wanneer het klaar is en of de winkel open kan blijven.

Blok 3
Je-vorm. Korte zinnen. Begin met het antwoord, niet met een bedankje. Geen uitroeptekens.
De voorbeelden staan in toonvoorbeelden.md.

Blok 4
Nooit een opleverdatum noemen die niet in de offerte staat.
Nooit zeggen dat subsidie zeker is; verwijs naar de actuele regeling.
Nooit openen met "Bedankt voor je interesse in Van Dijk Installatie".
```

De laatste regel kwam uit de eerste test: de mail begon precies zo. Nu staat hij in de niet-lijst.

## Snelle test

Open een nieuw gesprek, plak dit document met de regel "Dit is de vaste context over mijn bedrijf. Bevestig in één zin dat je het hebt gelezen." Geef dan een karige opdracht: "Schrijf een korte mail aan een klant die vraagt of we volgende week kunnen beginnen."

- [ ] Het antwoord klinkt als mijn eigen voorbeelden
- [ ] Het richt zich tot de lezer uit blok 2 en zijn zorg
- [ ] Het overtreedt niets uit blok 4
- [ ] Blok 1 bevat alleen feiten, geen missie of visie
- [ ] Het hele document past op één pagina
- [ ] Na de test heb ik minstens één blok aangescherpt, en er staat een datum bovenaan

Gaat een van de eerste drie mis, dan weet je welk blok nog te vaag is. Pas dat blok aan en test opnieuw.
