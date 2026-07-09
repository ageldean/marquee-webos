import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface FocusableButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode
  leadingIcon?: ReactNode
}

export function FocusableButton({
  children,
  className = '',
  leadingIcon,
  type = 'button',
  ...buttonProps
}: FocusableButtonProps) {
  const classes = ['focusable-button', className].filter(Boolean).join(' ')

  return (
    <button
      {...buttonProps}
      className={classes}
      data-focusable
      type={type}
    >
      {leadingIcon && (
        <span className="focusable-button__icon" aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      <span className="focusable-button__label">{children}</span>
      <span className="focusable-button__arrow" aria-hidden="true">
        →
      </span>
    </button>
  )
}
