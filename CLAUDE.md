# portfolio

Single-page portfolio (loiskauffungen.com): a scroll-driven, ASCII-rendered Three.js
experience built with SvelteKit 2 / Svelte 5 (runes), TypeScript (strict) and SCSS.

## Commands

- `npm run dev` — dev server on http://localhost:5173
- `npm run build` — production build into `./build` (adapter-node, self-contained)
- `npm start` — serve the build (`node build/index.js`, `PORT` env)
- `npm test` — Vitest unit tests
- `npm run check` — svelte-check (TypeScript)
- `npm run lint` — Prettier check + ESLint (CI fails on either)

Run `npm run lint`, `npm run check`, and `npm test` before considering any change done.

## Visual changes: intentional only

Design changes are welcome when asked for — this site will keep evolving.
The rule is that the look must never change as a _side effect_:

- After refactors or non-visual work, run the `/visual-check` skill and compare
  against the pre-change git ref to confirm nothing shifted.
- For intentional design work, use `/visual-check` to capture before/after
  screenshots as evidence, and confirm states you didn't touch are unaffected.
- Pixel diffs never match: the rock geometry is randomized per load and the
  scene/shader animate with time. Compare layout, typography, and positions.

## Architecture

- `src/routes/+page.svelte` — the single page; composes all components
- `src/lib/components/` — Svelte components (nav, content grid, modal, header, bio)
- `src/lib/three/` — imperative TS Three.js engine: scene, geometries, galleries,
  shader background (GLSL in `shaders/`, imported with `?raw`), scroll animation
- `src/lib/data/projects.ts` — typed project data, baked in at build time
- `src/lib/styles/` — `_tokens.scss` (CSS custom properties) + `global.scss`
  (reset, shared classes for runtime-created elements, keyframes)
- `src/routes/health|version/+server.ts` — uptime endpoints; `[...path]/` gives
  404 for asset-like paths and redirects everything else to `/`
- CSP lives in `vite.config.ts` (kit `csp`); other security headers in
  `src/hooks.server.ts`

## Gotchas

- Scroll choreography (`src/lib/three/animation.ts`) assumes document height of
  exactly 300vh, provided by `#scroll-spacer` in `+page.svelte`. Zones switch at
  1x, 1.5x, and 2x viewport height. Changing page flow height breaks the camera.
- Styles were translated 1:1 from the old Tailwind/inline-style site (2026
  migration); the `!important`s in media queries come from there. Simplifying
  them is fine, but only with a `/visual-check` comparison to prove no shift.
- `three` is intentionally a devDependency: it is client-only and gets bundled,
  which keeps the server build dependency-free (Docker copies no node_modules).
- `/videos/island-road-trip.mp4` is referenced in the data but exists only on
  the production server, not in the repo. Locally that modal video 404s.
- Fonts are Adobe Typekit (`loos-wide`, `loos-extrawide`) loaded in `app.html`;
  offline, the page falls back to sans-serif and looks wrong. That is expected.
- `static/images/` holds unoptimized originals (rock.jpg is 28 MB; compression
  is a known open task). Do not add more unoptimized assets.
- Svelte runes mode is forced for all project files in `vite.config.ts`.
- Deploys: GitHub Actions builds a Docker image and ships it to a DigitalOcean
  droplet behind Caddy. Caddy owns HTML compression and request logging.
