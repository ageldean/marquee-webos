import {
  useEffect,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'

interface FocusContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  initialFocusIndex?: number
  wrap?: boolean
}

const PREVIOUS_KEYS = new Set(['ArrowUp', 'ArrowLeft'])
const NEXT_KEYS = new Set(['ArrowDown', 'ArrowRight'])

export function FocusContainer({
  children,
  className = '',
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
    const frame = window.requestAnimationFrame(() => {
      getFocusableElements()[initialFocusIndex]?.focus()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [initialFocusIndex])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)

    if (event.defaultPrevented) {
      return
    }

    const direction = PREVIOUS_KEYS.has(event.key)
      ? -1
      : NEXT_KEYS.has(event.key)
        ? 1
        : 0

    if (direction === 0) {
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
    let nextIndex = startingIndex + direction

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
