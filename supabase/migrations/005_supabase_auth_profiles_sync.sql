-- MedDevice Academy — Additive Migration: Supabase Auth Profile Email Sync & Student Progress
-- Safe & additive: does NOT delete accounts, reset passwords, or modify existing student records.
-- Run AFTER 001_meddevice_academy_extension.sql, 002_add_m1_m2_levels.sql,
-- 003_exclusive_admin_security.sql, and 004_strict_rls_hardening.sql.

begin;

-- 1. Add email column to public.profiles so admin listings show verified auth emails cleanly
alter table if exists public.profiles
  add column if not exists email text;

create index if not exists idx_profiles_email_lower
  on public.profiles (lower(email));

-- Backfill email from auth.users for existing profiles (no password modifications)
update public.profiles p
set email = lower(coalesce(u.email, ''))
from auth.users u
where u.id = p.id
  and (p.email is null or p.email = '');

-- 2. Prevent client sessions from changing protected role or email columns on public.profiles
create or replace function public.enforce_exclusive_admin_role()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  user_email text;
begin
  select lower(coalesce(email, '')) into user_email
  from auth.users
  where id = new.id;

  -- Keep profiles.email synchronized with auth.users.email
  new.email := coalesce(nullif(user_email, ''), lower(coalesce(new.email, '')));

  -- Never allow any email other than youceffares600@gmail.com to hold 'admin'
  if new.role = 'admin' and coalesce(user_email, '') <> 'youceffares600@gmail.com' then
    raise exception 'Unauthorized role assignment blocked.';
  end if;

  -- Block client/student sessions from modifying role or email on UPDATE
  if tg_op = 'UPDATE' then
    if current_setting('role', true) in ('authenticated', 'anon') then
      if new.role is distinct from old.role then
        raise exception 'Permission denied: account roles cannot be modified by clients.';
      end if;
      if new.email is distinct from old.email then
        raise exception 'Permission denied: account email cannot be modified by clients.';
      end if;
    end if;
  end if;

  -- Force non-admin inserts to 'student'
  if tg_op = 'INSERT' and coalesce(user_email, '') <> 'youceffares600@gmail.com' then
    new.role := 'student';
  end if;

  return new;
end;
$$;

-- 3. Update handle_new_auth_user() to store email, full_name, institution, academic_level, and role
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  assigned_role text;
  user_full_name text;
  user_email text;
  user_level text;
begin
  user_email := lower(coalesce(new.email, ''));

  if user_email = 'youceffares600@gmail.com' then
    assigned_role := 'admin';
  else
    assigned_role := 'student';
  end if;

  user_full_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(split_part(user_email, '@', 1), ''),
    'Student'
  );

  user_level := case
    when upper(coalesce(new.raw_user_meta_data ->> 'academic_level', 'L1')) in ('L1', 'L2', 'L3', 'M1', 'M2')
      then upper(new.raw_user_meta_data ->> 'academic_level')
    else 'L1'
  end;

  insert into public.profiles (id, email, full_name, institution, role, academic_level)
  values (
    new.id,
    user_email,
    user_full_name,
    coalesce(new.raw_user_meta_data ->> 'institution', ''),
    assigned_role,
    user_level
  )
  on conflict (id) do update
    set
      email = excluded.email,
      full_name = coalesce(nullif(trim(public.profiles.full_name), ''), excluded.full_name),
      institution = coalesce(nullif(trim(public.profiles.institution), ''), excluded.institution),
      role = case
        when lower(coalesce(new.email, '')) = 'youceffares600@gmail.com' then 'admin'
        else 'student'
      end;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_meddevice on auth.users;
create trigger on_auth_user_created_meddevice
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- Keep public.profiles.email synced if auth.users.email changes
create or replace function public.sync_profile_email_from_auth()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if new.email is distinct from old.email then
    update public.profiles
    set
      email = lower(coalesce(new.email, '')),
      role = case
        when lower(coalesce(new.email, '')) = 'youceffares600@gmail.com' then 'admin'
        else 'student'
      end
    where id = new.id;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_email_updated_meddevice on auth.users;
create trigger on_auth_user_email_updated_meddevice
  after update of email on auth.users
  for each row execute function public.sync_profile_email_from_auth();

-- 4. Create student_progress table keyed by auth.users(id) via public.profiles(id)
create table if not exists public.student_progress (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  favorites jsonb not null default '[]'::jsonb,
  recently_viewed jsonb not null default '[]'::jsonb,
  completed_lessons jsonb not null default '[]'::jsonb,
  flashcard_mastered jsonb not null default '[]'::jsonb,
  simulator_completed jsonb not null default '[]'::jsonb,
  explored_3d_devices jsonb not null default '[]'::jsonb,
  library_favorites jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.student_progress enable row level security;

drop policy if exists "Select own progress or admin" on public.student_progress;
create policy "Select own progress or admin" on public.student_progress
  for select using (auth.uid() = student_id or public.is_admin());

drop policy if exists "Insert own progress" on public.student_progress;
create policy "Insert own progress" on public.student_progress
  for insert with check (auth.uid() = student_id or public.is_admin());

drop policy if exists "Update own progress" on public.student_progress;
create policy "Update own progress" on public.student_progress
  for update using (auth.uid() = student_id or public.is_admin())
  with check (auth.uid() = student_id or public.is_admin());

drop policy if exists "Admin delete progress" on public.student_progress;
create policy "Admin delete progress" on public.student_progress
  for delete using (public.is_admin());

-- 5. Safe public certificate verification RPC (returns only non-sensitive verification fields)
create or replace function public.get_public_certificate(p_reference text)
returns table (
  reference text,
  student_name text,
  course_title_json jsonb,
  score_out_of_20 numeric(5,2),
  verified_by text,
  issued_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    c.reference,
    c.student_name,
    c.course_title_json,
    c.score_out_of_20,
    c.verified_by,
    c.issued_at
  from public.certificates c
  where c.reference = upper(trim(coalesce(p_reference, '')))
  limit 1;
$$;

revoke all on function public.get_public_certificate(text) from public;
grant execute on function public.get_public_certificate(text) to anon, authenticated;

commit;

-- Safe rollback reference (manual only — do NOT run unless intentionally reverting):
-- drop function if exists public.get_public_certificate(text);
-- drop trigger if exists on_auth_user_email_updated_meddevice on auth.users;
-- drop function if exists public.sync_profile_email_from_auth();
-- drop table if exists public.student_progress;
-- alter table if exists public.profiles drop column if exists email;
