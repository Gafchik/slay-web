<script setup>
  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { useLocaleRoute } from 'src/composables/useLocaleRoute.js'

  import imageHome from 'assets/images/features/passwords/Home-image.svg'
  import imageOrganize1 from 'assets/images/features/passwords/Organize-1.svg'
  import imageOrganize2 from 'assets/images/features/passwords/Organize-2.svg'
  import imageOrganizeExample from 'assets/images/features/passwords/Organize-example.svg'

  const { t, tm, locale } = useI18n()
  const { localeTo } = useLocaleRoute()

  const organizeExamples = [
    { image: imageOrganize1 },
    { image: '' },
    { image: imageOrganize2 },
  ]

  const language = computed(() => locale.value.split('-')[0])

  const homeList = computed(() => {
    return tm('pages.features.passwords.home.list')
  })

  const securitySafetyList = computed(() => {
    return tm('pages.features.passwords.security.safety.list')
  })
  const securityFeaturesList = computed(() => {
    return tm('pages.features.passwords.security.features.list')
  })

  const stepsList = computed(() => {
    return tm('pages.features.passwords.steps.list')
  })

  const organizeTypesList = computed(() => {
    return tm('pages.features.passwords.organize.types')
  })
  const organizeExamplesList = computed(() => {
    const examples = tm('pages.features.passwords.organize.examples')

    return organizeExamples.map((card, index) => ({
      ...examples[index],
      ...card,
    }))
  })
  const organizeContextsList = computed(() => {
    return tm('pages.features.passwords.organize.contexts')
  })
  const organizeInstructionsList = computed(() => {
    return tm('pages.features.passwords.organize.instructions')
  })

  const integrationList = computed(() => {
    return tm('pages.features.passwords.integration.list')
  })

  const integrationConnectionsList = computed(() => {
    return tm('pages.features.passwords.integration.connectionsList')
  })

  const faqList = computed(() => {
    return tm('pages.features.passwords.faq.list')
  })
</script>

