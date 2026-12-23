<template>
  <div class="fullscreen bg-blue text-white text-center q-pa-md flex flex-center">
    <div>
      <div style="font-size: 30vh">404</div>

      <div class="text-h2" style="opacity: 0.4">{{ t('ui.notFound') }}</div>

      <q-btn
        class="q-mt-xl"
        color="white"
        text-color="blue"
        unelevated
        :to="localeTo('home')"
        :label="t('ui.home')"
        no-caps
      />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useLocaleRoute } from 'src/composables/useLocaleRoute'

const { t } = useI18n()
const { localeTo } = useLocaleRoute()
</script>
