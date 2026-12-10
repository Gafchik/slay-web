<script setup>
  import { useMeta } from 'quasar'
  import { useI18n } from 'vue-i18n'
  import { useRoute, useRouter } from 'vue-router'
  import { LOCALES, getRouteKeyFromName } from 'src/i18n/locales'

  import PageHeader from 'pages/components/layout/PageHeader.vue'
  import PageFooter from 'pages/components/layout/PageFooter.vue'
  import AssistantComponent from 'pages/components/assistant/AssistantComponent.vue'

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n({ useScope: 'global' })
  const siteOrigin = import.meta.env.VITE_SITE_ORIGIN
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

  useMeta(() => {
    const { seoKey } = route.meta
    if (!seoKey) return { title: siteName }

    const titleKey = `seo.${seoKey}.title`
    const descriptionKey = `seo.${seoKey}.description`
    const translatedTitle = t(titleKey).trim()
    const translatedDescription = t(descriptionKey).trim()
    const title = translatedTitle === titleKey ? siteName : translatedTitle || siteName
    const description = translatedDescription === descriptionKey ? '' : translatedDescription

    const link = getSeoLinks()
    const meta = {}
    if (description) {
      meta.description = { name: 'description', content: description }
    }

    const url = link.canonical?.href
    if (!url) return { title, link, meta }

    Object.assign(meta, {
      ogTitle: { property: 'og:title', content: title },
      ogType: { property: 'og:type', content: 'website' },
      ogSiteName: { property: 'og:site_name', content: siteName },
      ogUrl: { property: 'og:url', content: url },
      ogImage: { property: 'og:image', content: new URL('/og/Slay-256.png', url).href },
      ogImageAlt: {
        property: 'og:image:alt',
        content: 'Slay desktop app showing the Projects Manager and a list of projects',
      },
      twitterCard: { name: 'twitter:card', content: 'summary_large_image' },
    })

    if (description) {
      meta.ogDescription = { property: 'og:description', content: description }
    }

    const script = {}
    if (route.path === '/') {
      script.website = {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteName,
          url,
        }),
      }
    }

    return { title, link, meta, script }
  })
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <PageHeader />
    <q-page-container>
      <router-view />
    </q-page-container>
    <PageFooter />
    <AssistantComponent />
  </q-layout>
</template>

<style>

</style>
