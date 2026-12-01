# Keuze bottype

*Human Ahead · Cursus 8: AI voor klantcontact · Module 3: Chatbots en assistenten*

- **Waarvoor:** Je kiest onderbouwd welk soort systeem je klantcontact krijgt, of juist geen, en legt vast welke risico's erbij horen en hoe je meet of het werkt.
- **Wanneer:** Na je vragenanalyse en kennisbank, vóór je een demo aanvraagt of iets laat bouwen. Dit is oplevering twee van je blauwdruk.
- **Tijd:** Ongeveer een uur, met je vragenanalyse en kennisbank ernaast.
- **Zo vul je het in:** Zet je vragengroepen in de tabel, beantwoord per groep de twee vragen, kies het laagste type dat de vragen afdekt en schrijf de keuze, de onderbouwing, de risico's en het meetplan op. De vragentabel kun je ook in de spreadsheet invullen.

"Wij willen een chatbot" is geen keuze. Elk volgend type kan meer en kan meer kapotmaken. Kies het laagste type dat je vragen afdekt: omhoog kan altijd, terug nadat klanten een fout hebben gezien is duur.

Bedrijf: ______________________   Versie: ________   Datum: ___________   Eigenaar: ______________________

## 1. De opties

| Optie | Wat het doet | Soort fout als het misgaat | Past bij |
|---|---|---|---|
| Geen bot | Een mens antwoordt; handelingen via een formulier, knop of link (bijvoorbeeld een planningslink in de bevestigingsmail) | Trager antwoord, geen fout antwoord van een systeem | Weinig vragen, gevoelige onderwerpen, handelingen die een formulier ook kan |
| FAQ-bot | Herkent het onderwerp en toont een vast antwoord, vaak via een menu | Een vraag wordt niet herkend; hij verzint niets | Voorspelbare vragen die in een vaste set passen |
| Assistent met kennisbank als concept voor medewerkers (agent assist) | Zoekt in je kennisbank en schrijft een conceptantwoord; een medewerker leest, past aan en verstuurt | Een verkeerd concept, dat de medewerker kan tegenhouden | Vragen die sterk variëren; de veilige eerste stap |
| Assistent met kennisbank richting klant (RAG-assistent) | Zoekt in je kennisbank en antwoordt de klant zelf, bij voorkeur met bron | Verkeerd opgehaald of twee regels onjuist gecombineerd, en de klant ziet het | Pas als het conceptniveau aantoonbaar goed gaat, met escalatie |
| Transactionele assistent | Voert begrensde handelingen uit: status opzoeken, afspraak verzetten, retour starten | Een verkeerde handeling die al is gebeurd | Handelingen met vaste grenzen, bevestiging vooraf en een log achteraf |
| Agent | Kiest zelf stappen en tools om een doel te halen | Onvoorspelbaar; meerdere handelingen achter elkaar | Voor de meeste kleine bedrijven niet nodig |

## 2. Je vragen, per groep

Neem de onderwerpen uit je vragenanalyse. Per groep twee vragen: variëren de vragen sterk of zijn ze voorspelbaar, en moet het systeem alleen informeren of ook iets doen? Moet het systeem daarvoor iets opzoeken in of veranderen aan je eigen systemen (bestelling, agenda, factuur), dan telt het als handeling.

<!-- sheet: Vragengroepen -->
| Vragengroep | Aandeel van alle vragen (%) | Voorspelbaar of variërend | Informatie of handeling | Gevoelig (klacht, veiligheid, betaling, emotie) | Laagste type dat volstaat |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

Gevoelige groepen gaan naar je escalatieregels, niet naar een systeem. Een handeling die met een formulier of link kan (een planningslink, een track-en-tracelink in de verzendmail), is vaak veiliger en goedkoper dan dezelfde handeling via een chat. Kies dan "geen bot" en noteer de link.

## 3. De keuze en de onderbouwing

Eerst de keuze in twee zinnen: welk type, voor welke vragen. Daarna de onderbouwing, samen hoogstens een halve pagina. Startniveau is concept voor medewerkers of direct naar klanten. Het eerste bericht zegt wat het systeem is en waar de weg naar een mens staat.

| Onderdeel | Bij ons, kort en concreet, zodat een bouwer het begrijpt |
|---|---|
| De keuze in twee zinnen | |
| Afgedekt, met percentage | |
| Niet afgedekt, en waarom | |
| Startniveau | |
| Voorwaarde voor de volgende stap | |
| Eerste bericht aan de klant | |
| Afgewezen alternatief, en waarom | |

Het afgewezen alternatief hoort erbij. Een bouwer of leverancier die het leest, komt niet met een voorstel dat je al hebt afgewogen.

## 4. Risico's

