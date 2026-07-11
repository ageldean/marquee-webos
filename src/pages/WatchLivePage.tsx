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
  const [frameState, setFrameState] =
    useState<WatchLiveFrameState>('loading')

  useEffect(() => {
    stallTimerRef.current = window.setTimeout(() => {
      setFrameState((currentState) =>
        currentState === 'loading' ? 'stalled' : currentState,
      )
    }, IFRAME_LOAD_STALL_MS)

    return () => window.clearTimeout(stallTimerRef.current)
  }, [])

  const handleFrameLoad = () => {
    window.clearTimeout(stallTimerRef.current)
    setFrameState('loaded')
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

        <FocusContainer className="watch-live-page__actions">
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
                  Keep using the remote. The native controls remain available
                  on the left.
                </p>
              </>
            ) : (
              <>
                <h2>Watch Marquee is taking longer than expected.</h2>
                <p>
                  The embedded page may still finish loading. If it does not,
                  open the supported LG Browser fallback.
                </p>
              </>
            )}
          </div>
        )}

        <iframe
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="watch-live-page__frame"
          onLoad={handleFrameLoad}
          referrerPolicy="strict-origin-when-cross-origin"
          src={getWatchMarqueeUrl()}
          title="Watch Marquee"
        />
      </div>
    </section>
  )
}
