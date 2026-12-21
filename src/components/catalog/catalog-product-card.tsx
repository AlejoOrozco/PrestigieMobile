import { BRAND_CHAMPAGNE } from '../../constants/brandColors'
import { whatsappUrlWithText } from '../../lib/whatsapp'
import type { CatalogProduct } from './catalog-types'
import { ProductCardImages } from './product-card-images'

type CatalogProductCardProps = {
  product: CatalogProduct
  layout: 'horizontal' | 'vertical'
}

function formatCOP(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount)
}

function whatsappUrlForProduct(product: CatalogProduct): string {
  const isIphone = product.category.trim().toLowerCase() === 'iphone'
  const text = isIphone
    ? `Hola, me interesa el ${product.name}, ¿me podrías dar más información por favor?`
    : `Hola, me interesan los ${product.name}, ¿me podrías dar más información por favor?`
  return whatsappUrlWithText(text)
}

function priceLabel(product: CatalogProduct): string | null {
  if (product.priceCop == null) return null
  const formatted = formatCOP(product.priceCop)
  return product.priceShowDesde ? `Desde ${formatted}` : formatted
}

export function CatalogProductCard({
  product,
  layout,
}: CatalogProductCardProps) {
  const price = priceLabel(product)
  const isHorizontal = layout === 'horizontal'

  return (
    <article
      className={[
        'flex h-full w-full min-w-0 overflow-hidden rounded-xl border border-[#c9a882]/25 bg-white/[0.03] shadow-[0_16px_48px_-32px_rgba(201,168,130,0.35)] transition-colors hover:border-[#c9a882]/45',
        isHorizontal ? 'flex-row gap-3 p-3' : 'flex-col p-3 sm:p-3.5',
      ].join(' ')}
    >
      <div
        className={
          isHorizontal
            ? 'relative w-[7.25rem] shrink-0 self-stretch min-[400px]:w-[8rem]'
            : 'shrink-0'
        }
      >
        <ProductCardImages
          name={product.name}
          urls={product.imageUrls}
          variant={isHorizontal ? 'thumb' : 'banner'}
        />
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="mb-1.5 flex flex-wrap items-start justify-between gap-1.5">
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide"
            style={{
              color: BRAND_CHAMPAGNE,
              backgroundColor: 'rgba(201, 168, 130, 0.12)',
            }}
          >
            {product.category}
          </span>
          {price ? (
            <span className="text-right text-xs font-semibold tabular-nums text-white sm:text-sm">
              {price}
            </span>
          ) : null}
        </div>
        <h2 className="text-sm font-semibold leading-snug text-white sm:text-[0.95rem]">
          {product.name}
        </h2>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/75 sm:line-clamp-3 sm:text-sm">
          {product.detail}
        </p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {product.batteryPercent != null ? (
            <li className="rounded border border-white/10 bg-black/30 px-1.5 py-0.5 text-[11px] text-white/85">
              🔋{product.batteryPercent}%
            </li>
          ) : null}
          {product.specs.map((spec) => (
            <li
              key={spec}
              className="rounded border border-white/10 bg-black/30 px-1.5 py-0.5 text-[11px] text-white/85"
            >
              {spec}
            </li>
          ))}
        </ul>
        <a
          href={whatsappUrlForProduct(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#c9a882]/40 px-3 py-2 text-center text-sm font-medium transition-colors hover:bg-[#c9a882]/10"
          style={{ color: BRAND_CHAMPAGNE }}
          aria-label={`Contactar por WhatsApp sobre ${product.name}`}
        >
          Me interesa
        </a>
      </div>
    </article>
  )
}
