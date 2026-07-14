# Release notes

## v1.0.0

Initial stable personal-use release candidate for LG webOS.

### Included

- Native React shell for LG webOS with Home, Watch Live, and Settings screens.
- Embedded Watch Marquee experience in Watch Live.
- Marquee-managed sign-in, authorization, session storage, playback, DRM, and
  streaming through the official hosted web experience.
- Native loading state and delayed-load Retry behavior around the embedded page.
- LG Browser fallback for Watch Marquee.
- Remote-first focus navigation for native controls.
- TV-readable Settings screen with app version, architecture boundary, and
  troubleshooting guidance.
- v1 visual polish for native screens and focus states.
- webOS packaging through Vite and `ares-package --no-minify`.

### Known limitations

- Leaving the embedded Watch Marquee experience may require two Back presses.
- The Marquee player fullscreen control is selected manually by the user.
- This release has been validated on the target LG TV and is not certified for
  every webOS model.

### Not included

- Native Marquee authentication, token storage, or account management.
- Native playback, DRM, or playback URL handling.
- Automatic player fullscreen.
- LG Content Store publishing.
