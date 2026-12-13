<script setup>
import { computed, onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useLanguage } from './composables/useLanguage'

const route = useRoute()
const { lang } = useLanguage()
const isStandalone = computed(() => Boolean(route.meta?.standalone))

onMounted(() => {
  document.documentElement.lang = lang.value === 'km' ? 'km' : 'en'
})
</script>

<template>
  <div class="app-shell">
    <SiteHeader v-if="!isStandalone" />
    <main class="app-main">
      <RouterView />
    </main>
    <SiteFooter v-if="!isStandalone" />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-main {
  flex: 1;
}
</style>
