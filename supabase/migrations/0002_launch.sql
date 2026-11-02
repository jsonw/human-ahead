-- Human Ahead — launch migration.
-- Adds: account state, billing linkage, admin audit log, durable rate limiting,
-- consent, content corrections/support, AI referrer classification + visits,
-- analytics integrations, e-mail log. Idempotent.

-- ------------------------------------------------------------------ profiles
alter table public.profiles add column if not exists status text not null default 'active' check (status in ('active', 'suspended'));
alter table public.profiles add column if not exists last_active_at timestamptz;
alter table public.profiles add column if not exists deletion_requested_at timestamptz;
alter table public.profiles add column if not exists welcome_sent_at timestamptz;
alter table public.profiles add column if not exists newsletter_consent_at timestamptz;
alter table public.profiles add column if not exists newsletter_unsubscribed_at timestamptz;
alter table public.profiles add column if not exists mollie_customer_id text;
alter table public.profiles add column if not exists plan_source text not null default 'default' check (plan_source in ('default', 'billing', 'admin', 'founding'));

-- ------------------------------------------------------------- subscriptions
alter table public.subscriptions add column if not exists provider_customer_id text;
alter table public.subscriptions add column if not exists provider_mandate_id text;
alter table public.subscriptions add column if not exists cancel_at_period_end boolean not null default false;
alter table public.subscriptions add column if not exists cancelled_at timestamptz;
alter table public.subscriptions add column if not exists amount numeric(10,2);
alter table public.subscriptions add column if not exists currency text not null default 'EUR';
alter table public.subscriptions add column if not exists last_payment_id text;
alter table public.subscriptions add column if not exists last_payment_status text;
alter table public.subscriptions add column if not exists metadata jsonb not null default '{}';
create unique index if not exists subscriptions_provider_sub_idx on public.subscriptions (provider, provider_subscription_id) where provider_subscription_id is not null;
drop trigger if exists subscriptions_updated_at on public.subscriptions;
create trigger subscriptions_updated_at before update on public.subscriptions for each row execute function public.set_updated_at();

-- Payment events (idempotent webhook processing; one row per provider payment id).
create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_payment_id text not null,
  user_id uuid references auth.users (id) on delete set null,
  status text not null,
  amount numeric(10,2),
  currency text,
  plan text,
  interval text,
  raw jsonb not null default '{}',
  created_at timestamptz not null default now(),
  unique (provider, provider_payment_id, status)
);
alter table public.payment_events enable row level security;
drop policy if exists "payment_events: read own" on public.payment_events;
create policy "payment_events: read own" on public.payment_events for select using (auth.uid() = user_id or public.is_admin());

-- -------------------------------------------------------------- admin audit
create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references auth.users (id) on delete set null,
  action text not null,
  target_type text not null,
  target_id text,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists admin_audit_log_created_idx on public.admin_audit_log (created_at desc);
alter table public.admin_audit_log enable row level security;
drop policy if exists "audit: admin read" on public.admin_audit_log;
create policy "audit: admin read" on public.admin_audit_log for select using (public.is_admin());
drop policy if exists "audit: admin insert" on public.admin_audit_log;
create policy "audit: admin insert" on public.admin_audit_log for insert with check (public.is_admin() and admin_id = auth.uid());

-- Admins may read more aggregate tables for the user detail page.
drop policy if exists "certificates: admin read" on public.certificates;
create policy "certificates: admin read" on public.certificates for select using (public.is_admin());
drop policy if exists "user_badges: admin read" on public.user_badges;
create policy "user_badges: admin read" on public.user_badges for select using (public.is_admin());
drop policy if exists "subscriptions: admin read" on public.subscriptions;
create policy "subscriptions: admin read" on public.subscriptions for select using (public.is_admin());
drop policy if exists "xp_ledger: admin read" on public.xp_ledger;
create policy "xp_ledger: admin read" on public.xp_ledger for select using (public.is_admin());
drop policy if exists "quiz_attempts: admin read" on public.quiz_attempts;
create policy "quiz_attempts: admin read" on public.quiz_attempts for select using (public.is_admin());
drop policy if exists "profiles: admin update" on public.profiles;
create policy "profiles: admin update" on public.profiles for update using (public.is_admin()) with check (public.is_admin());
-- Notes stay private: no admin policy on user_notes, by design.

-- -------------------------------------------------------------- rate limits
create table if not exists public.rate_limits (
  key text primary key,
  count int not null default 0,
  reset_at timestamptz not null
);
alter table public.rate_limits enable row level security; -- no policies: service role only

create or replace function public.rate_limit_hit(p_key text, p_limit int, p_window_seconds int)
returns int language plpgsql security definer set search_path = public as $$
declare v_count int;
begin
  insert into public.rate_limits (key, count, reset_at)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update
    set count = case when public.rate_limits.reset_at < now() then 1 else public.rate_limits.count + 1 end,
        reset_at = case when public.rate_limits.reset_at < now() then now() + make_interval(secs => p_window_seconds) else public.rate_limits.reset_at end
  returning count into v_count;
  -- opportunistic cleanup
  delete from public.rate_limits where reset_at < now() - interval '1 day' and random() < 0.01;
  return v_count;
end $$;
revoke all on function public.rate_limit_hit(text, int, int) from public, anon, authenticated;

