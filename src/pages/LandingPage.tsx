import { lazy, Suspense, useEffect, useState } from 'react'
import { HeroSection } from '../components/features/hero/HeroSection'
import { Header } from '../components/layout/Header'
import { SiteCreditFooter } from '../components/layout/SiteCreditFooter'
import { SkipLink } from '../components/layout/SkipLink'
import type { ScrollVideoPhase } from '../components/scroll-video-phase'
import { BRAND_CHAMPAGNE } from '../constants/brandColors'
import {
  SCROLL_VIDEO_COPY_AIRPODS,
  SCROLL_VIDEO_COPY_IPHONE,
} from '../constants/scrollVideoCopy'
import LightRays from '../components/ui/LightRays'
import { WhatsAppFloatingButton } from '../components/ui/WhatsAppFloatingButton'

const ScrollVideoSection = lazy(() =>
  import('../components/ScrollVideoSection').then((module) => ({
    default: module.ScrollVideoSection,
  })),
)

const AIRPODS_SCROLL_ID = 'airpods-scroll-experience'
const IPHONE_SCROLL_ID = 'iphone-scroll-experience'

type LandingPageProps = {
  onViewProducts?: () => void
  onViewIphoneProducts?: () => void
  onOpenProducts?: (category: 'airpods' | 'iphones') => void
}

function scrollSectionIntoView(sectionId: string): void {
  document
    .getElementById(sectionId)
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function LandingPage({
  onViewProducts,
  onViewIphoneProducts,
  onOpenProducts,
}: LandingPageProps) {
  const [airpodsScrollActive, setAirpodsScrollActive] = useState(false)
  const [iphoneScrollActive, setIphoneScrollActive] = useState(false)
  const [scrollPhase, setScrollPhase] = useState<ScrollVideoPhase | null>(null)

  const videoExperienceActive = airpodsScrollActive || iphoneScrollActive
  const hideHeaderDuringVideo = videoExperienceActive && scrollPhase !== null
  const goToIphoneProducts = () => onOpenProducts?.('iphones')

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('video-experience-active', hideHeaderDuringVideo)
    return () => {
      root.classList.remove('video-experience-active')
    }
  }, [hideHeaderDuringVideo])

  return (
    <div className="relative flex min-h-[100dvh] min-h-[100svh] flex-col bg-black text-white md:min-h-screen">
      <SkipLink />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <LightRays
          raysOrigin="top-center"
          raysColor={BRAND_CHAMPAGNE}
          raysSpeed={0.85}
          lightSpread={0.55}
          rayLength={2.8}
          followMouse
          mouseInfluence={0.12}
          noiseAmount={0}
          distortion={0}
          pulsating={false}
          fadeDistance={1.15}
          saturation={0.92}
          paused={videoExperienceActive}
          className="opacity-90"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_100%_at_50%_100%,rgba(0,0,0,0.75)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(201,168,130,0.08),transparent_48%)]" />
      </div>

      <Header
        className={hideHeaderDuringVideo ? 'hidden' : 'sticky top-0'}
        onInicio={() => scrollSectionIntoView('inicio')}
        onOpenProductsAirPods={() => onOpenProducts?.('airpods')}
        onOpenProductsiPhones={() => onOpenProducts?.('iphones')}
        onRecursos={() => scrollSectionIntoView('recursos')}
      />

      <main id="contenido" className="relative z-10 overflow-visible">
        <HeroSection
          onExploreAirPods={() => {
            setIphoneScrollActive(false)
            setAirpodsScrollActive(true)
            setScrollPhase('seq1')
          }}
          onExploreiPhones={() => {
            setAirpodsScrollActive(false)
            setIphoneScrollActive(true)
            setScrollPhase('seq1')
          }}
        />

        {airpodsScrollActive ? (
          <Suspense fallback={<div className="min-h-[100dvh] bg-black" />}>
            <ScrollVideoSection
              id={AIRPODS_SCROLL_ID}
              experience="airpods"
              copy={SCROLL_VIDEO_COPY_AIRPODS}
              onViewProducts={onViewProducts}
              onGoToProducts={goToIphoneProducts}
              onPhaseChange={setScrollPhase}
            />
          </Suspense>
        ) : null}

        {iphoneScrollActive ? (
          <Suspense fallback={<div className="min-h-[100dvh] bg-black" />}>
            <ScrollVideoSection
              id={IPHONE_SCROLL_ID}
              experience="iphones"
              copy={SCROLL_VIDEO_COPY_IPHONE}
              onViewProducts={onViewIphoneProducts}
              onGoToProducts={goToIphoneProducts}
              onPhaseChange={setScrollPhase}
            />
          </Suspense>
        ) : null}
      </main>

      <section
        id="recursos"
        tabIndex={-1}
        className="scroll-mt-20 shrink-0 outline-none"
      >
        <SiteCreditFooter withRecursosAnchor={false} />
      </section>
      {hideHeaderDuringVideo ? null : (
        <WhatsAppFloatingButton message="hola, vengo de la pagina web, me podrias ayudar?" />
      )}
    </div>
  )
}
