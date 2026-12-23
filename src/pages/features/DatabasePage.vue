<script setup>
import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'

  import { useLocaleRoute } from 'src/composables/useLocaleRoute.js'

  import imageHome from 'assets/images/features/database/Home.png'
  import imageStarts from 'assets/images/features/database/Starts.png'
  import imageSql from 'assets/images/features/database/Sql.png'
  import imageSql2 from 'assets/images/features/database/Sql-2.png'
  import imageGrid from 'assets/images/features/database/Grid.png'
  import imageDiagram from 'assets/images/features/database/Diagram.png'
  import imageDatabase from 'assets/images/features/database/Database.png'

  const { t, tm } = useI18n()
  const { localeTo } = useLocaleRoute()

  const workflowList = computed(() => {
    return tm('pages.features.database.workflow.list')
  })

  const stepsList = computed(() => {
    return tm('pages.features.database.steps.list')
  })

  const startsList = computed(() => {
    return tm('pages.features.database.starts.list')
  })

  const supportsList = computed(() => {
    return tm('pages.features.database.supports.list')
  })

  const safetyDescriptionList = computed(() => {
    return tm('pages.features.database.safety.description')
  })

  const safetyList = computed(() => {
    return tm('pages.features.database.safety.list')
  })

  const sqlList = computed(() => {
    return tm('pages.features.database.sql.flow.list')
  })

  const gridList = computed(() => {
    return tm('pages.features.database.grid.list')
  })

  const previewDescriptionList = computed(() => {
    return tm('pages.features.database.sqlPreview.description')
  })

  const diagramDescriptionList = computed(() => {
    return tm('pages.features.database.diagram.description')
  })

  const beyondList = computed(() => {
    return tm('pages.features.database.sqlBeyond.list')
  })

  const importDescriptionList = computed(() => {
    return tm('pages.features.database.import.description')
  })

  const importList = computed(() => {
    return tm('pages.features.database.import.list')
  })

  const securityDescriptionList = computed(() => {
    return tm('pages.features.database.security.readMode.description')
  })

  const securityStepsList = computed(() => {
    return tm('pages.features.database.security.readMode.list')
  })

  const securityPrivacyList = computed(() => {
    return tm('pages.features.database.security.privacy.list')
  })

  const securityPrivacyNoticeList = computed(() => {
    return tm('pages.features.database.security.privacy.notice.list')
  })

  const faqList = computed(() => {
    return tm('pages.features.database.faq.list')
  })
</script>

