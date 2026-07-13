# Product roadmap

Milestones are intentionally small so each can be developed on a focused
feature branch and reviewed independently.

## Completed

### ✅ React project

React, strict TypeScript, Vite, routing, linting, and production builds are
configured.

Acceptance criteria:

- Local development starts successfully.
- TypeScript compilation and linting pass.
- Production assets build into `dist/`.

### ✅ webOS packaging

The Vite build is packaged as a webOS `.ipk` without re-minifying bundled
JavaScript.

Acceptance criteria:

- Required webOS metadata and icons are present in `dist/`.
- `npm run package` produces a valid `.ipk`.
- Relative production asset paths work in the packaged application.

### ✅ LG deployment

The packaged application has been installed and launched through Developer
Mode on a physical LG TV.

Acceptance criteria:

- The development TV can be registered with the webOS CLI.
- The package installs without errors.
- The application launches on the TV.

## Upcoming

### TV Shell

Harden the native-feeling application frame and route-level screen patterns for
future product workflows.

Acceptance criteria:

- Home, Watch Live, and Settings routes use consistent TV layouts.
- Initial focus is deterministic on every screen.
- Shell behavior is verified on an LG TV.

### Focus Navigation

Validate and extend reusable spatial focus behavior for more complex screens.

Acceptance criteria:

- Directional navigation is predictable across rows and columns.
- Focus is restored after route transitions and overlays.
- Automated tests cover movement, wrapping, activation, and Back behavior.

### Hosted Marquee authentication

Use Marquee's hosted Watch Live web experience for credential entry,
authentication, session storage, authorization, and playback.

Acceptance criteria:

- Watch Live loads Marquee's hosted authenticated web flow.
- No native credential, token, cookie, or session store is implemented.
- No authentication, DRM, subscription, or access control is bypassed.
- Remote Back behavior and known webOS iframe limitations are documented.

### Subscription APIs

Load the authenticated user's available subscription and channel information.

Acceptance criteria:

- API transport is isolated in `api/`.
- Responses are validated and mapped to domain types.
- Loading, empty, authorization, and error states are supported.

### Playback

Resolve authorized playback information and define the player state model.

Acceptance criteria:

- Playback preparation is isolated behind `PlaybackService`.
- Session and entitlement failures are surfaced safely.
- No DRM or access restrictions are bypassed.

### Native Player

Integrate playback with the supported LG webOS media capabilities.

Acceptance criteria:

- Play, pause, stop, and Back work with the remote.
- Loading, errors, and playback state are visible.
- Playback cleanup occurs on route exit and app lifecycle changes.

### Settings

Provide remote-friendly application information and Watch Marquee
troubleshooting.

Acceptance criteria:

- Application version is visible.
- The embedded Watch Marquee responsibility boundary is clear.
- The LG Browser fallback is reachable with the TV remote.
- Troubleshooting guidance covers common loading and playback problems.

### Polish

Harden accessibility, performance, resilience, and visual consistency.

Acceptance criteria:

- Focus, typography, overscan, and motion are reviewed on a physical TV.
- Key user flows handle offline and recoverable error states.
- Performance is acceptable on the oldest supported target TV.

### Version 1.0

Prepare the personal-use application for a stable release.

Acceptance criteria:

- All planned user flows pass end-to-end testing on an LG TV.
- Build, package, installation, and upgrade paths are documented and verified.
- No secrets or captured credentials exist in source control or artifacts.
