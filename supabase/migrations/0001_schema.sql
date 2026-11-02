-- ============================================================================
-- Human Ahead — database schema
--
-- Run in the Supabase SQL editor or via `supabase db push`.
--
-- Principles
-- * Catalog content (courses, lessons, articles, …) is authored in the repo
--   (src/content). These tables MIRROR that metadata (seeded by scripts/seed)
--   so search, relations and admin status overrides can live in the DB.
-- * Everything personal is owned by the user and protected by RLS: a member
--   can only read and write their own rows. Admin reads happen server-side
--   with the service role, never from the browser.
-- * XP is an append-only ledger with a unique reason per event, so repeating
--   an action can never award twice.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------- helper: now()
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ----------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  company text not null default '',
  avatar_url text,
  role text not null default 'member' check (role in ('member', 'pro', 'admin')),
  plan text not null default 'explore' check (plan in ('explore', 'ahead', 'ahead-pro', 'teams')),
  onboarding_completed boolean not null default false,
  weekly_goal int not null default 3 check (weekly_goal in (1, 3, 5, 7)),
  theme text check (theme in ('light', 'dark')),
  learning_reminders boolean not null default false,
  certificate_public boolean not null default true,
  founding_member boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles for select using (auth.uid() = id);
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();

-- Create the profile automatically on sign-up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, company)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), coalesce(new.raw_user_meta_data ->> 'company', ''))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ----------------------------------------------------------- user_preferences
create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  persona text,            -- starter | zzp | mkb | marketing | operations | developer | other
  interests text[] not null default '{}',
  experience text,         -- new | occasional | daily | advanced
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.user_preferences enable row level security;
drop policy if exists "prefs: own" on public.user_preferences;
create policy "prefs: own" on public.user_preferences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- -------------------------------------------------------------- businesses
-- "Mijn bedrijf" workspace. One per user in V1.
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null default '',
  website text not null default '',
  sector text not null default '',
  audience text not null default '',
  services text not null default '',
  channels text[] not null default '{}',
  objectives text not null default '',
  competitors text[] not null default '{}',
  brand_description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);
alter table public.businesses enable row level security;
drop policy if exists "businesses: own" on public.businesses;
create policy "businesses: own" on public.businesses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------ subscriptions
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null check (plan in ('explore', 'ahead', 'ahead-pro', 'teams')),
  interval text check (interval in ('monthly', 'yearly')),
  status text not null default 'active' check (status in ('active', 'past_due', 'cancelled', 'trialing')),
  provider text,                 -- e.g. 'stripe' / 'mollie'
  provider_subscription_id text,
  founding boolean not null default false,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists subscriptions_user_idx on public.subscriptions (user_id);
alter table public.subscriptions enable row level security;
drop policy if exists "subscriptions: read own" on public.subscriptions;
create policy "subscriptions: read own" on public.subscriptions for select using (auth.uid() = user_id);

-- --------------------------------------------------------- catalog mirrors
-- Mirrored from src/content by scripts/seed. Public read; writes only via
-- service role. `status` and `reviewed_at` here override the repo values.
create table if not exists public.courses (
  slug text primary key,
  number int not null,
  title text not null,
  subtitle text not null default '',
  category text not null,
  level text not null,
  outcome text not null default '',
  builds text not null default '',
  status text not null default 'published' check (status in ('draft', 'review', 'published', 'archived')),
  published_at date,
  updated_at date,
  reviewed_at date,
  content_version int not null default 1,
  search tsvector generated always as (to_tsvector('dutch', coalesce(title, '') || ' ' || coalesce(subtitle, '') || ' ' || coalesce(outcome, ''))) stored
);
create index if not exists courses_search_idx on public.courses using gin (search);

create table if not exists public.course_modules (
  id text primary key,            -- course_slug/module_slug
  course_slug text not null references public.courses (slug) on delete cascade,
  slug text not null,
  position int not null,
  title text not null,
  promise text not null default ''
);
create index if not exists course_modules_course_idx on public.course_modules (course_slug);

create table if not exists public.lessons (
  id text primary key,            -- course_slug/lesson_slug
  course_slug text not null references public.courses (slug) on delete cascade,
  module_id text not null references public.course_modules (id) on delete cascade,
  slug text not null,
  position int not null,
  title text not null,
  kind text not null,
  minutes int not null default 10,
  summary text not null default '',
  free boolean not null default false,
  xp int not null default 20,
  reviewed_at date,
  search tsvector generated always as (to_tsvector('dutch', coalesce(title, '') || ' ' || coalesce(summary, ''))) stored
);
create index if not exists lessons_course_idx on public.lessons (course_slug);
create index if not exists lessons_search_idx on public.lessons using gin (search);

