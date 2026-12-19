import airpods1Mp4 from './secuences/optimized/airpods-1.mp4'
import airpods1Webm from './secuences/optimized/airpods-1.webm'
import airpods1MobileMp4 from './secuences/optimized/airpods-1.mobile.mp4'
import airpods1MobileWebm from './secuences/optimized/airpods-1.mobile.webm'
import airpods2Mp4 from './secuences/optimized/airpods-2.mp4'
import airpods2Webm from './secuences/optimized/airpods-2.webm'
import airpods2MobileMp4 from './secuences/optimized/airpods-2.mobile.mp4'
import airpods2MobileWebm from './secuences/optimized/airpods-2.mobile.webm'
import iphone1Mp4 from './secuences/optimized/iphone-1.mp4'
import iphone1Webm from './secuences/optimized/iphone-1.webm'
import iphone1MobileMp4 from './secuences/optimized/iphone-1.mobile.mp4'
import iphone1MobileWebm from './secuences/optimized/iphone-1.mobile.webm'
import iphone2Mp4 from './secuences/optimized/iphone-2.mp4'
import iphone2Webm from './secuences/optimized/iphone-2.webm'
import iphone2MobileMp4 from './secuences/optimized/iphone-2.mobile.mp4'
import iphone2MobileWebm from './secuences/optimized/iphone-2.mobile.webm'

export type VideoClipSources = {
  readonly desktopMp4: string
  readonly desktopWebm: string
  readonly mobileMp4: string
  readonly mobileWebm: string
}

export const AIRPODS_CLIP_1: VideoClipSources = {
  desktopMp4: airpods1Mp4,
  desktopWebm: airpods1Webm,
  mobileMp4: airpods1MobileMp4,
  mobileWebm: airpods1MobileWebm,
}

export const AIRPODS_CLIP_2: VideoClipSources = {
  desktopMp4: airpods2Mp4,
  desktopWebm: airpods2Webm,
  mobileMp4: airpods2MobileMp4,
  mobileWebm: airpods2MobileWebm,
}

export const IPHONE_CLIP_1: VideoClipSources = {
  desktopMp4: iphone1Mp4,
  desktopWebm: iphone1Webm,
  mobileMp4: iphone1MobileMp4,
  mobileWebm: iphone1MobileWebm,
}

export const IPHONE_CLIP_2: VideoClipSources = {
  desktopMp4: iphone2Mp4,
  desktopWebm: iphone2Webm,
  mobileMp4: iphone2MobileMp4,
  mobileWebm: iphone2MobileWebm,
}