| Risico | Geldt voor | Maatregel | Wie bewaakt |
|---|---|---|---|
| Antwoord met iets wat niet in de kennisbank staat | Assistent met kennisbank | Bron bij elk antwoord; "weet ik niet" toegestaan; steekproef | |
| Toezegging buiten het beleid (korting, datum, garantie) | Assistent met kennisbank en hoger | Grensveld in de kennisbank gevuld; escalatieregel | |
| Gemiste escalatie bij klacht of hoge emotie | Alle systemen richting klant | Escalatieregels met testset; klant vraagt om een mens, dan krijgt hij een mens | |
| Klant weet niet dat hij met een systeem praat | Assistent met kennisbank en hoger | Eerste bericht zegt dat het een assistent is; weg naar een mens zichtbaar | |
| Verkeerde handeling | Transactionele assistent, agent | Begrensde rechten, bevestiging van de klant vóór de handeling, log die een mens leest | |
| Klantgegevens bij de leverancier | Elk systeem met AI | Antwoorden op de demovragen hieronder; verwerkersovereenkomst | |
| Kennis veroudert | Elk systeem met kennisbank | Eigenaar en controledatum per regel | |

Laat de rijen staan die bij jouw type horen, pas de maatregel aan waar nodig en zet bij elke rij een naam.

De AI-verordening (artikel 50) vraagt dat mensen weten dat ze met een AI-systeem communiceren, tenzij dat uit de context al overduidelijk is. Die plicht rust formeel op de aanbieder van het systeem; zet je een assistent onder je eigen naam in, dan kan dat ook jij zijn. Dit sjabloon is geen juridisch advies en garandeert geen naleving; controleer de actuele uitleg voor jouw situatie.

## 5. Meetplan voor deze keuze

Gebruik de zes cijfers uit het Meetplan klantcontact. Leg hier vast welke cijfers bepalen of je opschaalt of terugschaalt.

| Cijfer | Nulmeting | Grens om een stap verder te gaan | Grens om terug te gaan |
|---|---|---|---|
| Correcties (ongewijzigd, licht aangepast, herschreven) | | | |
| Onveilige antwoorden (steekproef) | | 0 | |
| Escalatiepercentage | | | |
| Oplossingsgraad | | | |

Een beslisregel uit de cursus: onder tien procent correcties, drie maanden stabiel, en nul onveilige antwoorden in de steekproeven van de laatste vier weken.

| Onderdeel | Bij ons, in één zin per regel |
|---|---|
| Beslisregel | |
| Steekproef: wie, hoeveel, welke dag | |

## 6. Vragen bij een demo

- [ ] Welk type is dit: vaste antwoorden, formuleren uit mijn kennisbank, handelingen uitvoeren, of zelf stappen kiezen?
- [ ] Wat zegt het bij een vraag die niet in mijn kennisbank staat? Laat het zien.
- [ ] Toont het bij elk antwoord de bron uit mijn kennisbank?
- [ ] Welke handelingen mag het uitvoeren, en waar leg ik de grenzen vast?
- [ ] Vraagt het bevestiging vóór een handeling, en waar zie ik de log?
- [ ] Hoe en wanneer draagt het over aan een mens, en gaat de gespreksgeschiedenis mee?
- [ ] Hoe maakt het aan de klant duidelijk dat het een AI-assistent is?
- [ ] Waar staan mijn gegevens en die van mijn klanten, en worden ze gebruikt voor training?

## Voorbeeld (fictief): Van Dijk Installatie

| Onderdeel | Ingevuld |
|---|---|
| Keuze | Assistent met kennisbank als conceptantwoord voor de kantoormedewerker, voor planning, facturen en subsidie. Storingen en klachten zijn uitgesloten en gaan rechtstreeks naar een mens. |
| Afgedekt | Planning, facturen en subsidie: samen 71 procent van de vragen |
| Niet afgedekt | Storingen (een klant zonder warm water wil geen gesprek met een assistent) en klachten |
| Voorwaarde voor de volgende stap | Correcties drie maanden onder tien procent; dan alleen "wanneer komt de monteur" als zelfservice |
| Afgewezen | Een transactionele assistent voor het verzetten van afspraken. Een planningslink in de bevestigingsmail doet hetzelfde zonder rechten voor een systeem. |
| Meten | Wekelijkse steekproef van twintig concepten door de eigenaar, elke maandag |

## Klaar als

- [ ] Elke vragengroep uit mijn analyse staat in de tabel, met aandeel en het laagste type dat volstaat
- [ ] De keuze staat in twee zinnen, met startniveau en de voorwaarde om op te schalen
- [ ] De onderbouwing noemt wat het systeem niet afdekt en minstens één afgewezen alternatief
- [ ] Het eerste bericht aan de klant zegt wat het systeem is
- [ ] Elk risico dat bij mijn type hoort heeft een maatregel en een naam
- [ ] De beslisregel voor op- en terugschalen staat in één zin
