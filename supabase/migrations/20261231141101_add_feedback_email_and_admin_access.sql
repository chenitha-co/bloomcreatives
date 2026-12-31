alter table public.client_feedback
  add column if not exists email text;

alter table public.client_feedback
  drop constraint if exists client_feedback_email_check;

alter table public.client_feedback
  add constraint client_feedback_email_check
  check (email is null or (char_length(trim(email)) between 3 and 254 and position('@' in email) > 1));

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;

drop policy if exists "Admins can read own admin role" on public.admin_users;
create policy "Admins can read own admin role"
  on public.admin_users for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_bloom_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

grant execute on function public.is_bloom_admin() to authenticated;

grant select, update on public.client_feedback to authenticated;
drop policy if exists "Admins can read all feedback" on public.client_feedback;
create policy "Admins can read all feedback"
  on public.client_feedback for select
  to authenticated
  using ((select public.is_bloom_admin()));

drop policy if exists "Admins can update feedback approval" on public.client_feedback;
create policy "Admins can update feedback approval"
  on public.client_feedback for update
  to authenticated
  using ((select public.is_bloom_admin()))
  with check ((select public.is_bloom_admin()));

grant select, update on public.client_requests to authenticated;
drop policy if exists "Admins can read client requests" on public.client_requests;
create policy "Admins can read client requests"
  on public.client_requests for select
  to authenticated
  using ((select public.is_bloom_admin()));

drop policy if exists "Admins can update client requests" on public.client_requests;
create policy "Admins can update client requests"
  on public.client_requests for update
  to authenticated
  using ((select public.is_bloom_admin()))
  with check ((select public.is_bloom_admin()));
