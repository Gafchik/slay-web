import { ref } from 'vue'
import Cookies from 'js-cookie'

const COOKIE = 'slay_consent'
const VERSION = 1

const read = () => {
  if (process.env.SERVER) return null
  try {
    const value = JSON.parse(Cookies.get(COOKIE) || 'null')
    return value?.v === VERSION ? value : null
  } catch {
    return null
  }
}

const decision = ref(read())
const settingsOpen = ref(false)

export function useConsent() {
  const save = (analytics) => {
    decision.value = { v: VERSION, analytics, at: new Date().toISOString() }
    Cookies.set(COOKIE, JSON.stringify(decision.value), { expires: 180, sameSite: 'Lax', secure: location.protocol === 'https:' })
    settingsOpen.value = false
  }

  return {
    decision,
    settingsOpen,
    accept: () => save(true),
    decline: () => save(false),
    save,
    openSettings: () => { settingsOpen.value = true },
  }
}
