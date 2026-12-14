-- Essensplaner – Update 3: Kalender-Abo (geheimer Schlüssel für die Kalender-Adresse)
-- In Supabase: SQL Editor -> New query -> alles einfügen -> Run. Einmal ausführen.

create table if not exists public.app_settings (
  key   text primary key,
  value text not null
);
alter table public.app_settings enable row level security;
drop policy if exists "nur wir lesen" on public.app_settings;
create policy "nur wir lesen" on public.app_settings for select to authenticated using (public.is_member());
grant select on public.app_settings to authenticated;
revoke all on public.app_settings from anon;

-- zufälliger, geheimer Schlüssel für die Kalender-Adresse (wird nur einmal erzeugt)
insert into public.app_settings (key, value)
values ('cal_token', replace(gen_random_uuid()::text, '-', ''))
on conflict (key) do nothing;
