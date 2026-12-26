-- Run once in Supabase: SQL Editor, paste, Run. Safe to run again.
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "public read" on public.site_content;
create policy "public read" on public.site_content
  for select to anon, authenticated using (true);

revoke insert, update, delete on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant all on public.site_content to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 4194304,
        array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do nothing;
