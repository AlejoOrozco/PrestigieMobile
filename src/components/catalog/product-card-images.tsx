import { useEffect, useRef, useState } from 'react'

const IMAGE_ROTATE_MS = 3800

type ProductCardImagesProps = {
  name: string
  urls: string[]
  variant?: 'banner' | 'thumb'
}

export function ProductCardImages({
  name,
  urls,
  variant = 'banner',
}: ProductCardImagesProps) {
  const [idx, setIdx] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const isThumb = variant === 'thumb'

  useEffect(() => {
    const element = rootRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible || urls.length <= 1) return
    const timer = window.setInterval(() => {
      setIdx((current) => (current + 1) % urls.length)
    }, IMAGE_ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [isVisible, urls.length])

  return (
    <div ref={rootRef} className={isThumb ? 'relative h-full w-full' : 'relative w-full'}>
      {isThumb ? null : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 -bottom-2 z-[1] h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,168,130,0.2)_0%,rgba(201,168,130,0.08)_42%,transparent_75%)]"
        />
      )}
      <div
        className={
          isThumb
            ? 'relative z-[2] h-full min-h-[7.25rem] w-full overflow-hidden rounded-lg bg-white/[0.06]'
            : 'relative z-[2] aspect-[4/3] w-full max-h-[min(28vh,9.5rem)] overflow-hidden rounded-lg bg-white/[0.06] sm:max-h-[10.5rem] md:max-h-[11.5rem]'
        }
      >
        {urls.map((src, imageIndex) => (
          <img
            key={`${src}-${imageIndex}`}
            src={src}
            alt={imageIndex === idx ? name : ''}
            width={800}
            height={447}
            loading={imageIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={[
              'absolute inset-0 h-full w-full object-center transition-opacity duration-500',
              isThumb ? 'object-cover' : 'object-contain p-1 sm:p-1.5',
            ].join(' ')}
            style={{ opacity: imageIndex === idx ? 1 : 0 }}
          />
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.02)_40%,rgba(0,0,0,0.38)_100%)]"
        />
        <span className="sr-only">
          {name}: imagen {idx + 1} de {urls.length}
        </span>
      </div>
    </div>
  )
}
