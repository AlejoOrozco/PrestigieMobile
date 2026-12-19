const TAIL_FRACTION = 0.2
const TAIL_MIN_RATE = 0.26

export function applyPlaybackTail(video: HTMLVideoElement): void {
  const duration = video.duration
  if (!Number.isFinite(duration) || duration <= 0) {
    video.playbackRate = 1
    return
  }

  const currentTime = video.currentTime
  const tail = duration * TAIL_FRACTION
  if (currentTime < duration - tail) {
    video.playbackRate = 1
    return
  }

  const progress = (currentTime - (duration - tail)) / tail
  const eased = 1 - (1 - TAIL_MIN_RATE) * progress * progress
  video.playbackRate = Math.max(TAIL_MIN_RATE, eased)
}

export function resetPlaybackRate(video: HTMLVideoElement | null): void {
  if (video) video.playbackRate = 1
}
