<script setup>
  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { useLocaleRoute } from 'src/composables/useLocaleRoute.js'

  import imageHome from 'assets/images/features/server/Default.png'
  import imageConnection from 'assets/images/features/server/Connection.png'
  import imageTerminal from 'assets/images/features/server/Terminal.svg'
  import imageSftp from 'assets/images/features/server/Sftp.svg'
  import imageLoads1 from 'assets/images/features/server/Loads.jpg'
  import imageLoads2 from 'assets/images/features/server/Uploads.png'
  import imageTransfer1 from 'assets/images/features/server/Transfer-1.svg'
  import imageTransfer2 from 'assets/images/features/server/Transfer-2.svg'
  import imagePort from 'assets/images/features/server/Port.png'
  import imageProfiles from 'assets/images/features/server/Profiles.png'

  const { t, tm, rt } = useI18n()
  const { localeTo } = useLocaleRoute()

  const homeList = computed(() => {
    return tm('pages.features.servers.home.list')
  })

  const workspaceList = computed(() => {
    return tm('pages.features.servers.workspace.list')
  })

  const stepsList = computed(() => {
    return tm('pages.features.servers.steps.list')
  })

  const startsList = computed(() => {
    return tm('pages.features.servers.starts.list')
  })

  const serverList = computed(() => {
    return tm('pages.features.servers.server.list')
  })

  const safetyList = computed(() => {
    return tm('pages.features.servers.safety.list')
  })

  const transfersExamples = [imageTransfer1, imageTransfer2]

  const transfersList = computed(() => {
    const captions = tm('pages.features.servers.transfers.list')

    return transfersExamples.map((image, index) => ({
      image,
      caption: rt(captions[index]),
    }))
  })

  const portsList = computed(() => {
    return tm('pages.features.servers.ports.list')
  })

  const profilesList = computed(() => {
    return tm('pages.features.servers.profiles.list')
  })

  const verificationList = computed(() => {
    return tm('pages.features.servers.verification.list')
  })

  const faqList = computed(() => {
    return tm('pages.features.servers.faq.list')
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
                  {{ t('pages.features.servers.home.note') }}
                </span>
                <h1 class="section__title q-mb-lg">
                  {{ t('pages.features.servers.home.title') }}
                </h1>
                <p class="section__description q-mb-lg">
                  {{ t('pages.features.servers.home.description') }}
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
            <div class="section__foot q-mt-auto">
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
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-workspace">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-md">
              <span class="note q-mb-lg">
                {{ t('pages.features.servers.workspace.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.workspace.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.servers.workspace.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list>
                <q-item v-for="item in workspaceList"
                        :key="item.id"
                        class="items-center q-py-none">
                  <q-item-section class="">
                    <span class="q-mb-md text-white">
                      {{item.title}}
                    </span>
                    <p>
                      {{item.description}}
                    </p>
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
                {{ t('pages.features.servers.steps.note') }}
              </span>
              <h1 class="section__title">
                {{ t('pages.features.servers.steps.title') }}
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
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.servers.starts.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.starts.title') }}
              </h1>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.servers.starts.description') }}
              </p>

              <q-list>
                <q-item v-for="item in startsList"
                        :key="item.id"
                        class="q-pa-none q-mb-md">
                  <q-item-section>
                    <span class="q-mb-sm">{{(item.title)}}</span>
                    <p>{{item.description}}</p>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
            <div class="section__main">
              <img :src="imageConnection" alt=""/>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-server">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.servers.server.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.server.title') }}
              </h1>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.servers.server.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list class="flex">
                <q-item v-for="item in serverList"
                        :key="item.id"
                        class="col q-pa-none">
                  <q-item-section>
                    <span class="q-mb-md">{{item.note}}</span>
                    <h3 class="q-mb-md">{{item.title}}</h3>
                    <p class="q-mb-xl">{{item.description}}</p>
                    <span class="q-mt-auto">{{item.space}}</span>
                  </q-item-section>
                </q-item>
              </q-list>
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
                {{ t('pages.features.servers.safety.title') }}
              </h3>
              <p class="section__description">
                {{ t('pages.features.servers.safety.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list class="flex no-wrap">
                <q-item v-for="item in safetyList"
                        :key="item.id"
                        class="">
                  <q-item-section>
                    <span>{{ item }}</span>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-terminal">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.servers.terminal.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.terminal.title') }}
              </h1>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.servers.terminal.description') }}
              </p>
            </div>
            <div class="section__main">
              <picture class="flex q-mb-lg">
                <img :src="imageTerminal" alt=""/>
              </picture>
              <div class="notice">
                <q-icon class="q-mr-md" :name="t('pages.features.servers.terminal.notice.icon')" />
                <div class="column">
                  <span class="q-mb-lg">
                    {{ t('pages.features.servers.terminal.notice.title') }}
                  </span>
                  <p>
                    {{ t('pages.features.servers.terminal.notice.description') }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-sftp">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <div class="col q-pr-xl">
                  <span class="note q-mb-md">
                    {{ t('pages.features.servers.sftp.note') }}
                  </span>
                <h1 class="section__title q-mb-md">
                  {{ t('pages.features.servers.sftp.title') }}
                </h1>
              </div>
              <div class="col">
                <p class="section__description q-mb-lg">
                  {{ t('pages.features.servers.sftp.description') }}
                </p>
              </div>
            </div>
            <div class="section__main">
              <picture class="flex">
                <img :src="imageSftp" alt=""/>
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-loads">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <div class="col q-pr-xl">
                <span class="note q-mb-md">
                  {{ t('pages.features.servers.loads.note') }}
                </span>
                <h1 class="section__title q-mb-md">
                  {{ t('pages.features.servers.loads.title') }}
                </h1>
                <p class="section__description q-mb-xl">
                  {{ t('pages.features.servers.loads.description') }}
                </p>
              </div>
              <div class="col">
                <p class="q-mb-md steps-text">
                  01 · {{t('pages.features.servers.loads.list[0]')}}
                </p>
                <picture class="flex">
                  <img :src="imageLoads1" alt=""/>
                </picture>
              </div>
            </div>
            <div class="section__main">
              <p class="q-mb-md steps-text">
                02 · {{t('pages.features.servers.loads.list[1]')}}
              </p>
              <picture class="flex">
                <img :src="imageLoads2" alt=""/>
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-transfers">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.servers.transfers.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.transfers.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.servers.transfers.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list>
                <q-item class="col"
                        v-for="{ image, caption } in transfersList"
                        :key="image">
                  <q-item-section>
                    <span class="q-mb-md">{{caption}}</span>
                    <img :src="image" alt=""/>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-ports">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.servers.ports.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.ports.title') }}
              </h1>
              <p class="section__description q-mb-md">
                {{ t('pages.features.servers.ports.description') }}
              </p>
              <span class="q-mb-sm">
                {{ t('pages.features.servers.ports.notice.title') }}
              </span>
              <p class="section__description q-mb-lg">
                {{ t('pages.features.servers.ports.notice.description') }}
              </p>
            </div>
            <div class="section__main">
              <q-list class="flex justify-between q-mb-lg">
                <q-item class="col q-pa-none"
                        v-for="item in portsList"
                        :key="item">
                  <q-item-section>
                    <span>{{item}}</span>
                  </q-item-section>
                </q-item>
              </q-list>
              <img :src="imagePort" alt=""/>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-profiles">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head">
              <span class="note q-mb-md">
                {{ t('pages.features.servers.profiles.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.profiles.title') }}
              </h1>
              <p class="section__description q-mb-xl">
                {{ t('pages.features.servers.profiles.description') }}
              </p>
              <q-list class="flex justify-between">
                <q-item class="col q-pa-none q-mb-md"
                        v-for="item in profilesList"
                        :key="item">
                  <q-item-section>
                    <span class="q-mb-sm">{{item.title}}</span>
                    <p>{{item.description}}</p>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
            <div class="section__main">
              <img :src="imageProfiles" alt=""/>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-verification">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-xl">
              <span class="note q-mb-md">
                {{ t('pages.features.servers.verification.note') }}
              </span>
              <h1 class="section__titlee q-mb-md">
                {{ t('pages.features.servers.verification.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.servers.verification.description') }}
              </p>
            </div>
            <div class="section__main">
              <div class="notice flex q-mb-lg">
                <span>
                  {{ t('pages.features.servers.verification.notice.title') }}
                </span>
                <p>
                  {{ t('pages.features.servers.verification.notice.description') }}
                </p>
              </div>
              <q-list>
                <q-item v-for="item in verificationList"
                        :key="item.id"
                        class="q-pa-none">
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

    <section class="section section-faq">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head q-mb-md">
              <span class="note q-mb-lg">
                {{ t('pages.features.servers.faq.note') }}
              </span>
              <h1 class="section__title q-mb-md">
                {{ t('pages.features.servers.faq.title') }}
              </h1>
              <p class="section__description">
                {{ t('pages.features.servers.faq.description') }}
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
                {{t('pages.features.servers.cta.title')}}
              </h1>
              <p class="section__subtitle q-mb-md">
                {{ t('pages.features.servers.cta.subtitle') }}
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
    &__description {
      color: #A9B9BC;
    }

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

    &-workspace {
      background: #06273B;

      .q-list {
        display: flex;
        flex-wrap: wrap;
        margin: 0 -10px;

        span {
          font-size: 1.125rem;
          font-weight: 600;
          line-height: 120%;
          letter-spacing: -0.44px;

          @media (min-width: 64em) {
            font-size: 1.25rem;
          }

          @media (min-width: 90em) {
            font-size: 1.375rem;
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
      }

      .q-item {
        flex: 100%;
        align-items: normal;
        padding: 0 10px;
        margin-bottom: 10px;

        @media (min-width: 37.5em) {
          flex: 50%;
        }

        @media (min-width: 77.5em) {
          margin-bottom: 20px;
        }

        &__section {
          padding: 16px;
          border-radius: 8px;
          background: #17474C;

          @media (min-width: 77.5em) {
            padding: 24px;
          }
        }

        &:nth-of-type(n + 3) {
          @media (min-width: 37.5em) {
            margin-bottom: 0;
          }
        }
      }

      .section {
        &__body {
          display: flex;
          flex-direction: column;

          @media (min-width: 77.5em) {
            flex-direction: row;
            align-items: center;
            margin: 0 -32px;
          }
        }

        &__head,
        &__main {
          @media (min-width: 77.5em) {
            padding: 0 32px;
          }
        }
      }
    }

    &-steps {
      background: #01152B;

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
      img {
        width: 100%;
        height: auto;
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
      }

      .section {
        &__body {
          @media (min-width: 48em) {
            display: flex;
          }
        }

        &__head {
          @media (min-width: 48em) {
            padding-right: 16px;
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
      }
    }

    &-server {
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

          &:first-child {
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

          &:last-child {
            margin-top: auto;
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
    }

    &-safety {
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

        &__section {
          padding: 12px 20px;
          border-radius: 8px;
          border: 1px solid rgba(3, 213, 255, 0.24);
          background: #06273B;
          color: #03D5FF;
          font-size: 0.75rem;
          font-weight: 600;
          line-height: 150%;
          letter-spacing: 0.8px;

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
            padding-right: 100px;
            flex: 1;
          }
        }
      }
    }

    &-terminal {
      background: #06273B;
      position: relative;

      &:before {
        content: '';
        position: absolute;
        right: 0;
        top: 0;
        width: 210px;
        height: 100px;
        display: none;
        background:
          linear-gradient(
            234deg,
            rgba(6, 39, 59, 0) 0%,
            rgba(6, 39, 59, 0.92) 61.96%,
            #06273B 100%
          ),
          url("../../assets/images/features/projects/Decor-1.png")
          center / cover no-repeat;
        pointer-events: none;

        @media (min-width: 64em) {
          display: inline-block;
        }

        @media (min-width: 77.5em) {
          width: 408px;
          height: 252px;
        }
      }

      img {
        width: 100%;
        height: auto;
      }

      .q-icon {
        padding: 8px 16px;
        border-radius: 6px;
        border: 1.5px solid rgba(255, 255, 255, 0.40);
        font-size: 20px;
      }

      .notice {
        display: flex;
        align-items: flex-start;

        @media (min-width: 64em) {
          align-items: center;
        }

        span {
          font-weight: 600;
          line-height: 150%;

          &:first-child {
            font-size: 1.125rem;
            letter-spacing: 0.041rem;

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

          &:last-child {
            margin-top: auto;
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
      }

      .section {
        &__body {
          @media (min-width: 77.5em) {
            display: flex;
          }
        }

        &__head {
          @media (min-width: 77.5em) {
            flex: 50%;
            padding-right: 32px;
          }

          @media (min-width: 90em) {
            padding-right: 64px;
          }
        }
      }
    }

    &-sftp {
      img {
        width: 100%;
        height: auto;
      }

      .col {
        &:first-of-type {
          @media (min-width: 77.5em) {
            flex: 65%;
          }
        }
      }

      .section {
        &__head {
          display: flex;
          flex-direction: column;

          @media (min-width: 77.5em) {
            flex-direction: row;
            flex-wrap: nowrap;
          }
        }
      }
    }

    &-loads {
      background: #06273B;

      img {
        width: 100%;
        height: auto;
      }

      .col {
        @media (min-width: 77.5em) {
          flex: 50%;
        }
      }

      .steps-text {
        color: #FFF;
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 120%;
        letter-spacing: -0.5px;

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

      .section {
        &__head {
          display: flex;
          flex-direction: column;

          @media (min-width: 77.5em) {
            flex-direction: row;
            flex-wrap: nowrap;
            align-items: center;
          }
        }
      }
    }

    &-transfers {
      img {
        width: 100%;
        height: auto;
      }

      .q-list {
        display: flex;
        flex-wrap: wrap;

        @media (min-width: 48em) {
          margin: 0 -16px;
          flex-wrap: nowrap;
        }

        @media (min-width: 64em) {
          margin: 0 -24px;
        }

        @media (min-width: 90em) {
          margin: 0 -32px;
        }

        span {
          color: #FFF;
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 120%;
          letter-spacing: -0.5px;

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

      .q-item {
        position: relative;
        flex: 100%;
        margin-bottom: 24px;

        @media (min-width: 48em) {
          flex: 50%;
          padding: 0 16px;
          margin: 0;
        }

        @media (min-width: 64em) {
          flex: 50%;
          padding: 0 24px;
          margin: 0;
        }

        @media (min-width: 90em) {
          padding: 0 32px;
        }

        &:first-of-type {
          &:before {
            content: '';
            position: absolute;
            z-index: 1;
            top: 100%;
            left: 0;
            right: 0;
            margin: auto;
            width: 134px;
            height: 50px;
            background-image: url("../../assets/images/features/server/Cache.png");
            background-repeat: no-repeat;
            background-size: 100% 100%;
            pointer-events: none;

            @media (min-width: 48em) {
              top: 0;
              bottom: 0;
              left: 100%;
              right: auto;
            }
          }
        }
      }
    }

    &-ports {
      background: #06273B;

      img {
        width: 100%;
        height: auto;
      }

      .q-item {
        position: relative;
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
          justify-content: center;
          &:before,
          &:after {
            content: '\2192';
            position: absolute;
            z-index: 1;
            top: 0;
            bottom: 0;
            margin: auto;
            height: 27px;
            color: #0AFDFF;
            font-size: 1.125rem;
            font-weight: 400;
            line-height: 150%;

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
            right: 90%;

            @media (min-width: 37.5em) {
              right: 100%;
            }

            @media (min-width: 48em) {
              right: 110%;
            }

            @media (min-width: 64em) {
              right: 115%;
            }

            @media (min-width: 77.5em) {
              right: 100%;
            }
          }

          &:after {
            left: 90%;

            @media (min-width: 37.5em) {
              left: 100%;
            }

            @media (min-width: 48em) {
              left: 110%;
            }

            @media (min-width: 64em) {
              left: 115%;
            }

            @media (min-width: 77.5em) {
              left: 100%;
            }
          }
        }

        &:last-of-type {
          justify-content: flex-end;
        }
      }

      .section {
        &__body {
          @media (min-width: 77.5em) {
            display: flex;
          }
        }

        &__head {
          @media (min-width: 77.5em) {
            flex: 50%;
            padding-right: 32px;
          }

          @media (min-width: 90em) {
            padding-right: 64px;
          }

          span {
            &:not(.note) {
              display: inline-block;
              font-size: 1.125rem;
              font-weight: 600;
              line-height: 120%;
              letter-spacing: -0.22px;

              @media (min-width: 64em) {
                font-size: 1.25rem;
              }

              @media (min-width: 90em) {
                font-size: 1.375rem;
                letter-spacing: -0.44px;
              }

              @media (min-width: 158.75em) {
                font-size: 1.625rem;
              }
            }
          }
        }
      }
    }

    &-profiles {
      img {
        width: 100%;
        height: auto;
      }

      .q-list {
        flex-direction: column;
      }

      .q-item {
        span {
          font-size: 1.125rem;
          font-weight: 600;
          line-height: 120%;
          letter-spacing: -0.22px;

          @media (min-width: 64em) {
            font-size: 1.25rem;
          }

          @media (min-width: 90em) {
            font-size: 1.375rem;
            letter-spacing: -0.44px;
          }

          @media (min-width: 158.75em) {
            font-size: 1.625rem;
          }
        }

        p {
          font-size: 0.875rem;
          font-weight: 400;
          line-height: 150%;
          color: #A9B9BC;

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
      }

      .section {
        &__body {
          @media (min-width: 48em) {
            display: flex;
            flex-direction: row-reverse;
          }
        }

        &__head {
          @media (min-width: 48em) {
            flex: 80%;
            padding-left: 16px;
          }

          @media (min-width: 64em) {
            padding-left: 32px;
          }

          @media (min-width: 77.5em) {
            flex: 50%;
            padding-left: 48px;
          }

          @media (min-width: 90em) {
            padding-left: 64px;
          }
        }
      }
    }

    &-verification {
      background: #06273B;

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
      }

      .q-item {
        min-height: auto;

        &:not(:last-of-type) {
          margin-bottom: 20px;
        }
      }

      .notice {
        flex-direction: column;
        align-items: flex-start;
        padding: 20px;
        border-radius: 10px;
        background: #18383F;

        @media (min-width: 37.5em) {
          flex-direction: row;
          flex-wrap: nowrap;
        }

        span {
          margin-bottom: 10px;
          color: #E4CD71;
          font-size: 0.625rem;
          font-weight: 600;
          line-height: 150%;
          letter-spacing: 0.65px;

          @media (min-width: 37.5em) {
            margin-right: 20px;
            margin-bottom: 0;
          }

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

        p {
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
      }

      .section {
        &__body {
          @media (min-width: 48em) {
            display: flex;
          }
        }

        &__head {
          @media (min-width: 48em) {
            flex: 80%;
            padding-right: 16px;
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
