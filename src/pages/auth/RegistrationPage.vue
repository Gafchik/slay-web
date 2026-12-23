<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocaleRoute } from 'src/composables/useLocaleRoute'

import { useAuthStore } from 'stores/auth-store.js'

const authStore = useAuthStore()
const {registerRequest} = authStore

const { t, te } = useI18n()
const { localeTo } = useLocaleRoute()

const firstName = ref('')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const form = ref(null)
const agreeTos = ref(false)

const onSubmit = async () => {
  if (!form.value) return

  const success = await form.value.validate()
  if (success) {
    const result = await registerRequest({
      first_name: firstName.value,
      email: email.value,
      password: password.value
    })
    if (result?.success) {
      window.location.href = '/'
    }
  }
}
</script>

<template>
  <q-page class="row justify-center">
    <div class="flex column justify-center q-ma-auto">
      <section class="section">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-mb-xl">
              <div class="section__title text-center">
                <h1 class="gradient-text ">
                  {{ t('account.register.title') }}
                </h1>
              </div>
            </div>

            <div class="section__body">
              <q-form @submit="onSubmit" ref="form" class="q-pb-xl">

                <!-- First Name -->
                <q-input
                  dark
                  outlined
                  lazy-rules
                  v-model="firstName"
                  type="email"
                  color="white"
                  class="auto-field q-ma-none q-mb-md"
                  :placeholder="t('inputData.firstName')"
                  :rules="[val => !!val || t('validation.required')]"
                >
                  <template v-slot:prepend>
                    <q-icon name="person" color="white" />
                  </template>
                </q-input>

                <!-- Email -->
                <q-input
                  dark
                  outlined
                  lazy-rules
                  v-model="email"
                  type="email"
                  color="white"
                  class="auto-field q-ma-none q-mb-md"
                  :placeholder="t('inputData.email')"
                  :rules="[
                    val => !!val || t('validation.required'),
                    val => /.+@.+\..+/.test(val) || t('validation.notValid'),
                  ]"
                >
                  <template v-slot:prepend>
                    <q-icon name="mail" color="white" />
                  </template>
                </q-input>

                <!-- Password -->
                <q-input
                  dark
                  outlined
                  lazy-rules
                  v-model="password"
                  color="white"
                  class="auto-field q-ma-none q-mb-md"
                  :placeholder="t('inputData.password')"
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  :rules="[
                    val => !!val || t('validation.required'),
                    val => val.length >= 8 || t('validation.minLength', { min: 8 })
                  ]"
                >
                  <template v-slot:prepend>
                    <q-icon name="lock" color="white" />
                  </template>
                  <template v-slot:append>
                    <q-icon
                      :name="showPassword ? 'visibility_off' : 'visibility'"
                      color="white"
                      class="cursor-pointer"
                      @click="showPassword = !showPassword"
                    />
                  </template>
                </q-input>

                <q-checkbox v-model="agreeTos"
                            dark
                            color="primary">
                  <template #default>
              <span>
                {{ t('inputData.agreeTos') }}

                <RouterLink :to="localeTo('terms_of_services')"
                            class="btn btn-link--blue">
                  {{ t('routes.terms') }}
                </RouterLink>

                {{ t('text.and') }}

                <RouterLink :to="localeTo('privacy_policy')"
                            class="btn btn-link--blue">
                  {{ t(te('inputData.agreePrivacy') ? 'inputData.agreePrivacy' : 'routes.privacyPolicy') }}
                </RouterLink>
              </span>
                  </template>
                </q-checkbox>

                <div class="row justify-center q-mt-lg">
                  <q-btn
                    outline
                    rounded
                    unelevated
                    class="btn-gold q-mb-md"
                    type="submit"
                    :label="t('buttons.signUp')"
                  />
                </div>

                <div class="row justify-center q-mt-lg">
                  <span>
                    {{ t('account.register.have_account_text') }}
                     <router-link class="btn btn-link--blue"
                                  :to="localeTo('login')"
                     >
                       {{t('buttons.login').toUpperCase()}}
                     </router-link>
                  </span>
                </div>
              </q-form>

            </div>
          </div>
        </div>
      </section>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
  .q-page {
    padding: 100px 0;

    > .flex {
      max-width: 100%;
    }
  }

  .section {
    padding:  0;
    color: rgba(255, 255, 255, 0.64);

    &__title {
      height: auto;
      margin: 0;
    }

    &__body {
      padding: 0;
      margin: 0;
    }
  }

  .q-form {
    max-width: 300px;

    @media (min-width: 48em) {
      max-width: none;
    }

    span {
      font-size: 18px;
      line-height: 140%;
    }
  }

  .q-btn {
    &.btn-link--blue {
      font-size: 16px;
      font-style: italic;
    }
  }
</style>
