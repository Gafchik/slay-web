<script setup>
  import { computed, h } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { useSiteContentStore } from 'src/stores/site-content-store'

  const props = defineProps({
    textKey: { type: String, required: true },
    level: { type: Number, default: 2 },
    look: { type: Number, default: null },
    html: { type: Boolean, default: false },
  })

  const { t } = useI18n({ useScope: 'global' })
  const siteContent = useSiteContentStore()

  const tag = computed(() => `h${siteContent.headingLevel(props.textKey) || props.level}`)
  const lookClass = computed(() => `look-h${props.look || props.level}`)

  const render = () => {
    const attrs = { class: lookClass.value, 'data-seo-key': props.textKey }
    return props.html
      ? h(tag.value, { ...attrs, innerHTML: t(props.textKey) })
      : h(tag.value, attrs, t(props.textKey))
  }
</script>

<template>
  <render />
</template>
