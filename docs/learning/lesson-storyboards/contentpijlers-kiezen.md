# Storyboard — Contentpijlers kiezen

Scène `contentpijlers-kiezen` · versie 1 · les: ai-content/contentpijlers-kiezen · AI Content Engine · module "Strategie vóór generatie"

Gegenereerd uit `src/content/scenes/contentpijlers-kiezen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een pijler zit in de overlap van wat klanten vragen, wat jij verkoopt en waar jij eigen materiaal over hebt.
- Drie tot vijf pijlers, elk met een naam in de woorden van de klant, drie letterlijke vragen en één zin waarom jij geloofwaardig bent.
- Het pijlerdocument als bovenste laag van je contentsysteem, elk kwartaal herzien.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `inbox` | E-mail | Inbox en offertes | hoe, wat kost, kunnen jullie | (-10.78, 2.82) | — |
| `vragen` | Fragmenten | Twintig klantvragen | zoals de klant ze stelde | (-6.24, -1.71) | — |
| `clusters` | Map | Clusters | zes tot acht werknamen | (-1.71, -6.24) | — |
| `toets` | Test | Drie toetsen | vraag, verkoop, eigen materiaal | (2.82, -10.78) | — |
| `geschrapt` | Archiefdoos | Geparkeerd | Studio Noord: kleurtrends | (8.51, -0.56) | — |
| `pijlers` | Document | Pijlerdocument | vier regels per pijler | (3.98, 3.98) | — |
| `assistent` | AI-assistent | Assistent | vult aan, jij herkent | (-0.56, 8.51) | — |

## Verbindingen

`inbox` → `vragen` · `vragen` → `assistent` · `vragen` → `clusters` · `clusters` → `toets` · `toets` → `pijlers` · `toets` → `geschrapt` · `vragen` → `pijlers`

## Stappen

### 1. Waar een pijler vandaan komt

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Inbox en offertes, Twintig klantvragen, Pijlerdocument

**Uitleg**

Een pijler is een onderwerp waar je over wílt gaan en waar klanten je al over bevragen. Drie tot vijf, meer niet. Alles wat je maakt valt onder een pijler; wat er niet onder valt, maak je niet.
Een pijler zit in de overlap van wat klanten vragen, wat jij verkoopt en waar jij iets over weet. Deze oefening levert die pijlers op in 25 minuten, uit materiaal dat je al hebt: je inbox, je gesprekken, je offertes.

> **Helpdesk of advertentie.** Een onderwerp dat klanten vragen maar niets met je aanbod te maken heeft, is een gratis helpdesk. Een onderwerp dat jij wilt verkopen maar niemand vraagt, is een advertentie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inbox` | 560 | van below |
| 90 | enter | `vragen` | 560 | van below |
| 180 | enter | `pijlers` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers |

**Tekstalternatief:** Waar een pijler vandaan komt. Verschijnt: Inbox en offertes, Twintig klantvragen, Pijlerdocument.

### 2. Stap 1: twintig echte klantvragen

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** Assistent, Inbox en offertes → Twintig klantvragen, Twintig klantvragen → Assistent

**Uitleg**

Zoek in je mail op "hoe", "wat kost", "kunnen jullie", "is het verstandig". Loop je laatste tien offertes door en noteer wat de klant vooraf wilde weten. Schrijf elke vraag op zoals de klant hem stelde. Niet "warmtepompen" maar "past een warmtepomp bij een huis uit 1975". Nog niet ordenen.
Kom je niet aan twintig? Plak de vragen die je wél hebt in je assistent en vraag welke er logisch aan voorafgaan en welke erop volgen. Neem alleen de voorstellen over die je herkent uit je eigen praktijk.

**Meetwaarden:** Tijd = 8 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers, assistent |
| 308 | draw | `inbox>vragen` | 528 |  |
| 836 | travel | `inbox>vragen` | 1300 | 1× data |
| 2216 | draw | `vragen>assistent` | 600 |  |
| 2816 | travel | `vragen>assistent` | 1300 | 1× request |
| 4196 | state | `vragen` | 0 | ok |
| 4196 | state | `assistent` | 0 | ok |

**Tekstalternatief:** Stap 1: twintig echte klantvragen. Verschijnt: Assistent. Een pakketje data reist van Inbox en offertes naar Twintig klantvragen. Een vraag reist van Twintig klantvragen naar Assistent. Twintig klantvragen wordt gelukt. Assistent wordt gelukt.

### 3. Stap 2: cluster tot thema's

