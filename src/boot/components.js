import { defineBoot } from '#q-app/wrappers'
import SeoHeading from 'src/components/SeoHeading.vue'

export default defineBoot(({ app }) => {
  app.component('SeoHeading', SeoHeading)
})
