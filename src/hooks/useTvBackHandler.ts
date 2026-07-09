import { useEffect } from 'react'

interface TvBackHandlerOptions {
  enabled?: boolean
  onBack: () => void
}

const WEB_OS_BACK_KEY_CODE = 461
const BACK_KEYS = new Set(['BrowserBack', 'Escape', 'GoBack'])

export function useTvBackHandler({
  enabled = true,
  onBack,
}: TvBackHandlerOptions) {
  useEffect(() => {
    if (!enabled) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const isBackKey =
        BACK_KEYS.has(event.key) || event.keyCode === WEB_OS_BACK_KEY_CODE

      if (!isBackKey) {
        return
      }

      event.preventDefault()
      onBack()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enabled, onBack])
}
