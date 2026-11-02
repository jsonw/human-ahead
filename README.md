# Human Ahead

> Technologie beweegt snel. Mensen die weten hoe ze haar gebruiken, bewegen vooruit.

Human Ahead is een Nederlands leer- en groeiplatform voor ondernemers, zzp'ers, startups en MKB: AI begrijpen én praktisch toepassen. **Learn → Build → Measure → Improve.**

- Publieke site: cursussen, membership, prijzen, blog en guides (18 artikelen), tools (directory + 4 interactieve hulpmiddelen), playbooks, begrippen, voorbeeldtrajecten, contact, legal.
- Leeromgeving (`/app`): dashboard, AI Opportunity Scan, 9 cursussen / 171 volledig geschreven lessen, quizzen, XP, badges, certificaten, bookmarks, notities, implementatietaken, AI Visibility (monitorset, metingen, GEO Readiness Audit, AI-verkeer), lidmaatschap en facturatie, instellingen.
- Admin (`/admin`): overzicht met lanceringsblokkades, gebruikersbeheer, support, reviewwachtrij, content- en cursusstatus, auditlog.
- Demo (`/demo`): dezelfde app met een in-memory lid.

## Stack

Next.js 16 (App Router, Server Components, Server Actions, `proxy.ts`) · React 19 · TypeScript · Tailwind CSS v4 · Motion · MDX · Supabase (Postgres, Auth, RLS) · Mollie (betalingen) · Resend (e-mail) · Vitest · Playwright + axe · Vercel.

## Snel starten

```bash
npm install
cp .env.example .env.local      # minimaal: Supabase-waarden, of alleen de demo
npm run dev                     # http://localhost:3210
npm run verify                  # typegen + typecheck + lint + unit tests + contentvalidatie + build
npm run test:e2e                # Playwright: publiek, demo, toegankelijkheid, visuele snapshots
```

Zonder Supabase werkt de publieke site volledig en is de leeromgeving via `/demo` te bekijken. Met Supabase werken accounts, voortgang, admin en (met Mollie) betalingen.

## Architectuur

```
src/
  app/
    (marketing)/   publieke site — Header/Footer-schil, legal-pagina's, contact, tools
    (auth)/        login, register, forgot-password (+ Google OAuth-knop)
    auth/callback  afronden van e-mailverificatie, reset, e-mailwijziging, OAuth
    app/           leeromgeving — sidebar-schil, server-side beveiligd, entitlements
    admin/         beheer — alleen role = 'admin', elke actie in admin_audit_log
    api/           billing/webhook (Mollie), analytics, visibility/collect, cron/daily, integrations/ga4
    demo/          start/verlaat de demo-sessie
    og/            dynamische Open Graph-afbeeldingen
    sitemap.ts, robots.ts, llms.txt/route.ts, error.tsx
  components/
    brand/         HumanIcon, CourseVisual (9 cursusidentiteiten), AheadPath (merkmotion)
    marketing/     ProductShowcase, JourneyPath, PhotoBlock, ChaosToClarity, CourseCard, FAQ, ContactForm, …
    learn/         AppShell, DemoTour, ScanForm, BillingForms, SettingsForms, AutoAuditForm, charts, …
    content/       MDX-componenten: Callout, PromptBlock, Checklist, TryIt, diagrams, AutomationMap, ArticleView, CorrectionNote
    consent/       CookieConsent, Analytics (first-party, alleen na toestemming)
    tools/         ToolMatrix, GeoChecklist, UseCaseLibrary, CostCalculator
  content/         courses/ (9 × TS), lessons/ (171 × MDX), articles/ (18 × MDX), video-production/ (13 blueprints),
                   glossary, tools, playbooks, paths, gamification, use-cases
  config/          site.ts, company.ts (juridische identiteit), pricing.ts, navigation.ts, ai-referrers.ts
  lib/
    repo/          LearningRepo-interface, SupabaseRepo, DemoRepo (+ seed)
    session.ts     getSession/requireSession (demo-cookie eerst, dan Supabase; geblokkeerde accounts → /suspended)
    entitlements.ts  de enige plek waar plannen rechten bepalen
    billing/mollie.ts  checkout, webhookverwerking, opzeggen, reconcile, betalingen
    email/         Resend-adapter, templates, weekoverzicht, afmeldlinks
    geo/           safe-fetch (SSRF-guard) + audit (parser, checks, scoring)
    visibility/    referrer-classificatie, GA4-import
    admin.ts, analytics.ts, rate-limit.ts, consent.ts, og.ts, seo.tsx, learning.ts, utils.ts
  proxy.ts         sessie-verversing en routebeveiliging
supabase/migrations/0001_schema.sql, 0002_launch.sql
scripts/           seed.ts, validate-content.ts, check-links.ts
tests/unit         Vitest · tests/e2e  Playwright (public, demo, a11y, visual, auth)
docs/              lesson-authoring.md, image-licenses.md, legal-sources.md, launch-checklist.md
```

