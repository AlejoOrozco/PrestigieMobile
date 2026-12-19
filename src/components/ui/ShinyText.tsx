import type { CSSProperties } from 'react'
import './ShinyText.css'

interface ShinyTextProps {
  text: string
  disabled?: boolean
  speed?: number
  className?: string
  color?: string
  shineColor?: string
  spread?: number
  yoyo?: boolean
  pauseOnHover?: boolean
  direction?: 'left' | 'right'
  delay?: number
}

export default function ShinyText({
  text,
  disabled = false,
  speed = 2,
  className = '',
  color = '#b5b5b5',
  shineColor = '#ffffff',
  spread = 120,
  yoyo = false,
  pauseOnHover = false,
  direction = 'left',
  delay = 0,
}: ShinyTextProps) {
  const style = {
    '--shiny-color': color,
    '--shiny-shine': shineColor,
    '--shiny-spread': `${spread}deg`,
    '--shiny-duration': `${speed + delay}s`,
    '--shiny-sweep': `${(speed / (speed + delay)) * 100}%`,
  } as CSSProperties

  return (
    <span
      className={[
        'shiny-text',
        disabled ? 'shiny-text--disabled' : '',
        yoyo ? 'shiny-text--yoyo' : '',
        pauseOnHover ? 'shiny-text--pause-hover' : '',
        direction === 'right' ? 'shiny-text--right' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    >
      {text}
    </span>
  )
}
