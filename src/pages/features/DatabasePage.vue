<script setup>

</script>

<template>
  <q-page>
    <section class="section section-home">
      <div class="container">
        <div class="container-fluid">
          <div class="section__body">
            <div class="section__head text-center">
              <h1 class="section__title">
                Coming soon...
              </h1>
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
