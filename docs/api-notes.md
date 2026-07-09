# API integration notes

This document is a placeholder for future Marquee integration. API work must
use the existing authenticated web application flow and reproduce official
service behavior without bypassing authentication, authorization,
subscriptions, DRM, or other access controls.

## Authentication

Authentication will be coordinated by `AuthService`, with transport details
isolated in `api/`. The UI should work with typed session states rather than
raw credentials or transport responses.

Implementation details must be derived from the authenticated Marquee web
application and its supported behavior. Authentication failures, expiration,
sign-out, and reauthentication must be treated as normal application states.

## Subscriptions

Subscription APIs will provide the channels or content available to the
authenticated user. API responses should be validated and mapped to stable
domain types before reaching pages or components.

The application must honor the access associated with the user's account. It
must not infer, manufacture, or bypass entitlements.

## Playback

Playback integration will request authorized playback information and pass a
normalized result to `PlaybackService`. Platform playback concerns should
remain separate from endpoint transport.

Any DRM, authorization, geographic, subscription, or session restrictions must
be preserved.

## Session management

Session lifecycle includes restoration, expiration, refresh where officially
supported, and explicit sign-out. Persistent values should be owned by
`StorageService`, stored only when necessary, and cleared safely when invalid.

## Sensitive data policy

Never commit or document:

- Secrets or API keys
- Passwords or tokens
- Cookies or captured credentials
- Copied request headers
- Captured request payloads containing private data
- Sensitive details from HAR files, logs, or other development artifacts

Development notes should record only the minimum high-level behavior necessary
to implement and test the supported integration.
