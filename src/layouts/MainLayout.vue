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
    if (!seoKey) return { title: 'Slay' }

    const title = t(`seo.${seoKey}.title`) || 'Slay'
    const description = t(`seo.${seoKey}.description`)

    const link = getSeoLinks()
    if (!description) return { title, link }

    return {
      title,
      link,
      meta: {
        description: { name: 'description', content: description },
        ogTitle: { property: 'og:title', content: title },
        ogDescription: { property: 'og:description', content: description },
      },
    }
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
