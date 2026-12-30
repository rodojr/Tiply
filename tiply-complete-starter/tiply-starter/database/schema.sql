-- Tiply starter schema for a future Supabase project.
-- This schema is for planning and development only. It does not process payments.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  bio text default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.creator_subscriptions (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  plan text not null check (plan in ('free', 'pro')),
  status text not null default 'demo' check (status in ('demo', 'active', 'cancelled', 'past_due')),
  currency char(3) not null default 'UGX' check (currency in ('UGX', 'USD')),
  created_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete restrict,
  supporter_name text,
  amount_minor bigint not null check (amount_minor > 0),
  currency char(3) not null check (currency in ('UGX', 'USD')),
  status text not null default 'demo' check (status in ('demo', 'pending', 'confirmed', 'failed', 'refunded')),
  provider_reference text unique,
  message text,
  created_at timestamptz not null default now()
);

create table if not exists public.platform_fees (
  id uuid primary key default gen_random_uuid(),
  donation_id uuid not null references public.donations(id) on delete restrict,
  rate_basis_points integer not null check (rate_basis_points between 0 and 10000),
  amount_minor bigint not null check (amount_minor >= 0),
  currency char(3) not null check (currency in ('UGX', 'USD')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.creator_subscriptions enable row level security;
alter table public.donations enable row level security;
alter table public.platform_fees enable row level security;

-- Public creator profile reading. Writes should be performed through reviewed server-side policies.
create policy "Public can view creator profiles"
on public.profiles for select using (true);

-- No public write policies are included intentionally.
-- Before any live launch, add carefully reviewed owner/admin policies,
-- server-side payment verification, webhook idempotency and audit logging.
