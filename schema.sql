-- Run this once inside your Supabase Dashboard -> SQL Editor

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) >= 3),
  category text not null,
  location text not null,
  severity text not null default 'Standard',
  description text not null,
  lat double precision,
  lng double precision,
  photo_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  county text not null,
  sector text not null,
  agency text,
  budget text,
  eia_status text not null default 'Under Review',
  progress integer not null default 0 check (progress between 0 and 100),
  hearing_date text,
  description text not null,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.project_notes (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  author text not null default 'Community Auditor',
  note_text text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.campaign_signatures (
  id uuid primary key default gen_random_uuid(),
  campaign_id text not null,
  voter_token text not null,
  created_at timestamptz not null default now(),
  unique (campaign_id, voter_token)
);

create table if not exists public.volunteers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  area text,
  availability text,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS) on every table
alter table public.reports enable row level security;
alter table public.projects enable row level security;
alter table public.project_notes enable row level security;
alter table public.campaign_signatures enable row level security;
alter table public.volunteers enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public read/insert for civic visibility tables
create policy "Public read reports" on public.reports for select using (true);
create policy "Public insert reports" on public.reports for insert with check (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public insert projects" on public.projects for insert with check (true);
create policy "Public read notes" on public.project_notes for select using (true);
create policy "Public insert notes" on public.project_notes for insert with check (true);
create policy "Public read signatures" on public.campaign_signatures for select using (true);
create policy "Public insert signatures" on public.campaign_signatures for insert with check (true);

-- Insert-only for personal email tables (keeps emails private!)
create policy "Public submit volunteer" on public.volunteers for insert with check (true);
create policy "Public subscribe newsletter" on public.newsletter_subscribers for insert with check (true);
