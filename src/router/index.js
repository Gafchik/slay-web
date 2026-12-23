import { defineRouter } from '#q-app/wrappers'
import {
  getLocaleByUrl,
  getRoutePrefixByPath,
  detectBrowserLocale,
  getUrlByI18nLocale
} from 'src/i18n/locales'
import {
  createRouter,
  createMemoryHistory,
  createWebHistory,
  createWebHashHistory,
} from 'vue-router'
import routes from './routes'
import { useAuthStore } from 'src/stores/auth-store'
import { i18n } from 'boot/i18n'

const LOCALE_STORAGE_KEY = 'app-locale'

export default defineRouter(function () {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  })

  Router.beforeEach(async (to, from, next) => {
    const currentLocale = getLocaleByUrl(to.path)
    const localePrefix = getRoutePrefixByPath(to.path)

    if (!process.env.SERVER) {
      if (to.path === '/auth/callback') {
        const url = getUrlByI18nLocale(localStorage.getItem(LOCALE_STORAGE_KEY))
        if (url) {
          return next({ path: `/${url}/auth/callback`, query: to.query, hash: to.hash, replace: true })
        }
      }
      if (to.path === '/' && !to.redirectedFrom && !from.name) {
        const preferred = localStorage.getItem(LOCALE_STORAGE_KEY) || detectBrowserLocale()
        const url = getUrlByI18nLocale(preferred)
        if (url) {
          return next({ path: `/${url}`, query: to.query, hash: to.hash, replace: true })
        }
      }
      localStorage.setItem(LOCALE_STORAGE_KEY, currentLocale)
    }

    i18n.global.locale.value = currentLocale
    const authStore = useAuthStore()
    const isAuthenticated = await authStore.checkAuth()

    if (
      (to.name === `${localePrefix}login` ||
        to.name === `${localePrefix}registration`) &&
      isAuthenticated
    ) {
      next({ name: `${localePrefix}home` })
      return
    }

    if (to.meta.requiresAuth && !isAuthenticated) {
      next({ name: `${localePrefix}login` })
      return
    }

    next()
  })

  return Router
})
