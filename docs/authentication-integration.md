# Authentication integration

## Status

Marquee authentication is under investigation. Implementation should continue
only through an official or clearly supported application authentication
contract that is safe to use from an LG webOS application.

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

## Required before implementation can complete

Before this issue can be completed, identify one of the following:

1. official Marquee authentication documentation for supported app clients, or
2. written confirmation of the supported TV/device authentication flow and its
   public configuration values.

Any implementation must continue to avoid:

- collecting or storing user passwords directly,
- hard-coding secrets, credentials, tokens, cookies, or captured HAR values,
- bypassing authentication, subscriptions, DRM, or access controls,
- scraping private implementation details from the web app.

## Intended implementation once the supported flow is confirmed

When a supported contract is available:

1. implement the provider behind `AuthService`,
2. initiate sign-in from the Login page,
3. return a typed `AuthSession` on success,
4. persist the session through `AuthSessionStorage`,
5. return structured user-friendly errors on failure,
6. clear the session on logout,
7. manually verify the flow on an LG webOS TV.
