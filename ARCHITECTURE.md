# Application architecture

## Overview

The application uses a layered architecture that keeps TV presentation,
business behavior, remote integrations, playback, and platform concerns
separate:

```text
React UI
   ↓
Pages
   ↓
Services
   ↓
API
   ↓
Playback
   ↓
LG webOS
```

Dependencies should move downward through these layers. Lower layers must not
import pages or presentation components. Cross-cutting platform behavior
should be exposed through typed services rather than accessed throughout the
component tree.

## Folder layout

```text
src/
├── api/          # Network clients and endpoint adapters
├── assets/       # Imported images, fonts, and static media
├── components/   # Reusable presentation and focus primitives
├── hooks/        # Reusable React-specific coordination
├── layouts/      # Shared framing for routed pages
├── pages/        # Route-level screens
├── services/     # Business logic and platform orchestration
├── store/        # Shared application state
├── types/        # Shared TypeScript contracts
└── utils/        # Small, pure, domain-neutral helpers
```

### `pages/`

Route-level screens. Pages compose layouts, components, hooks, and services.
They should not implement network transport or substantial business logic.

### `components/`

Reusable presentational building blocks, including TV focus primitives.
Components should receive data and callbacks through typed props and remain
independent of API details whenever practical.

### `layouts/`

Shared page framing such as the application shell, persistent navigation, and
remote-control guidance. Layouts render route content and coordinate global UI
behavior.

### `hooks/`

Reusable behavior coupled to React lifecycles, such as focus restoration,
Back-key handling, and subscriptions to application state. Hooks may delegate
to services but should not become a substitute for the service layer.

### `services/`

Business logic and orchestration. Services define stable, typed boundaries
between React and authentication, storage, settings, playback, or webOS
capabilities.

### `api/`

Networking, request construction, response parsing, and endpoint-specific
types. API modules should not manage React state or render user-facing errors.

### `store/`

State shared across distant parts of the application. Prefer component state
for local UI behavior, and add shared state only when ownership and lifecycle
are clear.

### `types/`

Shared domain types and integration contracts with no runtime side effects.
Types local to one module should remain beside that module.

### `utils/`

Small, pure, domain-neutral helpers. Business rules belong in services rather
than generic utility modules.

## Planned services

### `AuthService`

Coordinates Marquee's supported authentication flow, session lifecycle,
sign-in state, and sign-out. Credentials and tokens must never be exposed to
presentation components or logs.

### `PlaybackService`

Coordinates playback session preparation and provides a typed boundary between
Marquee playback data and the platform player.

### `StorageService`

Wraps persistent storage available on webOS. It owns serialization, schema
versioning, safe reads, and removal of sensitive session data.

### `SettingsService`

Owns application preferences, defaults, validation, and persistence through
`StorageService`.

## Navigation

The target product journey is:

```text
Home
  ↓
Login
  ↓
Watch Live
  ↓
Player
  ↓
Settings
```

React Router uses `HashRouter` because a packaged webOS application has no
server-side route fallback. Every page must define an initial focus target,
support directional remote navigation, and return gracefully with Back.
Authentication state may redirect users between Login and Watch Live once that
feature exists.

## Marquee integration

API integration must use Marquee's existing authenticated web flow and normal
service behavior. Implementations must respect authentication, authorization,
subscription access, DRM, and other access controls.

Research notes may describe observable behavior at a high level, but repository
documentation and source code must not contain secrets, tokens, captured
credentials, copied request headers, or sensitive implementation details from
HAR files or other development artifacts.
