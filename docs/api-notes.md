# API integration notes

This document is a placeholder for future Marquee integration. API work must
use the existing authenticated web application flow and reproduce official
service behavior without bypassing authentication, authorization,
subscriptions, DRM, or other access controls.

## Authentication

Authentication is currently owned by Marquee's hosted Watch Live web
experience. The native app should not collect credentials, copy tokens, persist
cookies, or maintain a parallel authentication session.

If Marquee later provides a supported TV application authentication contract,
that work should be planned as a separate architecture decision before adding
new native auth services or storage.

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

Session lifecycle for Watch Live is currently handled by Marquee's hosted page
inside the embedded web experience. Native code should not inspect or manage
that session.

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
