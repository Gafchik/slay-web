import { defineBoot } from '#q-app/wrappers'
import { watch } from 'vue'
import { useConsent } from 'src/composables/useConsent'
import { useSiteContentStore } from 'src/stores/site-content-store'
import { getLocaleByUrl, getRouteKeyFromName } from 'src/i18n/locales'

const PRIVATE_ROUTES = new Set(['login', 'registration', 'reset_password', 'profile', 'thanks', 'thank_you', 'auth_callback'])

const isPrivate = (route) =>
  Boolean(route.meta.requiresAuth) || PRIVATE_ROUTES.has(getRouteKeyFromName(route.name)) || route.path.includes('/auth/')

const loadScript = (src) => {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

export default defineBoot(({ router, store }) => {
  const { decision } = useConsent()
  const siteContent = useSiteContentStore(store)
  const state = { gtag: null, gtm: null, clarity: null }

  const integrations = () => {
    const locale = getLocaleByUrl(router.currentRoute.value.path)
    return siteContent.content[locale]?.integrations || {}
  }

  const start = () => {
    const { ga4_measurement_id: ga4, gtm_container_id: gtm, clarity_project_id: clarity } = integrations()
    window.dataLayer = window.dataLayer || []

    if ((ga4 || gtm) && !state.gtag && !state.gtm) {
      window.gtag = function () { window.dataLayer.push(arguments) }
      window.gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      })

      if (gtm) {
        window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
        loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtm)}`)
        state.gtm = gtm
      } else {
        window.gtag('js', new Date())
        window.gtag('config', ga4, { send_page_view: false })
        loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4)}`)
        state.gtag = ga4
      }
    }

    if (clarity && !state.clarity) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments) }
      loadScript(`https://www.clarity.ms/tag/${encodeURIComponent(clarity)}`)
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
      state.clarity = clarity
    }
  }

  const stop = () => {
    if (state.gtag || state.gtm) {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
      if (state.gtag) window[`ga-disable-${state.gtag}`] = true
    }
    if (state.clarity) {
      window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
      window.clarity?.('consent', false)
    }
  }

  const trackPage = (route) => {
    if (isPrivate(route)) return
    const page = { page_location: location.origin + route.path, page_path: route.path, page_title: document.title }
    if (state.gtag) window.gtag('event', 'page_view', page)
    if (state.gtm) window.dataLayer.push({ event: 'page_view', ...page })
  }

  const sync = (route) => {
    if (decision.value?.analytics && !isPrivate(route)) {
      start()
      if (state.gtag) window[`ga-disable-${state.gtag}`] = false
    } else if (decision.value && !decision.value.analytics) {
      stop()
    }
  }

  router.afterEach((to) => {
    sync(to)
    setTimeout(() => trackPage(to), 0)
  })

  watch(() => decision.value?.analytics, () => {
    const route = router.currentRoute.value
    const wasRunning = Boolean(state.gtag || state.gtm)
    sync(route)
    if (decision.value?.analytics && !wasRunning) trackPage(route)
  })

})
