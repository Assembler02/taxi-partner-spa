# Taxi Partner SPA

A single-page marketing and registration experience for a Polish fleet partnership aimed at taxi drivers and couriers. The app explains the flat **170 PLN weekly fee**, showcases services, lists regional offices, and collects driver applications through a guided wizard—all without full page reloads.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Build | Vite 7 |
| Routing | Client-side view state in `App.jsx` (no router dependency) |
| Styling | Global CSS with design tokens (dark navy theme) |
| Fonts | Google Fonts — Outfit (display), Source Sans 3 (body) |

## Project structure

```
src/
  App.jsx                 # Shell: ticker, navbar, view switching, footer
  main.jsx                # React entry
  index.css               # Theme tokens and layout
  components/
    Ticker.jsx            # Top fee / payout marquee
    Navbar.jsx            # Responsive nav + Become a Driver CTA
    Footer.jsx            # Site links and copyright
  views/
    Home.jsx              # Hero, benefits, partner strip
    Services.jsx          # Recruitment, taxi vs courier comparison
    Offices.jsx           # Overview, office cards, enquiry form
    BecomeDriver.jsx      # 3-step application wizard
  utils/
    validation.js         # Shared field checks and reference ID helper
public/
  favicon.svg
```

## Views

1. **Home** — Hero (“Keep What You Earn”), benefit cards, delivery partner strip.
2. **Services** — Recruitment banner, taxi vs courier requirement cards, legalization support.
3. **Offices & Contact** — Company overview, Warsaw / Kraków / Katowice office cards, validated enquiry form with confirmation state.
4. **Become a Driver** — Three-step wizard (role & city → personal details & vehicle → review & terms) with progress bar, per-step validation, and generated reference ID on submit.

Navigation uses `onNavigate(viewId)` with ids: `home`, `services`, `offices`, `apply`.

## Local setup

Requirements: Node.js 18+ (tested on Node 22).

```bash
npm install
npm run dev      # development server (default http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # serve dist/ locally
```

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| Background | `#06111d` | Page base |
| Cards | `#0d1f33` | Panels and sections |
| Accent | `#00a8e8` | CTAs, highlights |
| Text | `#f4f8fb` / slate greys | Headings and body |

## Development challenges and resolutions

**Preserving existing repo files** — The repo already contained `README.md`, `LICENSE`, and `.gitignore`. Vite was scaffolded manually (package.json, `index.html`, `src/`) instead of `npm create vite@latest .`, which would have overwritten those files.

**SPA without React Router** — For four views and no URL requirements, a single `useState('view')` in `App.jsx` keeps the bundle small and avoids router configuration. Trade-off: browser back/forward does not change views; acceptable for a marketing prototype.

**Shared validation** — Office enquiry and driver wizard both need email/phone checks. Extracting `src/utils/validation.js` avoids duplicate regex logic and keeps error messages consistent.

**Wizard state reset** — Leaving and re-entering **Become a Driver** mounts a fresh wizard via `key="apply-wizard"` on the view component so partial applications do not leak across visits.

**Responsive navigation** — The navbar collapses to a toggle under 860px with an absolutely positioned panel; `position: relative` on `.nav` / `.nav-inner` anchors the dropdown correctly.

**Forms without a backend** — Submit handlers validate on the client, then flip to a confirmation UI (enquiry thank-you or application reference ID from `makeApplicationRef()`). No network calls are required for the coursework demo.

## License

See [LICENSE](LICENSE) (GPL-2.0).