# PlantCircle website

The marketing site for plantcircle.app: Astro, static output, no client framework.

```
pnpm site            # dev server on http://localhost:4321 (from the repo root)
pnpm site:build      # production build into apps/web/dist
```

Astro needs Node 22.23.4 or newer.

## Fonts
PP Neue Montreal is licensed, so the font files are not in this public repo. Generate them once:
`FONT_DIR=/path/to/ttf sh apps/web/scripts/fonts.sh`. Without them the site falls back to the system sans.

## Content
- Pages: `src/pages`. Shared facts (email, store links, nav): `src/data/site.ts`. FAQ: `src/data/faq.ts`.
- App screens in `public/images/screens` come from the store capture (`apps/mobile/store/out/raw/en`); re-export after UI changes.
- Photos in `public/images/photos` are CC0 (see `apps/mobile/store/photos/CREDITS.md`).
- When the apps are live, set `appStore` and `googlePlay` in `src/data/site.ts`.

## Deploy
`vercel.json` sets clean URLs and cache headers. Deploy from a machine that has the fonts.

## Hidden until launch
Search engines are blocked: `vercel.json` sends `X-Robots-Tag: noindex, nofollow` on every page and
`public/robots.txt` disallows all. At launch, remove that header entry and restore the robots
file (the allowed version is in its comment), then redeploy and submit the sitemap in Google
Search Console.
