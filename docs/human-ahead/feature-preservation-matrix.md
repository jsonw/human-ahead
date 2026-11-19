# Human Ahead — matrix van te behouden functionaliteit

Elke bestaande functie, wat ermee gebeurt in Human Ahead 2.0, en hoe dat wordt bewaakt. Statuslegenda: **B** behouden ongewijzigd · **V** verbeterd binnen de bestaande route · **H** herontworpen met behoud van doel · **D** bewust uitgefaseerd (geen gevallen).

| Functie | Routes / data | Besluit | Risico bij migratie | Regressietest | Status |
|---|---|---|---|---|---|
| Accounts, inloggen, registreren, wachtwoord vergeten | `(auth)/*`, `auth/callback`, Supabase Auth, `profiles` | **B** | Geen schemawijziging. Registratie krijgt `?next=` voor terugkeer naar een les (bestond al in de callback). | `auth.spec.ts` (overgeslagen zonder database), handmatig in demo | Werkt |
| Sessies, demo-sessie, uitloggen | `/demo`, `DEMO_COOKIE`, `session.ts` | **B** | Geen | `demo.spec.ts` "demo cannot reach admin and can be left" | Groen |
| Profiel, voorkeuren, weekdoel, instellingen | `/app/profile`, `/app/settings`, `user_preferences`, `weekly_goals` | **B** | Geen | handmatig | Werkt |
| Cursussen, modules, lessen (content) | `src/content/courses`, MDX, `courses`/`lessons` tabellen | **V** | Eén les toegevoegd (`hoe-werkt-een-ai-assistent`, gratis, cursus 02). `Lesson.scene` is optioneel; bestaande lessen onaangeroerd. Lesaantallen in tellers stijgen van 171 naar 172. | `validate:content`, `content.test.ts` | Groen |
| Lesweergave (tekstles) | `/app/courses/[c]/[l]` | **V** | Stappenspeler uit de vorige fase blijft; chrome gedeeld met de scèneles | `demo.spec.ts` "player shows one step at a time" | Groen |
| Lesweergave (scèneles) | zelfde route, `lesson.scene` | **H (nieuw)** | Alleen actief voor lessen met een scène | `demo.spec.ts` "animated lesson" ×2 | Groen |
| Gratis previewles (publiek, SEO) | `/courses/[c]/preview/[l]`, `generateStaticParams` | **V** | Scèneles krijgt brede weergave; URL en metadata ongewijzigd; tekstlessen onveranderd | `public.spec.ts` "interactive lesson is playable" | Groen |
| Voortgang, afronden, XP, streaks, badges | `lesson_progress`, `xp_ledger`, `user_badges`, `learning_activity`, `setLessonComplete` | **B** | Geen; de scèneles rondt af via dezelfde actie | `demo.spec.ts` "complete, bookmark and note" | Groen |
| Notities, bladwijzers | `user_notes`, `bookmarks` | **B** | Geen | idem | Groen |
| Quizzen, certificaten | `quiz_*`, `certificates`, `/certificate/[id]` | **B** | Geen | `demo.spec.ts` quiz + certificate | Groen |
| Dashboard, leerpaden, aanbevelingen | `/app`, `/app/paths`, `learning.ts` | **B** | Geen | `demo.spec.ts` "dashboard shows the member state" | Groen |
| Implementatietaken, groei | `/app/execute`, `/app/growth`, `implementation_tasks` | **B** | Geen | handmatig | Werkt |
| AI Visibility (meting, audit, GA4) | `/app/visibility/*`, `api/visibility/collect`, `api/integrations/ga4/*` | **B** | Geen | `demo.spec.ts` "AI Visibility renders" | Groen |
| Membership, prijzen, Mollie, webhook, bonnen | `/membership`, `/pricing`, `/app/billing/*`, `api/billing/webhook`, `subscriptions`, `payment_events` | **B** | Geen | `pricing.test.ts`, `entitlements.test.ts`; webhook handmatig in Mollie-test | Groen |
| E-mail, cron, uitschrijven | `lib/email`, `api/cron/daily`, `/unsubscribe` | **B** | Geen | handmatig | Werkt |
| Admin | `/admin/*`, `admin_audit_log` | **B** | Geen | `demo.spec.ts` (demo mag niet in admin) | Groen |
| Marketingpagina's, blog, guides, glossary, tools | `(marketing)/*` | **V** | Homepage: hero toont de scène en de primaire CTA wijst naar de interactieve les; overige pagina's ongewijzigd | `public.spec.ts`, `a11y.spec.ts`, visuele referenties | Groen |
| SEO (sitemap, robots, structured data, llms.txt) | `sitemap.xml`, `robots.txt`, `lib/seo.tsx`, `/llms.txt` | **B** | Geen URL verwijderd of verplaatst | `public.spec.ts` "legal pages exist" + build | Groen |
| Consent en analytics | `CookieConsent`, `api/analytics` | **B** | Geen | `public.spec.ts` cookie banner | Groen |
| Thema (licht/donker) | `ThemeToggle`, `data-theme` | **B** | Engine gebruikt de thema-tokens; donkere modus getest in visuele referenties | `visual.spec.ts` | Groen |

## Gegevensintegriteit

- Geen migratie nodig voor deze fase: de scène is contentdata in de repository, geen databasewijziging.
- Geen tabel is aangeraakt, gereset of hernoemd. RLS onveranderd.
- Bestaande voortgang blijft kloppen: lesafronding sleutelt op `course_slug` + `lesson_slug`; de nieuwe les krijgt een nieuwe slug en raakt geen bestaande rijen.

## Terugvalstrategie

Alles staat op de tak `design/ux-ui-redesign`; `main` is onaangeroerd. Terugdraaien is `git checkout main`. Binnen de tak is de scèneles één `scene`-veld: verwijderen zet de les terug naar de tekstweergave.
