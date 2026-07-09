import { useNavigate } from 'react-router-dom'
import { FocusableButton } from '../components/FocusableButton'
import { FocusContainer } from '../components/FocusContainer'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <section className="home-page">
      <header className="home-page__header">
        <p className="home-page__eyebrow">LG webOS</p>
        <h1>Marquee</h1>
        <p className="home-page__summary">Your live experience, made for TV.</p>
      </header>

      <FocusContainer
        aria-label="Main menu"
        className="home-menu"
        role="menu"
      >
        <FocusableButton
          leadingIcon={<span>▶</span>}
          onClick={() => navigate('/watch-live')}
          role="menuitem"
        >
          Watch Live
        </FocusableButton>
        <FocusableButton
          leadingIcon={<span>●</span>}
          onClick={() => navigate('/login')}
          role="menuitem"
        >
          Login
        </FocusableButton>
        <FocusableButton
          leadingIcon={<span>⚙</span>}
          onClick={() => navigate('/settings')}
          role="menuitem"
        >
          Settings
        </FocusableButton>
      </FocusContainer>
    </section>
  )
}
