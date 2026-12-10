import { getRouteKeyFromName } from '../i18n/locales.js'

const accountRoutes = new Set(['login', 'registration', 'reset_password'])

export function isPublicSeoRoute(route) {
  return Boolean(
    route.meta.seoKey &&
    !route.meta.requiresAuth &&
    !accountRoutes.has(getRouteKeyFromName(route.name)),
  )
}
