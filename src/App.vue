<template>
  <router-view />
</template>

<script setup>
import { onBeforeMount, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { detectBrowserLocale, getLocaleKeyByI18n, getUrlByI18nLocale, LOCALE_STORAGE_KEY } from 'src/i18n/locales'
import { useAuthStore } from 'stores/auth-store.js'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

onMounted(() => {
  authStore.markHydrated()

  if (route.path === '/' && !route.redirectedFrom) {
    const url = getUrlByI18nLocale(localStorage.getItem(LOCALE_STORAGE_KEY) || detectBrowserLocale())
    if (url) {
      router.replace({ path: `/${url}`, query: route.query, hash: route.hash })
    }
  }
})

onBeforeMount(() => {
  // Quasar Meta will insert the current route tags when the SPA starts.
  document.head.querySelectorAll('[data-prerender-meta]').forEach((tag) => tag.remove())

  watch(() => route.meta.locale, (locale) => {
    document.documentElement.lang = getLocaleKeyByI18n(locale)
  }, { immediate: true })
})
</script>
