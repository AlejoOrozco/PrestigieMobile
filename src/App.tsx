import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import {
  pathFromView,
  viewFromPath,
  type AppView,
} from './constants/app-routes'
import { SEO_AIRPODS, SEO_IPHONES, SEO_LANDING } from './constants/seo'
import { usePageSeo } from './hooks/use-page-seo'
import { LandingPage } from './pages/LandingPage'

const ProductsIphonesTestPage = lazy(() =>
  import('./pages/ProductsIphonesTestPage').then((module) => ({
    default: module.ProductsIphonesTestPage,
  })),
)
const ProductsTestPage = lazy(() =>
  import('./pages/ProductsTestPage').then((module) => ({
    default: module.ProductsTestPage,
  })),
)

const SEO_BY_VIEW = {
  landing: SEO_LANDING,
  'products-iphones': SEO_IPHONES,
  'products-airpods': SEO_AIRPODS,
} as const

function scrollToRecursosAfterNav(): void {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.getElementById('recursos')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  })
}

function CatalogFallback() {
  return <div className="min-h-[100dvh] bg-black" />
}

function App() {
  const [view, setView] = useState<AppView>(() =>
    viewFromPath(window.location.pathname),
  )

  usePageSeo(SEO_BY_VIEW[view])

  useEffect(() => {
    const onPopState = () => {
      setView(viewFromPath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((nextView: AppView) => {
    const nextPath = pathFromView(nextView)
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }
    setView(nextView)
    window.scrollTo(0, 0)
  }, [])

  const openProducts = useCallback(
    (category: 'airpods' | 'iphones') => {
      navigate(category === 'iphones' ? 'products-iphones' : 'products-airpods')
    },
    [navigate],
  )

  if (view === 'products-airpods') {
    return (
      <Suspense fallback={<CatalogFallback />}>
        <ProductsTestPage
          onInicio={() => navigate('landing')}
          onRecursos={() => {
            navigate('landing')
            scrollToRecursosAfterNav()
          }}
          onOpenProducts={openProducts}
        />
      </Suspense>
    )
  }

  if (view === 'products-iphones') {
    return (
      <Suspense fallback={<CatalogFallback />}>
        <ProductsIphonesTestPage
          onInicio={() => navigate('landing')}
          onRecursos={() => {
            navigate('landing')
            scrollToRecursosAfterNav()
          }}
          onOpenProducts={openProducts}
        />
      </Suspense>
    )
  }

  return (
    <LandingPage
      onViewProducts={() => navigate('products-airpods')}
      onViewIphoneProducts={() => navigate('products-iphones')}
      onOpenProducts={openProducts}
    />
  )
}

export default App
