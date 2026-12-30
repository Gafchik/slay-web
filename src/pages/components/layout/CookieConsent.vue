<script setup>
  import { computed, ref, watch } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { useRoute } from 'vue-router'
  import { useConsent } from 'src/composables/useConsent'
  import { useSiteContentStore } from 'src/stores/site-content-store'
  import { useLocaleRoute } from 'src/composables/useLocaleRoute.js'

  const { t } = useI18n()
  const route = useRoute()
  const { localeTo } = useLocaleRoute()
  const siteContent = useSiteContentStore()
  const { decision, settingsOpen, accept, decline, save } = useConsent()

  const mounted = ref(false)
  const analyticsChoice = ref(decision.value?.analytics ?? false)

  const hasTrackers = computed(() => {
    const integrations = siteContent.content[route.meta.locale]?.integrations || {}
    return Boolean(integrations.ga4_measurement_id || integrations.gtm_container_id || integrations.clarity_project_id)
  })

  const showBanner = computed(() => mounted.value && hasTrackers.value && !decision.value && !settingsOpen.value)

  watch(settingsOpen, (open) => {
    if (open) analyticsChoice.value = decision.value?.analytics ?? false
  })

  setTimeout(() => { mounted.value = true }, 0)
</script>

<template>
  <transition name="fade">
    <div v-if="showBanner" class="cookie-consent" role="dialog" :aria-label="t('consent.title')">
      <p class="cookie-consent__text">
        {{ t('consent.text') }}
        <router-link :to="localeTo('privacy_policy')">{{ t('routes.privacyPolicy') }}</router-link>
      </p>
      <div class="cookie-consent__actions">
        <q-btn flat dense no-caps class="cookie-consent__link" :label="t('consent.settings')" @click="settingsOpen = true" />
        <q-btn flat no-caps class="btn-gold cookie-consent__btn" :label="t('consent.decline')" @click="decline" />
        <q-btn unelevated no-caps class="btn-gold cookie-consent__btn" :label="t('consent.accept')" @click="accept" />
      </div>
    </div>
  </transition>

  <q-dialog v-model="settingsOpen">
    <div class="cookie-consent__dialog">
      <div class="cookie-consent__title">{{ t('consent.title') }}</div>
      <div class="cookie-consent__option">
        <q-toggle :model-value="true" disable color="amber-4" :label="t('consent.necessary')" />
        <div class="cookie-consent__hint">{{ t('consent.necessaryHint') }}</div>
      </div>
      <div class="cookie-consent__option">
        <q-toggle v-model="analyticsChoice" color="amber-4" :label="t('consent.analytics')" />
        <div class="cookie-consent__hint">{{ t('consent.analyticsHint') }}</div>
      </div>
      <div class="cookie-consent__actions cookie-consent__actions--end">
        <q-btn flat no-caps class="btn-gold cookie-consent__btn" :label="t('consent.decline')" @click="decline" />
        <q-btn unelevated no-caps class="btn-gold cookie-consent__btn" :label="t('consent.save')" @click="save(analyticsChoice)" />
      </div>
    </div>
  </q-dialog>
</template>

<style scoped lang="scss">
  .cookie-consent {
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: 96px;
    z-index: 3000;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 20px;
    border-radius: 16px;
    border: 1px solid #2E5763;
    background: #061825;
    box-shadow: 0 8px 18px 0 rgba(0, 0, 0, 0.28);
    color: #fff;

    @media (min-width: 48em) {
      left: 32px;
      right: auto;
      bottom: 32px;
      max-width: 480px;
    }

    @media (min-width: 120em) {
      max-width: 560px;
    }

    &__text {
      margin: 0;
      font-size: 0.938rem;
      line-height: 1.4;
      color: rgba(255, 255, 255, 0.8);

      a {
        color: #E4CD71;
        text-decoration: underline;
      }
    }

    &__actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;

      &--end {
        justify-content: flex-end;
        margin-top: 8px;
      }
    }

    &__btn.q-btn {
      padding: 8px 24px;
      font-size: 1rem;
    }

    &__link.q-btn {
      margin-right: auto;
      color: rgba(255, 255, 255, 0.7);
      text-decoration: underline;

      :deep(.q-focus-helper) {
        display: none;
      }
    }

    &__dialog {
      width: 460px;
      max-width: 92vw;
      padding: 24px;
      border-radius: 16px;
      border: 1px solid #2E5763;
      background: #061825;
      color: #fff;
    }

    &__title {
      margin-bottom: 16px;
      font-size: 1.25rem;
      font-weight: 700;
    }

    &__option {
      padding: 12px 0;
      border-top: 1px solid rgba(46, 87, 99, 0.6);
    }

    &__hint {
      padding-left: 52px;
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.6);
    }
  }

  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.2s;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
