const FLUSH_INTERVAL_MS = 60 * 1000
const MAX_NOT_FOUND = 500

const apiUrl = () => process.env.API_INTERNAL_URL || process.env.API_PUBLIC_URL || 'http://127.0.0.1:8000/api'
const token = () => process.env.SITE_SERVICE_TOKEN || ''

const redirectHits = new Map()
const notFound = new Map()

export const serviceEnabled = () => token() !== ''

export const fetchService = (path, options = {}) => fetch(`${apiUrl()}${path}`, {
  signal: AbortSignal.timeout(3000),
  ...options,
  headers: {
    accept: 'application/json',
    'content-type': 'application/json',
    authorization: `Bearer ${token()}`,
    ...options.headers,
  },
})

export const recordRedirectHit = (id) => {
  redirectHits.set(id, (redirectHits.get(id) || 0) + 1)
}

export const recordNotFound = (path, referrer) => {
  if (!notFound.has(path) && notFound.size >= MAX_NOT_FOUND) return
  const entry = notFound.get(path) || { path, hits: 0, referrer: null }
  entry.hits += 1
  entry.referrer = referrer || entry.referrer
  notFound.set(path, entry)
}

const flush = async () => {
  if (!serviceEnabled() || (redirectHits.size === 0 && notFound.size === 0)) return

  const body = {
    redirects: Object.fromEntries(redirectHits),
    not_found: [...notFound.values()],
  }
  redirectHits.clear()
  notFound.clear()

  try {
    await fetchService('/site/report', { method: 'POST', body: JSON.stringify(body) })
  } catch (err) {
    console.error('site report failed', err.message)
  }
}

let timer = null

export const startReporter = () => {
  if (timer || !serviceEnabled()) return
  timer = setInterval(flush, FLUSH_INTERVAL_MS)
  timer.unref()
}

const SYNC_RETRY_MS = 30 * 1000
const SYNC_INTERVAL_MS = 60 * 60 * 1000

const syncTexts = async () => {
  try {
    const response = await fetchService('/site/texts/sync', { method: 'POST', signal: AbortSignal.timeout(60000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const { data } = await response.json()
    console.log(`site texts synced: ${data.created} new, ${data.missing} missing in code`)
    setTimeout(syncTexts, SYNC_INTERVAL_MS).unref()
  } catch (err) {
    console.error('site texts sync failed, retrying', err.message)
    setTimeout(syncTexts, SYNC_RETRY_MS).unref()
  }
}

let syncStarted = false

export const startTextSync = () => {
  if (syncStarted || !serviceEnabled()) return
  syncStarted = true
  setTimeout(syncTexts, 5000).unref()
}
