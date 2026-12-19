import type { MouseEvent, ReactNode } from 'react'

type HeaderNavControlProps = {
  href?: string
  onClick?: () => void
  className?: string
  role?: string
  children: ReactNode
}

export function HeaderNavControl({
  href,
  onClick,
  className,
  role,
  children,
}: HeaderNavControlProps) {
  if (href) {
    return (
      <a
        href={href}
        role={role}
        className={className}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (!onClick) return
          event.preventDefault()
          onClick()
        }}
      >
        {children}
      </a>
    )
  }

  if (onClick) {
    return (
      <button type="button" role={role} onClick={onClick} className={className}>
        {children}
      </button>
    )
  }

  return <span className={className}>{children}</span>
}
