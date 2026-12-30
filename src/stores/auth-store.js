import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from 'src/boot/axios'
import { i18n } from 'boot/i18n'
import { useAppStore } from 'src/stores/app-store'
import Cookies from 'js-cookie'

export const useAuthStore = defineStore('useAuthStore', () => {
  const appStore = useAppStore()
  const { showLoading, hideLoading, notifyError } = appStore

  const accessToken = ref(Cookies.get('access_token') || null)
  const user = ref(null)

  const isLoggedIn = computed(() => !!accessToken.value)
  const hydrated = ref(false)
  const showLoggedIn = computed(() => hydrated.value && isLoggedIn.value)
  const markHydrated = () => {
    hydrated.value = true
  }

  const updateUserDataRequest = async (userData) => {
    if (!accessToken.value) return
    showLoading()
    try {
      await api.put('/user/update', userData)
      await getUserData()
    } finally {
      hideLoading()
    }
  }

  /** Получить пользователя по токену */
  const getUserData = async () => {
    if (!accessToken.value) return
    showLoading()
    try {
      const { data } = await api.post('/user')
      user.value = data
    } finally {
      hideLoading()
    }
  }

  /** Регистрация */
  const registerRequest = async (userData) => {
    showLoading()
    try {
      const { data } = await api.post('/register', userData)
      if (data?.access_token) {
        setAccessToken(data.access_token)
        user.value = data.user
        return { success: true, data }
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || i18n.global.t('ui.registerError')
      notifyError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      hideLoading()
    }
  }

  /** Логин */
  const loginRequest = async (email, password) => {
    showLoading()
    try {
      const { data } = await api.post('/login', { email, password })
      if (data?.access_token) {
        setAccessToken(data.access_token)
        user.value = data.user
        return { success: true, data }
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || i18n.global.t('ui.loginError')
      notifyError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      hideLoading()
    }
  }

  const forgotPasswordRequest = async (email) => {
    showLoading()
    try {
      await api.post('/password/forgot', { email })
      return { success: true }
    } catch (error) {
      return { success: false, error: error.response?.data?.message }
    } finally {
      hideLoading()
    }
  }

  const resetPasswordRequest = async (data) => {
    showLoading()
    try {
      await api.post('/password/reset', data)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.response?.data?.message }
    } finally {
      hideLoading()
    }
  }

  const loginGoggleRequest = async () => {
    showLoading()
    try {
      const { data } = await api.post('/auth/google/init?access_type=web')
      window.location.href = data.auth_url
    } catch (error) {
      const errorMessage = error.response?.data?.message || i18n.global.t('ui.loginError')
      notifyError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      hideLoading()
    }
  }

  /** Логаут */
  const logoutRequest = async () => {
    // Очищаем токен и данные пользователя
    Cookies.remove('access_token')
    accessToken.value = null
    user.value = null

    // Очищаем axios headers
    delete api.defaults.headers.common['Authorization']

    return { success: true }
  }

  /** Установить токен в cookie и axios */
  const setAccessToken = (token) => {
    accessToken.value = token
    Cookies.set('access_token', token, { expires: 7 }) // 7 дней, можно поменять
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  }

  /** Проверка и установка токена при старте приложения */
  const initAuth = () => {
    const token = Cookies.get('access_token')
    if (token) {
      setAccessToken(token)
    }
  }

  /** Проверка авторизации для роутов */
  const checkAuth = async () => {
    // Если есть токен, но нет данных пользователя, загружаем их
    if (accessToken.value && !user.value) {
      await getUserData()
    }
    return isLoggedIn.value
  }

  const deleteAccountRequest = async () => {
    showLoading()
    try {
      await api.delete('/user/delete')
      return { success: true }
    } finally {
      hideLoading()
    }
  }

  return {
    accessToken,
    user,
    isLoggedIn,
    showLoggedIn,
    markHydrated,
    getUserData,
    registerRequest,
    loginRequest,
    forgotPasswordRequest,
    resetPasswordRequest,
    logoutRequest,
    initAuth,
    checkAuth,
    updateUserDataRequest,
    loginGoggleRequest,
    setAccessToken,
    deleteAccountRequest,
  }
})
