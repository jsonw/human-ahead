# Audit prestaties en certificaten (27 november 2026)

## Wat er was

| Onderdeel | Hoe het werkte | Oordeel |
|---|---|---|
| Badges (14) | `content/gamification.ts`: eerste les, per cursus afgerond (9), alle cursussen, 7 dagen op rij, 100 lessen, founding member | Cursusbadges en engagement door elkaar; allemaal even zwaar gepresenteerd |
| XP en niveaus | onveranderlijk grootboek, unieke reden per gebeurtenis | Goed; motivatie, geen kwalificatie |
| Certificaat | bij "alle lessen afgerond", één per cursus | Alleen deelname; **tekst claimde "heeft het eindproject opgeleverd"**, wat niet gecontroleerd werd |
| Verificatie | `/certificate/[code]`, 64-bit code | Bruikbaar, maar zie beveiliging |
| Delen | LinkedIn share-offsite | Geen "toevoegen aan profiel", geen pdf |
| Prestatiepagina | niveaus + 14 badges in een raster | Geen onderscheid tussen bewijs en mijlpaal; geen eisen of voortgang |

## Beveiliging en privacy (gevonden en opgelost)

1. **Iedereen kon alle openbare certificaten opvragen.** De policy "public verify" gaf anoniem leesrecht op de tabel; met de publieke sleutel kon je alle namen ophalen. → Openbare controle alleen via `verify_credential(code)` (één code, alleen publieke velden).
2. **Leerlingen konden zelf certificaten aanmaken of wijzigen.** De policy "own" gaf insert/update/delete. → Alleen lezen en de zichtbaarheid aanpassen; uitreiken met de service-role na server-side controle.
3. **E-mailadres als naam** als er geen naam was ingevuld, en dus openbaar op het certificaat. → "Lid van Human Ahead".
4. **Te stellige tekst** ("eindproject opgeleverd"). → Tekst per soort bewijs, met wat het wel en niet zegt.

Migratie: `supabase/migrations/0003_credentials.sql` (met `0003_credentials.down.sql`).
