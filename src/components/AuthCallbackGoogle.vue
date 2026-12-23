<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from 'stores/auth-store.js'
import { useLocaleRoute } from 'src/composables/useLocaleRoute'

const router = useRouter()
const route = useRoute()
const { localeTo } = useLocaleRoute()
const authStore = useAuthStore()
const {getUserData, setAccessToken} = authStore

onMounted(async () => {
  const accessToken = route.query.access_token

  if (accessToken) {
      setAccessToken(accessToken)
      getUserData().then(() => router.push(localeTo('profile'))).catch(() => router.push(localeTo('login')))
  }
})
</script>

<template>
 <div></div>
</template>

<style scoped>

</style>
