-- MedDevice Academy — Strict Row Level Security & Exclusive Admin Hardening
-- Authorized Administrator Email: youceffares600@gmail.com
--
-- SAFETY NOTES:
-- 1. Safe & additive: does NOT delete student accounts, passwords, courses, or learning history.
-- 2. Does NOT invent or reset the administrator password.
-- 3. Never trusts user_metadata for admin privileges; checks trusted public.profiles.role
--    AND verified auth.users.email together.
-- 4. Run AFTER 001_meddevice_academy_extension.sql, 002_add_m1_m2_levels.sql,
--    and 003_exclusive_admin_security.sql.

begin;

-- 1. Guarantee RLS is enabled on every public table
alter table if exists public.profiles enable row level security;
alter table if exists public.courses enable row level security;
alter table if exists public.lessons enable row level security;
alter table if exists public.quizzes enable row level security;
alter table if exists public.questions enable row level security;
alter table if exists public.student_answers enable row level security;
alter table if exists public.examination_attempts enable row level security;
alter table if exists public.device_simulations enable row level security;
alter table if exists public.challenge_submissions enable row level security;
alter table if exists public.achievements enable row level security;
alter table if exists public.certificates enable row level security;
alter table if exists public.learning_resources enable row level security;
alter table if exists public.announcements enable row level security;
alter table if exists public.research_assignments enable row level security;
alter table if exists public.platform_activity enable row level security;

-- 2. Harden public.is_admin() (trusted role + exclusive email, never user_metadata)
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
revoke all on function public.is_admin() from anon;
grant execute on function public.is_admin() to authenticated;

-- 3. Harden role enforcement trigger against NULL email & any authenticated/anon role edits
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

  -- Never allow any email other than youceffares600@gmail.com to hold 'admin'
  if new.role = 'admin' and coalesce(user_email, '') <> 'youceffares600@gmail.com' then
    raise exception 'Unauthorized role assignment blocked.';
  end if;

  -- Never allow client/student sessions to change role on UPDATE
  if tg_op = 'UPDATE' and new.role is distinct from old.role then
    if current_setting('role', true) in ('authenticated', 'anon') then
      raise exception 'Permission denied: account roles cannot be modified by clients.';
    end if;
  end if;

  -- Force non-admin inserts to 'student'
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

-- 4. Profiles: students can read/update only their own non-role columns; no client DELETE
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

-- 5. Private student results: replace permissive FOR ALL with per-operation RLS
--    Students can SELECT only their own rows; cannot read others' or tamper with/delete graded results.
drop policy if exists "Own quiz attempts" on public.student_answers;
drop policy if exists "Select own quiz attempts or admin" on public.student_answers;
drop policy if exists "Insert own quiz attempts" on public.student_answers;
drop policy if exists "Admin manage quiz attempts" on public.student_answers;
create policy "Select own quiz attempts or admin" on public.student_answers
  for select using (auth.uid() = student_id or public.is_admin());
create policy "Insert own quiz attempts" on public.student_answers
  for insert with check (auth.uid() = student_id or public.is_admin());
create policy "Admin update quiz attempts" on public.student_answers
  for update using (public.is_admin()) with check (public.is_admin());
create policy "Admin delete quiz attempts" on public.student_answers
  for delete using (public.is_admin());

drop policy if exists "Own exam attempts" on public.examination_attempts;
drop policy if exists "Select own exam attempts or admin" on public.examination_attempts;
drop policy if exists "Insert own exam attempts" on public.examination_attempts;
create policy "Select own exam attempts or admin" on public.examination_attempts
  for select using (auth.uid() = student_id or public.is_admin());
create policy "Insert own exam attempts" on public.examination_attempts
  for insert with check (auth.uid() = student_id or public.is_admin());
create policy "Admin update exam attempts" on public.examination_attempts
  for update using (public.is_admin()) with check (public.is_admin());
create policy "Admin delete exam attempts" on public.examination_attempts
  for delete using (public.is_admin());

drop policy if exists "Own fault sims" on public.device_simulations;
drop policy if exists "Select own fault sims or admin" on public.device_simulations;
drop policy if exists "Insert own fault sims" on public.device_simulations;
create policy "Select own fault sims or admin" on public.device_simulations
  for select using (auth.uid() = student_id or public.is_admin());
create policy "Insert own fault sims" on public.device_simulations
  for insert with check (auth.uid() = student_id or public.is_admin());
create policy "Admin update fault sims" on public.device_simulations
  for update using (public.is_admin()) with check (public.is_admin());
create policy "Admin delete fault sims" on public.device_simulations
  for delete using (public.is_admin());

drop policy if exists "Own challenge submissions" on public.challenge_submissions;
drop policy if exists "Select own challenge submissions or admin" on public.challenge_submissions;
drop policy if exists "Insert own challenge submissions" on public.challenge_submissions;
create policy "Select own challenge submissions or admin" on public.challenge_submissions
  for select using (auth.uid() = student_id or public.is_admin());
create policy "Insert own challenge submissions" on public.challenge_submissions
  for insert with check (auth.uid() = student_id or public.is_admin());
create policy "Admin update challenge submissions" on public.challenge_submissions
  for update using (public.is_admin()) with check (public.is_admin());
create policy "Admin delete challenge submissions" on public.challenge_submissions
  for delete using (public.is_admin());

-- 6. Achievements & Certificates: students read own only; admin writes/revokes
drop policy if exists "Own achievements" on public.achievements;
create policy "Own achievements" on public.achievements
  for select using (auth.uid() = student_id or public.is_admin());
drop policy if exists "Admin write achievements" on public.achievements;
create policy "Admin write achievements" on public.achievements
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Own certificates or verify" on public.certificates;
create policy "Own certificates or verify" on public.certificates
  for select using (auth.uid() = student_id or public.is_admin());
drop policy if exists "Admin write certificates" on public.certificates;
create policy "Admin write certificates" on public.certificates
  for all using (public.is_admin()) with check (public.is_admin());

-- 7. Content tables: public SELECT, strictly admin-only INSERT/UPDATE/DELETE
drop policy if exists "Admin write courses" on public.courses;
create policy "Admin write courses" on public.courses
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin write lessons" on public.lessons;
create policy "Admin write lessons" on public.lessons
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin write resources" on public.learning_resources;
create policy "Admin write resources" on public.learning_resources
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin write announcements" on public.announcements;
create policy "Admin write announcements" on public.announcements
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin write research assignments" on public.research_assignments;
create policy "Admin write research assignments" on public.research_assignments
  for all using (public.is_admin()) with check (public.is_admin());

-- 8. Admin-only audit log
drop policy if exists "Admin activity log" on public.platform_activity;
create policy "Admin activity log" on public.platform_activity
  for select using (public.is_admin());
drop policy if exists "Admin insert activity log" on public.platform_activity;
create policy "Admin insert activity log" on public.platform_activity
  for insert with check (public.is_admin());

commit;

-- Safe rollback reference (manual only — do NOT run unless intentionally reverting):
-- To restore prior student_answers/examination_attempts/device_simulations/challenge_submissions
-- policies, drop the split select/insert/update/delete policies above and re-apply 001/003.
