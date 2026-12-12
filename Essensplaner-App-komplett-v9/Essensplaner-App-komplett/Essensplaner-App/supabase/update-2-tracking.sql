-- Essensplaner – Update 2: Ernährungstagebuch, Lebensmittel, Gewicht
-- In Supabase: SQL Editor -> New query -> alles einfügen -> Run.

create table if not exists public.foods (
  id         uuid primary key default gen_random_uuid(),
  barcode    text unique,
  name       text not null,
  brand      text,
  kcal       numeric not null default 0,   -- je 100 g
  protein    numeric not null default 0,
  carbs      numeric not null default 0,
  fat        numeric not null default 0,
  serving_g  numeric,
  source     text not null default 'eigen',
  created_at timestamptz not null default now()
);

create table if not exists public.food_log (
  id         uuid primary key default gen_random_uuid(),
  person     text not null check (person in ('rene', 'nadine')),
  day        date not null,
  meal       text not null default 'snack',
  name       text not null,
  grams      numeric,
  kcal       numeric not null default 0,
  protein    numeric not null default 0,
  carbs      numeric not null default 0,
  fat        numeric not null default 0,
  source     text,
  ref        text,
  created_at timestamptz not null default now()
);
create index if not exists food_log_day on public.food_log (day, person);

create table if not exists public.weight_log (
  person     text not null check (person in ('rene', 'nadine')),
  day        date not null,
  kg         numeric not null,
  primary key (person, day)
);

alter table public.foods      enable row level security;
alter table public.food_log   enable row level security;
alter table public.weight_log enable row level security;

drop policy if exists "nur wir" on public.foods;
create policy "nur wir" on public.foods for all to authenticated using (public.is_member()) with check (public.is_member());
drop policy if exists "nur wir" on public.food_log;
create policy "nur wir" on public.food_log for all to authenticated using (public.is_member()) with check (public.is_member());
drop policy if exists "nur wir" on public.weight_log;
create policy "nur wir" on public.weight_log for all to authenticated using (public.is_member()) with check (public.is_member());

grant select, insert, update, delete on public.foods, public.food_log, public.weight_log to authenticated;
revoke all on public.foods, public.food_log, public.weight_log from anon;

do $$ begin
  alter publication supabase_realtime add table public.food_log;
exception when duplicate_object then null; end $$;
