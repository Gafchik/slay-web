import { defineBoot } from '#q-app/wrappers'
import { publicConfig } from 'src/config'

export default defineBoot(({ ssrContext }) => {
  ssrContext.slayConfig = publicConfig
})
