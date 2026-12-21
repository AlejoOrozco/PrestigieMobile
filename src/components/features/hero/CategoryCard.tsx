import { BRAND_CHAMPAGNE } from '../../../constants/brandColors'
import BlurText from '../../ui/BlurText'

type CategoryCardProps = {
  label: string
  imageSrc: string
  imageAlt: string
  href?: string
  onActivate?: () => void
}

export function CategoryCard({
  label,
  imageSrc,
  imageAlt,
  href = '#',
  onActivate,
}: CategoryCardProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        if (!onActivate) return
        event.preventDefault()
        onActivate()
      }}
      className="mx-auto flex w-full max-w-[min(100%,16.5rem)] cursor-pointer flex-col items-center gap-2 overflow-visible rounded-2xl px-2 py-1 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a882]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black min-[560px]:max-w-[min(100%,18rem)] md:max-w-[min(100%,21rem)]"
    >
      <span className="group relative isolate block w-fit max-w-full overflow-visible">
        <span
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[132%] w-[116%] min-h-[7.5rem] min-w-[7.5rem] max-h-[min(36vh,18rem)] max-w-[min(88vw,22rem)] -translate-x-1/2 -translate-y-1/2 rounded-[45%] opacity-[0.65] transition-opacity duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-[0.92] sm:min-h-[9rem] sm:min-w-[9rem]"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 72% 68% at 50% 48%, rgba(201,168,130,0.55) 0%, rgba(201,168,130,0.22) 42%, rgba(201,168,130,0.08) 62%, transparent 78%)',
          }}
        />
        <img
          src={imageSrc}
          alt={imageAlt}
          width={960}
          height={536}
          loading="eager"
          decoding="async"
          className="relative z-[1] max-h-[min(18vh,8.25rem)] w-auto max-w-full object-contain object-center transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-1 min-[560px]:max-h-[min(24vh,11rem)] md:max-h-[min(26vh,12.5rem)] md:[mask-image:radial-gradient(ellipse_95%_92%_at_50%_50%,black_52%,transparent_100%)] md:[-webkit-mask-image:radial-gradient(ellipse_95%_92%_at_50%_50%,black_52%,transparent_100%)] lg:max-h-[min(28vh,13.75rem)] [@media(min-width:768px)_and_(max-height:820px)]:max-h-[min(20vh,9.5rem)]"
        />
      </span>

      <BlurText
        text={label}
        delay={80}
        animateBy="words"
        direction="top"
        className="shrink-0 justify-center text-center text-sm font-medium leading-tight tracking-wide"
        style={{ color: BRAND_CHAMPAGNE }}
      />
    </a>
  )
}
