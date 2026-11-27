-- 0003 · Digitale bewijzen (credentials)
-- Omkeerbaar: zie 0003_credentials.down.sql. Raakt geen bestaande rijen behalve de standaardwaarde 'completion'.
--
-- 1. Soorten bewijs naast elkaar: completion, assessed, path, project.
-- 2. Intrekken met reden en datum (een ingetrokken bewijs blijft controleerbaar als "ingetrokken").
-- 3. Langere, niet te raden codes voor nieuwe bewijzen (128 bit); bestaande codes blijven geldig.
-- 4. Openbare controle alleen via verify_credential(code): geen lijst van alle openbare certificaten meer
--    voor anonieme bezoekers, en alleen de velden die op de verificatiepagina staan.

alter table public.certificates add column if not exists kind text not null default 'completion'
  check (kind in ('completion', 'assessed', 'path', 'project'));
alter table public.certificates add column if not exists subject_version int;
alter table public.certificates add column if not exists revoked_at timestamptz;
alter table public.certificates add column if not exists revoked_reason text;
alter table public.certificates alter column verification_code set default encode(gen_random_bytes(16), 'hex');

-- Eén bewijs per soort per onderwerp (cursus of leerroute).
alter table public.certificates drop constraint if exists certificates_user_id_course_slug_key;
alter table public.certificates drop constraint if exists certificates_user_subject_kind_key;
alter table public.certificates add constraint certificates_user_subject_kind_key unique (user_id, course_slug, kind);

-- Anoniem lezen van de tabel stopt; controleren kan per code via de functie hieronder.
drop policy if exists "certificates: public verify" on public.certificates;

create or replace function public.verify_credential(code text)
returns table (learner_name text, course_slug text, kind text, issued_at timestamptz, verification_code text, subject_version int, revoked_at timestamptz, revoked_reason text)
language sql stable security definer set search_path = public as $$
  select c.learner_name, c.course_slug, c.kind, c.issued_at, c.verification_code, c.subject_version, c.revoked_at, c.revoked_reason
  from public.certificates c
  where c.verification_code = code and c.public = true
  limit 1;
$$;
revoke all on function public.verify_credential(text) from public;
grant execute on function public.verify_credential(text) to anon, authenticated;

-- 5. Integriteit: een leerling kan zijn bewijzen lezen en alleen zelf kiezen of ze openbaar zijn.
--    Uitreiken en intrekken gebeurt server-side met de service-role, ná controle van de voorwaarden.
--    (Voorheen gaf "certificates: own" ook insert/update/delete: zelf een certificaat aanmaken kon.)
drop policy if exists "certificates: own" on public.certificates;
drop policy if exists "certificates: own read" on public.certificates;
create policy "certificates: own read" on public.certificates for select using (auth.uid() = user_id);
drop policy if exists "certificates: own visibility" on public.certificates;
create policy "certificates: own visibility" on public.certificates for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke insert, update, delete on public.certificates from anon, authenticated;
grant update (public) on public.certificates to authenticated;
