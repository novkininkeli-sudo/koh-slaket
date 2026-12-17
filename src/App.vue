<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import CookieNotice from './components/CookieNotice.vue'
import { useLanguage } from './composables/useLanguage'

const { lang } = useLanguage()

onMounted(() => {
  document.documentElement.lang = lang.value === 'km' ? 'km' : 'en'
})
</script>

<template>
  <div class="app-shell">
    <a href="#main-content" class="skip-link">
      {{ lang === 'km' ? 'រំលងទៅមាតិកាសំខាន់' : 'Skip to main content' }}
    </a>
    <SiteHeader />
    <main id="main-content" class="app-main">
      <RouterView />
    </main>
    <SiteFooter />
    <CookieNotice />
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

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 100;
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  padding: 10px 16px;
  font-weight: 700;
}

.skip-link:focus {
  left: 12px;
  top: 12px;
  border-radius: 6px;
}
</style>
