import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={['mx-auto w-full max-w-6xl', className].filter(Boolean).join(' ')}
      style={{
        paddingLeft: 'max(var(--page-gutter), var(--safe-left))',
        paddingRight: 'max(var(--page-gutter), var(--safe-right))',
      }}
    >
      {children}
    </div>
  )
}
