# Prompts voor klantonderzoek

*Human Ahead · Cursus 4: Marketing met AI · Module 2 en 3, Klantonderzoek en bezwaren*

- **Waarvoor:** Je haalt uit reviews, mails en interviews de echte woorden en bezwaren van klanten, zonder dat AI alles gladstrijkt.
- **Wanneer:** In module 2 en 3, en elke keer dat je een nieuwe stapel klantreacties hebt.
- **Tijd:** Plan een dagdeel voor de eerste volledige ronde.
- **Zo vul je het in:** Werk de prompts in volgorde af: thema's, classificeren, tellen, per thema lezen. Vervang alles tussen {accolades} en doe na elke ronde de steekproef.

Acht prompts om reviews, interviews en bezwaren te sorteren zonder dat de samenvatting alles uitmiddelt. Vul de {variabelen} in; de volgorde is classificeren, tellen, per thema lezen, dan pas samenvatten.

## Vóór elke prompt

- [ ] Namen, mailadressen en bedrijfsnamen van klanten verwijderd; vervangen door 'klant' of 'bedrijf X'
- [ ] Eén uiting per regel, met bron en datum
- [ ] Meer dan honderd uitingen: porties van veertig, dezelfde themalijst voor elke portie
- [ ] Na elke ronde vijf citaten steekproefsgewijs teruggezocht in de bron, woord voor woord

## 1. Thema's voorstellen

**Wanneer:** vóór de classificatie, zodat jij de lijst inkort tot acht à tien thema's die bij jouw bedrijf passen.

```
Hieronder staan klantuitingen, één per regel. Lees ze snel en stel acht tot tien thema's voor waarin ze zijn in te delen. Per thema: naam van twee of drie woorden en één letterlijk zinsdeel als voorbeeld. Vat niets samen en trek geen conclusies.

Uitingen:
{uitingen}
```

## 2. Review-classificatie

**Wanneer:** de kernstap. Elke uiting krijgt thema, lading en een letterlijk citaat.

```
Hieronder staan klantuitingen (reviews, mails, gespreksfragmenten), één per regel, met bron en datum.

Vat niets samen. Maak een tabel met per uiting vier kolommen: nummer, thema, lading (positief, negatief, gemengd), letterlijk zinsdeel dat het thema draagt. Het zinsdeel moet woord voor woord uit de uiting komen; herformuleer niet.

Gebruik deze thema's en voeg alleen een thema toe als iets echt niet past: {themas}

Geef na de tabel per thema: aantal uitingen, verdeling positief/negatief/gemengd, en de drie meest representatieve letterlijke zinnen.

Uitingen:
{uitingen}
```

## 3. Per thema lezen

**Wanneer:** na het tellen. Let vooral op kleine, fel negatieve thema's: dat is wat twijfelende klanten ook vrezen.

```
Hieronder staan alle uitingen die bij het thema {thema} horen.

Geef een samenvatting van drie zinnen en daaronder de vijf meest representatieve citaten, letterlijk gekopieerd uit de uitingen, elk met nummer. Kies citaten die een klant zou herkennen, niet de netste. Als een uiting bij nader inzien niet bij dit thema past, zeg dat.

Uitingen:
{uitingen_thema}
```

## 4. Interviewsynthese, stap 1: per gesprek

**Wanneer:** bij elk interview apart, vóór je over gesprekken heen clustert. Sla je dit over, dan verdwijnt de nuance in het gemiddelde.

```
Hieronder staat het geanonimiseerde verslag van één klantgesprek.

Haal eruit wat de klant letterlijk zei over vier dingen: het probleem, de zoektocht naar een oplossing, de twijfel vóór de keuze, en de reden van de keuze. Per punt alleen letterlijke uitspraken, met tegenstrijdigheden erbij als die er zijn. Geen samenvatting, geen interpretatie.

Gesprek:
{transcript}
```

## 5. Interviewsynthese, stap 2: over gesprekken heen

**Wanneer:** als de uitspraken uit alle gesprekken zijn verzameld.

```
Hieronder staan letterlijke uitspraken uit {aantal} klantgesprekken, per gesprek gegroepeerd onder probleem, zoektocht, twijfel en keuze.

Cluster ze in thema's die in minstens twee gesprekken voorkomen. Per thema: in hoeveel gesprekken, en de letterlijke uitspraken die erbij horen, met gespreksnummer. Herformuleer niets. Noem apart wat maar in één gesprek voorkomt; dat kan belangrijk zijn, maar is geen patroon.

Uitspraken:
{uitspraken}
```

## 6. Bias benoemen

**Wanneer:** aan het einde van elke synthese. Een model doet dit niet uit zichzelf; reviews komen van de zeer tevreden en de zeer ontevreden, de stille middengroep en de afhakers ontbreken.

```
Hieronder staat mijn synthese van klantuitingen. Bron, aantal en periode: {bron_aantal_periode}.

Benoem welke klantgroepen in deze data waarschijnlijk ondervertegenwoordigd zijn en welke conclusies daardoor niet getrokken kunnen worden. Zeg daarna welke conclusies wel overeind blijven (taal en pijnpunten) en welke niet (percentages, tevredenheid).

Synthese:
{synthese}
```

Wat het model niet kan: de stille groep horen. Bel drie klanten die nooit iets schreven en mail vijf mensen die na een offerte stil werden, met één vraag: 'wat gaf de doorslag?'

## 7. Bezwarenanalyse: de klant spelen

**Wanneer:** als je hoofdbelofte en onderbouwingen staan. Een goed startpunt en een slecht eindpunt: het model speelt de gemiddelde klant.

```
Speel mijn klant: {doelgroep}.

Hieronder mijn hoofdbelofte en drie onderbouwingen. Geef, zonder beleefdheid, alle redenen waarom je niet zou kopen, ook als je de belofte gelooft. Sorteer ze daarna in vijf soorten: prijs, risico, timing, geloofwaardigheid, zelftwijfel. Zeg per bezwaar wat je zou willen zien of weten voordat je belt.

Hoofdbelofte: {hoofdbelofte}
Onderbouwingen: {onderbouwingen}
```

## 8. Bezwaren toetsen en bewijs zoeken

**Wanneer:** om de lijst uit prompt 7 te corrigeren met je onderzoek. Alleen bezwaren uit echte klantuitingen komen bovenaan.

```
Hieronder een lijst bezwaren uit een rollenspel, mijn vijf pijnpunten uit klantonderzoek en de antwoorden van afhakers.

Markeer welke bezwaren in de pijnpunten of afhakersantwoorden voorkomen; die komen bovenaan. Bezwaren die alleen uit het rollenspel komen, onderaan. Maak voor de top vijf een tabel met drie kolommen: bezwaar, antwoord in één zin, bewijs dat de klant zelf kan controleren. Laat de bewijscel leeg als ik geen bewijs heb aangeleverd; verzin niets.

Bezwaren: {bezwaren}
Pijnpunten: {pijnpunten}
Afhakers: {afhakers}
```

Elke lege bewijscel is een actie vóór de campagne (klant bellen voor een klantverhaal met naam, cijfer tellen, garantie op papier) of een eerlijk antwoord op je pagina.

## Vaste slotregel

> Herformuleer geen citaten; kopieer ze woord voor woord. Verzin geen cijfers, namen of bewijs. Zet [ONTBREEKT] waar je iets mist.

## Snelle test

Pak vijf willekeurige rijen uit de tabel en zoek het citaat op in je bronbestand. Staat het er niet woord voor woord, dan herformuleert het model; zeg het expliciet en draai die portie opnieuw. Een geparafraseerd citaat is een verzonnen citaat.
