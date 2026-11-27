# Cursusnavigatie

- **Twee lagen, gescheiden**: de app-kop (Vandaag, Leren, Bouwen, Meten, zoeken, account) is de globale navigatie; de cursusboom links is alleen de inhoud van deze cursus. Ingeklapt staat er zichtbaar "Cursusinhoud" in de balk (was drie naamloze iconen).
- **Toestanden per les**: afgerond (vinkje), huidig (paarse rand, `aria-current="page"`), beschikbaar (open cirkel), op slot (slot + label "Ahead" + uitleg in de tooltip en voor schermlezers "hoort bij Ahead"). Beschikbare lessen staan nooit op slot; er zijn geen verzonnen volgorde-eisen.
- **Module**: titel, afgerond/totaal, alleen de huidige module open.
- **Voortgang** onderaan opent een paneel met modules, wat overblijft en de volgende les (bestaand, `ProgressPanel`).
- Telefoon: de boom zit achter de knop in de lesbalk (bestaand).

Niet gedaan: een aparte globale icoonrail naast de cursusboom (de app-kop doet dat al); "niet gepubliceerd" komt in de huidige inhoud niet voor.
