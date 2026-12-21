import { useCallback, useEffect, useRef, useState } from 'react'
import { APP_PATHS } from '../../constants/app-routes'
import { BRAND_CHAMPAGNE } from '../../constants/brandColors'
import { useMediaQuery } from '../../hooks/use-media-query'
import { Container } from './Container'
import { HeaderMobileMenu } from './header-mobile-menu'
import { HeaderNavControl } from './HeaderNavControl'
import { HeaderProductsMenu } from './header-products-menu'

type HeaderProps = {
  className?: string
  /** Ir al inicio (landing: scroll arriba; catálogo: volver a la landing). También para el nombre de marca. */
  onInicio?: () => void
  onOpenProductsAirPods?: () => void
  onOpenProductsiPhones?: () => void
  /** Si no se pasa, Recursos usa #recursos */
  onRecursos?: () => void
}

const SUBMENU_LEAVE_MS = 160
const DESKTOP_NAV_QUERY = '(min-width: 768px)'

export function Header({
  className,
  onInicio,
  onOpenProductsAirPods,
  onOpenProductsiPhones,
  onRecursos,
}: HeaderProps) {
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const productsWrapRef = useRef<HTMLDivElement>(null)
  const isDesktopNav = useMediaQuery(DESKTOP_NAV_QUERY)
  const mobileMenuVisible = mobileMenuOpen && !isDesktopNav

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false)
    setMobileProductsOpen(false)
  }, [])

  const clearLeaveTimer = useCallback(() => {
    if (!leaveTimerRef.current) return
    clearTimeout(leaveTimerRef.current)
    leaveTimerRef.current = null
  }, [])

  const openProductsMenu = useCallback(() => {
    clearLeaveTimer()
    setProductsOpen(true)
  }, [clearLeaveTimer])

  const scheduleCloseProductsMenu = useCallback(() => {
    clearLeaveTimer()
    leaveTimerRef.current = setTimeout(() => {
      setProductsOpen(false)
      leaveTimerRef.current = null
    }, SUBMENU_LEAVE_MS)
  }, [clearLeaveTimer])

  useEffect(() => {
    if (!productsOpen) return
    const onPointerDown = (event: MouseEvent) => {
      const root = productsWrapRef.current
      if (!root) return
      if (event.target instanceof Node && !root.contains(event.target)) {
        setProductsOpen(false)
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProductsOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [productsOpen])

  const handleIphones = useCallback(() => {
    clearLeaveTimer()
    setProductsOpen(false)
    onOpenProductsiPhones?.()
    closeMobileMenu()
  }, [clearLeaveTimer, onOpenProductsiPhones, closeMobileMenu])

  const handleAirPods = useCallback(() => {
    clearLeaveTimer()
    setProductsOpen(false)
    onOpenProductsAirPods?.()
    closeMobileMenu()
  }, [clearLeaveTimer, onOpenProductsAirPods, closeMobileMenu])

  const goInicio = useCallback(() => {
    onInicio?.()
    closeMobileMenu()
  }, [onInicio, closeMobileMenu])

  const goRecursos = useCallback(() => {
    if (onRecursos) {
      onRecursos()
    } else {
      document.getElementById('recursos')?.scrollIntoView({ behavior: 'smooth' })
    }
    closeMobileMenu()
  }, [onRecursos, closeMobileMenu])

  return (
    <header
      className={[
        'relative border-b border-white/[0.08]',
        'bg-black/15 supports-[backdrop-filter]:bg-black/20',
        'backdrop-blur-md md:backdrop-blur-xl md:backdrop-saturate-150',
        'shadow-[0_12px_40px_-18px_rgba(0,0,0,0.65)]',
        className,
        'z-50',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ paddingTop: 'var(--safe-top)' }}
    >
      <Container className="relative flex h-14 items-center justify-between sm:h-16 md:h-[4.5rem]">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <HeaderNavControl
            href={APP_PATHS.landing}
            onClick={onInicio ? goInicio : undefined}
            className="truncate text-left text-sm font-medium tracking-wide transition-opacity hover:opacity-90 sm:text-base"
          >
            <span style={{ color: BRAND_CHAMPAGNE }}>Prestigie Mobile</span>
          </HeaderNavControl>
        </div>

        <nav
          className="hidden items-center gap-6 text-sm md:flex lg:gap-8"
          style={{ color: BRAND_CHAMPAGNE }}
          aria-label="Principal"
        >
          <HeaderNavControl
            href={APP_PATHS.landing}
            onClick={onInicio}
            className="inline-flex min-h-11 items-center opacity-[0.88] transition-opacity hover:opacity-100"
          >
            Inicio
          </HeaderNavControl>

          <div
            ref={productsWrapRef}
            className="relative"
            onMouseEnter={openProductsMenu}
            onMouseLeave={scheduleCloseProductsMenu}
          >
            <button
              type="button"
              className="inline-flex min-h-11 items-center opacity-[0.88] transition-opacity hover:opacity-100"
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              aria-controls="header-productos-submenu"
              onClick={(event) => {
                clearLeaveTimer()
                if (event.detail === 0) {
                  setProductsOpen((open) => !open)
                  return
                }
                setProductsOpen(true)
              }}
            >
              Productos
            </button>
            <HeaderProductsMenu
              open={productsOpen}
              onIphones={handleIphones}
              onAirPods={handleAirPods}
            />
          </div>

          <HeaderNavControl
            href="/#recursos"
            onClick={onRecursos ?? goRecursos}
            className="inline-flex min-h-11 items-center opacity-[0.88] transition-opacity hover:opacity-100"
          >
            Recursos
          </HeaderNavControl>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:contents">
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c9a882]/25 bg-white/[0.03] shadow-[0_16px_48px_-32px_rgba(201,168,130,0.35)] backdrop-blur-sm backdrop-saturate-150 transition-colors hover:border-[#c9a882]/45 hover:bg-white/[0.06] supports-[backdrop-filter]:bg-white/[0.05] md:hidden"
            style={{ color: BRAND_CHAMPAGNE }}
            aria-expanded={mobileMenuVisible}
            aria-controls="header-mobile-menu-panel"
            aria-label={mobileMenuVisible ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuVisible ? (
              <span className="text-lg leading-none" aria-hidden>
                ×
              </span>
            ) : (
              <span className="flex w-5 flex-col gap-1" aria-hidden>
                <span className="h-0.5 w-full rounded-full bg-current" />
                <span className="h-0.5 w-full rounded-full bg-current" />
                <span className="h-0.5 w-full rounded-full bg-current" />
              </span>
            )}
          </button>
          <span className="hidden w-16 shrink-0 md:block md:w-20" aria-hidden />
        </div>
      </Container>

      {mobileMenuVisible ? (
        <HeaderMobileMenu
          productsOpen={mobileProductsOpen}
          onClose={closeMobileMenu}
          onInicio={goInicio}
          onToggleProducts={() => setMobileProductsOpen((open) => !open)}
          onIphones={handleIphones}
          onAirPods={handleAirPods}
          onRecursos={goRecursos}
        />
      ) : null}
    </header>
  )
}
