# BitePlan

Local-first Hebrew (RTL) nutrition and meal planner. All data stays in your browser (localStorage).

## Run it locally

You need [Node.js](https://nodejs.org) 20.19 or newer (22 LTS recommended).

1. Unzip `biteplan.zip` and open a terminal in the `biteplan` folder.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
4. Open the address it prints (usually http://localhost:5173).

## Other commands

- `npm run build` builds a production version into `dist/`.
- `npm run preview` serves that build locally.
- `npm run lint` runs the linter.

## Install on your phone (PWA)

`npm run build` makes a `dist/` folder that works offline and can be added to the home screen.
All paths are relative, so `dist/` works at the root of any static host or in a subfolder.
It needs HTTPS (any normal host gives you that) for the offline part to work.

- Free hosting: drag the `dist` folder onto https://app.netlify.com/drop, or use Cloudflare Pages / GitHub Pages.
- iPhone (Safari): Share → "Add to Home Screen".
- Android (Chrome): menu ⋮ → "Install app" / "Add to Home screen".

The service worker (`pwa/sw.template.js`, built by `pwa/swPlugin.ts`) caches the app files only.
Your data stays in localStorage. Each build gets a new cache version; an online launch always
loads the newest version and old caches are deleted.
