# American Dream · Interactive Sales Deck

A Digideck-style interactive presentation built as a true slide deck — not a scrolling website.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:5173>

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or push to GitHub and import at <https://vercel.com/new>. Defaults:
- Build command: `npm run build`
- Output directory: `dist`

## Stack

- **React 18** + **Vite** (fast HMR, small bundle)
- **Framer Motion** for direction-aware slide transitions
- **Lucide React** for the navigation iconography
- **Plain CSS** with design tokens in `src/index.css` — no Tailwind

## Experience

1. **Intro Gate** — cinematic ken-burns slideshow, skip button, sound toggle, auto-advances at ~6s
2. **Enter Screen** — wordmark + gold Enter CTA, social links, slow-pan bg
3. **Main Deck** — 16 slides across 10 sections, controlled by:
   - left sidebar nav (collapsible — top-edge chevron)
   - bottom-right prev/next arrows
   - bottom-center slide counter
   - keyboard: `←` / `→` (or `PageUp` / `PageDown`), `S` to toggle sidebar

## File structure

```
src/
  components/
    IntroGate.jsx
    EnterScreen.jsx
    Sidebar.jsx
    SlideControls.jsx
  slides/
    CounterNumber.jsx
    Slide01Overview.jsx ... Slide16Contact.jsx
  App.jsx
  icons.jsx
  index.css
  main.jsx
index.html
package.json
vite.config.js
vercel.json
```

## Design tokens

```css
--bg:     #0a0a0a
--accent: #c9a84c
--text:   #f5f5f5
--muted:  #888888
```

Type pairing: **Cormorant Garamond** (display, italic for emphasis) + **Inter** (body) + **JetBrains Mono** (metadata).

## Notes

- Photography is Unsplash placeholders for the prototype. Replace with real property assets in `src/components/IntroGate.jsx` and the relevant slide files before pitching.
- The leasing slide (`Slide15Leasing.jsx`) uses in-slide tabs that switch without changing slides — same pattern in the original spec.
- The location map is hand-drawn SVG rather than a real map embed — swap to Mapbox/Google if you want true geo data.
