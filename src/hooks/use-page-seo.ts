import { useEffect } from 'react'
import { SITE_LOCALE, type SeoPage } from '../constants/seo'

function upsertMeta(
  selector: string,
  attr: 'name' | 'property',
  key: string,
  content: string,
): void {
  const existing = document.head.querySelector(selector)
  const meta =
    existing instanceof HTMLMetaElement ? existing : document.createElement('meta')

  if (!(existing instanceof HTMLMetaElement)) {
    meta.setAttribute(attr, key)
    document.head.appendChild(meta)
  }

  meta.setAttribute('content', content)
}

function upsertCanonical(href: string): void {
  const existing = document.head.querySelector('link[rel="canonical"]')
  const link =
    existing instanceof HTMLLinkElement ? existing : document.createElement('link')

  if (!(existing instanceof HTMLLinkElement)) {
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }

  link.setAttribute('href', href)
}

export function usePageSeo(page: SeoPage): void {
  useEffect(() => {
    document.title = page.title
    document.documentElement.lang = SITE_LOCALE
    upsertMeta('meta[name="description"]', 'name', 'description', page.description)
    upsertCanonical(page.canonicalUrl)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', page.title)
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      page.description,
    )
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', page.canonicalUrl)
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', page.title)
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      page.description,
    )
  }, [page])
}
