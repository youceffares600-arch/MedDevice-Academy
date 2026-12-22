-- MedDevice Academy — Change Exclusive Authorized Administrator Email (Self-Contained)
-- New Authorized Administrator Email: youceffares500@gmail.com
--
-- SAFETY NOTES:
-- 1. Does NOT delete any accounts, passwords, courses, or learning progress.
-- 2. Does NOT create accounts or reset passwords.
-- 3. Safely adds public.profiles.email if migration 005 has not been executed yet.
-- 4. Demotes all other accounts (including the previous admin email) to 'student'
--    and grants 'admin' strictly to youceffares500@gmail.com if it exists in auth.users.

begin;

-- 0. Ensure public.profiles.email exists (safe if already added by migration 005)
alter table if exists public.profiles
  add column if not exists email text;

create index if not exists idx_profiles_email_lower
  on public.profiles (lower(email));

update public.profiles p
set email = lower(coalesce(u.email, ''))
from auth.users u
where u.id = p.id
  and (p.email is null or p.email = '');

-- 1. Update public.is_admin() to verify BOTH public.profiles.role='admin' AND auth.users.email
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
      and lower(coalesce(u.email, '')) = 'youceffares500@gmail.com'
  );
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.is_admin() from anon;
grant execute on function public.is_admin() to authenticated;

-- 2. Update role/email enforcement trigger to allow ONLY youceffares500@gmail.com as admin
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

  -- Never allow any email other than youceffares500@gmail.com to hold 'admin'
  if new.role = 'admin' and coalesce(user_email, '') <> 'youceffares500@gmail.com' then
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

-- 3. Update signup provisioning trigger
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
        when lower(coalesce(new.email, '')) = 'youceffares500@gmail.com' then 'admin'
        else 'student'
      end;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_meddevice on auth.users;
create trigger on_auth_user_created_meddevice
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- 4. Update email-change sync trigger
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
        when lower(coalesce(new.email, '')) = 'youceffares500@gmail.com' then 'admin'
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

-- 5. Safe reconciliation of existing accounts (NO deletions, NO password changes)
-- Demote every account other than youceffares500@gmail.com (including previous admin) to 'student'
update public.profiles p
set role = 'student'
where p.role = 'admin'
  and not exists (
    select 1 from auth.users u
    where u.id = p.id
      and lower(coalesce(u.email, '')) = 'youceffares500@gmail.com'
  );

-- Promote youceffares500@gmail.com ONLY if that account already exists in auth.users
insert into public.profiles (id, email, full_name, role)
select
  u.id,
  lower(coalesce(u.email, '')),
  coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''), 'Administrator'),
  'admin'
from auth.users u
where lower(coalesce(u.email, '')) = 'youceffares500@gmail.com'
on conflict (id) do update
  set
    email = excluded.email,
    role = 'admin';

commit;
