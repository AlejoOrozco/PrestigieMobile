import { useCallback, useMemo, useState } from 'react'
import { CatalogFilters } from '../components/catalog/catalog-filters'
import { CatalogProductCard } from '../components/catalog/catalog-product-card'
import type { CatalogProduct } from '../components/catalog/catalog-types'
import { Container } from '../components/layout/Container'
import { Header } from '../components/layout/Header'
import { SiteCreditFooter } from '../components/layout/SiteCreditFooter'
import { SkipLink } from '../components/layout/SkipLink'
import LightRays from '../components/ui/LightRays'
import { WhatsAppFloatingButton } from '../components/ui/WhatsAppFloatingButton'
import { BRAND_CHAMPAGNE } from '../constants/brandColors'
import { useMediaQuery } from '../hooks/use-media-query'
import { whatsappUrlWithText } from '../lib/whatsapp'

export type { CatalogProduct }

export type ProductCatalogPageProps = {
  onInicio: () => void
  onOpenProductsAirPods: () => void
  onOpenProductsiPhones: () => void
  onRecursos: () => void
  products: CatalogProduct[]
  heading: string
  intro?: string
  enableFilters?: boolean
  defaultViewLabel?: string
  mostWantedProductIds?: string[]
  infoHoverMessage?: string
}

const VERTICAL_CARD_QUERY = '(min-width: 640px)'

function uniqueSorted(values: Array<string | undefined>): string[] {
  return Array.from(
    new Set(
      values
        .map((value) => value?.trim())
        .filter((value): value is string => Boolean(value)),
    ),
  ).sort((a, b) => a.localeCompare(b))
}

function matchesPrice(price: number | null, selectedPrice: string): boolean {
  if (selectedPrice === 'all') return true
  if (price == null) return false
  if (selectedPrice === '600k-1m') return price >= 600_000 && price <= 1_000_000
  if (selectedPrice === '1m-2m') return price >= 1_000_000 && price <= 2_000_000
  if (selectedPrice === '2m-3m') return price >= 2_000_000 && price <= 3_000_000
  if (selectedPrice === '3m-4m') return price >= 3_000_000 && price <= 4_000_000
  return true
}

function matchesBattery(
  battery: number | undefined,
  selectedBattery: string,
): boolean {
  if (selectedBattery === 'all') return true
  if (battery == null) return false
  if (selectedBattery === '80-85') return battery >= 80 && battery <= 85
  if (selectedBattery === '86-90') return battery >= 86 && battery <= 90
  if (selectedBattery === '91-100') return battery >= 91 && battery <= 100
  return true
}

