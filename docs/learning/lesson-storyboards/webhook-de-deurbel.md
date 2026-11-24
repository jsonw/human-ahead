# Storyboard — Webhooks: de deurbel

Scène `webhook-de-deurbel` · versie 1 · les: ai-automatiseren/webhooks-de-deurbel · Automatiseren met AI, n8n & Make · module "Webhooks en API's"

Gegenereerd uit `src/content/scenes/webhook-de-deurbel.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een webhook is, in één beeld dat je aan een collega kunt doorgeven.
- Wat er precies wordt meegestuurd en hoe je dat in je workflow gebruikt.
- De drie dingen die je regelt voordat een webhook productie in gaat.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `webshop` | Website | Webshop | systeem A, belt aan | (-5.15, 0.34) | — |
| `bel` | Trigger | Webhook-adres | de bel | (-2.41, -2.41) | — |
| `bericht` | Datapakket | Bericht | ordernummer, klant, bedrag | (0.34, -5.15) | — |
| `workflow` | Workflow | Jouw workflow | systeem B, zit binnen | (5.15, -0.34) | — |
| `sleutel` | Sleutel | Adres is een sleutel |  | (2.41, 2.41) | — |
| `ontdubbel` | Grens | Ontdubbeling | ordernummer al gezien? | (-0.34, 5.15) | — |

## Verbindingen

`webshop` → `bel` · `bel` → `bericht` · `bericht` → `workflow` · `workflow` → `webshop` · `sleutel` → `bel` · `bel` → `ontdubbel`

## Stappen

### 1. Jij zit binnen, de bezorger belt aan

**Soort:** Idee · **duur tijdlijn:** 3070 ms · **wat verandert:** Webshop, Webhook-adres, Jouw workflow, Webshop → Webhook-adres

**Uitleg**

Een webhook is een afspraak tussen twee systemen: zodra er bij A iets gebeurt, stuurt A direct een bericht naar een webadres van B. B hoeft niet te vragen. Je loopt niet elke vijf minuten naar de deur; de bel gaat en jij reageert. Dat adres plak je in het andere systeem bij de instelling die meestal webhook of notificatie-URL heet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `webshop` | 560 | van below |
| 90 | enter | `bel` | 560 | van below |
| 180 | enter | `workflow` | 560 | van below |
| 0 | focus | `camera` | 900 | op webshop, bel, workflow |
| 488 | draw | `webshop>bel` | 541 |  |
| 1029 | travel | `webshop>bel` | 1961 | 1× event |
| 3070 | state | `bel` | 0 | ok |

**Tekstalternatief:** Jij zit binnen, de bezorger belt aan. Verschijnt: Webshop, Webhook-adres, Jouw workflow. Een gebeurtenis reist van Webshop naar Webhook-adres. Webhook-adres wordt gelukt.

### 2. Het bericht is je input-blok

**Soort:** Techniek · **duur tijdlijn:** 7038 ms · **wat verandert:** Bericht, Webhook-adres → Bericht, Bericht → Jouw workflow

**Uitleg**

Bij de gebeurtenis stuurt het systeem een HTTP-verzoek, meestal POST, met de gegevens als gestructureerde tekst. Voor jou is dat een lijst velden: naam, e-mail, bedrag, ordernummer, tijdstip. Bekijk één echt bericht voordat je bouwt; het ziet er vaak anders uit dan de documentatie beloofde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bericht` | 560 | van below |
| 0 | focus | `camera` | 900 | op webshop, bel, workflow, bericht |
| 308 | draw | `bel>bericht` | 541 |  |
| 849 | travel | `bel>bericht` | 1961 | 1× data |
| 2890 | draw | `bericht>workflow` | 632 |  |
| 3522 | travel | `bericht>workflow` | 3436 | 1× data |
| 7038 | state | `bericht` | 0 | ok |
| 7038 | state | `workflow` | 0 | busy |

**Tekstalternatief:** Het bericht is je input-blok. Verschijnt: Bericht. Een pakketje data reist van Webhook-adres naar Bericht. Een pakketje data reist van Bericht naar Jouw workflow. Bericht wordt gelukt. Jouw workflow wordt bezig.

### 3. Bevestiging terug, de webshop gaat door

**Soort:** Techniek · **duur tijdlijn:** 4783 ms · **wat verandert:** Jouw workflow → Webshop

**Uitleg**

Je workflow start en stuurt een korte bevestiging terug: ontvangen. Het verzendende systeem gaat door met zijn werk. Duwen in plaats van halen: bij een webhook neemt het systeem waar iets gebeurt het initiatief, bij een API-aanroep vraag jij zelf, op een moment dat jij kiest.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op webshop, bel, workflow, bericht |
| 120 | draw | `workflow>webshop` | 662 |  |
| 782 | travel | `workflow>webshop` | 3921 | 1× ok |
| 4783 | state | `workflow` | 0 | ok |
| 4783 | state | `webshop` | 0 | ok |

