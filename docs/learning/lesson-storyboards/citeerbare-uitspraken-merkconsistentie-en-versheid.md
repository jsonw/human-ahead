# Storyboard — Wat een fragment moet overleven

Scène `citeerbare-uitspraken-merkconsistentie-en-versheid` · versie 1 · les: seo-geo-ai-search/citeerbare-uitspraken-merkconsistentie-en-versheid · SEO + GEO: gevonden worden in Google én AI · module "GEO: Generative Engine Optimization"

Gegenereerd uit `src/content/scenes/citeerbare-uitspraken-merkconsistentie-en-versheid.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een zin citeerbaar maakt, en hoe je er een schrijft.
- Waarom merkconsistentie een inhoudelijk principe is, niet een huisstijlkwestie.
- Wat versheid wel en niet betekent, en hoe je het zichtbaar maakt zonder nepdatums.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `pagina` | Artikel | Jouw pagina | warmtepomppagina | (-9.7, 2.9) | — |
| `zin` | Fragmenten | Citeerbare zin | staat op zichzelf | (-5.5, -1.3) | — |
| `systeem` | AI-assistent | Antwoordmachine |  | (-1.3, -5.5) | — |
| `antwoord` | Antwoord | Antwoord | met of zonder link | (2.9, -9.7) | — |
| `linkedin` | Chat | LinkedIn | zelfde woorden | (7.6, -0.8) | — |
| `kaart` | Map | Entiteitskaart | drie kernuitspraken | (3.4, 3.4) | — |
| `datum` | Agenda | Bijgewerkt | en wat er veranderde | (-0.8, 7.6) | — |

## Verbindingen

`pagina` → `zin` · `zin` → `systeem` · `systeem` → `antwoord` · `kaart` → `pagina` · `kaart` → `linkedin` · `linkedin` → `systeem` · `datum` → `pagina`

## Stappen

### 1. Systemen nemen fragmenten over

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Jouw pagina, Antwoordmachine, Antwoord

**Uitleg**

Een antwoordmachine neemt geen pagina's over. Hij neemt fragmenten over: een zin, een definitie, een cijfer met context. Als je pagina geen enkele zin bevat die op zichzelf staat, is er niets om te pakken. Dan kan het systeem je wel begrijpen en zelfs geloven, maar niet citeren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 180 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, antwoord |
| 488 | state | `pagina` | 0 | warn |

**Tekstalternatief:** Systemen nemen fragmenten over. Verschijnt: Jouw pagina, Antwoordmachine, Antwoord. Jouw pagina wordt een waarschuwing.

### 2. Vier eigenschappen van een citeerbare zin

**Soort:** Idee · **duur tijdlijn:** 2288 ms · **wat verandert:** Citeerbare zin, Jouw pagina → Citeerbare zin

**Uitleg**

Hij staat op zichzelf: geen "zoals hierboven uitgelegd", geen "dit" dat naar een vorige zin verwijst. Hij is stellig: een oordeel of een feit; voorzichtigheid hoort in de zin zelf, als afbakening, niet als vaagheid. Hij is onderbouwd of onderbouwbaar: een cijfer, een voorwaarde, een reden. Hij is kort genoeg om over te nemen: één gedachte.

> **Citeerbaar.** "Een warmtepomp is in een woning met een energielabel C of beter meestal rendabel zonder extra isolatie. Bij label E of slechter is eerst isoleren bijna altijd goedkoper dan een grotere pomp."

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zin` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, antwoord, zin |
| 308 | draw | `pagina>zin` | 600 |  |
| 908 | travel | `pagina>zin` | 1300 | 1× data |
| 2288 | state | `pagina` | 0 | idle |
| 2288 | state | `zin` | 0 | ok |

**Tekstalternatief:** Vier eigenschappen van een citeerbare zin. Verschijnt: Citeerbare zin. Een pakketje data reist van Jouw pagina naar Citeerbare zin. Jouw pagina wordt rustig. Citeerbare zin wordt gelukt.

### 3. Drie tot vijf per pagina, op de juiste plekken

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Citeerbare zin → Antwoordmachine, Antwoordmachine → Antwoord

**Uitleg**