create table if not exists public.lesson_resources (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null references public.courses (slug) on delete cascade,
  title text not null,
  kind text not null,
  description text not null default '',
  storage_path text
);

create table if not exists public.quiz_questions (
  id text primary key,            -- course_slug/module_slug/question_id
  module_id text not null references public.course_modules (id) on delete cascade,
  kind text not null,
  prompt text not null,
  explanation text not null default '',
  position int not null
);
create table if not exists public.quiz_options (
  id text primary key,            -- question_id/option_id
  question_id text not null references public.quiz_questions (id) on delete cascade,
  text text not null,
  correct boolean not null default false,
  position int not null
);

create table if not exists public.learning_paths (
  slug text primary key,
  title text not null,
  description text not null default '',
  for_who text not null default ''
);
create table if not exists public.learning_path_courses (
  path_slug text not null references public.learning_paths (slug) on delete cascade,
  course_slug text not null references public.courses (slug) on delete cascade,
  position int not null,
  primary key (path_slug, course_slug)
);

create table if not exists public.articles (
  slug text primary key,
  title text not null,
  description text not null default '',
  category text not null,
  direct_answer text not null default '',
  status text not null default 'published',
  published_at date,
  updated_at date,
  reviewed_at date,
  search tsvector generated always as (to_tsvector('dutch', coalesce(title, '') || ' ' || coalesce(description, '') || ' ' || coalesce(direct_answer, ''))) stored
);
create index if not exists articles_search_idx on public.articles using gin (search);

create table if not exists public.glossary_terms (
  slug text primary key,
  term text not null,
  short text not null,
  search tsvector generated always as (to_tsvector('dutch', coalesce(term, '') || ' ' || coalesce(short, ''))) stored
);
create index if not exists glossary_search_idx on public.glossary_terms using gin (search);

create table if not exists public.tools (
  slug text primary key,
  name text not null,
  vendor text not null default '',
  category text not null,
  what text not null default '',
  reviewed_at date,
  search tsvector generated always as (to_tsvector('dutch', coalesce(name, '') || ' ' || coalesce(what, ''))) stored
);
create index if not exists tools_search_idx on public.tools using gin (search);

create table if not exists public.playbooks (
  slug text primary key,
  title text not null,
  subtitle text not null default '',
  category text not null,
  minutes int not null default 30,
  outcome text not null default '',
  pro boolean not null default false,
  search tsvector generated always as (to_tsvector('dutch', coalesce(title, '') || ' ' || coalesce(subtitle, '') || ' ' || coalesce(outcome, ''))) stored
);
create index if not exists playbooks_search_idx on public.playbooks using gin (search);

create table if not exists public.content_relations (
  from_kind text not null, from_slug text not null,
  to_kind text not null,   to_slug text not null,
  relation text not null default 'related',
  primary key (from_kind, from_slug, to_kind, to_slug)
);

-- Public read on catalog mirrors. No insert/update/delete policy = only service role.
do $$
declare t text;
begin
  foreach t in array array['courses','course_modules','lessons','lesson_resources','quiz_questions','quiz_options','learning_paths','learning_path_courses','articles','glossary_terms','tools','playbooks','content_relations'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s: public read" on public.%I', t, t);
    execute format('create policy "%s: public read" on public.%I for select to anon, authenticated using (true)', t, t);
  end loop;
end $$;

-- ------------------------------------------------------------- enrollments
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (user_id, course_slug)
);
create index if not exists enrollments_user_idx on public.enrollments (user_id);
alter table public.enrollments enable row level security;
drop policy if exists "enrollments: own" on public.enrollments;
create policy "enrollments: own" on public.enrollments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------- lesson_progress
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  module_slug text not null,
  lesson_slug text not null,
  completed_at timestamptz not null default now(),
  video_seconds int not null default 0,
  unique (user_id, course_slug, lesson_slug)
);
create index if not exists lesson_progress_user_course_idx on public.lesson_progress (user_id, course_slug);
alter table public.lesson_progress enable row level security;
drop policy if exists "lesson_progress: own" on public.lesson_progress;
create policy "lesson_progress: own" on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.module_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  module_slug text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, module_slug)
);
alter table public.module_progress enable row level security;
drop policy if exists "module_progress: own" on public.module_progress;
create policy "module_progress: own" on public.module_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------ quiz_attempts
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  module_slug text not null,
  score int not null,
  total int not null,
  passed boolean not null,
  answers jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists quiz_attempts_user_idx on public.quiz_attempts (user_id, course_slug, module_slug);