### Contentmodel: hybride, repo-first

Catalogus-content (cursussen, lessen, artikelen, begrippen, tools, playbooks, use cases) staat **in de repository** als getypte TypeScript + MDX: versiebeheerd, reviewbaar, statisch gerenderd. Supabase **spiegelt de metadata** (`npm run seed`) voor zoeken, relaties en status-overrides, en is **eigenaar van alles wat persoonlijk is**.

Admin beheert bewust alleen status en controledatum; teksten wijzigen gaat via een pull request. Dat staat zo in het admin-scherm.

### Contentstatus

- **9 cursussen, 171 lessen: allemaal geschreven** (volledig, met diagrammen, oefeningen, templates en quizzen). Geen placeholder blijft over; `npm run validate:content` faalt op "wordt nog geschreven", lorem, TODO en onge-escapete MDX-accolades.
- **18 artikelen** (15 launch + 3 flagships) met direct antwoord, TOC, visuals, correctieknop en "controle nodig"-markering na 180 dagen.
- **Video's**: 13 lessen hebben een geplande schermopname. Zolang er geen opname is, toont de les **geen speler** — alleen de volledige geschreven les. Productieklare scripts, hoofdstukken, overlays en transcripten staan in `src/content/video-production/`.
- **Voorbeeldbedrijven** Studio Noord, Van Dijk Installatie en Mira Coaching zijn fictief en consistent; `/stories` zegt dat expliciet.
- Schrijfinstructie voor lessen: `docs/lesson-authoring.md`. Reviewtermijnen: tools 90 dagen, overige content 180 dagen (`/admin/review`).

### Visuals

- Fotografie: acht beelden van Pexels (commerciële licentie, provenance in `docs/image-licenses.md`), lokaal in `public/photos`, via `next/image` met expliciete sizes. Elke foto heeft een taak (herkenning, aspiratie, menselijkheid, verhaal).
- Native graphics: cursusidentiteiten, diagrammen, grafieken, de Ahead Path als merkmotion (`AheadPath`, `JourneyPath`), alles themabewust en `prefers-reduced-motion`-veilig.
- Open Graph: `/og?title=…&kind=…` genereert per pagina een leesbare, gebrande afbeelding (homepage, artikelen, guides, cursussen, tools).
- **Higgsfield**: de aangeleverde skills werken via een ingelogde browsersessie op higgsfield.ai plus Playwright. In deze omgeving was geen ingelogd account beschikbaar; de skills zijn uitgepakt en beoordeeld, niet ingezet. Zodra een account beschikbaar is: campagnebeeld, cursus-artwork en editorial visuals volgens de richting "mens + bedrijf + vooruitgang + intelligente technologie", geen clichés.

## Auth, accounts en beheer