Waar deze zinnen horen: bovenaan de pagina (het directe antwoord), als eerste zin van elke sectie, en in een definitieblok als je een begrip uitlegt. Niet elke zin hoeft citeerbaar te zijn. De citeerbare versie kan een systeem overnemen zonder iets uit te leggen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, zin, systeem, antwoord |
| 120 | draw | `zin>systeem` | 600 |  |
| 720 | travel | `zin>systeem` | 1300 | 1× data |
| 2100 | draw | `systeem>antwoord` | 600 |  |
| 2700 | travel | `systeem>antwoord` | 1300 | 1× response |
| 4080 | state | `systeem` | 0 | ok |
| 4080 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Drie tot vijf per pagina, op de juiste plekken. Een pakketje data reist van Citeerbare zin naar Antwoordmachine. Een antwoord reist van Antwoordmachine naar Antwoord. Antwoordmachine wordt gelukt. Antwoord wordt gelukt.

### 4. Merkconsistentie: overal hetzelfde verhaal

**Soort:** Techniek · **duur tijdlijn:** 3818 ms · **wat verandert:** Entiteitskaart, LinkedIn, Entiteitskaart · Jouw pagina, Entiteitskaart · LinkedIn, LinkedIn → Antwoordmachine

**Uitleg**

Zegt je bedrijf overal hetzelfde over wat het vindt en hoe het werkt? Als je iets een "warmteverliesberekening" noemt op je site, noem het dan niet "een scan" op LinkedIn en "de opname" in je offertes. Een systeem dat uit meerdere bronnen één beeld opbouwt, krijgt anders een onscherp beeld. Een klant ook.

