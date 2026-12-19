import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './BlurText.css'

type BlurTextAs = 'p' | 'span'

type BlurTextProps = {
  as?: BlurTextAs
  text?: string
  delay?: number
  className?: string
  animateBy?: 'words' | 'letters'
  direction?: 'top' | 'bottom'
  threshold?: number
  rootMargin?: string
  onAnimationComplete?: () => void
  style?: CSSProperties
}

export default function BlurText({
  as = 'p',
  text = '',
  delay = 80,
  className = '',
  animateBy = 'words',
  direction = 'top',
  threshold = 0.1,
  rootMargin = '0px',
  onAnimationComplete,
  style: styleProp,
}: BlurTextProps) {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('')
  const [inView, setInView] = useState(false)
  const pRef = useRef<HTMLParagraphElement>(null)
  const spanRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = as === 'span' ? spanRef.current : pRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [as, threshold, rootMargin])

  const style: CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    ...styleProp,
  }

  const content = elements.map((segment, index) => (
    <span
      key={`${segment}-${index}`}
      className={[
        'blur-text-item',
        inView ? 'blur-text-item--in' : '',
        direction === 'bottom' ? 'blur-text-item--from-bottom' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ animationDelay: `${(index * delay) / 1000}s` }}
      onAnimationEnd={
        index === elements.length - 1 ? onAnimationComplete : undefined
      }
    >
      {segment === ' ' ? '\u00A0' : segment}
      {animateBy === 'words' && index < elements.length - 1 && '\u00A0'}
    </span>
  ))

  if (as === 'span') {
    return (
      <span ref={spanRef} className={className} style={style}>
        {content}
      </span>
    )
  }

  return (
    <p ref={pRef} className={className} style={style}>
      {content}
    </p>
  )
}
