# Daybook

A single-file HTML planner for your day, week and year. No build step, no
account, no server — open `index.html` in any browser and it just works.

## Features

- **Today** — top 3 priorities, a time-blocked schedule, water/sleep/move
  tracking, habits with streaks, and a free-form to-do list
- **Clear your head** — type whatever's on your mind, one line at a time;
  lines with a time (e.g. "dentist tue 4pm") become schedule events,
  everything else becomes a to-do
- **Week** — a time-blocked calendar grid with duration-sized, color-coded
  events (Personal, Work, Health, Social, Focus), side-by-side overlap
  handling, and the same natural-language quick-add
- **Year** — a word for the year, an 8-area life-wheel radar chart, goals
  with checkable steps, and a GitHub-style "year in days" activity heatmap
- **Settings** — 6 color themes, daily targets, and a habit editor

## Using it

Open `index.html` directly in a browser (double-click it, or drag it into
a browser window), or visit the hosted copy at
**https://greyssn.github.io/daybook/**. Everything you enter is saved to
that browser's `localStorage` — it stays on your device and isn't sent
anywhere.

To back up or move your data: open Settings → **Show backup code**, copy
the text, and paste it into **Load a backup code** on another device or
browser.

## Installing it as an app

When served over HTTPS (e.g. the GitHub Pages copy of this repo), Daybook
is an installable Progressive Web App: it has a web app manifest and a
service worker that caches the app shell for offline use, without ever
touching your saved planner data (that stays in `localStorage`, which the
service worker never reads or writes).

- **Desktop Chrome/Edge**: click the install icon (⊕) in the address bar,
  or Menu → "Install Daybook…"
- **Android (Chrome)**: Menu → "Add to Home screen" / "Install app"
- **iPhone/iPad (Safari)**: Share button → "Add to Home Screen" (Safari
  doesn't show an automatic install prompt, but this gives the same
  standalone, full-screen app icon)

Once installed it opens in its own window with no browser chrome, and
works offline — reopen it without a connection and it loads instantly
from the cached app shell, with your data exactly as you left it. An app
update (a new deploy of this repo) replaces the cached shell automatically
the next time you're online; it never touches your saved data, which lives
entirely outside the service worker's cache.

## Tech

Vanilla HTML/CSS/JavaScript, no dependencies, no build step. One main file,
plus a web app manifest, a service worker, and a handful of icons for PWA
installability.

## Credits

Icons are from [Lucide](https://lucide.dev) (ISC license).

## License

MIT — see [LICENSE](LICENSE).