- Registratie met expliciete voorwaarden-checkbox en **losse** nieuwsbrief-opt-in; verificatie via `/auth/callback` (PKCE en token-hash); generieke foutmeldingen (geen adresenumeratie); rate limiting op login, registratie en reset.
- Login, logout, sessieverversing (`proxy.ts`), wachtwoord wijzigen, wachtwoord herstellen, e-mailadres wijzigen (met bevestiging), **account verwijderen** (zelfservice, cascade, lopend abonnement eerst opgezegd).
- Google-login: klaar in code; aanzetten met `NEXT_PUBLIC_AUTH_GOOGLE=true` nadat de provider in Supabase is ingeschakeld.
- Geblokkeerde accounts (`profiles.status = 'suspended'`) landen op `/suspended`; entitlements zijn dan nul.
- Admin (`/admin/users`): zoeken en filteren (plan, rol, status), detail met leeroverzicht, certificaten, abonnement en auditlog per gebruiker; acties: plan (met verplichte reden), rol (met expliciete bevestiging voor admin), blokkeren/vrijgeven, herstelmail. Privénotities zijn voor niemand zichtbaar (RLS). Alles server-side geautoriseerd (`requireAdmin`) en gelogd (`admin_audit_log`).

## Lidmaatschap en betalingen (Mollie)

- Plannen en prijzen uitsluitend in `src/config/pricing.ts`; consumentenprijzen incl. btw, Teams excl. btw; het exacte bedrag staat vóór betalen op het scherm.
- Checkout: `/app/billing?plan=ahead|ahead-pro&interval=monthly|yearly` (Founding via `plan=founding`). Eerste betaling (iDEAL/kaart) → mandaat → Mollie-abonnement dat vanaf de volgende periode incasseert.
- Webhook `/api/billing/webhook`: verificatie door de betaling bij Mollie op te halen (nooit op basis van de request body); idempotent via `payment_events`; verwerkt paid / failed / expired / canceled, verlengingen en planwissels. Teruggkeer op `/app/billing?return=1` activeert niets.
- Opzeggen: één bevestiging, toegang tot einde periode, daarna Explore (`/api/cron/daily` zet verlopen abonnementen om). Betalingsgeschiedenis en betalingsbewijzen per betaling.
- Entitlements (`src/lib/entitlements.ts`) bepalen overal wat een plan mag: cursussen, quizzen, templates, AI Visibility, Pro-functies, limieten.

## E-mail (Resend)

Templates in `src/lib/email/templates.ts`: welkom, cursus afgerond, betaling bevestigd/verlengd, lidmaatschap gewijzigd/opgezegd/past due, weekoverzicht (alleen bij aangezette leerherinneringen, met ondertekende afmeldlink), account verwijderd, supportontvangst. Zonder `RESEND_API_KEY` worden mails gelogd in `email_log` en in de console. Marketingmail alleen met vastgelegde toestemming (`newsletter_consent_at`).

## AI Visibility

- **AI-verkeer**: first-party snippet (`public/ha-visibility.js` + `/api/visibility/collect`) slaat alleen AI-herleidbare landingen op (bron, host, pad) — geen cookies of IP's. GA4-import via OAuth (`/api/integrations/ga4/*`, `src/lib/visibility/ga4.ts`) is af en vereist Google-credentials. Bronnenlijst centraal in `src/config/ai-referrers.ts` en tabel `ai_referrer_sources`; beperkingen staan letterlijk in de UI.
- **Vermeldingen en citaties**: monitorset van commerciële vragen, handmatige metingen per assistent.
- **GEO Readiness Audit** (`src/lib/geo/`): automatische audit van waarneembare factoren (status, robots, sitemap, canonical, titel, koppen, eerste alinea, schema, auteur/datum, interne links, CTA) in zeven dimensies met actieplan en lesverwijzing. SSRF-beveiligd: alleen http(s), DNS-resolutie met blokkade van private/loopback/link-local/metadata-ranges (v4 en v6), max 3 redirects met hervalidatie, time-out en responslimiet. Rate-limited per lid; publieke zelfbeoordeling op `/tools/geo-checklist`.

## Legal en consent

