# Project architecture

## Principles

- Keep the application shell small and product features cohesive.
- Keep UI components free of transport and platform details.
- Put side effects behind hooks and services.
- Prefer local state until state genuinely needs to be shared.
- Add abstractions only when a concrete use case requires them.
- Treat TV focus, remote input, performance, and overscan as first-class webOS
  concerns.

## Runtime structure

`src/main.tsx` is the browser entry point. It installs React's `HashRouter`
around the application because a packaged webOS app has no server to handle
history fallback routes.

Vite uses a relative production base so bundled assets resolve when webOS
launches `index.html` from the installed package. Files in `public/`, including
`appinfo.json` and launcher icons, are copied unchanged to the root of `dist/`.
The webOS CLI packages `dist/` with `--no-minify` because Vite has already
bundled and optimized the application.

`src/App.tsx` owns the top-level route table. Shared page framing lives in
`layouts/AppShell.tsx`, while each route renders a component from `pages/`.
Unknown routes return to the home page.

## Source directories

```text
src/
├── api/          # Transport clients and endpoint modules (currently empty)
├── assets/       # Images, fonts, and other imported static assets
├── components/   # Reusable presentation and focus components
├── hooks/        # Reusable React hooks and UI-side orchestration
├── layouts/      # Shared route framing
├── pages/        # Route-level screens
├── services/     # Platform and domain integrations outside React
├── store/        # Shared client state, introduced only when needed
└── types/        # Shared TypeScript domain and integration types
```

The empty directories are committed with `.gitkeep` files to establish their
intended boundaries without inventing API, authentication, service, or state
code before requirements exist.

## Dependency direction

- Pages compose components and may use hooks.
- Components accept data and callbacks through props; they should not call API
  modules directly.
- Hooks may coordinate store, service, and API modules.
- API modules handle network transport only.
- Services isolate browser, webOS, persistence, and other side effects.
- Shared types contain no runtime behavior and may be imported by any layer.

Avoid importing pages from lower-level directories. If a feature grows beyond
a few closely related files, introduce a feature directory and keep its
private components, hooks, and types together.

## Routing

Use nested routes in `App.tsx` and keep common layout in `AppShell`. Paths must
remain compatible with hash navigation, for example:

```text
index.html#/settings
```

## State and data

No global state library, native Marquee API client, native authentication flow,
or native playback service is configured. Watch Live embeds Marquee's hosted
web experience, and Marquee's page owns sign-in, session persistence,
authorization, playback, DRM, and streaming. Add new native state or service
layers only when requirements make their ownership and lifecycle clear.

## Quality checks

Every change should pass:

```sh
npm run lint
npm run build
```

Keep TypeScript strict, avoid hidden side effects in presentation components,
and test behavior at the narrowest useful layer as testing infrastructure is
introduced.
