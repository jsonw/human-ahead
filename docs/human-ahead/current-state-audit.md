# Human Ahead — audit van de huidige staat

Datum: 19 november 2026. Geverifieerd tegen de werkende codebase (tak `design/ux-ui-redesign`, commit `ee0dd90` als vertrekpunt), niet uit herinnering. Waar iets niet is gecontroleerd staat dat erbij.

## 1. Technische basis

| Onderdeel | Bevinding | Bron |
|---|---|---|
| Framework | Next.js 16.3.8, App Router, `proxy.ts` als middleware-laag, `next typegen` voor `PageProps<"/route">` | `package.json`, `src/proxy.ts` |
| UI | React 19.2.8, TypeScript 5 strict, target ES2017 | `package.json`, `tsconfig.json` |
| Styling | Tailwind CSS 4 met `@theme`, semantische CSS-variabelen, `data-theme` voor licht/donker | `src/app/globals.css` |
| Content | MDX via `@next/mdx` + `remark-gfm`; 9 cursussen, 172 lessen, 18 artikelen, glossary, playbooks, tools, use-cases | `src/content/**`, `scripts/validate-content.ts` |
| Data | Supabase (`@supabase/supabase-js` 2.117, `@supabase/ssr` 0.12) met 46 tabellen in twee migraties, RLS op 32 plekken ingeschakeld | `supabase/migrations/0001_schema.sql`, `0002_launch.sql` |
| Repository-laag | `LearningRepo`-interface met `SupabaseRepo` en in-memory `DemoRepo`; de demo draait de volledige app op een gesigneerde cookie | `src/lib/repo/*`, `src/lib/demo.ts` |
| Rechten | Eén bron voor planrechten: `src/lib/entitlements.ts` | — |
| Betalen | Mollie: eerste betaling → mandaat → abonnement; webhook verifieert door de betaling op te halen | `src/lib/billing/mollie.ts`, `src/app/api/billing/webhook` |
| E-mail | Resend, templates en wekelijkse recap; cron via Vercel | `src/lib/email/*`, `src/app/api/cron/daily` |
| Validatie | Zod 4 voor server actions en formulieren | — |
| Tests | Vitest 3 (33 unittests vóór deze fase), Playwright 1.64 met axe (56 functionele tests, 11 axe-checks, 30 visuele referenties op 375/768/1440 licht+donker) | `tests/unit`, `tests/e2e` |
| Scripts | `verify` = typegen → typecheck → lint (0 warnings) → unit → validate:content → build | `package.json` |
| Omgeving | 24 variabelen in `.env.example`; service-role-sleutel alleen server-side (webhooks, admin, cron) | `.env.example` |
| Omvang | ~20.600 regels TypeScript/TSX in `src/` | `wc -l` |

Niet gecontroleerd in deze audit: de productiedatabase zelf (geen toegang nodig voor deze fase), de Vercel-deployconfiguratie en live analytics.

## 2. Bestaande functionaliteit (routes)

Publiek (`(marketing)`): home, courses + cursusdetail + gratis previewlessen, academy, membership, pricing, for-business, teams, blog + artikel, guides, playbooks, glossary, tools (overzicht, detail, GEO-checklist, keuzehulp, kostencalculator, use-cases), stories, about, contact, redactie, juridische pagina's (privacy, cookies, terms, abonnementsvoorwaarden, disclaimer).

Auth: login, register, forgot-password, `/auth/callback`, `/demo` (in/uit), `/suspended`, `/unsubscribe`.

Leeromgeving (`/app`): vandaag (dashboard), learn (cursusoverzicht), courses/[course] (cursuspagina), courses/[course]/[lesson] (les), courses/[course]/quiz/[module], paths, playbooks, bookmarks, templates, tools, execute (implementatietaken), growth, visibility (+ setup, audit), scan, achievements, certificates, profile, settings, billing (+ receipt), onboarding (+ klaar).

Admin: dashboard, users (+ detail), courses, content, review, tools, support, audit.

API: analytics, billing/webhook, cron/daily, integrations/ga4 (start, callback), visibility/collect, `/llms.txt`, `/certificate/[id]` (publiek verifieerbaar).

Alle 196 pagina's bouwen; de volledige suite was groen bij aanvang.

## 3. UX/UI en content

- **Informatiearchitectuur**: publieke site (marketing) en leeromgeving (`/app`) zijn gescheiden, met de gratis previewles als brug. De leeromgeving heeft sinds commit `ee0dd90` een bovenbalk met vier richtingen (Vandaag, Leren, Bouwen, Meten); de linkerkolom is vrij voor de cursusboom.
- **Ontwerpsysteem**: canvas/surface-splitsing, semantische typeschaal, één radiusfamilie, drie schaduwniveaus, zes pigmenten met bijbehorende inkt- en randlijn-tokens, aquarelwassingen. Outfit voor koppen, Inter voor lopende tekst, JetBrains Mono voor labels.
- **Lesweergave**: elke les is een reeks stappen (uit de koppen van de les), met stappenbalk, kompas rechts en een cursusboom met vastgezette voortgang. Diagramcomponenten bouwen stuk voor stuk op.
- **Content**: 172 lessen met een vaste opbouw (Wat je leert → Waarom → De kern → Zo werkt het → Voorbeeld → Template → Controleer jezelf → Samengevat → Volgende les). 97 lessen bevatten een `ConceptDiagram`; 35 lessen hebben geen diagramcomponent.
- **Toegankelijkheid**: axe-suite groen op elf pagina's inclusief dashboard en les; alle kleurparen gecontroleerd op 4.5:1; focusringen op alle velden.
- **Responsief**: geen horizontale overflow op 390/768/1280 (geautomatiseerd); de cursusboom is op telefoons ingeklapt.
- **Conversiepaden**: home → register; home → demo; cursus → preview → membership/register. De previewles is indexeerbaar.

## 4. Vastgestelde beperkingen vóór deze fase

1. Geen enkele les had een geanimeerde, bestuurbare visual; de "visual" was een statisch diagram dat zich met opbouw-animatie toonde.
2. De homepage demonstreerde het product niet; hij beschreef het.
3. Registratie na een preview kwam uit op de onboarding, niet terug in de les.
4. Er bestond geen scène-schema of engine; elke visuele component was een losse React-component zonder gedeelde tijdlijn of camera.

Deze vier punten zijn het vertrekpunt van het migratieplan.
