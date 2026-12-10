# Slay web site (slay-web)

A Quasar Project

## Install the dependencies

```bash
yarn
# or
npm install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
quasar dev
```

### Lint the files

```bash
yarn lint
# or
npm run lint
```

### Format the files

```bash
yarn format
# or
npm run format
```

### Build the app for production

```bash
quasar build
```

### Build prerendered public pages

Set `VITE_SITE_ORIGIN` in `.env` or the build environment to your public HTTPS origin.

```bash
npx playwright install chromium
npm run build:static
```

The build writes one HTML file per public URL to `dist/spa` and generates `sitemap.xml`.
Serve `index.html` for `/` and map clean URLs to their matching `.html` files
(for example, `/ua/projects-manager` to `/ua/projects-manager.html`). Serve `spa.html`
for account routes and the legacy `/en` routes, and return HTTP 404 for unknown URLs.
Plan descriptions are prerendered. Current prices load from the API when the SPA starts.

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-js).
