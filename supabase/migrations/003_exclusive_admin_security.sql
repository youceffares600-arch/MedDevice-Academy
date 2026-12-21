-- MedDevice Academy — Exclusive Administrator Security & Role Hardening
-- Authorized Administrator Email: youceffares600@gmail.com
--
-- SAFETY NOTES:
-- 1. Does NOT delete any existing user accounts, passwords, or learning history.
-- 2. Does NOT invent or reset the administrator password.
-- 3. Forces all other users to role = 'student' and blocks self-promotion via RLS + trigger.
-- 4. Run this in your existing Supabase project's SQL Editor AFTER 001 and 002 migrations.

-- 1. Ensure profiles.role exists with strict default 'student'
alter table if exists public.profiles
  add column if not exists role text not null default 'student';

alter table if exists public.profiles
  drop constraint if exists profiles_role_check;
alter table if exists public.profiles
  add constraint profiles_role_check
  check (role in ('student', 'admin'));

-- 2. Enforce exclusive admin check using BOTH trusted profile role AND verified auth.users email
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.profiles p
    join auth.users u on u.id = p.id
    where p.id = auth.uid()
      and p.role = 'admin'
      and lower(coalesce(u.email, '')) = 'youceffares600@gmail.com'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- 3. Hardened trigger blocking role escalation on INSERT or UPDATE (even against direct API calls)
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

  -- Never allow any account other than youceffares600@gmail.com to hold role = 'admin'
  if new.role = 'admin' and coalesce(user_email, '') <> 'youceffares600@gmail.com' then
    raise exception 'Unauthorized role assignment: only the designated administrator account may hold admin privileges.';
  end if;

  -- Prevent students from modifying their own role on UPDATE
  if tg_op = 'UPDATE' and new.role is distinct from old.role then
    if current_setting('role', true) in ('authenticated', 'anon') and not public.is_admin() then
      raise exception 'Permission denied: users cannot change account roles.';
    end if;
    if coalesce(user_email, '') <> 'youceffares600@gmail.com' and new.role = 'admin' then
      raise exception 'Unauthorized role escalation blocked.';
    end if;
  end if;

  -- Default non-admin inserts safely to 'student'
  if tg_op = 'INSERT' and coalesce(user_email, '') <> 'youceffares600@gmail.com' then
    new.role := 'student';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_exclusive_admin_role on public.profiles;
create trigger trg_enforce_exclusive_admin_role
  before insert or update on public.profiles
  for each row execute function public.enforce_exclusive_admin_role();

-- 4. Automatically provision new Supabase Auth signups with the correct role
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  assigned_role text;
  user_full_name text;
begin
  if lower(coalesce(new.email, '')) = 'youceffares600@gmail.com' then
    assigned_role := 'admin';
  else
    assigned_role := 'student';
  end if;

  user_full_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    split_part(coalesce(new.email, 'Student'), '@', 1)
  );

  insert into public.profiles (id, full_name, institution, role, academic_level)
  values (
    new.id,
    user_full_name,
    coalesce(new.raw_user_meta_data ->> 'institution', ''),
    assigned_role,
    case
      when upper(coalesce(new.raw_user_meta_data ->> 'academic_level', 'L1')) in ('L1','L2','L3','M1','M2')
        then upper(new.raw_user_meta_data ->> 'academic_level')
      else 'L1'
    end
  )
  on conflict (id) do update
    set role = case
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

-- 5. Safe existing-account reconciliation (NO password changes, NO invented users)
-- Demote any other account previously marked 'admin' to 'student'.
update public.profiles p
set role = 'student'
where p.role = 'admin'
  and not exists (
    select 1 from auth.users u
    where u.id = p.id
      and lower(coalesce(u.email, '')) = 'youceffares600@gmail.com'
  );

-- Promote youceffares600@gmail.com ONLY if that account already exists in auth.users.
insert into public.profiles (id, full_name, role)
select
  u.id,
  coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''), 'Administrator'),
  'admin'
from auth.users u
where lower(coalesce(u.email, '')) = 'youceffares600@gmail.com'
on conflict (id) do update
  set role = 'admin';

-- 6. Strengthen RLS policies on profiles & all admin-managed tables
drop policy if exists "Users view own profile or admin" on public.profiles;
create policy "Users view own profile or admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
  for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

drop policy if exists "Admin delete profiles" on public.profiles;
create policy "Admin delete profiles" on public.profiles
  for delete using (public.is_admin() and id <> auth.uid());

-- Quizzes & Questions (admin-only writes; students cannot tamper with answer keys)
drop policy if exists "Public read quizzes" on public.quizzes;
create policy "Public read quizzes" on public.quizzes for select using (true);
drop policy if exists "Admin write quizzes" on public.quizzes;
create policy "Admin write quizzes" on public.quizzes
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin read questions" on public.questions;
create policy "Admin read questions" on public.questions
  for select using (public.is_admin());
drop policy if exists "Admin write questions" on public.questions;
create policy "Admin write questions" on public.questions
  for all using (public.is_admin()) with check (public.is_admin());

-- Certificates (admin can manage/revoke; students can only read their own)
drop policy if exists "Admin write certificates" on public.certificates;
create policy "Admin write certificates" on public.certificates
  for all using (public.is_admin()) with check (public.is_admin());

-- Platform Activity Log (strictly admin-only read/write)
drop policy if exists "Admin activity log" on public.platform_activity;
create policy "Admin activity log" on public.platform_activity
  for select using (public.is_admin());
drop policy if exists "Admin insert activity log" on public.platform_activity;
create policy "Admin insert activity log" on public.platform_activity
  for insert with check (public.is_admin());
