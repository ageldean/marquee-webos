# Watch Marquee webOS runtime test

## Purpose

Evaluate the unmodified Watch Marquee web application in the LG webOS runtime.
Marquee's own page must remain responsible for credential entry,
authentication requests, session storage, authorization, and playback.

This investigation must not inspect, extract, copy, document, or reuse session
tokens, cookies, application credentials, private runtime configuration, or
captured request payloads.

## Test environment

- Device: LG OLED65C5PUA
- webOS SDK version: 10.3.1
- Firmware version: 33.31.69
- webOS CLI target: `living-room-tv`
- URL launched: `https://watchmarquee.com/watchnow`

## Test performed

The built-in webOS browser was launched with the Watch Marquee web application
URL:

```sh
ares-launch com.webos.app.browser \
  -d living-room-tv \
  -p '{"target":"https://watchmarquee.com/watchnow"}'
```

The launch command succeeded and webOS reported that
`com.webos.app.browser` was launched.

Manual observation on the physical LG TV confirmed that the Watch Marquee page
visibly loaded.

## Authentication result

Manual observation on the physical LG TV confirmed that login succeeded through
Marquee's own page.

Credential entry must be performed directly in Marquee's own page on the TV.
The test must not use developer tools to inspect local storage, cookies,
authorization headers, tokens, or captured authentication requests.

No session tokens, cookies, authorization headers, credentials, or request
payloads were inspected, extracted, copied, documented, or reused.

## Playback result

Manual observation on the physical LG TV confirmed that streaming succeeded
through Marquee's own page.

## Session result

Manual observation on the physical LG TV confirmed that the authenticated
session survives page navigation according to Marquee's own behavior.

Manual observation on the physical LG TV confirmed that the authenticated
session also survived exiting the browser, turning the TV off, turning the TV
back on, and reopening the web browser.

## Browser compatibility observations

No browser compatibility failure was observed during initial page load.

The CLI session confirmed that the webOS browser launched, and manual
observation confirmed that the page loaded on the TV. Web Inspector could be
started for the browser app, but the local inspector metadata endpoint did not
respond to CLI polling during this investigation. It was not used to inspect
storage, cookies, credentials, tokens, or application requests.

## Required manual verification

Complete the following on the physical LG TV:

1. Record any browser compatibility failure, such as unsupported JavaScript,
   broken layout, remote-navigation failure, media playback failure, DRM
   failure, popup/redirect failure, or storage failure.

## Current conclusion

The unmodified Watch Marquee web application can be launched in the LG webOS
browser from the CLI, and the page visibly loads on the physical LG TV. Login
and streaming succeed through Marquee's own page. The authenticated session
survives page navigation, browser exit, TV power-off, TV power-on, and reopening
the web browser.
