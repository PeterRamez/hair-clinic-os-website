-- Optional lead capture table for the Hair Clinic OS marketing website.
-- Run this in the Supabase SQL editor, then add the public URL and anon key to .env.local.
create table if not exists public.website_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  clinic_name text not null,
  email text not null,
  phone text not null,
  branches text,
  message text,
  language text not null default 'en',
  source text not null default 'website_demo_request',
  created_at timestamptz not null default now()
);

alter table public.website_leads enable row level security;

-- Public visitors can submit a lead, but cannot read, update, or delete leads.
drop policy if exists "Anyone can submit website leads" on public.website_leads;
create policy "Anyone can submit website leads"
on public.website_leads
for insert
to anon, authenticated
with check (
  length(trim(name)) > 0
  and length(trim(clinic_name)) > 0
  and length(trim(email)) > 0
  and length(trim(phone)) > 0
);

-- No SELECT policy is intentionally created. Review leads in Supabase Dashboard
-- or build a separately authenticated admin area before exposing lead data.
