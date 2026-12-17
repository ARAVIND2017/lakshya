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
