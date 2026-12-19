import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { APP_PATHS } from '../../constants/app-routes'
import { BRAND_CHAMPAGNE } from '../../constants/brandColors'
import { Container } from './Container'
import { HeaderNavControl } from './HeaderNavControl'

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

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false)
    setMobileProductsOpen(false)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [mobileMenuOpen, closeMobileMenu])

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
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
          className="hidden items-center gap-8 text-sm md:flex"
          style={{ color: BRAND_CHAMPAGNE }}
        >
          <HeaderNavControl
            href={APP_PATHS.landing}
            onClick={onInicio}
            className="opacity-[0.88] transition-opacity hover:opacity-100"
          >
            Inicio
          </HeaderNavControl>

          <div
            className="relative"
            onMouseEnter={openProductsMenu}
            onMouseLeave={scheduleCloseProductsMenu}
          >
            <button
              type="button"
              className="opacity-[0.88] transition-opacity hover:opacity-100"
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              aria-controls="header-productos-submenu"
            >
              Productos
            </button>
            {productsOpen ? (
              <div
                id="header-productos-submenu"
                role="menu"
                aria-label="Categorías de productos"
                className="absolute left-1/2 top-full z-50 min-w-[10.5rem] -translate-x-1/2 pt-2"
              >
                <div className="overflow-hidden rounded-lg border border-white/[0.12] bg-black/90 py-1 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                  <HeaderNavControl
                    href={APP_PATHS['products-iphones']}
                    onClick={handleIphones}
                    role="menuitem"
                    className="block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.06]"
                  >
                    iPhones
                  </HeaderNavControl>
                  <HeaderNavControl
                    href={APP_PATHS['products-airpods']}
                    onClick={handleAirPods}
                    role="menuitem"
                    className="block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.06]"
                  >
                    AirPods
                  </HeaderNavControl>
                </div>
              </div>
            ) : null}
          </div>

          <HeaderNavControl
            href="/#recursos"
            onClick={onRecursos ?? goRecursos}
            className="opacity-[0.88] transition-opacity hover:opacity-100"
          >
            Recursos
          </HeaderNavControl>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:contents">
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c9a882]/25 bg-white/[0.03] shadow-[0_16px_48px_-32px_rgba(201,168,130,0.35)] backdrop-blur-sm backdrop-saturate-150 transition-colors hover:border-[#c9a882]/45 hover:bg-white/[0.06] supports-[backdrop-filter]:bg-white/[0.05] md:hidden"
            style={{ color: BRAND_CHAMPAGNE }}
            aria-expanded={mobileMenuOpen}
            aria-controls="header-mobile-menu-panel"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileMenuOpen((o) => !o)}
          >
            {mobileMenuOpen ? (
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

      {mobileMenuOpen && typeof document !== 'undefined'
        ? createPortal(
            <>
              <div
                id="header-mobile-menu-backdrop"
                className="fixed inset-0 z-[200] bg-black/60 md:hidden"
                role="presentation"
                aria-hidden="true"
                onClick={closeMobileMenu}
              />
              <div
                id="header-mobile-menu-panel"
                className={[
                  'fixed left-3 right-3 top-14 z-[210] flex flex-col overflow-hidden rounded-xl border border-[#c9a882]/25 bg-white/[0.03] p-3 shadow-[0_16px_48px_-32px_rgba(201,168,130,0.35)] backdrop-blur-sm sm:left-4 sm:right-4 sm:top-16 md:hidden',
                ].join(' ')}
                role="dialog"
                aria-modal="true"
                aria-label="Menú de navegación"
              >
                <button
                  type="button"
                  className="absolute right-3 top-3 z-[1] rounded-xl border border-[#c9a882]/25 bg-white/[0.03] px-3 py-2 text-sm text-white/90 shadow-[0_16px_48px_-32px_rgba(201,168,130,0.35)] backdrop-blur-sm transition-colors hover:border-[#c9a882]/45 sm:right-4 sm:top-4"
                  onClick={(e) => {
                    e.stopPropagation()
                    closeMobileMenu()
                  }}
                >
                  Cerrar
                </button>
                <nav
                  className="relative z-[2] mt-12 flex max-h-[calc(100dvh-5.5rem)] flex-col gap-1 overflow-y-auto px-1 pb-2 pt-2 text-base sm:mt-14 sm:max-h-[calc(100dvh-6rem)]"
                  style={{ color: BRAND_CHAMPAGNE }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <HeaderNavControl
                    href={APP_PATHS.landing}
                    onClick={goInicio}
                    className="block rounded-lg py-3 text-left font-medium"
                  >
                    Inicio
                  </HeaderNavControl>

                  <div className="border-t border-white/10 pt-2">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg py-3 text-left font-medium"
                      onClick={() => setMobileProductsOpen((o) => !o)}
                      aria-expanded={mobileProductsOpen}
                    >
                      Productos
                      <span className="text-white/50">{mobileProductsOpen ? '−' : '+'}</span>
                    </button>
                    {mobileProductsOpen ? (
                      <div className="ml-2 flex flex-col border-l border-white/10 pl-3">
                        <HeaderNavControl
                          href={APP_PATHS['products-iphones']}
                          onClick={handleIphones}
                          className="block py-2.5 text-left text-[15px] text-white/90"
                        >
                          iPhones
                        </HeaderNavControl>
                        <HeaderNavControl
                          href={APP_PATHS['products-airpods']}
                          onClick={handleAirPods}
                          className="block py-2.5 text-left text-[15px] text-white/90"
                        >
                          AirPods
                        </HeaderNavControl>
                      </div>
                    ) : null}
                  </div>

                  <HeaderNavControl
                    href="/#recursos"
                    onClick={goRecursos}
                    className="block rounded-lg py-3 text-left font-medium"
                  >
                    Recursos
                  </HeaderNavControl>
                </nav>
              </div>
            </>,
            document.body,
          )
        : null}
    </header>
  )
}