-- ------------------------------------------------- support & corrections
alter table public.leads drop constraint if exists leads_kind_check;
alter table public.leads add constraint leads_kind_check check (kind in ('contact', 'teams', 'help', 'account', 'billing', 'content', 'correction', 'press'));
alter table public.leads add column if not exists url text not null default '';
alter table public.leads add column if not exists user_id uuid references auth.users (id) on delete set null;
alter table public.leads add column if not exists status text not null default 'open' check (status in ('open', 'in_progress', 'closed'));
alter table public.leads add column if not exists handled_by uuid references auth.users (id) on delete set null;
alter table public.leads add column if not exists handled_at timestamptz;
drop policy if exists "leads: admin update" on public.leads;
create policy "leads: admin update" on public.leads for update using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------- AI referrer sources
-- Central, maintainable classification of AI assistants as traffic sources.
create table if not exists public.ai_referrer_sources (
  id text primary key,                -- e.g. 'chatgpt'
  name text not null,
  hosts text[] not null,              -- referrer hostnames (suffix match)
  kind text not null default 'assistant' check (kind in ('assistant', 'search', 'other')),
  active boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.ai_referrer_sources enable row level security;
drop policy if exists "ai_referrer_sources: public read" on public.ai_referrer_sources;
create policy "ai_referrer_sources: public read" on public.ai_referrer_sources for select using (true);

-- First-party referral visits collected from a member's website snippet.
alter table public.businesses add column if not exists site_key text unique;
alter table public.businesses add column if not exists analytics_provider text check (analytics_provider in ('first-party', 'ga4', 'plausible', 'none'));
alter table public.businesses add column if not exists ga4_property_id text;

create table if not exists public.referral_visits (
  id bigint generated always as identity primary key,
  business_id uuid not null references public.businesses (id) on delete cascade,
  source text not null,               -- ai_referrer_sources.id or 'other'
  referrer_host text not null default '',
  landing_path text not null default '/',
  converted boolean not null default false,
  visited_at timestamptz not null default now()
);
create index if not exists referral_visits_business_idx on public.referral_visits (business_id, visited_at desc);
alter table public.referral_visits enable row level security;
drop policy if exists "referral_visits: owner read" on public.referral_visits;
create policy "referral_visits: owner read" on public.referral_visits for select using (exists (select 1 from public.businesses b where b.id = business_id and b.user_id = auth.uid()));
-- Inserts happen via the collect endpoint with the service role after site_key validation.

-- Analytics integrations (OAuth tokens are encrypted at the application layer; never exposed to clients).
create table if not exists public.analytics_integrations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  provider text not null check (provider in ('ga4')),
  property_id text,
  refresh_token_enc text,
  scopes text[] not null default '{}',
  connected_at timestamptz not null default now(),
  last_sync_at timestamptz,
  unique (user_id, provider)
);
alter table public.analytics_integrations enable row level security;
drop policy if exists "analytics_integrations: own read" on public.analytics_integrations;
create policy "analytics_integrations: own read" on public.analytics_integrations for select using (auth.uid() = user_id);

-- ---------------------------------------------------------------- e-mail log
create table if not exists public.email_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  to_email text not null,
  template text not null,
  provider text not null default 'log',
  provider_id text,
  status text not null default 'sent',
  created_at timestamptz not null default now()
);
create index if not exists email_log_user_idx on public.email_log (user_id, created_at desc);
alter table public.email_log enable row level security;
drop policy if exists "email_log: admin read" on public.email_log;
create policy "email_log: admin read" on public.email_log for select using (public.is_admin());

-- -------------------------------------------------- automated GEO audits
alter table public.geo_audits add column if not exists observations jsonb not null default '{}';

-- ------------------------------------------------------- last_active touch
create or replace function public.touch_last_active()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.profiles set last_active_at = now() where id = new.user_id and (last_active_at is null or last_active_at < now() - interval '10 minutes');
  return new;
end $$;
drop trigger if exists learning_activity_touch on public.learning_activity;
create trigger learning_activity_touch after insert on public.learning_activity for each row execute function public.touch_last_active();

-- ----------------------------------------------------- seed referrer sources
insert into public.ai_referrer_sources (id, name, hosts, kind) values
  ('chatgpt', 'ChatGPT', '{chatgpt.com,chat.openai.com,openai.com}', 'assistant'),
  ('perplexity', 'Perplexity', '{perplexity.ai}', 'assistant'),
  ('copilot', 'Microsoft Copilot', '{copilot.microsoft.com,bing.com/chat}', 'assistant'),
  ('gemini', 'Google Gemini', '{gemini.google.com,bard.google.com}', 'assistant'),
  ('claude', 'Claude', '{claude.ai}', 'assistant'),
  ('mistral', 'Le Chat (Mistral)', '{chat.mistral.ai}', 'assistant'),
  ('you', 'You.com', '{you.com}', 'search'),
  ('meta', 'Meta AI', '{meta.ai}', 'assistant'),
  ('duckduckgo-ai', 'DuckDuckGo AI Chat', '{duck.ai,duckduckgo.com/?q=&ia=chat}', 'assistant')
on conflict (id) do update set name = excluded.name, hosts = excluded.hosts, kind = excluded.kind, updated_at = now();
