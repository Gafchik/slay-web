import { readFileSync } from 'node:fs'
import { defineSsrMiddleware } from '#q-app/wrappers'

const CONTENT_TTL_MS = 60 * 1000

const readJson = (resolve, file, fallback) => {
  try {
    return JSON.parse(readFileSync(resolve.root(file), 'utf-8'))
  } catch {
    return fallback
  }
}

const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const createContentLoader = (apiUrl, locales) => {
  let cached = { at: 0, value: { hidden: new Set(), robotsExtra: '' } }

  return async () => {
    if (Date.now() - cached.at < CONTENT_TTL_MS) return cached.value

    const hidden = new Set()
    let robotsExtra = ''
    await Promise.all(Object.entries(locales).map(async ([lang, i18n]) => {
      try {
        const response = await fetch(`${apiUrl}/site/content?locale=${i18n}`, { signal: AbortSignal.timeout(2000) })
        const { data } = await response.json()
        Object.entries(data?.seo || {}).forEach(([page, seo]) => {
          if (seo.noindex) hidden.add(`${page}:${lang}`)
        })
        if (lang === 'en') robotsExtra = data?.settings?.robots_extra || ''
      } catch {
        return
      }
    }))

    cached = { at: Date.now(), value: { hidden, robotsExtra } }
    return cached.value
  }
}

const buildSitemap = (origin, pages, hidden) => {
  const absolute = (path) => escapeXml(new URL(path, origin).href)

  const urls = pages.flatMap(({ key, alternates }) => {
    const visible = Object.entries(alternates).filter(([lang]) => !hidden.has(`${key}:${lang}`))
    const links = visible
      .map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${absolute(path)}"/>`)
      .concat(visible.some(([lang]) => lang === 'en')
        ? [`<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(alternates.en)}"/>`]
        : [])
      .join('')

    return visible.map(([, path]) => `<url><loc>${absolute(path)}</loc>${links}</url>`)
  })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

const buildRobots = (origin, indexable, extra) => {
  if (!indexable) {
    return 'User-agent: *\nDisallow: /\n'
  }

  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /*profile',
    'Disallow: /*thank-you',
    'Disallow: /*auth/callback',
    ...extra.split('\n').map((line) => line.trim()).filter((line) => /^(Allow|Disallow): \/\S*$/.test(line)),
    '',
    `Sitemap: ${new URL('/sitemap.xml', origin).href}`,
    '',
  ].join('\n')
}

export default defineSsrMiddleware(({ app, resolve }) => {
  const origin = process.env.SITE_ORIGIN || 'http://localhost:3000'
  const indexable = process.env.SITE_INDEXABLE !== 'false'
  const apiUrl = process.env.API_INTERNAL_URL || process.env.API_PUBLIC_URL || 'http://127.0.0.1:8000/api'
  const { locales = {}, pages = [] } = readJson(resolve, 'seo-pages.json', {})
  const loadContent = createContentLoader(apiUrl, locales)
  const messages = JSON.stringify(readJson(resolve, 'messages.json', {}))
  const headings = JSON.stringify(readJson(resolve, 'headings.json', {}))

  app.get(resolve.urlPath('/sitemap.xml'), async (request, reply) => {
    const sitemap = buildSitemap(origin, pages, (await loadContent()).hidden)
    return reply.type('application/xml; charset=utf-8').header('cache-control', 'public, max-age=300').send(sitemap)
  })

  app.get(resolve.urlPath('/robots.txt'), async (request, reply) => {
    const robots = buildRobots(origin, indexable, (await loadContent()).robotsExtra)
    return reply.type('text/plain; charset=utf-8').header('cache-control', 'public, max-age=300').send(robots)
  })

  app.get(resolve.urlPath('/_site/messages.json'), (request, reply) => {
    reply.type('application/json; charset=utf-8').header('x-robots-tag', 'noindex').send(messages)
  })

  app.get(resolve.urlPath('/_site/headings.json'), (request, reply) => {
    reply.type('application/json; charset=utf-8').header('x-robots-tag', 'noindex').send(headings)
  })

  if (!indexable) {
    app.addHook('onSend', async (request, reply, payload) => {
      reply.header('x-robots-tag', 'noindex, nofollow')
      return payload
    })
  }
})
