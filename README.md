# Marquee for LG webOS

A personal-use LG webOS application built with React, TypeScript, and Vite.
The native app provides a TV-friendly shell around the official Watch Marquee
web experience.

## Current architecture

- Native React Home, Watch Live, and Settings screens
- Remote-first focus navigation for LG TV controls
- Watch Marquee embedded in Watch Live with an iframe
- Marquee's own hosted page handles sign-in, account state, authorization,
  playback, DRM, streaming, and session persistence
- Native loading, delayed-load Retry, and LG Browser fallback recovery paths

The app does not implement native Marquee authentication, token storage,
playback URL handling, DRM handling, or API reverse engineering.

## Known limitations

- Leaving the embedded Watch Marquee experience may require two Back presses:
  first through Marquee's embedded history, then back to the native Home screen.
- The user currently selects Marquee's player fullscreen control manually.
- This release has been validated on the target LG TV and is not guaranteed to
  support every webOS model.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- LG webOS CLI when packaging or installing on a TV

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`. Navigation uses
URL hashes so routes work inside the packaged webOS application container.

## Available commands

```sh
npm run dev        # Start the development server with hot reload
npm run lint       # Run ESLint
npm run build      # Type-check and create a production build in dist/
npm run package    # Build and package dist/ without re-minifying it
npm run install:tv # Install the generated 1.0.1 package on the default TV
npm run preview    # Serve the production build locally
```

## Production build

```sh
npm run package
```

The deployable web assets are written to `dist/`, and the webOS package is
written to:

```text
artifacts/com.marquee.app.marquee_1.0.1_all.ipk
```

Vite owns JavaScript optimization. The webOS CLI packages the resulting files
with `--no-minify` so its legacy minifier does not reprocess Vite's bundled
JavaScript.

See [PROJECT.md](./PROJECT.md) for architecture notes and
[DEPLOYMENT.md](./DEPLOYMENT.md) for TV setup, packaging, installation, and
debugging instructions.
