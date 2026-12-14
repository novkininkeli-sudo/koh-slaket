<script setup>
import { RouterLink } from 'vue-router'
import { brand, businesses, navigationItems } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'

const { lang, t } = useLanguage()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <div class="footer-lockup">
          <div class="wordmark">{{ brand.wordmark }}</div>
          <!-- Bilingual tagline: each language on its own line per Brand Guidelines p. 5 -->
          <div class="tagline-stack">
            <span v-if="lang === 'km'" class="tagline-km font-km">{{ brand.tagline.km }}</span>
            <span class="tagline-en">{{ brand.tagline.en }}</span>
            <span v-if="lang !== 'km'" class="tagline-km font-km">{{ brand.tagline.km }}</span>
          </div>
        </div>
        <p class="footer-intro">{{ t(brand.groupIntro) }}</p>
      </div>

      <div class="footer-col">
        <h4>{{ lang === 'km' ? 'ទំព័រសំខាន់ៗ' : 'Navigation' }}</h4>
        <ul>
          <li>
            <RouterLink to="/">{{ lang === 'km' ? 'ទំព័រដើម' : 'Home' }}</RouterLink>
          </li>
          <li v-for="item in navigationItems" :key="item.to">
            <RouterLink :to="item.to">{{ t(item.label) }}</RouterLink>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>{{ lang === 'km' ? 'អាជីវកម្មទាំង ៦ របស់យើង' : 'Our Six Businesses' }}</h4>
        <ul>
          <li v-for="biz in businesses" :key="biz.slug">
            <RouterLink :to="`/businesses/${biz.slug}`">
              {{ biz.name }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container bottom-inner">
        <span>© {{ new Date().getFullYear() }} {{ t(brand.groupName) }}</span>
        <span>{{ brand.tagline.en }} · {{ brand.tagline.km }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--brand-burgundy);
  color: #ffffff;
  border-top: 3px solid var(--brand-gold-btn);
  padding-top: 68px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 1.2fr;
  gap: 48px;
  padding-bottom: 52px;
}

.footer-lockup {
  margin-bottom: 18px;
}

.wordmark {
  font-family: var(--font-display-en);
  font-size: 2.1rem;
  font-weight: 700;
  color: var(--brand-gold-light);
  line-height: 1.1;
  margin-bottom: 8px;
}

.tagline-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tagline-en {
  font-family: var(--font-display-en);
  font-size: 0.98rem;
  letter-spacing: 0.14em;
  color: #ffffff;
}

.tagline-km {
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.92);
}

.footer-intro {
  color: rgba(255, 255, 255, 0.88);
  font-size: 0.94rem;
  max-width: 400px;
}

.footer-col h4 {
  font-family: var(--font-body-en);
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--brand-gold-light);
  margin-bottom: 16px;
}

html[lang='km'] .footer-col h4 {
  font-family: var(--font-body-km);
  text-transform: none;
  letter-spacing: 0.02em;
  font-size: 0.9rem;
}

.footer-col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-col a {
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.92);
  transition: color 0.2s ease;
}

.footer-col a:hover {
  color: var(--brand-gold-light);
}

.footer-bottom {
  background-color: var(--brand-burgundy-deep);
  border-top: 1px solid rgba(242, 204, 120, 0.35);
  padding: 18px 0;
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.86);
}

.bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 640px) {
  .site-footer {
    padding-top: 48px;
  }

  .bottom-inner {
    justify-content: center;
    text-align: center;
  }
}
</style>
