import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layouts/AppShell'
import { HomePage } from './pages/HomePage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route
          path="watch-live"
          element={
            <PlaceholderPage
              title="Watch Live"
              description="Live playback will be available in a future update."
            />
          }
        />
        <Route
          path="login"
          element={
            <PlaceholderPage
              title="Login"
              description="Authentication has not been configured yet."
            />
          }
        />
        <Route
          path="settings"
          element={
            <PlaceholderPage
              title="Settings"
              description="Application preferences will appear here."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