> **Eén document, drie zinnen.** Breid je entiteitskaart uit met drie kernuitspraken: wat je gelooft over je vak, hoe je werkt, en wat je anders doet. Elke tekst die naar buiten gaat, bevat minstens één van de drie, letterlijk of bijna letterlijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kaart` | 560 | van below |
| 90 | enter | `linkedin` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, antwoord, zin, kaart, linkedin |
| 398 | draw | `kaart>pagina` | 600 |  |
| 1118 | draw | `kaart>linkedin` | 600 |  |
| 1838 | draw | `linkedin>systeem` | 600 |  |
| 2438 | travel | `linkedin>systeem` | 1300 | 1× data |
| 3818 | state | `kaart` | 0 | ok |
| 3818 | state | `linkedin` | 0 | ok |

**Tekstalternatief:** Merkconsistentie: overal hetzelfde verhaal. Verschijnt: Entiteitskaart, LinkedIn. Entiteitskaart hoort bij Jouw pagina. Entiteitskaart hoort bij LinkedIn. Een pakketje data reist van LinkedIn naar Antwoordmachine. Entiteitskaart wordt gelukt. LinkedIn wordt gelukt.

### 5. Versheid: zichtbaar onderhoud

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Bijgewerkt, Bijgewerkt · Jouw pagina

**Uitleg**

Versheid betekent niet dat je elke week moet publiceren, en zeker niet dat je de datum op oude pagina's aanpast. Het betekent: zichtbaar dat de pagina onderhouden wordt. Een datum van laatste bewerking die klopt, cijfers met een jaartal erbij, een regel over wat er echt veranderde.
Een praktische routine: één keer per kwartaal je tien belangrijkste pagina's doorlopen. Wat verandert, pas je aan en dateer je. Wat niet verandert, laat je staan.

> **Geen nepdatums.** Systemen vergelijken versies; een nieuwe datum op identieke tekst is precies het soort signaal dat wantrouwen oproept. Ook bij mensen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `datum` | 560 | van below |
| 0 | focus | `camera` | 900 | op datum, pagina, zin |
| 308 | draw | `datum>pagina` | 600 |  |
| 1028 | state | `datum` | 0 | ok |

**Tekstalternatief:** Versheid: zichtbaar onderhoud. Verschijnt: Bijgewerkt. Bijgewerkt hoort bij Jouw pagina. Bijgewerkt wordt gelukt.

### 6. Van Dijk: zelfde woorden, drie kanalen

**Soort:** Voorbeeld · **duur tijdlijn:** 6920 ms · **wat verandert:** Jouw pagina → Citeerbare zin, Entiteitskaart · LinkedIn, Citeerbare zin → Antwoordmachine, LinkedIn → Antwoordmachine, Antwoordmachine → Antwoord

**Uitleg**

De warmtepomppagina van Van Dijk had het antwoord bovenaan en de cijfers uit veertig projecten, maar geen enkele zin die een systeem letterlijk kon overnemen: alles stond in alinea's die naar elkaar verwezen. De monteur formuleerde vier uitspraken opnieuw, los van hun alinea.
Eén ervan werd de eerste zin van de sectie over oudere woningen, de tekst van een LinkedIn-post en een regel in de offerte-toelichting. Onderaan de pagina kwam één regel: "Cijfers bijgewerkt na afronding van de projecten tot en met het tweede kwartaal van 2026."

> **De zin.** "Bij een tussenwoning uit de jaren zeventig met dubbel glas en dakisolatie is een hybride warmtepomp bijna altijd rendabel; volledig elektrisch pas na het vervangen van de radiatoren."

**Meetwaarden:** Herschreven uitspraken = 4

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, antwoord, zin, kaart, linkedin, datum |
| 120 | highlight | `zin` | 260 | aan |
| 120 | travel | `pagina>zin` | 1300 | 1× data |
| 1620 | travel | `zin>systeem` | 1300 | 1× data |
| 3000 | travel | `linkedin>systeem` | 1300 | 1× data |
| 4380 | travel | `systeem>antwoord` | 1300 | 1× response |
| 5760 | state | `zin` | 0 | ok |
| 5760 | state | `linkedin` | 0 | ok |
| 5760 | state | `datum` | 0 | ok |
| 5760 | state | `antwoord` | 0 | ok |
| 6660 | highlight | `zin` | 260 | uit |

**Tekstalternatief:** Van Dijk: zelfde woorden, drie kanalen. Een pakketje data reist van Jouw pagina naar Citeerbare zin. Entiteitskaart hoort bij LinkedIn. Een pakketje data reist van Citeerbare zin naar Antwoordmachine. Een pakketje data reist van LinkedIn naar Antwoordmachine. Een antwoord reist van Antwoordmachine naar Antwoord. Citeerbare zin wordt gelukt. LinkedIn wordt gelukt. Bijgewerkt wordt gelukt. Antwoord wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Wat is het verschil tussen versheid tonen en datums manipuleren?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, antwoord, zin, kaart, linkedin, datum |

**Keuze:** Je wilt dat je pagina's actueel ogen. Wat doe je?

- **De datum alleen aanpassen bij een echte wijziging, en noteren wat veranderde** ✓ — Dat is versheid tonen: zichtbaar onderhoud. Voor onderwerpen waar de werkelijkheid verandert, is dat een signaal van betrouwbaarheid. *(speelt 5 gebeurtenissen)*
- **Elk kwartaal alle publicatiedatums automatisch op vandaag zetten** ✗ — Dat is manipuleren. Systemen kunnen versies vergelijken en lezen een nieuwe datum op ongewijzigde tekst als wantrouwenssignaal. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jouw pagina, Antwoordmachine, Antwoord, Citeerbare zin, Entiteitskaart, LinkedIn, Bijgewerkt.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Jouw pagina → Citeerbare zin, Citeerbare zin → Antwoordmachine, Antwoordmachine → Antwoord, Entiteitskaart · Jouw pagina, Entiteitskaart · LinkedIn, LinkedIn → Antwoordmachine, Bijgewerkt · Jouw pagina

**Uitleg**

Systemen citeren fragmenten, geen pagina's. Drie tot vijf zinnen per pagina moeten los kunnen staan. Citeerbaar: op zichzelf, stellig, onderbouwd, één gedachte. Merkconsistentie: dezelfde kernboodschappen en termen op elk kanaal, vastgelegd in drie zinnen. Versheid is zichtbaar onderhoud, niet een nieuwe datum op oude tekst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, antwoord, zin, kaart, linkedin, datum |
| 120 | travel | `pagina>zin` | 1300 | 1× request |
| 380 | travel | `zin>systeem` | 1300 | 1× request |
| 640 | travel | `systeem>antwoord` | 1300 | 1× request |
| 900 | travel | `linkedin>systeem` | 1300 | 1× request |
| 1160 | state | `pagina` | 0 | ok |
| 1160 | state | `zin` | 0 | ok |
| 1160 | state | `systeem` | 0 | ok |
| 1160 | state | `antwoord` | 0 | ok |
| 1160 | state | `linkedin` | 0 | ok |
| 1160 | state | `kaart` | 0 | ok |
| 1160 | state | `datum` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Jouw pagina naar Citeerbare zin. Een vraag reist van Citeerbare zin naar Antwoordmachine. Een vraag reist van Antwoordmachine naar Antwoord. Entiteitskaart hoort bij Jouw pagina. Entiteitskaart hoort bij LinkedIn. Een vraag reist van LinkedIn naar Antwoordmachine. Bijgewerkt hoort bij Jouw pagina. Jouw pagina wordt gelukt. Citeerbare zin wordt gelukt. Antwoordmachine wordt gelukt. Antwoord wordt gelukt. LinkedIn wordt gelukt. Entiteitskaart wordt gelukt. Bijgewerkt wordt gelukt.
