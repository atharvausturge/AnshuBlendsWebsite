# AnshuBlends — website

A dark, modern, single-page site for the AnshuBlends barber business with an
embedded Google Calendar Appointment Schedule for booking.

- **Stack:** static HTML / CSS / vanilla JS — no build step, no backend.
- **Booking:** Google's native Appointment Schedule is embedded in the **Book**
  section. Google handles availability and writes appointments straight to the
  calendar; every "Book" button scrolls down to it.

## Editing content

Almost everything lives in [`scripts/site.config.js`](scripts/site.config.js):
business name, services + prices, shop hours (footer display), contact info, the
loyalty offer, and the booking link. Edit that one file — no layout code needed.

## Changing the booking link

In `scripts/site.config.js`, the `booking` object holds two URLs derived from your
Google Appointment Schedule link:

- `embedUrl` — your scheduling link with `?gv=true` appended (this is the version
  Google allows to be shown inside a frame).
- `pageUrl` — the plain scheduling link, used as the "Open the booking page"
  fallback.

To swap in a new schedule: open your Appointment Schedule in Google Calendar →
**Share** / **Open booking page**, copy the link, **remove the `/u/0/` segment**
if present, then set `pageUrl` to that link and `embedUrl` to the same link plus
`?gv=true`.

## Run locally

Any static file server works (ES modules need to be served over http, not opened
as `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

It's a static site — host it anywhere (Vercel, Netlify, GitHub Pages, Cloudflare
Pages). On Vercel: `npx vercel --prod`. No environment variables or build step
required.

## Project layout

```
index.html              single-page site
styles/main.css         design system + all section styles
scripts/site.config.js  ← edit content / hours / services / booking link here
scripts/main.js         renders content from config, nav, booking embed, map
vercel.json             clean-URL config (optional, for Vercel hosting)
```

## Notes / TODO

- No logo file yet — the wordmark and favicon are text placeholders. Drop a real
  logo into an `assets/` folder and swap the `.wordmark` markup when ready.
- Social links are empty in the config; add real Instagram/TikTok URLs to show
  those buttons.
- Footer shop hours are display-only placeholders (Tue–Sat 10–7) — the Google
  booking page is the real source of availability. Adjust in `site.config.js`.
