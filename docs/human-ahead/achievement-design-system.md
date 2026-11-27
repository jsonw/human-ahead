# Ontwerp van prestaties en badges

## Principe

Bewijzen staan voor iets wat je afrondde of liet zien; mijlpalen houden je op gang. Op de pagina staan bewijzen eerst en groot, mijlpalen klein en met de tekst "geen kwalificatie".

## Badge (`CredentialBadge`)

- **Vorm = soort**: zegel (cursus afgerond), zeshoek (kennis getoetst), ruit (leerroute), schild (toegepast project). Zo lijkt een deelnamebewijs nooit op een toets.
- **Kleur = pigment van de cursus**; plint en lijn zoals de objecten op het podium.
- **Tekst**: de soort langs de onderrand (mono), het Human Ahead-merk bovenin; de titel staat naast de badge.
- **Toestanden**: behaald (vol), bezig (contour + voortgangsboog), beschikbaar (stippelcontour), op slot (stippelcontour + slot), ingetrokken (grijs, doorgestreept). Nooit alleen kleur.
- Vormen gedeeld met de pdf (`badge-geometry.ts`).

## Pagina (`/app/achievements`)

1. Kop met telling (bewijzen, mijlpalen, niveau).
2. Uitgelicht: het zwaarste en nieuwste bewijs, met "Bekijken en delen" en de pdf.
3. Volgende stap: het bewijs waar je het dichtst bij bent, met de echte stappen ("Lessen 15 van 21").
4. Per cursus drie badges naast elkaar, met eisen en voortgang; project op slot ("Binnenkort").
5. Leerroutes.
6. Mijlpalen en niveau.

## Uitreiken

Na een les of quiz bepaalt de server welke bewijzen je verdient; pas als het bewijs in de administratie staat, verschijnt de onthulling (`CredentialReveal`): de badge bouwt zich op in 620 ms, daarna titel en de link "Bekijk, download of zet op LinkedIn". Geen confetti; minder beweging = meteen in beeld.
