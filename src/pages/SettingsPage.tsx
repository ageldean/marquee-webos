import { useNavigate } from 'react-router-dom'
import { FocusableButton } from '../components/FocusableButton'
import { FocusContainer } from '../components/FocusContainer'

const APP_VERSION = '0.1.0'

interface SettingPlaceholder {
  description: string
  title: string
}

const FUTURE_SETTINGS: SettingPlaceholder[] = [
  {
    title: 'Account',
    description: 'Sign-in and account details will appear here.',
  },
  {
    title: 'Playback',
    description: 'Playback preferences will be available in a future update.',
  },
]

export function SettingsPage() {
  const navigate = useNavigate()

  return (
    <section className="settings-page">
      <header className="settings-page__header">
        <p className="settings-page__eyebrow">Marquee</p>
        <h1>Settings</h1>
        <p>Application information and preferences.</p>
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

        <section
          className="settings-panel"
          aria-labelledby="preferences-heading"
        >
          <div className="settings-panel__heading">
            <h2 id="preferences-heading">Preferences</h2>
            <span className="settings-panel__status">Coming soon</span>
          </div>
          <div className="settings-placeholders">
            {FUTURE_SETTINGS.map((setting) => (
              <div className="settings-placeholder" key={setting.title}>
                <div>
                  <h3>{setting.title}</h3>
                  <p>{setting.description}</p>
                </div>
                <span aria-hidden="true">—</span>
              </div>
            ))}
          </div>
        </section>

        <FocusContainer
          aria-label="Settings actions"
          className="settings-page__actions"
        >
          <FocusableButton onClick={() => navigate('/')}>
            Back to home
          </FocusableButton>
        </FocusContainer>
      </div>
    </section>
  )
}
