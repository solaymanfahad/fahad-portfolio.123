-- Run once in Supabase: SQL Editor, paste, Run. Safe to run again.
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null default '',
  date date not null,
  time text not null,
  status text not null default 'new' check (status in ('new','confirmed','cancelled')),
  created_at timestamptz not null default now()
);

-- one person per slot
create unique index if not exists bookings_slot
  on public.bookings (date, time) where status <> 'cancelled';

-- private: only the server can read or write
alter table public.bookings enable row level security;
revoke all on public.bookings from anon, authenticated;
grant all on public.bookings to service_role;
