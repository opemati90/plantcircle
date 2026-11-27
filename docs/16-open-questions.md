# 16 — Open questions and placeholders

| # | Question | Owner | Needed by |
| --- | --- | --- | --- |
| 1 | Final product name, trademark, domain (`plantcircle.app` assumed in specs) | Founder | Sprint 0 |
| 2 | Real photography (current images are stand-ins cropped from an inspiration screenshot — **not licensed**) | Founder | Sprint 6 |
| 3 | Legal texts: Terms, Privacy Policy, Impressum, community rules, refund rules; retention periods in docs/10 | Counsel | Sprint 5 |
| 4 | DPIA and processor agreements (Supabase, Anthropic, Expo, Sentry, PostHog, email provider) | Founder + counsel | Before beta |
| 5 | Email provider and media moderation/scan provider | Tech lead | Sprint 2 |
| 6 | Waitlist offer window (2 h) and all-at-once threshold (6 h) — confirm with hosts | Product | Sprint 2 |
| 7 | Verification required for private-home Plans above N guests? | Product + safety | Sprint 5 |
| 8 | Currency display style in German (“19,44 €” vs “€19,44”) | Product | Sprint 1 |
| 9 | Dark mode in v1 or later | Product | Sprint 0 |
| 10 | Android visual adaptation (Material patterns vs shared iOS-leaning design) | Design | Sprint 0 |
| 11 | Online class video provider for v1 (any external link) vs in-app later | Product | v1.1 |
| 12 | OpenStreetMap ODbL obligations for the shop directory | Counsel | v1.1 |
| 13 | Seeds earn/spend values, host level thresholds, Trusted fee (6%) | Product | Later |
| 14 | Partner price for stores; Host Pro pricing by country | Founder | Later |
| 15 | Payment provider and tax setup per country | Founder + counsel | Later |
| 16 | On-call rota and urgent-report SLA staffing | Ops | Before beta |

## Placeholders in designs
`[N]` member/attendance counts · `[case ID]` · `[request ID]` · `[Supplier]` / `[Farm]` names · `[date]` in accessibility statement · `€[N]` Partner price · sample names and numbers (Ama, Jonas, Mia, Lena, 68/100 kg, €18 tickets, 420 Seeds) are seed/demo data.

## Marketing website placeholders (`apps/web`)
`hello@`, `privacy@` and `safety@plantcircle.app` mailboxes (domain not live yet) · App Store and Google Play links (`apps/web/src/data/site.ts`, null until live; the download page shows “Coming soon”) · legal pages (privacy, terms, community guidelines, imprint) are drafts with `[company name]`, `[address]`, `[email provider]`, `[period]`, `[date]` and the liability section to be written with counsel · PP Neue Montreal is a commercial font: confirm the web licence covers plantcircle.app · the shared-link pages (`/p`, `/c`) are served by the app’s web build, so routing between the two sites on one domain is still to set up.
