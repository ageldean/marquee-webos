import {
  useEffect,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'

interface FocusContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  direction?: 'both' | 'horizontal' | 'vertical'
  focusResetKey?: string | number
  focusOnMount?: boolean
  initialFocusIndex?: number
  wrap?: boolean
}

const PREVIOUS_KEYS = new Set(['ArrowUp', 'ArrowLeft'])
const NEXT_KEYS = new Set(['ArrowDown', 'ArrowRight'])
const VERTICAL_KEYS = new Set(['ArrowUp', 'ArrowDown'])
const HORIZONTAL_KEYS = new Set(['ArrowLeft', 'ArrowRight'])

export function FocusContainer({
  children,
  className = '',
  direction = 'vertical',
  focusOnMount = true,
  focusResetKey,
  initialFocusIndex = 0,
  onKeyDown,
  wrap = true,
  ...containerProps
}: FocusContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const getFocusableElements = () => {
    const container = containerRef.current

    if (!container) {
      return []
    }

    return Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-focusable]:not(:disabled):not([aria-disabled="true"])',
      ),
    )
  }

  useEffect(() => {
    if (!focusOnMount) {
      return
    }

    const frame = window.requestAnimationFrame(() => {
      getFocusableElements()[initialFocusIndex]?.focus()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [focusOnMount, focusResetKey, initialFocusIndex])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)

    if (event.defaultPrevented) {
      return
    }

    if (!isEnabledDirectionKey(event.key, direction)) {
      return
    }

    const focusDirection = PREVIOUS_KEYS.has(event.key)
      ? -1
      : NEXT_KEYS.has(event.key)
        ? 1
        : 0

    if (focusDirection === 0) {
      return
    }

    const focusableElements = getFocusableElements()

    if (focusableElements.length === 0) {
      return
    }

    const currentIndex = focusableElements.indexOf(
      document.activeElement as HTMLElement,
    )
    const startingIndex = currentIndex >= 0 ? currentIndex : initialFocusIndex
    let nextIndex = startingIndex + focusDirection

    if (wrap) {
      nextIndex =
        (nextIndex + focusableElements.length) % focusableElements.length
    } else {
      nextIndex = Math.min(
        Math.max(nextIndex, 0),
        focusableElements.length - 1,
      )
    }

    event.preventDefault()
    focusableElements[nextIndex]?.focus()
  }

  return (
    <div
      {...containerProps}
      className={className}
      onKeyDown={handleKeyDown}
      ref={containerRef}
    >
      {children}
    </div>
  )
}

function isEnabledDirectionKey(
  key: string,
  direction: FocusContainerProps['direction'],
): boolean {
  if (direction === 'both') {
    return PREVIOUS_KEYS.has(key) || NEXT_KEYS.has(key)
  }

  if (direction === 'horizontal') {
    return HORIZONTAL_KEYS.has(key)
  }

  return VERTICAL_KEYS.has(key)
}
