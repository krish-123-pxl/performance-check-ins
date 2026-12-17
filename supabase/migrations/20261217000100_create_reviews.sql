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
