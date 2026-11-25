# Storyboard — Bewaartermijnen en rechten

Scène `bewaartermijnen-en-rechten` · versie 1 · les: ai-operating-system/bewaartermijnen-en-rechten · AI Operating System voor je bedrijf · module "Privacy en beveiliging"

Gegenereerd uit `src/content/scenes/bewaartermijnen-en-rechten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Op welke vier plekken gegevens in een AI-tool achterblijven, en hoe lang.
- Welke rechten klanten en medewerkers hebben, en wat dat betekent voor wat je in een tool zet.
- De twaalf vragen die je een leverancier stelt vóór je tekent.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `geschiedenis` | Chat | Chatgeschiedenis | zolang je het bewaart | (-12.8, -3.2) | — |
| `uploads` | Map | Uploads en geheugen | twaalf klantprojecten | (-8, -8) | — |
| `training` | Taalmodel | Training | alleen als dat aanstaat | (-3.2, -12.8) | — |
| `logs` | Server | Logs leverancier | termijn verschilt per tool | (7.2, -7.2) | — |
| `eigenaar` | Ondernemer | Jouw bedrijf | Studio Noord, eigenaar | (2.4, -2.4) | — |
| `klant` | Klant | Oud-klant | vraagt om inzage | (-2.4, 2.4) | — |
| `vragen` | Test | Twaalf vragen | vóór je tekent | (8, 8) | — |

## Verbindingen

`eigenaar` → `geschiedenis` · `eigenaar` → `uploads` · `eigenaar` → `logs` · `eigenaar` → `training` · `klant` → `eigenaar` · `vragen` → `logs`

## Stappen

### 1. Wat je invoert, blijft staan

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Jouw bedrijf, Chatgeschiedenis, Uploads en geheugen, Logs leverancier, Training

**Uitleg**

De meeste mensen denken bij een AI-tool aan het gesprek van nu. Maar wat je invoert, blijft staan: in je chatgeschiedenis, in geüploade bestanden, in het geheugen van de assistent, en in de logs van de leverancier. Als je niet weet waar het staat, kun je het niet vinden, en dus ook niet verwijderen.
Ook deze les is educatief, geen juridisch advies.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eigenaar` | 560 | van below |
| 90 | enter | `geschiedenis` | 560 | van below |
| 180 | enter | `uploads` | 560 | van below |
| 270 | enter | `logs` | 560 | van below |
| 360 | enter | `training` | 560 | van below |
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training |

**Tekstalternatief:** Wat je invoert, blijft staan. Verschijnt: Jouw bedrijf, Chatgeschiedenis, Uploads en geheugen, Logs leverancier, Training.

### 2. Chatgeschiedenis en uploads: onder jouw controle

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Jouw bedrijf → Chatgeschiedenis, Jouw bedrijf → Uploads en geheugen

**Uitleg**

Zakelijke omgevingen hebben vaak beheerdersinstellingen voor hoe lang gesprekken bewaard blijven; sommige verwijderen automatisch na een periode. Geüploade bestanden en het geheugen van een assistent blijven staan tot iemand ze weghaalt. Een project waarin een jaar aan klantbriefings zit, is een gegevensverzameling met een bewaartermijn, ook al voelt het niet zo.

> **Eigen bewaartermijn: korter dan je denkt.** De AVG zegt: niet langer dan nodig voor het doel. Een werkafspraak als 'gesprekken met klantgegevens verwijderen we na dertig dagen; projecten met klantmateriaal ruimen we op bij afronding van de opdracht' is concreet, haalbaar en verdedigbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training |
| 120 | draw | `eigenaar>geschiedenis` | 600 |  |
| 720 | travel | `eigenaar>geschiedenis` | 1300 | 1× data |
| 2100 | draw | `eigenaar>uploads` | 600 |  |
| 2700 | travel | `eigenaar>uploads` | 1300 | 1× data |
| 4080 | state | `geschiedenis` | 0 | ok |
| 4080 | state | `uploads` | 0 | warn |

**Tekstalternatief:** Chatgeschiedenis en uploads: onder jouw controle. Een pakketje data reist van Jouw bedrijf naar Chatgeschiedenis. Een pakketje data reist van Jouw bedrijf naar Uploads en geheugen. Chatgeschiedenis wordt gelukt. Uploads en geheugen wordt een waarschuwing.

### 3. Logs en training: via de overeenkomst, en uitzetten

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Jouw bedrijf → Logs leverancier, Jouw bedrijf → Training

