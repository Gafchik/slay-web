import { defineSsrMiddleware } from '#q-app/wrappers'
import { fetchService, recordRedirectHit, serviceEnabled, startReporter, startTextSync } from '../site-api.js'

const REFRESH_MS = 60 * 1000
const KEPT_PARAMS = /^(utm_[a-z_]+|gclid|fbclid|msclkid|ref)$/i
const SKIPPED_PREFIXES = ['/assets/', '/_site/', '/healthz']

const normalizePath = (pathname) => {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

const withKeptParams = (target, search) => {
  const params = new URLSearchParams(search)
  const kept = [...params.entries()].filter(([name]) => KEPT_PARAMS.test(name))
  if (kept.length === 0) return target

  const url = new URL(target, 'http://placeholder')
  kept.forEach(([name, value]) => url.searchParams.set(name, value))
  return target.startsWith('/') ? `${url.pathname}${url.search}` : url.href
}

export default defineSsrMiddleware(({ app }) => {
  if (!serviceEnabled()) return

  startReporter()
  startTextSync()

  let redirects = {}
  let loadedAt = 0
  let loading = null

  const load = async () => {
    try {
      const response = await fetchService('/site/redirects')
      if (response.ok) {
        redirects = (await response.json()).data || {}
      }
    } catch (err) {
      console.error('redirects load failed', err.message)
    } finally {
      loadedAt = Date.now()
      loading = null
    }
  }

  app.addHook('onRequest', async (request, reply) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') return

    const url = new URL(request.url, 'http://placeholder')
    if (SKIPPED_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) return

    if (Date.now() - loadedAt > REFRESH_MS) {
      loading = loading || load()
      if (loadedAt === 0) await loading
    }

    let path
    try {
      path = normalizePath(decodeURIComponent(url.pathname))
    } catch {
      return
    }

    const rule = redirects[path]
    if (!rule) return

    recordRedirectHit(rule.id)

    if (rule.status === 410) {
      return reply.code(410).type('text/html; charset=utf-8').send('410 | Gone')
    }

    return reply.redirect(withKeptParams(rule.to, url.search), rule.status)
  })
})
