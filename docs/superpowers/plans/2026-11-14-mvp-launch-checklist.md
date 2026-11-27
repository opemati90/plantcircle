# MVP launch checklist (2026-11-14)

State of `expo-mobile` after the 2026-11-14 sessions. Every row in the gap analysis
(`2026-11-14-gap-analysis.md`) is either closed, listed below as remaining build work, or
listed as needing the owner.

## Verified today

| Gate | Result |
| --- | --- |
| Format, lint, typecheck | clean |
| Unit and component tests (jest) | 221 passed |
| Database tests (PGlite, all migrations + seed) | 198 passed |
| Browser journeys (Playwright, fixture backend) | 95 passed |
| Maestro flows on the iOS simulator | 5 flows, last full run before this session's UI changes |

The app has only been run against the fixture backend and the in-memory database. It has never
run against a real Supabase project. That is the first thing to do once the project exists.

## Launch scope (2026-11-15)

The owner narrowed the launch to one rhythm: every Circle is a weekly cook club
(`docs/superpowers/specs/2026-11-15-lean-core-design.md`). Four tabs (This week, Circles,
Inbox, Profile); a weekly challenge per Circle; Cooked it posts; the table (a cook-together Plan).
Hidden at launch but kept in code and tests (`apps/mobile/src/lib/features.ts`): group orders,
recipes as a section, People and connecting, the bring list, hosting levels in the interface.
Hosting: 3 posts open online Plans, a 2-week-old account opens in-person ones.
Group orders are refused by the server too at launch (`host_levels.group_orders` is false for
every level), so no order or order notice can exist. Switching them back on:
`update public.host_levels set group_orders = true where level >= 2`, and the app switch.

## What the MVP does

- Onboarding with goals and a typed city (global, no prebuilt list); skip lands on online Plans.
- Home, Explore (Circles, Plans, Learn, People), filters, country/city browsing.
- Plans: in person and online (Google Meet link), join, waitlist with timed offers, bring list,
  address revealed at `reveal_at`, link 15 minutes before start, offline copy.
- Hosting earned through recipes and levels; create, manage, check-in, end, edit time or place
  (guests re-confirm), cancel with a message, feedback once per guest.
- Group orders paid outside the app; Circles with join requests, leave, cooldown, audit.
- People with a profile shown before you connect or answer a message request; direct chat.
- Safety: report and block everywhere, blocks hide content both ways, staff console, appeals,
  suspended hosts' Plans held; audit log.
- Notifications in app and push in 8 languages, quiet hours, weekly digest.
- Cooked it (2026-11-15, `docs/superpowers/specs/2026-11-15-cooked-it-design.md`): members share
  a photo of what they cooked with one Circle; Home shows the latest from your Circles, each
  Circle's Posts tab is its feed, Yum, Ask how (editable direct message), report, block, delete,
  Your posts. Photos are stripped of metadata on the server (`cook-upload`), private, signed for
  10 minutes, and removed by `cook-photo-cleanup`.

## Needs the owner before launch

1. **Supabase project: created 2026-11-15** (`qxzbjkpggoekagvinazn`, EU, free plan, linked).
   Done: all 31 migrations applied, the three edge functions deployed, public URL and anon key in
   `apps/mobile/.env.staging` (git-ignored; `pnpm start:staging` and `pnpm smoke:staging` load
   it). The staging smoke test passes: onboarding, typed city, Home, Explore.
   Also done (2026-11-15, audited by Codex): service-role grants, reminders scheduled inside the
   database every 15 minutes, push-dispatch scheduled every minute, both workers refuse anything
   but a POST with the service-role key (verified live: anon 403, GET 405, no key 401), seed
   split into `seed.sql` (cities) and `seed.demo.sql` (local only, never on this project).
   Cooked it needs, after `supabase db push` and deploying `cook-upload`, `cook-photo-urls`
   and `cook-photo-cleanup`: nothing more from the owner. The migration creates the private
   `cook-photos` bucket, its read policy and the 10-minute cleanup job (same Vault secrets as
   push).
   Owner steps left, in the dashboard:
   - Vault: add `plantcircle_project_url` = `https://qxzbjkpggoekagvinazn.supabase.co` and
     `plantcircle_service_role_key` = the service_role key. Push stays off until both exist.
   - Integrations → Cron: confirm `plantcircle-reminders` and `plantcircle-push-dispatch` exist.
   - Authentication → Email Templates: Magic Link and Confirm signup contain `{{ .Token }}` and
     keep `{{ .ConfirmationURL }}` (the web RSVP email uses the link). Email OTP length 6,
     expiry 600 s.
   - Authentication → SMTP: your email provider (built-in email only reaches team members,
     two an hour).
   - Authentication → URL Configuration: Site URL = the web origin; redirect URLs
     `plantcircle://auth/callback` and `https://<web host>/p/*`. Then set the function secret
     `APP_WEB_URL`.
   - Optional: run `seed.sql` for the starter cities (members can also type any city).
   - Pro plan before real users.
