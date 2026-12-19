import { useEffect, useRef, useState } from 'react'

const IMAGE_ROTATE_MS = 3800

type ProductCardImagesProps = {
  name: string
  urls: string[]
}

export function ProductCardImages({ name, urls }: ProductCardImagesProps) {
  const [idx, setIdx] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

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
    <div ref={rootRef} className="relative w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 -bottom-2 z-[1] h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,168,130,0.2)_0%,rgba(201,168,130,0.08)_42%,transparent_75%)]"
      />
      <div
        className="relative z-[2] aspect-[4/3] w-full max-h-[min(22vh,96px)] overflow-hidden rounded-lg bg-white/[0.06] sm:max-h-[120px]"
        style={{
          maskImage:
            'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)',
        }}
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
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
            style={{
              opacity: imageIndex === idx ? 1 : 0,
              maskImage:
                'radial-gradient(120% 95% at 50% 48%, black 58%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(120% 95% at 50% 48%, black 58%, transparent 100%)',
            }}
          />
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.04)_36%,rgba(0,0,0,0.62)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(140%_100%_at_50%_55%,transparent_45%,rgba(0,0,0,0.45)_100%)] ring-1 ring-inset ring-white/10"
          style={{
            maskImage:
              'radial-gradient(120% 90% at 50% 55%, transparent 56%, black 100%)',
            WebkitMaskImage:
              'radial-gradient(120% 90% at 50% 55%, transparent 56%, black 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-transparent"
        />
        <span className="sr-only">
          {name}: imagen {idx + 1} de {urls.length}
        </span>
      </div>
    </div>
  )
}
