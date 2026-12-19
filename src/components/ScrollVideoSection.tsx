import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

import { BRAND_CHAMPAGNE, BRAND_CHAMPAGNE_SHINE } from '../constants/brandColors'
import type { ScrollVideoCopy } from '../constants/scrollVideoCopy'
import type { ScrollVideoPhase } from './scroll-video-phase'
import {
  AIRPODS_CLIP_1,
  AIRPODS_CLIP_2,
  IPHONE_CLIP_1,
  IPHONE_CLIP_2,
} from '../video/clip-sources'
import { applyPlaybackTail, resetPlaybackRate } from '../video/playback-tail'
import { ProductVideo } from './ui/ProductVideo'
import ShinyText from './ui/ShinyText'
import './ScrollVideoSection.css'

export type { ScrollVideoPhase }

export type ScrollVideoExperience = 'airpods' | 'iphones'

export type ScrollVideoSectionProps = {
  id?: string
  experience: ScrollVideoExperience
  copy: ScrollVideoCopy
  onViewProducts?: () => void
  onGoToProducts?: () => void
  onPhaseChange?: (phase: ScrollVideoPhase) => void
}

const SHINY_PROPS = {
  speed: 3,
  delay: 1,
  color: BRAND_CHAMPAGNE,
  shineColor: BRAND_CHAMPAGNE_SHINE,
  spread: 150,
  direction: 'left' as const,
  yoyo: false,
  pauseOnHover: false,
  disabled: false,
}

function isSectionVisiblyOnScreen(element: HTMLElement | null): boolean {
  if (!element) return false
  const rect = element.getBoundingClientRect()
  const viewportHeight = window.innerHeight
  return rect.top < viewportHeight * 0.92 && rect.bottom > viewportHeight * 0.08
}

