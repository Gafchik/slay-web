import { LOCALES, DEFAULT_LOCALE } from '../i18n/locales.js'

const makeChildren = (prefix = '') => [
  {
    path: '',
    name: `${prefix}home`,
    component: () => import('pages/home/HomePage.vue'),
    meta: { seoKey: 'home' },
  },
  {
    path: 'login',
    name: `${prefix}login`,
    component: () => import('pages/auth/LoginPage.vue'),
    meta: { seoKey: 'login' },
  },
  {
    path: 'registration',
    name: `${prefix}registration`,
    component: () => import('pages/auth/RegistrationPage.vue'),
    meta: { seoKey: 'registration' },
  },
  {
    path: 'reset-password',
    name: `${prefix}reset_password`,
    component: () => import('pages/auth/ResetPasswordPage.vue'),
    meta: { seoKey: 'resetPassword' },
  },
  {
    path: 'faq',
    name: `${prefix}faq`,
    component: () => import('pages/info/FaqPage.vue'),
    meta: { seoKey: 'faq' },
  },
  {
    path: 'download',
    name: `${prefix}download`,
    component: () => import('pages/download/DownloadPage.vue'),
    meta: { seoKey: 'download' },
  },
  {
    path: 'contacts',
    name: `${prefix}contacts`,
    component: () => import('pages/info/ContactsPage.vue'),
    meta: { seoKey: 'contacts' },
  },
  {
    path: 'terms-of-services',
    name: `${prefix}terms_of_services`,
    component: () => import('pages/info/LegalPage.vue'),
    props: { documentKey: 'terms' },
    meta: { seoKey: 'terms' },
  },
  {
    path: 'privacy-policy',
    name: `${prefix}privacy_policy`,
    component: () => import('pages/info/LegalPage.vue'),
    props: { documentKey: 'privacyPolicy' },
    meta: { seoKey: 'privacyPolicy' },
  },
  {
    path: 'refund-policy',
    name: `${prefix}refund_policy`,
    component: () => import('pages/info/LegalPage.vue'),
    props: { documentKey: 'refundPolicy' },
    meta: { seoKey: 'refundPolicy' },
  },
  {
    path: 'pricing',
    name: `${prefix}pricing`,
    component: () => import('pages/pricing/PricingPage.vue'),
    meta: { seoKey: 'pricing' },
  },
  {
    path: 'profile',
    name: `${prefix}profile`,
    component: () => import('pages/profile/ProfilePage.vue'),
    meta: {
      requiresAuth: true,
      seoKey: 'profile'
    }
  },
  {
    path: 'thank-you',
    name: `${prefix}thank_you`,
    component: () => import('pages/pricing/ThankYouPage.vue'),
    meta: {
      requiresAuth: true,
      seoKey: 'thanks'
    }
  },
  {
    path: 'auth/callback',
    name: `${prefix}auth_callback`,
    component: () => import('components/AuthCallbackGoogle.vue'),
    meta: { seoKey: '' },
  },
  {
    path: 'projects-manager',
    name: `${prefix}projects_manager`,
    component: () => import('pages/features/ProjectsManagerPage.vue'),
    meta: { seoKey: 'projectsManager' },
  },
  {
    path: 'launcher-workspace',
    name: `${prefix}launcher_workspace`,
    component: () => import('pages/features/LauncherPage.vue'),
    meta: { seoKey: 'launcherWorkspace' },
  },
  {
    path: 'console-alias',
    name: `${prefix}console_alias`,
    component: () => import('pages/features/AliasesPage.vue'),
    meta: { seoKey: 'consoleAliases' },
  },
  {
    path: 'passwords',
    name: `${prefix}passwords`,
    component: () => import('pages/features/PasswordsPage.vue'),
    meta: { seoKey: 'passwords' },
  },
  {
    path: 'servers',
    name: `${prefix}servers`,
    component: () => import('pages/features/ServersPage.vue'),
    meta: { seoKey: 'servers' },
  },
  {
    path: 'database',
    name: `${prefix}database`,
    component: () => import('pages/features/DatabasePage.vue'),
    meta: { seoKey: 'database' },
  },
]

const localizedRoutes = Object.values(LOCALES).map((locale) => {
  const isDefaultLocale = locale.i18n === DEFAULT_LOCALE

  return {
    path: isDefaultLocale ? '/' : `/${locale.url}`,
    component: () => import('layouts/MainLayout.vue'),
    meta: {
      locale: locale.i18n,
      urlLocale: locale.url || 'en'
    },
    children: makeChildren(locale.routePrefix),
  }
})

const routes = [
  ...localizedRoutes,

  {
    path: '/en/:pathMatch(.*)*',
    redirect: (to) => {
      const rest = Array.isArray(to.params.pathMatch)
        ? to.params.pathMatch.join('/')
        : to.params.pathMatch || ''

      return rest ? `/${rest}` : '/'
    }
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
