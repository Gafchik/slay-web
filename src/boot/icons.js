import { defineBoot } from '#q-app/wrappers'

export default defineBoot(({ app }) => {
  // Keep bare icon names in templates, translations and notifications.
  app.config.globalProperties.$q.iconMapFn = (name) => {
    if (/^[a-z0-9_]+$/.test(name) && !name.startsWith('sym_')) {
      return { icon: `sym_r_${name}` }
    }
  }
})
