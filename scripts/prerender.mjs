import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { loadEnv, preview } from 'vite'
import { createMemoryHistory, createRouter } from 'vue-router'
import { LOCALES, getLocaleKeyByI18n } from '../src/i18n/locales.js'
import routes from '../src/router/routes.js'
import { isPublicSeoRoute } from '../src/router/seo.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist', 'spa')
const shellPath = join(dist, 'spa.html')
const shell = await readFile(shellPath, 'utf8').catch((error) => {
  if (error.code !== 'ENOENT') throw error
  return readFile(join(dist, 'index.html'), 'utf8')
})
const { VITE_SITE_ORIGIN } = loadEnv('production', root)
const site = URL.canParse(VITE_SITE_ORIGIN) ? new URL(VITE_SITE_ORIGIN) : null

if (!site || !['http:', 'https:'].includes(site.protocol)) {
  throw new Error('Set VITE_SITE_ORIGIN to the public site origin before building static pages.')
}

const router = createRouter({ history: createMemoryHistory(), routes })
const publicRoutes = router.getRoutes().filter(isPublicSeoRoute)
  .map(({ name }) => router.resolve({ name }))
  .sort((a, b) => a.path.localeCompare(b.path))

async function renderPage(context, localOrigin, route) {
  const page = await context.newPage()
  const runtimeErrors = []
  page.on('pageerror', (error) => runtimeErrors.push(error))

  try {
    const canonical = new URL(route.href, site).href
    const response = await page.goto(new URL(route.href, localOrigin).href, {
      waitUntil: 'domcontentloaded',
    })
    if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`)

    await page.waitForFunction(({ canonical, languageCount }) => {
      const canonicalLinks = document.head.querySelectorAll('link[rel="canonical"]')
      return canonicalLinks.length === 1 && canonicalLinks[0].href === canonical &&
        document.head.querySelectorAll('link[rel="alternate"][hreflang]').length ===
          languageCount + 1 &&
        Boolean(document.querySelector('#q-app[data-v-app] .q-page')?.textContent.trim())
    }, { canonical, languageCount: Object.keys(LOCALES).length }, { timeout: 15000 })

    if (runtimeErrors.length) throw runtimeErrors[0]

    const language = getLocaleKeyByI18n(route.meta.locale)
    const html = await page.evaluate(({ shell, language }) => {
      const output = new DOMParser().parseFromString(shell, 'text/html')
      output.documentElement.lang = language
      output.title = document.title
      output.querySelector('#q-app').innerHTML = document.querySelector('#q-app').innerHTML

      for (const tag of document.head.querySelectorAll('[data-qmeta]')) {
        const copy = output.importNode(tag, true)
        copy.setAttribute('data-prerender-meta', '')
        output.head.append(copy)
      }

      return '<!doctype html>\n' + output.documentElement.outerHTML
    }, { shell, language })

    return { path: route.path, canonical, html }
  } catch (error) {
    throw new Error(`Could not prerender ${route.path}: ${runtimeErrors[0]?.message || error.message}`, {
      cause: error,
    })
  } finally {
    await page.close()
  }
}

const server = await preview({
  root,
  configFile: false,
  build: { outDir: dist },
  preview: { host: '127.0.0.1', port: 0, open: false },
})

let browser
const pages = []
try {
  const localOrigin = `http://127.0.0.1:${server.httpServer.address().port}`
  browser = await chromium.launch({ channel: process.env.PRERENDER_CHROMIUM_CHANNEL || undefined })
  const context = await browser.newContext({ locale: 'en-US', reducedMotion: 'reduce' })

  await context.route('**/*', (intercepted) => {
    const url = new URL(intercepted.request().url())
    if (url.origin === localOrigin) return intercepted.continue()

    // Pricing fetches live amounts after the SPA starts. No rates are baked into the HTML.
    if (url.pathname.endsWith('/billing/get-prices')) {
      return intercepted.fulfill({ json: { data: [] } })
    }

    return intercepted.abort()
  })

  for (const route of publicRoutes) {
    pages.push(await renderPage(context, localOrigin, route))
  }
} finally {
  try {
    await browser?.close()
  } finally {
    await server.close()
  }
}

await writeFile(shellPath, shell)
for (const page of pages) {
  const filename = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  const destination = join(dist, filename)
  await mkdir(dirname(destination), { recursive: true })
  await writeFile(destination, page.html)
}

const urls = pages.map(({ canonical }) => `  <url><loc>${canonical.replaceAll('&', '&amp;')}</loc></url>`)
await writeFile(join(dist, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n'))

console.log(`Prerendered ${pages.length} public pages in ${dist}`)