**Uitleg**

Leveranciers bewaren invoer vaak een beperkte tijd, bijvoorbeeld om misbruik te kunnen onderzoeken, ook als je zelf het gesprek hebt verwijderd. De termijn verschilt per leverancier en per abonnement. Dit hoort in je verwerkersovereenkomst te staan. Staat het er niet, vraag het.
Training is het punt waar het misging bij de gratis accounts in je register. In een zakelijke omgeving kun je het meestal uitzetten of staat het standaard uit. Controleer het, neem het niet aan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training |
| 120 | draw | `eigenaar>logs` | 600 |  |
| 720 | travel | `eigenaar>logs` | 1300 | 1× data |
| 2100 | draw | `eigenaar>training` | 600 |  |
| 2700 | travel | `eigenaar>training` | 1300 | 1× data |
| 4080 | state | `logs` | 0 | warn |
| 4080 | state | `training` | 0 | warn |

**Tekstalternatief:** Logs en training: via de overeenkomst, en uitzetten. Een pakketje data reist van Jouw bedrijf naar Logs leverancier. Een pakketje data reist van Jouw bedrijf naar Training. Logs leverancier wordt een waarschuwing. Training wordt een waarschuwing.

### 4. Rechten van betrokkenen

**Soort:** Techniek · **duur tijdlijn:** 4828 ms · **wat verandert:** Oud-klant, Oud-klant → Jouw bedrijf, Jouw bedrijf → Uploads en geheugen

**Uitleg**

Klanten, medewerkers en anderen van wie je gegevens verwerkt, hebben onder de AVG onder meer recht op inzage, rectificatie, verwijdering, beperking, bezwaar en overdraagbaarheid. Als iemand vraagt wat je van hem hebt, moet je het kunnen vinden, ook in de AI-tool. Vraagt iemand verwijdering, dan moet je het kunnen weghalen, ook uit projecten en geheugen.
Hier zit ook de reden dat training uit moet staan. Gegevens die in een model zijn verwerkt, haal je er niet meer uit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training, klant |
| 308 | highlight | `klant` | 260 | aan |
| 308 | draw | `klant>eigenaar` | 600 |  |
| 908 | travel | `klant>eigenaar` | 1300 | 1× request |
| 2288 | travel | `eigenaar>uploads` | 1300 | 1× request |
| 3668 | state | `uploads` | 0 | warn |
| 3668 | state | `training` | 0 | error |
| 4568 | highlight | `klant` | 260 | uit |

**Tekstalternatief:** Rechten van betrokkenen. Verschijnt: Oud-klant. Een vraag reist van Oud-klant naar Jouw bedrijf. Een vraag reist van Jouw bedrijf naar Uploads en geheugen. Uploads en geheugen wordt een waarschuwing. Training wordt een fout.

### 5. Twaalf vragen vóór je tekent

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Twaalf vragen, Twaalf vragen · Logs leverancier

**Uitleg**

Verwerkersovereenkomst, opslaglocatie, gebruik voor training, bewaartermijnen, wie kan inzien, sub-verwerkers, verwijderen, exporteren, beveiliging, melding van een datalek, wat er gebeurt als je opzegt, en wat je als beheerder kunt zien. Stel ze vóór je tekent, en opnieuw als je overstapt op een ander abonnement.
Vraag tien verdient toelichting: moet jij een datalek melden bij de Autoriteit Persoonsgegevens, dan geldt in beginsel 72 uur na ontdekking. Dat lukt alleen als je leverancier je snel informeert.

> **Eén map per leverancier.** Verwerkersovereenkomst, de antwoorden op de twaalf vragen, de datum, en wie het heeft gecontroleerd. Bij de halfjaarlijkse herziening van het A4 loop je de map langs.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training, klant, vragen |
| 308 | highlight | `vragen` | 260 | aan |
| 308 | draw | `vragen>logs` | 600 |  |
| 1028 | state | `vragen` | 0 | ok |
| 1028 | state | `logs` | 0 | ok |
| 1928 | highlight | `vragen` | 260 | uit |

**Tekstalternatief:** Twaalf vragen vóór je tekent. Verschijnt: Twaalf vragen. Twaalf vragen hoort bij Logs leverancier. Twaalf vragen wordt gelukt. Logs leverancier wordt gelukt.

### 6. Studio Noord: twaalf projecten in de assistent

