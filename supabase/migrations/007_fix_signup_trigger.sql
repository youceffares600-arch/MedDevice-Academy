-- MedDevice Academy — Fix "Database error saving new user" on Signup
-- Preserves exclusive administrator email: youceffares500@gmail.com
-- Safe & additive: does NOT delete any accounts, passwords, courses, or progress.

begin;

-- 1. Ensure all columns referenced by signup trigger exist on public.profiles
alter table if exists public.profiles
  add column if not exists email text,
  add column if not exists full_name text default 'Student',
  add column if not exists institution text default '',
  add column if not exists role text default 'student',
  add column if not exists academic_level text default 'L1',
  add column if not exists created_at timestamptz default now();

-- Ensure L1-M2 levels are allowed on academic_level
alter table if exists public.profiles
  drop constraint if exists profiles_academic_level_check;
alter table if exists public.profiles
  add constraint profiles_academic_level_check
  check (academic_level in ('L1', 'L2', 'L3', 'M1', 'M2'));

-- Ensure role constraint allows only student / admin
alter table if exists public.profiles
  drop constraint if exists profiles_role_check;
alter table if exists public.profiles
  add constraint profiles_role_check
  check (role in ('student', 'admin'));

-- 2. Keep exclusive admin role check strictly enforced for youceffares500@gmail.com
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

  new.email := coalesce(nullif(user_email, ''), lower(coalesce(new.email, '')));
  new.full_name := coalesce(nullif(trim(new.full_name), ''), nullif(split_part(new.email, '@', 1), ''), 'Student');
  new.institution := coalesce(new.institution, '');
  new.academic_level := case
    when upper(coalesce(new.academic_level, 'L1')) in ('L1', 'L2', 'L3', 'M1', 'M2')
      then upper(new.academic_level)
    else 'L1'
  end;

  if new.role = 'admin' and coalesce(user_email, '') <> 'youceffares500@gmail.com' then
    raise exception 'Unauthorized role assignment blocked.';
  end if;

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

  if tg_op = 'INSERT' and coalesce(user_email, '') <> 'youceffares500@gmail.com' then
    new.role := 'student';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_exclusive_admin_role on public.profiles;
create trigger trg_enforce_exclusive_admin_role
  before insert or update on public.profiles
  for each row execute function public.enforce_exclusive_admin_role();

-- 3. Make auth.users signup trigger resilient and error-logged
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

  if user_email = 'youceffares500@gmail.com' then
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

  begin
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
        academic_level = coalesce(nullif(trim(public.profiles.academic_level), ''), excluded.academic_level),
        role = case
          when lower(coalesce(new.email, '')) = 'youceffares500@gmail.com' then 'admin'
          else 'student'
        end;
  exception when others then
    -- Do not block auth.users signup; server.ts ensureProfileRow() will retry profile creation
    -- and exclusive admin checks remain strictly enforced everywhere.
    raise warning 'handle_new_auth_user skipped for user %: % (%)', new.id, sqlerrm, sqlstate;
  end;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_meddevice on auth.users;
create trigger on_auth_user_created_meddevice
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- 4. Grant required permissions for auth trigger and backend API
grant usage on schema public to supabase_auth_admin, authenticated, service_role;
grant select, insert, update on table public.profiles to supabase_auth_admin;
grant select, insert, update, delete on table public.profiles to authenticated, service_role;
grant execute on function public.handle_new_auth_user() to supabase_auth_admin, service_role;
grant execute on function public.enforce_exclusive_admin_role() to supabase_auth_admin, service_role, authenticated;

-- 5. Backfill any missing profiles from auth.users safely
insert into public.profiles (id, email, full_name, institution, role, academic_level)
select
  u.id,
  lower(coalesce(u.email, '')),
  coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''), split_part(coalesce(u.email, ''), '@', 1), 'Student'),
  coalesce(u.raw_user_meta_data ->> 'institution', ''),
  case when lower(coalesce(u.email, '')) = 'youceffares500@gmail.com' then 'admin' else 'student' end,
  case
    when upper(coalesce(u.raw_user_meta_data ->> 'academic_level', 'L1')) in ('L1', 'L2', 'L3', 'M1', 'M2')
      then upper(u.raw_user_meta_data ->> 'academic_level')
    else 'L1'
  end
from auth.users u
on conflict (id) do update
  set
    email = excluded.email,
    role = case
      when lower(coalesce(excluded.email, '')) = 'youceffares500@gmail.com' then 'admin'
      else 'student'
    end;

commit;

notify pgrst, 'reload schema';

-- Vérifier les déclencheurs actifs sur auth.users (pour repérer tout ancien déclencheur bloquant)
select tgname, pg_get_triggerdef(oid)
from pg_trigger
where tgrelid = 'auth.users'::regclass
  and not tgisinternal;
