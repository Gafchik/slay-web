const buildDefaults = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
  siteOrigin: import.meta.env.VITE_SITE_ORIGIN || '',
  downloadBaseUrl: import.meta.env.VITE_DOWNLOAD_BASE_URL || 'https://downloads.slay-app.dev',
  paddleEnv: import.meta.env.VITE_PADDLE_ENV || 'production',
  paddleToken: import.meta.env.VITE_PADDLE_CLIENT_SIDE_TOKEN || '',
}

const readServerEnv = () => ({
  apiBaseUrl: process.env.API_PUBLIC_URL || buildDefaults.apiBaseUrl,
  siteOrigin: process.env.SITE_ORIGIN || buildDefaults.siteOrigin,
  downloadBaseUrl: process.env.DOWNLOAD_BASE_URL || buildDefaults.downloadBaseUrl,
  paddleEnv: process.env.PADDLE_ENV || buildDefaults.paddleEnv,
  paddleToken: process.env.PADDLE_CLIENT_SIDE_TOKEN || buildDefaults.paddleToken,
})

export const publicConfig = process.env.SERVER
  ? readServerEnv()
  : { ...buildDefaults, ...(typeof window !== 'undefined' ? window.__SLAY_CONFIG__ : {}) }

export const apiBaseUrl = process.env.SERVER
  ? process.env.API_INTERNAL_URL || publicConfig.apiBaseUrl
  : publicConfig.apiBaseUrl
