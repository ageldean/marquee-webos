# Watch Marquee packaged webOS app test

## Purpose

Evaluate whether the unmodified Watch Marquee web application can run inside
the packaged LG webOS application rather than launching the external LG Browser
app.

Marquee's own page remained responsible for credential entry, authentication
requests, session storage, authorization, fullscreen playback, and streaming.

This investigation did not inspect, extract, copy, document, or reuse session
tokens, cookies, application credentials, private runtime configuration,
authorization headers, captured request payloads, or playback URLs.

## Test environment

- Device: LG OLED65C5PUA
- webOS SDK version: 10.3.1
- Firmware version: 33.31.69
- webOS CLI target: `living-room-tv`
- Packaged app id: `com.marquee.app.marquee`
- Watch Marquee URL: `https://watchmarquee.com/watchnow`

## Temporary experiment

A temporary packaged-app route was created for testing only. The experiment
attempted to load Watch Marquee in an iframe and also exposed a top-level
navigation fallback using `window.location.assign()`.

The temporary experiment code was removed after testing. This repository keeps
only the findings from the experiment.

## Results

Manual observation on the physical LG TV confirmed that Watch Marquee worked
inside the packaged webOS application:

- Login succeeded through Marquee's own page.
- Login redirects and credential entry were handled by Marquee's own page.
- Streaming succeeded through Marquee's own page.
- Fullscreen playback worked.
- Session state appeared to persist when reopening the packaged app, because
  the app reopened to the Watch Marquee experience still logged in.
- The remote Back button worked.
- No sensitive session, credential, authorization, or playback data was
  inspected or reused.

## Embedding mode

The experiment attempted iframe embedding first and provided top-level
navigation as a fallback.

The successful user-visible result was that Watch Marquee ran inside the
packaged webOS app. The test did not conclusively distinguish whether the final
working state was still the iframe path or whether top-level navigation had
taken over the packaged app webview.

The app-shell recovery behavior below suggests that top-level or preserved
webview navigation may be involved and should be investigated before choosing
the production approach.

## Remote-control behavior

Remote-control behavior was good enough for the tested flow:

- Back worked during the Watch Marquee experience.
- Fullscreen playback could be entered and used.

Magic Remote behavior was not separately characterized beyond the observed
successful login and playback flow.

## App-shell recovery behavior

The main unresolved behavior is returning from the Watch Marquee experience to
the native React app shell.

After Watch Marquee was opened inside the packaged app, reopening the app still
appeared to show the embedded Watch Marquee experience rather than the native
home screen. This suggests the webOS runtime may preserve the navigated webview
state for the packaged app.

This needs product design before implementation. Possible future approaches:

- keep Watch Marquee isolated in an iframe if iframe embedding is reliable,
- provide an explicit native escape/back-to-app mechanism if top-level
  navigation is used,
- reset the app to the local `index.html` route on launch,
- keep the external LG Browser launch as the fallback if reliable app-shell
  recovery cannot be achieved.

## Current conclusion

The unmodified Watch Marquee website can authenticate, stream, enter fullscreen,
and handle Back inside the packaged webOS application. However, app-shell
recovery after entering the Watch Marquee experience is unresolved and should be
treated as the primary blocker before choosing this approach for production.
