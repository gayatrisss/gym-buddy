-- Gym Buddy schema. Paste into Supabase: SQL Editor > New query > Run.

create table if not exists public.sessions (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null,
  d date not null,
  w smallint not null check (w between 0 and 5),
  k text not null check (k in ('casey', 'solo', 'skip', 'yoga', 'stair')),
  s text not null check (s in ('done', 'plan')),
  t bigint not null default 0,
  primary key (user_id, id)
);

-- Sets, reps and weights for a session (added Dec 2026). Safe to run on an existing project.
alter table public.sessions add column if not exists log jsonb;

-- Yoga and Stairmaster (added Dec 2026). Safe to run on an existing project.
alter table public.sessions drop constraint if exists sessions_k_check;
alter table public.sessions add constraint sessions_k_check check (k in ('casey', 'solo', 'skip', 'yoga', 'stair'));

create table if not exists public.settings (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  cfg jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.sessions enable row level security;
alter table public.settings enable row level security;

create policy "Own sessions" on public.sessions
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Own settings" on public.settings
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Newer Supabase projects don't grant table access to signed-in users automatically.
grant select, insert, update, delete on public.sessions to authenticated;
grant select, insert, update, delete on public.settings to authenticated;
