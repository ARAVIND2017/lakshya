create table if not exists public.lakshya_assessments (
  id uuid primary key default gen_random_uuid(),
  profile jsonb not null default '{}'::jsonb,
  answers jsonb not null default '{}'::jsonb,
  selected_programmes text[] not null default '{}'::text[],
  assessment_state jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create table if not exists public.lakshya_rate_limits (
  bucket text not null,
  key_hash text not null,
  window_started_at timestamptz not null,
  request_count integer not null default 0,
  primary key (bucket, key_hash)
);

grant select, insert, update, delete on public.lakshya_assessments to service_role;

alter table public.lakshya_assessments enable row level security;
alter table public.lakshya_rate_limits enable row level security;

create index if not exists lakshya_assessments_created_at_idx
  on public.lakshya_assessments (created_at desc);

create index if not exists lakshya_assessments_profile_email_idx
  on public.lakshya_assessments ((profile ->> 'email'));

create index if not exists lakshya_assessments_profile_name_idx
  on public.lakshya_assessments ((profile ->> 'fullName'));

create index if not exists lakshya_assessments_programmes_idx
  on public.lakshya_assessments using gin (selected_programmes);

create index if not exists lakshya_assessments_profile_idx
  on public.lakshya_assessments using gin (profile);

create or replace function public.consume_lakshya_rate_limit(
  p_bucket text,
  p_key_hash text,
  p_window_seconds integer,
  p_limit integer
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  insert into public.lakshya_rate_limits (
    bucket,
    key_hash,
    window_started_at,
    request_count
  )
  values (p_bucket, p_key_hash, now(), 1)
  on conflict (bucket, key_hash) do update
  set
    window_started_at = case
      when public.lakshya_rate_limits.window_started_at
        + make_interval(secs => p_window_seconds) <= now()
      then now()
      else public.lakshya_rate_limits.window_started_at
    end,
    request_count = case
      when public.lakshya_rate_limits.window_started_at
        + make_interval(secs => p_window_seconds) <= now()
      then 1
      else public.lakshya_rate_limits.request_count + 1
    end
  returning request_count into v_count;

  delete from public.lakshya_rate_limits
  where window_started_at + make_interval(secs => p_window_seconds) <= now();

  return v_count <= p_limit;
end;
$$;

revoke all on function public.consume_lakshya_rate_limit(text, text, integer, integer)
  from public;
grant execute on function public.consume_lakshya_rate_limit(text, text, integer, integer)
  to service_role;

create table if not exists public.lakshya_student_trackers (
  student_id uuid primary key
    references public.lakshya_assessments(id)
    on delete cascade,
  status text not null check (
    status in ('interested_bitm', 'interested_ku', 'needs_counseling', 'not_interested')
  ),
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists lakshya_student_trackers_status_idx
  on public.lakshya_student_trackers (status);

alter table public.lakshya_student_trackers enable row level security;
revoke all on public.lakshya_student_trackers from public, anon, authenticated;
grant select, insert, update, delete on public.lakshya_student_trackers to service_role;
