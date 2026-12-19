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

export function HeroSection({
  onExploreAirPods,
  onExploreiPhones,
}: HeroSectionProps) {
  return (
    <Section
      id="inicio"
      className="relative z-10 flex w-full flex-col bg-transparent py-3 max-md:min-h-[calc(100svh-4.5rem)] max-md:overflow-visible md:min-h-[calc(100vh-4.5rem)] md:py-0"
    >
      <Container className="relative flex w-full max-w-6xl flex-col pt-2 pb-4 max-md:min-h-0 max-md:flex-1 max-md:overflow-visible max-md:px-3 md:min-h-full md:flex-1 md:pt-6 md:pb-6 md:px-4 lg:pt-8 lg:pb-8">
        <div className="flex w-full flex-col items-center gap-3 py-1 max-md:min-h-0 max-md:flex-1 max-md:justify-center max-md:gap-3 md:min-h-0 md:flex-1 md:justify-center md:gap-5 md:py-2">
          <div className="w-full max-w-6xl shrink-0 text-center">
            <img
              src={logoSrc}
              alt="Prestigie Mobile, dispositivos Apple en Medellín"
              width={320}
              height={320}
              className="mx-auto mb-1 h-12 w-auto max-w-[58vw] object-contain sm:mb-4 sm:h-24 sm:max-w-[520px] md:h-28 lg:h-32"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <h1
              className="hero-fade-in mx-auto max-w-4xl text-balance px-1 text-lg font-medium leading-snug tracking-tight sm:text-2xl md:text-3xl lg:text-4xl"
              style={{ color: BRAND_CHAMPAGNE }}
            >
              {SEO_H1_LANDING}
            </h1>
            <p className="mt-2 min-w-0 sm:mt-3">
              <span className="hero-fade-in hero-fade-in--delay flex w-full min-w-0 flex-nowrap items-baseline justify-center gap-x-1 whitespace-nowrap sm:gap-x-2 md:gap-x-2.5">
                <span className="shrink-0">
                  <ShinyText
                    text="Calidad Premium"
                    speed={3}
                    delay={1}
                    color={BRAND_CHAMPAGNE}
                    shineColor={BRAND_CHAMPAGNE_SHINE}
                    spread={150}
                    direction="left"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                    className="text-sm font-medium leading-none tracking-tight sm:text-xl md:text-2xl lg:text-3xl"
                  />
                </span>
                <span
                  className="font-luxury-script shrink-0 px-0.5 leading-none text-xl sm:text-3xl md:text-4xl lg:text-5xl"
                  style={{ color: BRAND_CHAMPAGNE }}
                >
                  Sin
                </span>
                <span className="shrink-0">
                  <ShinyText
                    text="Costo Premium"
                    speed={3}
                    delay={1}
                    color={BRAND_CHAMPAGNE}
                    shineColor={BRAND_CHAMPAGNE_SHINE}
                    spread={150}
                    direction="left"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                    className="text-sm font-medium leading-none tracking-tight sm:text-xl md:text-2xl lg:text-3xl"
                  />
                </span>
              </span>
            </p>
            <BlurText
              text="iPhones usados y certificados. AirPods de alta calidad."
              delay={70}
              animateBy="words"
              direction="top"
              className="mx-auto mt-0.5 w-full max-w-2xl justify-center text-center text-[11px] leading-snug sm:mt-3 sm:text-base"
              style={{ color: BRAND_CHAMPAGNE }}
            />
            <p className="mx-auto mt-2 max-w-2xl px-2 text-center text-[11px] leading-relaxed text-white/70 sm:text-sm">
              {SEO_LANDING_INTRO}
            </p>
          </div>

          <div className="mt-8 grid w-full max-w-5xl shrink-0 grid-cols-1 justify-items-center gap-3 px-0 sm:mt-10 sm:gap-4 md:mt-14 md:grid-cols-2 md:gap-4">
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
            className="shrink-0 justify-center px-1 text-center text-[10px] leading-tight sm:px-2 sm:text-xs sm:text-sm"
            style={{ color: BRAND_CHAMPAGNE }}
          />
        </div>
      </Container>
    </Section>
  )
}
