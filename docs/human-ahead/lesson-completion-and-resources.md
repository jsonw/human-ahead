# Afronden en materiaal

Stand: 25 november 2026.

## De afronding is de laatste stap

Een scèneles eindigt niet meer onder het kader maar ín het kader, als pil **Afronden** (n+1). Op die stap:

| Kolom | Inhoud |
|---|---|
| Podium | "Wat je meeneemt uit deze les" (de leerdoelen, afgevinkt), **Jouw notities** (autosave, privé), **Materiaal bij deze cursus** (met formaat per bestand), **Bronnen bij deze les** (titel, link, notitie, geraadpleegd op), en de **Verdieping** (de volledige uitleg als tekst, ingeklapt) |
| Paneel | "Klaar met deze les", **Rond deze les af** (statusknop: inkt → ok-groen "Afgerond", met bevestiging "Les afgerond en opgeslagen · +XP"), bladwijzer, "Klopt iets niet meer?", het modulequiz-blok als dit de laatste les is, en als enige primaire knop **Volgende les** (of **Terug naar cursusoverzicht**) |

Afronden is een bewuste handeling; het bezoeken van de laatste stap rondt niets af. De tekstles houdt dezelfde onderdelen onder de laatste stap van de stappenbalk.

## Materiaal: formaten die een ondernemer opent

Bron: `src/content/resources/<naam>.md` (huisformaat: titel, cursusregel, doel, inhoud, "Zo gebruik je dit"). Bouw: `npx tsx scripts/build-resources.ts` maakt per bron drie bestanden in `public/templates/`: **PDF** (lezen, printen; huisstijl, A4), **DOCX** (invullen, bewerken) en **MD** (kopiëren). Welke formaten worden aangeboden volgt uit de soort:

| Soort | Primair | Ook | Reden |
|---|---|---|---|
| template, canvas, workbook | DOCX (invullen) | PDF | je moet erin schrijven |
| checklist | Afvinken in de app | PDF, DOCX | afvinken op het scherm, of op papier |
| prompt-set | Kopiëren (in-app) | PDF | je plakt het in een AI-tool |

Presentatie (templates-pagina en afrondingsstap): titel, één zin doel, soortlabel, formaatlabel in de knop ("Download PDF", "Download DOCX", "Kopieer prompts"), en bij een gesloten lidmaatschap "Met Ahead". Geen kale "Download" meer en geen Markdown als standaard.

Inventaris: 37 materialen in negen cursussen (15 sjablonen, 10 checklists, 6 canvassen, 4 werkboeken, 2 promptsets). Vóór deze ronde bestonden er 5 bestanden (alleen .md); de andere 32 toonden "Volgt". Ze zijn in deze ronde geschreven uit de lesinhoud (zie de commit) en gebouwd in drie formaten. `scripts/validate-content.ts` controleert voortaan dat elk `file` een PDF heeft.

## Notities en bronnen

- Notities: één veld per les, autosave na 800 ms, status "Opslaan… / Opgeslagen / Niet opgeslagen", alleen voor de eigenaar. Staan op de afrondingsstap én blijven bereikbaar via de les.
- Bronnen: `sources` op de les (titel, url, geraadpleegd, notitie) worden nu getoond bij de afronding; 12 lessen hebben bronnen, de contentaudit noemt waar ze nog ontbreken.

## Afvinken in de app

Elk materiaal heeft een eigen pagina, `/app/templates/<naam>`. Die toont dezelfde inhoud als de PDF, met dezelfde lezer (`src/lib/resource-markdown.ts`, ook gebruikt door het buildscript). Afvinkvakjes werken en blijven per kijker in de browser bewaard (`ha-resource-<naam>`), met een teller en "Leegmaken". Dat is een gemak, geen registratie. Bij een checklist is "Afvinken in de app" de eerste knop; PDF en DOCX blijven beschikbaar. Zonder Ahead toont de pagina wat het materiaal is en een verwijzing naar het lidmaatschap. Getest in `tests/e2e/resources.spec.ts` (desktop en mobiel) en `tests/unit/resource-markdown.test.ts` (elke checklist heeft afvinkvakjes).

## Nog open

- Bronnen per stap in de scène (nu per les).
