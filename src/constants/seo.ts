export const SITE_ORIGIN = 'https://www.prestigiemobile.com'
export const SITE_NAME = 'Prestigie Mobile'
export const SITE_LOCALE = 'es-CO'

/** Frase de posicionamiento: oferta + calidad + precio + ciudad. */
export const SEO_H1_LANDING =
  'Dispositivos Apple de alta calidad a bajo precio en Medellín'

export const SEO_TAGLINE = 'Calidad Premium Sin Costo Premium'

export type SeoPage = {
  readonly path: string
  readonly title: string
  readonly description: string
  readonly canonicalUrl: string
  readonly h1: string
}

function canonicalUrl(path: string): string {
  if (path === '/') return `${SITE_ORIGIN}/`
  return `${SITE_ORIGIN}${path}`
}

export const SEO_LANDING: SeoPage = {
  path: '/',
  title: 'Dispositivos Apple en Medellín | Prestigie Mobile',
  description:
    'Prestigie Mobile vende dispositivos Apple de alta calidad a bajo precio en Medellín: iPhones usados y certificados y AirPods. Calidad premium sin costo premium.',
  canonicalUrl: canonicalUrl('/'),
  h1: SEO_H1_LANDING,
}

export const SEO_IPHONES: SeoPage = {
  path: '/iphones',
  title: 'iPhones usados en Medellín | Prestigie Mobile',
  description:
    'iPhones usados y certificados en Medellín. Equipos Apple revisados, alta calidad y bajo precio en Prestigie Mobile.',
  canonicalUrl: canonicalUrl('/iphones'),
  h1: 'iPhones usados y certificados en Medellín',
}

export const SEO_AIRPODS: SeoPage = {
  path: '/airpods',
  title: 'AirPods en Medellín | Prestigie Mobile',
  description:
    'AirPods de alta calidad a bajo precio en Medellín. Audio Apple certificado y revisado en Prestigie Mobile.',
  canonicalUrl: canonicalUrl('/airpods'),
  h1: 'AirPods de alta calidad en Medellín',
}

export const SEO_LANDING_INTRO =
  'En Prestigie Mobile encuentras iPhones usados y certificados y AirPods de alta calidad, con precio accesible y atención en Medellín.'
