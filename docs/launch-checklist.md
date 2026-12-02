# Launch checklist — Human Ahead

Status op 2 december 2026 (eerste versie 12 oktober). De productie-URL https://human-ahead.vercel.app draait als **demo**: op Vercel staan alleen `DEMO_ONLY`, `DEMO_SESSION_SECRET`, `NEXT_PUBLIC_DEMO_ENABLED`, `NEXT_PUBLIC_SITE_URL` en `SITE_NOINDEX`. Geen eigen domein gekoppeld, geen database, geen betalingen, geen e-mail. Wat overblijft zijn vooral gegevens, accounts en besluiten die alleen de eigenaar kan aanleveren.

## BLOCKER — niet lanceren zonder

| # | Wat ontbreekt | Waar invullen | Wat al klaar is | Wat er gebeurt na invullen |
|---|---|---|---|---|
| 1 | **Juridische bedrijfsidentiteit**: statutaire naam, adres, KVK, btw-nummer, bevoegde rechtbank | Env: `COMPANY_LEGAL_NAME`, `COMPANY_STREET`, `COMPANY_POSTAL_CODE`, `COMPANY_CITY`, `COMPANY_KVK`, `COMPANY_VAT`, `COMPANY_COURT` (zie `src/config/company.ts`) | Alle legal-pagina's, footer, betalingsbewijzen en e-mails lezen uit deze config; het admin-dashboard toont welke velden nog `[INVULLEN]` zijn | Placeholders verdwijnen overal tegelijk; `companyIdentityIncomplete()` wordt false |
| 2 | **Juridische review** van privacyverklaring, cookieverklaring, AV, abonnementsvoorwaarden en disclaimer door een Nederlandse jurist | `src/app/(marketing)/{privacy,cookies,terms,abonnementsvoorwaarden,disclaimer}/page.tsx`; open punten in `docs/legal-sources.md` | Volledige werkconcepten op basis van ACM/AP/BW-bronnen, afgestemd op de werkelijke dataflows | Versiedatum bijwerken in de pagina's |
| 3 | **Mollie-account + API-sleutel** (live), webhook bereikbaar op `https://<domein>/api/billing/webhook` | `MOLLIE_API_KEY` | Volledige checkout (first payment → mandate → subscription), webhookverwerking, opzeggen, betalingsbewijzen, e-mails; getest tegen de typedefinities, niet tegen een live account | Knop "Naar betalen" wordt actief; test eerst met een `test_`-sleutel en `E2E_MOLLIE=1` |
| 4 | **Supabase-productieproject** met migraties `0001`, `0002` en `0003_credentials` (lesquizpogingen, bewijzen) uitgevoerd, `SUPABASE_SERVICE_ROLE_KEY` gezet, Auth-URL's geconfigureerd (`/auth/callback`) | `.env` op Vercel; README → Supabase | Schema, RLS, auditlog, rate-limit-functie, admin-policies | Registratie, verificatie, reset, accountverwijdering, admin werken |
| 5 | **E-mailprovider** (Resend) met geverifieerd domein | `RESEND_API_KEY`, `EMAIL_FROM` | Alle templates en flows; zonder sleutel wordt gelogd i.p.v. verzonden | Welkom, bevestigingen, opzeggingen en weekoverzichten gaan echt de deur uit |
| 6 | **Productiesecrets**: `DEMO_SESSION_SECRET`, `CRON_SECRET`, en `NEXT_PUBLIC_DEMO_ENABLED` bewust op `true`/`false`; `DEMO_ONLY` en `SITE_NOINDEX` uit | `.env` op Vercel | Demo, cron en rate limiting werken met deze waarden | Echte accounts mogelijk; zoekmachines mogen indexeren |
| 7 | **Eigen domein** (humanahead.nl) aan het Vercel-project koppelen, `NEXT_PUBLIC_SITE_URL` daarop zetten, Supabase-auth-URL's en Mollie-webhook naar dat domein | Vercel → Domains; DNS bij de registrar | Canonicals, sitemap, OG-beelden en e-mails lezen het domein uit de config | Links in e-mails en bewijzen (`/verify`) wijzen naar het echte domein |
| 8 | **Juridische toets bijlagen en lessen**: vier open vragen in `docs/human-ahead/bijlagen-review-2026-12-01/juridische-toets.md` (opvolgmail na offerte, aanbieder bij artikel 50, artikel 4 als inspanningsverplichting, disclaimer bij betaald lidmaatschap) | Jurist | Alle beweringen gecontroleerd tegen de bron; één te ruime zin al gecorrigeerd | Teksten zo nodig aanpassen; datum in de bijlagen bijwerken |

## IMPORTANT — vóór of kort na lancering

- [ ] **Besluit over de werkplekweergave** (branch `design/visual-storytelling-2`): nu alleen als preview; meenemen naar productie of niet. De branch loopt bij met `design/learning-credentials`.
- [ ] **Remotion-licentie**: besluit nodig vóór Remotion in productie gebruikt wordt (zie het geheugen over de lablaag); nu niet in gebruik in productie.
- [ ] **Eén volledige leerlingtest** met twee of drie echte ondernemers: één les van start tot quiz, op laptop en telefoon, met wat ze niet begrijpen genoteerd.
- [ ] **Les-e2e op de productie-URL** draaien na het koppelen van het domein en de database (nu tegen de lokale productiebuild).
- [ ] **Video's opnemen** voor de 13 geplande schermopnames; scripts, hoofdstukken en overlays staan klaar in `src/content/video-production/`. Tot die tijd tonen lessen geen speler (bewust), alleen de volledige geschreven les.
- [ ] **Google Analytics 4-import** activeren: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GA4_TOKEN_KEY` (32 bytes base64). Code en OAuth-flow zijn af; de first-party snippet werkt al zonder.
- [ ] **Google-login** (optioneel): provider in Supabase inschakelen en `NEXT_PUBLIC_AUTH_GOOGLE=true`.
- [x] **Visuele snapshots** staan vast (62 schermen, licht en donker, drie breedtes); bijwerken na elke bewuste ontwerpwijziging.
- [ ] **Echte auteursnamen** in `src/config/site.ts` (`editorialAuthor`) zodra de redactie namen wil tonen (Person-schema volgt dan automatisch in artikelen).
- [ ] **Teams-voorwaarden (B2B)** definitief maken zodra het Teams-aanbod vaststaat.
- [ ] **Lighthouse-run** op productie-URL (homepage, membership, artikel, cursus, dashboard) en LCP-afbeeldingen controleren.

## POST-LAUNCH

- Benchmarkdata verzamelen (minimaal 20 bedrijven en 3 meetrondes per branche) vóór publicatie van branchecijfers.
- Echte ledenverhalen op `/stories` naast de drie voorbeeldbedrijven, alleen met toestemming en cijfers.
- Facturen met btw-specificatie via een boekhoudkoppeling (nu: betalingsbewijs per betaling).
- Higgsfield-beeld (vereist ingelogd account + Playwright) als aanvulling op de huidige fotografie en native graphics.
- Teams-werkruimte (seats, uitnodigingen, teamrapportage) — schema en prijzen staan, UI volgt.
