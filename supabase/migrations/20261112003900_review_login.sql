-- App Review sign-in (functions/review-login): one review account signs in with a fixed code,
-- because Apple's reviewers can't receive the emailed one. Failed tries are counted here so the
-- 6-digit code can't be guessed: after 10 misses in an hour the function stops checking.
-- Only the function (service role) touches this table.
create table public.review_login_attempts (
  id bigint generated always as identity primary key,
  ok boolean not null,
  at timestamptz not null default now()
);
create index review_login_attempts_at on public.review_login_attempts (at desc);
alter table public.review_login_attempts enable row level security;
revoke all on public.review_login_attempts from anon, authenticated;
