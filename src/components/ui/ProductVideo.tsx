import { forwardRef, useEffect, useRef, type ForwardedRef } from 'react'
import { useCompactPlayback } from '../../hooks/use-compact-playback'
import type { VideoClipSources } from '../../video/clip-sources'

function readVideoRef(
  ref: ForwardedRef<HTMLVideoElement>,
): HTMLVideoElement | null {
  if (typeof ref === 'function' || !ref) return null
  return ref.current
}

type ProductVideoProps = {
  sources: VideoClipSources
  className?: string
  preload?: 'none' | 'metadata' | 'auto'
  ariaLabel: string
}

export const ProductVideo = forwardRef<HTMLVideoElement, ProductVideoProps>(
  function ProductVideo(
    { sources, className, preload = 'metadata', ariaLabel },
    ref,
  ) {
    const isCompact = useCompactPlayback()
    const mp4 = isCompact ? sources.mobileMp4 : sources.desktopMp4
    const webm = isCompact ? sources.mobileWebm : sources.desktopWebm
    const didMountRef = useRef(false)

    useEffect(() => {
      if (!didMountRef.current) {
        didMountRef.current = true
        return
      }
      readVideoRef(ref)?.load()
    }, [mp4, ref, webm])

    return (
      <video
        ref={ref}
        className={className}
        aria-label={ariaLabel}
        muted
        playsInline
        preload={preload}
        disablePictureInPicture
        disableRemotePlayback
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
    )
  },
)
