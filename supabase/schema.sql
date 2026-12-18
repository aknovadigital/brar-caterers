-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.catering_enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 80),
  phone       text not null check (char_length(phone) between 7 and 20),
  occasion    text not null check (char_length(occasion) <= 40),
  guests      int  check (guests between 100 and 10000),
  event_date  date,
  city        text check (city in ('Mohali', 'Chandigarh', 'Panchkula', 'Elsewhere')),
  cuisines    text[] not null default '{}',
  stations    text[] not null default '{}',
  message     text check (char_length(message) <= 500),
  status      text not null default 'new' check (status in ('new', 'called', 'quoted', 'booked', 'closed'))
);

alter table public.catering_enquiries enable row level security;

-- Visitors (anon key) can only add new enquiries. They can never read, edit or delete.
drop policy if exists "Visitors can submit catering enquiries" on public.catering_enquiries;
create policy "Visitors can submit catering enquiries"
  on public.catering_enquiries for insert
  to anon
  with check (status = 'new');
