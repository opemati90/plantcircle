-- Review sign-in misses are counted per network address (hashed), so nobody can lock the
-- reviewer out by sending wrong codes from elsewhere. A global cap still bounds guessing.
alter table public.review_login_attempts add column ip_hash text;
create index review_login_attempts_ip on public.review_login_attempts (ip_hash, at desc);
