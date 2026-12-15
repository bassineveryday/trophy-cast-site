-- READ-ONLY. Who can get the next "it's your turn" invite.
-- Only people who used the website form (role 'waitlist'/'club'/'angler'),
-- never the bulk-loaded club rows (role member / dbm-member / null: no age on file).
-- Skips anyone who already has an app account.
-- NOTE: the form only said "13 and older" from 2026-12-11. Older joiners never saw it;
-- the app sign-up still asks age and blocks under-13 (lib/ageRule.ts, app repo).
-- Sending a wave needs Tai's tap on the exact list + words.
select w.created_at::date as joined, w.role, w.email
from public.waitlist_subscribers w
left join auth.users u on lower(u.email) = lower(trim(w.email))
where w.role in ('waitlist', 'club', 'angler')
  and u.id is null
order by w.created_at;
