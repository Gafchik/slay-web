import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'
import { apiBaseUrl } from 'src/config'

const client = axios.create({ baseURL: apiBaseUrl, timeout: 1500 })

const SERVER_TTL_MS = 60 * 1000
const serverCache = new Map()

const emptyContent = () => ({ seo: {}, texts: {}, headings: {} })

const fetchContent = async (locale) => {
  const cached = serverCache.get(locale)
  if (process.env.SERVER && cached && Date.now() - cached.at < SERVER_TTL_MS) return cached.data

  try {
    const { data } = await client.get('/site/content', { params: { locale } })
    const content = { ...emptyContent(), ...data?.data }
    if (process.env.SERVER) serverCache.set(locale, { at: Date.now(), data: content })
    return content
  } catch {
    return cached?.data || emptyContent()
  }
}

export const useSiteContentStore = defineStore('useSiteContentStore', () => {
  const content = ref({})

  const load = async (locale) => {
    if (!content.value[locale]) {
      content.value[locale] = { ...(await fetchContent(locale)) }
    }

    return content.value[locale]
  }

  const setTexts = (locale, texts) => {
    content.value[locale] = { ...(content.value[locale] || emptyContent()), texts }
  }

  const seo = (locale, page) => content.value[locale]?.seo?.[page] || {}

  const headingLevel = (key) => {
    const loaded = Object.values(content.value).find((item) => item.headings?.[key])
    return loaded ? Number(loaded.headings[key]) : null
  }

  return { content, load, setTexts, seo, headingLevel }
})
