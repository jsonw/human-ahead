# Digitale bewijzen: architectuur

## Soorten (`src/content/credentials.ts`)

| Soort | Voorwaarde (server-side getoetst) | Wat het zegt |
|---|---|---|
| completion · Cursus afgerond | alle lessen van de cursus | deelname, geen toets |
| assessed · Kennis getoetst | alle lessen + alle modulequizzen ≥ 70% | kennis, geen praktijkvaardigheid |
| path · Leerroute afgerond | alle cursussen van de leerroute | breedte |
| project · Toegepast project | eindproject beoordeeld door een mens met rubric | nog niet beschikbaar (geen beoordelingsproces) |

Herleidbaar: leerdoel (`youLearn`) → activiteit (lessen, quizzen) → bewijs (voortgang, `quiz_attempts.passed`) → voorwaarde (`progressToward`) → bewijs (`certificates`).

## Data

`certificates`: `course_slug` (cursus of leerroute), `kind`, `verification_code` (nieuw 128-bit), `subject_version`, `public`, `revoked_at`, `revoked_reason`, `learner_name`, `issued_at`. Uniek per (gebruiker, onderwerp, soort).

## Integriteit

- Uitreiken: `awardCredentials` in `src/app/app/actions.ts` toetst de voorwaarden aan opgeslagen voortgang en quizpogingen, en schrijft met de service-role. Leerlingen mogen alleen lezen en `public` wijzigen (kolomrecht).
- Controleren: `verify_credential(code)` (security definer), alleen openbare bewijzen, alleen publieke velden. Een pdf of afbeelding is geen bewijs; de pagina is dat wel.
- Intrekken: `revoked_at` + reden; de pagina toont "Ingetrokken", de pdf geeft 410.
- Privacy: alleen naam, bewijs, datum, soort, eisen, vaardigheden, status. Geen e-mail, antwoorden of notities. `noindex`. De houder kiest openbaar of privé.

## Routes

`/verify/[code]` (openbaar), `/verify/[code]/certificaat` (pdf), `/certificate/[id]` → permanente doorverwijzing.

## Open Badges 3.0 / W3C VC

Geëvalueerd, nu niet gebouwd. Het vraagt sleutelbeheer (Ed25519 of RS256), JSON-LD, een gehoste statuslijst en optioneel certificering; LinkedIn leest het niet. Het datamodel (stabiele ids `onderwerp:soort`, intrekking) maakt een latere export mogelijk zonder migratie.
