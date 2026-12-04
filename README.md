# Livrexpress

A bilingual (English and French) landing page for a fictional 2-hour parcel delivery service in Kampala. It is a portfolio demo: no deliveries are booked and nothing is sent.

Built with React 19, Vite 8, Tailwind CSS 3.4.17, GSAP 3 and Lucide icons.

## Run it

Needs Node 20.19+, 22.13+ or 23.5+.

```
npm ci --force
npm run dev
```

`--force` is required. The project uses the WebAssembly build of Vite's bundler (`@rolldown/binding-wasm32-wasi`), because Windows Smart App Control can block the native one, and npm's platform check rejects it otherwise. If you update Vite, set this package to the same version as `rolldown`.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Lints with Oxlint |

## Deploy

Deployed on Vercel from GitHub: every push to `main` redeploys. Settings live in `vercel.json` (install with `npm ci --force`, build with `npm run build`, publish `dist/`, long-term caching for `assets/`).

## Where things are

| Path | Contents |
|---|---|
| `src/content/en.js`, `src/content/fr.js` | All copy. Both files need the same keys. |
| `src/content/shared.js` | Brand name and image URLs |
| `src/components/` | One file per section |
| `src/lib/` | GSAP setup, language, scroll position and motion helpers |
| `tailwind.config.js` | Colours and fonts |

The hero image is also preloaded in `index.html`, so change it there as well as in `shared.js`.

Photos are from Unsplash and load from its servers; fonts load from Google Fonts.
