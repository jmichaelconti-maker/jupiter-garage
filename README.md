# jupiter-garage.com

The website of Jupiter Garage LLC: static pages (`index.html`, `support.html`, `privacy.html`, `screen-hold-privacy.html`), a favicon and self-hosted fonts (OFL, licenses in `fonts/`). No build step.

Hosted on Cloudflare Pages from the `main` branch.

## Ops log

- **2026-12-19** — Hosted on Cloudflare Pages (project `jupiter-garage`, builds `main`, no build step); the Cloudflare GitHub app has access to this repository only. Custom domains `jupiter-garage.com` and `www.jupiter-garage.com` now point to `jupiter-garage.pages.dev`; they replaced the registrar's parking records. Email routing is unchanged. Undo: remove the custom domains in the Pages project.
- **2026-12-24** — Expanded the site after Apple Developer enrollment XM2A3DB7V9 was returned for a website with "minimal content": added what we do, the Family Storybook Studio product section, company details (Utah LLC, business mailbox, business phone, email), and Support and Privacy pages. Undo: revert this commit.
- **2027-01-01** — Added Screen Hold: product section and workbench entry, support section, and its own privacy policy page (the URL used in the Google Play listing). When the app is live, change "launching soon" to a Google Play link. Undo: revert this commit.
- **2027-01-01** — Home page: added both app logos (`images/`), and removed the two released apps from "On the workbench", which now lists only what is still being built. Undo: revert this commit.
- **2027-01-01** — Added `screen-hold.html` (answers "keep screen on while cooking with ChatGPT, Gemini or Claude"), `sitemap.xml` and `robots.txt`. When Screen Hold is live on Google Play, replace the "Launching soon" line (`id="get"`) with the store link, here and on the home page.
- **2027-01-01** — Home page: added Flame Sentinel to "On the workbench" (name and status only, no link; its teaser page is still a mockup). Keep product details off this site until Michael decides on patents. Undo: revert this commit.
- **2027-01-01** — Added `r.html` (jupiter-garage.com/r), where recipes shared from Screen Hold open. The text is inside the link after the #, so the website never receives it. Marked noindex. When Screen Hold is live on Google Play, give visitors with `?from=friend` on `screen-hold.html` a store link ending in `&referrer=utm_source%3Dfriend` so the app gives them the friend price.
- **2027-01-01** — Added the Flame Sentinel teaser page (`flame-sentinel/`) and linked it from the workbench. Sign-ups go through `functions/api/flame-sentinel.js` into the Cloudflare D1 database `waitlist` (table in `functions/schema.sql`), which must be bound to this Pages project as `DB`. Undo: revert this commit; the saved emails stay in D1.
- **2027-01-01** — The Flame Sentinel page's address is flamesentinel.com: `functions/_middleware.js` serves `flame-sentinel/` at the root of that domain. Needs `flamesentinel.com` and `www.flamesentinel.com` added as custom domains of this Pages project before the workbench link works. Undo: revert this commit and remove those two custom domains.