- `/privacy`, `/cookies`, `/terms`, `/abonnementsvoorwaarden`, `/disclaimer`: werkconcepten afgestemd op de werkelijke verwerkingen en flows; bronnen en open punten in `docs/legal-sources.md`. **Laat deze documenten vóór commerciële lancering controleren door een Nederlandse jurist** (blocker in `docs/launch-checklist.md`).
- Bedrijfsidentiteit in `src/config/company.ts` via env-variabelen; tot die zijn ingevuld tonen de pagina's `[INVULLEN]` en meldt het admin-dashboard welke velden ontbreken.
- Cookiebanner met gelijkwaardige keuzes (Accepteren / Alleen noodzakelijk / Aanpassen), aanpasbaar via de footer; thema en checklists alleen met voorkeuren-toestemming; first-party statistieken alleen na toestemming; geen marketingcookies.
- Herroepingsrecht: expliciete instemming met directe levering bij het afrekenen; opzeggen zonder drempels.

## Analytics

First-party events in `analytics_events` (server-side: signup, onboarding, scan, les/cursus afgerond, checkout, opzegging, metingen, audits; client-side alleen page views en CTA-klikken met toestemming). Geen third-party scripts.

## Beveiliging

- Geheimen alleen server-side; `createAdminClient()` (service role) uitsluitend in webhooks, admin-acties na `requireAdmin`, accountverwijdering, cron en logging.
- RLS op elke persoonlijke tabel; admin-leespolicies alleen voor wat support nodig heeft (nooit notities); `profiles: admin update` voor plan/rol/status.
- Rate limiting (in-memory + durable `rate_limit_hit`) op login, registratie, reset, e-mailwijziging, contact, analytics, collect, audits en checkout.
- Zod-validatie in elke action en route; redirects alleen naar interne paden; webhook alleen op basis van opgehaalde provider-data; SSRF-guard op de crawler; honeypot op contactformulieren; error boundaries zonder stacktraces (alleen een digest).

## Supabase

1. Maak een project; voer `supabase/migrations/0001_schema.sql` en daarna `0002_launch.sql` uit.
2. Zet `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
3. Auth → URL configuration: site-URL en redirect `https://<domein>/auth/callback`. Optioneel Google-provider.
4. Maak jezelf admin: `update public.profiles set role = 'admin' where id = '<jouw user id>';`
5. `npm run seed` om de catalogus te spiegelen.

## Testen en kwaliteit

| Commando | Wat |
|---|---|
| `npm run verify` | typegen, `tsc`, ESLint (0 warnings), Vitest, contentvalidatie, productiebuild |
| `npm run test` | unit: prijzen, entitlements, voortgang/XP, GEO-parser en -scoring, SSRF-guard, referrer-classificatie, demo-token, consent, contentintegriteit |
| `npm run test:e2e` | Playwright: publieke pagina's, demo-flows (les, bookmark, notitie, quiz, XP, visibility, certificaat), axe-toegankelijkheid, visuele snapshots 375/768/1440 licht+donker; auth/admin/checkout met `E2E_SUPABASE=1` en testaccounts |
| `npm run validate:content` | ontbrekende lesteksten, placeholders, accolades, dubbele slugs, metadata, relaties, blueprints, fotolicenties |
| `npm run check:links` | interne linkcrawler tegen een draaiende server |

## Deploy (Vercel)

- Framework Next.js, regio `fra1`; `vercel.json` bevat beveiligingsheaders, `noindex` op `/app` en `/admin`, CORS voor de snippet en de dagelijkse cron (`/api/cron/daily`, `CRON_SECRET`).
- Omgevingsvariabelen volgens `.env.example`. Mollie-webhook en Supabase-redirect wijzen naar het productiedomein.

## Lancering

Zie `docs/launch-checklist.md`. Blockers zijn uitsluitend zaken die de eigenaar moet aanleveren: juridische bedrijfsgegevens, juridische review, Mollie-sleutel, Supabase-productieproject, e-mailprovider en productiesecrets. Al het overige is gebouwd en geverifieerd.
