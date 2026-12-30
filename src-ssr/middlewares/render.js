import { defineSsrMiddleware } from '#q-app/wrappers'
import { recordNotFound } from '../site-api.js'

const configScript = (config) => {
  const json = JSON.stringify(config || {}).replace(/</g, '\\u003c')
  return `<script>window.__SLAY_CONFIG__=${json}</script>`
}

export default defineSsrMiddleware(({ app, resolve, render, serve }) => {
  app.get(resolve.urlPath('*'), async (request, reply) => {
    const ssrContext = { req: request.raw, res: reply.raw }

    try {
      const html = await render(ssrContext)

      if (ssrContext.statusCode === 404) {
        recordNotFound(new URL(request.url, 'http://placeholder').pathname, request.headers.referer)
      }

      return reply
        .code(ssrContext.statusCode || 200)
        .type('text/html; charset=utf-8')
        .send(
          html
            .replace(/<html lang=[^\s>]+/, `<html lang=${ssrContext.htmlLang || 'en'}`)
            .replace('</head>', `${configScript(ssrContext.slayConfig)}</head>`),
        )
    } catch (err) {
      if (err.url) {
        return reply.redirect(err.url, err.code || 302)
      }

      if (err.code === 404) {
        return reply.code(404).type('text/html; charset=utf-8').send('404 | Page Not Found')
      }

      if (process.env.DEV) {
        reply.hijack()
        serve.error({ err, req: request.raw, res: reply.raw })
        return
      }

      console.error(`SSR render failed for ${request.url}:`, err?.stack || err)
      return reply.code(500).type('text/html; charset=utf-8').send('500 | Internal Server Error')
    }
  })
})
