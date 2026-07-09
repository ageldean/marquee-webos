import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FocusableButton } from '../components/FocusableButton'
import { FocusContainer } from '../components/FocusContainer'

type LoginStatus = 'idle' | 'loading' | 'error'

const LOGIN_PREVIEW_DELAY_MS = 700

export function LoginPage() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<LoginStatus>('idle')
  const previewTimer = useRef<number | undefined>(undefined)
  const isLoading = status === 'loading'

  useEffect(() => {
    return () => {
      window.clearTimeout(previewTimer.current)
    }
  }, [])

  const handleSignIn = () => {
    if (isLoading) {
      return
    }

    setStatus('loading')
    previewTimer.current = window.setTimeout(() => {
      setStatus('error')
    }, LOGIN_PREVIEW_DELAY_MS)
  }

  return (
    <section className="login-page">
      <header className="login-page__header">
        <p className="login-page__eyebrow">Marquee</p>
        <h1>Welcome back</h1>
        <p>
          Sign in with your Marquee account to continue to your subscription.
        </p>
      </header>

      <div className="login-card">
        <div className="login-card__mark" aria-hidden="true">
          M
        </div>
        <div className="login-card__heading">
          <p>Marquee account</p>
          <h2>Ready when you are</h2>
          <p>
            Secure account connection will use Marquee&apos;s supported sign-in
            flow in the next milestone.
          </p>
        </div>

        <div className="login-card__status" aria-live="polite">
          {status === 'error' ? (
            <div className="login-message login-message--error" role="alert">
              <span aria-hidden="true">!</span>
              <p>
                Sign-in is not connected yet. No account request was sent.
              </p>
            </div>
          ) : (
            <div className="login-message">
              <span aria-hidden="true">✓</span>
              <p>No password or account details are stored by this screen.</p>
            </div>
          )}
        </div>

        <FocusContainer
          aria-label="Login actions"
          className="login-card__actions"
        >
          <FocusableButton
            aria-busy={isLoading}
            className="login-card__primary-action"
            leadingIcon={<span aria-hidden="true">→</span>}
            onClick={handleSignIn}
          >
            {isLoading ? 'Preparing sign-in…' : 'Sign In'}
          </FocusableButton>
          <FocusableButton onClick={() => navigate('/')}>
            Back to home
          </FocusableButton>
        </FocusContainer>
      </div>
    </section>
  )
}
