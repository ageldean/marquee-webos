import { useEffect, useRef, useState } from 'react'
import { FocusableButton } from '../components/FocusableButton'
import { FocusContainer } from '../components/FocusContainer'
import {
  getWatchMarqueeUrl,
  openWatchMarqueeInExternalBrowser,
} from '../services/WebOsBrowserService'

type WatchLiveFrameState = 'loading' | 'loaded' | 'stalled'

const IFRAME_LOAD_STALL_MS = 12000

export function WatchLivePage() {
  const stallTimerRef = useRef<number | undefined>(undefined)
  const [frameLoadAttempt, setFrameLoadAttempt] = useState(0)
  const [frameState, setFrameState] =
    useState<WatchLiveFrameState>('loading')

  useEffect(() => {
    if (frameState !== 'loading') {
      return
    }

    stallTimerRef.current = window.setTimeout(() => {
      setFrameState((currentState) =>
        currentState === 'loading' ? 'stalled' : currentState,
      )
    }, IFRAME_LOAD_STALL_MS)

    return () => window.clearTimeout(stallTimerRef.current)
  }, [frameLoadAttempt, frameState])

  const handleFrameLoad = () => {
    window.clearTimeout(stallTimerRef.current)
    setFrameState('loaded')
  }

  const handleRetry = () => {
    window.clearTimeout(stallTimerRef.current)
    setFrameState('loading')
    setFrameLoadAttempt((currentAttempt) => currentAttempt + 1)
  }

  const showStatusOverlay = frameState !== 'loaded'

  return (
    <section className="watch-live-page">
      <aside className="watch-live-page__rail" aria-label="Watch Live controls">
        <div>
          <p className="watch-live-page__eyebrow">Watch Live</p>
          <h1>Marquee</h1>
          <p className="watch-live-page__summary">
            Marquee handles sign-in, authorization, and playback inside the
            embedded web experience.
          </p>
          <p className="watch-live-page__hint">
            Press Back to move through the embedded Marquee history. When
            Marquee returns control to the native shell, press Back again to
            return to the app home screen.
          </p>
        </div>

        <FocusContainer
          className="watch-live-page__actions"
          direction="vertical"
          focusResetKey={frameLoadAttempt}
          initialFocusIndex={0}
          wrap={false}
        >
          <FocusableButton onClick={openWatchMarqueeInExternalBrowser}>
            Open in LG Browser
          </FocusableButton>
        </FocusContainer>
      </aside>

      <div className="watch-live-page__stage">
        {showStatusOverlay && (
          <div className="watch-live-page__status" role="status">
            {frameState === 'loading' ? (
              <>
                <span className="watch-live-page__spinner" aria-hidden="true" />
                <h2>Loading Watch Marquee…</h2>
                <p>
                  Starting the official Watch Marquee experience. Sign-in and
                  playback will continue inside the embedded page.
                </p>
              </>
            ) : (
              <>
                <h2>Watch Marquee is still loading.</h2>
                <p>
                  This is not a confirmed failure. The embedded page may still
                  finish, or you can retry the load without changing your
                  Marquee account or session.
                </p>
                <FocusContainer
                  aria-label="Watch Live recovery actions"
                  className="watch-live-page__status-actions"
                  direction="vertical"
                  focusResetKey={`${frameState}-${frameLoadAttempt}`}
                  initialFocusIndex={0}
                  wrap={false}
                >
                  <FocusableButton onClick={handleRetry}>
                    Retry embedded Watch Live
                  </FocusableButton>
                  <FocusableButton onClick={openWatchMarqueeInExternalBrowser}>
                    Open in LG Browser
                  </FocusableButton>
                </FocusContainer>
              </>
            )}
          </div>
        )}

        <iframe
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="watch-live-page__frame"
          key={frameLoadAttempt}
          onLoad={handleFrameLoad}
          referrerPolicy="strict-origin-when-cross-origin"
          src={getWatchMarqueeUrl()}
          title="Watch Marquee"
        />
      </div>
    </section>
  )
}