<template>
  <q-page>
    <section class="section section-home">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body column no-wrap">
            <div class="section__main q-pb-xl">
              <div class="section__heating q-pb-lg">
                <span class="note q-mb-md">
                  {{ t('pages.features.database.home.note') }}
                </span>
                <h1 class="section__title q-mb-lg">
                  {{ t('pages.features.database.home.title') }}
                </h1>
                <p class="section__description q-mb-lg">
                  {{ t('pages.features.database.home.description') }}
                </p>
                <q-btn :to="localeTo('download')"
                       unelevated
                       rounded
                       class="btn-start btn-download q-mb-lg">
                  {{ t('buttons.start') }}
                </q-btn>
              </div>
              <div class="section__image column">
                <img :src="imageHome" alt=""/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-workflow">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.database.workflow.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.workflow.title') }}
              </h1>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.database.workflow.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list class="flex">
                <q-item v-for="item in workflowList"
                        :key="item.id"
                        class="col q-pa-none">
                  <q-item-section class="items-start">
                    <span class="q-mb-md">{{item.note}}</span>
                    <h3 class="q-mb-md">{{item.title}}</h3>
                    <p class="q-mb-xl">{{item.description}}</p>
                    <q-btn
                      flat
                      dense
                      v-if="item.link"
                      icon-right="arrow_forward"
                      class="q-mt-auto btn-link"
                      :label="t('buttons.explore', { data: t(`pages.features.${item.link}.title`) })"
                      :to="localeTo(item.link)"
                    />
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-steps">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.database.steps.note') }}
              </span>
              <h1 class="section__title">
                {{ t('pages.features.database.steps.title') }}
              </h1>
            </div>
            <div class="section__main">
              <q-list class="flex">
                <q-item v-for="(item, index) in stepsList"
                        :key="item.id"
                        class="col q-pa-none">
                  <q-item-section class="column no-wrap">
                    <span class="q-item__count">0{{(index + 1)}}</span>
                    <h3 class="q-item__title">{{item.title}}</h3>
                    <p class="q-item__description">{{item.description}}</p>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-starts">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head">
              <span class="note q-mb-md">
                {{ t('pages.features.database.starts.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.starts.title') }}
              </h1>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.database.starts.description') }}
              </p>

              <q-list>
                <q-item v-for="item in startsList"
                        :key="item.id"
                        class="q-pa-none q-mb-lg">
                  <q-item-section avatar>
                    <q-icon :name="item.icon" />
                  </q-item-section>
                  <q-item-section>
                    <span class="q-mb-sm">{{(item.title)}}</span>
                    <p>{{item.description}}</p>
                  </q-item-section>
                </q-item>
              </q-list>

              <q-btn :to="localeTo('download')"
                     unelevated
                     rounded
                     class="btn-start btn-download q-mb-lg">
                {{ t('buttons.start') }}
              </q-btn>
            </div>
            <div class="section__main">
              <img :src="imageStarts" alt=""/>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-supports">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.database.supports.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.supports.title') }}
              </h1>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.database.supports.description') }}
              </p>
            </div>
            <div class="section__main q-mb-xl">
              <q-list class="flex">
                <q-item v-for="item in supportsList"
                        :key="item.id">
                  <q-item-section class="q-pb-sm q-mb-md">
                    <span>{{(item.title)}}</span>
                  </q-item-section>
                  <q-item-section>
                    <p v-for="subItem in item.subList" :key="subItem.id">
                      {{subItem.title}} - <span>{{subItem.version}}</span>
                    </p>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
            <div class="section__foot">
              <p>
                {{ t('pages.features.database.supports.notice') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-safety">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-lg">
              <h3 class="section__title q-mb-md">
                {{ t('pages.features.database.safety.title') }}
              </h3>
              <p class="section__description q-mb-xs"
                 v-for="item in safetyDescriptionList"
                 :key="item.id">
                {{ item }}
              </p>
            </div>
            <div class="section__main">
              <q-list class="flex no-wrap">
                <q-item v-for="item in safetyList"
                        :key="item.id"
                        class="">
                  <q-item-section>
                    <q-icon :name="item.icon" class="q-mb-md"/>
                    <span>{{ item.title }}</span>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-sql">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head">
              <span class="note q-mb-md">
                {{ t('pages.features.database.sql.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.sql.title') }}
              </h1>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.database.sql.description') }}
              </p>

              <div class="notice flex q-pt-lg q-pb-xl">
                <q-icon name="polyline" class="q-mr-md"/>
                <div class="column">
                  <span class="q-mb-sm">
                    {{ t('pages.features.database.sql.notice.title') }}
                  </span>
                  <p>
                    {{ t('pages.features.database.sql.notice.description') }}
                  </p>
                </div>
              </div>
            </div>

            <div class="section__main q-pb-xl">
              <img :src="imageSql" alt=""/>
            </div>

            <div class="section__foot flex">
              <div class="col">
                <div class="section__foot-heating flex no-wrap q-pr-xl">
                  <q-icon name="keyboard_alt" class="q-mr-lg"/>
                  <div class="column">
                    <span class="q-mb-sm">
                      {{ t('pages.features.database.sql.flow.title') }}
                    </span>
                    <p>
                      {{ t('pages.features.database.sql.flow.description') }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="col">
                <q-list class="flex no-wrap">
                  <q-item v-for="item in sqlList"
                          :key="item.id"
                          class="q-pa-none column">
                    <q-item-section class="q-mb-sm">
                      <p>{{(item.title)}}</p>
                    </q-item-section>
                    <q-item-section class="no-wrap">
                      <div class="q-item__section-list q-mr-sm q-pa-sm"
                           v-for="icon in item.icons" :key="icon.id">
                        <q-icon :name="icon" />
                      </div>

                      <div class="q-item__section-list q-mr-sm q-pa-sm"
                           v-for="text in item.texts" :key="text.id">
                        <span>{{text}}</span>
                      </div>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-grid">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.database.grid.note') }}
              </span>
              <div class="section__head-heating row">
                <div class="col q-pr-xl">
                  <h1 class="section__title q-mb-md">
                    {{ t('pages.features.database.grid.title') }}
                  </h1>
                </div>
                <div class="col">
                  <p class="section__description">
                    {{ t('pages.features.database.grid.description') }}
                  </p>
                </div>
              </div>
            </div>
            <div class="section__main">
              <q-list class="flex">
                <q-item v-for="item in gridList"
                        :key="item.id">
                  <q-item-section class="q-mb-md no-wrap">
                    <q-icon :name="item.icon" class="q-mr-sm"/>
                    <span>{{item.title}}</span>
                  </q-item-section>
                </q-item>
              </q-list>
              <picture class="flex">
                <img :src="imageGrid" alt=""/>
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-preview">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head">
              <div class="q-mb-lg">
                <span class="note q-mb-md">
                {{ t('pages.features.database.sqlPreview.note') }}
              </span>
                <h1 class="section__title q-mb-md">
                  {{ t('pages.features.database.sqlPreview.title') }}
                </h1>
                <p class="section__description q-mb-sm"
                   v-for="item in previewDescriptionList"
                   :key="item.id">
                  {{ item }}
                </p>
              </div>

              <q-btn :to="localeTo('download')"
                     unelevated
                     rounded
                     class="btn-start btn-download q-mb-lg">
                {{ t('buttons.start') }}
              </q-btn>
            </div>
            <div class="section__main">
              <img :src="imageSql2" alt=""/>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-diagram">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <div class="q-mb-lg">
                <span class="note q-mb-md">
                  {{ t('pages.features.database.diagram.note') }}
                </span>
                <h1 class="section__title q-mb-md">
                  {{ t('pages.features.database.diagram.title') }}
                </h1>
              </div>
              <p class="section__description q-mb-md"
                 v-for="item in diagramDescriptionList"
                 :key="item.id">
                {{ item }}
              </p>
            </div>
            <div class="section__main">
              <picture class="flex">
                <img :src="imageDiagram" alt=""/>
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-beyond">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-lg">
              <span class="note q-mb-md">
                {{ t('pages.features.database.sqlBeyond.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.sqlBeyond.title') }}
              </h1>
              <p class="section__description q-mb-sm">
                {{ t('pages.features.database.sqlBeyond.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list class="flex">
                <q-item v-for="item in beyondList"
                        :key="item.id">
                  <q-item-section>
                    <span class="q-mb-md">{{item.title}}</span>
                    <p>{{item.description}}</p>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-import">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.database.import.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.import.title') }}
              </h1>
              <p class="section__description q-mb-md"
                 v-for="item in importDescriptionList"
                 :key="item.id">
                {{ item }}
              </p>
            </div>
            <div class="section__main">
              <q-list>
                <q-item v-for="(item, index) in importList"
                        :key="item.id"
                        class="q-pa-none q-mb-lg"
                        :class="index < importList.length - 1 ? 'q-pb-md' : ''">
                  <q-item-section avatar>
                    <q-icon :name="item.icon" />
                  </q-item-section>
                  <q-item-section>
                    <span class="q-mb-sm">{{item.title}}</span>
                    <p>{{item.description}}</p>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-security">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.database.security.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.security.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.database.security.description') }}
              </p>
            </div>
            <div class="section__main">
              <div class="col">
                <span class="note q-mb-md">
                  {{ t('pages.features.database.security.readMode.note') }}
                </span>
                <h2 class="q-mb-md">
                  {{ t('pages.features.database.security.readMode.title') }}
                </h2>
                <p class="section__description q-mb-md"
                   v-for="item in securityDescriptionList"
                   :key="item.id">
                  {{ item }}
                </p>
                <div class="notice flex q-pt-lg q-pb-xl">
                  <q-icon name="polyline" class="q-mr-md"/>
                  <div class="column">
                  <span class="q-mb-sm">
                    {{ t('pages.features.database.security.readMode.notice.title') }}
                  </span>
                    <p>
                      {{ t('pages.features.database.security.readMode.notice.description') }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="col">
                <q-list class="flex q-mb-md">
                  <q-item class="col-auto q-pa-none"
                          v-for="item in securityStepsList"
                          :key="item">
                    <q-item-section>
                      <span>{{item}}</span>
                    </q-item-section>
                  </q-item>
                </q-list>
                <picture class="flex">
                  <img :src="imageDatabase" alt=""/>
                </picture>
              </div>
            </div>
            <div class="section__foot q-pt-xl">
              <div class="col column justify-center">
                <q-list class="flex no-wrap q-mb-lg">
                  <q-item v-for="item in securityPrivacyNoticeList"
                          :key="item.id"
                          class="">
                    <q-item-section>
                      <q-icon :name="item.icon" class="q-mb-md"/>
                      <span>{{ item.title }}</span>
                    </q-item-section>
                  </q-item>
                </q-list>
                <p class="q-mb-lg">
                  {{ t('pages.features.database.security.privacy.notice.description') }}
                </p>
              </div>
              <div class="col">
                <span class="note q-mb-md">
                  {{ t('pages.features.database.security.privacy.note') }}
                </span>
                <h2 class="q-mb-md">
                  {{ t('pages.features.database.security.privacy.title') }}
                </h2>
                <q-list>
                  <q-item v-for="item in securityPrivacyList"
                          :key="item.id"
                          class="q-pa-none q-mb-lg">
                    <q-item-section avatar>
                      <q-icon :name="item.icon" />
                    </q-item-section>
                    <q-item-section>
                      <span class="q-mb-sm">{{(item.title)}}</span>
                      <p>{{item.description}}</p>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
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
                {{ t('pages.features.database.faq.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.database.faq.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.database.faq.description') }}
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
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__main column justify-center items-center">
              <h1 class="section__title q-mb-md">
                {{t('pages.features.database.cta.title')}}
              </h1>
              <p class="section__subtitle q-mb-md">
                {{ t('pages.features.database.cta.subtitle') }}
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
    padding: 40px 0;

    @media (min-width: 77.5em) {
      padding: 80px 0;
    }

    @media (min-width: 158.5em) {
      padding: 100px 0;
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

  .section {
    &-home {
      position: relative;
      padding: 60px 0 20px;
      background: radial-gradient(79.06% 35.36% at 75% 25%, #06364D 0%, #011C37 100%);

      @media (min-width: 77.5em) {
        height: 100vh;
        min-height: 840px;
        padding: 80px 0;
      }

      @media (min-width: 90em) {
        min-height: 880px;
      }

      @media (min-width: 118.5em) {
        min-height: 960px;
      }

      @media (min-width: 158.5em) {
        min-height: 1000px;
        padding: 100px 0;
      }

      &:after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 408px;
        height: 170px;
        display: none;
        opacity: 0.4;
        background:
          linear-gradient(
            -234deg,
            rgba(1, 28, 55, 0) 0%,
            rgba(1, 28, 55, 0.92) 61.96%,
            #011c37 100%
          ),
          url("../../assets/images/decor/Decor-3.png")
          center / cover no-repeat;

        @media (min-width: 64em) {
          display: inline-block;
        }

        @media (min-width: 77.5em) {
          height: 328px;
        }
      }

      .section {
        &__body {
          position: relative;
          z-index: 1;
          padding-top: 40px;

          @media (min-width: 77.5em) {
            padding-top: 74px;
            height: 100%;
          }
        }

        &__main {
          display: flex;
          flex-direction: column;

          @media (min-width: 48em) {
            flex-direction: row;
            margin: 0 -16px;
          }

          @media (min-width: 64em) {
            margin: 0 -28px;
          }

          @media (min-width: 90em) {
            margin: 0 -32px;
          }

          @media (min-width: 118.5em) {
            margin: 0 -40px;
          }
        }

        &__heating,
        &__image {
          @media (min-width: 48em) {
            width: 50%;
            padding: 0 16px;
          }

          @media (min-width: 64em) {
            padding: 0 28px;
          }

          @media (min-width: 90em) {
            padding: 0 32px;
          }

          @media (min-width: 118.5em) {
            padding: 0 40px;
          }
        }

        &__heating {
          @media (min-width: 64em) {
            padding-top: 30px;
          }

          @media (min-width: 90em) {
            padding-top: 60px;
          }

          @media (min-width: 118.5em) {
            padding-top: 80px;
          }
        }

        &__image {
          width: 100%;
          max-width: 414px;
          margin: 0 auto;

          @media (min-width: 64em) {
            width: 50%;
            max-width: none;
          }

          img {
            width: 100%;
            height: auto;
            object-fit: contain;
          }
        }
      }
    }

    &-workflow {
      background: #06273B;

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

        span {
          font-weight: 600;
          line-height: 150%;
          color: #03D5FF;
          font-size: 0.625rem;
          letter-spacing: 0.041rem;

          @media (min-width: 64em) {
            font-size: 0.75rem;
          }

          @media (min-width: 90em) {
            font-size: 0.875rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.125rem;
          }
        }

        h3 {
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 120%;
          letter-spacing: -0.48px;

          @media (min-width: 64em) {
            font-size: 1.375rem;
          }

          @media (min-width: 90em) {
            font-size: 1.5rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.75rem;
          }
        }

        p {
          color: #A9B9BC;
          font-size: 0.875rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 64em) {
            font-size: 1rem;
          }

          @media (min-width: 90em) {
            font-size: 1.125rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.375rem;
          }
        }

        .q-btn {
          padding: 0;
          margin-top: auto;
          font-weight: 600;
          line-height: 150%;
          color: #03D5FF;
          font-size: 0.75rem;
          letter-spacing: 0.047rem;

          @media (min-width: 64em) {
            font-size: 0.875rem;
          }

          @media (min-width: 90em) {
            font-size: 1rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.25rem;
          }

          :deep {
            .q-icon {
              font-size: 0.875rem;
            }
          }
        }


      }

      .q-item {
        margin-bottom: 24px;

        @media (min-width: 48em) {
          padding: 0 12px;
          margin-bottom: 0;
        }

        @media (min-width: 158.5em) {
          padding: 0 24px;
        }

        &__section {
          justify-content: normal;
          padding: 16px;
          border-radius: 8px;
          border: 1px solid rgba(3, 213, 255, 0.18);
          background: #011C37;

          @media (min-width: 48em) {
          }

          @media (min-width: 77.5em) {
            padding: 28px;
          }

          @media (min-width: 118.5em) {
          }
        }
      }

      :deep {
        .q-btn {
          &__content {
            flex-wrap: nowrap;
            text-align: left;
          }
        }
      }
    }

    &-steps {
      .section {
        &__head {
          @media (min-width: 77.5em) {
            max-width: 75%;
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

    &-starts {
      background: #06273B;

      img {
        width: 100%;
        height: auto;
        border-radius: 14px;
      }

      .q-list {
        span {
          font-size: 1rem;
          font-weight: 600;
          line-height: 120%;
          letter-spacing: -0.44px;

          @media (min-width: 64em) {
            font-size: 1.125rem;
          }

          @media (min-width: 90em) {
            font-size: 1.25rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.5rem;
          }
        }

        p {
          color: #A9B9BC;
          font-size: 0.75rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 64em) {
            font-size: 0.875rem;
          }

          @media (min-width: 90em) {
            font-size: 1rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.25rem;
          }
        }
      }

      .q-item {
        &__section {
          &--avatar {
            min-width: auto;
          }
        }
      }

      .q-icon {
        color: #03D5FF;
      }

      .section {
        &__body {
          @media (min-width: 48em) {
            display: flex;
          }
        }

        &__head {
          margin-bottom: 48px;

          @media (min-width: 48em) {
            padding-right: 16px;
            margin: 0;
          }

          @media (min-width: 64em) {
            flex: 50%;
            padding-right: 32px;
          }

          @media (min-width: 77.5em) {

            padding-right: 48px;
          }

          @media (min-width: 90em) {
            padding-right: 64px;
          }
        }

        &__main {
          @media (min-width: 64em) {
            flex: 40%;
          }
        }
      }
    }

    &-supports {
      .q-list {
        margin: 0 -12px;
        flex-direction: column;

        @media (min-width: 48em) {
          flex-direction: row;
          align-items: normal;
        }

        @media (min-width: 77.5em) {
          margin: 0 -24px;
        }

        @media (min-width: 118.5em) {
          margin: 0 -36px;
        }
      }

      .q-item {
        flex-direction: column;
        margin-bottom: 24px;
        padding: 0 12px;

        @media (min-width: 48em) {
          margin-bottom: 0;
          flex: calc(100% / 3);
        }

        @media (min-width: 77.5em) {
          padding: 0 24px;
        }

        @media (min-width: 118.5em) {
          padding: 0 36px;
        }

        &__section {
          &:first-of-type {
            flex: 1;
            border-bottom: 1px solid rgba(#03D5FF, 0.18);

            span {
              font-size: 1.25rem;
              font-weight: 600;
              line-height: 120%;
              letter-spacing: -0.44px;

              @media (min-width: 64em) {
                font-size: 1.375rem;
              }

              @media (min-width: 90em) {
                font-size: 1.5rem;
              }

              @media (min-width: 158.75em) {
                font-size: 1.75rem;
              }
            }
          }

          &:last-of-type {
            justify-content: initial;
            margin: 0;

            p {
              font-size: 0.875rem;
              font-weight: 500;
              line-height: 150%;

              @media (min-width: 64em) {
                font-size: 1rem;
              }

              @media (min-width: 90em) {
                font-size: 1.125rem;
              }

              @media (min-width: 158.75em) {
                font-size: 1.375rem;
              }
            }

            span {
              color: #A9B9BC;
              font-size: 0.75rem;
              font-weight: inherit;
              line-height: inherit;

              @media (min-width: 64em) {
                font-size: 0.875rem;
              }

              @media (min-width: 90em) {
                font-size: 1rem;
              }

              @media (min-width: 158.75em) {
                font-size: 1.25rem;
              }
            }
          }
        }
      }

      .section {
        &__foot {
          p {
            color: #A9B9BC;
            font-size: 0.75rem;
            font-weight: 500;
            line-height: 150%;

            @media (min-width: 64em) {
              font-size: 0.875rem;
            }

            @media (min-width: 90em) {
              font-size: 1rem;
            }

            @media (min-width: 158.75em) {
              font-size: 1.25rem;
            }
          }
        }
      }
    }

    &-safety {
      background: #06273B;
      padding: 20px 0;

      @media (min-width: 77.5em) {
        padding: 40px 0;
      }

      @media (min-width: 158.5em) {
        padding: 60px 0;
      }

      .q-list {
        margin: 0 -8px;
      }

      .q-item {
        min-height: auto;
        padding: 0 8px;
        flex: calc(100% / 3);

        &__section {
          text-align: center;
          justify-content: center;
          align-items: center;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid rgba(#03D5FF, 0.18);
          background: #011C37;
          font-size: 1rem;
          font-weight: 600;
          line-height: 150%;
          letter-spacing: 0.8px;

          @media (max-width: 37.49em) {
            padding: 8px 2px;
            font-size: 0.8125rem;
            letter-spacing: normal;
            overflow-wrap: anywhere;
          }

          @media (min-width: 64em) {
            font-size: 1.125rem;
            white-space: nowrap;
          }

          @media (min-width: 90em) {
            padding: 20px;
            font-size: 1.25rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.5rem;
          }

          span {
            margin-top: auto;
          }
        }
      }

      .q-icon {
        font-size: 2rem;
        color: #03D5FF;
      }

      .section {
        &__body {
          display: flex;
          flex-direction: column;

          @media (min-width: 77.5em) {
            flex-direction: row;
            align-items: center;
          }
        }

        &__head {
          @media (min-width: 77.5em) {
            padding-right: 60px;
          }
        }

        &__main {
          @media (min-width: 77.5em) {
            flex: 90%;
          }
        }
      }
    }

    &-sql {
      img {
        width: 100%;
        height: auto;
      }

      .notice {
        border-top: 1px solid rgba(#03D5FF, 0.18);
        flex-wrap: nowrap;

        span {
          font-size: 1rem;
          font-weight: 600;
          line-height: 120%;

          @media (min-width: 64em) {
            font-size: 1.125rem;
          }

          @media (min-width: 90em) {
            font-size: 1.25rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.5rem;
          }
        }

        p {
          color: #A9B9BC;
          font-size: 0.75rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 64em) {
            font-size: 0.875rem;
          }

          @media (min-width: 90em) {
            font-size: 1rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.25rem;
          }
        }

        .q-icon {
          font-size: 1.375rem;
          color: #03D5FF;
        }
      }

      .section {
        &__body {
          @media (min-width: 48em) {
            display: flex;
            flex-wrap: wrap;
          }
        }

        &__head {
          margin-bottom: 48px;

          @media (min-width: 48em) {
            padding-right: 16px;
            margin: 0;
          }

          @media (min-width: 64em) {
            padding-right: 32px;
          }

          @media (min-width: 77.5em) {
            max-width: 50%;
            padding-right: 48px;
          }

          @media (min-width: 90em) {
            padding-right: 64px;
          }
        }

        &__main {
          @media (min-width: 77.5em) {
            max-width: 50%;
          }
        }

        &__foot {
          flex-direction: column;
          flex: 1;

          @media (min-width: 64em) {
            flex-direction: row;
          }

          .q-list {
            flex-direction: column;
            margin: 0 -8px;

            @media (min-width: 37.5em) {
              flex-direction: row;
            }

            @media (min-width: 48em) {
              margin: 0 -16px;
            }

            @media (min-width: 77.5em) {
              margin: 0 -24px;
            }

            p {
              font-size: 0.75rem;
              font-weight: 600;
              line-height: 120%;

              @media (min-width: 64em) {
                font-size: 0.875rem;
              }

              @media (min-width: 90em) {
                font-size: 1rem;
              }

              @media (min-width: 158.75em) {
                font-size: 1.25rem;
              }
            }

            .q-icon,
            span {
              font-size: inherit;
              color: inherit;
              font-weight: inherit;
              line-height: inherit;
            }
          }

          .q-item {
            flex: calc(100% / 3);
            padding: 0 8px;
            margin-bottom: 16px;

            @media (min-width: 37.5em) {
              margin: 0;
            }

            @media (min-width: 48em) {
              padding: 0 16px;
            }

            @media (min-width: 77.5em) {
              padding: 0 24px;
            }

            &__section {
              &-list {
                display: flex;
                justify-content: center;
                align-items: center;
                text-align: center;
                min-width: 36px;
                min-height: 36px;
                border-radius: 6px;
                border: 1px solid #03D5FF;
                font-size: 0.75rem;
                font-weight: 500;
                line-height: 100%;
                color: #03D5FF;

                @media (min-width: 64em) {
                  font-size: 0.875rem;
                }

                @media (min-width: 90em) {
                  font-size: 1rem;
                }

                @media (min-width: 158.75em) {
                  font-size: 1.25rem;
                }
              }

              &:last-of-type {
                min-width: 36px;
                flex-direction: row;
                justify-content: flex-start;
                margin-left: 0;
              }
            }
          }

          &-heating {
            margin-bottom: 24px;

            @media (min-width: 65em) {
              margin: 0;
            }

            span {
              font-size: 1.25rem;
              font-weight: 600;
              line-height: 120%;

              @media (min-width: 64em) {
                font-size: 1.375rem;
              }

              @media (min-width: 90em) {
                font-size: 1.5rem;
              }

              @media (min-width: 158.75em) {
                font-size: 1.75rem;
              }
            }

            p {
              color: #A9B9BC;
              font-size: 0.75rem;
              font-weight: 400;
              line-height: 150%;

              @media (min-width: 64em) {
                font-size: 0.875rem;
              }

              @media (min-width: 90em) {
                font-size: 1rem;
              }

              @media (min-width: 158.75em) {
                font-size: 1.25rem;
              }
            }

            .q-icon {
              font-size: 2.125rem;
              color: #03D5FF;
            }
          }
        }
      }
    }

    &-grid {
      background: #06273B;

      img {
        width: 100%;
        height: auto;
      }

      .q-list {
        margin: 0 -8px;

        @media (min-width: 64em) {
          margin: 0 -16px;
        }

        @media (min-width: 90em) {
          margin: 0 -24px;
        }

        span {
          font-size: 1rem;
          font-weight: 600;
          line-height: 120%;

          @media (min-width: 64em) {
            font-size: 1.125rem;
          }

          @media (min-width: 90em) {
            font-size: 1.25rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.5rem;
          }
        }
      }

      .q-item {
        padding: 0 8px;
        flex: 100%;

        @media (min-width: 37.5em) {
          flex: 50%;
        }

        @media (min-width: 64em) {
          padding: 0 16px;
        }

        @media (min-width: 77.5em) {
          flex: 25%;
        }

        @media (min-width: 90em) {
          padding: 0 -24px;
        }

        &__section {
          flex-direction: row;
          align-items: center;
          justify-content: flex-start;
        }
      }

      .q-icon {
        color: #03D5FF;
        font-size: 1.5rem;
      }

      .section {
        &__head {
          .col {
            &:first-of-type {
              @media (min-width: 77.5em) {
                flex: 50%;
              }
            }
          }

          &-heating {
            display: flex;
            flex-direction: column;

            @media (min-width: 77.5em) {
              flex-direction: row;
              flex-wrap: nowrap;
            }
          }
        }
      }
    }

    &-preview {
      img {
        width: 100%;
        height: auto;
        border-radius: 14px;
      }

      .section {
        &__head {
          margin-bottom: 48px;

          @media (min-width: 48em) {
            padding-right: 16px;
            margin: 0;
          }

          @media (min-width: 64em) {
            padding-right: 32px;
          }

          @media (min-width: 77.5em) {
            flex: 50%;
            padding-right: 48px;
          }

          @media (min-width: 90em) {
            padding-right: 64px;
          }
        }

        &__body {
          @media (min-width: 48em) {
            display: flex;
          }
        }
      }
    }

    &-diagram {
      background: #06273B;

      img {
        width: 100%;
        height: auto;
      }
    }

    &-beyond {
      .q-list {
        margin: 0 -5px;

        @media (min-width: 64em) {
          margin: 0 -10px;
        }

        @media (min-width: 158.75em) {
          margin: 0 -20px;
        }

        span {
          font-size: 1.125rem;
          font-weight: 600;
          line-height: 120%;

          @media (min-width: 64em) {
            font-size: 1.25rem;
          }

          @media (min-width: 90em) {
            font-size: 1.375rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.625rem;
          }
        }

        p {
          color: #A9B9BC;
          font-size: 0.75rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 64em) {
            font-size: 0.875rem;
          }

          @media (min-width: 90em) {
            font-size: 1rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.25rem;
          }
        }
      }

      .q-item {
        padding: 0 5px;
        margin-bottom: 10px;
        flex: 100%;

        @media (min-width: 37.5em) {
          flex: 50%;
        }

        @media (min-width: 64em) {
          padding: 0 10px;
          margin-bottom: 20px;
        }

        @media (min-width: 158.75em) {
          padding: 0 -20px;
          margin-bottom: 40px;
        }

        &__section {
          justify-content: flex-start;
          padding: 12px;
          background: #17474C;
          border-radius: 8px;

          @media (min-width: 64em) {
            padding: 16px;
          }

          @media (min-width: 90em) {
            padding: 24px;
          }
        }
      }

      .section {
        &__body {
          @media (min-width: 64em) {
            display: flex;
          }
        }

        &__head {
          @media (min-width: 48em) {
            padding-right: 16px;
          }

          @media (min-width: 64em) {
            flex: 50%;
            padding-right: 32px;
          }

          @media (min-width: 77.5em) {
            flex: 50%;
            padding-right: 48px;
          }

          @media (min-width: 90em) {
            padding-right: 64px;
          }
        }

        &__main {
          flex: 70%;

          @media (min-width: 64em) {
            flex: 70%;
          }
        }
      }
    }

    &-import {
      background: #06273B;

      .note {
        @media (min-width: 64em) {
          max-width: 65%;
        }

        @media (min-width: 90em) {
          max-width: none;
        }
      }

      .q-list {
        span {
          font-size: 1rem;
          font-weight: 600;
          line-height: 120%;
          letter-spacing: -0.44px;

          @media (min-width: 64em) {
            font-size: 1.125rem;
          }

          @media (min-width: 90em) {
            font-size: 1.25rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.5rem;
          }
        }

        p {
          color: #A9B9BC;
          font-size: 0.75rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 64em) {
            font-size: 0.875rem;
          }

          @media (min-width: 90em) {
            font-size: 1rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.25rem;
          }
        }
      }

      .q-item {
        align-items: flex-start;

        &__section {
          &--avatar {
            min-width: auto;
          }
        }

        &:not(:last-of-type) {
          border-bottom: 1px solid rgba(#03D5FF, 0.18);
        }
      }

      .q-icon {
        color: #03D5FF;
        font-size: 2rem;
      }

      .section {
        &__body {
          @media (min-width: 64em) {
            display: flex;
          }
        }

        &__head {
          margin-bottom: 48px;

          @media (min-width: 48em) {
            padding-right: 16px;
            margin: 0;
          }

          @media (min-width: 64em) {
            flex: 50%;
            padding-right: 32px;
          }

          @media (min-width: 77.5em) {
            padding-right: 48px;
          }

          @media (min-width: 90em) {
            padding-right: 64px;
          }
        }

        &__main {
          @media (min-width: 64em) {
            flex: 60%;
          }
        }
      }
    }

    &-security {
      img {
        width: 100%;
        height: auto;
      }

      .notice {
        flex-wrap: nowrap;

        span {
          font-size: 1rem;
          font-weight: 600;
          line-height: 120%;

          @media (min-width: 64em) {
            font-size: 1.125rem;
          }

          @media (min-width: 90em) {
            font-size: 1.25rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.5rem;
          }
        }

        p {
          color: #A9B9BC;
          font-size: 0.75rem;
          font-weight: 400;
          line-height: 150%;

          @media (min-width: 64em) {
            font-size: 0.875rem;
          }

          @media (min-width: 90em) {
            font-size: 1rem;
          }

          @media (min-width: 158.75em) {
            font-size: 1.25rem;
          }
        }

        .q-icon {
          font-size: 1.375rem;
          color: #03D5FF;
        }
      }

      .section {
        &__main {
          display: flex;
          flex-direction: column;
          border-bottom: 1px solid rgba(#03D5FF, 0.18);

          @media (min-width: 64em) {
            flex-direction: row;
          }

          .note {
            &:before {
              display: none;
            }
          }

          .col {
            &:first-of-type {
              @media (min-width: 48em) {
                padding-right: 16px;
              }

              @media (min-width: 64em) {
                flex: 40%;
                padding-right: 32px;
              }

              @media (min-width: 77.5em) {
                flex: 50%;
                padding-right: 48px;
              }

              @media (min-width: 90em) {
                padding-right: 64px;
              }
            }
          }

          .q-list {
            flex-direction: column;
            justify-content: flex-start;
            margin-left: -16px;
            margin-right: -16px;

            @media (min-width: 37.5em) {
              flex-direction: row;
              justify-content: space-between;
            }
          }

          .q-item {
            position: relative;
            flex: auto;
            padding: 0 16px;
            min-height: auto;
            font-size: 0.75rem;
            font-weight: 400;
            line-height: 150%;

            @media (min-width: 64em) {
              font-size:0.875rem;
            }

            @media (min-width: 90em) {
              font-size: 1rem;
            }

            @media (min-width: 158.75em) {
              font-size: 1.25rem;
            }

            &__section {
              flex: none;
              padding: 6px 12px;
              border-radius: 8px;
              background: #17474C;

              @media (min-width: 77.5em) {
                padding: 12px;
              }
            }

            &:nth-of-type(2) {
              margin: 40px 0;

              @media (min-width: 37.5em) {
                justify-content: center;
                margin: 0;
              }

              &:before,
              &:after {
                content: '\2192';
                position: absolute;
                z-index: 1;
                left: 50px;
                margin: auto;
                width: 27px;
                height: 27px;
                color: #0AFDFF;
                font-size: 1.125rem;
                font-weight: 400;
                line-height: 150%;
                transform: rotate(90deg);

                @media (min-width: 37.5em) {
                  top: 0;
                  bottom: 0;
                  left: auto;
                  height: 27px;
                  transform: none;
                }

                @media (min-width: 64em) {
                  height: 30px;
                  font-size: 1.25rem;
                }

                @media (min-width: 77.5em) {
                  height: 33px;
                  font-size: 1.375rem;
                }
              }

              &:before {
                top: 135%;

                @media (min-width: 37.5em) {
                  top: 0;
                  right: 100%;
                }

                @media (min-width: 64em) {
                  right: 95%;
                }

                @media (min-width: 90em) {
                  right: 100%;
                }
              }

              &:after {
                bottom: 105%;

                @media (min-width: 37.5em) {
                  bottom: 0;
                  left: 100%;
                }

                @media (min-width: 64em) {
                  left: 95%;
                }

                @media (min-width: 90em) {
                  left: 100%;
                }
              }
            }

            &:last-of-type {
              @media (min-width: 37.5em) {
                justify-content: flex-end;
              }
            }
          }
        }

        &__foot {
          display: flex;
          flex-direction: column;

          @media (min-width: 64em) {
            flex-direction: row;
          }

          .note {
            &:before {
              display: none;
            }
          }

          .col {
            &:first-of-type {
              @media (min-width: 48em) {
                padding-right: 16px;
              }

              @media (min-width: 64em) {
                flex: 40%;
                padding-right: 32px;
              }

              @media (min-width: 77.5em) {
                flex: 50%;
                padding-right: 48px;
              }

              @media (min-width: 90em) {
                padding-right: 64px;
              }

              span {
                font-size: 1rem;
                font-weight: 600;
                line-height: 150%;
                letter-spacing: 0.8px;

                @media (min-width: 64em) {
                  font-size: 1.125rem;
                  white-space: nowrap;
                }

                @media (min-width: 90em) {
                  font-size: 1.25rem;
                }

                @media (min-width: 158.75em) {
                  font-size: 1.5rem;
                }
              }

              p {
                text-align: center;
                color: #A9B9BC;
                font-size: 0.75rem;
                font-weight: 400;
                line-height: 150%;

                @media (min-width: 64em) {
                  font-size: 0.875rem;
                }

                @media (min-width: 90em) {
                  font-size: 1rem;
                }

                @media (min-width: 158.75em) {
                  font-size: 1.25rem;
                }
              }

              .q-list {
                position: relative;
                margin-left: -16px;
                margin-right: -16px;

                @media (min-width: 37.5em) {
                  margin-left: -24px;
                  margin-right: -24px;
                }

                @media (min-width: 48em) {
                  margin-left: -32px;
                  margin-right: -32px;
                }

                @media (min-width: 77.5em) {
                  margin-left: -64px;
                  margin-right: -64px;
                }

                &:before {
                  content: '';
                  position: absolute;
                  z-index: -1;
                  top: 0;
                  bottom: 0;
                  left: 0;
                  right: 0;
                  margin: auto;
                  width: 50%;
                  height: 1px;
                  background: rgba(#03D5FF, 0.18);
                }
              }

              .q-item {
                min-height: auto;
                padding: 0 16px;
                flex: 50%;

                @media (min-width: 37.5em) {
                  padding: 0 24px;
                }

                @media (min-width: 48em) {
                  padding: 0 32px;
                }

                @media (min-width: 77.5em) {
                  padding: 0 64px;
                }

                &__section {
                  position: relative;
                  text-align: center;
                  justify-content: center;
                  align-items: center;
                  padding: 12px 6px;
                  border-radius: 8px;
                  border: 1px solid rgba(#03D5FF, 0.18);
                  background: #06273B;

                  @media (min-width: 64em) {
                    white-space: nowrap;
                  }

                  @media (min-width: 90em) {
                    padding: 20px 10px;
                  }

                  &:before {
                    content: '\e5e0';
                    position: absolute;
                    z-index: -1;
                    top: 0;
                    bottom: 0;
                    margin: auto;
                    width: 8px;
                    height: 8px;
                    font-size: 0.5rem;
                    font-family: 'Material Symbols Rounded';
                    color: #03D5FF;

                    @media (min-width: 37.5em) {
                      width: 16px;
                      height: 16px;
                      font-size: 1rem;
                    }
                  }
                }

                &:first-of-type {
                  .q-item__section {
                    &:before {
                      left: calc(100% + 10px);
                    }
                  }
                }

                &:last-of-type {
                  .q-item__section {
                    &:before {
                      right: calc(100% + 10px);
                      transform: scale(-1,1);
                    }
                  }
                }
              }

              .q-icon {
                font-size: 2.5rem;
                color: #03D5FF;
              }
            }

            &:last-of-type {
              .q-list {
                span {
                  font-size: 1rem;
                  font-weight: 600;
                  line-height: 120%;
                  letter-spacing: -0.44px;

                  @media (min-width: 64em) {
                    font-size: 1.125rem;
                  }

                  @media (min-width: 90em) {
                    font-size: 1.25rem;
                  }

                  @media (min-width: 158.75em) {
                    font-size: 1.5rem;
                  }
                }

                p {
                  color: #A9B9BC;
                  font-size: 0.75rem;
                  font-weight: 400;
                  line-height: 150%;

                  @media (min-width: 64em) {
                    font-size: 0.875rem;
                  }

                  @media (min-width: 90em) {
                    font-size: 1rem;
                  }

                  @media (min-width: 158.75em) {
                    font-size: 1.25rem;
                  }
                }
              }

              .q-item {
                &__section {
                  &--avatar {
                    min-width: auto;
                  }
                }
              }

              .q-icon {
                color: #03D5FF;
              }
            }
          }
        }
      }
    }

    &-faq {
      position: relative;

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
      text-align: center;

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
        background: url("../../assets/images/features/projects/Decor-1.png") center right / cover no-repeat;
        pointer-events: none;

        @media (min-width: 64em) {
          display: inline-block;
        }

        @media (min-width: 77.5em) {
          width: 170px;
          height: calc(100% - 80px);
        }

        @media (min-width: 90em) {
          width: 180px;
        }

        @media (min-width: 158.5em) {
          width: 220px;
        }
      }
    }
  }
</style>
