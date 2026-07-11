import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useTvBackHandler } from '../hooks/useTvBackHandler'

export function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useTvBackHandler({
    enabled: !isHome,
    onBack: () => navigate('/', { replace: true }),
  })

  return (
    <main className="app-shell">
      <div className="app-shell__glow" aria-hidden="true" />
      <div className="app-shell__content">
        <Outlet />
      </div>
      <footer className="app-shell__footer" aria-label="Remote control help">
        <span>
          <kbd>↑↓</kbd> Navigate
        </span>
        <span>
          <kbd>OK</kbd> Select
        </span>
        {!isHome && (
          <span>
            <kbd>↩</kbd> Back
          </span>
        )}
      </footer>
    </main>
  )
}
