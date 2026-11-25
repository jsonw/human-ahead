# Storyboard — Formulier naar chatbericht

Scène `je-eerste-workflow-in-tien-minuten` · versie 1 · les: ai-automatiseren/je-eerste-workflow-in-tien-minuten · Automatiseren met AI, n8n & Make · module "No-code automatisering"

Gegenereerd uit `src/content/scenes/je-eerste-workflow-in-tien-minuten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een werkende workflow: een formulierinzending wordt binnen een paar seconden een bericht in een chatkanaal.
- Gegevens uit de trigger zijn velden die je in de actie gebruikt; veldnamen zijn de meest voorkomende fout.
- Testen in een testkanaal, met een account met beperkte rechten, en wisselen naar het productieadres.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Mens | Jij | vult in met 'test 1' | (-10.78, 2.82) | — |
| `formulier` | Trigger | Formulier | trigger met een eigen adres | (-6.24, -1.71) | — |
| `velden` | Datapakket | Input | naam, e-mail, bericht | (-1.71, -6.24) | — |
| `chat` | Chat | Testkanaal | automatisering-test | (2.82, -10.78) | — |
| `account` | Sleutel | Beperkt account | mag alleen berichten plaatsen | (3.98, 3.98) | — |

## Verbindingen

`jij` → `formulier` · `formulier` → `velden` · `account` → `chat` · `velden` → `chat`

## Stappen

### 1. Iets gebeurt in A, B doet iets

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Formulier, Testkanaal

**Uitleg**

Alles wat je hierna in deze cursus bouwt, is een variant op wat je nu in tien minuten doet: iets gebeurt in systeem A, en systeem B doet daarop iets. Vandaag: een formulier wordt ingevuld, en er verschijnt een bericht in je teamchat. Geen AI, geen logica. Eén trigger, één actie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 90 | enter | `chat` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, chat |

**Tekstalternatief:** Iets gebeurt in A, B doet iets. Verschijnt: Formulier, Testkanaal.

### 2. Stap 1: de trigger is een formulier

**Soort:** Techniek · **duur tijdlijn:** 4214 ms · **wat verandert:** Jij, Input, Jij → Formulier, Formulier → Input

**Uitleg**

Maak een lege workflow en voeg als eerste blok de ingebouwde formulier-trigger toe, met drie velden: naam, e-mail, bericht. Open het testadres en vul het in met herkenbare testgegevens.
Terug in de editor zie je de inzending binnenkomen als een set velden. Dit is je input. Kijk goed hoe de veldnamen heten; die gebruik je zo.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `velden` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, chat, jij, velden |
| 398 | draw | `jij>formulier` | 528 |  |
| 926 | travel | `jij>formulier` | 1300 | 1× request |
| 2306 | draw | `formulier>velden` | 528 |  |
| 2834 | travel | `formulier>velden` | 1300 | 1× data |
| 4214 | state | `formulier` | 0 | ok |
| 4214 | state | `velden` | 0 | ok |

**Tekstalternatief:** Stap 1: de trigger is een formulier. Verschijnt: Jij, Input. Een vraag reist van Jij naar Formulier. Een pakketje data reist van Formulier naar Input. Formulier wordt gelukt. Input wordt gelukt.

### 3. Stap 2: de actie is een chatbericht

**Soort:** Techniek · **duur tijdlijn:** 2936 ms · **wat verandert:** Beperkt account, Beperkt account · Testkanaal, Input → Testkanaal

**Uitleg**

Maak een testkanaal; nooit direct in een kanaal waar collega's werken. Geef toestemming met een account dat alleen berichten mag plaatsen, niet je beheerdersaccount.
Schrijf de berichttekst en kies daarin de velden uit de trigger. Dat is het hele idee: gegevens uit blok één stromen naar blok twee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `account` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, chat, jij, velden, account |
| 308 | draw | `account>chat` | 600 |  |
| 1028 | draw | `velden>chat` | 528 |  |
| 1556 | travel | `velden>chat` | 1300 | 1× data |
| 2936 | state | `account` | 0 | ok |
| 2936 | state | `chat` | 0 | ok |

**Tekstalternatief:** Stap 2: de actie is een chatbericht. Verschijnt: Beperkt account. Beperkt account hoort bij Testkanaal. Een pakketje data reist van Input naar Testkanaal. Beperkt account wordt gelukt. Testkanaal wordt gelukt.

### 4. Stap 3: test, zet aan, test opnieuw

**Soort:** Techniek · **duur tijdlijn:** 4260 ms · **wat verandert:** Jij → Formulier, Formulier → Input, Input → Testkanaal

**Uitleg**

Voer de workflow één keer uit in testmodus. Staat het bericht er, met de juiste velden op de juiste plek? Zo niet: negen van de tien keer is een veldnaam net anders.
Zet de workflow aan en gebruik vanaf nu het productieadres van het formulier. Vul het nog één keer in. Het bericht moet verschijnen zonder dat jij in de editor iets doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, chat, jij, velden, account |
| 120 | travel | `jij>formulier` | 1300 | 1× request |
| 1500 | travel | `formulier>velden` | 1300 | 1× data |
| 2880 | travel | `velden>chat` | 1300 | 1× data |
| 4260 | state | `chat` | 0 | ok |
| 4260 | state | `jij` | 0 | ok |

**Tekstalternatief:** Stap 3: test, zet aan, test opnieuw. Een vraag reist van Jij naar Formulier. Een pakketje data reist van Formulier naar Input. Een pakketje data reist van Input naar Testkanaal. Testkanaal wordt gelukt. Jij wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het bericht komt binnen in het testkanaal, maar de naam staat er niet in. Waar kijk je eerst?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, chat, jij, velden, account |

**Keuze:** Naam ontbreekt in het bericht. Waar zoek je?

- **Bij de veldverwijzingen in de berichttekst** ✓ — Negen van de tien keer is een veldnaam net anders. Kies de velden uit de echte inzending in de editor. *(speelt 4 gebeurtenissen)*
- **Bij het account: geef het meer rechten** ✗ — Het bericht kwam binnen, dus de koppeling werkt. Het account hoort alleen berichten te mogen plaatsen, niet meer. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Formulier, Testkanaal, Jij, Input, Beperkt account.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Jij → Formulier, Formulier → Input, Beperkt account · Testkanaal, Input → Testkanaal

**Uitleg**

Elke automatisering is een variant hierop: iets gebeurt in A, B doet iets. Gegevens uit de trigger zijn velden die je in de actie gebruikt. Test in een testkanaal, met een account met beperkte rechten, en wissel naar het productieadres als je activeert.

> **Wat je net hebt geleerd zonder het te merken.** Een trigger die een webadres oplevert waar iets naartoe gestuurd kan worden: dat is een webhook. Een actie die met toestemming een bericht plaatst in een ander systeem: dat is een API-aanroep. In module 3 krijgen die twee een naam.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, chat, jij, velden, account |
| 120 | travel | `jij>formulier` | 1300 | 1× request |
| 380 | travel | `formulier>velden` | 1300 | 1× request |
| 640 | travel | `velden>chat` | 1300 | 1× request |
| 900 | state | `jij` | 0 | ok |
| 900 | state | `formulier` | 0 | ok |
| 900 | state | `velden` | 0 | ok |
| 900 | state | `chat` | 0 | ok |
| 900 | state | `account` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Jij naar Formulier. Een vraag reist van Formulier naar Input. Beperkt account hoort bij Testkanaal. Een vraag reist van Input naar Testkanaal. Jij wordt gelukt. Formulier wordt gelukt. Input wordt gelukt. Testkanaal wordt gelukt. Beperkt account wordt gelukt.
