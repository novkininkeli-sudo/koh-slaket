<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useLanguage } from '@/composables/useLanguage'
import { getCookieConsent, setCookieConsent } from '@/utils/analytics'

const { lang, localizedPath } = useLanguage()
const visible = ref(false)

onMounted(() => {
  if (!getCookieConsent()) {
    visible.value = true
  }
})

function acceptAll() {
  setCookieConsent({ analytics: true })
  visible.value = false
}

function essentialOnly() {
  setCookieConsent({ analytics: false })
  visible.value = false
}
</script>

<template>
  <aside
    v-if="visible"
    class="cookie-bar"
    role="region"
    :aria-label="lang === 'km' ? 'ការជូនដំណឹងអំពី Cookie' : 'Cookie Preferences'"
  >
    <div class="container cookie-inner">
      <p class="cookie-text">
        <template v-if="lang === 'km'">
          យើងប្រើប្រាស់ Cookie ចាំបាច់សម្រាប់ដំណើរការគេហទំព័រ និង Cookie វិភាគទិន្នន័យដើម្បីកែលម្អបទពិសោធន៍ភ្ញៀវ។
          <RouterLink :to="localizedPath('/privacy')" class="cookie-link">គោលការណ៍ឯកជនភាព</RouterLink>
        </template>
        <template v-else>
          We use essential cookies to run this site and optional analytics cookies to improve visitor journeys.
          <RouterLink :to="localizedPath('/privacy')" class="cookie-link">Privacy Notice</RouterLink>
        </template>
      </p>
      <div class="cookie-actions">
        <button type="button" class="cookie-btn secondary" @click="essentialOnly">
          {{ lang === 'km' ? 'ចាំបាច់ប៉ុណ្ណោះ' : 'Essential Only' }}
        </button>
        <button type="button" class="cookie-btn primary" @click="acceptAll">
          {{ lang === 'km' ? 'យល់ព្រមទាំងអស់' : 'Accept All' }}
        </button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.cookie-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 75;
  background-color: rgba(39, 32, 36, 0.96);
  color: #f7f2e8;
  border-top: 2px solid var(--brand-gold-btn);
  padding: 14px 0;
  backdrop-filter: blur(10px);
}

.cookie-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
}

.cookie-text {
  font-size: 0.84rem;
  color: rgba(247, 242, 232, 0.92);
  max-width: 720px;
}

.cookie-link {
  color: var(--brand-gold-light);
  text-decoration: underline;
  margin-left: 6px;
}

.cookie-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}

.cookie-btn {
  min-height: 40px;
  padding: 8px 16px;
  border-radius: var(--radius-pill);
  font-size: 0.82rem;
  font-weight: 700;
  border: 1px solid transparent;
}

.cookie-btn.secondary {
  background: transparent;
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.4);
}

.cookie-btn.primary {
  background-color: var(--brand-gold-btn);
  color: var(--brand-burgundy-deep);
}
</style>
