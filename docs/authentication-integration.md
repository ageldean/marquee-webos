# Authentication integration

## Status

Native Marquee authentication is not part of the current application
architecture. Watch Live uses Marquee's hosted web experience, and Marquee's
own page remains responsible for credential entry, authentication, session
storage, authorization, and playback.

## What was investigated

The public Marquee web application was inspected only for high-level behavior.
It appears to use Marquee's normal hosted authentication flow with third-party
TVE/DTC services and runtime configuration owned by the web application.

No credentials, tokens, cookies, captured headers, copied request payloads, HAR
values, or private runtime configuration values should be committed to this
repository.

## Decision

Do not implement Marquee authentication by copying values from the public web
application bundle or by guessing private provider contracts.

## Reason

The app must integrate through Marquee's normal supported authentication flow.
A safe implementation needs a documented handoff that a webOS app is allowed to
use, such as:

- a supported OAuth or device authorization flow,
- a public client identifier if required,
- an allowed redirect or callback mechanism,
- documented token response shape,
- documented refresh and logout behavior,
- any webOS-specific requirements for launching or returning from sign-in.

Without that contract, a successful authentication implementation would risk
depending on private implementation details, embedded runtime credentials, or
captured web traffic.

## Required before native implementation can resume

Before this issue can be completed, identify one of the following:

1. official Marquee authentication documentation for supported app clients, or
2. written confirmation of the supported TV/device authentication flow and its
   public configuration values.

Any implementation must continue to avoid:

- collecting or storing user passwords directly,
- hard-coding secrets, credentials, tokens, cookies, or captured HAR values,
- bypassing authentication, subscriptions, DRM, or access controls,
- scraping private implementation details from the web app.

## Current implementation

The native app does not maintain an `AuthService`, native Login screen,
token model, cookie model, or auth session store. Users authenticate through
Marquee's hosted Watch Live page.

If a supported native contract becomes available, reintroduce native
authentication as a separate feature with a fresh architecture decision and TV
validation plan.
