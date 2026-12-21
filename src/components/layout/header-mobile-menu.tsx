import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { APP_PATHS } from '../../constants/app-routes'
import { BRAND_CHAMPAGNE } from '../../constants/brandColors'
import { HeaderNavControl } from './HeaderNavControl'

type HeaderMobileMenuProps = {
  productsOpen: boolean
  onClose: () => void
  onInicio: () => void
  onToggleProducts: () => void
  onIphones: () => void
  onAirPods: () => void
  onRecursos: () => void
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])'

export function HeaderMobileMenu({
  productsOpen,
  onClose,
  onInicio,
  onToggleProducts,
  onIphones,
  onAirPods,
  onRecursos,
}: HeaderMobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const firstFocusable = panel.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
    firstFocusable?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = [
        ...panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ]
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
        return
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <>
      <div
        id="header-mobile-menu-backdrop"
        className="fixed inset-0 z-[200] bg-black/70 md:hidden"
        role="presentation"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        id="header-mobile-menu-panel"
        className="fixed z-[210] flex flex-col overflow-hidden rounded-2xl border border-[#c9a882]/30 bg-[#0b0b0b]/95 p-3 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl md:hidden"
        style={{
          top: 'calc(var(--header-bar) + var(--safe-top) + 0.5rem)',
          left: 'max(0.75rem, var(--safe-left))',
          right: 'max(0.75rem, var(--safe-right))',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
      >
        <nav
          className="flex max-h-[min(28rem,calc(100dvh-var(--header-bar)-var(--safe-top)-2rem))] flex-col gap-1 overflow-y-auto px-1 py-1 text-base"
          style={{ color: BRAND_CHAMPAGNE }}
        >
          <HeaderNavControl
            href={APP_PATHS.landing}
            onClick={onInicio}
            className="block min-h-12 rounded-xl px-3 py-3 text-left font-medium"
          >
            Inicio
          </HeaderNavControl>

          <div className="border-t border-white/10 pt-1">
            <button
              type="button"
              className="flex min-h-12 w-full items-center justify-between rounded-xl px-3 py-3 text-left font-medium"
              onClick={onToggleProducts}
              aria-expanded={productsOpen}
              aria-controls="header-mobile-productos"
            >
              Productos
              <span className="text-white/55" aria-hidden>
                {productsOpen ? '−' : '+'}
              </span>
            </button>
            {productsOpen ? (
              <div
                id="header-mobile-productos"
                className="ml-3 flex flex-col border-l border-white/10 pl-3"
              >
                <HeaderNavControl
                  href={APP_PATHS['products-iphones']}
                  onClick={onIphones}
                  className="block min-h-11 py-2.5 text-left text-[15px] text-white/90"
                >
                  iPhones
                </HeaderNavControl>
                <HeaderNavControl
                  href={APP_PATHS['products-airpods']}
                  onClick={onAirPods}
                  className="block min-h-11 py-2.5 text-left text-[15px] text-white/90"
                >
                  AirPods
                </HeaderNavControl>
              </div>
            ) : null}
          </div>

          <HeaderNavControl
            href="/#recursos"
            onClick={onRecursos}
            className="block min-h-12 rounded-xl px-3 py-3 text-left font-medium"
          >
            Recursos
          </HeaderNavControl>
        </nav>
      </div>
    </>,
    document.body,
  )
}
