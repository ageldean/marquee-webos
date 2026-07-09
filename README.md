# Marquee for LG webOS

A React, TypeScript, Vite, and webOS application foundation for LG TVs. This
iteration contains the project shell, navigation, and deployment configuration
only; Marquee product functionality is intentionally not implemented yet.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). Navigation
uses URL hashes so routes work inside the webOS application container without
server-side rewrite rules.

## Available commands

```sh
npm run dev       # Start the development server with hot reload
npm run build     # Type-check and create a production build in dist/
npm run package   # Build and package dist/ without re-minifying it
npm run install:tv # Install the package on the configured "tv" device
npm run lint      # Run ESLint
npm run preview   # Serve the production build locally
```

## Production build

```sh
npm run build
```

The deployable web assets are written to `dist/`. The production build includes
the webOS metadata and launcher icons required by the packaging tool. Vite owns
JavaScript optimization; the webOS CLI packages the resulting files without
attempting a second minification pass.

See [PROJECT.md](./PROJECT.md) for architecture and contribution guidance.
See [DEPLOYMENT.md](./DEPLOYMENT.md) for TV setup, packaging, installation, and
debugging instructions.
