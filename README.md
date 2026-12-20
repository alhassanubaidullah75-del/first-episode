# First Episode

An anime matchmaker for people who have never watched anime, or never got into it. Visitors answer seven quick questions about their tastes, personality, available time and tolerance for dark themes, then get:

- ranked picks from 39 beginner-friendly films and series, each with reasons and similar Western titles
- a three-step starter path (a film, a short series, a full season)
- a tip for whatever has kept them away from anime
- a watchlist where "Loved it" / "Not for me" ratings re-rank their matches (saved in the browser with localStorage)
- "Where to watch" links on every title: JustWatch (all legal services in the visitor's country), Crunchyroll, Netflix and Apple TV (buy or rent)
- a field guide: subs vs dubs, filler, visual shorthand, honorifics, genre labels, studios, where to watch

It is a static site: plain HTML, CSS and JavaScript with no build step and no dependencies. Fonts load from Google Fonts.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app (markup, styles, catalogue data and script) |
| `404.html` | Custom not-found page, used automatically by Vercel |
| `favicon.svg` | Site icon |
| `manifest.webmanifest` | App name, icons and colours, so browsers offer to install it |
| `sw.js` | Service worker: lets the installed app open offline |
| `icons/` | App icons for Android, iPhone and desktop |
| `vercel.json` | Clean URLs and security headers (including a Content Security Policy) |
| `package.json` | Optional helper scripts for local preview and deploying |

## Run locally

```bash
npm run dev        # serves on http://localhost:3000
```

Or open `index.html` directly in a browser.

## Deploy to Vercel

**Option A: from GitHub (recommended, redeploys on every push)**

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Leave the settings as detected: Framework Preset **Other**, no build command, output directory = the project root.
4. Click **Deploy**.

**Option B: from your computer with the Vercel CLI**

```bash
npm run deploy     # same as: npx vercel --prod
```

The first run asks you to log in and link the project.

## Installing it as an app

First Episode is a Progressive Web App (PWA). Once it is deployed on an HTTPS address (Vercel does this for you), visitors can install it from the browser, with no app store needed:

- **Android (Chrome):** tap the **Install app** button in the top bar, or menu (three dots) → **Install app** / **Add to Home screen**.
- **iPhone / iPad (Safari):** tap **Share** → **Add to Home Screen**. The **Install app** button shows these steps.
- **Windows, Mac, Linux, ChromeOS (Chrome or Edge):** click the install icon at the right end of the address bar, or menu → **Install First Episode**.

The installed app gets its own icon, opens full screen without browser bars, and works offline. A watchlist is stored per device and per browser.

**Updating:** when you change `index.html`, the installed app picks it up the next time it opens online. When you change any other cached file (icons, manifest), also bump `VERSION` in `sw.js`.

**App stores (optional):** to list it on Google Play or the Microsoft Store, paste your Vercel URL into [PWABuilder](https://www.pwabuilder.com), which packages a PWA for each store. Apple's App Store generally needs a native wrapper and an Apple Developer account.

## Editing the catalogue

Titles live in the `A` array in the script at the bottom of `index.html`. Each entry is:

```js
['id', 'Title', year, 'Format text', length, intensity, 'traits', 'Why it suits', 'If you liked', 'Content note']
```

- `length`: 1 film, 2 up to 13 episodes, 3 one season (about 14–28), 4 long
- `intensity`: 1 gentle, 2 some violence or dark themes, 3 mature
- `traits`: letter + weight 1–3, e.g. `w3h2c1`. Letters: a action, m mystery, h heart, l comedy, c cozy, w wonder, f sci-fi, r romance, g dark, d underdog/craft

Episode counts, streaming availability and content notes are a general guide and vary by region; check them before you change them.

## If you tighten the security headers

The page uses inline `<script>` and `<style>` blocks, so the CSP allows `'unsafe-inline'`. To remove that, move them into `app.js` and `styles.css` and drop `'unsafe-inline'` from `vercel.json`.
