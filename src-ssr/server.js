import Fastify from 'fastify'
import middie from '@fastify/middie'
import fastifyStatic from '@fastify/static'
import compress from '@fastify/compress'
import {
  defineSsrCreate,
  defineSsrInjectDevMiddleware,
  defineSsrListen,
  defineSsrClose,
  defineSsrServeStaticContent,
  defineSsrRenderPreloadTag,
} from '#q-app/wrappers'

export const create = defineSsrCreate(async () => {
  const app = Fastify({ logger: false, trustProxy: true })

  await app.register(middie)

  if (process.env.PROD) {
    await app.register(compress, { global: true })
  }

  app.get('/healthz', async () => ({ status: 'ok' }))

  return app
})

export const injectDevMiddleware = defineSsrInjectDevMiddleware(({ app }) => {
  return (middleware) => {
    app.use(middleware)
  }
})

export const listen = defineSsrListen(async ({ app, port }) => {
  await app.listen({ port, host: process.env.HOST || '0.0.0.0' })

  if (process.env.PROD) {
    console.log(`Server listening at port ${port}`)
  }

  return app
})

export const close = defineSsrClose(({ listenResult }) => {
  return listenResult.close()
})

const maxAge = process.env.DEV ? 0 : 1000 * 60 * 60 * 24 * 30

export const serveStaticContent = defineSsrServeStaticContent(({ app, resolve }) => {
  return ({ urlPath = '/', pathToServe = '.', opts = {} }) => {
    app.register(fastifyStatic, {
      root: resolve.public(pathToServe),
      prefix: resolve.urlPath(urlPath),
      decorateReply: false,
      wildcard: false,
      maxAge,
      ...opts,
    })
  }
})

const preloadTags = [
  [/\.js$/, (file) => `<link rel="modulepreload" href="${file}" crossorigin>`],
  [/\.css$/, (file) => `<link rel="stylesheet" href="${file}" crossorigin>`],
  [/\.woff$/, (file) => `<link rel="preload" href="${file}" as="font" type="font/woff" crossorigin>`],
  [/\.woff2$/, (file) => `<link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`],
]

export const renderPreloadTag = defineSsrRenderPreloadTag((file) => {
  const match = preloadTags.find(([pattern]) => pattern.test(file))
  return match ? match[1](file) : ''
})
