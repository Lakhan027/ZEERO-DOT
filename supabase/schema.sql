-- ============================================================
--  ZERO DOT Tech - database setup
--  Run this ONCE in Supabase: Dashboard -> SQL Editor -> New query
--  -> paste everything -> Run.  It is safe to run again.
-- ============================================================

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),

  -- What the customer filled in
  name              text not null check (char_length(name) between 2 and 80),
  phone             text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email             text check (email is null or char_length(email) <= 120),
  business_name     text check (business_name is null or char_length(business_name) <= 120),
  business_type     text,
  services          text[] not null default '{}',
  budget            text check (budget is null or budget in ('under_10k','10k_25k','25k_50k','50k_plus','not_sure')),
  preferred_contact text not null default 'whatsapp' check (preferred_contact in ('whatsapp','call','email')),
  message           text check (message is null or char_length(message) <= 2000),

  -- Where it came from
  source_page       text,
  form_type         text not null default 'full' check (form_type in ('full','quick','calculator','chat')),

  -- Your follow-up
  status            text not null default 'new' check (status in ('new','contacted','demo_shown','won','lost')),
  notes             text check (notes is null or char_length(notes) <= 5000)
);

comment on table public.leads is 'Enquiries from the ZERO DOT Tech website contact forms.';

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx     on public.leads (status);
create index if not exists leads_phone_idx      on public.leads (phone);

-- Keep updated_at fresh on every change
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
--  Security (Row Level Security)
--  RLS is ON and there are NO policies for "anon" or "authenticated".
--  That means the public (browser) key cannot read, add, change or
--  delete leads at all. Only the website's server, using the secret
--  SERVICE ROLE key, can (the service role always bypasses RLS).
-- ------------------------------------------------------------
alter table public.leads enable row level security;
alter table public.leads force row level security;

revoke all on table public.leads from anon, authenticated;