**Soort:** Voorbeeld · **duur tijdlijn:** 4040 ms · **wat verandert:** Oud-klant → Jouw bedrijf, Jouw bedrijf → Uploads en geheugen

**Uitleg**

Studio Noord had na een jaar twaalf projecten in de assistent, één per klant, met briefings, plattegronden en gespreksnotities. Drie van die klanten waren al een half jaar afgerond. Een oud-klant vroeg welke gegevens de studio nog had. De eigenaar vond de mails en de offertes in het CRM, en pas na een dag ook het project in de assistent.

> **Wat er sindsdien in het A4 staat.** Project opruimen is onderdeel van de opleveringschecklist, en de beheerder controleert elk kwartaal welke projecten nog openstaan. Het antwoord op de vraag over logs stond niet in de verwerkersovereenkomst en kwam per mail. Die mail zit nu in de map.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training, klant, vragen |
| 120 | highlight | `uploads` | 260 | aan |
| 120 | travel | `klant>eigenaar` | 1300 | 1× request |
| 1500 | travel | `eigenaar>uploads` | 1300 | 1× request |
| 2880 | state | `uploads` | 0 | ok |
| 2880 | state | `klant` | 0 | ok |
| 2880 | state | `vragen` | 0 | ok |
| 3780 | highlight | `uploads` | 260 | uit |

**Tekstalternatief:** Studio Noord: twaalf projecten in de assistent. Een vraag reist van Oud-klant naar Jouw bedrijf. Een vraag reist van Jouw bedrijf naar Uploads en geheugen. Uploads en geheugen wordt gelukt. Oud-klant wordt gelukt. Twaalf vragen wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je verwijdert een gesprek met klantgegevens uit je chatgeschiedenis. Is het daarmee overal weg?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training, klant, vragen |

**Keuze:** Gesprek verwijderd. Overal weg?

- **Nee: logs, gedeelde projecten of geheugen kunnen het nog bevatten** ✓ — De leverancier kan logs nog een periode bewaren, en gedeelde projecten of geheugen kunnen de gegevens ook nog bevatten. *(speelt 8 gebeurtenissen)*
- **Ja: weg uit de geschiedenis is weg** ✗ — Invoer blijft op vier plekken. De chatgeschiedenis is er maar één van; logs bij de leverancier beheer je via de overeenkomst. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jouw bedrijf, Chatgeschiedenis, Uploads en geheugen, Logs leverancier, Training, Oud-klant, Twaalf vragen.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Jouw bedrijf → Chatgeschiedenis, Jouw bedrijf → Uploads en geheugen, Jouw bedrijf → Logs leverancier, Jouw bedrijf → Training, Oud-klant → Jouw bedrijf, Twaalf vragen · Logs leverancier

**Uitleg**

Invoer blijft op vier plekken: chatgeschiedenis, uploads en geheugen, logs bij de leverancier, en training als dat aanstaat. Betrokkenen hebben rechten op inzage en verwijdering; je moet dus kunnen vinden en weghalen wat je in een tool hebt gezet. Een eigen bewaartermijn is concreet en kort. Twaalf vragen vóór je tekent, antwoorden in één map, jaarlijks nalopen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op eigenaar, geschiedenis, uploads, logs, training, klant, vragen |
| 120 | travel | `eigenaar>geschiedenis` | 1300 | 1× request |
| 380 | travel | `eigenaar>uploads` | 1300 | 1× request |
| 640 | travel | `eigenaar>logs` | 1300 | 1× request |
| 900 | travel | `eigenaar>training` | 1300 | 1× request |
| 1160 | travel | `klant>eigenaar` | 1300 | 1× request |
| 1420 | state | `geschiedenis` | 0 | ok |
| 1420 | state | `uploads` | 0 | ok |
| 1420 | state | `logs` | 0 | ok |
| 1420 | state | `training` | 0 | warn |
| 1420 | state | `vragen` | 0 | ok |
| 1420 | state | `klant` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Jouw bedrijf naar Chatgeschiedenis. Een vraag reist van Jouw bedrijf naar Uploads en geheugen. Een vraag reist van Jouw bedrijf naar Logs leverancier. Een vraag reist van Jouw bedrijf naar Training. Een vraag reist van Oud-klant naar Jouw bedrijf. Twaalf vragen hoort bij Logs leverancier. Chatgeschiedenis wordt gelukt. Uploads en geheugen wordt gelukt. Logs leverancier wordt gelukt. Training wordt een waarschuwing. Twaalf vragen wordt gelukt. Oud-klant wordt gelukt.
