export const LOCALE_STORAGE_KEY = 'app-locale'

export const DEFAULT_LOCALE = 'en'

export const LOCALES = {
  en: {
    i18n: 'en',
    intl: 'en-US',
    url: '',
    routePrefix: 'en_',
    label: 'English',
  },
  ru: {
    i18n: 'ru',
    intl: 'ru-RU',
    url: 'ru',
    routePrefix: 'ru_',
    label: 'Русский',
  },
  uk: {
    i18n: 'ua',
    intl: 'uk-UA',
    url: 'ua', // если хочешь URL именно /ua
    routePrefix: 'uk_',
    label: 'Українська',
  },
  it: {
    i18n: 'it',
    intl: 'it-IT',
    url: 'it',
    routePrefix: 'it_',
    label: 'Italiano',
  },
  de: {
    i18n: 'de',
    intl: 'de-DE',
    url: 'de',
    routePrefix: 'de_',
    label: 'Deutsch',
  },
  fr: {
    i18n: 'fr',
    intl: 'fr-FR',
    url: 'fr',
    routePrefix: 'fr_',
    label: 'Français',
  },
  es: {
    i18n: 'es',
    intl: 'es-ES',
    url: 'es',
    routePrefix: 'es_',
    label: 'Español',
  },
}

export const getLocaleByUrl = (path) => {
  const firstSegment = path.split('/').filter(Boolean)[0]

  const matched = Object.values(LOCALES).find(
    (locale) => locale.url && locale.url === firstSegment
  )

  return matched ? matched.i18n : DEFAULT_LOCALE
}

export const getRoutePrefixByPath = (path) => {
  const locale = getLocaleByUrl(path)

  const matched = Object.values(LOCALES).find(
    (item) => item.i18n === locale
  )

  return matched?.routePrefix || LOCALES.en.routePrefix
}

const browserLanguages = () => {
  if (typeof navigator === 'undefined') return []
  return navigator.languages?.length ? navigator.languages : [navigator.language].filter(Boolean)
}

export const detectBrowserLocale = () => {
  for (const language of browserLanguages()) {
    const key = language.split('-')[0].toLowerCase()
    if (LOCALES[key]?.i18n) return LOCALES[key].i18n
  }
  return DEFAULT_LOCALE
}

export const getUrlByI18nLocale = (locale) => {
  const matched = Object.values(LOCALES).find(
    (item) => item.i18n === locale
  )

  return matched?.url || ''
}

export const getRouteNameByPath = (path, routeKey) => {
  const routePrefix = getRoutePrefixByPath(path)
  return `${routePrefix}${routeKey}`
}

export const getLocaleKeyByI18n = (locale) => {
  const matched = Object.entries(LOCALES).find(
    ([, item]) => item.i18n === locale
  )

  return matched?.[0] || 'en'
}

export const getRouteKeyFromName = (routeName = '') => {
  if (!routeName || typeof routeName !== 'string') return ''

  const matchedPrefix = Object.values(LOCALES).find(
    (locale) => routeName.startsWith(locale.routePrefix)
  )

  if (!matchedPrefix) return routeName

  return routeName.replace(matchedPrefix.routePrefix, '')
}

export const getIntlLocaleByI18n = (locale) => {
  if (locale === 'es') {
    const spanish = browserLanguages().find(lang => /^es-(?:[a-z]{2}|\d{3})$/i.test(lang))
    if (spanish) return spanish
  }
  const matched = Object.values(LOCALES).find(
    item => item.i18n === locale
  )

  return matched?.intl || LOCALES.en.intl
}
