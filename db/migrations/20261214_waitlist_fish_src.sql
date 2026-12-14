-- DRAFT — NOT APPLIED. Needs Tai's explicit "proceed" before it runs on live.
-- Adds two optional label columns to the website waitlist so we can see
-- (1) what each person fishes for most and (2) which link brought them.
-- No RLS change: waitlist_subscribers is written only by the site's server
-- route with the service key. Undo: drop the two columns.
alter table public.waitlist_subscribers
  add column if not exists fish text,
  add column if not exists src text;

-- Undo:
-- alter table public.waitlist_subscribers drop column if exists fish, drop column if exists src;
