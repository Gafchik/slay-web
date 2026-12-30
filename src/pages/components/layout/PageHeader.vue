<script setup>
  import { ref, onMounted, onBeforeUnmount, watch, computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { useI18n } from 'vue-i18n'
  import { useQuasar } from 'quasar'
  import { storeToRefs } from 'pinia'
  import { useLocaleRoute } from 'src/composables/useLocaleRoute.js'
  import { useAuthStore } from 'src/stores/auth-store.js'

  import AppLanguageSwitcher from 'pages/components/layout/AppLanguageSwitcher.vue'

  import Logotype from 'assets/images/Logotype.svg'

  const { t } = useI18n()
  const { localeTo, localeRouteName } = useLocaleRoute()

  const $q = useQuasar()
  const authStore = useAuthStore()
  const { showLoggedIn } = storeToRefs(authStore)

  const route = useRoute()
  const isHeaderScrolled = ref(false)
  const isMobileMenuOpen = ref(false)
  const isMobileFeaturesOpen = ref(false)
  const isFeaturesMenuOpen = ref(false)

  const isLoginRoute = computed(() => route.name === localeRouteName('login'))
  const isRegistrationRoute = computed(() => route.name === localeRouteName('registration'))
  const isProjectsManagerRoute = computed(() => route.name === localeRouteName('projects_manager'))
  const isLauncherWorkspaceRoute = computed(() => route.name === localeRouteName('launcher_workspace'))
  const isConsoleAliasRoute = computed(() => route.name === localeRouteName('console_alias'))
  const isPasswordsRoute = computed(() => route.name === localeRouteName('passwords'))
  const isServersRoute = computed(() => route.name === localeRouteName('servers'))
  const isDatabaseRoute = computed(() => route.name === localeRouteName('database'))
  const isFeaturesRoute = computed(() =>
    isProjectsManagerRoute.value ||
    isLauncherWorkspaceRoute.value ||
    isConsoleAliasRoute.value ||
    isPasswordsRoute.value ||
    isServersRoute.value ||
    isDatabaseRoute.value
  )
  const isPricingRoute = computed(() => route.name === localeRouteName('pricing'))
  const isFaqRoute = computed(() => route.name === localeRouteName('faq'))
  const isDesktop = computed(() => $q.screen.width >= 1240)
  const mobileMenuWidth = computed(() => Math.min($q.screen.width, 360))
  const accountRoute = computed(() => showLoggedIn.value ? 'profile' : 'login')
  const accountLabel = computed(() => t(showLoggedIn.value ? 'buttons.profile' : 'buttons.login'))

  const updateHeaderBackground = () => {
    isHeaderScrolled.value = window.scrollY > 20
  }

  const closeMobileMenu = () => {
    isMobileMenuOpen.value = false
    isMobileFeaturesOpen.value = false
  }

  onMounted(() => {
    updateHeaderBackground()

    window.addEventListener('scroll', updateHeaderBackground, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateHeaderBackground)
  })

  watch(() => route.fullPath, closeMobileMenu)

  watch(isDesktop, (desktop) => {
    if (desktop) closeMobileMenu()
  })
</script>

<template>
  <q-header :class="{ 'q-header--scrolled': isHeaderScrolled }">
    <q-toolbar class="flex justify-between q-py-none">
      <q-toolbar-title>
        <router-link class="flex items-center btn-logo" :to="localeTo('home')">
          <img :src="Logotype" alt="" height="125" width="451" class="q-mr-md"/>
          <span>SLAY SYNERGY</span>
        </router-link>
      </q-toolbar-title>
      <nav v-if="isDesktop" class="desktop-nav flex" :aria-label="t('ui.navigation')">
        <div class="desktop-nav__item q-mx-xs">
          <q-btn
            unelevated
            rounded
            class="btn-link"
            :class="{ 'btn-link--active': isFeaturesRoute }"
          >
            <span>{{ t('routes.feature')}}</span>
            <q-icon :name="isFeaturesMenuOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'" size="24px" class="q-ml-xs" v-show="isDesktop"/>

            <q-menu
              class="menu-header no-shadow"
              anchor="bottom middle"
              self="top middle"
              :offset="[0, 12]"
              v-model="isFeaturesMenuOpen"
            >
              <q-list style="min-width: 220px">
                <q-item
                  clickable
                  v-close-popup
                >
                  <q-item-section>
                    <q-btn
                      unelevated
                      class="btn-link features-menu__link"
                      :class="{ 'features-menu__link--active': isProjectsManagerRoute }"
                      :to="localeTo('projects_manager')"
                    >
                      <span>
                        {{ t('pages.features.projectsManager.title') }}
                      </span>
                    </q-btn>
                  </q-item-section>
                </q-item>
                <q-item
                  clickable
                  v-close-popup
                >
                  <q-item-section>
                    <q-btn
                      unelevated
                      class="btn-link features-menu__link"
                      :class="{ 'features-menu__link--active': isLauncherWorkspaceRoute }"
                      :to="localeTo('launcher_workspace')"
                    >
                      <span>
                        {{ t('pages.features.launcherWorkspace.title') }}
                      </span>
                    </q-btn>
                  </q-item-section>
                </q-item>
                <q-item
                  clickable
                  v-close-popup
                >
                  <q-item-section>
                    <q-btn
                      unelevated
                      class="btn-link features-menu__link"
                      :class="{ 'features-menu__link--active': isConsoleAliasRoute }"
                      :to="localeTo('console_alias')"
                    >
                      <span>
                        {{ t('pages.features.consoleAliases.title') }}
                      </span>
                    </q-btn>
                  </q-item-section>
                </q-item>
                <q-item
                  clickable
                  v-close-popup
                >
                  <q-item-section>
                    <q-btn
                      unelevated
                      class="btn-link features-menu__link"
                      :class="{ 'features-menu__link--active': isPasswordsRoute }"
                      :to="localeTo('passwords')"
                    >
                      <span>
                        {{ t('pages.features.passwords.title') }}
                      </span>
                    </q-btn>
                  </q-item-section>
                </q-item>
                <q-item
                  clickable
                  v-close-popup
                >
                  <q-item-section>
                    <q-btn
                      unelevated
                      class="btn-link features-menu__link"
                      :class="{ 'features-menu__link--active': isServersRoute }"
                      :to="localeTo('servers')"
                    >
                      <span>
                        {{ t('pages.features.servers.title') }}
                      </span>
                    </q-btn>
                  </q-item-section>
                </q-item>
                <q-item
                  clickable
                  v-close-popup
                >
                  <q-item-section>
                    <q-btn
                      unelevated
                      class="btn-link features-menu__link"
                      :class="{ 'features-menu__link--active': isDatabaseRoute }"
                      :to="localeTo('database')"
                    >
                      <span>
                        {{ t('pages.features.database.title') }}
                      </span>
                    </q-btn>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </div>
        <div class="desktop-nav__item q-mx-xs">
          <q-btn
            unelevated
            rounded
            class="btn-link"
            :class="{ 'btn-link--active': isPricingRoute }"
            :to="localeTo('pricing')"
          >
            <span>{{ t('routes.pricing')}}</span>
          </q-btn>
        </div>
        <div class="desktop-nav__item q-mx-xs">
          <q-btn
            unelevated
            rounded
            class="btn-link"
            :class="{ 'btn-link--active': isFaqRoute }"
            :to="localeTo('faq')"
          >
            <span>{{ t('routes.faq')}}</span>
          </q-btn>
        </div>
      </nav>
      <div v-if="isDesktop" class="desktop-actions flex justify-end">
        <q-btn
          v-if="!isLoginRoute && !isRegistrationRoute"
          unelevated
          rounded
          class="btn-link q-py-sm"
          :to="localeTo(accountRoute)"
        >
          <span>{{ accountLabel }}</span>
        </q-btn>
        <AppLanguageSwitcher />
      </div>
      <q-btn
        v-else
        flat
        round
        dense
        color="primary"
        icon="menu"
        :aria-label="t('ui.openMenu')"
        class="mobile-menu-trigger"
        @click="isMobileMenuOpen = true"
      />
    </q-toolbar>
  </q-header>

  <q-drawer
    v-if="!isDesktop"
    v-model="isMobileMenuOpen"
    side="right"
    overlay
    behavior="mobile"
    :width="mobileMenuWidth"
    class="mobile-menu"
  >
    <div class="mobile-menu__content column no-wrap">
      <div class="mobile-menu__header row items-center no-wrap">
        <router-link
          class="mobile-menu__logo flex items-center"
          :to="localeTo('home')"
          @click="closeMobileMenu"
        >
          <img :src="Logotype" alt="" height="125" width="451" class="q-mr-sm"/>
          <span>SLAY SYNERGY</span>
        </router-link>
        <q-space />
        <q-btn
          flat
          round
          dense
          color="primary"
          icon="close"
          :aria-label="t('ui.closeMenu')"
          class="mobile-menu__close"
          @click="closeMobileMenu"
        />
      </div>

      <nav class="mobile-menu__nav column" :aria-label="t('ui.mobileNav')">
        <q-btn
          flat
          rounded
          no-caps
          align="left"
          class="mobile-menu__link"
          :class="{ 'q-router-link--active': isFeaturesRoute }"
          @click="isMobileFeaturesOpen = !isMobileFeaturesOpen"
        >
          <span class="full-width row items-center no-wrap">
            <span>{{ t('routes.feature') }}</span>
            <q-space />
            <q-icon
              name="keyboard_arrow_down"
              size="20px"
              class="mobile-menu__chevron"
              :class="{ 'mobile-menu__chevron--open': isMobileFeaturesOpen }"
            />
          </span>
        </q-btn>
        <q-slide-transition>
          <div v-show="isMobileFeaturesOpen" class="mobile-menu__submenu">
            <q-btn
              flat
              rounded
              no-caps
              align="left"
              class="mobile-menu__link mobile-menu__sublink full-width"
              :to="localeTo('projects_manager')"
              @click="closeMobileMenu"
            >
              {{ t('pages.features.projectsManager.title') }}
            </q-btn>
            <q-btn
              flat
              rounded
              no-caps
              align="left"
              class="mobile-menu__link mobile-menu__sublink full-width"
              :to="localeTo('launcher_workspace')"
              @click="closeMobileMenu"
            >
              {{ t('pages.features.launcherWorkspace.title') }}
            </q-btn>
            <q-btn
              flat
              rounded
              no-caps
              align="left"
              class="mobile-menu__link mobile-menu__sublink full-width"
              :to="localeTo('console_alias')"
              @click="closeMobileMenu"
            >
              {{ t('pages.features.consoleAliases.title') }}
            </q-btn>
            <q-btn
              flat
              rounded
              no-caps
              align="left"
              class="mobile-menu__link mobile-menu__sublink full-width"
              :to="localeTo('passwords')"
              @click="closeMobileMenu"
            >
              {{ t('pages.features.passwords.title') }}
            </q-btn>
            <q-btn
              flat
              rounded
              no-caps
              align="left"
              class="mobile-menu__link mobile-menu__sublink full-width"
              :to="localeTo('servers')"
              @click="closeMobileMenu"
            >
              {{ t('pages.features.servers.title') }}
            </q-btn>
            <q-btn
              flat
              rounded
              no-caps
              align="left"
              class="mobile-menu__link mobile-menu__sublink full-width"
              :to="localeTo('database')"
              @click="closeMobileMenu"
            >
              {{ t('pages.features.database.title') }}
            </q-btn>
          </div>
        </q-slide-transition>
        <q-btn
          flat
          rounded
          no-caps
          align="left"
          class="mobile-menu__link"
          :to="localeTo('pricing')"
        >
          {{ t('routes.pricing') }}
        </q-btn>
        <q-btn
          flat
          rounded
          no-caps
          align="left"
          class="mobile-menu__link"
          :to="localeTo('faq')"
        >
          {{ t('routes.faq') }}
        </q-btn>
      </nav>

      <div class="mobile-menu__actions q-mt-auto">
        <q-btn
          v-if="!isLoginRoute && !isRegistrationRoute"
          outline
          rounded
          no-caps
          color="primary"
          class="mobile-menu__account full-width"
          :icon="showLoggedIn ? 'account_circle' : 'login'"
          :label="accountLabel"
          :to="localeTo(accountRoute)"
        />
        <div class="mobile-menu__language row items-center q-mt-md">
          <q-icon name="language" size="24px" />
          <AppLanguageSwitcher class="mobile-menu__language-switcher" />
        </div>
      </div>
    </div>
  </q-drawer>
</template>

<style scoped lang="scss">
  img {
    width: auto;
    height: 30px;

    @media (min-width: 77.5em) {
      height: 40px;
    }

    @media (min-width: 158.75em) {
      height: 48px;
    }
  }

  .router-link-active {
    text-decoration: none;
    color: #E4CD71;
  }

  .q-header {
    padding: 8px 0;
    background: rgba(#051627, 0);
    border-radius: 0 0 12px 12px;
    transition: 0.25s;

    @media (min-width: 77.5em) {
      padding: 12px 0;
    }

    @media (min-width: 158.75em) {
      padding: 16px 0;
    }

    .q-toolbar {
      min-height: 40px;
      padding: 0 16px;

      @media screen and (min-width: 77.5em) {
        min-height: 50px;
        padding: 0 20px;
      }

      @media (min-width: 158.75em) {
        min-height: 55px;
        padding: 0 40px;
      }
    }

    &--scrolled {
      background: rgba(#051627, 0.85);
      box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.32);
    }

    &:hover {
      background: rgba(#051627, 1);
      box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.32);
    }
  }

  .q-toolbar__title {
    min-width: 0;
    flex: 1;

    @media (min-width: 77.5em) {
      width: 250px;
      flex: initial;
    }
  }

  .btn-logo,
  .mobile-menu__logo {
    white-space: nowrap;
  }

  .desktop-actions {
    width: 250px;
  }

  .desktop-nav__item {
    flex: 0 0 auto;
  }

  .btn-link {
    min-height: auto;
    font-size: 1rem;
    line-height: 110%;
    text-transform: capitalize;

    @media (min-width: 48em) {
      font-size: 1.25rem;
    }

    @media (min-width: 77.5em) {
      font-size: 1.5rem;
      border-radius: 31px;
    }

    @media (min-width: 158.75em) {
      font-size: 1.75rem;
    }

    &:after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      right: 0;
      height: 1px;
      width: 0;
      margin: auto;
      background-color: #0AFDFF;
      transition: 0.25s;
    }

    &:hover {
      color: #3DC7C7;
    }

    &:active {
      color: #0AFDFF;
    }

    &--active {
      color: #0AFDFF;

      &:after {
        width: 100%;
      }

      &:hover {
        color: #0AFDFF;
      }
    }

    :deep {
      .q-ripple {
        display: none !important;
      }
    }
  }

  .features-menu__link {
    position: relative;
    padding: 10px 20px;
    color: #fff;
    border-radius: 0;


    &:after {
      display: none;
    }



    &--active {
      padding-left: 25px;
      color: #E4CD71;
      background: #14243D;

      &:before {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: 14px;
        display: inline-block;
        height: calc(100% - 20px);
        width: 3px;
        margin: auto 0;
        border-radius: 2px;
        background: #E0C134;
      }

      &:hover {
        color: #E4CD71;
      }
    }

    :deep {
      .q-focus-helper {
        display: none !important;
        opacity: 0 !important;
      }

      span {
        justify-content: flex-start;
        text-align: left;
      }
    }
  }

  .q-header,
  .q-header .q-layout__shadow {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }

  .q-header .q-layout__shadow {
    border-radius: 18px;
  }

  :deep(.mobile-menu) {
    color: #fff;
    background: linear-gradient(180deg, rgba(#051627, 0.99), rgba(#02101e, 0.99));
    border-left: 1px solid rgba(#E4CD71, 0.28);
  }

  .mobile-menu {
    &__content {
      min-height: 100%;
      padding: 16px;
    }

    &__header {
      min-height: 40px;
    }

    &__close {
      width: 44px;
      height: 44px;
    }

    &__logo {
      color: #E4CD71;
      text-decoration: none;

      img {
        height: 30px;
      }
    }

    &__nav {
      gap: 8px;
      margin-top: 32px;
    }

    &__link {
      min-height: 48px;
      padding: 0 16px;
      color: #fff;
      font-size: 1.125rem;

      &:hover,
      &.q-router-link--active {
        color: #E4CD71;
        background: rgba(#E4CD71, 0.08);
      }
    }

    &__submenu {
      padding-left: 16px;
    }

    &__sublink {
      color: rgba(#fff, 0.72);
      font-size: 1rem;
    }

    &__chevron {
      transition: transform 0.2s ease;

      &--open {
        transform: rotate(180deg);
      }
    }

    &__actions {
      padding-top: 24px;
      border-top: 1px solid rgba(#fff, 0.12);
    }

    &__account {
      min-height: 48px;
      font-size: 1rem;
    }

    &__language {
      min-height: 48px;
      color: rgba(#fff, 0.72);

      &-switcher {
        margin-left: 8px;
      }
    }

    &-trigger {
      flex: 0 0 auto;
      width: 44px;
      height: 44px;
    }
  }
</style>
