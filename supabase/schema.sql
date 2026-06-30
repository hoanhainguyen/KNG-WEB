create extension if not exists pgcrypto;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null default 'Tin tức',
  section text not null default 'hoat-dong' check (section in ('hoat-dong', 'nghien-cuu', 'tuyen-sinh', 'doanh-nghiep')),
  placement text not null default 'tong-quan' check (placement in ('tong-quan', 'hop-tac', 'doi-tac', 'tuyen-dung', 'dat-hang-nghien-cuu')),
  published_date date not null default current_date,
  summary text not null,
  image text not null,
  content text[] not null default '{}',
  author text not null default 'Ban truyền thông ngành',
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.student_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null default 'Sản phẩm gỗ',
  student text not null,
  advisor text not null default '',
  material text not null default '',
  technology text not null default '',
  project_year text not null default extract(year from now())::text,
  description text not null,
  image text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  field text not null default '',
  cooperation text not null default '',
  logo text not null default '',
  website text not null default '',
  status text not null default 'published' check (status in ('draft', 'published')),
  display_order integer not null default 999,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admission_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  school text,
  province text,
  interested_program text,
  message text,
  source text default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'converted', 'archived')),
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
before update on public.posts
for each row execute function public.set_updated_at();

drop trigger if exists student_projects_set_updated_at on public.student_projects;
create trigger student_projects_set_updated_at
before update on public.student_projects
for each row execute function public.set_updated_at();

drop trigger if exists partners_set_updated_at on public.partners;
create trigger partners_set_updated_at
before update on public.partners
for each row execute function public.set_updated_at();

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

alter table public.posts enable row level security;
alter table public.student_projects enable row level security;
alter table public.partners enable row level security;
alter table public.site_settings enable row level security;
alter table public.admission_leads enable row level security;

drop policy if exists "Published posts are publicly readable" on public.posts;
create policy "Published posts are publicly readable"
on public.posts for select
using (status = 'published');

drop policy if exists "Projects are publicly readable" on public.student_projects;
create policy "Projects are publicly readable"
on public.student_projects for select
using (true);

drop policy if exists "Published partners are publicly readable" on public.partners;
create policy "Published partners are publicly readable"
on public.partners for select
using (status = 'published');

drop policy if exists "Site settings are publicly readable" on public.site_settings;
create policy "Site settings are publicly readable"
on public.site_settings for select
using (true);

drop policy if exists "Anyone can submit admission leads" on public.admission_leads;
create policy "Anyone can submit admission leads"
on public.admission_leads for insert
with check (true);
