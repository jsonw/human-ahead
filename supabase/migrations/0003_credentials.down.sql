-- Terugdraaien van 0003_credentials.sql. Let op: rijen met kind <> 'completion' verdwijnen niet vanzelf;
-- verwijder of archiveer die eerst als de oude unieke sleutel (user_id, course_slug) terug moet.
drop policy if exists "certificates: own visibility" on public.certificates;
drop policy if exists "certificates: own read" on public.certificates;
grant insert, update, delete on public.certificates to authenticated;
create policy "certificates: own" on public.certificates for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop function if exists public.verify_credential(text);
create policy "certificates: public verify" on public.certificates for select to anon, authenticated using (public = true);
alter table public.certificates drop constraint if exists certificates_user_subject_kind_key;
-- alter table public.certificates add constraint certificates_user_id_course_slug_key unique (user_id, course_slug); -- alleen als er geen dubbele (user, course) meer zijn
alter table public.certificates alter column verification_code set default encode(gen_random_bytes(8), 'hex');
alter table public.certificates drop column if exists revoked_reason;
alter table public.certificates drop column if exists revoked_at;
alter table public.certificates drop column if exists subject_version;
alter table public.certificates drop column if exists kind;