**Soort:** Techniek · **duur tijdlijn:** 2216 ms · **wat verandert:** Clusters, Twintig klantvragen → Clusters

**Uitleg**

Zet vragen die over hetzelfde gaan bij elkaar en geef elk cluster een werknaam. Meestal kom je uit op zes tot acht clusters. Dat is te veel; dat los je in de volgende stap op. Een cluster met één vraag is geen pijler. Een cluster met acht vragen is misschien twee pijlers.

**Meetwaarden:** Tijd = 5 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `clusters` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers, assistent, clusters |
| 308 | draw | `vragen>clusters` | 528 |  |
| 836 | travel | `vragen>clusters` | 1300 | 1× data |
| 2216 | state | `clusters` | 0 | warn |
| 2216 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Stap 2: cluster tot thema's. Verschijnt: Clusters. Een pakketje data reist van Twintig klantvragen naar Clusters. Clusters wordt een waarschuwing. Assistent wordt rustig.

### 4. Stap 3: toets elk cluster op drie vragen

**Soort:** Techniek · **duur tijdlijn:** 6266 ms · **wat verandert:** Drie toetsen, Geparkeerd, Clusters → Drie toetsen, Drie toetsen → Pijlerdocument, Drie toetsen → Geparkeerd

**Uitleg**

Vragen klanten dit vóór ze kopen? Leidt dit naar iets dat jij verkoopt? Heb je hier eigen materiaal over: projecten, cijfers, fouten, een mening? Zonder eigen materiaal kun je er alleen algemene AI-tekst over maken.
Drie keer ja: pijler. Twee keer ja: parkeren. Minder: schrappen. Houd drie tot vijf over.

> **De pijn zit in wat je weghaalt.** Het onderwerp waar jij het meest enthousiast over bent, haalt vaak toets 1 niet. Dat betekent niet dat je er nooit over mag schrijven. Het betekent dat het geen pijler is en dus niet elke maand terugkomt.

**Meetwaarden:** Tijd = 6 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `toets` | 560 | van below |
| 90 | enter | `geschrapt` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers, assistent, clusters, toets, geschrapt |
| 398 | draw | `clusters>toets` | 528 |  |
| 926 | travel | `clusters>toets` | 1300 | 1× data |
| 2306 | draw | `toets>pijlers` | 600 |  |
| 2906 | travel | `toets>pijlers` | 1300 | 1× ok |
| 4286 | draw | `toets>geschrapt` | 600 |  |
| 4886 | travel | `toets>geschrapt` | 1300 | 1× error |
| 6266 | state | `clusters` | 0 | idle |
| 6266 | state | `toets` | 0 | ok |
| 6266 | state | `pijlers` | 0 | ok |
| 6266 | state | `geschrapt` | 0 | warn |

**Tekstalternatief:** Stap 3: toets elk cluster op drie vragen. Verschijnt: Drie toetsen, Geparkeerd. Een pakketje data reist van Clusters naar Drie toetsen. Een bevestiging reist van Drie toetsen naar Pijlerdocument. Een fout reist van Drie toetsen naar Geparkeerd. Clusters wordt rustig. Drie toetsen wordt gelukt. Pijlerdocument wordt gelukt. Geparkeerd wordt een waarschuwing.

### 5. Stap 4: schrijf de pijlers uit

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Twintig klantvragen · Pijlerdocument

**Uitleg**

Per pijler vier regels. Een naam in de woorden van de klant: niet "Duurzaamheid" maar "Wat een lagere energierekening je echt kost". Drie vragen die eronder vallen, letterlijk uit stap 1. Waarom jij: één zin over je eigen materiaal of ervaring. Waar het naartoe leidt: welke dienst of welk gesprek de logische volgende stap is. Vier regels per pijler, vijf pijlers, één A4.

**Meetwaarden:** Tijd = 6 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers, assistent, clusters, toets, geschrapt |
| 120 | highlight | `pijlers` | 260 | aan |
| 120 | draw | `vragen>pijlers` | 600 |  |
| 840 | state | `pijlers` | 0 | ok |
| 1740 | highlight | `pijlers` | 260 | uit |

**Tekstalternatief:** Stap 4: schrijf de pijlers uit. Twintig klantvragen hoort bij Pijlerdocument. Pijlerdocument wordt gelukt.

### 6. Studio Noord: vier pijlers, één cluster eruit

**Soort:** Voorbeeld · **duur tijdlijn:** 4040 ms · **wat verandert:** Drie toetsen → Pijlerdocument, Drie toetsen → Geparkeerd

**Uitleg**

