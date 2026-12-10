# Frugo — working notes

Brand storefront plus the research study behind it. Vite + React 18 SPA with
`react-router-dom` and hand-written CSS; no backend, no database, no secrets.

## Run

```sh
docker compose -f docker-compose.base44.yml up -d
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/   # expect 200
```

The `web` service runs `npm install` into a named volume (`/app/node_modules`)
and then the Vite dev server on `0.0.0.0:3000`, with the repo bind-mounted at
`/app`, so edits hot-reload. Restart the service after changing `package.json`
or `vite.config.js`.

## Things that are not obvious

- **Host allowlist.** The preview proxy forwards the sandbox host as the `Host`
  header. `vite.config.js` appends `.${BASE44_SANDBOX_HOST_DOMAIN}` when that
  variable exists, and Compose passes `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`
  through for Vite ≥ 6.1. Without either, the dev server answers "Blocked
  request".
- **Research copy is sourced.** Every percentage on `/research` comes from
  `src/data/research.js`, transcribed from Fiona Garcia Cidon's 50-response
  questionnaire on Irish Country Markets. Do not invent or round figures; the
  page states the sample's limits on purpose.
- **Artwork is SVG, not photography.** `BottleArt.jsx` and `FruitOrb.jsx` draw
  the bottles and fruit so the site has no raster dependency. Image generation
  was unavailable (integration limit) when the site was built; if real
  photography is added later, replace these components rather than layering
  images over them.
- **Accent tint.** `SiteHeader` writes `--accent` / `--wash` onto
  `document.documentElement` while a flavour dot is hovered or focused, and
  removes them on leave. Flavour cards and the PDP set the same two variables
  locally, so page-level tints do not leak.
- **Bag is client-side only.** `src/cart/CartContext.jsx` keeps lines in
  `localStorage` under `frugo.bag.v1`; checkout is a reservation flow (no
  payment provider) that says payment happens at the market.

## Routes

`/` · `/flavors/:slug` (four flavours in `src/data/flavors.js`) · `/research`.
Prices are placeholders to be replaced with real ones.

## Check a change

1. `curl http://localhost:3000/` answers 200.
2. Load `/`, `/flavors/electric-tangerine` and `/research`; the SPA must render
   each route (no 404 view) with no console errors.
3. Bag: add a bottle, step through collection, confirm the reservation appears,
   then clear `frugo.bag.v1` from `localStorage`.
4. `docker compose -f docker-compose.base44.yml exec -T web npm run build`
   should finish without errors (remove the generated `dist/` afterwards).
