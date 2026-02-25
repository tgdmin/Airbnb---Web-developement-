# Airbnb Web Development (Under Development)

This is an early-stage React + Vite project intended to evolve into an Airbnb-inspired web UI. The codebase already includes some Airbnb-like components and sample listing data, but the main app still renders the default Vite starter screen and does not wire those pieces together yet.

## What Exists Now
- Vite + React app scaffold.
- Default `src/App.jsx` starter component (counter + Vite/React logos).
- Basic project wiring and scripts in `package.json` (`dev`, `build`, `lint`, `preview`).
- Reusable UI components in `components/`:
  - `Header.jsx`: static top navigation with a Login/Register toggle button.
  - `Content.jsx`: a listing card (image, title, description, price per night).
  - `Login.jsx`: login form (currently logs form values to console).
  - `Register.jsx`: registration form (currently logs form values to console).
- Sample listing data in `data.js` with image paths, titles, descriptions, and prices.
- Image assets in `asset/images/` used by the sample data.

## In Development / Planned
- Replace the starter UI with an Airbnb-style layout and components.
- Wire `components/` into `src/App.jsx` to render header, listings, and auth views.
- Build a listings grid using `data.js` and the `Content` card component.
- Add real page structure (hero/search, listings, footer).
- Define shared styling and component organization as features grow.

## Status
- Under development. Content and structure will change as features land.
