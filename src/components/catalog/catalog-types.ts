export type CatalogProduct = {
  id: string
  name: string
  category: string
  priceCop: number | null
  detail: string
  specs: string[]
  imageUrls: string[]
  batteryPercent?: number
  priceShowDesde?: boolean
  color?: string
  model?: string
  storage?: string
}
