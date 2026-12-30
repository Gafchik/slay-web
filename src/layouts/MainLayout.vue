<script setup>
  import { useMeta } from 'quasar'
  import { useI18n } from 'vue-i18n'
  import { useRoute, useRouter } from 'vue-router'
  import { LOCALES, getRouteKeyFromName } from 'src/i18n/locales'
  import { publicConfig } from 'src/config'
  import { isPublicSeoRoute } from 'src/router/seo'
  import { useSiteContentStore } from 'src/stores/site-content-store'

  import PageHeader from 'pages/components/layout/PageHeader.vue'
  import PageFooter from 'pages/components/layout/PageFooter.vue'
  import AssistantComponent from 'pages/components/assistant/AssistantComponent.vue'
  import CookieConsent from 'pages/components/layout/CookieConsent.vue'

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n({ useScope: 'global' })
  const siteOrigin = publicConfig.siteOrigin
  const siteContent = useSiteContentStore()
  const siteName = 'Slay'
  const accountRoutes = ['login', 'registration', 'reset_password']

  function getSeoLinks() {
    const routeKey = getRouteKeyFromName(route.name)

    if (
      !siteOrigin ||
      !route.meta.seoKey ||
      route.meta.requiresAuth ||
      accountRoutes.includes(routeKey)
    ) {
      return {}
    }

    const urlFor = (name) => {
      const { href } = router.resolve({ name, params: route.params })
      return new URL(href, siteOrigin).href
    }

    const link = Object.fromEntries(
      Object.entries(LOCALES).map(([lang, locale]) => [
        lang,
        {
          rel: 'alternate',
          hreflang: lang,
          href: urlFor(`${locale.routePrefix}${routeKey}`),
        },
      ]),
    )

    link.canonical = { rel: 'canonical', href: urlFor(route.name) }
    link.xDefault = { rel: 'alternate', hreflang: 'x-default', href: link.en.href }

    return link
  }

  const buildMeta = () => {
    const { seoKey } = route.meta
    if (!seoKey) return { title: siteName }

    const titleKey = `seo.${seoKey}.title`
    const descriptionKey = `seo.${seoKey}.description`
    const translatedTitle = t(titleKey).trim()
    const translatedDescription = t(descriptionKey).trim()
    const override = siteContent.seo(route.meta.locale, getRouteKeyFromName(route.name))
    const title = override.title || (translatedTitle === titleKey ? siteName : translatedTitle || siteName)
    const description = override.description || (translatedDescription === descriptionKey ? '' : translatedDescription)

    const link = getSeoLinks()
    const meta = {}
    if (description) {
      meta.description = { name: 'description', content: description }
    }
    if ('i18n-keys' in route.query) {
      meta.robots = { name: 'robots', content: 'noindex, nofollow' }
    } else if (override.noindex || override.nofollow) {
      meta.robots = {
        name: 'robots',
        content: `${override.noindex ? 'noindex' : 'index'}, ${override.nofollow ? 'nofollow' : 'follow'}`,
      }
    }

    const url = link.canonical?.href
    if (!url) return { title, link, meta }

    Object.assign(meta, {
      ogTitle: { property: 'og:title', content: override.og_title || title },
      ogType: { property: 'og:type', content: 'website' },
      ogSiteName: { property: 'og:site_name', content: siteName },
      ogUrl: { property: 'og:url', content: url },
      ogImage: { property: 'og:image', content: new URL('/og/Slay-256.png', url).href },
      ogImageAlt: {
        property: 'og:image:alt',
        content: t('ui.imageAlt'),
      },
      twitterCard: { name: 'twitter:card', content: 'summary' },
    })

    if (override.og_description || description) {
      meta.ogDescription = { property: 'og:description', content: override.og_description || description }
    }

    const integrations = siteContent.content[route.meta.locale]?.integrations || {}
    if (integrations.gsc_verification && getRouteKeyFromName(route.name) === 'home') {
      meta.googleSiteVerification = { name: 'google-site-verification', content: integrations.gsc_verification }
    }

    const script = {}
    if (getRouteKeyFromName(route.name) === 'home') {
      const origin = new URL('/', url).href
      script.website = {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${origin}#organization`,
              name: siteName,
              url: origin,
              logo: new URL('/og/Slay-256.png', origin).href,
            },
            {
              '@type': 'WebSite',
              '@id': `${origin}#website`,
              name: siteName,
              url: origin,
              inLanguage: Object.keys(LOCALES).find((lang) => LOCALES[lang].i18n === route.meta.locale) || route.meta.locale,
              publisher: { '@id': `${origin}#organization` },
            },
          ],
        }).replace(/</g, '\\u003c'),
      }
    }

    return { title, link, meta, script }
  }

  useMeta(() => {
    const result = buildMeta()
    if (!isPublicSeoRoute(route)) {
      result.meta = { ...result.meta, robots: { name: 'robots', content: 'noindex, follow' } }
    }
    return {
      ...result,
      htmlAttr: 'i18n-keys' in route.query ? { 'data-i18n-keys': '' } : {},
    }
  })
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <PageHeader />
    <q-page-container>
      <q-no-ssr v-if="route.meta.requiresAuth">
        <router-view />
      </q-no-ssr>
      <router-view v-else />
    </q-page-container>
    <PageFooter />
    <AssistantComponent />
    <CookieConsent />
  </q-layout>
</template>

<style>

</style>
