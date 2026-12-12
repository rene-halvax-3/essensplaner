-- Essensplaner – Datenbank einrichten
-- In Supabase: SQL Editor -> New query -> alles einfügen -> Run.
-- E-Mail-Adressen sind bereits eingetragen.

create table if not exists public.members (
  email  text primary key,
  person text not null check (person in ('rene', 'nadine'))
);

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

create table if not exists public.profiles (
  person     text primary key check (person in ('rene', 'nadine')),
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.week_plans (
  week_start date primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.ratings (
  recipe_id  text not null,
  person     text not null check (person in ('rene', 'nadine')),
  stars      int  not null check (stars between 1 and 5),
  note       text,
  updated_at timestamptz not null default now(),
  primary key (recipe_id, person)
);

create table if not exists public.shopping_items (
  id         uuid primary key default gen_random_uuid(),
  text       text not null,
  qty        text,
  cat        text not null default 'sonstiges',
  done       boolean not null default false,
  source     text not null default 'manuell',
  week_start date,
  created_at timestamptz not null default now()
);

alter table public.members        enable row level security;
alter table public.profiles       enable row level security;
alter table public.week_plans     enable row level security;
alter table public.ratings        enable row level security;
alter table public.shopping_items enable row level security;

drop policy if exists "members lesen" on public.members;
create policy "members lesen" on public.members for select to authenticated using (public.is_member());

drop policy if exists "nur wir" on public.profiles;
create policy "nur wir" on public.profiles for all to authenticated using (public.is_member()) with check (public.is_member());
drop policy if exists "nur wir" on public.week_plans;
create policy "nur wir" on public.week_plans for all to authenticated using (public.is_member()) with check (public.is_member());
drop policy if exists "nur wir" on public.ratings;
create policy "nur wir" on public.ratings for all to authenticated using (public.is_member()) with check (public.is_member());
drop policy if exists "nur wir" on public.shopping_items;
create policy "nur wir" on public.shopping_items for all to authenticated using (public.is_member()) with check (public.is_member());

grant select on public.members to authenticated;
grant select, insert, update, delete on public.profiles, public.week_plans, public.ratings, public.shopping_items to authenticated;
revoke all on public.members, public.profiles, public.week_plans, public.ratings, public.shopping_items from anon;

-- Live-Aktualisierung (Einkaufsliste und Wochenplan erscheinen sofort am anderen Handy)
do $$ begin
  alter publication supabase_realtime add table public.shopping_items;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.week_plans;
exception when duplicate_object then null; end $$;

-- >>> HIER eure E-Mail-Adressen eintragen <<<
insert into public.members (email, person) values
  ('renehalvax3@gmail.com', 'rene'),
  ('nadine.nager@hotmail.de', 'nadine')
on conflict (email) do update set person = excluded.person;
