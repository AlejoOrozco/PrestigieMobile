import { Container } from '../../layout/Container'
import { Section } from '../../layout/Section'
import BlurText from '../../ui/BlurText'
import ShinyText from '../../ui/ShinyText'
import { CategoryCard } from './CategoryCard'

import { BRAND_CHAMPAGNE, BRAND_CHAMPAGNE_SHINE } from '../../../constants/brandColors'
import { SEO_H1_LANDING, SEO_LANDING_INTRO } from '../../../constants/seo'
import iphoneImg from '../../../assets/mock/Iphones4k.webp'
import airpodsImg from '../../../assets/mock/Airpods4k.webp'
import logoSrc from '../../../assets/mock/pretigiemobilelogo.webp'

type HeroSectionProps = {
  onExploreAirPods?: () => void
  onExploreiPhones?: () => void
}

const SHINY_TAGLINE = {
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

export function HeroSection({
  onExploreAirPods,
  onExploreiPhones,
}: HeroSectionProps) {
  return (
    <Section
      id="inicio"
      className="relative z-10 flex w-full flex-col bg-transparent py-4 pb-[calc(var(--fab-clearance)+var(--safe-bottom))] max-md:min-h-[calc(100svh-var(--header-bar)-var(--safe-top))] max-md:overflow-visible md:min-h-[calc(100dvh-var(--header-bar))] md:py-0 md:pb-[calc(var(--fab-clearance)+var(--safe-bottom))]"
    >
      <Container className="relative flex w-full max-w-6xl flex-col pt-3 pb-6 max-md:min-h-0 max-md:flex-1 max-md:overflow-visible md:min-h-full md:flex-1 md:pt-6 md:pb-8 lg:pt-8 [@media(min-width:768px)_and_(max-height:820px)]:pt-3 [@media(min-width:768px)_and_(max-height:820px)]:pb-4">
        <div className="flex w-full flex-col items-center gap-4 py-1 max-md:min-h-0 max-md:flex-1 max-md:justify-center md:min-h-0 md:flex-1 md:justify-center md:gap-5 md:py-2">
          <div className="w-full max-w-6xl shrink-0 text-center">
            <img
              src={logoSrc}
              alt="Prestigie Mobile, dispositivos Apple en Medellín"
              width={320}
              height={320}
              className="mx-auto mb-3 h-[clamp(4.25rem,16vw,8rem)] w-auto max-w-[min(72vw,20rem)] object-contain sm:mb-4 [@media(min-width:768px)_and_(max-height:820px)]:h-[clamp(3.5rem,11vh,5.75rem)] [@media(min-width:768px)_and_(max-height:820px)]:mb-2"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <h1
              className="hero-fade-in mx-auto max-w-4xl text-balance px-1 text-[clamp(1.2rem,4.4vw,2.25rem)] font-medium leading-snug tracking-tight"
              style={{ color: BRAND_CHAMPAGNE }}
            >
              {SEO_H1_LANDING}
            </h1>
            <p className="mt-3 min-w-0 sm:mt-4">
              <span className="hero-fade-in hero-fade-in--delay flex w-full min-w-0 flex-wrap items-baseline justify-center gap-x-1.5 gap-y-1 min-[380px]:flex-nowrap min-[380px]:whitespace-nowrap sm:gap-x-2 md:gap-x-2.5">
                <span className="shrink-0">
                  <ShinyText
                    text="Calidad Premium"
                    {...SHINY_TAGLINE}
                    className="text-[clamp(0.95rem,3.4vw,1.875rem)] font-medium leading-none tracking-tight"
                  />
                </span>
                <span
                  className="font-luxury-script shrink-0 px-0.5 text-[clamp(1.45rem,5vw,3rem)] leading-none"
                  style={{ color: BRAND_CHAMPAGNE }}
                >
                  Sin
                </span>
                <span className="shrink-0">
                  <ShinyText
                    text="Costo Premium"
                    {...SHINY_TAGLINE}
                    className="text-[clamp(0.95rem,3.4vw,1.875rem)] font-medium leading-none tracking-tight"
                  />
                </span>
              </span>
            </p>
            <BlurText
              text="iPhones usados y certificados. AirPods de alta calidad."
              delay={70}
              animateBy="words"
              direction="top"
              className="mx-auto mt-2 w-full max-w-2xl justify-center text-center text-[clamp(0.8125rem,2.6vw,1rem)] leading-snug sm:mt-3"
              style={{ color: BRAND_CHAMPAGNE }}
            />
            <p className="mx-auto mt-2 max-w-2xl px-1 text-center text-[clamp(0.8125rem,2.5vw,0.9375rem)] leading-relaxed text-white/75">
              {SEO_LANDING_INTRO}
            </p>
          </div>

          <div className="mt-6 grid w-full max-w-5xl shrink-0 grid-cols-1 justify-items-center gap-5 min-[560px]:mt-8 min-[560px]:grid-cols-2 min-[560px]:gap-4 md:mt-8 md:gap-6 lg:mt-12 [@media(min-width:768px)_and_(max-height:820px)]:mt-5">
            <CategoryCard
              label="Explora iPhones"
              imageSrc={iphoneImg}
              imageAlt="iPhones usados y certificados en Medellín"
              href="/iphones"
              onActivate={onExploreiPhones}
            />
            <CategoryCard
              label="Explora AirPods"
              imageSrc={airpodsImg}
              imageAlt="AirPods de alta calidad en Medellín"
              href="/airpods"
              onActivate={onExploreAirPods}
            />
          </div>

          <BlurText
            text="Dispositivos certificados. Calidad aprobada. Mejor precio en Medellín."
            delay={60}
            animateBy="words"
            direction="top"
            className="shrink-0 justify-center px-1 text-center text-[clamp(0.75rem,2.4vw,0.875rem)] leading-snug max-md:px-12"
            style={{ color: BRAND_CHAMPAGNE }}
          />
        </div>
      </Container>
    </Section>
  )
}
