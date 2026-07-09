# Marquee for LG webOS

A React, TypeScript, and Vite application foundation for LG webOS. This
iteration contains the project shell and navigation only; Marquee product
functionality is intentionally not implemented yet.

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
npm run lint      # Run ESLint
npm run preview   # Serve the production build locally
```

## Production build

```sh
npm run build
```

The deployable web assets are written to `dist/`. Packaging and device
deployment for LG webOS will be added when the app metadata and target-device
requirements are defined.

See [PROJECT.md](./PROJECT.md) for architecture and contribution guidance.
