export type AppView = 'landing' | 'products-airpods' | 'products-iphones'

export const APP_PATHS: Record<AppView, string> = {
  landing: '/',
  'products-iphones': '/iphones',
  'products-airpods': '/airpods',
}

export function viewFromPath(pathname: string): AppView {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === APP_PATHS['products-iphones']) return 'products-iphones'
  if (normalized === APP_PATHS['products-airpods']) return 'products-airpods'
  return 'landing'
}

export function pathFromView(view: AppView): string {
  return APP_PATHS[view]
}
