<template>
  <router-view />
</template>

<script setup>
import { onBeforeMount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getLocaleKeyByI18n } from 'src/i18n/locales'

const route = useRoute()

onBeforeMount(() => {
  // Quasar Meta will insert the current route tags when the SPA starts.
  document.head.querySelectorAll('[data-prerender-meta]').forEach((tag) => tag.remove())

  watch(() => route.meta.locale, (locale) => {
    document.documentElement.lang = getLocaleKeyByI18n(locale)
  }, { immediate: true })
})
</script>