export function ProductCatalogPage({
  onInicio,
  onOpenProductsAirPods,
  onOpenProductsiPhones,
  onRecursos,
  products,
  heading,
  intro,
  enableFilters = false,
  defaultViewLabel = 'Los mas deseados',
  mostWantedProductIds = [],
  infoHoverMessage,
}: ProductCatalogPageProps) {
  const [selectedColor, setSelectedColor] = useState('all')
  const [selectedModel, setSelectedModel] = useState('all')
  const [selectedStorage, setSelectedStorage] = useState('all')
  const [selectedBattery, setSelectedBattery] = useState('all')
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [selectedView, setSelectedView] = useState<'most-wanted' | 'all'>(
    'most-wanted',
  )
  const [infoPanelOpen, setInfoPanelOpen] = useState(false)
  const [mobileFiltersExpanded, setMobileFiltersExpanded] = useState(false)
  const useVerticalCards = useMediaQuery(VERTICAL_CARD_QUERY)

  const closeInfo = useCallback(() => setInfoPanelOpen(false), [])

  const mostWantedSet = useMemo(
    () => new Set(mostWantedProductIds),
    [mostWantedProductIds],
  )

  const colors = useMemo(
    () => uniqueSorted(products.map((product) => product.color)),
    [products],
  )

  const models = useMemo(
    () => uniqueSorted(products.map((product) => product.model)),
    [products],
  )

  const storages = useMemo(
    () => uniqueSorted(products.map((product) => product.storage)),
    [products],
  )

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (
        enableFilters &&
        selectedView === 'most-wanted' &&
        mostWantedSet.size > 0 &&
        !mostWantedSet.has(product.id)
      ) {
        return false
      }
      if (selectedColor !== 'all' && product.color !== selectedColor) return false
      if (selectedModel !== 'all' && product.model !== selectedModel) return false
      if (selectedStorage !== 'all' && product.storage !== selectedStorage) {
        return false
      }
      if (!matchesPrice(product.priceCop, selectedPrice)) return false
      if (!matchesBattery(product.batteryPercent, selectedBattery)) return false
      return true
    })
  }, [
    enableFilters,
    mostWantedSet,
    products,
    selectedBattery,
    selectedColor,
    selectedModel,
    selectedPrice,
    selectedStorage,
    selectedView,
  ])

  const hasActiveFilters =
    selectedColor !== 'all' ||
    selectedModel !== 'all' ||
    selectedStorage !== 'all' ||
    selectedBattery !== 'all' ||
    selectedPrice !== 'all' ||
    selectedView !== 'most-wanted'

  const missingModelWhatsappUrl = whatsappUrlWithText(
    'hola, no encontre el modelo de iphone que queria, me podrias ayudar?',
  )

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-black text-white">
      <SkipLink />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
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
          className="opacity-90"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_100%_at_50%_100%,rgba(0,0,0,0.75)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(201,168,130,0.08),transparent_48%)]" />
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <Header
          className="shrink-0"
          onInicio={onInicio}
          onOpenProductsAirPods={onOpenProductsAirPods}
          onOpenProductsiPhones={onOpenProductsiPhones}
          onRecursos={onRecursos}
        />

        <main
          id="contenido"
          className="flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden pt-4 pb-[calc(var(--fab-clearance)+var(--safe-bottom))] sm:pt-5"
        >
          <Container className="pb-4">
            <h1 className="shrink-0 text-[clamp(1.15rem,3.4vw,1.35rem)] font-semibold tracking-tight text-white">
              {heading}
            </h1>
            {intro ? (
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/75">
                {intro}
              </p>
            ) : null}

            {enableFilters ? (
              <CatalogFilters
                defaultViewLabel={defaultViewLabel}
                selectedView={selectedView}
                onViewChange={setSelectedView}
                infoHoverMessage={infoHoverMessage}
                infoPanelOpen={infoPanelOpen}
                onToggleInfo={() => setInfoPanelOpen((open) => !open)}
                onCloseInfo={closeInfo}
                mobileFiltersExpanded={mobileFiltersExpanded}
                onToggleMobileFilters={() =>
                  setMobileFiltersExpanded((expanded) => !expanded)
                }
                selectedColor={selectedColor}
                selectedModel={selectedModel}
                selectedStorage={selectedStorage}
                selectedBattery={selectedBattery}
                selectedPrice={selectedPrice}
                colors={colors}
                models={models}
                storages={storages}
                onColorChange={setSelectedColor}
                onModelChange={setSelectedModel}
                onStorageChange={setSelectedStorage}
                onBatteryChange={setSelectedBattery}
                onPriceChange={setSelectedPrice}
              />
            ) : null}

            <ul
              className={[
                'mt-4 grid gap-3 sm:mt-5 sm:gap-4',
                useVerticalCards
                  ? 'sm:[grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]'
                  : 'grid-cols-1',
              ].join(' ')}
            >
              {filteredProducts.map((product, index) => (
                <li
                  key={product.id}
                  className="catalog-card-enter min-w-0"
                  style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
                >
                  <CatalogProductCard
                    product={product}
                    layout={useVerticalCards ? 'vertical' : 'horizontal'}
                  />
                </li>
              ))}
            </ul>

            {enableFilters && hasActiveFilters && filteredProducts.length === 0 ? (
              <div className="mt-4 rounded-xl border border-[#c9a882]/25 bg-white/[0.03] p-4 text-center text-sm text-white/80 shadow-[0_16px_48px_-32px_rgba(201,168,130,0.35)] backdrop-blur-sm">
                no encontraste lo que necesitabas?{' '}
                <a
                  href={missingModelWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/25 underline-offset-2 transition-colors hover:text-white/95 hover:decoration-white/40"
                  style={{ color: BRAND_CHAMPAGNE }}
                >
                  contactanos
                </a>
              </div>
            ) : null}
          </Container>
          <SiteCreditFooter />
        </main>
        <WhatsAppFloatingButton message="hola, vengo de la pagina web, me podrias ayudar?" />
      </div>
    </div>
  )
}
