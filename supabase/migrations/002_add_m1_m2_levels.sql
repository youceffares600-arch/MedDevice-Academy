-- MedDevice Academy — Additive Migration: Support M1 & M2 Academic Levels
-- Safely extends existing constraints without deleting or modifying any student records.

-- 1. Extend profiles.academic_level check constraint
alter table if exists public.profiles
  drop constraint if exists profiles_academic_level_check;
alter table if exists public.profiles
  add constraint profiles_academic_level_check
  check (academic_level in ('L1', 'L2', 'L3', 'M1', 'M2'));

-- 2. Extend courses.level check constraint
alter table if exists public.courses
  drop constraint if exists courses_level_check;
alter table if exists public.courses
  add constraint courses_level_check
  check (level in ('L1', 'L2', 'L3', 'M1', 'M2'));

-- 3. Extend examination_attempts.level check constraint
alter table if exists public.examination_attempts
  drop constraint if exists examination_attempts_level_check;
alter table if exists public.examination_attempts
  add constraint examination_attempts_level_check
  check (level in ('L1', 'L2', 'L3', 'M1', 'M2'));

-- 4. Extend learning_resources.level check constraint
alter table if exists public.learning_resources
  drop constraint if exists learning_resources_level_check;
alter table if exists public.learning_resources
  add constraint learning_resources_level_check
  check (level in ('L1', 'L2', 'L3', 'M1', 'M2'));

-- 5. Add research_assignments table for M1 / M2 research tasks
create table if not exists public.research_assignments (
  id text primary key,
  level text not null default 'M2' check (level in ('L1', 'L2', 'L3', 'M1', 'M2')),
  code text not null,
  title_json jsonb not null,
  description_json jsonb not null,
  deliverable_json jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.research_assignments enable row level security;

create policy "Public read research assignments" on public.research_assignments
  for select using (true);
create policy "Admin write research assignments" on public.research_assignments
  for all using (public.is_admin()) with check (public.is_admin());
