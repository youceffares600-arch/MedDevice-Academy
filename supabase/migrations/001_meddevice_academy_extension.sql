-- MedDevice Academy — Optional Supabase PostgreSQL Extension Migration
-- Note: This workspace currently uses ./data/academy-store.json for zero-setup persistence.
-- Run this migration in your Supabase SQL Editor when you connect an external Supabase project.

create extension if not exists "pgcrypto";

-- 1. Profiles & Roles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  institution text default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  academic_level text default 'L1' check (academic_level in ('L1', 'L2', 'L3')),
  preferred_lang text default 'fr' check (preferred_lang in ('fr', 'ar', 'en')),
  created_at timestamptz not null default now()
);

-- 2. Custom Courses & Lessons
create table if not exists public.courses (
  id text primary key,
  code text not null,
  category text not null,
  level text not null default 'L1' check (level in ('L1', 'L2', 'L3')),
  title_json jsonb not null,
  summary_json jsonb not null,
  operating_principle_json jsonb not null,
  safety_note_json jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id text primary key,
  course_id text references public.courses(id) on delete cascade,
  order_index int not null default 1,
  content_json jsonb not null,
  created_at timestamptz not null default now()
);

-- 3. Quizzes & Questions
create table if not exists public.quizzes (
  id text primary key,
  device_id text not null,
  title_json jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id text primary key,
  quiz_id text references public.quizzes(id) on delete cascade,
  kind text not null check (kind in ('mcq', 'tf', 'problem')),
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  question_json jsonb not null,
  options_json jsonb not null,
  correct_index int not null,
  explanation_json jsonb not null
);

create table if not exists public.student_answers (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  device_id text not null,
  score_out_of_20 numeric(5,2) not null,
  percentage int not null,
  passed boolean not null,
  duration_seconds int not null default 0,
  corrections_json jsonb not null default '[]'::jsonb,
  submitted_at timestamptz not null default now()
);

-- 4. University Examination Attempts
create table if not exists public.examination_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  level text not null check (level in ('L1', 'L2', 'L3')),
  score_out_of_20 numeric(5,2) not null,
  points_earned int not null,
  max_points int not null,
  passed boolean not null,
  duration_seconds int not null default 0,
  corrections_json jsonb not null default '[]'::jsonb,
  submitted_at timestamptz not null default now()
);

-- 5. Device Fault Simulations & 3D Lab Progress
create table if not exists public.device_simulations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  scenario_id text not null,
  category text not null,
  is_correct boolean not null,
  points_earned int not null default 0,
  submitted_at timestamptz not null default now()
);

-- 6. Challenges & Achievements
create table if not exists public.challenge_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id text not null,
  points_earned int not null,
  max_points int not null,
  completed_at timestamptz not null default now(),
  unique(student_id, challenge_id)
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  badge_code text not null,
  earned_at timestamptz not null default now(),
  unique(student_id, badge_code)
);

-- 7. Server-Verified Certificates
create table if not exists public.certificates (
  reference text primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  student_name text not null,
  device_id text not null,
  course_title_json jsonb not null,
  score_out_of_20 numeric(5,2),
  verified_by text not null check (verified_by in ('lesson-completion', 'quiz-pass', 'both')),
  issued_at timestamptz not null default now()
);

-- 8. Technical Library Resources & Announcements
create table if not exists public.learning_resources (
  id text primary key,
  category text not null,
  code text not null,
  level text check (level in ('L1', 'L2', 'L3')),
  title_json jsonb not null,
  description_json jsonb not null,
  author text not null default 'MedDevice Academy',
  external_url text,
  sections_json jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id text primary key,
  title_json jsonb not null,
  body_json jsonb not null,
  severity text not null default 'info' check (severity in ('info', 'update', 'exam')),
  created_at timestamptz not null default now()
);

create table if not exists public.platform_activity (
  id uuid primary key default gen_random_uuid(),
  action text not null,
  detail text not null,
  actor_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security (RLS) on every table
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.quizzes enable row level security;
alter table public.questions enable row level security;
alter table public.student_answers enable row level security;
alter table public.examination_attempts enable row level security;
alter table public.device_simulations enable row level security;
alter table public.challenge_submissions enable row level security;
alter table public.achievements enable row level security;
alter table public.certificates enable row level security;
alter table public.learning_resources enable row level security;
alter table public.announcements enable row level security;
alter table public.platform_activity enable row level security;

-- Helper check: is current user admin?
create or replace function public.is_admin()
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- RLS Policies
create policy "Users view own profile or admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

create policy "Public read courses" on public.courses for select using (true);
create policy "Admin write courses" on public.courses for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read lessons" on public.lessons for select using (true);
create policy "Admin write lessons" on public.lessons for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read resources" on public.learning_resources for select using (true);
create policy "Admin write resources" on public.learning_resources for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read announcements" on public.announcements for select using (true);
create policy "Admin write announcements" on public.announcements for all using (public.is_admin()) with check (public.is_admin());

create policy "Own quiz attempts" on public.student_answers
  for all using (auth.uid() = student_id or public.is_admin())
  with check (auth.uid() = student_id);

create policy "Own exam attempts" on public.examination_attempts
  for all using (auth.uid() = student_id or public.is_admin())
  with check (auth.uid() = student_id);

create policy "Own fault sims" on public.device_simulations
  for all using (auth.uid() = student_id or public.is_admin())
  with check (auth.uid() = student_id);

create policy "Own challenge submissions" on public.challenge_submissions
  for all using (auth.uid() = student_id or public.is_admin())
  with check (auth.uid() = student_id);

create policy "Own achievements" on public.achievements
  for select using (auth.uid() = student_id or public.is_admin());

create policy "Own certificates or verify" on public.certificates
  for select using (auth.uid() = student_id or public.is_admin());

create policy "Admin activity log" on public.platform_activity
  for select using (public.is_admin());
