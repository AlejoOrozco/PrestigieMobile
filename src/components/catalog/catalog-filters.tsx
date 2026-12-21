import { useEffect, useRef, type ChangeEvent } from 'react'
import { BRAND_CHAMPAGNE } from '../../constants/brandColors'

type CatalogFiltersProps = {
  defaultViewLabel: string
  selectedView: 'most-wanted' | 'all'
  onViewChange: (view: 'most-wanted' | 'all') => void
  infoHoverMessage?: string
  infoPanelOpen: boolean
  onToggleInfo: () => void
  onCloseInfo: () => void
  mobileFiltersExpanded: boolean
  onToggleMobileFilters: () => void
  selectedColor: string
  selectedModel: string
  selectedStorage: string
  selectedBattery: string
  selectedPrice: string
  colors: string[]
  models: string[]
  storages: string[]
  onColorChange: (value: string) => void
  onModelChange: (value: string) => void
  onStorageChange: (value: string) => void
  onBatteryChange: (value: string) => void
  onPriceChange: (value: string) => void
}

const selectClassName =
  'min-h-11 w-full rounded-lg border border-white/20 bg-black/35 px-3 py-2 text-sm text-white outline-none transition-colors hover:border-[#c9a882]/45 focus:border-[#c9a882]/55'

function viewChipClass(isActive: boolean): string {
  return [
    'inline-flex min-h-11 items-center rounded-full border px-3.5 py-2 text-sm transition-colors',
    isActive
      ? 'border-[#c9a882]/55 bg-[#c9a882]/20 text-[#edd1ae]'
      : 'border-white/20 bg-black/25 text-white/80 hover:border-[#c9a882]/45',
  ].join(' ')
}

type FilterSelectProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: FilterSelectProps) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs text-white/60" htmlFor={id}>
      <span className="sr-only">{label}</span>
      <select
        id={id}
        value={value}
        aria-label={label}
        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
          onChange(event.target.value)
        }
        className={selectClassName}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function CatalogFilters({
  defaultViewLabel,
  selectedView,
  onViewChange,
  infoHoverMessage,
  infoPanelOpen,
  onToggleInfo,
  onCloseInfo,
  mobileFiltersExpanded,
  onToggleMobileFilters,
  selectedColor,
  selectedModel,
  selectedStorage,
  selectedBattery,
  selectedPrice,
  colors,
  models,
  storages,
  onColorChange,
  onModelChange,
  onStorageChange,
  onBatteryChange,
  onPriceChange,
}: CatalogFiltersProps) {
  const infoWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!infoPanelOpen) return
    const closeIfOutside = (event: MouseEvent | TouchEvent) => {
      const root = infoWrapRef.current
      if (!root) return
      const target = event.target
      if (target instanceof Node && !root.contains(target)) onCloseInfo()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseInfo()
    }
    document.addEventListener('mousedown', closeIfOutside)
    document.addEventListener('touchstart', closeIfOutside, { passive: true })
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', closeIfOutside)
      document.removeEventListener('touchstart', closeIfOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [infoPanelOpen, onCloseInfo])

  return (
    <section className="mt-3 rounded-xl border border-[#c9a882]/25 bg-white/[0.03] p-3 shadow-[0_16px_48px_-32px_rgba(201,168,130,0.35)] backdrop-blur-sm sm:mt-4 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onViewChange('most-wanted')}
            className={viewChipClass(selectedView === 'most-wanted')}
          >
            {defaultViewLabel}
          </button>
          <button
            type="button"
            onClick={() => onViewChange('all')}
            className={viewChipClass(selectedView === 'all')}
          >
            Todos
          </button>
        </div>

        {infoHoverMessage ? (
          <div ref={infoWrapRef} className="group relative flex items-center">
            <button
              type="button"
              id="catalog-info-trigger"
              aria-expanded={infoPanelOpen}
              aria-controls="catalog-info-popover"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9a882]/40 bg-black/40 text-sm font-semibold text-[#edd1ae] transition-colors hover:border-[#c9a882]/55 md:cursor-help"
              onClick={onToggleInfo}
            >
              <span className="sr-only">
                Información sobre &quot;{defaultViewLabel}&quot;
              </span>
              <span aria-hidden>i</span>
            </button>
            <div
              id="catalog-info-popover"
              role="region"
              aria-labelledby="catalog-info-trigger"
              className={[
                'absolute right-0 top-12 z-20 w-[min(90vw,420px)] rounded-lg border border-[#c9a882]/35 bg-black/90 p-3 text-xs leading-relaxed text-white/90 shadow-xl transition-opacity sm:text-sm',
                infoPanelOpen
                  ? 'pointer-events-auto opacity-100'
                  : 'pointer-events-none opacity-0 md:group-hover:opacity-100',
              ].join(' ')}
            >
              {infoHoverMessage}
              <span className="ml-1 align-middle" aria-hidden>
                🟢
              </span>
            </div>
          </div>
        ) : null}
      </div>

      <button
        type="button"
        id="catalog-filters-toggle"
        aria-expanded={mobileFiltersExpanded}
        aria-controls="catalog-filters-panel"
        className="mt-3 flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-white/20 bg-black/35 px-3 py-2 text-left text-sm transition-colors hover:border-[#c9a882]/45 md:hidden"
        onClick={onToggleMobileFilters}
      >
        <span className="font-medium" style={{ color: BRAND_CHAMPAGNE }}>
          Filtros
        </span>
        <span className="flex items-center gap-1.5 text-white/55">
          <span className="sr-only">
            {mobileFiltersExpanded
              ? 'Ocultar filtros avanzados'
              : 'Mostrar filtros avanzados'}
          </span>
          <svg
            className={`h-5 w-5 shrink-0 text-[#c9a882] transition-transform duration-200 ease-out ${
              mobileFiltersExpanded ? 'rotate-180' : ''
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      <div
        id="catalog-filters-panel"
        className={[
          'mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5',
          mobileFiltersExpanded ? 'max-md:mt-2' : 'max-md:hidden',
        ].join(' ')}
      >
        <FilterSelect
          id="catalog-filter-color"
          label="Color"
          value={selectedColor}
          onChange={onColorChange}
          options={[
            { value: 'all', label: 'Color' },
            ...colors.map((color) => ({ value: color, label: color })),
          ]}
        />
        <FilterSelect
          id="catalog-filter-model"
          label="Modelo"
          value={selectedModel}
          onChange={onModelChange}
          options={[
            { value: 'all', label: 'Modelo' },
            ...models.map((model) => ({ value: model, label: model })),
          ]}
        />
        <FilterSelect
          id="catalog-filter-storage"
          label="Almacenamiento"
          value={selectedStorage}
          onChange={onStorageChange}
          options={[
            { value: 'all', label: 'Almacenamiento' },
            ...storages.map((storage) => ({ value: storage, label: storage })),
          ]}
        />
        <FilterSelect
          id="catalog-filter-battery"
          label="Batería"
          value={selectedBattery}
          onChange={onBatteryChange}
          options={[
            { value: 'all', label: 'Batería' },
            { value: '80-85', label: '80% - 85%' },
            { value: '86-90', label: '86% - 90%' },
            { value: '91-100', label: '91% - 100%' },
          ]}
        />
        <FilterSelect
          id="catalog-filter-price"
          label="Precio"
          value={selectedPrice}
          onChange={onPriceChange}
          options={[
            { value: 'all', label: 'Precio' },
            { value: '600k-1m', label: '600.000 COP - 1.000.000 COP' },
            { value: '1m-2m', label: '1.000.000 COP - 2.000.000 COP' },
            { value: '2m-3m', label: '2.000.000 COP - 3.000.000 COP' },
            { value: '3m-4m', label: '3.000.000 COP - 4.000.000 COP' },
          ]}
        />
      </div>
    </section>
  )
}