**Tekstalternatief:** Bevestiging terug, de webshop gaat door. Een bevestiging reist van Jouw workflow naar Webshop. Jouw workflow wordt gelukt. Webshop wordt gelukt.

### 4. Het adres is een sleutel

**Soort:** Probleem · **duur tijdlijn:** 4463 ms · **wat verandert:** Adres is een sleutel, Adres is een sleutel → Webhook-adres

**Uitleg**

Iedereen die het adres kent, kan erop aanbellen en nepgegevens in je workflow duwen. Behandel het als een wachtwoord: niet in een gedeeld document, niet in een chatbericht. Zet de geheime handtekening of het token van het bronsysteem aan en controleer die als eerste stap.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `sleutel` | 560 | van below |
| 0 | focus | `camera` | 900 | op webshop, bel, workflow, bericht, sleutel |
| 308 | draw | `sleutel>bel` | 632 |  |
| 940 | travel | `sleutel>bel` | 3443 | 1× data |
| 4463 | state | `sleutel` | 0 | warn |

**Tekstalternatief:** Het adres is een sleutel. Verschijnt: Adres is een sleutel. Een pakketje data reist van Adres is een sleutel naar Webhook-adres. Adres is een sleutel wordt een waarschuwing.

### 5. De bel gaat soms twee keer

**Soort:** Probleem · **duur tijdlijn:** 6640 ms · **wat verandert:** Ontdubbeling, Webshop → Webhook-adres, Webhook-adres → Ontdubbeling

**Uitleg**

Komt jouw bevestiging niet snel genoeg terug, dan stuurt het bronsysteem het bericht opnieuw. Dat is bedoeld gedrag, geen fout. Controleer op het ordernummer of een ander uniek kenmerk vóór je iets doet. En weet wat er gebeurt als jij niet thuis bent: probeert het bronsysteem later opnieuw, of bouw jij een periodieke controle?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ontdubbel` | 560 | van below |
| 0 | focus | `camera` | 900 | op webshop, bel, workflow, bericht, sleutel, ontdubbel |
| 308 | travel | `webshop>bel` | 1961 | 2× event |
| 2489 | draw | `bel>ontdubbel` | 632 |  |
| 3121 | travel | `bel>ontdubbel` | 3439 | 1× data |
| 6640 | state | `ontdubbel` | 0 | ok |
| 6640 | state | `sleutel` | 0 | ok |

**Tekstalternatief:** De bel gaat soms twee keer. Verschijnt: Ontdubbeling. Een gebeurtenis reist van Webshop naar Webhook-adres. Een pakketje data reist van Webhook-adres naar Ontdubbeling. Ontdubbeling wordt gelukt. Adres is een sleutel wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Bij de eerste test komt het bericht van de afsprakentool twee keer binnen. Is dat een fout in het bronsysteem?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op webshop, bel, workflow, bericht, sleutel, ontdubbel |

**Keuze:** Wat is er aan de hand?

- **Nee: bedoeld gedrag. Ontdubbel op het afspraak-id** ✓ — De tool kreeg niet snel genoeg een bevestiging en belde opnieuw aan. Jouw workflow moet daar tegen kunnen. *(speelt 3 gebeurtenissen)*
- **Ja, meld het bij de leverancier** ✗ — Opnieuw sturen is hoe webhooks betrouwbaar blijven. De oplossing zit bij jou: een controle op een uniek kenmerk vóór de actie. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Webshop, Webhook-adres, Jouw workflow, Bericht, Adres is een sleutel, Ontdubbeling.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4859 ms · **wat verandert:** Webshop → Webhook-adres, Webhook-adres → Bericht, Bericht → Jouw workflow, Jouw workflow → Webshop, Adres is een sleutel → Webhook-adres, Webhook-adres → Ontdubbeling

**Uitleg**

Een webhook is een deurbel: systeem A belt aan bij een adres van jou zodra er iets gebeurt, met de gegevens erbij. Het bericht is je input-blok. Het adres is een sleutel, twee keer aanbellen is normaal, en weet wat er gebeurt als je niet thuis bent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op webshop, bel, workflow, bericht, sleutel, ontdubbel |
| 120 | travel | `webshop>bel` | 1961 | 1× request |
| 380 | travel | `bel>bericht` | 1961 | 1× request |
| 640 | travel | `bericht>workflow` | 3436 | 1× request |
| 900 | travel | `workflow>webshop` | 3921 | 1× request |
| 1160 | travel | `sleutel>bel` | 3443 | 1× request |
| 1420 | travel | `bel>ontdubbel` | 3439 | 1× request |
| 1680 | state | `workflow` | 0 | ok |
| 1680 | state | `ontdubbel` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Webshop naar Webhook-adres. Een vraag reist van Webhook-adres naar Bericht. Een vraag reist van Bericht naar Jouw workflow. Een vraag reist van Jouw workflow naar Webshop. Een vraag reist van Adres is een sleutel naar Webhook-adres. Een vraag reist van Webhook-adres naar Ontdubbeling. Jouw workflow wordt gelukt. Ontdubbeling wordt gelukt.
