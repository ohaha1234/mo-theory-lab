begin;
create table if not exists public.dr_li_feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  app_version text,
  origin text,
  tags text[],
  body text not null check (length(btrim(body)) > 0),
  device text
);
alter table public.dr_li_feedback enable row level security;
revoke all on table public.dr_li_feedback from public, anon, authenticated;
grant insert on table public.dr_li_feedback to anon;
drop policy if exists dr_li_anon_insert on public.dr_li_feedback;
create policy dr_li_anon_insert on public.dr_li_feedback
  for insert to anon with check (true);
commit;
