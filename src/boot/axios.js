import { defineBoot } from '#q-app/wrappers'
import axios from 'axios'
import { Notify } from 'quasar'
import Cookies from 'js-cookie'
import { i18n } from 'boot/i18n'
import { getRouteNameByPath } from 'src/i18n/locales'

// Be careful when using SSR for cross-request state pollution
// due to creating a Singleton instance here;
// If any client changes this (global) instance, it might be a
// good idea to move this instance creation inside of the
// "export default () => {}" function below (which runs individually
// for each client)

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
})

api.defaults.headers.common['Content-Type'] = 'application/json'
api.defaults.headers.common['Accept'] = 'application/json'

api.interceptors.request.use((config) => {
  config.headers['X-Locale'] = i18n.global.locale.value
  return config
})

export default defineBoot(({ app, router }) => {
  const notifySuccess = (message) => {
    Notify.create({
      message,
      textColor: 'black',
      classes: 'glass',
      icon: 'check_circle',
      position: 'top',
      timeout: 1000,
      actions: [{ icon: 'close', color: 'black' }]
    })
  }

  const notifyError = (message) => {
    Notify.create({
      message,
      textColor: 'black',
      classes: 'glass',
      icon: 'error',
      position: 'top',
      timeout: 1000,
      actions: [{ icon: 'close', color: 'black' }]
    })
  }

  api.interceptors.response.use(
    (response) => {
      if (response.data?.message) {
        notifySuccess(response.data.message)
      }
      return response
    },
    (error) => {
      if (error.response) {
        const { status, data } = error.response

        if (status === 401) {
          notifyError(i18n.global.t('ui.sessionExpired'))
          Cookies.remove('access_token')
          delete api.defaults.headers.common['Authorization']
          router.push({ name: getRouteNameByPath(router.currentRoute.value.path, 'login') })
        } else {
          notifyError(data?.message || i18n.global.t('ui.unknownError'))
        }
      } else {
        notifyError(i18n.global.t('ui.connectionError'))
      }
      return Promise.reject(error)
    }
  )

  // for use inside Vue files (Options API) through this.$axios and this.$api

  app.config.globalProperties.$axios = axios
  // ^ ^ ^ this will allow you to use this.$axios (for Vue Options API form)
  //       so you won't necessarily have to import axios in each vue file

  app.config.globalProperties.$api = api
  // ^ ^ ^ this will allow you to use this.$api (for Vue Options API form)
  //       so you can easily perform requests against your app's API
})

export { api }
