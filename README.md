# Shōyōkan Dōjō (松陽館道場)

Static traditional Shōtōkan-Ryū karate website built with semantic HTML, Vanilla CSS, and Vanilla JavaScript (zero frameworks, no build step required).

## Files

- `index.html` — Full page markup, SEO/Open Graph meta tags, interactive sections, and trial request drawer
- `styles.css` — Washi paper & sumi ink design system, responsive layouts, typography, and motion rules
- `app.js` — Live Kyoto JST clock, Four Pillars accordion, 7-form Kata Archive switcher, filterable schedule, Dōjō Kun toggle, mobile drawer, and trial form validation
- `assets/` — 6 bespoke documentary-style photographs in both `.webp` and `.jpg`
- `favicon.svg` — Vermilion *hanko* seal favicon
- `vercel.json` — Clean URLs, security headers, and immutable caching for `/assets/*`

## Run locally on your PC

Open `index.html` directly in a browser, or run a tiny local server for full module/asset behavior:

```bash
# Python 3
python -m http.server 8080

# or Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Deploy to Vercel

From inside this folder:

```bash
npx vercel --prod
```

*(Or drag-and-drop this folder onto the Vercel / Netlify dashboard.)*

## Note on placeholder content

The dōjō name (*Shōyōkan Dōjō*), instructors, Kyoto address, schedule, tuition, and contact details are sample editorial content. Replace them in `index.html` and `app.js` (`WEEKLY_SESSIONS` / `KATA_ARCHIVE`) with your real details.