export function ScrollVideoSection({
  id,
  experience,
  copy,
  onViewProducts,
  onGoToProducts,
  onPhaseChange,
}: ScrollVideoSectionProps) {
  const containerRef = useRef<HTMLElement>(null)
  const video1Ref = useRef<HTMLVideoElement>(null)
  const video2Ref = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<ScrollVideoPhase>('seq1')
  const phaseRef = useRef<ScrollVideoPhase>('seq1')
  const playback1StartedRef = useRef(false)
  const seq2StartedRef = useRef(false)
  const seq1EndedRef = useRef(false)
  const seq2EndedRef = useRef(false)
  const touchStartYRef = useRef<number | null>(null)
  const [seq2Ready, setSeq2Ready] = useState(false)
  const clip1 = experience === 'airpods' ? AIRPODS_CLIP_1 : IPHONE_CLIP_1
  const clip2 = experience === 'airpods' ? AIRPODS_CLIP_2 : IPHONE_CLIP_2

  useEffect(() => {
    phaseRef.current = phase
    onPhaseChange?.(phase)
  }, [phase, onPhaseChange])

  useLayoutEffect(() => {
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const tryPlaySeq1 = useCallback(() => {
    const video = video1Ref.current
    if (!video || playback1StartedRef.current) return
    if (phaseRef.current !== 'seq1' || seq1EndedRef.current) return
    if (!Number.isFinite(video.duration) || video.duration <= 0) return
    if (!isSectionVisiblyOnScreen(containerRef.current)) return

    playback1StartedRef.current = true
    video.playbackRate = 1
    video.currentTime = 0
    void video.play().catch(() => {
      playback1StartedRef.current = false
    })
  }, [])

  useEffect(() => {
    const video = video1Ref.current
    const container = containerRef.current
    if (!video || !container) return

    const onSeq1Ended = () => {
      if (phaseRef.current !== 'seq1' || seq1EndedRef.current) return
      seq1EndedRef.current = true
      resetPlaybackRate(video)
      video.pause()
      setSeq2Ready(true)
      setPhase('seq1_post')
    }

    const onLoaded = () => tryPlaySeq1()
    const onTimeUpdate = () => {
      if (!video.paused) applyPlaybackTail(video)
    }

    video.addEventListener('ended', onSeq1Ended)
    video.addEventListener('loadedmetadata', onLoaded)
    video.addEventListener('canplay', onLoaded)
    video.addEventListener('timeupdate', onTimeUpdate)
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) tryPlaySeq1()

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.2)) {
          tryPlaySeq1()
        }
      },
      { threshold: [0.2, 0.5] },
    )
    observer.observe(container)

    return () => {
      observer.disconnect()
      video.removeEventListener('ended', onSeq1Ended)
      video.removeEventListener('loadedmetadata', onLoaded)
      video.removeEventListener('canplay', onLoaded)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.pause()
      resetPlaybackRate(video)
    }
  }, [tryPlaySeq1])

  const startSequence2 = useCallback(() => {
    if (seq2StartedRef.current || phaseRef.current !== 'seq1_post') return
    seq2StartedRef.current = true
    setPhase('seq2')

    const video1 = video1Ref.current
    const video2 = video2Ref.current
    video1?.pause()
    resetPlaybackRate(video1)
    if (!video2) return

    const playSecondClip = () => {
      video2.playbackRate = 1
      video2.currentTime = 0
      void video2.play().catch(() => {})
    }

    if (video2.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      playSecondClip()
      return
    }

    video2.addEventListener('canplay', playSecondClip, { once: true })
    video2.load()
  }, [])

  useEffect(() => {
    const video = video2Ref.current
    if (!video) return

    const onSeq2Ended = () => {
      if (phaseRef.current !== 'seq2' || seq2EndedRef.current) return
      seq2EndedRef.current = true
      resetPlaybackRate(video)
      video.pause()
      setPhase('seq2_post')
    }
    const onTimeUpdate = () => {
      if (!video.paused) applyPlaybackTail(video)
    }

    video.addEventListener('ended', onSeq2Ended)
    video.addEventListener('timeupdate', onTimeUpdate)
    return () => {
      video.removeEventListener('ended', onSeq2Ended)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.pause()
      resetPlaybackRate(video)
    }
  }, [])

  useEffect(() => {
    if (phase !== 'seq1_post') return

    const onWheel = (event: WheelEvent) => {
      if (phaseRef.current !== 'seq1_post' || event.deltaY <= 1) return
      event.preventDefault()
      startSequence2()
    }
    const onTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null
    }
    const onTouchMove = (event: TouchEvent) => {
      if (phaseRef.current !== 'seq1_post') return
      const start = touchStartYRef.current
      const y = event.touches[0]?.clientY
      if (start == null || y == null) return
      if (start - y > 24) startSequence2()
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [phase, startSequence2])

  useEffect(() => {
    const onVisibility = () => {
      const video1 = video1Ref.current
      const video2 = video2Ref.current
      if (document.hidden) {
        video1?.pause()
        video2?.pause()
        return
      }
      if (phaseRef.current === 'seq1' && playback1StartedRef.current && !seq1EndedRef.current) {
        void video1?.play().catch(() => {})
      }
      if (phaseRef.current === 'seq2' && !seq2EndedRef.current) {
        void video2?.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const showSeq2 = phase === 'seq2' || phase === 'seq2_post'

  return (
    <section
      id={id}
      ref={containerRef}
      data-phase={phase}
      className="scroll-video-section relative min-h-[100svh] bg-black supports-[min-height:100dvh]:min-h-[100dvh]"
    >
      <div className="sticky top-0 z-30 relative flex h-[100svh] min-h-0 w-full flex-col bg-black supports-[height:100dvh]:h-[100dvh] md:h-[100dvh]">
        <div className="pointer-events-none absolute inset-0 overflow-x-hidden overflow-y-visible">
          <div className="absolute inset-0 overflow-hidden">
            <div className="scroll-video-glow" aria-hidden />
            <ProductVideo
              ref={video1Ref}
              sources={clip1}
              preload="auto"
              ariaLabel="Video de producto Apple"
              className={[
                'scroll-video-clip absolute inset-0 z-[1] h-full w-full object-contain object-center',
                showSeq2 ? 'scroll-video-clip--hidden' : '',
              ].join(' ')}
            />
            <ProductVideo
              ref={video2Ref}
              sources={clip2}
              preload={seq2Ready ? 'auto' : 'metadata'}
              ariaLabel="Video de producto Apple"
              className={[
                'scroll-video-clip absolute inset-0 z-[1] h-full w-full object-contain object-center',
                showSeq2 ? '' : 'scroll-video-clip--hidden',
              ].join(' ')}
            />
          </div>
          <div
            className="scroll-video-dim pointer-events-none absolute inset-0 z-[2] bg-black"
            aria-hidden
          />
        </div>

        <div className="relative z-[3] flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-8 sm:px-6 pointer-events-none">
          <div className="relative grid w-full max-w-4xl grid-cols-1 grid-rows-1 place-items-center">
            <div className="col-start-1 row-start-1 flex w-full flex-col items-center gap-3 text-center">
              <p
                className="scroll-video-copy scroll-video-copy--seq1 max-w-4xl text-center text-3xl font-medium leading-[1.25] tracking-wide sm:text-4xl sm:leading-[1.28] md:text-5xl md:leading-[1.3]"
                style={{ letterSpacing: '0.06em' }}
              >
                <ShinyText
                  text={copy.seq1Title}
                  {...SHINY_PROPS}
                  className="text-3xl font-medium tracking-[0.06em] sm:text-4xl md:text-5xl"
                />
              </p>
              {copy.seq1Subtitle ? (
                <p
                  className="scroll-video-copy scroll-video-copy--seq1 scroll-video-copy--delay-1 max-w-2xl text-center text-sm font-medium leading-relaxed sm:text-base sm:leading-relaxed"
                  style={{ letterSpacing: '0.04em' }}
                >
                  <ShinyText
                    text={copy.seq1Subtitle}
                    {...SHINY_PROPS}
                    className="text-sm sm:text-base"
                  />
                </p>
              ) : null}
            </div>

            <div className="col-start-1 row-start-1 flex w-full flex-col items-center gap-2 text-center">
              <h2
                className="scroll-video-copy scroll-video-copy--seq2 max-w-4xl text-3xl font-medium leading-[1.28] tracking-wide sm:text-4xl sm:leading-[1.3] md:text-5xl md:leading-[1.32]"
                style={{ letterSpacing: '0.06em' }}
              >
                <ShinyText
                  text={copy.seq2Title}
                  {...SHINY_PROPS}
                  className="text-3xl font-medium tracking-[0.06em] sm:text-4xl md:text-5xl"
                />
              </h2>
              {copy.seq2Subtitle ? (
                <p className="scroll-video-copy scroll-video-copy--seq2 scroll-video-copy--delay-1 mx-auto mt-1 max-w-xl text-sm sm:mt-2 sm:text-base">
                  <ShinyText
                    text={copy.seq2Subtitle}
                    {...SHINY_PROPS}
                    className="text-sm sm:text-base"
                  />
                </p>
              ) : null}
              {onViewProducts ? (
                <div className="scroll-video-copy scroll-video-copy--seq2 scroll-video-copy--delay-3 mt-8 max-w-md">
                  <button
                    type="button"
                    onClick={onViewProducts}
                    className="pointer-events-auto w-full rounded-full border border-[#c9a882]/45 bg-black/40 px-6 py-3 text-sm font-medium tracking-wide transition-colors hover:bg-[#c9a882]/15 sm:text-base"
                    style={{ color: BRAND_CHAMPAGNE }}
                  >
                    {copy.ctaLabel}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div
          className="scroll-video-hint pointer-events-none absolute bottom-[max(1.25rem,env(safe-area-inset-bottom,0px))] left-1/2 z-[4] w-[min(100%,24rem)] -translate-x-1/2 px-4 sm:bottom-[12%]"
          role="status"
          aria-live="polite"
        >
          <span className="scroll-video-copy scroll-video-copy--seq1 scroll-video-copy--delay-2 inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-black/50 px-4 py-2 shadow-lg">
            <ShinyText
              text={copy.scrollHint}
              {...SHINY_PROPS}
              className="text-xs font-medium tracking-wide sm:text-sm"
            />
          </span>
        </div>

        {onGoToProducts ? (
          <div className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] left-1/2 z-[5] -translate-x-1/2 sm:bottom-6">
            <button
              type="button"
              onClick={onGoToProducts}
              className="pointer-events-auto rounded-full border border-[#c9a882]/45 bg-black/40 px-4 py-1.5 text-[11px] font-medium tracking-wide text-[#c9a882] transition-colors hover:bg-[#c9a882]/15 sm:text-xs"
            >
              ir a los productos
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