alter table public.quiz_attempts enable row level security;
drop policy if exists "quiz_attempts: own" on public.quiz_attempts;
create policy "quiz_attempts: own" on public.quiz_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------ exercise_submissions
create table if not exists public.exercise_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  lesson_slug text not null,
  content text not null default '',
  completed boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, course_slug, lesson_slug)
);
alter table public.exercise_submissions enable row level security;
drop policy if exists "exercise_submissions: own" on public.exercise_submissions;
create policy "exercise_submissions: own" on public.exercise_submissions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------- user_learning_paths
create table if not exists public.user_learning_paths (
  user_id uuid not null references auth.users (id) on delete cascade,
  path_slug text not null,
  started_at timestamptz not null default now(),
  primary key (user_id, path_slug)
);
alter table public.user_learning_paths enable row level security;
drop policy if exists "user_learning_paths: own" on public.user_learning_paths;
create policy "user_learning_paths: own" on public.user_learning_paths for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- --------------------------------------------------------------- bookmarks
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('lesson', 'article', 'tool', 'playbook', 'glossary', 'prompt')),
  ref text not null,              -- e.g. 'seo-geo-ai-search/wat-is-geo' or 'chatgpt'
  title text not null default '',
  href text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, kind, ref)
);
create index if not exists bookmarks_user_idx on public.bookmarks (user_id, created_at desc);
alter table public.bookmarks enable row level security;
drop policy if exists "bookmarks: own" on public.bookmarks;
create policy "bookmarks: own" on public.bookmarks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- -------------------------------------------------------------- user_notes
-- Private lesson notes. Never readable by anyone else, including admins via RLS.
create table if not exists public.user_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  lesson_slug text not null,
  body text not null default '',
  updated_at timestamptz not null default now(),
  unique (user_id, course_slug, lesson_slug)
);
alter table public.user_notes enable row level security;
drop policy if exists "user_notes: own" on public.user_notes;
create policy "user_notes: own" on public.user_notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- --------------------------------------------------------------- xp_ledger
-- Append-only. `reason` is unique per user so an event awards at most once.
create table if not exists public.xp_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  amount int not null check (amount > 0),
  reason text not null,           -- e.g. 'lesson:seo-geo-ai-search/wat-is-geo'
  created_at timestamptz not null default now(),
  unique (user_id, reason)
);
create index if not exists xp_ledger_user_idx on public.xp_ledger (user_id);
alter table public.xp_ledger enable row level security;
drop policy if exists "xp_ledger: read own" on public.xp_ledger;
create policy "xp_ledger: read own" on public.xp_ledger for select using (auth.uid() = user_id);
drop policy if exists "xp_ledger: insert own" on public.xp_ledger;
create policy "xp_ledger: insert own" on public.xp_ledger for insert with check (auth.uid() = user_id);
-- No update/delete policies: the ledger is immutable from the app.

create or replace function public.total_xp(uid uuid)
returns int language sql stable security invoker as $$
  select coalesce(sum(amount), 0)::int from public.xp_ledger where user_id = uid;
$$;

-- ------------------------------------------------------------------ badges
create table if not exists public.badges (
  slug text primary key,
  name text not null,
  description text not null default ''
);
alter table public.badges enable row level security;
drop policy if exists "badges: public read" on public.badges;
create policy "badges: public read" on public.badges for select to anon, authenticated using (true);

create table if not exists public.user_badges (
  user_id uuid not null references auth.users (id) on delete cascade,
  badge_slug text not null references public.badges (slug) on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_slug)
);
alter table public.user_badges enable row level security;
drop policy if exists "user_badges: own" on public.user_badges;
create policy "user_badges: own" on public.user_badges for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------ certificates
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  learner_name text not null,
  verification_code text not null unique default encode(gen_random_bytes(8), 'hex'),
  public boolean not null default true,
  issued_at timestamptz not null default now(),
  unique (user_id, course_slug)
);
alter table public.certificates enable row level security;
drop policy if exists "certificates: own" on public.certificates;
create policy "certificates: own" on public.certificates for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- Public verification: anyone may read a certificate the owner marked public.
drop policy if exists "certificates: public verify" on public.certificates;
create policy "certificates: public verify" on public.certificates for select to anon, authenticated using (public = true);