2. **Email provider** (for example Postmark or Resend, EU): API key and a verified sending
   domain. Waitlist offers, changes, cancellations and moderation notices queue email rows that
   nothing sends yet.
3. **Expo account and store accounts.** EAS project id, Apple Developer team, Google Play
   console, APNs key and FCM credentials for push.
4. **Sentry DSN and PostHog (EU) project key**, if crash reporting and analytics ship in v1.
   Analytics is built and stays off until `EXPO_PUBLIC_POSTHOG_KEY` is set; it only ever sends
   for signed-in members who said yes in Privacy choices. In the PostHog **EU** project: turn on
   "Discard client IP data", turn off GeoIP enrichment, set data retention (12 months suggested),
   and list PostHog as a processor in the privacy notice. For deletions (account deletion and
   withdrawn consent delete that member's analytics data), set the function secrets
   `POSTHOG_PERSONAL_API_KEY` (personal key with person write access) and `POSTHOG_PROJECT_ID`;
   until then requests wait in `analytics_deletions` and are processed hourly once set. Deletion
   covers every device of the account (each registers its id before sending anything). Events
   and their only properties are in `apps/mobile/src/lib/analytics.ts`.
   Also set `EXPO_PUBLIC_WEB_URL` once the web app has its host (Plan links and Circle invite
   links `/c/{id}` use it; default `https://plantcircle.app`).
5. **Photos.** The welcome, Circle and invite photo (`cooking-together.jpg`) is now a CC0 photo
   (source in `apps/mobile/store/photos/CREDITS.md`). `potluck-spread.jpg` and `pantry-jars.jpg`
   are still unlicensed stand-ins, but they only show in development samples and on recipes
   (off at launch); replace them before recipes are switched on. Your own photos from real
   cooking nights would be better than any stock photo.
6. **Legal texts.** Terms, privacy notice, community rules and imprint are placeholders.
7. **Translations.** Seven non-English locales are machine-quality and need a native-speaker
   pass. German first for a Berlin launch.
8. **Launch city list** in `supabase/seed.sql` is the engineer's placeholder.

## Remaining build work, in order

| # | Item | Blocks launch? | Notes |
| --- | --- | --- | --- |
| 1 | First run against the real Supabase project; fix what breaks | Yes | Needs owner item 1 |
| 2 | `email-send` edge function | Yes | Needs owner item 2 |
| 3 | Sentry + consent-gated PostHog with the 23 core events | Owner's call | Needs owner item 4; native rebuild |
| 4 | Physical-device pass: VoiceOver, TalkBack, 200% text, low-end Android cold start | Yes | Simulator checks done; devices not. At the largest iOS text size the sign-up screen's Email field could not be reached by Maestro (found 2026-11-15, not yet investigated) |
| 5 | Universal links for `plantcircle.app/p/{id}` | Recommended | Needs the domain |
| 6 | Realtime for chat instead of 5–15 s polling | No | Polling works |
| 7 | Plan drafts, Circle-scoped Plans, invites, moderator removal | No | v1.1 candidates |
| 8 | AI Plan draft (Anthropic, server-side, labelled) | No | v1 lists it; app works without it |
| 9 | Server full-text search and language filter | No | Client search works at launch scale |
| 10 | Report evidence upload, staff host verification, AI triage | No | Manual staff flow exists |

## Decisions made by the engineer (open for the owner)

- A time or place change asks going guests to re-confirm; title, description and capacity do not.
- Capacity can only drop to the number of people already going.
- A changed Plan is published again after 48 hours whatever is unanswered.
- A person's profile shows name, home city, joined month, shared Circles, hosting level,
  recipes, Plans hosted, upvotes and Plans together. Never diet, goals, location or contact.
- Someone hidden from People becomes visible to you only while they have a pending connection
  or message request to you.

## App Review sign-in (added 2026-11-27)
Reviewers can't receive the emailed code. The review account is `review@plantcircle.app`; its
6-digit code is in `apps/mobile/.env.review` (git-ignored) and in the Supabase secrets
`REVIEW_EMAIL` / `REVIEW_CODE` (`supabase secrets set --env-file apps/mobile/.env.review`).
Builds carry `EXPO_PUBLIC_REVIEW_EMAIL` from EAS. Put both in App Store Connect → App Review
Information and in Play Console → App access. To rotate the code, change the file, re-run the
secrets command; no new build needed. Wrong codes are capped at 10 an hour per network
address and 100 an hour overall.

## Apple and Google sign-in (before App Store review)
Builds show both buttons disabled with “coming soon” until `EXPO_PUBLIC_OAUTH=on` is set in EAS.
Placeholder features get apps rejected (guideline 2.1), so before submitting for App Store review:
set up both providers in Supabase (Google OAuth web client; Apple Services ID + .p8 key, whose
secret expires every 6 months), set `EXPO_PUBLIC_OAUTH=on` for preview and production, rebuild.
Both or neither: offering Google requires offering Apple (guideline 4.8).
