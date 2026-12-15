-- Essensplaner – Update 4: eigene Gerichte (z. B. „Nadines Frühstück“)
-- In Supabase: SQL Editor -> New query -> alles einfügen -> Run. Einmal ausführen.

create table if not exists public.meals (
  id         uuid primary key default gen_random_uuid(),
  person     text not null check (person in ('rene', 'nadine')),
  name       text not null,
  portions   numeric not null default 1,
  items      jsonb not null default '[]',   -- Zutaten mit Menge und Nährwerten
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.meals enable row level security;
drop policy if exists "nur wir" on public.meals;
create policy "nur wir" on public.meals for all to authenticated using (public.is_member()) with check (public.is_member());
grant select, insert, update, delete on public.meals to authenticated;
revoke all on public.meals from anon;
