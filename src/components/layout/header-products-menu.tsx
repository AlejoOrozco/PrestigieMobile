import { APP_PATHS } from '../../constants/app-routes'
import { HeaderNavControl } from './HeaderNavControl'

type HeaderProductsMenuProps = {
  open: boolean
  onIphones: () => void
  onAirPods: () => void
}

export function HeaderProductsMenu({
  open,
  onIphones,
  onAirPods,
}: HeaderProductsMenuProps) {
  if (!open) return null

  return (
    <div
      id="header-productos-submenu"
      role="menu"
      aria-label="Categorías de productos"
      className="absolute left-1/2 top-full z-50 min-w-[11.5rem] -translate-x-1/2 pt-2"
    >
      <div className="overflow-hidden rounded-lg border border-white/[0.12] bg-black/90 py-1 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <HeaderNavControl
          href={APP_PATHS['products-iphones']}
          onClick={onIphones}
          role="menuitem"
          className="block min-h-11 w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.06]"
        >
          iPhones
        </HeaderNavControl>
        <HeaderNavControl
          href={APP_PATHS['products-airpods']}
          onClick={onAirPods}
          role="menuitem"
          className="block min-h-11 w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/[0.06]"
        >
          AirPods
        </HeaderNavControl>
      </div>
    </div>
  )
}
