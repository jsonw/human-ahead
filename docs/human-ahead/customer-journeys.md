# Klantreizen: doel, meetpunt en wat er staat

Drie doelen voor elke reis: **intuïtief leren**, **belonen**, **conversie**. Elke reis heeft één hoofdactie per scherm en eindigt nooit doodlopend. Meetpunten komen uit `src/lib/analytics.ts`.

| Reis | Doel | Meetpunt (KPI) | Events |
|---|---|---|---|
| A. Bezoeker → gratis les → account | Leren voor je iets beslist | % voorproef-afrondingen dat registreert | `cta_click`, `page_view` |
| B. Registratie → eerste les | Binnen een dag les 1 af | % geverifieerde aanmeldingen met les 1 binnen 24 uur | `onboarding_completed`, `lesson_completed` |
| C. Terugkerende deelnemer → les → cursus → certificaat | Gewoonte en afronding | Terugkeer na 7 dagen; les-naar-cursus-afronding | `lesson_completed`, `quiz_passed`, `course_completed` |
| D. Beloningslus | Zichtbare winst per sessie | % actieve deelnemers dat het weekdoel haalt | (XP-redenen `week:*`, badges) |
| E. Gratis → Ahead | Upgraden op het moment dat je verder wilt | % Explore-deelnemers dat binnen 14 dagen afrekenen start | `paywall_viewed`, `checkout_started`, `checkout_paid` |
| F. Demo → account | Zien wat je krijgt, dan zelf beginnen | % demosessies dat in registratie eindigt | `demo_started` |
| G. Teams | Een gesprek plannen | Teams-aanvragen per 100 bezoeken van /teams | (formulier) |

## Wat er per reis is gedaan

- **A.** Eén eerste les overal: "AI zonder jargon" (hero, header, navigatie, slotoproep, certificaat). De homepage speelt precies die les. De afronding van de voorproef heeft één hoofdactie, "Maak een gratis account en ga verder" (naar les 2), plus een tekstlink naar de volgende gratis les zonder account. De belofte dat voortgang bewaard wordt, is vervangen door wat klopt.
- **B.** De les of cursus waar je vandaan kwam, gaat mee door registratie, bevestigingsmail en onboarding (`next` → `then`). Kwam je van een les, dan land je na de vier vragen direct op die les. Koos je Ahead, dan krijg je op het startpunt een echte keuze: "Rond Ahead af" of "Eerst de gratis les". De bevestiging na registreren zegt wat je nu moet doen.
- **C.** Afronden heeft één hoofdactie per moment: eerst "Rond deze les af", daarna verschijnt wat je verdiende en wordt de knop "Volgende les". Module- en cursusafronding worden genoemd, met het certificaat erbij. Na een gehaalde quiz: "Door naar de volgende module". Het certificaat is te delen op LinkedIn en nodigt bezoekers uit voor de gratis les.
- **D.** Weekdoel gehaald levert eenmaal per week +50 XP op en staat in de afronding. Het dashboard toont nog te gaan voor je weekdoel, je level en de XP tot het volgende level. "7 Day Learner" en "Founding Member" zijn nu echt te verdienen; drie cursussen kregen hun badge (Grounded, Growth Engine, Operator).
- **E.** Elke betaalmuur in de app gaat naar afrekenen (`/app/billing?plan=ahead`), niet naar de marketingpagina; een ingelogde bezoeker met `?plan=` op /register gaat ook daarheen. "Ga verder" op dashboard en cursuspagina zegt eerlijk dat de gratis lessen erop zitten en gaat dan naar afrekenen. Het slotscherm noemt de les en je voortgang. Afronden van een les die je niet mag openen kan niet meer.
- **F.** De demo zegt vooraf dat alles open staat; de afronding in de demo zegt dat niets bewaard blijft. Demo verlaten gaat naar registreren met de demo als context.
- **G.** /teams heeft in de hero "Plan een gesprek" naar het formulier; lege tiers zijn weg; reactietijd overal "doorgaans binnen één werkdag".

## Open, met een beslissing nodig

- Een echte auteursnaam op /about en de cursuspagina's (nu "Human Ahead Redactie") en het KvK-nummer in de footer.
- Pro-onderdelen die nog niet bestaan staan als "binnenkort"; bepaal of Pro-playbooks en uitgebreide Visibility dat ook moeten.
- Teams-aanvragen worden nog niet als event gemeten en het formulier heeft na verzenden nog geen vervolgstap.
