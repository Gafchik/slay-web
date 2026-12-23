import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from 'src/boot/axios'
import { i18n } from 'boot/i18n'
import { useAppStore } from 'src/stores/app-store'
import { usePaddle } from 'src/composables/usePaddle.js'
import { useRouter } from 'vue-router'
import { getRouteNameByPath } from 'src/i18n/locales'

export const useBillingStore = defineStore('useBillingStore', () => {
  const appStore = useAppStore()
  const { showLoading, hideLoading, notifyError } = appStore
  const priceCards = ref([])
  const transactions = ref([])
  const subscriptions = ref([])
  const router = useRouter()

  const getPrices = async () => {
    showLoading()
    try {
      const { data } = await api.get('billing/get-prices')
      priceCards.value = data.data
      return data.data
    } catch (error) {
      const errorMessage = error.response?.data?.message || i18n.global.t('ui.unknownError')
      notifyError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      hideLoading()
    }
  }

  const getTransactions = async () => {
    showLoading()
    try {
      const { data } = await api.get('billing/transactions')
      transactions.value = data.data
      return data.data
    } catch (error) {
      const errorMessage = error.response?.data?.message || i18n.global.t('ui.unknownError')
      notifyError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      hideLoading()
    }
  }

  const getSubscriptions = async () => {
    showLoading()
    try {
      const { data } = await api.get('billing/subscriptions')
      subscriptions.value = data.data
      return data.data
    } catch (error) {
      const errorMessage = error.response?.data?.message || i18n.global.t('ui.unknownError')
      notifyError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      hideLoading()
    }
  }

  const checkout = async (priceId) => {
    const { data } = await api.get(`billing/checkout/${priceId}`)
    const paddle = await usePaddle({
      onSuccess: (eventData) => {
        router.push({
          name: getRouteNameByPath(router.currentRoute.value.path, 'thank_you'),
          state: {
            transactionData: eventData.data
          }
        });
      }
    })

    await paddle.Checkout.open({
      items: data.checkout.items,
      customer: data.checkout.customer,
      settings: {
        ...data.checkout.settings,
        displayMode: 'overlay'
      }
    })
  }

  const cancelSubscription = async (paddle_id) => {
    showLoading()
    try {
      await api.post('billing/subscription/cancel', {'paddle_id': paddle_id})
      await getSubscriptions()
    } catch (error) {
      const errorMessage = error.response?.data?.message || i18n.global.t('ui.unknownError')
      notifyError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      hideLoading()
    }
  }

  return {
    getPrices,
    priceCards,
    checkout,
    getTransactions,
    transactions,
    subscriptions,
    getSubscriptions,
    cancelSubscription,
  }
})
