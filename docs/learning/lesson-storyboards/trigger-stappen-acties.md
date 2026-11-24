# Storyboard — Eén model, drie assen

Scène `trigger-stappen-acties` · versie 1 · les: ai-automatiseren/n8n-make-en-zapier-achtige-platforms · Automatiseren met AI, n8n & Make · module "No-code automatisering"

Gegenereerd uit `src/content/scenes/trigger-stappen-acties.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat alle no-code platforms gemeen hebben, zodat je er maar één hoeft te leren.
- De drie assen waarop ze echt verschillen: hosting, prijsmodel, flexibiliteit.
- Hoe je kiest op basis van je eisen, niet op basis van de demo.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `trigger` | Trigger | Trigger | iets gebeurt | (-7.28, 1.91) | — |
| `acties` | Workflow | Acties | haal op, bewerk, beslis, verstuur | (-4.22, -1.16) | — |
| `hosting` | Server | Hosting | waar staan je gegevens? | (-1.16, -4.22) | — |
| `prijs` | Spreadsheet | Prijsmodel | per taak, per uitvoering, vast | (1.91, -7.28) | — |
| `flex` | API | Flexibiliteit | HTTP- en code-stap | (5.75, -0.37) | — |
| `systeem` | CRM | Jouw systemen | formulier, CRM, mail, boekhouding | (2.69, 2.69) | — |
| `keuze` | Beslissing | Keuze | voor minstens een jaar | (-0.37, 5.75) | — |

## Verbindingen

`trigger` → `acties` · `acties` → `hosting` · `acties` → `prijs` · `acties` → `flex` · `flex` → `systeem` · `systeem` → `flex` · `hosting` → `keuze` · `flex` → `keuze` · `prijs` → `keuze`

## Stappen

### 1. Onder elke naam zit hetzelfde model

**Soort:** Idee · **duur tijdlijn:** 3222 ms · **wat verandert:** Trigger, Acties, Trigger → Acties

**Uitleg**

Een workflow is een keten van blokken: eerst een trigger, dan acties. Gegevens stromen van blok naar blok als velden. n8n zegt nodes en workflow, Make zegt modules en scenario, Zapier zegt triggers en actions in een Zap. Zelfde ding, andere woorden. Je zes blokken uit module 1 passen overal in.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `trigger` | 560 | van below |
| 90 | enter | `acties` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, acties |
| 398 | draw | `trigger>acties` | 555 |  |
| 953 | travel | `trigger>acties` | 2189 | 1× event |
| 3222 | state | `trigger` | 0 | ok |

**Tekstalternatief:** Onder elke naam zit hetzelfde model. Verschijnt: Trigger, Acties. Een gebeurtenis reist van Trigger naar Acties. Trigger wordt gelukt.

### 2. As 1: hosting

**Soort:** Techniek · **duur tijdlijn:** 3129 ms · **wat verandert:** Hosting, Acties → Hosting

**Uitleg**

Waar draait de workflow en waar staan de gegevens die erdoorheen gaan? Bij een cloud-platform buiten je eigen beheer. Verwerk je klantgegevens, personeelsgegevens of medische informatie, dan is dit geen voorkeur maar een eis uit de AVG. Zelf hosten geeft die controle, tegen de prijs van beheer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `hosting` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, acties, hosting |
| 308 | draw | `acties>hosting` | 555 |  |
| 863 | travel | `acties>hosting` | 2186 | 1× data |
| 3129 | state | `hosting` | 0 | warn |

**Tekstalternatief:** As 1: hosting. Verschijnt: Hosting. Een pakketje data reist van Acties naar Hosting. Hosting wordt een waarschuwing.

### 3. As 2: prijsmodel

**Soort:** Techniek · **duur tijdlijn:** 5453 ms · **wat verandert:** Prijsmodel, Acties → Prijsmodel

**Uitleg**

Per taak of operatie (elke stap telt), per uitvoering (elke start telt) of vast per maand. Een workflow van twaalf stappen die 500 keer per maand draait, is 6.000 operaties of 500 uitvoeringen. Reken per verwerking, niet per maand, en reken ook een drukke maand door.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `prijs` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, acties, hosting, prijs |
| 308 | draw | `acties>prijs` | 690 |  |
| 998 | travel | `acties>prijs` | 4375 | 1× data |
| 5453 | state | `prijs` | 0 | ok |
| 5453 | state | `hosting` | 0 | ok |

**Tekstalternatief:** As 2: prijsmodel. Verschijnt: Prijsmodel. Een pakketje data reist van Acties naar Prijsmodel. Prijsmodel wordt gelukt. Hosting wordt gelukt.

### 4. As 3: flexibiliteit

**Soort:** Techniek · **duur tijdlijn:** 10620 ms · **wat verandert:** Flexibiliteit, Jouw systemen, Acties → Flexibiliteit, Flexibiliteit → Jouw systemen, Jouw systemen → Flexibiliteit

**Uitleg**

Hoe ver kom je zonder developer? Zodra jouw systeem niet in de lijst kant-en-klare koppelingen staat, heb je een generieke HTTP-stap nodig die met de API praat, en soms een code-stap voor een bewerking die niet in een blokje past. Je gebruikt vijf koppelingen, geen zesduizend: controleer of jouw vijf erbij zitten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `flex` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, acties, hosting, prijs, flex, systeem |
| 398 | draw | `acties>flex` | 657 |  |
| 1055 | travel | `acties>flex` | 3843 | 1× request |
| 4978 | draw | `flex>systeem` | 555 |  |
| 5533 | travel | `flex>systeem` | 2186 | 1× request |
| 7799 | draw | `systeem>flex` | 555 |  |
| 8354 | travel | `systeem>flex` | 2186 | 1× response |
| 10620 | state | `flex` | 0 | ok |
| 10620 | state | `systeem` | 0 | ok |

**Tekstalternatief:** As 3: flexibiliteit. Verschijnt: Flexibiliteit, Jouw systemen. Een vraag reist van Acties naar Flexibiliteit. Een vraag reist van Flexibiliteit naar Jouw systemen. Een antwoord reist van Jouw systemen naar Flexibiliteit. Flexibiliteit wordt gelukt. Jouw systemen wordt gelukt.

### 5. Kiezen in deze volgorde

**Soort:** Voorbeeld · **duur tijdlijn:** 16333 ms · **wat verandert:** Keuze, Hosting → Keuze, Flexibiliteit → Keuze, Prijsmodel → Keuze

**Uitleg**

Begin bij de eis, tel je verwerkingen, controleer je systemen, bouw hetzelfde proefje in twee tools, kies en blijf minstens een jaar. Van Dijk verwerkt adressen en foto's van meterkasten; de planningssoftware had geen koppeling, wel een API. Hosting plus die API gaf de doorslag: zelf hosten met een HTTP-stap.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `keuze` | 560 | van below |
| 0 | focus | `camera` | 900 | op trigger, acties, hosting, prijs, flex, systeem, keuze |
| 308 | draw | `hosting>keuze` | 657 |  |
| 965 | travel | `hosting>keuze` | 3843 | 1× data |
| 4888 | draw | `flex>keuze` | 689 |  |
| 5577 | travel | `flex>keuze` | 4371 | 1× data |
| 10028 | draw | `prijs>keuze` | 757 |  |
| 10785 | travel | `prijs>keuze` | 5468 | 1× data |
| 16333 | state | `keuze` | 0 | ok |

**Tekstalternatief:** Kiezen in deze volgorde. Verschijnt: Keuze. Een pakketje data reist van Hosting naar Keuze. Een pakketje data reist van Flexibiliteit naar Keuze. Een pakketje data reist van Prijsmodel naar Keuze. Keuze wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt storingsmeldingen met klantadressen en telefoonnummers verwerken. Waar begint je platformkeuze?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, acties, hosting, prijs, flex, systeem, keuze |

**Keuze:** Wat kijk je als eerste na?

- **Bij de eis: is er een self-hosted of open-source optie?** ✓ — Gegevenslocatie is een eis die vóór prijs en gemak komt. Die beperkt je keuze voordat je naar iets anders kijkt. *(speelt 3 gebeurtenissen)*
- **Bij het aantal koppelingen en de prijs** ✗ — Je gebruikt een handvol koppelingen en de prijs is bij vijftien meldingen per week nergens groot. De eis bepaalt, de rest volgt. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Trigger, Acties, Hosting, Prijsmodel, Flexibiliteit, Jouw systemen, Keuze.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 7668 ms · **wat verandert:** Trigger → Acties, Acties → Hosting, Acties → Prijsmodel, Acties → Flexibiliteit, Flexibiliteit → Jouw systemen, Jouw systemen → Flexibiliteit, Hosting → Keuze, Flexibiliteit → Keuze, Prijsmodel → Keuze

**Uitleg**

Alle platforms bouwen dezelfde keten van trigger en acties. Ze verschillen op drie assen: hosting, prijsmodel en flexibiliteit. Gegevenslocatie is een eis die vóór prijs en gemak komt. Bouw hetzelfde proefje in twee tools, kies, en blijf minstens een jaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op trigger, acties, hosting, prijs, flex, systeem, keuze |
| 120 | travel | `trigger>acties` | 2189 | 1× request |
| 380 | travel | `acties>hosting` | 2186 | 1× request |
| 640 | travel | `acties>prijs` | 4375 | 1× request |
| 900 | travel | `acties>flex` | 3843 | 1× request |
| 1160 | travel | `flex>systeem` | 2186 | 1× request |
| 1420 | travel | `systeem>flex` | 2186 | 1× request |
| 1680 | travel | `hosting>keuze` | 3843 | 1× request |
| 1940 | travel | `flex>keuze` | 4371 | 1× request |
| 2200 | travel | `prijs>keuze` | 5468 | 1× request |
| 2460 | state | `keuze` | 0 | ok |
| 2460 | state | `hosting` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Trigger naar Acties. Een vraag reist van Acties naar Hosting. Een vraag reist van Acties naar Prijsmodel. Een vraag reist van Acties naar Flexibiliteit. Een vraag reist van Flexibiliteit naar Jouw systemen. Een vraag reist van Jouw systemen naar Flexibiliteit. Een vraag reist van Hosting naar Keuze. Een vraag reist van Flexibiliteit naar Keuze. Een vraag reist van Prijsmodel naar Keuze. Keuze wordt gelukt. Hosting wordt gelukt.
