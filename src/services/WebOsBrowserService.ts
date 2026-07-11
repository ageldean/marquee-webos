const WATCH_MARQUEE_URL = 'https://watchmarquee.com/watchnow'
const WEB_OS_APPLICATION_MANAGER = 'luna://com.webos.applicationManager'
const WEB_OS_BROWSER_APP_ID = 'com.webos.app.browser'

interface WebOsServiceRequest {
  method: string
  onFailure?: () => void
  onSuccess?: () => void
  parameters?: Record<string, unknown>
}

interface WebOsService {
  request(uri: string, request: WebOsServiceRequest): void
}

interface WebOsRuntime {
  service: WebOsService
}

declare global {
  interface Window {
    webOS?: WebOsRuntime
  }
}

export function getWatchMarqueeUrl(): string {
  return WATCH_MARQUEE_URL
}

export function openWatchMarqueeInExternalBrowser(): void {
  if (window.webOS) {
    window.webOS.service.request(WEB_OS_APPLICATION_MANAGER, {
      method: 'launch',
      onFailure: openWithBrowserFallback,
      parameters: {
        id: WEB_OS_BROWSER_APP_ID,
        params: {
          target: WATCH_MARQUEE_URL,
        },
      },
    })

    return
  }

  openWithBrowserFallback()
}

function openWithBrowserFallback(): void {
  const openedWindow = window.open(WATCH_MARQUEE_URL, '_blank', 'noopener')

  if (!openedWindow) {
    window.location.assign(WATCH_MARQUEE_URL)
  }
}
