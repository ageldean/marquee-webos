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

### ✅ TV Shell

Native Home, Watch Live, and Settings screens use a consistent TV shell.

Acceptance criteria:

- Home, Watch Live, and Settings routes use consistent TV layouts.
- Initial focus is deterministic on every screen.
- Shell behavior is verified on an LG TV.

### ✅ Focus Navigation

Reusable focus behavior supports the current native TV screens.

Acceptance criteria:

- Directional navigation is predictable across rows and columns.
- Focus is restored after route transitions and overlays.
- Movement, wrapping, activation, and Back behavior have been manually verified
  on the target LG TV.

### ✅ Hosted Marquee authentication

Use Marquee's hosted Watch Live web experience for credential entry,
authentication, session storage, authorization, and playback.

Acceptance criteria:

- Watch Live loads Marquee's hosted authenticated web flow.
- No native credential, token, cookie, or session store is implemented.
- No authentication, DRM, subscription, or access control is bypassed.
- Remote Back behavior and known webOS iframe limitations are documented.

### ✅ Settings

Provide remote-friendly application information and Watch Marquee
troubleshooting.

Acceptance criteria:

- Application version is visible.
- The embedded Watch Marquee responsibility boundary is clear.
- The LG Browser fallback is reachable with the TV remote.
- Troubleshooting guidance covers common loading and playback problems.

### ✅ Polish

Harden accessibility, performance, resilience, and visual consistency.

Acceptance criteria:

- Focus, typography, overscan, and motion are reviewed on a physical TV.
- Key user flows handle offline and recoverable error states.
- Performance is acceptable on the oldest supported target TV.

### ✅ Version 1.0 release candidate

Prepare the personal-use application for a stable release.

Acceptance criteria:

- All planned user flows pass end-to-end testing on an LG TV.
- Build, package, installation, and upgrade paths are documented and verified.
- No secrets or captured credentials exist in source control or artifacts.

## Deferred / out of scope for v1

- Native Marquee authentication
- Native Marquee API integration
- Native playback or DRM handling
- Automatic Marquee player fullscreen
- Eliminating the known two-step Back behavior
- LG Content Store publishing