<template>
  <q-page :data-locale="language">
    <section class="section section-home">
      <div class="section__body">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-pb-xl">
                <span class="note q-mb-lg">
                  {{ t('pages.features.passwords.note') }}
                </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.passwords.home.title') }}
              </h1>
              <p class="section__description q-mb-xl">
                {{ t('pages.features.passwords.home.description') }}
              </p>
              <q-btn :to="localeTo('download')"
                     unelevated
                     rounded
                     class="btn-start btn-download">
                {{ t('buttons.start') }}
              </q-btn>
            </div>
            <div class="section__main">
              <div class="section__image column justify-center">
                <q-list class="row justify-between">
                  <q-item v-for="item in homeList"
                          :key="item.id"
                          class="items-center q-pa-none q-mb-lg">
                    <q-item-section avatar class="q-mr-sm q-pa-none">
                      <q-icon :name="item.icon"/>
                    </q-item-section>
                    {{item.title}}
                  </q-item>
                </q-list>
                <img :src="imageHome" alt=""/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-security">
      <div class="section__body">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-mb-lg">
              <span class="note q-mb-lg">
                {{ t('pages.features.passwords.security.note') }}
              </span>
              <h1 class="section__title q-mb-lg"
                  v-html="t('pages.features.passwords.security.title')">
              </h1>
              <p class="section__description">
                {{ t('pages.features.passwords.security.description') }}
              </p>
            </div>
            <div class="section__main flex q-mb-xl">
              <div class="col">
                <div class="section-security--safety column">
                  <span class="q-mb-md">
                    {{ t('pages.features.passwords.security.safety.title') }}
                  </span>
                  <q-list class="flex q-mb-md">
                    <q-item v-for="item in securitySafetyList"
                            :key="item.id"
                    >
                      <q-item-section>
                        <span>{{item}}</span>
                      </q-item-section>
                    </q-item>
                  </q-list>
                  <p class="q-mb-md">
                    {{ t('pages.features.passwords.security.safety.description') }}
                  </p>
                  <div class="notice">
                    <span class="q-mb-sm">
                      {{ t('pages.features.passwords.security.safety.notice.title') }}
                    </span>
                    <p>
                      {{ t('pages.features.passwords.security.safety.notice.description') }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="col">
                <div class="section-security--features column">
                  <span class="q-mb-md">
                    {{ t('pages.features.passwords.security.features.title') }}
                  </span>
                  <q-list class="q-mb-md">
                    <q-item v-for="item in securityFeaturesList"
                            :key="item.id"
                    >
                      <q-item-section>
                        <span>{{item}}</span>
                      </q-item-section>
                    </q-item>
                  </q-list>
                  <div class="notice">
                    <span class="q-mb-sm">
                      {{ t('pages.features.passwords.security.features.notice.title') }}
                    </span>
                    <p>
                      {{ t('pages.features.passwords.security.features.notice.description') }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div class="section__foot">
              <span>
                {{ t('pages.features.passwords.security.notice.title') }}
              </span>
              <p>
                {{ t('pages.features.passwords.security.notice.description') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-steps">
      <div class="section__body">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.passwords.steps.note') }}
              </span>
              <h1 class="section__title">
                {{ t('pages.features.passwords.steps.title') }}
              </h1>
            </div>
            <div class="section__main">
              <q-list class="flex">
                <q-item v-for="(item, index) in stepsList"
                        :key="item.id"
                        class="col">
                  <q-item-section class="column no-wrap">
                    <div class="q-item__head column items-start no-wrap">
                      <span class="q-item__count">0{{(index + 1)}}</span>
                      <h3 class="q-item__title">{{item.title}}</h3>
                      <p class="q-item__description">{{item.description}}</p>
                    </div>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
            <div class="section__foot">
              <div class="flex">
                <div class="col">
                  <span class="q-mb-sm">
                    {{ t('pages.features.passwords.steps.notice.title') }}
                  </span>
                  <p>
                    {{ t('pages.features.passwords.steps.notice.description') }}
                  </p>
                </div>
                <div class="col">
                  <p class="q-mb-md">
                    {{ t('pages.features.passwords.steps.notice.path') }}
                  </p>
                  <span>
                    {{ t('pages.features.passwords.steps.notice.code') }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-organize">
      <div class="section__body">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.passwords.organize.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.passwords.organize.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.passwords.organize.description') }}
              </p>
            </div>
            <div class="section__main q-mb-xl">
              <div class="list-types">
                <q-list class="flex no-wrap">
                  <q-item v-for="item in organizeTypesList"
                          :key="item.id"
                          class="col q-mb-md">
                    <q-item-section class="no-wrap">
                      <span class="q-mb-sm">{{item.title}}</span>
                      <p>{{item.description}}</p>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>

              <div class="list-examples q-mb-lg">
                <q-list class="q-mb-md">
                  <q-item v-for="item in organizeExamplesList"
                          :key="item.id"
                          :class="`q-item--${item.layout}`">
                    <q-item-section>
                      <span class="q-mb-md">{{item.title}}</span>
                      <img
                        v-if="item.image"
                        :src="item.image"
                        class="q-mb-md"
                        alt=""
                      >
                      <div v-if="item.list" class="q-item--list">
                        <span v-for="profile in item.list" :key="profile.id">{{profile}}</span>
                      </div>
                      <p v-if="item.description">{{item.description}}</p>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>

              <div class="list-contexts">
                <q-list class="flex no-wrap">
                  <q-item v-for="item in organizeContextsList"
                          :key="item.id"
                          class="col q-mb-md">
                    <q-item-section class="no-wrap">
                      <span class="q-mb-sm">{{item.title}}</span>
                      <p v-for="(descr, index) in item.description" :key="descr.id"
                         :class="index === 0 ? 'q-mb-sm' : ''">{{descr}}</p>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>

              <div class="list-instructions">
                <q-list class="flex no-wrap">
                  <q-item v-for="item in organizeInstructionsList"
                          :key="item.id"
                          class="col">
                    <q-item-section class="no-wrap">
                      <span class="q-mb-sm">{{item.title}}</span>
                      <p>{{item.description}}</p>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
            </div>
            <div class="section__foot">
              <img
                :src="imageOrganizeExample"
                alt=""
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-integration">
      <div class="section__body">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.passwords.integration.note') }}
              </span>
              <h1 class="section__title">
                {{ t('pages.features.passwords.integration.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.passwords.integration.description') }}
              </p>
            </div>
            <div class="section__main q-mb-xl">
              <div class="example q-mb-lg">
                <span v-for="item in integrationConnectionsList" :key="item.id">
                  {{item}}
                </span>
                <q-icon name="sync_alt"/>
              </div>
              <q-list class="flex">
                <q-item v-for="item in integrationList"
                        :key="item.id"
                        class="col q-mb-md">
                  <q-item-section class="column no-wrap">
                    <span class="note q-mb-md">
                      {{t('text.option')}}
                    </span>
                    <span class="q-mb-md">
                      {{item.title}}
                    </span>
                    <div>
                      <p v-for="(step, index) in item.steps" :key="step.id">
                        <span>0{{(index + 1)}}</span> {{step}}
                      </p>
                    </div>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
            <div class="section__foot">
              <p>
                {{ t('pages.features.passwords.integration.notice') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-faq">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-md">
              <span class="note q-mb-lg">
                {{ t('pages.features.passwords.faq.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.passwords.faq.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.passwords.faq.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list>
                <q-expansion-item
                  v-for="(item, index) in faqList" :key="index"
                  :label="item.title"
                  hide-expand-icon
                >
                  <template #header="{ expanded }">
                    <q-item-section>
                      {{ item.title }}
                    </q-item-section>

                    <q-item-section side>
                      <q-icon
                        :name="expanded ? 'remove' : 'add'"
                        size="24px"
                      />
                    </q-item-section>
                  </template>

                  <q-card>
                    <q-card-section>
                      {{item.description}}
                    </q-card-section>
                  </q-card>
                </q-expansion-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-cta">
      <div class="section__body">
        <div class="container">
          <div class="container-fluid">
            <div class="section__main column justify-center items-center">
              <h1 class="section__title q-mb-md">
                {{t('pages.features.passwords.cta.title')}}
              </h1>
              <p class="section__subtitle q-mb-md">
                {{ t('pages.features.passwords.cta.subtitle') }}
              </p>
              <q-btn :to="localeTo('download')"
                     unelevated
                     rounded
                     class="btn-start btn-download">
                {{ t('buttons.start') }}
              </q-btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<style scoped lang="scss">
  .section {
    &-home {
      position: relative;
      padding: 60px 0 20px;
      background: radial-gradient(79.06% 35.36% at 75% 25%, #06364D 0%, #011C37 100%);

      @media (min-width: 77.5em) {
        min-height: 100vh;
        padding: 80px 0;
      }

      @media (min-width: 158.5em) {
        padding: 100px 0;
      }

      img {
        width: 100%;
        height: auto;
      }

      .section {
        &__head {
          @media (min-width: 77.5em) {
            max-width: 65vw;
          }

          @media (min-width: 90em) {
            max-width: 56vw;
          }
        }

        &__body {
          position: relative;
          padding-top: 40px;

          @media (min-width: 77.5em) {
            padding-top: 74px;
          }
        }
      }

      .q-list {
        margin: 0 -16px;
        font-size: 0.875rem;
        color: #0AFDFF;

        @media (min-width: 77.5em) {
          font-size: 1rem;
        }

        @media (min-width: 158.5em) {
          font-size: 1.125rem;
        }
      }

      .q-item {
        flex: 100%;
        min-height: auto;
        padding: 0 16px;

        @media (min-width: 37.5em) {
          flex: 50%;
        }

        @media (min-width: 77.5em) {
          flex: 25%;
        }

        &__section {
          &--avatar {
            min-width: auto;
          }
        }

        &:nth-of-type(2),
        &:nth-of-type(3) {
          @media (min-width: 77.5em) {
            justify-content: center;
          }
        }

        &:last-child {
          @media (min-width: 77.5em) {
            justify-content: flex-end;
          }
        }
      }
    }

    &-security {
      position: relative;
      background-color: #06273B;
      padding: 40px 0;

      @media (min-width: 77.5em) {
        padding: 80px 0;
      }

      @media (min-width: 158.5em) {
        padding: 100px 0;
      }

      .col {
        flex: 100%;
        margin-bottom: 24px;

        @media (min-width: 64em) {
          flex: 10000 1 0%;
          padding: 0 8px;
        }

        @media (min-width: 77.5em) {
          padding: 0 16px;
        }
      }

      .notice {
        margin-top: auto;
        padding: 16px;
        border-radius: 10px;

        @media (min-width: 77.5em) {
          padding: 20px;
        }

        @media (min-width: 158.5em) {
          padding: 30px;
        }

        span {
          display: block;
        }

        p {
          color: #B4C7CF;
          font-size: 0.875rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 77.5em) {
            font-size: 1rem;
          }

          @media (min-width: 158.5em) {
            font-size: 1.25rem;
          }
        }
      }

      .section {
        &__main {
          @media (min-width: 64em) {
            margin: 0 -8px;
          }

          @media (min-width: 77.5em) {
            margin: 0 -16px;
          }
        }

        &__foot {
          display: flex;
          flex-direction: column;
          padding: 22px;
          border-radius: 10px;
          background: #18383F;
          line-height: 150%;

          @media (min-width: 64em) {
            flex-direction: row;
          }

          span {
            margin-bottom: 8px;
            color: #E4CD71;
            font-size: 0.75rem;
            font-weight: 600;
            letter-spacing: 0.65px;
            text-transform: uppercase;
            white-space: nowrap;

            @media (min-width: 64em) {
              margin: 0;
              padding-right: 50px;
            }

            @media (min-width: 77.5em) {
              font-size: 0.875rem;
            }

            @media (min-width: 158.5em) {
              font-size: 1.125rem;
            }
          }

          p {
            font-size: 1rem;
            font-weight: 400;

            @media (min-width: 77.5em) {
              font-size: 1.125rem;
            }

            @media (min-width: 158.5em) {
              font-size: 1.375rem;
            }
          }
        }
      }

      &--safety,
      &--features {
        height: 100%;
        padding: 16px;
        border-radius: 16px;
        background: #0C303D;

        @media (min-width: 77.5em) {
          padding: 28px;
        }

        @media (min-width: 158.5em) {
          padding: 36px;
        }

        & > span {
          display: block;
          font-size: 1.5rem;
          font-weight: 600;
          line-height: 120%;
          letter-spacing: -0.5px;

          @media (min-width: 64em) {
            font-size: 1.75rem;
          }

          @media (min-width: 77.5em) {
            font-size: 2rem;
          }

          @media (min-width: 158.5em) {
            font-size: 2.5rem;
          }
        }

        & > p {
          color: #A9B9BC;
          font-size: 1rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 77.5em) {
            font-size: 1.125rem;
          }

          @media (min-width: 158.5em) {
            font-size: 1.375rem;
          }
        }
      }

      &--safety {
        .q-list {
          flex-direction: column;
          align-items: center;

          @media (min-width: 37.5em) {
            flex-direction: row;
          }
        }

        .q-item {
          position: relative;
          padding: 6px 24px;
          min-height: auto;
          border-radius: 8px;
          background: #17474C;
          font-size: 0.875rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 37.5em) {
            padding: 6px 12px 6px 6px;
          }

          @media (min-width: 77.5em) {
            font-size: 1rem;
          }

          @media (min-width: 90em) {
            padding: 12px 36px 12px 12px;
          }

          @media (min-width: 158.5em) {
            font-size: 1.25rem;
          }

          &:not(:last-of-type) {
            position: relative;
            margin-bottom: 40px;

            @media (min-width: 37.5em) {
              margin-bottom: 0;
              margin-right: 40px;
            }

            &:before {
              content: '\e941';
              position: absolute;
              font-family: 'Material Icons';
              top: calc(100% + 10px);
              left: 0;
              right: 0;
              height: 20px;
              width: 20px;
              margin: auto;
              font-size: 20px;
              line-height: 20px;
              color: #0AFDFF;
              transform: rotate(90deg);

              @media (min-width: 37.5em) {
                top: 0;
                bottom: 0;
                right: auto;
                left: calc(100% + 10px);
                transform: none;
              }
            }
          }
        }

        .notice {
          background: #06273B;

          span {
            font-size: 0.625rem;
            font-weight: 600;
            line-height: 150%;
            letter-spacing: 0.6px;
            color: #E4CD71;
            text-transform: uppercase;

            @media (min-width: 77.5em) {
              font-size: 0.75rem;
            }

            @media (min-width: 158.5em) {
              font-size: 1rem;
            }
          }
        }
      }

      &--features {
        .q-item {
          padding: 0;
          min-height: auto;
          color: #FFF;
          font-size: 1rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 77.5em) {
            font-size: 1.125rem;
          }

          @media (min-width: 158.5em) {
            font-size: 1.375rem;
          }
        }

        .notice {
          background: #17474C;

          span {
            font-size: 1.125rem;
            font-weight: 600;
            line-height: 120%;
            letter-spacing: -0.24px;

            @media (min-width: 77.5em) {
              font-size: 1.25rem;
              letter-spacing: -0.42px;
            }

            @media (min-width: 158.5em) {
              font-size: 1.5rem;
            }
          }
        }
      }
    }

    &-steps {
      padding: 40px 0;

      @media (min-width: 77.5em) {
        padding: 80px 0;
      }

      @media (min-width: 158.5em) {
        padding: 100px 0;
      }

      .section {
        &__head {
          @media (min-width: 77.5em) {
            max-width: 75%;
          }
        }

        &__main {
          @media (min-width: 77.5em) {
            margin-bottom: 100px;
          }
        }

        &__foot {
          padding: 12px;
          border-radius: 12px;
          background: #0C303D;

          @media (min-width: 64em) {
            padding: 18px;
          }

          @media (min-width: 77.5em) {
            padding: 24px;
          }

          .flex {
            @media (min-width: 64em) {
              margin: 0 -10px;
            }

            @media (min-width: 77.5em) {
              margin: 0 -20px;
            }
          }

          .col {
            flex: 100%;

            @media (min-width: 64em) {
              padding: 0 10px;
              flex: 10000 1 0%;
            }

            @media (min-width: 77.5em) {
              padding: 0 20px;
            }

            &:first-of-type {
              margin-bottom: 24px;

              @media (min-width: 64em) {
                margin-bottom: 0;
              }
            }
          }

          span {
            display: block;
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 120%;
            letter-spacing: -0.48px;

            @media (min-width: 77.5em) {
              font-size: 1.5rem;
              letter-spacing: -0.48px;
            }

            @media (min-width: 158.5em) {
              font-size: 2rem;
            }
          }

          p {
            color: #A9B9BC;
            font-size: 1rem;
            font-weight: 400;
            line-height: 150%;

            @media (min-width: 77.5em) {
              font-size: 1.125rem;
            }

            @media (min-width: 158.5em) {
              font-size: 1.375rem;
            }

            & + span {
              position: relative;
              color: #0AFDFF;

              &:before {
                content: '\e941';
                font-family: 'Material Icons';
                font-size: 20px;
                line-height: 20px;
                color: #0AFDFF;
                margin-right: 10px;
              }
            }
          }
        }
      }

      .q-list {
        flex-direction: column;

        @media (min-width: 48em) {
          flex-direction: row;
          align-items: normal;
          margin: 0 -12px;
        }

        @media (min-width: 118.5em) {
          margin: 0 -24px;
        }
      }

      .q-item {
        margin-bottom: 24px;

        @media (min-width: 48em) {
          padding: 0 12px;
          margin-bottom: 0;
        }

        @media (min-width: 77.5em) {
        }

        @media (min-width: 118.5em) {
          padding: 0 24px;
        }

        @media (min-width: 158.5em) {
        }

        &__head {
          margin-bottom: 24px;
          flex: 1;

          @media (min-width: 48em) {
            margin-bottom: 36px;
          }

          @media (min-width: 77.5em) {
            margin-bottom: 48px;
          }
        }

        &__section {
          justify-content: normal;

          @media (min-width: 48em) {
          }

          @media (min-width: 77.5em) {
          }

          @media (min-width: 118.5em) {
          }
        }

        &__count {
          position: relative;
          width: 100%;
          margin-bottom: 8px;
          color: #E4CD71;
          font-size: 36px;
          font-weight: 600;
          line-height: 100%;

          @media (min-width: 48em) {
            margin-bottom: 12px;
          }

          @media (min-width: 77.5em) {
            margin-bottom: 24px;
          }

          @media (min-width: 118.5em) {
          }

          &:before {
            content: '';
            position: absolute;
            top: 0;
            bottom: 0;
            left: 60px;
            height: 2px;
            width: calc(50% - 60px);
            margin: auto;
            background: #2C7773;

            @media (min-width: 48em) {
              right: 0;
              width: calc(100% - 60px);
            }
          }
        }

        &__title {
          margin-bottom: 8px;
          color: #FFF;
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 115%;

          @media (min-width: 48em) {
            margin-bottom: 12px;
            font-size: 1.375rem;
          }

          @media (min-width: 77.5em) {
            margin-bottom: 24px;
            font-size: 1.5rem;
          }

          @media (min-width: 118.5em) {
            font-size: 1.625rem;
          }
        }

        &__description {
          color: #A9B9BC;
          font-size: 1rem;
          font-weight: 500;
          line-height: 150%;

          @media (min-width: 48em) {
            font-size: 1.125rem;
          }

          @media (min-width: 77.5em) {
            font-size: 1.25rem;
          }

          @media (min-width: 118.5em) {
            font-size: 1.375rem;
          }
        }
      }
    }

    &-organize {
      padding: 40px 0;

      @media (min-width: 77.5em) {
        padding: 80px 0;
      }

      @media (min-width: 158.5em) {
        padding: 100px 0;
      }

      img {
        width: 100%;
        height: auto;
      }

      .section {
        &__head {
          @media (min-width: 77.5em) {
            max-width: 75%;
          }
        }
      }

      .list {
        &-types,
        &-instructions,
        &-contexts {
          display: flex;
          margin: 0 auto 24px;
          width: fit-content;

          span {
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 120%;
            letter-spacing: -0.2px;

            @media (min-width: 77.5em) {
              font-size: 1.375rem;
              letter-spacing: -0.4px;
            }

            @media (min-width: 158.5em) {
              font-size: 1.625rem;
            }
          }

          p {
            font-size: 1rem;
            font-weight: 400;
            line-height: 150%;

            @media (min-width: 77.5em) {
              font-size: 1.125rem;
            }

            @media (min-width: 158.5em) {
              font-size: 1.375rem;
            }
          }

          .q-list {
            flex-direction: column;
            margin: 0 -14px;
          }

          .q-item {
            padding: 0 14px;


          }
        }
      }

      .list {
        &-types {
          @media (min-width: 64em) {
            width: 100%;
          }

          span {
            position: relative;
            color: #0AFDFF;

            &:after {
              content: '\e941';
              font-family: 'Material Icons';
              font-size: 20px;
              line-height: 20px;
              color: #0AFDFF;
              margin-left: 10px;
              vertical-align: middle;
            }
          }

          .q-list {
            @media (min-width: 64em) {
              width: 100%;
              flex-direction: row;
            }
          }

          .q-item {
            &__section {
              justify-content: flex-start;
            }
          }
        }

        &-contexts {
          p {
            color: #A9B9BC;
          }

          .q-list {
            @media (min-width: 77.5em) {
              flex-direction: row;
            }
          }

          .q-item {
            flex: auto;

            @media (min-width: 77.5em) {
              flex: 10000 1 0%;
            }

            &__section {
              justify-content: flex-start;
            }

            &:last-of-type {
              p {
                &:last-of-type {
                  color: #0AFDFF;
                }
              }
            }
          }
        }

        &-examples {
          container-type: inline-size;

          span {
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 120%;
            letter-spacing: -0.2px;

            @media (min-width: 77.5em) {
              font-size: 1.375rem;
              letter-spacing: -0.4px;
            }

            @media (min-width: 158.5em) {
              font-size: 1.625rem;
            }
          }

          p {
            margin-top: auto;
            color: #B4C7CF;
            font-size: 1rem;
            font-weight: 400;
            line-height: 150%;

            @media (min-width: 77.5em) {
              font-size: 1.125rem;
            }

            @media (min-width: 158.5em) {
              font-size: 1.375rem;
            }
          }

          .q-list {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 1rem;

            @media (min-width: 64em) {
              grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
              grid-template-rows: auto 1fr;
              grid-template-areas:
                "folders profiles"
                "folders search";
            }
          }

          .q-item {
            min-width: 0;
            padding: 12px;
            border-radius: 8px;
            background: #102f3a;

            @media (min-width: 77.5em) {
              padding: 24px;
              border-radius: 16px;
            }

            @media (min-width: 158.5em) {
              padding: 36px;
              border-radius: 20px;
            }

            &:first-of-type {
              @media (min-width: 64em) {
                grid-area: folders;
              }

              img {
                width: 100%;
                max-width: 375px;
                margin-left: auto;
                margin-right: auto;

                @media (min-width: 64em) {
                  max-width: none;
                  margin-left: 0;
                  margin-right: 0;
                }
              }
            }

            &:nth-of-type(2) {
              @media (min-width: 64em) {
                grid-area: profiles;
              }
            }

            &:last-of-type {
              @media (min-width: 64em) {
                grid-area: search;
              }
            }

            &__section {
              justify-content: flex-start;
            }

            &--list {
              display: flex;
              flex-direction: column;

              @media (min-width: 37.5em) {
                flex-direction: row;
              }

              span {
                padding: 12px 5vw 12px 12px;
                margin-bottom: 12px;
                border-radius: 8px;
                background: #17474C;
                font-size: 1rem;
                font-weight: 400;
                line-height: 140%;

                @media (min-width: 37.5em) {
                  margin-right: 12px;
                  margin-bottom: 0;
                  font-size: 1.125rem;
                }

                @media (min-width: 158.5em) {
                  font-size: 1.25rem;
                }
              }
            }
          }
        }

        &-instructions {
          padding: 24px;
          border-radius: 12px;
          background: #0C303D;
          text-align: center;

          @media (min-width: 77.5em) {
            width: 100%;
            margin-bottom: 0;
            text-align: left;
          }

          p {
            color: #A9B9BC;
          }

          .q-list {
            @media (min-width: 77.5em) {
              width: 100%;
              flex-direction: row;
            }


          }

          .q-item {
            &__section {
              justify-content: flex-start;
            }

            &:not(:last-of-type) {
              margin-bottom: 24px;

              @media (min-width: 77.5em) {
                margin-bottom: 0;
              }
            }
          }
        }
      }
    }

    &-integration {
      padding: 40px 0;
      background: #06273B;

      @media (min-width: 77.5em) {
        padding: 80px 0;
      }

      @media (min-width: 158.5em) {
        padding: 100px 0;
      }

      .section {
        &__foot {
          color: #B4C7CF;
          font-size: 0.875rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 77.5em) {
            font-size: 1rem;
          }

          @media (min-width: 158.5em) {
            font-size: 1.25rem;
          }
        }
      }

      .example {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        padding: 12px;
        border-radius: 8px;
        background: #0C303D;
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 120%;
        letter-spacing: -0.24px;

        @media (min-width: 77.5em) {
          padding: 20px;
          border-radius: 12px;
          font-size: 1.5rem;
          letter-spacing: -0.48px;
        }

        @media (min-width: 158.5em) {
          padding: 30px;
          border-radius: 16px;
          font-size: 1.75rem;
        }

        span {
          padding: 0 10px;

          @media (min-width: 77.5em) {
            padding: 0 20px;
          }

          @media (min-width: 158.5em) {
            padding: 0 30px;
          }

          &:last-of-type {
            order: 1;
          }
        }

        .q-icon {
          color: #0AFDFF;
        }
      }

      .q-list {
        flex-direction: column;
        margin: 0 -16px;
        counter-reset: my-latin-counter;

        @media (min-width: 64em) {
          flex-direction: row;
        }
      }

      .q-item {
        padding: 0 16px;
        counter-increment: my-latin-counter;

        .note {
          font-size: 0.75rem;
          font-weight: 600;
          line-height: 150%;
          letter-spacing: 0.32px;

          @media (min-width: 77.5em) {
            font-size: 0.875rem;
            letter-spacing: 0.65px;
          }

          @media (min-width: 158.5em) {
            font-size: 1.125rem;
          }

          &:before {
            display: none;
          }
          &:after {
            content: " " counter(my-latin-counter, upper-latin);
          }
        }

        &__section {
          justify-content: flex-start;
          padding: 12px;
          border-radius: 8px;
          background: #0C303D;

          @media (min-width: 77.5em) {
            padding: 28px;
            border-radius: 16px;
          }

          @media (min-width: 158.5em) {
            padding: 36px;
            border-radius: 20px;
          }

          span {
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 120%;
            letter-spacing: -0.25px;

            @media (min-width: 77.5em) {
              font-size: 1.5rem;
              letter-spacing: -0.5px;
            }

            @media (min-width: 158.5em) {
              font-size: 1.75rem;
            }
          }

          p {
            position: relative;
            padding: 8px;
            border-radius: 8px;
            background: #17474C;
            font-size: 1rem;
            font-weight: 400;
            line-height: 150%;

            @media (min-width: 77.5em) {
              padding: 16px;
              font-size: 1.125rem;
            }

            @media (min-width: 158.5em) {
              padding: 24px;
              font-size: 1.375rem;
            }

            &:not(:last-child) {
              margin-bottom: 16px;

              @media (min-width: 64em) {
                margin-bottom: 32px;
              }

              @media (min-width: 90em) {
                margin-bottom: 55px;
              }

              &:before {
                position: absolute;
                left: 0;
                top: calc(100% + 8px);
                display: none;
                content: '\f1e3';
                font-family: 'Material Icons';
                font-size: 14px;
                line-height: 14px;
                font-weight: 400;
                color: #0AFDFF;

                @media (min-width: 64em) {
                  display: inline-block;
                }

                @media (min-width: 90em) {
                  top: calc(100% + 16px);
                  font-size: 18px;
                  line-height: 18px;
                }
              }
            }

            span {
              font-size: 0.875rem;
              line-height: inherit;
              font-weight: 400;
              color: #0AFDFF;
              margin-right: 10px;

              @media (min-width: 77.5em) {
                font-size: 1rem;
              }

              @media (min-width: 158.5em) {
                font-size: 1.25rem;
              }
            }
          }
        }
      }
    }

    &-faq {
      position: relative;
      padding: 40px 0;

      @media (min-width: 77.5em) {
        padding: 80px 0;
      }

      @media (min-width: 158.5em) {
        padding: 100px 0;
      }

      &:before {
        content: '';
        position: absolute;
        top: 50%;
        left: 0;
        display: none;
        width: 308px;
        height: 215px;
        background:
          linear-gradient(
            -234deg,
            rgba(1, 28, 55, 0) 0%,
            rgba(1, 28, 55, 0.92) 61.96%,
            #011c37 100%
          ),
          url("../../assets/images/decor/Decor-3.png")
          center / cover no-repeat;
        pointer-events: none;

        @media (min-width: 64em) {
          display: inline-block;
        }

        @media (min-width: 90em) {
          width: 408px;
          height: 340px;
        }
      }

      .section {
        &__body {
          display: flex;
          flex-direction: column;
          margin: 0 -12px;

          @media (min-width: 64em) {
            flex-direction: row;
          }

          @media (min-width: 77.5em) {
            margin: 0 -24px;
          }
        }

        &__head {
          padding: 0 12px;

          @media (min-width: 64em) {
            max-width: 40%;
          }

          @media (min-width: 77.5em) {
            padding: 0 24px;
          }
        }

        &__main {
          flex: 1;
          padding: 0 12px;

          @media (min-width: 77.5em) {
            padding: 0 24px;
          }
        }

        &__description {
          color: #A9B9BC;
        }
      }

      .q-expansion-item {
        padding: 16px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.15);
        font-size: 0.938rem;
        line-height: 120%;
        font-weight: 600;
        background-color: #012243;
        transition: 0.25s background-color;

        @media (min-width: 77.5em) {
          font-size: 1.125rem;
          padding: 24px;
        }

        @media (min-width: 158.75em) {
          font-size: 1.375rem;
        }

        &--expanded {
          background-color: #003548;
        }

        &:not(:last-child) {
          margin-bottom: 12px;
        }
      }

      :deep {
        .q-item {
          padding: 0;
          min-height: auto;

          .q-focus-helper {
            display: none;
          }
        }
      }

      .q-card {
        background: transparent;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: 150%;
        color: #A9B9BC;

        @media (min-width: 77.5em) {
          font-size: 1.125rem;
        }

        @media (min-width: 158.75em) {
          font-size: 1.375rem;
        }

        &__section {
          padding: 12px 0 0;

          @media (min-width: 77.5em) {
            padding-top: 16px;
          }
        }
      }

      .q-icon {
        color: #E4CD71;
      }
    }

    &-cta {
      position: relative;
      background: #1A585A;
      padding: 40px 0;
      text-align: center;

      @media (min-width: 48em) {
        padding: 60px 0;
      }

      @media (min-width: 64em) {
        padding: 80px 0;
      }

      @media (min-width: 77.5em) {
        padding: 100px 0;
      }

      @media (min-width: 158.5em) {
        padding: 120px 0;
      }

      &:before {
        content: '';
        position: absolute;
        z-index: 0;
        top: 0;
        bottom: 0;
        left: 0;
        display: none;
        width: 155px;
        height: calc(100% - 40px);
        margin: auto;
        background: url("../../assets/images/features/projects/Decor-1.png") center / cover no-repeat;
        pointer-events: none;

        @media (min-width: 64em) {
          display: inline-block;
        }

        @media (min-width: 77.5em) {
          width: 170px;
          height: calc(100% - 80px);
        }

        @media (min-width: 100em) {
          width: 180px;
        }

        @media (min-width: 158.5em) {
          width: 220px;
        }
      }
    }

    &__description {
      color: #A9B9BC;
    }
  }

  .note {
    &:before {
      display: none;

      @media (min-width: 64em) {
        display: inline-block;
      }

      @media (min-width: 158.5em) {
        font-size: 1.25rem;
      }
    }
  }

  .q-page {
    &[data-locale="ru"] {
      .section {
        &-security {
          &--safety {
            .q-item {
              @media (min-width: 64em) {
                font-size: 0.7rem;
              }

              @media (min-width: 77.5em) {
                font-size: 0.825rem;
              }

              @media (min-width: 90em) {
                font-size: 0.9rem;
                padding-right: 24px;
              }

              @media (min-width: 118.75em) {
                font-size: 1rem;
                padding-right: 36px;
              }

              @media (min-width: 158.5em) {
                font-size: 1.25rem;
              }
            }
          }
        }
      }
    }
  }
</style>
