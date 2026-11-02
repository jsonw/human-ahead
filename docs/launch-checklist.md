# Launch checklist — Human Ahead

Status op 12 oktober 2026. Alles in de code is afgerond en geverifieerd (`npm run verify`); wat overblijft zijn gegevens en accounts die alleen de eigenaar kan aanleveren.

## BLOCKER — niet lanceren zonder

| # | Wat ontbreekt | Waar invullen | Wat al klaar is | Wat er gebeurt na invullen |
|---|---|---|---|---|
| 1 | **Juridische bedrijfsidentiteit**: statutaire naam, adres, KVK, btw-nummer, bevoegde rechtbank | Env: `COMPANY_LEGAL_NAME`, `COMPANY_STREET`, `COMPANY_POSTAL_CODE`, `COMPANY_CITY`, `COMPANY_KVK`, `COMPANY_VAT`, `COMPANY_COURT` (zie `src/config/company.ts`) | Alle legal-pagina's, footer, betalingsbewijzen en e-mails lezen uit deze config; het admin-dashboard toont welke velden nog `[INVULLEN]` zijn | Placeholders verdwijnen overal tegelijk; `companyIdentityIncomplete()` wordt false |
| 2 | **Juridische review** van privacyverklaring, cookieverklaring, AV, abonnementsvoorwaarden en disclaimer door een Nederlandse jurist | `src/app/(marketing)/{privacy,cookies,terms,abonnementsvoorwaarden,disclaimer}/page.tsx`; open punten in `docs/legal-sources.md` | Volledige werkconcepten op basis van ACM/AP/BW-bronnen, afgestemd op de werkelijke dataflows | Versiedatum bijwerken in de pagina's |
| 3 | **Mollie-account + API-sleutel** (live), webhook bereikbaar op `https://<domein>/api/billing/webhook` | `MOLLIE_API_KEY` | Volledige checkout (first payment → mandate → subscription), webhookverwerking, opzeggen, betalingsbewijzen, e-mails; getest tegen de typedefinities, niet tegen een live account | Knop "Naar betalen" wordt actief; test eerst met een `test_`-sleutel en `E2E_MOLLIE=1` |
| 4 | **Supabase-productieproject** met migraties `0001` en `0002` uitgevoerd, `SUPABASE_SERVICE_ROLE_KEY` gezet, Auth-URL's geconfigureerd (`/auth/callback`) | `.env` op Vercel; README → Supabase | Schema, RLS, auditlog, rate-limit-functie, admin-policies | Registratie, verificatie, reset, accountverwijdering, admin werken |
| 5 | **E-mailprovider** (Resend) met geverifieerd domein | `RESEND_API_KEY`, `EMAIL_FROM` | Alle templates en flows; zonder sleutel wordt gelogd i.p.v. verzonden | Welkom, bevestigingen, opzeggingen en weekoverzichten gaan echt de deur uit |
| 6 | **Productiesecrets**: `DEMO_SESSION_SECRET`, `CRON_SECRET`, en `NEXT_PUBLIC_DEMO_ENABLED` bewust op `true`/`false` | `.env` op Vercel | Demo, cron en rate limiting werken met deze waarden | — |

## IMPORTANT — vóór of kort na lancering

- [ ] **Video's opnemen** voor de 13 geplande schermopnames; scripts, hoofdstukken en overlays staan klaar in `src/content/video-production/`. Tot die tijd tonen lessen geen speler (bewust), alleen de volledige geschreven les.
- [ ] **Google Analytics 4-import** activeren: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GA4_TOKEN_KEY` (32 bytes base64). Code en OAuth-flow zijn af; de first-party snippet werkt al zonder.
- [ ] **Google-login** (optioneel): provider in Supabase inschakelen en `NEXT_PUBLIC_AUTH_GOOGLE=true`.
- [ ] **Visuele snapshots vastleggen**: `npm run test:e2e:update` zodra het ontwerp definitief is; daarna bewaakt `npm run test:e2e` regressies op 375/768/1440, licht en donker.
- [ ] **Echte auteursnamen** in `src/config/site.ts` (`editorialAuthor`) zodra de redactie namen wil tonen (Person-schema volgt dan automatisch in artikelen).
- [ ] **Teams-voorwaarden (B2B)** definitief maken zodra het Teams-aanbod vaststaat.
- [ ] **Lighthouse-run** op productie-URL (homepage, membership, artikel, cursus, dashboard) en LCP-afbeeldingen controleren.

## POST-LAUNCH

- Benchmarkdata verzamelen (minimaal 20 bedrijven en 3 meetrondes per branche) vóór publicatie van branchecijfers.
- Echte ledenverhalen op `/stories` naast de drie voorbeeldbedrijven, alleen met toestemming en cijfers.
- Facturen met btw-specificatie via een boekhoudkoppeling (nu: betalingsbewijs per betaling).
- Higgsfield-beeld (vereist ingelogd account + Playwright) als aanvulling op de huidige fotografie en native graphics.
- Teams-werkruimte (seats, uitnodigingen, teamrapportage) — schema en prijzen staan, UI volgt.