Studio Noord kwam uit op vier pijlers. Een vijfde cluster, over kleurtrends, ging eruit: veel vragen, maar van mensen die nooit iets lieten ontwerpen. Dat werd een incidenteel onderwerp, geen pijler.

> **De vier pijlers van Studio Noord.** "Hoeveel ruimte heb je nodig na hybride werken", "Wat een herinrichting echt kost en oplevert", "Bestaand meubilair hergebruiken zonder dat het er zo uitziet" en "Hoe je medewerkers meeneemt in een verbouwing".

**Meetwaarden:** Pijlers = 4 · Geparkeerd = kleurtrends

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers, assistent, clusters, toets, geschrapt |
| 120 | highlight | `geschrapt` | 260 | aan |
| 120 | travel | `toets>pijlers` | 1300 | 1× ok |
| 1500 | travel | `toets>geschrapt` | 1300 | 1× error |
| 2880 | state | `pijlers` | 0 | ok |
| 2880 | state | `geschrapt` | 0 | warn |
| 3780 | highlight | `geschrapt` | 260 | uit |

**Tekstalternatief:** Studio Noord: vier pijlers, één cluster eruit. Een bevestiging reist van Drie toetsen naar Pijlerdocument. Een fout reist van Drie toetsen naar Geparkeerd. Pijlerdocument wordt gelukt. Geparkeerd wordt een waarschuwing.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het onderwerp waar je het meest enthousiast over bent, wordt alleen gevraagd door klanten die al klant zijn. Wordt het een pijler?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers, assistent, clusters, toets, geschrapt |

**Keuze:** Toets 1 haalt het niet. Wat doe je ermee?

- **Geen pijler: het is servicecontent of een incidenteel onderwerp** ✓ — Als alleen bestaande klanten het vragen, is het servicecontent. Nuttig, geen pijler. Je mag er best over schrijven, maar het komt niet elke maand terug. *(speelt 5 gebeurtenissen)*
- **Wel een pijler: je enthousiasme en je eigen materiaal wegen zwaarder** ✗ — Een pijler gaat over wat klanten vóór ze kopen vragen. Twee keer ja is parkeren, en de pijn zit juist in wat je weghaalt. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Inbox en offertes, Twintig klantvragen, Pijlerdocument, Assistent, Clusters, Drie toetsen, Geparkeerd.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Inbox en offertes → Twintig klantvragen, Twintig klantvragen → Assistent, Twintig klantvragen → Clusters, Clusters → Drie toetsen, Drie toetsen → Pijlerdocument, Drie toetsen → Geparkeerd, Twintig klantvragen · Pijlerdocument

**Uitleg**

Een pijler zit in de overlap van wat klanten vragen, wat jij verkoopt en waar jij eigen materiaal over hebt. Drie tot vijf pijlers; alles buiten de pijlers is afleiding. Formuleer pijlers in de woorden van de klant, niet in jouw vakjargon. Het pijlerdocument is de bovenste laag van je contentsysteem en wordt elk kwartaal herzien.

**Meetwaarden:** Tijd = 25 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, vragen, pijlers, assistent, clusters, toets, geschrapt |
| 120 | travel | `inbox>vragen` | 1300 | 1× request |
| 380 | travel | `vragen>assistent` | 1300 | 1× request |
| 640 | travel | `vragen>clusters` | 1300 | 1× request |
| 900 | travel | `clusters>toets` | 1300 | 1× request |
| 1160 | travel | `toets>pijlers` | 1300 | 1× request |
| 1420 | travel | `toets>geschrapt` | 1300 | 1× request |
| 1680 | state | `inbox` | 0 | ok |
| 1680 | state | `vragen` | 0 | ok |
| 1680 | state | `clusters` | 0 | ok |
| 1680 | state | `toets` | 0 | ok |
| 1680 | state | `pijlers` | 0 | ok |
| 1680 | state | `geschrapt` | 0 | idle |
| 1680 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Inbox en offertes naar Twintig klantvragen. Een vraag reist van Twintig klantvragen naar Assistent. Een vraag reist van Twintig klantvragen naar Clusters. Een vraag reist van Clusters naar Drie toetsen. Een vraag reist van Drie toetsen naar Pijlerdocument. Een vraag reist van Drie toetsen naar Geparkeerd. Twintig klantvragen hoort bij Pijlerdocument. Inbox en offertes wordt gelukt. Twintig klantvragen wordt gelukt. Clusters wordt gelukt. Drie toetsen wordt gelukt. Pijlerdocument wordt gelukt. Geparkeerd wordt rustig. Assistent wordt rustig.
