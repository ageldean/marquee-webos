import { useNavigate } from 'react-router-dom'
import { FocusableButton } from '../components/FocusableButton'
import { FocusContainer } from '../components/FocusContainer'
import { openWatchMarqueeInExternalBrowser } from '../services/WebOsBrowserService'

const APP_VERSION = '0.1.0'

const TROUBLESHOOTING_TIPS = [
  'If Watch Live does not load, try opening Watch Marquee in the LG Browser.',
  'If playback stalls, exit fullscreen, return to Watch Live, and start the stream again.',
  'If sign-in is required, complete it inside Watch Marquee rather than this native app.',
]

export function SettingsPage() {
  const navigate = useNavigate()

  return (
    <section className="settings-page">
      <header className="settings-page__header">
        <p className="settings-page__eyebrow">Marquee</p>
        <h1>Settings</h1>
        <p>Application details and Watch Marquee troubleshooting.</p>

        <FocusContainer
          aria-label="Settings actions"
          className="settings-page__actions"
          direction="vertical"
          initialFocusIndex={0}
          wrap={false}
        >
          <FocusableButton onClick={openWatchMarqueeInExternalBrowser}>
            Open Watch Marquee in LG Browser
          </FocusableButton>
          <FocusableButton onClick={() => navigate('/')}>
            Back to home
          </FocusableButton>
        </FocusContainer>
      </header>

      <div className="settings-page__content">
        <section className="settings-panel" aria-labelledby="about-heading">
          <div className="settings-panel__heading">
            <h2 id="about-heading">About</h2>
            <span className="settings-panel__status">Installed</span>
          </div>
          <dl className="settings-list">
            <div className="settings-list__row">
              <dt>Application</dt>
              <dd>Marquee for LG webOS</dd>
            </div>
            <div className="settings-list__row">
              <dt>Version</dt>
              <dd>{APP_VERSION}</dd>
            </div>
          </dl>
        </section>

        <section className="settings-panel" aria-labelledby="watch-heading">
          <div className="settings-panel__heading">
            <h2 id="watch-heading">Watch Marquee</h2>
            <span className="settings-panel__status">Embedded</span>
          </div>
          <p className="settings-panel__copy">
            Sign-in, account management, authorization, playback, DRM, and
            streaming are handled by the official Watch Marquee web experience.
            This app provides the native TV shell and embeds that experience in
            Watch Live.
          </p>
        </section>

        <section
          className="settings-panel"
          aria-labelledby="troubleshooting-heading"
        >
          <div className="settings-panel__heading">
            <h2 id="troubleshooting-heading">Troubleshooting</h2>
            <span className="settings-panel__status">TV help</span>
          </div>
          <ul className="settings-tips">
            {TROUBLESHOOTING_TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

      </div>
    </section>
  )
}
