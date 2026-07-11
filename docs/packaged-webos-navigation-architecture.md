# Packaged webOS navigation architecture

## Decision

Use embedded iframe navigation as the production architecture for launching
Watch Marquee from the packaged LG webOS application.

Do not use top-level navigation as the primary production approach. Keep the
external LG Browser launch as a fallback only if iframe behavior regresses or
Marquee blocks iframe embedding in the future.

## Context

The project tested the unmodified Watch Marquee web application in three ways:

1. external LG Browser launch,
2. packaged app iframe embedding,
3. packaged app top-level webview navigation.

The goal was to preserve Marquee's normal authentication, session storage,
authorization, and playback behavior without inspecting or reusing credentials,
tokens, cookies, headers, private configuration, captured requests, or playback
URLs.

## Findings

### External LG Browser

The external LG Browser can load Watch Marquee, authenticate, stream, preserve
the session across browser and TV restart, and play video successfully.

This remains a safe fallback because Marquee's own site owns the entire
experience. It is less native because the user leaves the packaged app.

### Iframe inside the packaged app

Iframe embedding worked during manual LG TV testing:

- the native React shell remained alive,
- Watch Marquee rendered inside the packaged app,
- login succeeded through Marquee's own page,
- streaming worked,
- fullscreen playback worked,
- session state persisted according to Marquee's own page behavior,
- the native shell could be recovered.

When Watch Marquee entered fullscreen, the native banner was hidden. Pressing
Back revealed the native banner again when enough Marquee iframe history had
been unwound.

Normal Back behavior depends on Marquee's internal iframe history:

- if little or no Marquee history exists, Back can reveal the native shell,
- if the user navigated within Marquee, Back first walks Marquee's internal
  history,
- multiple Back presses may be required before the native shell is visible.

Long-press Back is not a viable escape gesture. On the tested LG TV, holding
Back exited the app completely instead of reliably returning to the native
React shell.

### Top-level packaged-app navigation

Top-level navigation worked for Watch Marquee itself during manual LG TV
testing:

- login succeeded,
- streaming worked,
- fullscreen playback worked,
- Back behaved similarly to iframe mode by walking Marquee's internal history,
- when no Marquee history remained, Back returned to the native React shell.

However, top-level navigation is not the preferred production architecture
because it takes over the packaged app webview. After entering Watch Marquee,
closing and reopening the app restored Watch Marquee rather than the native
React home screen.

That behavior makes app-shell recovery ambiguous and creates a weaker native
application boundary.

## Rationale

Iframe embedding is the best production option because it is the only tested
approach that preserves both:

1. Marquee's own supported web experience for authentication and playback, and
2. the native React shell as an active parent context.

Top-level navigation gives Marquee full control of the app webview and makes it
harder to guarantee a predictable return to the native app shell.

External browser launch is reliable but less integrated.

## Production requirements

The production iframe implementation should include:

- a native Watch Live page that embeds `https://watchmarquee.com/watchnow`,
- an always-available native escape affordance outside the iframe,
- clear instructions for using Back when Marquee history is deep,
- graceful handling if iframe embedding is blocked,
- a fallback path to the external LG Browser if iframe loading fails,
- no token, cookie, credential, header, private config, request, or playback URL
  inspection.

Because long-press Back exits the app, the product should not depend on it for
shell recovery.

## Recommended next milestone

Implement a production Watch Live iframe page with a native overlay or side
rail that provides a visible `Back to Home` action. Keep the implementation
small and reversible, and validate it on the LG TV before adding more playback
features.
