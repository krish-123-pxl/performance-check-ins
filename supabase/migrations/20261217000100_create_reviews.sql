create table public.reviews (
  employee_id text not null,
  review_month date not null check (extract(day from review_month) = 1),
  output_quality smallint not null check (output_quality between 1 and 5),
  attendance smallint not null check (attendance between 1 and 5),
  teamwork smallint not null check (teamwork between 1 and 5),
  comment text not null check (length(trim(comment)) > 0),
  created_at timestamptz not null default now(),
  primary key (employee_id, review_month)
);

alter table public.reviews enable row level security;
revoke all on public.reviews from anon, authenticated, public;
grant insert (employee_id, review_month, output_quality, attendance, teamwork, comment)
  on public.reviews to anon;
-- Hardcoded demo accounts share the project's anonymous database role.
create policy "Allow demo review submission" on public.reviews
  for insert to anon with check (true);

-- The prototype uses selectable demo identities. Return one demo account per call.
create function public.employee_timeline(employee text)
returns table (review_month date, output_quality smallint, attendance smallint,
               teamwork smallint, comment text)
language sql stable security definer set search_path = ''
as $$
  select r.review_month, r.output_quality, r.attendance, r.teamwork, r.comment
  from public.reviews r
  where r.employee_id = employee
  order by r.review_month desc
$$;

revoke all on function public.employee_timeline(text) from public, authenticated;
grant execute on function public.employee_timeline(text) to anon;

