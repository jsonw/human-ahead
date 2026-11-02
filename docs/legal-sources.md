# Juridische bronnen en aannames bij de legal-pagina's

Geraadpleegd op 5 oktober 2026 bij het opstellen van privacyverklaring, cookieverklaring, algemene voorwaarden, abonnementsvoorwaarden en disclaimer. De documenten zijn werkconcepten op basis van deze bronnen; **laat ze vóór commerciële lancering controleren door een Nederlandse jurist** (launch-blocker in `docs/launch-checklist.md`).

## Abonnementen, verlenging en opzeggen (consumenten)

- ACM — Abonnement opzeggen: https://consument.acm.nl/aankoop-dienst-annuleren/abonnement-opzeggen
- ACM — Bedenktijd: https://www.acm.nl/nl/verkoop-aan-consumenten/klantenservice/bedenktijd
- Burgerlijk Wetboek boek 6, afdeling 6.5.2B (overeenkomsten op afstand), art. 6:230o–6:230p (herroepingsrecht digitale inhoud/diensten) en art. 6:236 sub j/p (Wet Van Dam: na de eerste looptijd opzegbaar met maximaal één maand opzegtermijn)

Toegepast: maandplannen maandelijks opzegbaar; jaarplannen na het eerste jaar voor onbepaalde tijd met ≤ 1 maand opzegtermijn; herinnering 30 dagen vóór verlenging; herroepingsrecht 14 dagen, met uitdrukkelijke instemming met directe levering + afstandsverklaring bij het afrekenen (checkbox in `BillingForms.tsx`).

## Prijsweergave

- ACM-uitgangspunt: consumentenprijzen inclusief btw en alle onvermijdbare kosten tonen; zakelijke prijzen mogen exclusief btw met vermelding. Toegepast in `src/config/pricing.ts` (`vat: "incl"|"excl"`) en op de checkout.

## Privacy (AVG/UAVG)

- Autoriteit Persoonsgegevens — rechten van betrokkenen, verwerkersovereenkomsten, klachtrecht: https://www.autoriteitpersoonsgegevens.nl
- AVG art. 6 (grondslagen), 12–22 (rechten), 13 (informatieplicht), 28 (verwerkers), 44–49 (doorgifte)
- Fiscale bewaarplicht 7 jaar (Algemene wet inzake rijksbelastingen art. 52) voor betaalgegevens

Toegepast: tabel per gegevenscategorie met doel, grondslag en bewaartermijn; verwerkers benoemd (Supabase, Vercel, Mollie, Resend); zelfservice verwijderen; notities technisch afgeschermd voor beheerders (RLS).

## Cookies

- Telecommunicatiewet art. 11.7a; AP-norm voor toestemmingsvrije, privacyvriendelijke analytics (geen gegevens naar derden, geen cross-site profiel, IP gemaskeerd). Bronnen: https://www.autoriteitpersoonsgegevens.nl (cookies), voorstel AP toezicht cookies (maart 2025).

Toegepast: consent-banner met gelijkwaardige knoppen (Accepteren / Alleen noodzakelijk / Aanpassen), first-party statistieken pas na toestemming, geen advertentiecookies, keuze aanpasbaar via footer.

## AI-verordening

- Verordening (EU) 2024/1689, art. 4 (AI-geletterdheid, van toepassing sinds 2 februari 2025); art. 50 (transparantie bij interactie met AI-systemen). Alleen genoemd in educatieve context, niet als juridisch advies.

## Nog te controleren door een jurist

1. Of de coulance-regeling binnen 14 dagen (abonnementsvoorwaarden §4) zo wil worden aangeboden.
2. Aansprakelijkheidsbeperking (AV art. 11) t.o.v. dwingend consumentenrecht.
3. Formulering machtiging/automatische incasso bij Mollie-first-payment.
4. Eventuele verplichte vermelding ODR-platform en geschillencommissie.
5. Teams-voorwaarden (B2B) zodra het aanbod definitief is.
