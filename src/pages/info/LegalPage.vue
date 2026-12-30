<script setup>
import { useI18n } from 'vue-i18n'

defineProps({ documentKey: { type: String, required: true } })
const { t, tm } = useI18n()
</script>

<template>
  <q-page>
    <section class="section q-pt-xl">
      <div class="section__body q-pt-xl">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-mb-xl text-center">
              <h1 class="gradient-text">
                {{t(`routes.${documentKey}`)}}
              </h1>
            </div>
            <div class="section__main q-mb-xl">
              <small>{{ t('legal.updated') }}</small>
              <template v-for="(section, index) in tm(`legal.${documentKey}`)" :key="index">
                <h2 class="look-h3">{{ index + 1 }}. {{ section.title }}</h2>
                <template v-for="(block, row) in section.body" :key="row">
                  <ul v-if="Array.isArray(block)">
                    <li v-for="(item, line) in block" :key="line">
                      <i18n-t :keypath="`legal.${documentKey}[${index}].body[${row}][${line}]`" scope="global">
                        <template #paddle><a href="https://www.paddle.com/" target="_blank" rel="noopener">Paddle</a></template>
                      </i18n-t>
                    </li>
                  </ul>
                  <p v-else>
                    <i18n-t :keypath="`legal.${documentKey}[${index}].body[${row}]`" scope="global">
                      <template #email><a href="mailto:info@slay-app.dev">info@slay-app.dev</a></template>
                      <template #paddle><a href="https://www.paddle.com/" target="_blank" rel="noopener">Paddle</a></template>
                    </i18n-t>
                  </p>
                </template>
              </template>
            </div>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<style scoped lang="scss">
.section {
  &__main {
    h2 {
      font-size: 1.25rem;
      line-height: 120%;
      padding-top: 6px;
      margin-bottom: 12px;
    }
    p {
      font-size: 1rem;
      line-height: 110%;
      margin-bottom: 6px;
    }

    ul {
      padding-left: 16px;
      list-style-type: disc;
      font-size: 1rem;
      line-height: 110%;

      li {
        margin-bottom: 6px;
      }
    }

    small {
      display: block;
      margin-bottom: 24px;
      font-size: 0.8rem;
      line-height: 100%;
    }

    a {
      font-size: 1rem;
      line-height: 110%;
      color: #03d5ff;
    }
  }
}
</style>
