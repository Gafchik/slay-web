import { defineBoot } from '#q-app/wrappers'
import { createI18n } from 'vue-i18n'

import { DEFAULT_LOCALE, getLocaleByUrl, getLocaleKeyByI18n } from 'src/i18n/locales'
import { flattenMessages, unflattenMessages } from 'src/i18n/tree'
import { useSiteContentStore } from 'src/stores/site-content-store'

const localeFiles = import.meta.glob('../i18n/*/index.js', { import: 'default' })

const fileTexts = async (locale) => {
  const load = localeFiles[`../i18n/${locale}/index.js`]
  if (!load) return {}

  try {
    return Object.fromEntries(flattenMessages(await load()))
  } catch {
    return {}
  }
}

let i18n = null

export default defineBoot(({ app, router, store, ssrContext }) => {
  const instance = createI18n({
    legacy: false,
    locale: DEFAULT_LOCALE,
    fallbackLocale: DEFAULT_LOCALE,
    globalInjection: true,
    messages: {},
  })

  app.use(instance)

  const siteContent = useSiteContentStore(store)
  const applied = new Set()

  router.beforeEach(async (to) => {
    const locale = getLocaleByUrl(to.path)

    if (!applied.has(locale)) {
      const content = await siteContent.load(locale)
      let texts = content.texts || {}

      if (process.env.SERVER || Object.keys(texts).length === 0) {
        texts = { ...(await fileTexts(DEFAULT_LOCALE)), ...(await fileTexts(locale)), ...texts }
        siteContent.setTexts(locale, texts)
      }

      instance.global.setLocaleMessage(locale, unflattenMessages(texts))
      applied.add(locale)
    }

    instance.global.locale.value = locale
    instance.global.setPostTranslationHandler(
      'i18n-keys' in to.query
        ? (translated, key) => (typeof translated === 'string' && typeof key === 'string' ? `${translated} ⟦${key}⟧` : translated)
        : null,
    )

    if (ssrContext) {
      ssrContext.htmlLang = getLocaleKeyByI18n(locale)
    }
  })

  i18n = instance
})

export { i18n }
