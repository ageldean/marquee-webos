# Architecture decisions

This log records lightweight decisions that shape the project. Add a short
entry when a durable architectural or engineering choice is introduced.

## React, TypeScript, and Vite

**Decision:** Build the application with React, strict TypeScript, and Vite.

**Reason:** The stack provides typed component development, fast local
iteration, and a small production bundle workflow that can produce static
webOS assets.

**Consequences:** Application code follows React and TypeScript conventions,
must pass type checking, and must remain compatible with Vite's production
output.

## HashRouter for webOS compatibility

**Decision:** Use React Router's `HashRouter`.

**Reason:** A packaged webOS application launches local static files and does
not provide a server to resolve history fallback routes.

**Consequences:** Routes appear after `#` in the URL, and navigation must be
tested in both local development and the packaged application.

## LG webOS CLI deployment pipeline

**Decision:** Build with Vite, then package the completed `dist/` directory
using the LG webOS CLI without re-minifying Vite's JavaScript.

**Reason:** Vite already optimizes modern JavaScript, while a second
`ares-package` minification pass can reject or alter valid bundles.

**Consequences:** Required metadata and assets must be present at the root of
`dist/`, and packaging must continue to use the verified `--no-minify` flow.

## Remote-first TV UI

**Decision:** Design every interactive workflow for directional remote input,
Enter/OK, and Back.

**Reason:** The target environment is an LG TV where a mouse, touch screen, or
physical keyboard cannot be assumed.

**Consequences:** Screens require visible and deterministic focus, reusable
focus management, an initial focus target, and graceful Back behavior.

## Protect stable deployment configuration

**Decision:** Treat build, packaging, deployment, and webOS configuration as a
protected stable boundary.

**Reason:** The current pipeline is verified to build, package, install, and
launch successfully on a physical LG TV.

**Consequences:** These files and behaviors must not change unless a task
explicitly requires it; relevant changes require packaging and TV validation.

## Feature branches and pull requests

**Decision:** Develop focused work on short-lived branches and integrate it
through pull requests.

**Reason:** Review before merging keeps `main` stable and makes changes easier
to understand, test, and revert.

**Consequences:** Contributors do not commit feature work directly to `main`,
use Conventional Commits, and wait for human review before merging.

## Supported Marquee authentication flow

**Decision:** Integrate with Marquee using its normal authenticated web flow
and official service behavior.

**Reason:** The application is for legitimate personal use and must preserve
the service's security, entitlement, and content-protection boundaries.

**Consequences:** The implementation must not bypass authentication, DRM,
authorization, subscriptions, or other access controls. Secrets, tokens,
credentials, and sensitive captured request details must never be committed.