-- ------------------------------------------------------------- weekly_goals
create table if not exists public.weekly_goals (
  user_id uuid not null references auth.users (id) on delete cascade,
  week_start date not null,
  target int not null,
  primary key (user_id, week_start)
);
alter table public.weekly_goals enable row level security;
drop policy if exists "weekly_goals: own" on public.weekly_goals;
create policy "weekly_goals: own" on public.weekly_goals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------------------------------------------------------- learning_activity
-- One row per day a user did something. Drives streak and weekly goal.
create table if not exists public.learning_activity (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  lessons_completed int not null default 0,
  primary key (user_id, day)
);
alter table public.learning_activity enable row level security;
drop policy if exists "learning_activity: own" on public.learning_activity;
create policy "learning_activity: own" on public.learning_activity for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------- business implementation
-- "Nu uitvoeren": implementation tasks per business project.
create table if not exists public.implementation_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  title text not null,
  position int not null default 0,
  done_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists implementation_tasks_user_idx on public.implementation_tasks (user_id, course_slug);
alter table public.implementation_tasks enable row level security;
drop policy if exists "implementation_tasks: own" on public.implementation_tasks;
create policy "implementation_tasks: own" on public.implementation_tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------ AI visibility
create table if not exists public.visibility_queries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  query text not null,
  topic text not null default '',
  intent text not null default '',
  location text not null default '',
  competitors text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.visibility_queries enable row level security;
drop policy if exists "visibility_queries: own" on public.visibility_queries;
create policy "visibility_queries: own" on public.visibility_queries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.visibility_measurements (
  id uuid primary key default gen_random_uuid(),
  query_id uuid not null references public.visibility_queries (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  provider text not null,          -- abstraction: 'manual' | 'perplexity' | ...
  brand_mentioned boolean,
  domain_cited boolean,
  page_cited text,
  competitors_mentioned text[] not null default '{}',
  position int,
  notes text not null default '',
  measured_at timestamptz not null default now()
);
create index if not exists visibility_measurements_query_idx on public.visibility_measurements (query_id, measured_at desc);
alter table public.visibility_measurements enable row level security;
drop policy if exists "visibility_measurements: own" on public.visibility_measurements;
create policy "visibility_measurements: own" on public.visibility_measurements for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.geo_audits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  url text not null,
  scores jsonb not null default '{}',   -- {discoverability, entity, answerability, evidence, structure, topics, conversion}
  findings jsonb not null default '[]', -- [{impact, title, body, lesson}]
  mode text not null default 'manual' check (mode in ('manual', 'demo', 'automated')),
  created_at timestamptz not null default now()
);
alter table public.geo_audits enable row level security;
drop policy if exists "geo_audits: own" on public.geo_audits;
create policy "geo_audits: own" on public.geo_audits for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ------------------------------------------------------------------ leads
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'contact',
  name text not null,
  email text not null,
  company text not null default '',
  seats text not null default '',
  message text not null default '',
  created_at timestamptz not null default now()
);
alter table public.leads enable row level security;
drop policy if exists "leads: anyone may submit" on public.leads;
create policy "leads: anyone may submit" on public.leads for insert to anon, authenticated with check (true);
-- No select policy: leads are read in the dashboard / with the service role.

-- ------------------------------------------------------------- analytics
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  name text not null,
  props jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists analytics_events_name_idx on public.analytics_events (name, created_at desc);
alter table public.analytics_events enable row level security;
drop policy if exists "analytics: insert" on public.analytics_events;
create policy "analytics: insert" on public.analytics_events for insert to anon, authenticated with check (user_id is null or user_id = auth.uid());

-- ------------------------------------------------------------ admin helper
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Admins may read aggregate tables for the admin area.
drop policy if exists "profiles: admin read" on public.profiles;
create policy "profiles: admin read" on public.profiles for select using (public.is_admin());
drop policy if exists "enrollments: admin read" on public.enrollments;
create policy "enrollments: admin read" on public.enrollments for select using (public.is_admin());
drop policy if exists "lesson_progress: admin read" on public.lesson_progress;
create policy "lesson_progress: admin read" on public.lesson_progress for select using (public.is_admin());
drop policy if exists "leads: admin read" on public.leads;
create policy "leads: admin read" on public.leads for select using (public.is_admin());
drop policy if exists "analytics: admin read" on public.analytics_events;
create policy "analytics: admin read" on public.analytics_events for select using (public.is_admin());
-- Admins may update catalog status overrides.
drop policy if exists "courses: admin update" on public.courses;
create policy "courses: admin update" on public.courses for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "articles: admin update" on public.articles;
create policy "articles: admin update" on public.articles for update using (public.is_admin()) with check (public.is_admin());
