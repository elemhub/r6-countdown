# Rainbow Six Siege Season Countdown ⏲️

[![Live Site](https://img.shields.io/badge/Live-r6countdown.com-orange?style=for-the-badge)](https://r6countdown.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-blue?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)

**R6 Countdown** is a live tracker for Rainbow Six Siege seasons: a big countdown to the next season, plus dates and details for every season.

🔗 **Live website:** [r6countdown.com](https://r6countdown.com)

## Features

- **Live countdown** computed in the browser, accurate to the second.
- **One page per season** (`/[locale]/seasons/<id>`, e.g. `/en/seasons/y11s4`) with dates, countdown, FAQ and structured data.
- **Always a target date:** if the next season isn't announced yet, its start is projected from the ~91-day season cycle, so the countdown never hits zero.
- **SEO:** canonical + hreflang on every page, live quick answer, season calendar table, JSON-LD, Open Graph image, `sitemap.xml`, `robots.txt` and `llms.txt`.
- **5 languages:** English, Spanish, French, German and Portuguese (`messages/*.json`, routes under `/[locale]/`).
- **Other pages:** `/updates`, `/history`, `/about`, `/contact`, `/legal`.
- **Ads:** Google AdSense (`public/ads.txt`); empty ad slots collapse.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19
- [Tailwind CSS v4](https://tailwindcss.com/)
- `next-intl` for localization
- **Static export** (`output: 'export'` in `next.config.ts`) hosted on **Cloudflare Pages**

## Updating the season calendar

`src/data/seasons.ts` is the only file to edit when Ubisoft announces a season. Add an entry:

```ts
{ id: "y12s1", code: "Y12S1", name: "Season Name", start: "2027-03-02T14:00:00Z", startApprox: true },
```

- `start` is in **UTC**.
- `startApprox: true` means the exact launch time isn't confirmed yet. Remove it once Ubisoft confirms the maintenance time.

## Scheduled rebuilds

`.github/workflows/scheduled-rebuild.yml` triggers a Cloudflare Pages build twice a day (06:00 and 15:30 UTC) so server-rendered texts (titles, quick answer, calendar, JSON-LD, `llms.txt`) stay current when a season starts.

It needs the repository secret **`CLOUDFLARE_DEPLOY_HOOK`** (the Deploy Hook URL from Cloudflare Pages). Without it, the workflow does nothing.

## Running locally

```bash
git clone https://github.com/elemhub/r6-countdown.git
cd r6-countdown
npm install
npm run dev     # http://localhost:3000
npm run build   # static output in ./out
```

---

*This project is not affiliated with Ubisoft.*
